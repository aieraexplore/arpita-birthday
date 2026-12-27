(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  const unlockedPhotos = new Set();
  let lightboxIndex = 0;

  // ==================== 1. SINGLE-SECTION CHAPTER STATE MACHINE ====================
  const stageSections = Array.from(document.querySelectorAll(".stage-section"));
  const chapterDots = Array.from(document.querySelectorAll(".chapter-dot"));
  const stageToast = document.getElementById("stage-toast");
  let currentChapter = 0;
  let highestUnlockedChapter = 0;
  let toastTimer = null;

  function showToast(message) {
    if (!stageToast) return;
    stageToast.textContent = message;
    stageToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => stageToast.classList.remove("show"), 2900);
  }

  function updateStepperUI() {
    chapterDots.forEach((dot) => {
      const idx = Number(dot.getAttribute("data-chapter"));
      const isUnlocked = idx <= highestUnlockedChapter;
      dot.classList.toggle("unlocked", isUnlocked);
      dot.classList.toggle("locked", !isUnlocked);
      dot.classList.toggle("active", idx === currentChapter);
    });
  }

  function unlockNextChapter(nextIdx, toastMsg) {
    if (nextIdx <= highestUnlockedChapter || nextIdx >= stageSections.length) return;
    highestUnlockedChapter = nextIdx;
    updateStepperUI();

    const prevIdx = nextIdx - 1;
    const hint = document.querySelector(`[data-lock-hint="${prevIdx}"]`);
    const nextBtn = document.querySelector(`[data-go-next="${nextIdx}"]`);
    if (hint) hint.hidden = true;
    if (nextBtn) {
      nextBtn.hidden = false;
      setTimeout(() => {
        nextBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 260);
    }
    if (toastMsg) showToast(toastMsg);
  }

  function goToChapter(targetIdx, silent = false) {
    if (targetIdx < 0 || targetIdx >= stageSections.length) return;
    if (targetIdx > highestUnlockedChapter) {
      window.audioEngine.angryPuff();
      showToast("✨ Complete this surprise first to unlock the next chapter, Gullu!");
      return;
    }

    currentChapter = targetIdx;
    if (stageToast) stageToast.classList.remove("show");
    stageSections.forEach((sec) => {
      const idx = Number(sec.getAttribute("data-chapter-idx"));
      sec.classList.toggle("is-active", idx === targetIdx);
    });
    updateStepperUI();

    window.scrollTo({ top: 0, behavior: "instant" });

    if (!silent) {
      window.audioEngine.sparkleChime(1.06);
      window.fxEngine.spawnConfettiBurst(window.innerWidth / 2, 110, 26);
    }

    // Ensure graffiti canvas measures real dimensions once Chapter 2 is visible
    if (targetIdx === 1 && window.fxEngine && window.fxEngine.resizeGraffiti) {
      requestAnimationFrame(() => {
        window.fxEngine.resizeGraffiti();
        const art = document.getElementById("graffiti-svg-art");
        if (art) {
          art.classList.remove("animate-spray");
          void art.offsetWidth;
          art.classList.add("animate-spray");
        }
      });
    }
  }

  // Bind Next / Back / Stepper buttons
  document.querySelectorAll("[data-go-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToChapter(Number(btn.getAttribute("data-go-next")));
    });
  });

  document.querySelectorAll("[data-go-prev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToChapter(Number(btn.getAttribute("data-go-prev")));
    });
  });

  chapterDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToChapter(Number(dot.getAttribute("data-chapter")));
    });
  });

  updateStepperUI();

  // ==================== 2. MOUNT BUBU & DUDU STICKERS ====================
  if (window.mountBubuStickers) {
    window.mountBubuStickers();
  }

  // ==================== 3. ENTRANCE GIFT CURTAIN ====================
  const curtain = document.getElementById("entrance-curtain");
  const openGiftBtn = document.getElementById("open-gift-btn");

  function openBirthdayCurtain() {
    if (!curtain || curtain.classList.contains("opened")) return;
    window.audioEngine.init();
    window.audioEngine.giftOpen();
    curtain.classList.add("opening");

    const rect = openGiftBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    window.fxEngine.spawnConfettiBurst(cx, cy, 65);
    window.spawnFloatingHearts(cx, cy, 12);

    setTimeout(() => {
      curtain.classList.add("opened");
      document.body.classList.remove("curtain-locked");
      window.audioEngine.setMusicMode("musicbox");
      window.fxEngine.launchFirework(window.innerWidth * 0.28, window.innerHeight * 0.26, true, true);
      setTimeout(() => {
        window.fxEngine.launchFirework(window.innerWidth * 0.74, window.innerHeight * 0.24, false, true);
      }, 280);
    }, 440);
  }

  if (openGiftBtn) {
    openGiftBtn.addEventListener("click", openBirthdayCurtain);
  }

  // ==================== 4. AUDIO & HERO CONTROLS ====================
  const musicModeBtn = document.getElementById("music-mode-btn");
  const musicModeIcon = document.getElementById("music-mode-icon");
  const musicModeLabel = document.getElementById("music-mode-label");
  const muteBtn = document.getElementById("mute-btn");

  const musicModes = [
    { id: "musicbox", icon: "🎵", label: "Music Box" },
    { id: "birthday", icon: "🎂", label: "B'day Tune" },
    { id: "off", icon: "🌙", label: "SFX Only" }
  ];
  let musicIdx = 0;

  window.addEventListener("birthday:mp3-ready", () => {
    musicModes.splice(2, 0, { id: "mp3", icon: "🎧", label: "Our Song" });
  });

  if (musicModeBtn) {
    musicModeBtn.addEventListener("click", () => {
      musicIdx = (musicIdx + 1) % musicModes.length;
      const mode = musicModes[musicIdx];
      musicModeIcon.textContent = mode.icon;
      musicModeLabel.textContent = mode.label;
      window.audioEngine.setMusicMode(mode.id);
      window.audioEngine.sparkleChime(1.05);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      const muted = window.audioEngine.toggleMute();
      muteBtn.textContent = muted ? "🔇" : "🔊";
    });
  }

  const heroRevealBtn = document.getElementById("hero-reveal-btn");
  if (heroRevealBtn) {
    heroRevealBtn.addEventListener("click", () => {
      if (!unlockedPhotos.has(1)) {
        unlockPhoto(1, true);
        heroRevealBtn.textContent = "Chapter 2 Unlocked! Go Next 🎨 →";
      } else {
        goToChapter(1);
      }
    });
  }

  const heroConfettiBtn = document.getElementById("hero-confetti-btn");
  if (heroConfettiBtn) {
    heroConfettiBtn.addEventListener("click", (e) => {
      window.audioEngine.sparkleChime(1.15);
      window.fxEngine.spawnConfettiBurst(e.clientX || window.innerWidth / 2, e.clientY || 260, 50);
      window.spawnFloatingHearts(e.clientX || window.innerWidth / 2, e.clientY || 260, 9);
    });
  }

  // ==================== 5. ROTATING PET NAMES IN HERO ====================
  const nickEl = document.getElementById("rotating-nickname");
  if (nickEl && cfg.nicknames.length) {
    let nIdx = 0;
    setInterval(() => {
      nickEl.classList.add("swap-out");
      setTimeout(() => {
        nIdx = (nIdx + 1) % cfg.nicknames.length;
        nickEl.textContent = cfg.nicknames[nIdx];
        nickEl.classList.remove("swap-out");
      }, 320);
    }, 2400);
  }

  // ==================== 6. PHOTO UNLOCK SYSTEM & CHAPTER TRIGGERS ====================
  const memoriesCountEl = document.getElementById("memories-count");
  const vaultCountEl = document.getElementById("vault-count");
  const vaultGrid = document.getElementById("vault-grid");
  const memoriesPill = document.getElementById("memories-pill");

  function renderVault() {
    if (!vaultGrid) return;
    vaultGrid.innerHTML = cfg.photos
      .map((p, idx) => {
        const isUnlocked = unlockedPhotos.has(p.id);
        return `
          <button class="vault-thumb ${isUnlocked ? "unlocked" : "locked"}" data-vault-idx="${idx}" type="button" title="${isUnlocked ? p.title : "Locked Memory #" + p.id}">
            <img src="${p.src}" alt="${p.title}" style="object-position:${p.pos};" loading="lazy" />
            <span class="vault-thumb-badge">🔒</span>
          </button>
        `;
      })
      .join("");

    vaultGrid.querySelectorAll(".vault-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-vault-idx"));
        const photo = cfg.photos[idx];
        if (!unlockedPhotos.has(photo.id)) {
          unlockPhoto(photo.id, true);
        }
        openLightbox(idx);
      });
    });
  }

  function updateUnlockCounters() {
    const countText = `${unlockedPhotos.size} / ${cfg.photos.length}`;
    if (memoriesCountEl) memoriesCountEl.textContent = countText;
    if (vaultCountEl) vaultCountEl.textContent = countText;
    renderVault();
  }

  function checkChapterUnlockAfterPhoto(photoId) {
    if (photoId === 1) {
      if (heroRevealBtn) heroRevealBtn.textContent = "Go to Chapter 2: Graffiti Wall 🎨 →";
      unlockNextChapter(1, "🎉 Chapter 2 Unlocked: Birthday Graffiti Wall!");
    } else if (photoId === 2) {
      unlockNextChapter(2, "🎈 Chapter 3 Unlocked: Pop 6 Birthday Balloons!");
    } else if (photoId === 3) {
      unlockNextChapter(3, "😤❤️ Chapter 4 Unlocked: Cute Angry Bird & Sab Kuch!");
    } else if ((photoId === 4 || photoId === 5) && unlockedPhotos.has(4) && unlockedPhotos.has(5)) {
      unlockNextChapter(4, "🎂 Chapter 5 Unlocked: Birthday Cake & Candles!");
    } else if (photoId === 6) {
      unlockNextChapter(5, "💌 Chapter 6 Unlocked: Anuj's Sealed Wish Letter!");
    }
  }

  function unlockPhoto(photoId, celebrate = true) {
    const card = document.querySelector(`[data-photo-unlock="${photoId}"]`);
    if (unlockedPhotos.has(photoId)) return;
    unlockedPhotos.add(photoId);

    if (card) {
      card.classList.add("unlocked", "just-unlocked");
      if (celebrate) {
        const rect = card.getBoundingClientRect();
        const cx = rect.width ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const cy = rect.height ? rect.top + rect.height * 0.45 : window.innerHeight * 0.45;
        if (photoId === 7) {
          window.audioEngine.heartBeat();
          setTimeout(() => {
            window.audioEngine.wishFanfare();
            window.fxEngine.launchFireworksSalvo(7);
          }, 360);
        } else if (photoId === 6) {
          window.audioEngine.cakeCut();
          window.fxEngine.launchFireworksSalvo(4);
        } else {
          window.audioEngine.polaroidSnap();
        }
        window.fxEngine.spawnConfettiBurst(cx, cy, photoId >= 6 ? 68 : 38);
        window.spawnFloatingHearts(cx, cy, photoId >= 6 ? 12 : 7);
      }
    }
    updateUnlockCounters();
    checkChapterUnlockAfterPhoto(photoId);
  }

  document.querySelectorAll("[data-photo-unlock]").forEach((card) => {
    const id = Number(card.getAttribute("data-photo-unlock"));
    const activate = () => {
      if (!unlockedPhotos.has(id)) {
        unlockPhoto(id, true);
      } else {
        const idx = cfg.photos.findIndex((p) => p.id === id);
        if (idx >= 0) openLightbox(idx);
      }
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  if (memoriesPill) {
    memoriesPill.addEventListener("click", () => {
      if (highestUnlockedChapter >= 6) {
        goToChapter(6);
        setTimeout(() => document.getElementById("memory-vault")?.scrollIntoView({ behavior: "smooth" }), 120);
        return;
      }
      if (unlockedPhotos.size === 0) {
        showToast("💌 Tap Secret Memory #1 to unlock your first photo!");
        return;
      }
      const lastUnlockedId = Array.from(unlockedPhotos).pop();
      const idx = cfg.photos.findIndex((p) => p.id === lastUnlockedId);
      if (idx >= 0) openLightbox(idx);
    });
  }

  const unlockAllBtn = document.getElementById("unlock-all-btn");
  if (unlockAllBtn) {
    unlockAllBtn.addEventListener("click", () => {
      cfg.photos.forEach((p) => unlockPhoto(p.id, false));
      window.audioEngine.wishFanfare();
      window.fxEngine.launchFireworksSalvo(4);
      unlockAllBtn.textContent = "💖 All 7 Memories Unlocked!";
      unlockAllBtn.disabled = true;
    });
  }

  updateUnlockCounters();

  // ==================== 7. GRAFFITI STUDIO -> UNLOCKS PHOTO #2 & CHAPTER 3 ====================
  const sprayHintBadge = document.getElementById("spray-hint-badge");
  window.fxEngine.initGraffitiStudio(() => {
    if (sprayHintBadge) sprayHintBadge.textContent = "✨ Awesome graffiti! Secret Memory #2 unlocked!";
    unlockPhoto(2, true);
  });

  // ==================== 8. POP THE 6 BIRTHDAY BALLOONS -> UNLOCKS PHOTO #3 & CHAPTER 4 ====================
  const balloonsArena = document.getElementById("balloons-arena");
  const wishesGrid = document.getElementById("revealed-wishes-grid");
  const balloonProgress = document.getElementById("balloon-progress-pill");
  const reinflateBtn = document.getElementById("reinflate-balloons-btn");
  const photo3VeilSub = document.getElementById("photo3-veil-sub");
  let poppedCount = 0;

  function renderBalloons() {
    if (!balloonsArena) return;
    poppedCount = 0;
    if (balloonProgress) balloonProgress.innerHTML = `🎈 Popped: <strong>0 / ${cfg.balloons.length}</strong>`;
    if (reinflateBtn) reinflateBtn.hidden = true;

    balloonsArena.innerHTML = cfg.balloons
      .map(
        (b, i) => `
      <button class="balloon-btn" data-balloon-idx="${i}" style="--dur:${2.8 + (i % 3) * 0.45}s; --delay:${i * 0.18}s;" type="button" aria-label="Pop Birthday Balloon ${i + 1}">
        <svg class="balloon-svg" viewBox="0 0 110 158">
          <defs>
            <radialGradient id="bal-g-${i}" cx="35%" cy="28%" r="68%">
              <stop offset="0%" stop-color="${b.accent}" />
              <stop offset="55%" stop-color="${b.color}" />
              <stop offset="100%" stop-color="#3c0c26" />
            </radialGradient>
          </defs>
          <path d="M 55 112 Q 46 130 58 142 Q 64 150 53 158" fill="none" stroke="rgba(255,228,180,0.68)" stroke-width="2" />
          <polygon points="50,108 60,108 55,115" fill="${b.color}" />
          <path d="M 55 10 C 86 10, 99 36, 97 64 C 95 92, 74 109, 55 109 C 36 109, 15 92, 13 64 C 11 36, 24 10, 55 10 Z" fill="url(#bal-g-${i})" />
          <ellipse cx="38" cy="36" rx="10" ry="18" transform="rotate(-24 38 36)" fill="rgba(255,255,255,0.34)" />
          <text x="55" y="68" text-anchor="middle" font-size="26">${b.icon}</text>
        </svg>
      </button>
    `
      )
      .join("");

    balloonsArena.querySelectorAll(".balloon-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("popped")) return;
        const idx = Number(btn.getAttribute("data-balloon-idx"));
        const item = cfg.balloons[idx];
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.4;

        btn.classList.add("popped");
        window.audioEngine.balloonPop();
        window.fxEngine.spawnConfettiBurst(cx, cy, 34);
        window.spawnFloatingHearts(cx, cy, 6);

        poppedCount++;
        if (balloonProgress) {
          balloonProgress.innerHTML = `🎈 Popped: <strong>${poppedCount} / ${cfg.balloons.length}</strong>`;
        }

        if (wishesGrid && !wishesGrid.querySelector(`[data-wish-card="${idx}"]`)) {
          const card = document.createElement("div");
          card.className = "wish-popped-card";
          card.setAttribute("data-wish-card", String(idx));
          card.innerHTML = `
            <div class="wish-popped-tag">${item.icon} ${item.label}</div>
            <p class="wish-popped-text">${item.wish}</p>
          `;
          wishesGrid.appendChild(card);
        }

        if (poppedCount < 3 && photo3VeilSub) {
          photo3VeilSub.textContent = `Pop ${3 - poppedCount} more balloon${3 - poppedCount === 1 ? "" : "s"} to unlock! ✨`;
        }
        if (poppedCount === 3) {
          unlockPhoto(3, true);
        }
        if (poppedCount === cfg.balloons.length) {
          if (reinflateBtn) reinflateBtn.hidden = false;
          window.fxEngine.launchFireworksSalvo(3);
        }
      });
    });
  }

  renderBalloons();
  if (reinflateBtn) {
    reinflateBtn.addEventListener("click", () => {
      window.audioEngine.sparkleChime(1.1);
      renderBalloons();
    });
  }

  // ==================== 9. ANGRY BIRD GUSSA METER -> UNLOCKS PHOTOS #4, #5 & CHAPTER 5 ====================
  const sabGrid = document.getElementById("sab-kuch-grid");
  if (sabGrid) {
    sabGrid.innerHTML = cfg.sabKuchCards
      .map(
        (c) => `
      <div class="sab-card">
        <div class="sab-icon">${c.icon}</div>
        <h3>${c.title}</h3>
        <p>${c.text}</p>
      </div>
    `
      )
      .join("");
  }

  let gussaLevel = 100;
  const gussaFill = document.getElementById("gussa-fill");
  const gussaPercent = document.getElementById("gussa-percent");
  const gussaStatus = document.getElementById("gussa-status-label");
  const gussaReaction = document.getElementById("gussa-reaction-text");
  const angrySticker = document.getElementById("angry-bubu-sticker");

  document.querySelectorAll(".melt-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const amount = Number(btn.getAttribute("data-melt") || 25);
      const msg = btn.getAttribute("data-msg") || "Sweet love sent! 💕";
      gussaLevel = Math.max(0, gussaLevel - amount);

      window.audioEngine.kissMwah();
      window.spawnFloatingHearts(e.clientX || window.innerWidth / 2, e.clientY || 360, 8);

      if (gussaFill) {
        gussaFill.style.width = `${gussaLevel === 0 ? 100 : gussaLevel}%`;
        if (gussaLevel === 0) gussaFill.classList.add("melted");
      }

      if (gussaLevel > 0) {
        if (gussaPercent) gussaPercent.textContent = `${gussaLevel}% Gussa Left`;
        if (gussaStatus) gussaStatus.textContent = gussaLevel <= 50 ? "🥺 Almost Melting..." : "😤 Still Slightly Pouting!";
        if (gussaReaction) gussaReaction.textContent = msg;
        if (gussaLevel <= 50) unlockPhoto(4, true);
      } else {
        if (gussaPercent) gussaPercent.textContent = "100% Melted & Smiling 🥰";
        if (gussaStatus) gussaStatus.textContent = "🥰 Gussa 100% Melted — Happy Gullu!";
        if (gussaReaction) gussaReaction.textContent = "Mission accomplished! Both Spark Darkroom Memories (#4 & #5) are unlocked below 💕✨";
        if (angrySticker) angrySticker.classList.add("is-melted");
        unlockPhoto(4, true);
        setTimeout(() => unlockPhoto(5, true), 380);
      }
    });
  });

  // ==================== 10. ROYAL CAKE & CANDLES -> UNLOCKS SPOTLIGHT PHOTO #6 & CHAPTER 6 ====================
  const candles = Array.from(document.querySelectorAll(".candle-item"));
  const candlesLeftEl = document.getElementById("candles-left");
  const cakeWishBanner = document.getElementById("cake-wish-banner");
  const cakeGlow = document.getElementById("cake-glow-backdrop");
  const cakeWrapper = document.getElementById("birthday-cake-wrapper");
  const blowAllBtn = document.getElementById("blow-all-btn");
  const micBlowBtn = document.getElementById("mic-blow-btn");
  const cutCakeBtn = document.getElementById("cut-cake-btn");
  const relightBtn = document.getElementById("relight-btn");

  function getLitCandles() {
    return candles.filter((c) => c.classList.contains("lit"));
  }

  function extinguishCandle(candle, silent = false) {
    if (!candle.classList.contains("lit")) return;
    candle.classList.remove("lit");
    candle.classList.remove("smoking");
    void candle.offsetWidth;
    candle.classList.add("smoking");
    if (!silent) window.audioEngine.candleBlow();
    checkAllCandlesBlown();
  }

  function checkAllCandlesBlown() {
    const remaining = getLitCandles().length;
    if (candlesLeftEl) candlesLeftEl.textContent = String(remaining);

    if (remaining === 0) {
      if (cakeGlow) cakeGlow.classList.add("dimmed");
      if (cakeWishBanner) {
        cakeWishBanner.innerHTML = "✨ Wish Made! Happiest Birthday, Meri Arpita! Now cut the cake! 🎂🎉";
      }
      if (blowAllBtn) blowAllBtn.hidden = true;
      if (micBlowBtn) micBlowBtn.hidden = true;
      if (cutCakeBtn) cutCakeBtn.hidden = false;
      if (relightBtn) relightBtn.hidden = false;

      window.audioEngine.wishFanfare();
      window.fxEngine.launchFireworksSalvo(5);
    }
  }

  candles.forEach((c) => {
    c.addEventListener("click", () => extinguishCandle(c, false));
  });

  if (blowAllBtn) {
    blowAllBtn.addEventListener("click", () => {
      const lit = getLitCandles();
      lit.forEach((c, i) => {
        setTimeout(() => extinguishCandle(c, i > 0), i * 110);
      });
    });
  }

  if (micBlowBtn) {
    micBlowBtn.addEventListener("click", async () => {
      if (window.audioEngine.micMonitoring) {
        window.audioEngine.stopMicBlow();
        micBlowBtn.textContent = "🎤 Blow with Mic";
        return;
      }
      try {
        micBlowBtn.textContent = "🌬️ Listening… Blow Now!";
        await window.audioEngine.startMicBlow(() => {
          micBlowBtn.textContent = "🎤 Blow with Mic";
          const lit = getLitCandles();
          lit.forEach((c, i) => setTimeout(() => extinguishCandle(c, i > 0), i * 95));
        });
      } catch (err) {
        micBlowBtn.textContent = "🎤 Mic unavailable — Tap Blow!";
      }
    });
  }

  if (cutCakeBtn) {
    cutCakeBtn.addEventListener("click", () => {
      if (cakeWrapper) cakeWrapper.classList.add("cake-sliced");
      cutCakeBtn.textContent = "🍰 Cake Cut! Royal Spotlight Revealed 👑";
      unlockPhoto(6, true);
      document.getElementById("royal-spotlight-wrap")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  if (relightBtn) {
    relightBtn.addEventListener("click", () => {
      window.audioEngine.candleLight();
      candles.forEach((c) => {
        c.classList.add("lit");
        c.classList.remove("smoking");
      });
      if (cakeGlow) cakeGlow.classList.remove("dimmed");
      if (cakeWishBanner) {
        cakeWishBanner.innerHTML = `🕯️ Tap each glowing candle to blow it out! (<span id="candles-left">${candles.length}</span> left)`;
      }
      if (blowAllBtn) blowAllBtn.hidden = false;
      if (micBlowBtn) micBlowBtn.hidden = false;
      if (cutCakeBtn) cutCakeBtn.hidden = true;
      relightBtn.hidden = true;
    });
  }

  // ==================== 11. 3D SEALED ENVELOPE -> UNLOCKS GRAND FINALE (CHAPTER 7) ====================
  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const letterPaper = document.getElementById("birthday-letter-paper");
  const letterSalutation = document.getElementById("letter-salutation");
  const letterBody = document.getElementById("letter-body");
  const letterSignoff = document.getElementById("letter-signoff");
  const letterSignature = document.getElementById("letter-signature");
  const sendHugBtn = document.getElementById("send-hug-btn");
  const hugCounterNote = document.getElementById("hug-counter-note");
  let letterOpened = false;
  let hugsSent = 0;

  function openBirthdayLetter() {
    if (letterOpened) return;
    letterOpened = true;
    window.audioEngine.envelopeOpen();
    envelopeWrapper.classList.add("opened");

    const rect = envelopeWrapper.getBoundingClientRect();
    window.fxEngine.spawnConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);

    if (letterSalutation) letterSalutation.textContent = cfg.letter.salutation;
    if (letterBody) {
      letterBody.innerHTML = cfg.letter.paragraphs
        .map((para, i) => `<p style="animation-delay:${i * 0.14}s">${para}</p>`)
        .join("");
    }
    if (letterSignoff) letterSignoff.textContent = cfg.letter.signOff;
    if (letterSignature) letterSignature.textContent = cfg.letter.signature;

    setTimeout(() => {
      if (letterPaper) {
        letterPaper.hidden = false;
        letterPaper.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      unlockNextChapter(6, "🎆 Final Surprise Unlocked: My Favourite Picture & Fireworks!");
    }, 520);
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", openBirthdayLetter);
    envelopeWrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBirthdayLetter();
      }
    });
  }

  if (sendHugBtn) {
    sendHugBtn.addEventListener("click", (e) => {
      hugsSent++;
      window.audioEngine.kissMwah();
      window.spawnFloatingHearts(e.clientX || window.innerWidth / 2, e.clientY || 420, 14);
      window.fxEngine.spawnConfettiBurst(e.clientX || window.innerWidth / 2, e.clientY || 420, 32);
      if (hugCounterNote) {
        hugCounterNote.textContent =
          hugsSent === 1
            ? "🤗 Tightest hug received by Anuj! Sending 1000x back to you, Meri Sona 💕"
            : `🤗 ${hugsSent} warm hugs delivered to Anuj! Infinite hugs & love forever 💞🥰`;
      }
    });
  }

  // ==================== 12. GRAND FINALE FIREWORKS & REPLAY ====================
  const launchFwBtn = document.getElementById("launch-fireworks-btn");
  if (launchFwBtn) {
    launchFwBtn.addEventListener("click", () => {
      window.audioEngine.wishFanfare();
      window.fxEngine.launchFireworksSalvo(8);
    });
  }

  const replayBtn = document.getElementById("replay-all-btn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      goToChapter(0, true);
      setTimeout(() => {
        if (curtain) {
          curtain.classList.remove("opened", "opening");
          document.body.classList.add("curtain-locked");
        }
      }, 220);
    });
  }

  // ==================== 13. FULLSCREEN LIGHTBOX ====================
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function renderLightbox() {
    const p = cfg.photos[lightboxIndex];
    if (!p) return;
    lightboxImg.src = p.src;
    lightboxImg.alt = p.title;
    lightboxTitle.textContent = p.title;
    lightboxCaption.textContent = p.caption;
  }

  function openLightbox(idx) {
    lightboxIndex = (idx + cfg.photos.length) % cfg.photos.length;
    renderLightbox();
    if (lightbox) lightbox.hidden = false;
    window.audioEngine.sparkleChime(1.08);
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + cfg.photos.length) % cfg.photos.length;
    renderLightbox();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % cfg.photos.length;
    renderLightbox();
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      lightboxIndex = (lightboxIndex - 1 + cfg.photos.length) % cfg.photos.length;
      renderLightbox();
    }
    if (e.key === "ArrowRight") {
      lightboxIndex = (lightboxIndex + 1) % cfg.photos.length;
      renderLightbox();
    }
  });
})();
