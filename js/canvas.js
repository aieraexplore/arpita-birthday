(function () {
  // ==================== 1. STARLIT SKY + FLOATING LANTERNS ====================
  const skyCanvas = document.getElementById("sky-canvas");
  const skyCtx = skyCanvas ? skyCanvas.getContext("2d") : null;
  let stars = [];
  let lanterns = [];
  let shootingStars = [];

  function resizeSky() {
    if (!skyCanvas) return;
    skyCanvas.width = window.innerWidth;
    skyCanvas.height = window.innerHeight;
    const starCount = Math.min(180, Math.floor((skyCanvas.width * skyCanvas.height) / 9000));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * skyCanvas.width,
      y: Math.random() * skyCanvas.height,
      r: Math.random() * 1.6 + 0.4,
      baseAlpha: Math.random() * 0.55 + 0.25,
      speed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.72 ? "#ffd6e6" : Math.random() > 0.5 ? "#ffe7b3" : "#ffffff"
    }));

    const lanternCount = skyCanvas.width < 600 ? 7 : 13;
    lanterns = Array.from({ length: lanternCount }, () => createLantern(true));
  }

  function createLantern(randomY = false) {
    const w = skyCanvas ? skyCanvas.width : 1200;
    const h = skyCanvas ? skyCanvas.height : 800;
    const scale = Math.random() * 0.65 + 0.55;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 40 + Math.random() * 100,
      scale,
      speedY: (Math.random() * 0.28 + 0.16) * scale,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: Math.random() * 0.45 + 0.2,
      flickerPhase: Math.random() * Math.PI * 2
    };
  }

  function drawSky(time) {
    if (!skyCtx || !skyCanvas) return;
    skyCtx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);

    // Stars
    for (const s of stars) {
      const alpha = s.baseAlpha + Math.sin(time * s.speed * 0.12 + s.phase) * 0.3;
      skyCtx.globalAlpha = Math.max(0.08, Math.min(1, alpha));
      skyCtx.fillStyle = s.tint;
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    // Occasional gentle shooting star
    if (Math.random() < 0.004 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * skyCanvas.width * 0.8 + skyCanvas.width * 0.1,
        y: Math.random() * skyCanvas.height * 0.35,
        vx: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 6 + 6),
        vy: Math.random() * 3 + 2.5,
        life: 1
      });
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.024;
      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }
      const grad = skyCtx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
      grad.addColorStop(0, `rgba(255, 232, 185, ${st.life})`);
      grad.addColorStop(1, "rgba(255, 130, 175, 0)");
      skyCtx.globalAlpha = 1;
      skyCtx.strokeStyle = grad;
      skyCtx.lineWidth = 2;
      skyCtx.beginPath();
      skyCtx.moveTo(st.x, st.y);
      skyCtx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
      skyCtx.stroke();
    }

    // Floating Candlelight Sky Lanterns
    for (let i = 0; i < lanterns.length; i++) {
      const l = lanterns[i];
      l.y -= l.speedY;
      l.x += Math.sin(time * 0.0006 + l.driftPhase) * l.driftAmp;
      if (l.y < -60) {
        lanterns[i] = createLantern(false);
        continue;
      }
      const glowPulse = 0.82 + Math.sin(time * 0.005 + l.flickerPhase) * 0.14;
      const r = 18 * l.scale;

      // Ambient lantern aura
      const aura = skyCtx.createRadialGradient(l.x, l.y, 1, l.x, l.y, r * 2.5);
      aura.addColorStop(0, `rgba(255, 198, 120, ${0.34 * glowPulse})`);
      aura.addColorStop(0.5, `rgba(255, 107, 157, ${0.12 * glowPulse})`);
      aura.addColorStop(1, "rgba(255, 107, 157, 0)");
      skyCtx.globalAlpha = 1;
      skyCtx.fillStyle = aura;
      skyCtx.beginPath();
      skyCtx.arc(l.x, l.y, r * 2.5, 0, Math.PI * 2);
      skyCtx.fill();

      // Lantern paper body
      const w = 13 * l.scale;
      const h = 17 * l.scale;
      const bodyGrad = skyCtx.createLinearGradient(l.x, l.y - h / 2, l.x, l.y + h / 2);
      bodyGrad.addColorStop(0, `rgba(255, 150, 120, ${0.5 * glowPulse})`);
      bodyGrad.addColorStop(0.6, `rgba(255, 205, 120, ${0.72 * glowPulse})`);
      bodyGrad.addColorStop(1, `rgba(255, 245, 205, ${0.88 * glowPulse})`);
      skyCtx.fillStyle = bodyGrad;
      skyCtx.beginPath();
      skyCtx.roundRect(l.x - w / 2, l.y - h / 2, w, h, 4 * l.scale);
      skyCtx.fill();
    }

    skyCtx.globalAlpha = 1;
  }

  // ==================== 2. GLOBAL FIREWORKS & CONFETTI OVERLAY ====================
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
  let particles = [];
  let rockets = [];

  function resizeFx() {
    if (!fxCanvas) return;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }

  const FX_COLORS = ["#ff5c93", "#ffd27d", "#ff3d77", "#d7a6ff", "#ff9e80", "#fff3d1", "#70e1ff"];

  function spawnConfettiBurst(x, y, count = 42) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 2.5;
      particles.push({
        kind: Math.random() > 0.35 ? "confetti" : "heart",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        gravity: 0.16,
        drag: 0.975,
        size: Math.random() * 6 + 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
        life: 1,
        decay: Math.random() * 0.012 + 0.008
      });
    }
  }

  function launchFirework(targetX, targetY, heartShape = false, silent = false) {
    if (!fxCanvas) return;
    const x = targetX ?? (Math.random() * fxCanvas.width * 0.72 + fxCanvas.width * 0.14);
    const y = targetY ?? (Math.random() * fxCanvas.height * 0.42 + fxCanvas.height * 0.14);
    rockets.push({
      x: x + (Math.random() - 0.5) * 90,
      y: fxCanvas.height + 10,
      tx: x,
      ty: y,
      speed: 13 + Math.random() * 4,
      color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      heartShape,
      silent
    });
    if (!silent && window.audioEngine) {
      window.audioEngine.fireworkLaunch();
    }
  }

  function explodeFirework(x, y, baseColor, heartShape, silent) {
    if (!silent && window.audioEngine) {
      window.audioEngine.fireworkBoom();
    }
    const count = heartShape ? 68 : 56;
    for (let i = 0; i < count; i++) {
      let vx, vy;
      if (heartShape) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = 0.26 + Math.random() * 0.08;
        vx = hx * scale;
        vy = hy * scale;
      } else {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
        const speed = Math.random() * 5.2 + 1.8;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }
      particles.push({
        kind: "spark",
        x,
        y,
        vx,
        vy,
        gravity: 0.065,
        drag: 0.965,
        size: Math.random() * 2.8 + 1.8,
        color: Math.random() > 0.35 ? baseColor : "#ffeaa7",
        life: 1,
        decay: Math.random() * 0.015 + 0.012
      });
    }
  }

  function launchFireworksSalvo(count = 6) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        launchFirework(undefined, undefined, i % 2 === 0, i > 3);
      }, i * 320);
    }
  }

  function drawMiniHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.25, -size * 0.55, -size * 1.1, 0, -size * 0.35);
    ctx.bezierCurveTo(size * 0.55, -size * 1.1, size, -size * 0.25, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawFx() {
    if (!fxCtx || !fxCanvas) return;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    // Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      const dx = r.tx - r.x;
      const dy = r.ty - r.y;
      const dist = Math.hypot(dx, dy);
      if (dist < r.speed + 6) {
        explodeFirework(r.tx, r.ty, r.color, r.heartShape, r.silent);
        rockets.splice(i, 1);
        continue;
      }
      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;

      fxCtx.fillStyle = "#fff3d1";
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
      fxCtx.fill();

      particles.push({
        kind: "spark",
        x: r.x,
        y: r.y,
        vx: (Math.random() - 0.5) * 0.8,
        vy: Math.random() * 1.2,
        gravity: 0.02,
        drag: 0.94,
        size: 1.7,
        color: r.color,
        life: 0.65,
        decay: 0.045
      });
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      if (p.kind === "spark") {
        fxCtx.globalAlpha = Math.max(0, p.life);
        fxCtx.fillStyle = p.color;
        fxCtx.shadowBlur = 10;
        fxCtx.shadowColor = p.color;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.shadowBlur = 0;
      } else if (p.kind === "heart") {
        drawMiniHeart(fxCtx, p.x, p.y, p.size, p.color, Math.max(0, p.life));
      } else {
        p.rot += p.vRot;
        fxCtx.save();
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.globalAlpha = Math.max(0, p.life);
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        fxCtx.restore();
      }
    }
    fxCtx.globalAlpha = 1;
  }

  // ==================== 3. FLOATING DOM HEARTS HELPER ====================
  function spawnFloatingHearts(x, y, count = 6) {
    const emojis = ["💕", "💖", "✨", "🥰", "💗", "🌸"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "float-burst-heart";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const spreadX = (Math.random() - 0.5) * 90;
      const spreadY = -(Math.random() * 65 + 45);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${spreadX}px`);
      el.style.setProperty("--dy", `${spreadY}px`);
      el.style.fontSize = `${14 + Math.random() * 12}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1100);
    }
  }

  // ==================== 4. INTERACTIVE GRAFFITI SPRAY-PAINT STUDIO ====================
  function initGraffitiStudio(onEnoughSpray) {
    const canvas = document.getElementById("graffiti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let color = "#ff5c93";
    let mode = "spray"; // "spray" | "heart" | "star"
    let painting = false;
    let sprayStrokes = 0;
    let lastSound = 0;
    let unlockedTriggered = false;

    function fitCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const snapshot = document.createElement("canvas");
      snapshot.width = canvas.width || 1;
      snapshot.height = canvas.height || 1;
      if (canvas.width > 0 && canvas.height > 0) {
        snapshot.getContext("2d").drawImage(canvas, 0, 0);
      }
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      if (snapshot.width > 1) {
        ctx.drawImage(snapshot, 0, 0, rect.width, rect.height);
      }
    }

    fitCanvas();
    window.addEventListener("resize", fitCanvas);
    window.fxEngine.resizeGraffiti = fitCanvas;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    }

    function paintAt(x, y) {
      const now = performance.now();
      if (now - lastSound > 95 && window.audioEngine) {
        window.audioEngine.sprayBurst();
        lastSound = now;
      }

      if (mode === "spray") {
        // Soft neon glow core
        const glow = ctx.createRadialGradient(x, y, 1, x, y, 22);
        glow.addColorStop(0, color + "55");
        glow.addColorStop(1, color + "00");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        // Aerosol mist dots
        ctx.fillStyle = color;
        for (let i = 0; i < 36; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * Math.random() * 24;
          const dotSize = Math.random() * 2.2 + 0.6;
          ctx.globalAlpha = Math.random() * 0.75 + 0.2;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
        // Occasional paint drip
        if (Math.random() < 0.08) {
          ctx.globalAlpha = 0.65;
          ctx.fillRect(x - 1.2, y, 2.4, 14 + Math.random() * 24);
        }
        ctx.globalAlpha = 1;
      } else if (mode === "heart") {
        ctx.shadowBlur = 14;
        ctx.shadowColor = color;
        drawMiniHeart(ctx, x, y, 12 + Math.random() * 6, color, 0.92);
        ctx.shadowBlur = 0;
      } else if (mode === "star") {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = color;
        const r = 10 + Math.random() * 5;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
        ctx.restore();
      }

      sprayStrokes++;
      if (!unlockedTriggered && sprayStrokes >= 14 && typeof onEnoughSpray === "function") {
        unlockedTriggered = true;
        onEnoughSpray();
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      painting = true;
      canvas.setPointerCapture(e.pointerId);
      const { x, y } = getPos(e);
      paintAt(x, y);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!painting) return;
      const { x, y } = getPos(e);
      paintAt(x, y);
    });
    const endPaint = () => { painting = false; };
    canvas.addEventListener("pointerup", endPaint);
    canvas.addEventListener("pointercancel", endPaint);

    // Wire toolbar controls
    document.querySelectorAll("[data-spray-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-spray-color]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        color = btn.getAttribute("data-spray-color");
        window.audioEngine.sprayShake();
      });
    });

    document.querySelectorAll("[data-spray-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-spray-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        mode = btn.getAttribute("data-spray-mode");
        window.audioEngine.sparkleChime(1.1);
      });
    });

    const clearBtn = document.getElementById("graffiti-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        window.audioEngine.sprayShake();
      });
    }

    const replayBtn = document.getElementById("graffiti-replay-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        const art = document.getElementById("graffiti-svg-art");
        if (!art) return;
        art.classList.remove("animate-spray");
        void art.offsetWidth;
        art.classList.add("animate-spray");
        window.audioEngine.sprayShake();
        setTimeout(() => window.audioEngine.sprayBurst(), 240);
      });
    }
  }

  // ==================== MAIN ANIMATION LOOP ====================
  function loop(time) {
    drawSky(time);
    drawFx();
    requestAnimationFrame(loop);
  }

  resizeSky();
  resizeFx();
  window.addEventListener("resize", () => {
    resizeSky();
    resizeFx();
  });
  requestAnimationFrame(loop);

  // Subtle ambient cursor sparkles
  let lastTrail = 0;
  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastTrail < 65) return;
    lastTrail = now;
    if (!fxCanvas) return;
    particles.push({
      kind: "spark",
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -Math.random() * 0.8 - 0.2,
      gravity: 0.01,
      drag: 0.96,
      size: Math.random() * 1.8 + 1,
      color: Math.random() > 0.5 ? "#ffd27d" : "#ff85b3",
      life: 0.7,
      decay: 0.032
    });
  });

  window.fxEngine = {
    spawnConfettiBurst,
    launchFirework,
    launchFireworksSalvo,
    initGraffitiStudio
  };
  window.spawnFloatingHearts = spawnFloatingHearts;
})();
