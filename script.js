/* =====================================================================
   डिजिटल लग्नपत्रिका — सौरभ आणि मंगल
   Interactive Animations, 3D Patrika Opening, Countdown & Audio
   ===================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

  function toDevanagari(num, padLength = 2) {
    const str = String(Math.max(0, Math.floor(num))).padStart(padLength, '0');
    return str.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
  }

  /* -------------------------------------------------------------------
     1. 3D PATRIKA OPENING ANIMATION + FLOWER & BLOSSOM BURST
     ------------------------------------------------------------------- */
  const body = document.body;
  const openingScreen = document.getElementById('openingScreen');
  const openPatrikaBtn = document.getElementById('openPatrikaBtn');
  const mainInvitation = document.getElementById('mainInvitation');
  const burstLayer = document.getElementById('burstLayer');
  const replayOpeningBtn = document.getElementById('replayOpeningBtn');

  let isOpening = false;
  let petalBoostUntil = 0;

  function createFlowerBurst() {
    if (prefersReducedMotion || !burstLayer) return;

    // Golden shockwave ring
    const ring = document.createElement('div');
    ring.className = 'shockwave-ring';
    burstLayer.appendChild(ring);
    window.setTimeout(() => ring.remove(), 1250);

    // Rich mix of marigold, rose, jasmine blossoms & gold sparkle shapes
    const palette = [
      { bg: 'radial-gradient(circle at 35% 35%, #FFE07D, #F58F18 65%, #BA4E04)', shape: 'petal', w: 18, h: 14 },
      { bg: 'radial-gradient(circle at 35% 35%, #FFF0A6, #F7B724 65%, #C97D0C)', shape: 'petal', w: 16, h: 12 },
      { bg: 'radial-gradient(circle at 35% 35%, #FF6B7B, #C91D34 65%, #7E0D1E)', shape: 'rose', w: 20, h: 16 },
      { bg: 'radial-gradient(circle at 40% 40%, #FFFFFF, #F7EFE0 78%)', shape: 'jasmine', w: 13, h: 13 },
      { bg: 'radial-gradient(circle, #FFF8D6 0%, #D4AF37 70%)', shape: 'spark', w: 8, h: 8 },
    ];

    const count = window.innerWidth < 600 ? 44 : 68;
    const maxRadius = Math.min(window.innerWidth, window.innerHeight) * 0.62;

    for (let i = 0; i < count; i++) {
      const item = palette[i % palette.length];
      const el = document.createElement('span');
      el.className = 'burst-particle';

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = maxRadius * (0.35 + Math.random() * 0.78);
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 55;
      const rot = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 380);
      const dur = 1.25 + Math.random() * 0.95;
      const sc = 0.75 + Math.random() * 0.75;

      el.style.width = `${item.w}px`;
      el.style.height = `${item.h}px`;
      el.style.background = item.bg;
      el.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      el.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      el.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      el.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      el.style.setProperty('--sc', sc.toFixed(2));
      el.style.animationDelay = `${(Math.random() * 0.14).toFixed(2)}s`;

      if (item.shape === 'petal') {
        el.style.borderRadius = '70% 25% 70% 25%';
        el.style.boxShadow = '0 2px 6px rgba(130, 52, 6, 0.25)';
      } else if (item.shape === 'rose') {
        el.style.borderRadius = '60% 40% 65% 35%';
        el.style.boxShadow = '0 2px 8px rgba(80, 5, 16, 0.32)';
      } else if (item.shape === 'jasmine') {
        el.style.borderRadius = '50%';
        el.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.7)';
      } else {
        el.style.borderRadius = '50%';
        el.style.boxShadow = '0 0 12px rgba(247, 227, 155, 0.95)';
      }

      burstLayer.appendChild(el);
      window.setTimeout(() => el.remove(), (dur + 0.3) * 1000);
    }
  }

  function openPatrika() {
    if (isOpening || !openingScreen) return;
    isOpening = true;

    // 1. Trigger celebratory flower & blossom shower burst
    createFlowerBurst();
    petalBoostUntil = performance.now() + 3600;

    // 2. Swing the 3D patrika doors open
    openingScreen.classList.add('is-opening');

    // 3. Reveal main invitation underneath after the doors open dramatically
    const revealDelay = prefersReducedMotion ? 150 : 1280;
    window.setTimeout(() => {
      body.classList.remove('patrika-locked');
      mainInvitation.removeAttribute('inert');
      mainInvitation.setAttribute('aria-hidden', 'false');
      openingScreen.classList.add('is-opened');
      window.scrollTo({ top: 0, behavior: 'auto' });

      // Trigger scroll reveals for visible hero/top elements
      initScrollReveals();

      // Show auto-scroll control & begin gentle guided reading tour
      showAutoScrollButton();
      if (!prefersReducedMotion) {
        startAutoScroll(0);
      }

      // Secondary gentle blossom shower as full card settles in
      window.setTimeout(() => {
        if (!prefersReducedMotion) createFlowerBurst();
      }, 280);
    }, revealDelay);
  }

  function replayOpening() {
    if (!openingScreen) return;
    isOpening = false;
    stopAutoScroll(true);
    hideAutoScrollButton();
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    openingScreen.classList.remove('is-opened', 'is-opening');
    body.classList.add('patrika-locked');
    mainInvitation.setAttribute('aria-hidden', 'true');
    mainInvitation.setAttribute('inert', '');
    window.setTimeout(() => {
      if (openPatrikaBtn) openPatrikaBtn.focus({ preventScroll: true });
    }, 120);
  }

  if (openPatrikaBtn) {
    openPatrikaBtn.addEventListener('click', openPatrika);
  }
  if (replayOpeningBtn) {
    replayOpeningBtn.addEventListener('click', replayOpening);
  }

  /* -------------------------------------------------------------------
     2. CONTINUOUS FALLING MARIGOLD PETALS & GOLDEN PARTICLES (CANVAS)
     ------------------------------------------------------------------- */
  const canvas = document.getElementById('blossomCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  let cw = 0;
  let ch = 0;
  let dpr = 1;
  const petals = [];
  const sparkles = [];

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const PETAL_COLORS = [
    ['#FFA931', '#E56D10'], // saffron marigold
    ['#FFD04D', '#D9930F'], // golden marigold
    ['#DE384C', '#961224'], // royal rose
    ['#FFFBF2', '#EDE0C7'], // jasmine blossom
  ];

  function spawnPetal(randomY = false) {
    const colorPair = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    const isJasmine = colorPair[0] === '#FFFBF2';
    return {
      x: Math.random() * (cw || 400),
      y: randomY ? Math.random() * (ch || 700) : -20 - Math.random() * 40,
      size: isJasmine ? 4.5 + Math.random() * 3.5 : 6 + Math.random() * 6.5,
      speedY: 0.45 + Math.random() * 0.9,
      driftX: (Math.random() - 0.5) * 0.45,
      swayAmp: 0.5 + Math.random() * 1.1,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.018,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.032,
      alpha: 0.62 + Math.random() * 0.34,
      colorA: colorPair[0],
      colorB: colorPair[1],
      isJasmine,
    };
  }

  function spawnSparkle(randomY = false) {
    return {
      x: Math.random() * (cw || 400),
      y: randomY ? Math.random() * (ch || 700) : (ch || 700) + 12,
      r: 1.1 + Math.random() * 2.1,
      speedY: -0.22 - Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.035,
      alpha: 0.3 + Math.random() * 0.55,
    };
  }

  function initParticles() {
    if (!canvas || !ctx || prefersReducedMotion) return;
    resizeCanvas();
    const isMobile = cw < 640;
    const petalCount = isMobile ? 16 : 26;
    const sparkleCount = isMobile ? 14 : 24;
    petals.length = 0;
    sparkles.length = 0;
    for (let i = 0; i < petalCount; i++) petals.push(spawnPetal(true));
    for (let i = 0; i < sparkleCount; i++) sparkles.push(spawnSparkle(true));
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.globalAlpha = p.alpha;

    const grad = ctx.createRadialGradient(-p.size * 0.25, -p.size * 0.25, 0.5, 0, 0, p.size);
    grad.addColorStop(0, p.colorA);
    grad.addColorStop(1, p.colorB);
    ctx.fillStyle = grad;

    if (p.isJasmine) {
      // Delicate 5-petal mini jasmine blossom
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 5);
        ctx.beginPath();
        ctx.ellipse(p.size * 0.45, 0, p.size * 0.48, p.size * 0.26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#EAB83A';
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Organic curved marigold/rose petal
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.9);
      ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.5, p.size * 0.85, p.size * 0.75, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.75, -p.size * 0.95, -p.size * 0.5, 0, -p.size * 0.9);
      ctx.fill();
    }

    ctx.restore();
  }

  function animateCanvas(now) {
    if (!ctx || prefersReducedMotion) return;
    ctx.clearRect(0, 0, cw, ch);

    const boosted = now < petalBoostUntil;
    const speedMul = boosted ? 1.85 : 1;

    // Golden floating sparkles
    for (let i = 0; i < sparkles.length; i++) {
      const s = sparkles[i];
      s.phase += s.pulseSpeed;
      s.y += s.speedY * (boosted ? 1.4 : 1);
      s.x += Math.sin(s.phase) * 0.18;

      if (s.y < -10) {
        sparkles[i] = spawnSparkle(false);
        continue;
      }

      const twinkle = 0.45 + 0.55 * Math.sin(s.phase);
      ctx.save();
      ctx.globalAlpha = s.alpha * twinkle;
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.2);
      g.addColorStop(0, '#FFF8D6');
      g.addColorStop(0.45, 'rgba(212, 175, 55, 0.75)');
      g.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Falling marigold, rose & jasmine petals
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.swayPhase += p.swaySpeed;
      p.x += p.driftX + Math.sin(p.swayPhase) * p.swayAmp * 0.45;
      p.y += p.speedY * speedMul;
      p.rotation += p.rotSpeed * speedMul;

      if (p.y > ch + 28 || p.x < -30 || p.x > cw + 30) {
        petals[i] = spawnPetal(false);
        continue;
      }
      drawPetal(p);
    }

    window.requestAnimationFrame(animateCanvas);
  }

  window.addEventListener('resize', resizeCanvas, { passive: true });
  initParticles();
  if (!prefersReducedMotion && ctx) {
    window.requestAnimationFrame(animateCanvas);
  }

  /* -------------------------------------------------------------------
     3. SCROLL-TRIGGERED REVEAL ANIMATIONS
     ------------------------------------------------------------------- */
  let revealObserver = null;
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------------------------------------------------------
     4. LIVE WEDDING COUNTDOWN (TARGET: 31 DECEMBER 2026, 12:30 PM LOCAL)
     ------------------------------------------------------------------- */
  const targetTime = new Date(2026, 11, 31, 12, 30, 0).getTime(); // 31 Dec 2026, 12:30 PM local time
  const countdownGrid = document.getElementById('countdownGrid');
  const countdownComplete = document.getElementById('countdownComplete');
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  let countdownInterval = null;

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      if (countdownGrid) countdownGrid.classList.add('hidden');
      if (countdownComplete) countdownComplete.classList.remove('hidden');
      if (countdownInterval) clearInterval(countdownInterval);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = toDevanagari(days, 2);
    if (cdHours) cdHours.textContent = toDevanagari(hours, 2);
    if (cdMinutes) cdMinutes.textContent = toDevanagari(minutes, 2);
    if (cdSeconds) cdSeconds.textContent = toDevanagari(seconds, 2);
  }

  updateCountdown();
  countdownInterval = window.setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------------------
     5. OPTIONAL BACKGROUND MUSIC (DEFAULT OFF, NO AUTOPLAY)
        Uses assets/music/shehnai.mp3 if present; otherwise plays a soft
        original royalty-free tanpura + bansuri-inspired ambient drone
        synthesized directly via Web Audio API.
     ------------------------------------------------------------------- */
  const musicToggle = document.getElementById('musicToggle');
  let isMusicPlaying = false;
  let audioCtx = null;
  let synthNodes = null;
  let melodyTimer = null;

  function startOriginalAmbientMelody() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = audioCtx || new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.11, audioCtx.currentTime + 1.2);
    masterGain.connect(audioCtx.destination);

    // Warm Indian classical Raag Yaman-inspired tanpura drone (Sa - Pa - Sa)
    const droneFreqs = [130.81, 196.0, 261.63]; // C3, G3, C4
    const drones = droneFreqs.map((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 540;
      gain.gain.value = idx === 0 ? 0.34 : 0.16;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      osc.start();
      return osc;
    });

    // Gentle auspicious bansuri/chime notes (Raag Yaman pentatonic feel)
    const notes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
    const phrase = [0, 2, 4, 3, 2, 1, 0, 4, 6, 7, 6, 4, 2, 3, 2, 1];
    let step = 0;

    function playSoftNote() {
      if (!audioCtx || !isMusicPlaying) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[phrase[step % phrase.length]], now);
      filter.type = 'lowpass';
      filter.frequency.value = 1100;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.38);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.2);
      step += 1;
    }

    playSoftNote();
    melodyTimer = window.setInterval(playSoftNote, 2000);
    synthNodes = { masterGain, drones };
  }

  function stopOriginalAmbientMelody() {
    if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
    if (synthNodes && audioCtx) {
      const now = audioCtx.currentTime;
      try {
        synthNodes.masterGain.gain.cancelScheduledValues(now);
        synthNodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        window.setTimeout(() => {
          if (synthNodes) {
            synthNodes.drones.forEach((o) => {
              try { o.stop(); } catch (_) {}
            });
            synthNodes = null;
          }
        }, 500);
      } catch (_) {
        synthNodes = null;
      }
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      isMusicPlaying = !isMusicPlaying;
      musicToggle.classList.toggle('is-playing', isMusicPlaying);
      musicToggle.setAttribute('aria-pressed', String(isMusicPlaying));

      if (isMusicPlaying) {
        startOriginalAmbientMelody();
      } else {
        stopOriginalAmbientMelody();
      }
    });
  }

  /* -------------------------------------------------------------------
     6. WHATSAPP-FRIENDLY SHARE / COPY LINK ACTION
     ------------------------------------------------------------------- */
  const shareBtn = document.getElementById('shareBtn');
  const shareStatus = document.getElementById('shareStatus');

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'शुभविवाह सोहळा | सौरभ ❤️ मंगल',
        text: 'चि. सौरभ सयाजी घुले आणि चि. सौ. कां. मंगल काळू कातडे यांचा शुभविवाह सोहळा — गुरुवार, ३१ डिसेंबर २०२६ (मार्गशीर्ष वद्य अष्टमी, शके १९४८), दुपारी १२:३० वाजता, श्री देवगड देवस्थान येथे. लग्नपत्रिका पाहण्यासाठी येथे क्लिक करा:',
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          if (shareStatus) shareStatus.textContent = 'निमंत्रण शेअर केल्याबद्दल धन्यवाद!';
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      try {
        await navigator.clipboard.writeText(window.location.href);
        if (shareStatus) shareStatus.textContent = 'निमंत्रणाची लिंक कॉपी झाली आहे! आता WhatsApp वर शेअर करा.';
      } catch (_) {
        if (shareStatus) shareStatus.textContent = 'कृपया अ‍ॅड्रेस बारमधून लिंक कॉपी करून शेअर करा.';
      }
    });
  }
  /* -------------------------------------------------------------------
     7. GUIDED AUTO-SCROLL (PAUSES FOR NATURAL READING TIME PER SECTION)
        Automatically glides down section by section after opening the
        patrika; immediately pauses if the visitor scrolls or taps.
     ------------------------------------------------------------------- */
  const autoScrollToggle = document.getElementById('autoScrollToggle');
  const autoScrollIcon = document.getElementById('autoScrollIcon');

  // Ordered sections with natural Marathi reading pause (ms)
  const AUTO_SCROLL_STOPS = [
    { selector: '.hero-strip', readMs: 3600 },
    { selector: '#invitationCardSection', readMs: 9500 },
    { selector: '#couplePhotoSection', readMs: 5500 },
    { selector: '#countdownSection', readMs: 4500 },
    { selector: '#venueSection', readMs: 6000 },
    { selector: '#blessingsSection', readMs: 0 }, // Final destination
  ];

  let autoScrollRunning = false;
  let autoScrollTimer = null;
  let autoScrollRaf = null;
  let currentStopIdx = 0;
  let isProgrammaticScroll = false;

  function updateAutoScrollUI() {
    if (!autoScrollToggle) return;
    autoScrollToggle.classList.toggle('is-active', autoScrollRunning);
    autoScrollToggle.setAttribute('aria-pressed', String(autoScrollRunning));
    if (autoScrollIcon) {
      autoScrollIcon.textContent = autoScrollRunning ? '⏸' : '▶';
    }
  }

  function showAutoScrollButton() {
    if (!autoScrollToggle) return;
    autoScrollToggle.classList.remove('hidden');
    updateAutoScrollUI();
  }

  function hideAutoScrollButton() {
    if (!autoScrollToggle) return;
    autoScrollToggle.classList.add('hidden');
  }

  function cancelAutoScrollMotion() {
    if (autoScrollTimer) {
      window.clearTimeout(autoScrollTimer);
      autoScrollTimer = null;
    }
    if (autoScrollRaf) {
      window.cancelAnimationFrame(autoScrollRaf);
      autoScrollRaf = null;
    }
    isProgrammaticScroll = false;
  }

  function stopAutoScroll(resetIndex = false) {
    autoScrollRunning = false;
    cancelAutoScrollMotion();
    if (resetIndex) currentStopIdx = 0;
    updateAutoScrollUI();
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getStopTargetY(el) {
    const rect = el.getBoundingClientRect();
    const docY = rect.top + window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    // Keep tall sections aligned cleanly near the top; center shorter ones slightly
    if (rect.height > window.innerHeight * 0.9) {
      return Math.min(maxScroll, Math.max(0, docY - 8));
    }
    const centered = docY - (window.innerHeight - rect.height) * 0.35;
    return Math.min(maxScroll, Math.max(0, centered));
  }

  function smoothScrollTo(targetY, durationMs, onComplete) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) {
      if (onComplete) onComplete();
      return;
    }
    const startTime = performance.now();
    isProgrammaticScroll = true;

    function step(now) {
      if (!autoScrollRunning) {
        isProgrammaticScroll = false;
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        autoScrollRaf = window.requestAnimationFrame(step);
      } else {
        autoScrollRaf = null;
        isProgrammaticScroll = false;
        if (onComplete) onComplete();
      }
    }

    autoScrollRaf = window.requestAnimationFrame(step);
  }

  function scheduleNextStop(stopIdx) {
    if (!autoScrollRunning) return;
    if (stopIdx >= AUTO_SCROLL_STOPS.length - 1) {
      // Reached final blessings section — stop gracefully
      stopAutoScroll(false);
      return;
    }

    const readMs = AUTO_SCROLL_STOPS[stopIdx].readMs;
    autoScrollTimer = window.setTimeout(() => {
      if (!autoScrollRunning) return;
      const nextIdx = stopIdx + 1;
      const nextEl = document.querySelector(AUTO_SCROLL_STOPS[nextIdx].selector);
      if (!nextEl) {
        stopAutoScroll(false);
        return;
      }
      currentStopIdx = nextIdx;
      const targetY = getStopTargetY(nextEl);
      smoothScrollTo(targetY, 1650, () => {
        scheduleNextStop(nextIdx);
      });
    }, readMs);
  }

  function findNearestStopIndex() {
    const midY = window.scrollY + window.innerHeight * 0.35;
    let bestIdx = 0;
    let bestDist = Infinity;
    AUTO_SCROLL_STOPS.forEach((stop, idx) => {
      const el = document.querySelector(stop.selector);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const dist = Math.abs(top - midY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function startAutoScroll(fromIdx) {
    cancelAutoScrollMotion();
    autoScrollRunning = true;
    currentStopIdx = typeof fromIdx === 'number' ? fromIdx : findNearestStopIndex();
    if (currentStopIdx >= AUTO_SCROLL_STOPS.length - 1) {
      // If user hits play at the bottom, restart gently from the invitation card
      currentStopIdx = 0;
      const topEl = document.querySelector(AUTO_SCROLL_STOPS[0].selector);
      updateAutoScrollUI();
      smoothScrollTo(topEl ? getStopTargetY(topEl) : 0, 1400, () => scheduleNextStop(0));
      return;
    }
    updateAutoScrollUI();
    scheduleNextStop(currentStopIdx);
  }

  if (autoScrollToggle) {
    autoScrollToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (autoScrollRunning) {
        stopAutoScroll(false);
      } else {
        startAutoScroll();
      }
    });
  }

  // Pause auto-scroll gracefully if the visitor scrolls/interacts manually
  function handleManualInteraction(e) {
    if (!autoScrollRunning) return;
    if (e && e.target && autoScrollToggle && autoScrollToggle.contains(e.target)) return;
    if (e && e.target && musicToggle && musicToggle.contains(e.target)) return;
    if (!isProgrammaticScroll || (e && (e.type === 'wheel' || e.type === 'touchstart'))) {
      stopAutoScroll(false);
    }
  }

  window.addEventListener('wheel', handleManualInteraction, { passive: true });
  window.addEventListener('touchstart', handleManualInteraction, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (!autoScrollRunning) return;
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
      stopAutoScroll(false);
    }
  });
})();

