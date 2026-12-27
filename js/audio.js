class BirthdayAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.reverbNode = null;
    this.isMuted = false;
    this.musicMode = "musicbox"; // "musicbox" | "birthday" | "off" | "mp3"
    this.musicTimer = null;
    this.noteStep = 0;
    this.mp3Audio = null;
    this.hasMp3 = false;
    this.micStream = null;
    this.micMonitoring = false;
    this._checkCustomMp3();
  }

  _checkCustomMp3() {
    const customUrl = window.BIRTHDAY_CONFIG && window.BIRTHDAY_CONFIG.customMp3Url;
    if (!customUrl) return;
    this.hasMp3 = true;
    this.mp3Audio = new Audio(customUrl);
    this.mp3Audio.loop = true;
    this.mp3Audio.volume = 0.45;
    window.dispatchEvent(new CustomEvent("birthday:mp3-ready"));
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.9;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.34;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.72;

      this.reverbNode = this._createReverb(2.2, 2.8);
      const reverbWet = this.ctx.createGain();
      reverbWet.gain.value = 0.32;

      this.musicGain.connect(this.masterGain);
      this.musicGain.connect(this.reverbNode);
      this.sfxGain.connect(this.masterGain);
      this.sfxGain.connect(this.reverbNode);
      this.reverbNode.connect(reverbWet);
      reverbWet.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return true;
  }

  _createReverb(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    const convolver = this.ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.05);
    }
    if (this.mp3Audio) {
      this.mp3Audio.muted = muted;
    }
  }

  toggleMute() {
    this.init();
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  setMusicMode(mode) {
    this.init();
    this.stopMusic();
    this.musicMode = mode;
    if (mode === "off") return;
    if (mode === "mp3" && this.mp3Audio) {
      this.mp3Audio.muted = this.isMuted;
      this.mp3Audio.play().catch(() => {});
      return;
    }
    this.noteStep = 0;
    if (mode === "musicbox") {
      this._startRomanticMusicBox();
    } else if (mode === "birthday") {
      this._startBirthdayMelodyLoop();
    }
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.mp3Audio && !this.mp3Audio.paused) {
      this.mp3Audio.pause();
    }
  }

  _playCelestaNote(freq, startTime, duration = 1.6, vol = 0.24, dest = null) {
    if (!this.ctx || !freq) return;
    const out = dest || this.musicGain;
    const now = startTime || this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.18;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3600, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(vol * 0.35, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  _playWarmPad(freq, startTime, duration = 3.2, vol = 0.07) {
    if (!this.ctx || !freq) return;
    const now = startTime || this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + duration + 0.08);
  }

  _startRomanticMusicBox() {
    // Gentle dreamy music-box arpeggio in F major (Fmaj7 -> Dm9 -> Bbmaj7 -> C9)
    const seq = [
      // Bar 1: Fmaj7
      { n: 349.23, b: 174.61 }, { n: 440.00 }, { n: 523.25 }, { n: 659.25 },
      { n: 523.25 }, { n: 698.46 }, { n: 659.25 }, { n: 523.25 },
      // Bar 2: Dm9
      { n: 293.66, b: 146.83 }, { n: 440.00 }, { n: 523.25 }, { n: 659.25 },
      { n: 587.33 }, { n: 523.25 }, { n: 440.00 }, { n: 392.00 },
      // Bar 3: Bbmaj7
      { n: 233.08, b: 116.54 }, { n: 349.23 }, { n: 440.00 }, { n: 587.33 },
      { n: 523.25 }, { n: 440.00 }, { n: 587.33 }, { n: 698.46 },
      // Bar 4: C9sus4 -> C7
      { n: 261.63, b: 130.81 }, { n: 392.00 }, { n: 523.25 }, { n: 587.33 },
      { n: 659.25 }, { n: 523.25 }, { n: 440.00 }, { n: 392.00 }
    ];

    const tick = () => {
      if (!this.ctx || this.musicMode !== "musicbox") return;
      const item = seq[this.noteStep % seq.length];
      const now = this.ctx.currentTime + 0.03;
      this._playCelestaNote(item.n, now, 1.85, 0.19);
      if (item.b) {
        this._playWarmPad(item.b, now, 3.6, 0.08);
      }
      this.noteStep++;
    };

    tick();
    this.musicTimer = setInterval(tick, 440);
  }

  _startBirthdayMelodyLoop() {
    // Expressive Happy Birthday melody in F major (note, beats, bass)
    const melody = [
      [261.63, 0.75, 174.61], [261.63, 0.25, 0], [293.66, 1.0, 174.61], [261.63, 1.0, 0], [349.23, 1.0, 174.61], [329.63, 2.0, 130.81],
      [261.63, 0.75, 130.81], [261.63, 0.25, 0], [293.66, 1.0, 130.81], [261.63, 1.0, 0], [392.00, 1.0, 130.81], [349.23, 2.0, 174.61],
      [261.63, 0.75, 174.61], [261.63, 0.25, 0], [523.25, 1.0, 174.61], [440.00, 1.0, 0], [349.23, 1.0, 233.08], [329.63, 1.0, 0], [293.66, 2.0, 233.08],
      [466.16, 0.75, 233.08], [466.16, 0.25, 0], [440.00, 1.0, 174.61], [349.23, 1.0, 130.81], [392.00, 1.0, 130.81], [349.23, 2.5, 174.61],
      [0, 1.5, 0]
    ];

    let idx = 0;
    const scheduleNext = () => {
      if (this.musicMode !== "birthday" || !this.ctx) return;
      const [freq, beats, bass] = melody[idx % melody.length];
      const now = this.ctx.currentTime + 0.03;
      if (freq > 0) {
        this._playCelestaNote(freq * 2, now, Math.max(0.8, beats * 0.65), 0.2);
      }
      if (bass > 0) {
        this._playWarmPad(bass, now, beats * 0.9 + 0.6, 0.085);
      }
      idx++;
      this.musicTimer = setTimeout(scheduleNext, beats * 430);
    };
    scheduleNext();
  }

  // ==================== CUSTOM SOUND EFFECTS ====================

  _noiseBuffer(duration = 0.5) {
    const size = Math.floor(this.ctx.sampleRate * duration);
    const buf = this.ctx.createBuffer(1, size, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < size; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  giftOpen() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Harp glissando ascending in Fmaj9
    const notes = [349.23, 440, 523.25, 659.25, 698.46, 880, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, i) => {
      this._playCelestaNote(f, now + i * 0.055, 1.4, 0.22, this.sfxGain);
    });
    // Ribbon whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.45);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.35);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
  }

  sparkleChime(pitchShift = 1) {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    [1046.5, 1318.5, 1567.98].forEach((n, i) => {
      this._playCelestaNote(n * pitchShift, now + i * 0.045, 0.7, 0.14, this.sfxGain);
    });
  }

  balloonPop() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Crisp latex snap (noise burst)
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.16);
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(900, now);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.65, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    src.connect(hp);
    hp.connect(nGain);
    nGain.connect(this.sfxGain);
    src.start(now);

    // Quick resonant air thump
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.085);
    oGain.gain.setValueAtTime(0.55, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    osc.connect(oGain);
    oGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);

    // Happy sparkle chime right after pop
    this._playCelestaNote(1174.66, now + 0.06, 0.65, 0.18, this.sfxGain);
    this._playCelestaNote(1567.98, now + 0.12, 0.75, 0.16, this.sfxGain);
  }

  candleBlow() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Soft breathy wind whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.45);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(380, now + 0.4);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);

    // Soft wish twinkle
    this._playCelestaNote(880, now + 0.18, 0.9, 0.14, this.sfxGain);
  }

  candleLight() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.18);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2400, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
    this._playCelestaNote(659.25, now + 0.05, 0.7, 0.15, this.sfxGain);
  }

  wishFanfare() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Joyful Happy Birthday opening phrase + sparkling chord
    const phrase = [
      [523.25, 0.0], [523.25, 0.2], [587.33, 0.36], [523.25, 0.66],
      [698.46, 0.96], [659.25, 1.3],
      [1046.5, 1.55], [1318.5, 1.65], [1567.98, 1.75]
    ];
    phrase.forEach(([f, t]) => {
      this._playCelestaNote(f, now + t, 1.4, 0.24, this.sfxGain);
    });
  }

  cakeCut() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this._playCelestaNote(n, now + i * 0.07, 1.1, 0.22, this.sfxGain);
    });
  }

  fireworkLaunch() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1650, now + 0.42);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  fireworkBoom() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Deep boom
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.42);
    oGain.gain.setValueAtTime(0.5, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(oGain);
    oGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.5);

    // Sparkling crackle burst
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.7);
    const lp = this.ctx.createBiquadFilter();
    lp.type = "bandpass";
    lp.frequency.setValueAtTime(2200, now);
    lp.frequency.exponentialRampToValueAtTime(600, now + 0.65);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    src.connect(lp);
    lp.connect(nGain);
    nGain.connect(this.sfxGain);
    src.start(now);
  }

  sprayShake() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Metallic aerosol ball-bearing rattle (4 quick metallic clinks)
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.085;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1850 + (i % 2) * 320, t);
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.05);
    }
  }

  sprayBurst() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.14);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(3400, now);
    bp.Q.value = 0.9;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
  }

  polaroidSnap() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Vintage shutter click (two crisp clicks)
    [0, 0.055].forEach((offset, idx) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.035);
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(idx === 0 ? 1800 : 2600, now + offset);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.35, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.03);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.sfxGain);
      src.start(now + offset);
    });
    // Warm magical develop chord
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._playCelestaNote(f, now + 0.12 + i * 0.05, 1.0, 0.16, this.sfxGain);
    });
  }

  envelopeOpen() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Crisp paper rustle
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer(0.32);
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.linearRampToValueAtTime(2800, now + 0.25);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);

    // Tender ascending romantic chord
    [349.23, 440, 523.25, 659.25, 880].forEach((f, i) => {
      this._playCelestaNote(f, now + 0.16 + i * 0.08, 1.6, 0.2, this.sfxGain);
    });
  }

  stickerBoop() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.11);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  kissMwah() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.26, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
    this._playCelestaNote(1318.5, now + 0.12, 0.7, 0.16, this.sfxGain);
  }

  angryPuff() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    // Cute comic pout "hmph!"
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.16);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  heartBeat() {
    if (!this.init()) return;
    const now = this.ctx.currentTime;
    [0, 0.22].forEach((offset, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(i === 0 ? 92 : 76, now + offset);
      osc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.18);
      gain.gain.setValueAtTime(0.45, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }

  async startMicBlow(onBlow) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Microphone not supported");
    }
    this.init();
    this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const source = this.ctx.createMediaStreamSource(this.micStream);
    const analyser = this.ctx.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    this.micMonitoring = true;

    const check = () => {
      if (!this.micMonitoring) return;
      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const avg = sum / data.length;
      if (avg > 44) {
        this.stopMicBlow();
        onBlow();
        return;
      }
      requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  }

  stopMicBlow() {
    this.micMonitoring = false;
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
  }
}

window.audioEngine = new BirthdayAudioEngine();
