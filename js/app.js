/**
 * For Rylee — Boxing Day 2026
 * A Boxing Day gift for someone truly special, across the miles from Kenya to Montana.
 * Modular Vanilla JavaScript Application (Zero Build Dependencies)
 */

/**
 * PRODUCTION DEPLOYMENT TOGGLE
 * - `true`:  Shows the discreet bottom-right "Preview Mode: Unlock Now" button for local testing.
 * - `false`: Hides the preview toggle completely before final GitHub Pages deployment so the
 *            December 26, 2026 (00:00:00 MST / America/Denver) countdown protects the surprise.
 */
const ENABLE_PREVIEW_TOGGLE = true;

/**
 * SILAS WHATSAPP NUMBER FOR RYLEE'S QUICK-REPLY CARD
 * - Enter your full international WhatsApp number using digits only (no '+' or spaces),
 *   for example: '254712345678'
 * - If left empty (''), WhatsApp still opens pre-filled with Rylee's formatted note so she can
 *   tap your chat directly.
 */
const SILAS_WHATSAPP_NUMBER = '';

(() => {
  'use strict';

  /* =========================================================================
     Configuration
     ========================================================================= */
  const CONFIG = {
    // December 26, 2026 at 00:00:00 MST (America/Denver is UTC-07:00 in December)
    targetTimestampMs: new Date('2026-12-26T00:00:00-07:00').getTime(),
    audioSrc: 'assets/audio/background.mp3',
    soundtrackTitle: 'Jesus Glow \u2014 Abe Parker',
    soundtrackPausedLabel: 'Soundtrack Paused',
    targetVolume: 0.4,
    confettiColors: ['#C9A96E', '#E5CFA0', '#FFFFFF', '#FAF6EE', '#B49051'],
    openedLettersStorageKey: 'rylee_boxing_day_opened_letters_v1',
    pulseCountStorageKey: 'rylee_boxing_day_sky_pulses_v1',
    admireFavoritesStorageKey: 'rylee_boxing_day_admire_favs_v1',
    replyDraftStorageKey: 'rylee_boxing_day_reply_draft_v1',
    timezones: {
      kenya: 'Africa/Nairobi',
      montana: 'America/Denver',
    },
  };

  /* =========================================================================
     1. Background Audio Module (Graceful Fallback + Smart Video Ducking)
     ========================================================================= */
  const AudioModule = (() => {
    let audioEl = null;
    let isPlaying = false;
    let isMissingFile = false;
    let wasPlayingBeforeDuck = false;
    let fadeIntervalId = null;
    let feedbackTimeoutId = null;
    let resumeTimeoutId = null;

    const widgetEl = document.getElementById('audio-player-widget');
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const labelEl = document.getElementById('audio-btn-label');
    const drawerEl = document.getElementById('audio-mini-drawer');
    const drawerToggleBtn = document.getElementById('audio-drawer-toggle-btn');
    const drawerCloseBtn = document.getElementById('audio-drawer-close-btn');
    const drawerPlayBtn = document.getElementById('drawer-play-toggle-btn');
    const drawerPlayIcon = document.getElementById('drawer-play-icon');
    let isDrawerOpen = false;

    function ensureAudioInstance() {
      if (audioEl) return audioEl;

      audioEl = new Audio();
      audioEl.loop = true;
      audioEl.preload = 'none';
      audioEl.volume = 0;

      audioEl.addEventListener('error', () => {
        isMissingFile = true;
        isPlaying = false;
        wasPlayingBeforeDuck = false;
        updateUI(CONFIG.soundtrackPausedLabel);
      });

      audioEl.addEventListener('ended', () => {
        isPlaying = false;
        updateUI(CONFIG.soundtrackPausedLabel);
      });

      audioEl.src = CONFIG.audioSrc;
      return audioEl;
    }

    function clearVolumeFade() {
      if (fadeIntervalId) {
        window.clearInterval(fadeIntervalId);
        fadeIntervalId = null;
      }
    }

    function clearPendingResume() {
      if (resumeTimeoutId) {
        window.clearTimeout(resumeTimeoutId);
        resumeTimeoutId = null;
      }
    }

    function fadeInToTarget(targetVol) {
      clearVolumeFade();
      if (!audioEl) return;

      audioEl.volume = 0.04;
      fadeIntervalId = window.setInterval(() => {
        if (!audioEl || audioEl.paused) {
          clearVolumeFade();
          return;
        }
        const nextVol = Math.min(targetVol, audioEl.volume + 0.03);
        audioEl.volume = Number(nextVol.toFixed(2));
        if (nextVol >= targetVol) {
          clearVolumeFade();
        }
      }, 90);
    }

    function updateUI(customLabel) {
      if (widgetEl) {
        widgetEl.classList.toggle('is-playing', isPlaying);
      }

      if (drawerPlayIcon) {
        drawerPlayIcon.textContent = isPlaying ? '\u275A\u275A' : '\u25B6';
      }
      if (drawerPlayBtn) {
        drawerPlayBtn.setAttribute(
          'aria-label',
          isPlaying
            ? `Pause soundtrack: ${CONFIG.soundtrackTitle}`
            : `Play soundtrack: ${CONFIG.soundtrackTitle}`
        );
      }

      if (!toggleBtn || !labelEl) return;

      toggleBtn.classList.toggle('is-playing', isPlaying);
      toggleBtn.setAttribute('aria-pressed', String(isPlaying));
      toggleBtn.setAttribute(
        'aria-label',
        isPlaying
          ? `Pause soundtrack: ${CONFIG.soundtrackTitle}`
          : `Play soundtrack: ${CONFIG.soundtrackTitle}`
      );
      labelEl.textContent =
        customLabel || (isPlaying ? CONFIG.soundtrackTitle : CONFIG.soundtrackPausedLabel);
    }

    function showBriefStatus(message) {
      if (!labelEl) return;
      if (feedbackTimeoutId) window.clearTimeout(feedbackTimeoutId);
      labelEl.textContent = message;
      feedbackTimeoutId = window.setTimeout(() => {
        updateUI();
      }, 2200);
    }

    function attemptSoftPlay(fromManualToggle = false) {
      clearPendingResume();

      if (isMissingFile) {
        if (fromManualToggle) showBriefStatus('Drop background.mp3');
        return;
      }

      try {
        const player = ensureAudioInstance();
        const playPromise = player.play();

        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              isPlaying = true;
              updateUI(CONFIG.soundtrackTitle);
              fadeInToTarget(CONFIG.targetVolume);
            })
            .catch(() => {
              // Fails silently without console errors if background.mp3 is absent or blocked
              isPlaying = false;
              updateUI(CONFIG.soundtrackPausedLabel);
              if (fromManualToggle) {
                showBriefStatus('Drop background.mp3');
              }
            });
        }
      } catch (_err) {
        isPlaying = false;
        updateUI(CONFIG.soundtrackPausedLabel);
      }
    }

    function pauseAudio(customLabel) {
      clearVolumeFade();
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      isPlaying = false;
      updateUI(customLabel || CONFIG.soundtrackPausedLabel);
    }

    // Automatically pauses background.mp3 when a lightbox video begins playing
    function duckForVideo() {
      clearPendingResume();
      if (isPlaying) {
        wasPlayingBeforeDuck = true;
        pauseAudio(CONFIG.soundtrackPausedLabel);
      }
    }

    // Smoothly resumes background.mp3 when video pauses, ends, or lightbox closes
    function resumeAfterVideo(immediate = false) {
      clearPendingResume();
      if (!wasPlayingBeforeDuck) return;

      const executeResume = () => {
        if (!wasPlayingBeforeDuck) return;
        wasPlayingBeforeDuck = false;
        attemptSoftPlay(false);
      };

      if (immediate) {
        executeResume();
      } else {
        // Short debounce prevents music blips while scrubbing a video's timeline
        resumeTimeoutId = window.setTimeout(executeResume, 240);
      }
    }

    function toggle() {
      // Explicit user action overrides any pending auto-resume state
      clearPendingResume();
      wasPlayingBeforeDuck = false;

      if (isPlaying) {
        pauseAudio(CONFIG.soundtrackPausedLabel);
      } else {
        attemptSoftPlay(true);
      }
    }

    function setDrawerOpen(nextState) {
      if (!drawerEl || !drawerToggleBtn) return;
      isDrawerOpen = Boolean(nextState);
      drawerEl.classList.toggle('is-open', isDrawerOpen);
      drawerEl.setAttribute('aria-hidden', String(!isDrawerOpen));
      drawerToggleBtn.setAttribute('aria-expanded', String(isDrawerOpen));
    }

    function init() {
      if (toggleBtn) {
        toggleBtn.addEventListener('click', toggle);
      }
      if (drawerPlayBtn) {
        drawerPlayBtn.addEventListener('click', toggle);
      }
      if (drawerToggleBtn) {
        drawerToggleBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          setDrawerOpen(!isDrawerOpen);
        });
      }
      if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
      }

      document.addEventListener('click', (event) => {
        if (!isDrawerOpen || !widgetEl) return;
        if (!widgetEl.contains(event.target)) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isDrawerOpen) {
          setDrawerOpen(false);
        }
      });
    }

    return {
      init,
      attemptSoftPlay,
      duckForVideo,
      resumeAfterVideo,
    };
  })();

  /* =========================================================================
     2. Confetti Celebration Helper
     ========================================================================= */
  const ConfettiModule = (() => {
    function fireLuxuryBurst() {
      if (typeof window.confetti !== 'function') return;

      // Center champagne-gold and white unboxing burst
      window.confetti({
        particleCount: 85,
        spread: 76,
        startVelocity: 42,
        gravity: 0.9,
        scalar: 0.98,
        ticks: 240,
        origin: { x: 0.5, y: 0.54 },
        colors: CONFIG.confettiColors,
        zIndex: 2500,
        disableForReducedMotion: true,
      });

      // Flanking celebratory side cascades
      window.setTimeout(() => {
        if (typeof window.confetti !== 'function') return;

        window.confetti({
          particleCount: 42,
          angle: 62,
          spread: 54,
          startVelocity: 38,
          origin: { x: 0.14, y: 0.65 },
          colors: CONFIG.confettiColors,
          zIndex: 2500,
          disableForReducedMotion: true,
        });

        window.confetti({
          particleCount: 42,
          angle: 118,
          spread: 54,
          startVelocity: 38,
          origin: { x: 0.86, y: 0.65 },
          colors: CONFIG.confettiColors,
          zIndex: 2500,
          disableForReducedMotion: true,
        });
      }, 220);
    }

    return { fireLuxuryBurst };
  })();

  /* =========================================================================
     3. Countdown & Unboxing Overlay Module
     ========================================================================= */
  const UnboxModule = (() => {
    const overlayEl = document.getElementById('unbox-overlay');
    const giftBoxEl = document.getElementById('gift-box');
    const countdownPanelEl = document.getElementById('countdown-panel');
    const ctaWrapEl = document.getElementById('unbox-cta-wrap');
    const unboxBtnEl = document.getElementById('unbox-btn');
    const previewToggleBtnEl = document.getElementById('preview-toggle-btn');
    const replayBtnEl = document.getElementById('replay-unbox-btn');

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    let isNaturallyUnlocked = false;
    let isPreviewUnlocked = false;
    let isUnboxing = false;
    let countdownTimerId = null;

    function padTwo(value) {
      return String(Math.max(0, value)).padStart(2, '0');
    }

    function isCurrentlyUnlocked() {
      return isNaturallyUnlocked || (ENABLE_PREVIEW_TOGGLE && isPreviewUnlocked);
    }

    function syncLockUI() {
      if (!overlayEl || !countdownPanelEl || !ctaWrapEl) return;

      const unlocked = isCurrentlyUnlocked();
      overlayEl.classList.toggle('is-unlocked', unlocked);
      countdownPanelEl.classList.toggle('is-hidden', unlocked);
      ctaWrapEl.classList.toggle('is-hidden', !unlocked);

      if (previewToggleBtnEl) {
        if (!ENABLE_PREVIEW_TOGGLE || isNaturallyUnlocked) {
          previewToggleBtnEl.classList.add('is-hidden');
          previewToggleBtnEl.hidden = true;
          previewToggleBtnEl.setAttribute('aria-hidden', 'true');
        } else {
          previewToggleBtnEl.hidden = false;
          previewToggleBtnEl.removeAttribute('aria-hidden');
          previewToggleBtnEl.classList.remove('is-hidden');
          previewToggleBtnEl.setAttribute('aria-pressed', String(isPreviewUnlocked));
          previewToggleBtnEl.textContent = isPreviewUnlocked
            ? 'Preview Mode: Re-lock Countdown'
            : 'Preview Mode: Unlock Now';
        }
      }
    }

    function updateCountdownTick() {
      const diffMs = CONFIG.targetTimestampMs - Date.now();

      if (diffMs <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minutesEl) minutesEl.textContent = '00';
        if (secondsEl) secondsEl.textContent = '00';

        if (!isNaturallyUnlocked) {
          isNaturallyUnlocked = true;
          syncLockUI();
        }
        if (countdownTimerId) {
          window.clearInterval(countdownTimerId);
          countdownTimerId = null;
        }
        return;
      }

      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = padTwo(days);
      if (hoursEl) hoursEl.textContent = padTwo(hours);
      if (minutesEl) minutesEl.textContent = padTwo(minutes);
      if (secondsEl) secondsEl.textContent = padTwo(seconds);
    }

    function triggerUnbox() {
      if (!overlayEl || !isCurrentlyUnlocked() || isUnboxing) return;
      isUnboxing = true;

      if (unboxBtnEl) {
        unboxBtnEl.disabled = true;
      }

      // (a) Celebratory burst of champagne-gold & white confetti
      ConfettiModule.fireLuxuryBurst();

      // (b) Softly start background music (failing gracefully if not added yet)
      AudioModule.attemptSoftPlay(false);

      // (c) Smoothly lift/fade gift box lid, then transition into main website
      overlayEl.classList.add('is-unboxing');

      window.setTimeout(() => {
        document.body.classList.remove('is-locked');
        overlayEl.classList.add('is-dismissed');
        overlayEl.setAttribute('aria-hidden', 'true');
      }, 760);
    }

    function replayUnboxExperience() {
      if (!overlayEl) return;

      window.scrollTo({ top: 0, behavior: 'smooth' });
      isUnboxing = false;
      if (!isNaturallyUnlocked && ENABLE_PREVIEW_TOGGLE) {
        isPreviewUnlocked = true;
      }

      if (unboxBtnEl) {
        unboxBtnEl.disabled = false;
      }

      overlayEl.classList.remove('is-unboxing', 'is-dismissed');
      overlayEl.removeAttribute('aria-hidden');
      document.body.classList.add('is-locked');
      syncLockUI();
    }

    function handlePreviewToggle() {
      if (!ENABLE_PREVIEW_TOGGLE || isNaturallyUnlocked || isUnboxing) return;
      isPreviewUnlocked = !isPreviewUnlocked;
      syncLockUI();
    }

    function init() {
      updateCountdownTick();
      syncLockUI();

      if (!isNaturallyUnlocked) {
        countdownTimerId = window.setInterval(updateCountdownTick, 1000);
      }

      if (previewToggleBtnEl) {
        previewToggleBtnEl.addEventListener('click', handlePreviewToggle);
      }

      if (unboxBtnEl) {
        unboxBtnEl.addEventListener('click', triggerUnbox);
      }

      if (giftBoxEl) {
        giftBoxEl.addEventListener('click', () => {
          if (isCurrentlyUnlocked()) {
            triggerUnbox();
          }
        });
      }

      if (replayBtnEl) {
        replayBtnEl.addEventListener('click', replayUnboxExperience);
      }
    }

    return { init };
  })();

  /* =========================================================================
     4. Dual Real-Time World Clocks (Africa/Nairobi & America/Denver)
     ========================================================================= */
  const WorldClocksModule = (() => {
    const kenyaTimeEl = document.getElementById('clock-kenya');
    const kenyaDateEl = document.getElementById('date-kenya');
    const kenyaSkyEl = document.getElementById('sky-kenya');

    const montanaTimeEl = document.getElementById('clock-montana');
    const montanaDateEl = document.getElementById('date-montana');
    const montanaSkyEl = document.getElementById('sky-montana');

    const formatters = {
      kenyaTime: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.kenya,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }),
      kenyaDate: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.kenya,
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      kenyaHour24: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.kenya,
        hour: 'numeric',
        hour12: false,
      }),
      montanaTime: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.montana,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZoneName: 'short',
      }),
      montanaDate: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.montana,
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      montanaHour24: new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timezones.montana,
        hour: 'numeric',
        hour12: false,
      }),
    };

    function getSkyIcon(hour24Str) {
      const hour = Number.parseInt(hour24Str, 10) % 24;
      return hour >= 6 && hour < 18 ? '\u2600' : '\u263E';
    }

    function updateClocks() {
      const now = new Date();

      if (kenyaTimeEl) {
        kenyaTimeEl.textContent = `${formatters.kenyaTime.format(now)} EAT`;
      }
      if (kenyaDateEl) {
        kenyaDateEl.textContent = formatters.kenyaDate.format(now);
      }
      if (kenyaSkyEl) {
        kenyaSkyEl.textContent = getSkyIcon(formatters.kenyaHour24.format(now));
      }

      if (montanaTimeEl) {
        montanaTimeEl.textContent = formatters.montanaTime.format(now);
      }
      if (montanaDateEl) {
        montanaDateEl.textContent = formatters.montanaDate.format(now);
      }
      if (montanaSkyEl) {
        montanaSkyEl.textContent = getSkyIcon(formatters.montanaHour24.format(now));
      }
    }

    function init() {
      updateClocks();
      window.setInterval(updateClocks, 1000);
    }

    return { init };
  })();

  /* =========================================================================
     5. Memories Gallery, Missing-Asset Fallback & Full-Screen Lightbox Module
     ========================================================================= */
  const GalleryModule = (() => {
    const gridEl = document.getElementById('memories-grid');
    const spotlightWrapEl = document.getElementById('memories-spotlight');
    const filtersWrapEl = document.getElementById('memories-filters');

    const lightboxEl = document.getElementById('media-lightbox');
    const lightboxBackdropEl = document.getElementById('lightbox-backdrop');
    const lightboxStageEl = document.getElementById('lightbox-stage');
    const lightboxMetaEl = document.getElementById('lightbox-meta');
    const lightboxTitleEl = document.getElementById('lightbox-title');
    const lightboxCaptionEl = document.getElementById('lightbox-caption');
    const closeBtnEl = document.getElementById('lightbox-close-btn');
    const prevBtnEl = document.getElementById('lightbox-prev-btn');
    const nextBtnEl = document.getElementById('lightbox-next-btn');
    const mobilePrevBtnEl = document.getElementById('lightbox-mobile-prev');
    const mobileNextBtnEl = document.getElementById('lightbox-mobile-next');

    const allItems = Array.isArray(window.MEMORIES_DATA) ? window.MEMORIES_DATA : [];
    const missingAssetIds = new Set();

    let activeFilter = 'All';
    let currentVisibleList = [];
    let currentLightboxIndex = -1;
    let activeVideoEl = null;
    let lastFocusedTrigger = null;
    let touchStartX = 0;
    let touchStartY = 0;

    function getBasename(pathStr) {
      if (!pathStr) return 'media-file';
      const parts = String(pathStr).split('/');
      return parts[parts.length - 1] || pathStr;
    }

    function padIndex(num) {
      return String(num).padStart(2, '0');
    }

    function getFeaturedVideoItem() {
      const explicitFeatured = allItems.find(
        (item) => item.type === 'video' && item.featured === true
      );
      if (explicitFeatured) return explicitFeatured;

      const personalMsg = allItems.find(
        (item) => item.type === 'video' && /personal-message\.mp4$/i.test(item.src)
      );
      return personalMsg || null;
    }

    function matchesCategory(item, filter) {
      if (filter === 'All') return true;
      if (filter === 'Videos') return item.category === 'Videos' || item.type === 'video';
      return item.category === filter;
    }

    // Styled Black & Champagne-Gold Editorial Fallback when file isn't in assets/ yet
    function buildFallbackNode(item) {
      const filename = getBasename(item.src);
      const wrap = document.createElement('div');
      wrap.className = 'memory-fallback';

      const ornament = document.createElement('span');
      ornament.className = 'fallback-ornament';
      ornament.setAttribute('aria-hidden', 'true');
      ornament.textContent = '\u2726';

      const eyebrow = document.createElement('p');
      eyebrow.className = 'fallback-eyebrow';
      eyebrow.textContent = item.awaitingUpload
        ? 'Your Personal Video Spot'
        : item.type === 'video'
          ? 'Video Keepsake Frame'
          : 'Photo Keepsake Frame';

      const dropPill = document.createElement('span');
      dropPill.className = 'fallback-drop-pill';
      dropPill.textContent = item.awaitingUpload
        ? 'Awaiting Your Personal Video'
        : `Drop ${filename} here`;

      const subpath = document.createElement('p');
      subpath.className = 'fallback-subpath';
      subpath.textContent = item.awaitingUpload
        ? 'Reserved for your recorded message'
        : item.src;

      wrap.append(ornament, eyebrow, dropPill, subpath);
      return wrap;
    }

    function buildPlayOverlay() {
      const badge = document.createElement('span');
      badge.className = 'video-play-badge';
      badge.setAttribute('aria-hidden', 'true');

      const icon = document.createElement('span');
      icon.className = 'video-play-icon';
      icon.textContent = '\u25B6';

      badge.appendChild(icon);
      return badge;
    }

    function populateThumbnailFrame(frameEl, item) {
      if (item.awaitingUpload || missingAssetIds.has(item.id)) {
        frameEl.replaceChildren(buildFallbackNode(item));
        return;
      }

      if (item.type === 'video') {
        const typePill = document.createElement('span');
        typePill.className = 'memory-type-pill';
        typePill.textContent = 'Video';

        const videoThumb = document.createElement('video');
        videoThumb.className = 'memory-thumb';
        videoThumb.muted = true;
        videoThumb.playsInline = true;
        videoThumb.preload = 'metadata';
        videoThumb.setAttribute('aria-hidden', 'true');
        if (item.poster) {
          videoThumb.poster = item.poster;
        }

        videoThumb.addEventListener(
          'error',
          () => {
            missingAssetIds.add(item.id);
            frameEl.replaceChildren(buildFallbackNode(item));
          },
          { once: true }
        );

        videoThumb.src = `${item.src}#t=0.1`;
        frameEl.append(videoThumb, typePill, buildPlayOverlay());
      } else {
        const img = document.createElement('img');
        img.className = 'memory-thumb';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = item.title;

        img.onerror = () => {
          img.onerror = null;
          missingAssetIds.add(item.id);
          frameEl.replaceChildren(buildFallbackNode(item));
        };

        img.src = item.src;
        frameEl.appendChild(img);
      }
    }

    function attachCardActivation(el, item) {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', `View ${item.title}`);

      el.addEventListener('click', () => {
        openLightboxById(item.id, el);
      });

      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightboxById(item.id, el);
        }
      });
    }

    function createGalleryCard(item, displayIndex) {
      const card = document.createElement('article');
      card.className = 'memory-card';
      card.style.animationDelay = `${Math.min(displayIndex * 45, 360)}ms`;

      const mediaFrame = document.createElement('div');
      mediaFrame.className = 'memory-media-frame';
      populateThumbnailFrame(mediaFrame, item);

      const body = document.createElement('div');
      body.className = 'memory-card-body';

      const meta = document.createElement('p');
      meta.className = 'memory-card-meta';
      meta.textContent = `${padIndex(displayIndex + 1)} \u2022 ${item.category}`;

      const title = document.createElement('h3');
      title.className = 'memory-card-title';
      title.textContent = item.title;

      const caption = document.createElement('p');
      caption.className = 'memory-card-caption';
      caption.textContent = item.caption;

      body.append(meta, title, caption);
      card.append(mediaFrame, body);
      attachCardActivation(card, item);

      return card;
    }

    function createSpotlightCard(item) {
      const spotlight = document.createElement('article');
      spotlight.className = 'spotlight-card';

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'spotlight-media-wrap';
      populateThumbnailFrame(mediaWrap, item);

      const content = document.createElement('div');
      content.className = 'spotlight-content';

      const eyebrow = document.createElement('p');
      eyebrow.className = 'spotlight-eyebrow';
      eyebrow.innerHTML = '<span aria-hidden="true">&#10022;</span><span>Featured Video Tribute</span>';

      const title = document.createElement('h3');
      title.className = 'spotlight-title';
      title.textContent = 'A Personal Boxing Day Message For You';

      const caption = document.createElement('p');
      caption.className = 'spotlight-caption';
      caption.textContent = item.caption;

      const cta = document.createElement('span');
      cta.className = 'spotlight-cta';
      cta.innerHTML = '<span aria-hidden="true">&#9654;</span><span>Watch Personal Message</span>';

      content.append(eyebrow, title, caption, cta);
      spotlight.append(mediaWrap, content);
      attachCardActivation(spotlight, item);

      return spotlight;
    }

    function updateFilterCounts() {
      if (!filtersWrapEl) return;
      const countNodes = filtersWrapEl.querySelectorAll('[data-count-for]');
      countNodes.forEach((node) => {
        const filterName = node.getAttribute('data-count-for');
        const count = allItems.filter((item) => matchesCategory(item, filterName)).length;
        node.textContent = `(${count})`;
      });
    }

    function renderGallery() {
      if (!gridEl) return;

      const featuredItem = getFeaturedVideoItem();
      const matchingItems = allItems.filter((item) => matchesCategory(item, activeFilter));

      const gridItems = featuredItem
        ? matchingItems.filter((item) => item.id !== featuredItem.id)
        : matchingItems;
      const showSpotlight = Boolean(
        featuredItem && matchingItems.some((item) => item.id === featuredItem.id)
      );

      // Keep lightbox navigation aligned with exact visual reading order
      currentVisibleList = showSpotlight ? [...gridItems, featuredItem] : [...gridItems];

      const gridFragment = document.createDocumentFragment();
      gridItems.forEach((item, idx) => {
        gridFragment.appendChild(createGalleryCard(item, idx));
      });
      gridEl.replaceChildren(gridFragment);

      if (spotlightWrapEl) {
        if (showSpotlight) {
          spotlightWrapEl.classList.remove('is-hidden');
          spotlightWrapEl.replaceChildren(createSpotlightCard(featuredItem));
        } else {
          spotlightWrapEl.classList.add('is-hidden');
          spotlightWrapEl.replaceChildren();
        }
      }
    }

    function handleFilterClick(event) {
      const btn = event.target.closest('.filter-pill');
      if (!btn || !filtersWrapEl) return;

      const nextFilter = btn.getAttribute('data-filter') || 'All';
      if (nextFilter === activeFilter) return;

      activeFilter = nextFilter;

      const pills = filtersWrapEl.querySelectorAll('.filter-pill');
      pills.forEach((pill) => {
        const isCurrent = pill === btn;
        pill.classList.toggle('is-active', isCurrent);
        pill.setAttribute('aria-pressed', String(isCurrent));
      });

      renderGallery();
    }

    /* -----------------------------------------------------------------------
       Full-Screen Lightbox Viewer & Smart Audio Ducking Coordination
       ----------------------------------------------------------------------- */
    function cleanupActiveVideo(resumeMusicImmediate = true) {
      if (activeVideoEl) {
        try {
          activeVideoEl.pause();
          activeVideoEl.removeAttribute('src');
          activeVideoEl.load();
        } catch (_err) {
          // Ignore cleanup errors
        }
        activeVideoEl = null;
      }
      AudioModule.resumeAfterVideo(resumeMusicImmediate);
    }

    function renderLightboxFallback(item) {
      const box = document.createElement('div');
      box.className = 'lightbox-fallback-box';
      box.appendChild(buildFallbackNode(item));
      lightboxStageEl.replaceChildren(box);
    }

    function renderLightboxSlide() {
      if (!lightboxStageEl || currentLightboxIndex < 0 || !currentVisibleList.length) return;

      cleanupActiveVideo(true);

      const item = currentVisibleList[currentLightboxIndex];
      const total = currentVisibleList.length;
      const featuredItem = getFeaturedVideoItem();
      const displayTitle =
        featuredItem && item.id === featuredItem.id
          ? 'A Personal Boxing Day Message For You'
          : item.title;

      if (lightboxMetaEl) {
        lightboxMetaEl.textContent = `${padIndex(currentLightboxIndex + 1)} / ${padIndex(total)} \u2022 ${item.category}`;
      }
      if (lightboxTitleEl) {
        lightboxTitleEl.textContent = displayTitle;
      }
      if (lightboxCaptionEl) {
        lightboxCaptionEl.textContent = item.caption;
      }

      if (item.awaitingUpload || missingAssetIds.has(item.id)) {
        renderLightboxFallback(item);
        return;
      }

      if (item.type === 'video') {
        const videoEl = document.createElement('video');
        videoEl.className = 'lightbox-media-el';
        videoEl.controls = true;
        videoEl.playsInline = true;
        videoEl.preload = 'auto';
        if (item.poster) {
          videoEl.poster = item.poster;
        }

        videoEl.addEventListener('play', () => {
          AudioModule.duckForVideo();
        });

        videoEl.addEventListener('pause', () => {
          if (videoEl.paused && !videoEl.seeking) {
            AudioModule.resumeAfterVideo(false);
          }
        });

        videoEl.addEventListener('ended', () => {
          AudioModule.resumeAfterVideo(true);
        });

        videoEl.addEventListener(
          'error',
          () => {
            missingAssetIds.add(item.id);
            activeVideoEl = null;
            AudioModule.resumeAfterVideo(true);
            renderLightboxFallback(item);
          },
          { once: true }
        );

        videoEl.src = item.src;
        activeVideoEl = videoEl;
        lightboxStageEl.replaceChildren(videoEl);

        const playAttempt = videoEl.play();
        if (playAttempt && typeof playAttempt.catch === 'function') {
          playAttempt.catch(() => {
            // User can press native play button if browser blocks immediate playback
          });
        }
      } else {
        const imgEl = document.createElement('img');
        imgEl.className = 'lightbox-media-el';
        imgEl.alt = displayTitle;

        imgEl.onerror = () => {
          imgEl.onerror = null;
          missingAssetIds.add(item.id);
          renderLightboxFallback(item);
        };

        imgEl.src = item.src;
        lightboxStageEl.replaceChildren(imgEl);
      }
    }

    function openLightboxById(itemId, triggerEl) {
      if (!lightboxEl || !currentVisibleList.length) return;

      const foundIdx = currentVisibleList.findIndex((item) => item.id === itemId);
      currentLightboxIndex = foundIdx >= 0 ? foundIdx : 0;
      lastFocusedTrigger = triggerEl || document.activeElement;

      renderLightboxSlide();

      lightboxEl.classList.add('is-open');
      lightboxEl.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-lightbox-open');

      if (closeBtnEl) {
        closeBtnEl.focus({ preventScroll: true });
      }
    }

    function closeLightbox() {
      if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;

      cleanupActiveVideo(true);
      if (lightboxStageEl) {
        lightboxStageEl.replaceChildren();
      }

      lightboxEl.classList.remove('is-open');
      lightboxEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-lightbox-open');
      currentLightboxIndex = -1;

      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus({ preventScroll: true });
        lastFocusedTrigger = null;
      }
    }

    function stepSlide(delta) {
      if (!currentVisibleList.length || currentLightboxIndex < 0) return;
      const len = currentVisibleList.length;
      currentLightboxIndex = (currentLightboxIndex + delta + len) % len;
      renderLightboxSlide();
    }

    function bindLightboxEvents() {
      if (!lightboxEl) return;

      if (closeBtnEl) closeBtnEl.addEventListener('click', closeLightbox);
      if (lightboxBackdropEl) lightboxBackdropEl.addEventListener('click', closeLightbox);

      if (prevBtnEl) prevBtnEl.addEventListener('click', () => stepSlide(-1));
      if (nextBtnEl) nextBtnEl.addEventListener('click', () => stepSlide(1));
      if (mobilePrevBtnEl) mobilePrevBtnEl.addEventListener('click', () => stepSlide(-1));
      if (mobileNextBtnEl) mobileNextBtnEl.addEventListener('click', () => stepSlide(1));

      // Keyboard shortcuts: Esc to close, Left/Right arrows to navigate
      document.addEventListener('keydown', (event) => {
        if (!lightboxEl.classList.contains('is-open')) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepSlide(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepSlide(1);
        }
      });

      // Mobile touch swipe navigation (Left / Right) with pinch & video-scrub protection
      let isMultiTouch = false;
      let touchOnVideoControls = false;

      lightboxEl.addEventListener(
        'touchstart',
        (event) => {
          if (!event.touches || event.touches.length > 1) {
            isMultiTouch = true;
            return;
          }
          isMultiTouch = false;
          touchOnVideoControls = Boolean(
            event.target && typeof event.target.closest === 'function' && event.target.closest('video')
          );
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      lightboxEl.addEventListener(
        'touchmove',
        (event) => {
          if (event.touches && event.touches.length > 1) {
            isMultiTouch = true;
          }
        },
        { passive: true }
      );

      lightboxEl.addEventListener(
        'touchend',
        (event) => {
          if (
            isMultiTouch ||
            touchOnVideoControls ||
            !event.changedTouches ||
            !event.changedTouches.length
          ) {
            return;
          }
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;

          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            stepSlide(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    function init() {
      if (!gridEl) return;

      updateFilterCounts();
      renderGallery();

      if (filtersWrapEl) {
        filtersWrapEl.addEventListener('click', handleFilterClick);
      }

      bindLightboxEvents();
    }

    return { init };
  })();

  /* =========================================================================
     6. "Open When..." Interactive Envelopes & Stationery Modal (#letters)
     ========================================================================= */
  const LettersModule = (() => {
    const gridEl = document.getElementById('letters-grid');
    const modalEl = document.getElementById('letter-modal');
    const modalBackdropEl = document.getElementById('letter-modal-backdrop');
    const modalScrollEl = modalEl ? modalEl.querySelector('.letter-modal-scroll') : null;
    const topCloseBtnEl = document.getElementById('letter-top-close-btn');
    const sealCloseBtnEl = document.getElementById('letter-close-seal-btn');

    const tagEl = document.getElementById('letter-modal-tag');
    const titleEl = document.getElementById('letter-modal-title');
    const salutationEl = document.getElementById('letter-modal-salutation');
    const bodyEl = document.getElementById('letter-modal-body');
    const closingEl = document.getElementById('letter-modal-closing');
    const verseEl = document.getElementById('letter-modal-verse');
    const refEl = document.getElementById('letter-modal-ref');

    const letters = Array.isArray(window.OPEN_WHEN_LETTERS) ? window.OPEN_WHEN_LETTERS : [];
    const openedIds = loadOpenedSet();
    const cardMap = new Map();

    let activeEnvelopeCard = null;
    let lastFocusedCard = null;
    let isOpeningLetter = false;

    function loadOpenedSet() {
      const set = new Set();
      try {
        const raw = window.localStorage.getItem(CONFIG.openedLettersStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            parsed.forEach((id) => set.add(String(id)));
          }
        }
      } catch (_err) {
        // Gracefully ignore restricted localStorage environments
      }
      return set;
    }

    function persistOpenedId(letterId) {
      openedIds.add(String(letterId));
      try {
        window.localStorage.setItem(
          CONFIG.openedLettersStorageKey,
          JSON.stringify(Array.from(openedIds))
        );
      } catch (_err) {
        // Gracefully ignore restricted localStorage environments
      }
    }

    function createEnvelopeFlapSvg() {
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'envelope-flap-svg');
      svg.setAttribute('viewBox', '0 0 320 92');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');

      const creaseLeft = document.createElementNS(svgNS, 'line');
      creaseLeft.setAttribute('class', 'flap-crease');
      creaseLeft.setAttribute('x1', '0');
      creaseLeft.setAttribute('y1', '92');
      creaseLeft.setAttribute('x2', '114');
      creaseLeft.setAttribute('y2', '52');

      const creaseRight = document.createElementNS(svgNS, 'line');
      creaseRight.setAttribute('class', 'flap-crease');
      creaseRight.setAttribute('x1', '320');
      creaseRight.setAttribute('y1', '92');
      creaseRight.setAttribute('x2', '206');
      creaseRight.setAttribute('y2', '52');

      const flap = document.createElementNS(svgNS, 'polygon');
      flap.setAttribute('class', 'flap-fill flap-stroke');
      flap.setAttribute('points', '0,0 160,74 320,0');

      svg.append(creaseLeft, creaseRight, flap);
      return svg;
    }

    function syncCardOpenedState(letterId) {
      const record = cardMap.get(String(letterId));
      if (!record) return;
      const isOpened = openedIds.has(String(letterId));
      record.badgeEl.classList.toggle('is-hidden', !isOpened);
      record.hintTextEl.textContent = isOpened ? 'Read Letter Again' : 'Tap Seal to Open';
    }

    function buildEnvelopeCard(letter, index) {
      const isDarkVariant = index % 2 === 1;
      const isOpened = openedIds.has(String(letter.id));

      const card = document.createElement('article');
      card.className = `envelope-card reveal-on-scroll ${
        isDarkVariant ? 'envelope-card--dark' : 'envelope-card--light'
      }`;
      card.style.transitionDelay = `${(index % 3) * 65}ms`;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `${letter.label}${isOpened ? ' (Opened)' : ''}`);

      const openedBadge = document.createElement('span');
      openedBadge.className = `envelope-opened-badge${isOpened ? '' : ' is-hidden'}`;
      openedBadge.textContent = 'Opened \u2713';

      const flapStage = document.createElement('div');
      flapStage.className = 'envelope-flap-stage';

      const peek = document.createElement('div');
      peek.className = 'envelope-letter-peek';
      peek.setAttribute('aria-hidden', 'true');

      const seal = document.createElement('div');
      seal.className = 'envelope-seal';
      seal.setAttribute('aria-hidden', 'true');
      seal.textContent = 'R';

      flapStage.append(peek, createEnvelopeFlapSvg(), seal);

      const body = document.createElement('div');
      body.className = 'envelope-body';

      const tag = document.createElement('p');
      tag.className = 'envelope-tag';
      tag.textContent = letter.tag;

      const label = document.createElement('h3');
      label.className = 'envelope-label';
      label.textContent = letter.label;

      const hint = document.createElement('span');
      hint.className = 'envelope-cta-hint';
      const star = document.createElement('span');
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '\u2726';
      const hintText = document.createElement('span');
      hintText.textContent = isOpened ? 'Read Letter Again' : 'Tap Seal to Open';
      hint.append(star, hintText);

      body.append(tag, label, hint);
      card.append(openedBadge, flapStage, body);

      cardMap.set(String(letter.id), {
        cardEl: card,
        badgeEl: openedBadge,
        hintTextEl: hintText,
      });

      const activate = () => handleEnvelopeTap(letter, card);
      card.addEventListener('click', activate);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      });

      return card;
    }

    function populateLetterModal(letter) {
      if (tagEl) tagEl.textContent = letter.tag || '';
      if (titleEl) titleEl.textContent = letter.label || '';
      if (salutationEl) salutationEl.textContent = letter.salutation || 'Dearest Rylee,';

      if (bodyEl) {
        const paragraphs = Array.isArray(letter.body)
          ? letter.body
          : String(letter.body || '')
              .split(/\n\s*\n/)
              .filter(Boolean);

        const frag = document.createDocumentFragment();
        paragraphs.forEach((paraText) => {
          const p = document.createElement('p');
          p.textContent = paraText.trim();
          frag.appendChild(p);
        });
        bodyEl.replaceChildren(frag);
      }

      if (closingEl) {
        closingEl.textContent = letter.closing || 'With care across every mile';
      }
      if (verseEl) {
        verseEl.textContent = `\u201C${letter.verseText}\u201D`;
      }
      if (refEl) {
        refEl.textContent = `\u2014 ${letter.verseRef}`;
      }
    }

    function handleEnvelopeTap(letter, cardEl) {
      if (!modalEl || isOpeningLetter) return;
      isOpeningLetter = true;
      lastFocusedCard = cardEl;
      activeEnvelopeCard = cardEl;

      cardEl.classList.add('is-unsealing');
      persistOpenedId(letter.id);
      syncCardOpenedState(letter.id);
      cardEl.setAttribute('aria-label', `${letter.label} (Opened)`);

      populateLetterModal(letter);

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const unsealDelayMs = prefersReducedMotion ? 0 : 320;

      window.setTimeout(() => {
        if (modalScrollEl) {
          modalScrollEl.scrollTop = 0;
        }
        modalEl.classList.add('is-open');
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.classList.add('is-letter-open');
        isOpeningLetter = false;

        if (sealCloseBtnEl) {
          sealCloseBtnEl.focus({ preventScroll: true });
        }
      }, unsealDelayMs);
    }

    function closeLetterModal() {
      if (!modalEl || !modalEl.classList.contains('is-open')) return;

      modalEl.classList.remove('is-open');
      modalEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-letter-open');

      if (activeEnvelopeCard) {
        activeEnvelopeCard.classList.remove('is-unsealing');
        activeEnvelopeCard = null;
      }

      if (lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
        lastFocusedCard.focus({ preventScroll: true });
        lastFocusedCard = null;
      }
    }

    function init() {
      if (!gridEl || !letters.length) return;

      const frag = document.createDocumentFragment();
      letters.forEach((letter, index) => {
        frag.appendChild(buildEnvelopeCard(letter, index));
      });
      gridEl.replaceChildren(frag);

      if (topCloseBtnEl) topCloseBtnEl.addEventListener('click', closeLetterModal);
      if (sealCloseBtnEl) sealCloseBtnEl.addEventListener('click', closeLetterModal);
      if (modalBackdropEl) modalBackdropEl.addEventListener('click', closeLetterModal);

      if (modalScrollEl) {
        modalScrollEl.addEventListener('click', (event) => {
          if (event.target === modalScrollEl) {
            closeLetterModal();
          }
        });
      }

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modalEl && modalEl.classList.contains('is-open')) {
          event.preventDefault();
          closeLetterModal();
        }
      });
    }

    return { init };
  })();

  /* =========================================================================
     7. Interactive Scripture & Prayer Jar Module (#blessings)
     ========================================================================= */
  const BlessingsJarModule = (() => {
    const cardEl = document.getElementById('blessing-jar-card');
    const contentEl = document.getElementById('blessing-content');
    const themeEl = document.getElementById('blessing-theme');
    const counterEl = document.getElementById('blessing-counter');
    const verseEl = document.getElementById('blessing-verse');
    const refEl = document.getElementById('blessing-ref');
    const prayerEl = document.getElementById('blessing-prayer');
    const drawBtnEl = document.getElementById('draw-blessing-btn');
    const copyBtnEl = document.getElementById('copy-blessing-btn');
    const copyLabelEl = document.getElementById('copy-blessing-label');

    const blessings = Array.isArray(window.BLESSINGS_JAR) ? window.BLESSINGS_JAR : [];

    let currentIndex = 0;
    let deckQueue = [];
    let isDrawing = false;
    let copyResetTimeoutId = null;

    function padTwo(num) {
      return String(num).padStart(2, '0');
    }

    function refillShuffledDeck(excludeFirstIndex) {
      const indices = blessings.map((_, idx) => idx);
      for (let i = indices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = indices[i];
        indices[i] = indices[j];
        indices[j] = temp;
      }

      if (indices.length > 1 && indices[0] === excludeFirstIndex) {
        const swapWith = 1 + Math.floor(Math.random() * (indices.length - 1));
        const temp = indices[0];
        indices[0] = indices[swapWith];
        indices[swapWith] = temp;
      }

      deckQueue = indices;
    }

    function resetCopyFeedback() {
      if (copyResetTimeoutId) {
        window.clearTimeout(copyResetTimeoutId);
        copyResetTimeoutId = null;
      }
      if (copyBtnEl) copyBtnEl.classList.remove('is-copied');
      if (copyLabelEl) copyLabelEl.textContent = 'Copy Verse & Prayer';
    }

    function renderBlessing(index) {
      const item = blessings[index];
      if (!item) return;

      if (themeEl) themeEl.textContent = `\u2726 ${item.theme}`;
      if (counterEl) {
        counterEl.textContent = `Blessing ${padTwo(index + 1)} of ${padTwo(blessings.length)}`;
      }
      if (verseEl) verseEl.textContent = `\u201C${item.verseText}\u201D`;
      if (refEl) refEl.textContent = item.verseRef;
      if (prayerEl) prayerEl.textContent = item.prayer;
    }

    function triggerCardShimmer() {
      if (!cardEl) return;
      cardEl.classList.remove('is-shimmering');
      // Force style recalc so consecutive clicks re-run the golden shimmer sweep
      void cardEl.offsetWidth;
      cardEl.classList.add('is-shimmering');
    }

    function drawNextBlessing() {
      if (blessings.length <= 1 || isDrawing) return;
      isDrawing = true;
      resetCopyFeedback();

      if (!deckQueue.length) {
        refillShuffledDeck(currentIndex);
      }

      let nextIdx = deckQueue.shift();
      if (nextIdx === currentIndex) {
        if (!deckQueue.length) refillShuffledDeck(currentIndex);
        nextIdx = deckQueue.shift();
      }

      currentIndex = nextIdx;
      triggerCardShimmer();

      if (contentEl) {
        contentEl.classList.add('is-switching');
      }

      window.setTimeout(() => {
        renderBlessing(currentIndex);
        if (contentEl) {
          contentEl.classList.remove('is-switching');
        }
        isDrawing = false;
      }, 210);
    }

    function fallbackCopyText(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (_err) {
        // Ignore fallback failure silently
      }
      document.body.removeChild(ta);
    }

    function copyCurrentBlessing() {
      const item = blessings[currentIndex];
      if (!item) return;

      const formatted = `\u201C${item.verseText}\u201D \u2014 ${item.verseRef}\n\nPrayer for Rylee (${item.theme}):\n${item.prayer}`;

      const showCopiedUI = () => {
        if (copyResetTimeoutId) window.clearTimeout(copyResetTimeoutId);
        if (copyBtnEl) copyBtnEl.classList.add('is-copied');
        if (copyLabelEl) copyLabelEl.textContent = 'Copied to clipboard \u2713';

        copyResetTimeoutId = window.setTimeout(() => {
          resetCopyFeedback();
        }, 2400);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(formatted)
          .then(showCopiedUI)
          .catch(() => {
            fallbackCopyText(formatted);
            showCopiedUI();
          });
      } else {
        fallbackCopyText(formatted);
        showCopiedUI();
      }
    }

    function init() {
      if (!cardEl || !blessings.length) return;

      currentIndex = 0;
      refillShuffledDeck(0);
      // Remove index 0 from the initial deck so the first 11 clicks visit every other blessing first
      deckQueue = deckQueue.filter((idx) => idx !== 0);

      renderBlessing(currentIndex);

      if (drawBtnEl) drawBtnEl.addEventListener('click', drawNextBlessing);
      if (copyBtnEl) copyBtnEl.addEventListener('click', copyCurrentBlessing);
    }

    return { init };
  })();

  /* =========================================================================
     8. Phase 5: "Under the Same Sky" Starfield & Montana -> Kenya SVG Pulse
     ========================================================================= */
  const SkyPulseModule = (() => {
    const starfieldEl = document.getElementById('hero-starfield');
    const sendPulseBtnEl = document.getElementById('send-pulse-btn');
    const pulseCounterEl = document.getElementById('pulse-counter');
    const pulseConfirmationEl = document.getElementById('pulse-confirmation');
    const pulsesLayerEl = document.getElementById('active-pulses-layer');
    const arcPathEl = document.getElementById('montanaToKenyaArc');
    const kenyaArrivalRingEl = document.getElementById('kenya-arrival-ring');

    const poeticMessages = [
      'Carried across 8,600 miles \u2014 you are always in my prayers.',
      'From Montana skies to Eldoret \u2014 every mile bridged in gratitude.',
      'Received under the same sky \u2014 thinking of you and cheering you on.',
      'Distance means so little when someone means this much.',
    ];

    let pulseCount = loadPulseCount();

    function loadPulseCount() {
      try {
        const stored = Number.parseInt(
          window.localStorage.getItem(CONFIG.pulseCountStorageKey) || '0',
          10
        );
        return Number.isFinite(stored) && stored > 0 ? stored : 0;
      } catch (_err) {
        return 0;
      }
    }

    function savePulseCount(val) {
      try {
        window.localStorage.setItem(CONFIG.pulseCountStorageKey, String(val));
      } catch (_err) {
        // Ignore storage restrictions silently
      }
    }

    function renderPulseCount() {
      if (!pulseCounterEl) return;
      if (pulseCount <= 0) {
        pulseCounterEl.textContent = 'Tap to send a golden light pulse from Montana to Kenya';
      } else {
        pulseCounterEl.textContent = `${pulseCount} ${
          pulseCount === 1 ? 'pulse' : 'pulses'
        } sent across the sky`;
      }
    }

    function populateStarfield() {
      if (!starfieldEl) return;
      const starSpecs = [
        [6, 12, 2.2, 3.8, 0.2, true],
        [14, 28, 1.6, 4.6, 1.1, false],
        [22, 9, 2.4, 5.1, 0.6, true],
        [31, 22, 1.5, 3.9, 2.0, false],
        [42, 14, 2.0, 4.4, 1.5, true],
        [54, 8, 2.5, 5.3, 0.4, false],
        [65, 19, 1.8, 4.1, 2.4, true],
        [76, 11, 2.2, 4.8, 0.9, false],
        [87, 24, 1.7, 3.7, 1.7, true],
        [93, 14, 2.3, 5.0, 0.3, false],
        [9, 48, 1.8, 4.5, 1.9, false],
        [19, 64, 2.2, 5.2, 0.8, true],
        [28, 42, 1.5, 4.0, 2.6, false],
        [38, 56, 2.0, 4.7, 1.2, true],
        [62, 52, 1.7, 3.9, 0.5, false],
        [73, 44, 2.3, 5.4, 2.1, true],
        [84, 61, 1.6, 4.2, 1.3, false],
        [91, 47, 2.1, 4.9, 2.8, true],
        [12, 82, 1.9, 4.6, 0.7, true],
        [27, 88, 1.5, 3.8, 1.6, false],
        [49, 85, 2.2, 5.1, 2.3, true],
        [68, 79, 1.7, 4.3, 1.0, false],
        [82, 86, 2.4, 4.8, 0.4, true],
        [94, 76, 1.6, 4.0, 1.8, false],
      ];

      const frag = document.createDocumentFragment();
      starSpecs.forEach(([leftPct, topPct, sizePx, durSec, delaySec, isGold]) => {
        const star = document.createElement('span');
        star.className = `sky-star${isGold ? ' sky-star--gold' : ''}`;
        star.style.left = `${leftPct}%`;
        star.style.top = `${topPct}%`;
        star.style.width = `${sizePx}px`;
        star.style.height = `${sizePx}px`;
        star.style.setProperty('--twinkle-dur', `${durSec}s`);
        star.style.setProperty('--twinkle-delay', `${delaySec}s`);
        frag.appendChild(star);
      });
      starfieldEl.replaceChildren(frag);
    }

    function triggerKenyaRipple() {
      if (!kenyaArrivalRingEl) return;
      kenyaArrivalRingEl.classList.remove('is-rippling');
      void kenyaArrivalRingEl.getBoundingClientRect();
      kenyaArrivalRingEl.classList.add('is-rippling');
    }

    function showConfirmationMessage() {
      if (!pulseConfirmationEl) return;
      const msg = poeticMessages[(pulseCount - 1) % poeticMessages.length];
      pulseConfirmationEl.classList.remove('is-shown');

      window.setTimeout(() => {
        pulseConfirmationEl.textContent = `\u201C${msg}\u201D`;
        pulseConfirmationEl.classList.add('is-shown');
      }, 60);
    }

    function animateMontanaToKenyaPulse() {
      pulseCount += 1;
      savePulseCount(pulseCount);
      renderPulseCount();

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (
        prefersReducedMotion ||
        !pulsesLayerEl ||
        !arcPathEl ||
        typeof arcPathEl.getTotalLength !== 'function'
      ) {
        triggerKenyaRipple();
        showConfirmationMessage();
        return;
      }

      const svgNS = 'http://www.w3.org/2000/svg';
      const pulseGroup = document.createElementNS(svgNS, 'g');

      const halo = document.createElementNS(svgNS, 'circle');
      halo.setAttribute('r', '17');
      halo.setAttribute('fill', 'url(#sparkGlow)');

      const mid = document.createElementNS(svgNS, 'circle');
      mid.setAttribute('r', '6.5');
      mid.setAttribute('fill', '#E5CFA0');
      mid.setAttribute('fill-opacity', '0.65');

      const core = document.createElementNS(svgNS, 'circle');
      core.setAttribute('r', '3.6');
      core.setAttribute('fill', '#FFFDF9');

      const trail1 = document.createElementNS(svgNS, 'circle');
      trail1.setAttribute('r', '2.5');
      trail1.setAttribute('fill', '#C9A96E');
      trail1.setAttribute('fill-opacity', '0.7');

      const trail2 = document.createElementNS(svgNS, 'circle');
      trail2.setAttribute('r', '1.7');
      trail2.setAttribute('fill', '#C9A96E');
      trail2.setAttribute('fill-opacity', '0.42');

      const carrier = document.createElementNS(svgNS, 'g');
      carrier.append(halo, mid, core);
      pulseGroup.append(trail2, trail1, carrier);
      pulsesLayerEl.appendChild(pulseGroup);

      const totalLength = arcPathEl.getTotalLength();
      const durationMs = 1320;
      const startTime = performance.now();

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function stepFrame(now) {
        const elapsed = now - startTime;
        const rawProgress = Math.min(1, Math.max(0, elapsed / durationMs));
        const eased = easeInOutCubic(rawProgress);

        const pt = arcPathEl.getPointAtLength(eased * totalLength);
        carrier.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);

        const t1Progress = Math.max(0, eased - 0.045);
        const pt1 = arcPathEl.getPointAtLength(t1Progress * totalLength);
        trail1.setAttribute('cx', pt1.x.toFixed(2));
        trail1.setAttribute('cy', pt1.y.toFixed(2));

        const t2Progress = Math.max(0, eased - 0.09);
        const pt2 = arcPathEl.getPointAtLength(t2Progress * totalLength);
        trail2.setAttribute('cx', pt2.x.toFixed(2));
        trail2.setAttribute('cy', pt2.y.toFixed(2));

        if (rawProgress < 1) {
          window.requestAnimationFrame(stepFrame);
        } else {
          if (pulseGroup.parentNode) {
            pulseGroup.parentNode.removeChild(pulseGroup);
          }
          triggerKenyaRipple();
          showConfirmationMessage();
        }
      }

      window.requestAnimationFrame(stepFrame);
    }

    function init() {
      populateStarfield();
      renderPulseCount();

      if (sendPulseBtnEl) {
        sendPulseBtnEl.addEventListener('click', animateMontanaToKenyaPulse);
      }
    }

    return { init };
  })();

  /* =========================================================================
     9. Phase 5: "Things I Admire About You" Swipeable Card Stack (#admire-deck)
     ========================================================================= */
  const AdmireDeckModule = (() => {
    const stageEl = document.getElementById('admire-stack-stage');
    const cardEl = document.getElementById('admire-active-card');
    const categoryEl = document.getElementById('admire-card-category');
    const titleEl = document.getElementById('admire-card-title');
    const detailEl = document.getElementById('admire-card-detail');
    const counterEl = document.getElementById('admire-counter');
    const savedPillEl = document.getElementById('admire-saved-pill');

    const prevBtnEl = document.getElementById('admire-prev-btn');
    const nextBtnEl = document.getElementById('admire-next-btn');
    const favBtnEl = document.getElementById('admire-fav-btn');
    const favHeartEl = document.getElementById('admire-fav-heart');
    const favLabelEl = document.getElementById('admire-fav-label');

    const cards = Array.isArray(window.ADMIRE_CARDS) ? window.ADMIRE_CARDS : [];
    const favoriteIds = loadFavorites();

    let currentIdx = 0;
    let exitTimeoutId = null;
    let enterTimeoutId = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let isPointerActive = false;
    let didSwipeOnCurrentGesture = false;

    function loadFavorites() {
      const set = new Set();
      try {
        const raw = window.localStorage.getItem(CONFIG.admireFavoritesStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            parsed.forEach((id) => set.add(String(id)));
          }
        }
      } catch (_err) {
        // Ignore storage restrictions silently
      }
      return set;
    }

    function persistFavorites() {
      try {
        window.localStorage.setItem(
          CONFIG.admireFavoritesStorageKey,
          JSON.stringify(Array.from(favoriteIds))
        );
      } catch (_err) {
        // Ignore storage restrictions silently
      }
    }

    function updateFavoritesUI(currentCardId) {
      const isFav = favoriteIds.has(String(currentCardId));
      if (favBtnEl) {
        favBtnEl.classList.toggle('is-favorited', isFav);
        favBtnEl.setAttribute('aria-pressed', String(isFav));
      }
      if (favHeartEl) {
        favHeartEl.textContent = isFav ? '\u2665' : '\u2661';
      }
      if (favLabelEl) {
        favLabelEl.textContent = isFav ? 'Saved to Favorites' : 'Save to Favorites';
      }
      if (savedPillEl) {
        const count = favoriteIds.size;
        savedPillEl.textContent = `\u2665 ${count} ${count === 1 ? 'Favorite' : 'Favorites'} Saved`;
      }
    }

    function renderCurrentCard() {
      const item = cards[currentIdx];
      if (!item) return;

      if (counterEl) counterEl.textContent = `${currentIdx + 1} / ${cards.length}`;
      if (categoryEl) categoryEl.textContent = item.category;
      if (titleEl) titleEl.textContent = item.title;
      if (detailEl) detailEl.textContent = item.detail;
      updateFavoritesUI(item.id);
    }

    function navigateCard(delta, swipeDirection = 'left') {
      if (cards.length <= 1 || !cardEl) return;

      // Clear any in-flight timers so rapid consecutive taps never get dropped
      if (exitTimeoutId) {
        window.clearTimeout(exitTimeoutId);
        exitTimeoutId = null;
      }
      if (enterTimeoutId) {
        window.clearTimeout(enterTimeoutId);
        enterTimeoutId = null;
      }

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        currentIdx = (currentIdx + delta + cards.length) % cards.length;
        renderCurrentCard();
        return;
      }

      // If user tapped again mid-exit, advance immediately for snappy response
      if (
        cardEl.classList.contains('is-swiping-left') ||
        cardEl.classList.contains('is-swiping-right')
      ) {
        cardEl.classList.remove('is-swiping-left', 'is-swiping-right', 'is-entering');
        currentIdx = (currentIdx + delta + cards.length) % cards.length;
        renderCurrentCard();
        void cardEl.offsetWidth;
        cardEl.classList.add('is-entering');
        enterTimeoutId = window.setTimeout(() => {
          cardEl.classList.remove('is-entering');
          enterTimeoutId = null;
        }, 280);
        return;
      }

      const exitClass = swipeDirection === 'right' ? 'is-swiping-right' : 'is-swiping-left';
      cardEl.classList.remove('is-entering');
      cardEl.classList.add(exitClass);

      exitTimeoutId = window.setTimeout(() => {
        exitTimeoutId = null;
        currentIdx = (currentIdx + delta + cards.length) % cards.length;
        renderCurrentCard();

        cardEl.classList.remove('is-swiping-left', 'is-swiping-right');
        void cardEl.offsetWidth;
        cardEl.classList.add('is-entering');

        enterTimeoutId = window.setTimeout(() => {
          cardEl.classList.remove('is-entering');
          enterTimeoutId = null;
        }, 280);
      }, 170);
    }

    function toggleCurrentFavorite() {
      const item = cards[currentIdx];
      if (!item) return;
      const key = String(item.id);
      if (favoriteIds.has(key)) {
        favoriteIds.delete(key);
      } else {
        favoriteIds.add(key);
      }
      persistFavorites();
      updateFavoritesUI(item.id);
    }

    function bindSwipeAndKeys() {
      if (!stageEl || !cardEl) return;

      // Mobile touch swipe
      stageEl.addEventListener(
        'touchstart',
        (event) => {
          if (!event.touches || event.touches.length !== 1) return;
          pointerStartX = event.touches[0].clientX;
          pointerStartY = event.touches[0].clientY;
          isPointerActive = true;
          didSwipeOnCurrentGesture = false;
        },
        { passive: true }
      );

      stageEl.addEventListener(
        'touchend',
        (event) => {
          if (!isPointerActive || !event.changedTouches || !event.changedTouches.length) return;
          isPointerActive = false;
          const dx = event.changedTouches[0].clientX - pointerStartX;
          const dy = event.changedTouches[0].clientY - pointerStartY;
          if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            didSwipeOnCurrentGesture = true;
            if (dx < 0) {
              navigateCard(1, 'left');
            } else {
              navigateCard(-1, 'right');
            }
          }
        },
        { passive: true }
      );

      // Desktop mouse drag support on card
      cardEl.addEventListener('mousedown', (event) => {
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        isPointerActive = true;
        didSwipeOnCurrentGesture = false;
      });

      window.addEventListener('mouseup', (event) => {
        if (!isPointerActive) return;
        isPointerActive = false;
        const dx = event.clientX - pointerStartX;
        const dy = event.clientY - pointerStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          didSwipeOnCurrentGesture = true;
          if (dx < 0) {
            navigateCard(1, 'left');
          } else {
            navigateCard(-1, 'right');
          }
        }
      });

      // Tapping/clicking directly on the card or peeking stacked cards advances to the next card
      stageEl.addEventListener('click', () => {
        if (didSwipeOnCurrentGesture) {
          didSwipeOnCurrentGesture = false;
          return;
        }
        // Avoid advancing if user highlighted text on the card
        const selection = window.getSelection ? String(window.getSelection()) : '';
        if (selection.length > 0) return;
        navigateCard(1, 'left');
      });

      // Keyboard support when card is focused
      cardEl.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          navigateCard(1, 'left');
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          navigateCard(-1, 'right');
        }
      });
    }

    function init() {
      if (!cardEl || !cards.length) return;
      renderCurrentCard();

      if (nextBtnEl) nextBtnEl.addEventListener('click', () => navigateCard(1, 'left'));
      if (prevBtnEl) prevBtnEl.addEventListener('click', () => navigateCard(-1, 'right'));
      if (favBtnEl) favBtnEl.addEventListener('click', toggleCurrentFavorite);

      bindSwipeAndKeys();
    }

    return { init };
  })();

  /* =========================================================================
     10. Phase 5: Gold Foil Scratch-to-Reveal Promise Card (#keepsake-scratch)
     ========================================================================= */
  const ScratchCardModule = (() => {
    const shellEl = document.getElementById('scratch-card-shell');
    const canvasEl = document.getElementById('scratch-canvas');
    const eyebrowEl = document.getElementById('scratch-eyebrow');
    const titleEl = document.getElementById('scratch-title');
    const promiseEl = document.getElementById('scratch-promise');
    const signatureEl = document.getElementById('scratch-signature');
    const progressLabelEl = document.getElementById('scratch-progress-label');
    const actionBtnEl = document.getElementById('scratch-action-btn');

    const promiseData = window.SCRATCH_PROMISE_DATA || {};
    const REVEAL_THRESHOLD = 0.45;

    let ctx = null;
    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = 1;
    let isDrawing = false;
    let isRevealed = false;
    let hasStartedScratching = false;
    let lastX = 0;
    let lastY = 0;
    let lastCheckTimestamp = 0;
    let resizeTimeoutId = null;

    function populatePromiseCopy() {
      if (eyebrowEl) eyebrowEl.textContent = promiseData.eyebrow || 'A Boxing Day Promise';
      if (titleEl) titleEl.textContent = promiseData.title || 'Always in Your Corner';
      if (promiseEl) promiseEl.textContent = promiseData.promise || '';
      if (signatureEl) signatureEl.textContent = promiseData.signature || '';
    }

    function drawWrappedFoilPrompt(context, text, centerX, startY, maxWidth, lineHeight) {
      const words = text.split(' ');
      const lines = [];
      let currentLine = '';

      words.forEach((word) => {
        const candidate = currentLine ? `${currentLine} ${word}` : word;
        if (context.measureText(candidate).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = candidate;
        }
      });
      if (currentLine) lines.push(currentLine);

      const blockHeight = (lines.length - 1) * lineHeight;
      let y = startY - blockHeight / 2;
      lines.forEach((line) => {
        context.fillText(line, centerX, y);
        y += lineHeight;
      });
    }

    function paintGoldFoilSurface() {
      if (!canvasEl || !shellEl) return;

      const rect = shellEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      cssWidth = Math.round(rect.width);
      cssHeight = Math.round(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvasEl.width = cssWidth * dpr;
      canvasEl.height = cssHeight * dpr;

      ctx = canvasEl.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';

      // Shimmering Metallic Champagne-Gold Foil Base Gradient
      const foilGrad = ctx.createLinearGradient(0, 0, cssWidth, cssHeight);
      foilGrad.addColorStop(0, '#9E7B40');
      foilGrad.addColorStop(0.2, '#DFC48F');
      foilGrad.addColorStop(0.4, '#C9A96E');
      foilGrad.addColorStop(0.54, '#F5E5C0');
      foilGrad.addColorStop(0.72, '#B69152');
      foilGrad.addColorStop(0.88, '#E3C996');
      foilGrad.addColorStop(1, '#98753B');

      ctx.fillStyle = foilGrad;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      // Soft Specular Diagonal Highlight
      const sheenGrad = ctx.createRadialGradient(
        cssWidth * 0.32,
        cssHeight * 0.28,
        10,
        cssWidth * 0.5,
        cssHeight * 0.5,
        Math.max(cssWidth, cssHeight) * 0.75
      );
      sheenGrad.addColorStop(0, 'rgba(255, 252, 242, 0.34)');
      sheenGrad.addColorStop(0.55, 'rgba(255, 252, 242, 0.05)');
      sheenGrad.addColorStop(1, 'rgba(17, 17, 17, 0.14)');
      ctx.fillStyle = sheenGrad;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      // Brushed Metallic Micro-Foil Grain
      for (let i = 0; i < 280; i += 1) {
        const gx = ((i * 73) % 997) / 997 * cssWidth;
        const gy = ((i * 137) % 991) / 991 * cssHeight;
        const radius = (i % 3) * 0.55 + 0.5;
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(255, 253, 246, 0.22)' : 'rgba(92, 68, 28, 0.14)';
        ctx.beginPath();
        ctx.arc(gx, gy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Engraved Hairline Foil Frame
      ctx.strokeStyle = 'rgba(20, 20, 20, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(12, 12, cssWidth - 24, cssHeight - 24);
      ctx.strokeStyle = 'rgba(255, 253, 245, 0.42)';
      ctx.strokeRect(14, 14, cssWidth - 28, cssHeight - 28);

      // Center Star Crest & Serif Prompt Text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = '#181510';
      ctx.font = '16px Georgia, serif';
      ctx.fillText('\u2726', cssWidth / 2, cssHeight / 2 - 44);

      const fontSize = cssWidth < 400 ? 20 : 25;
      ctx.font = `italic 600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = '#141414';
      drawWrappedFoilPrompt(
        ctx,
        'Rub with your finger to reveal a special promise',
        cssWidth / 2,
        cssHeight / 2 + 2,
        Math.min(cssWidth - 56, 440),
        fontSize * 1.24
      );

      ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = 'rgba(20, 20, 20, 0.7)';
      ctx.fillText('CHAMPAGNE GOLD KEEPSAKE SEAL', cssWidth / 2, cssHeight / 2 + 52);
    }

    function getLocalCoords(clientX, clientY) {
      const rect = canvasEl.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    }

    function scratchStroke(x, y, isStart) {
      if (!ctx || isRevealed) return;
      hasStartedScratching = true;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = cssWidth < 420 ? 36 : 44;

      ctx.beginPath();
      if (isStart) {
        ctx.arc(x, y, ctx.lineWidth * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();
      }

      lastX = x;
      lastY = y;

      const now = performance.now();
      if (now - lastCheckTimestamp > 130) {
        lastCheckTimestamp = now;
        evaluateScratchedPercentage();
      }
    }

    function evaluateScratchedPercentage() {
      if (!ctx || !canvasEl || isRevealed) return;

      const w = canvasEl.width;
      const h = canvasEl.height;
      if (!w || !h) return;

      const imageData = ctx.getImageData(0, 0, w, h).data;
      let transparentSamples = 0;
      let totalSamples = 0;

      // Sample alpha channel every 16th pixel for < 0.5ms zero-jank checking
      const stride = 4 * 16;
      for (let i = 3; i < imageData.length; i += stride) {
        totalSamples += 1;
        if (imageData[i] < 110) {
          transparentSamples += 1;
        }
      }

      const ratio = totalSamples > 0 ? transparentSamples / totalSamples : 0;
      if (ratio >= REVEAL_THRESHOLD) {
        completeFoilReveal(true);
      } else if (progressLabelEl && ratio > 0.03) {
        const pct = Math.min(44, Math.round(ratio * 100));
        progressLabelEl.textContent = `Uncovering gold foil\u2026 ${pct}%`;
      }
    }

    function firePromiseSparkle() {
      if (typeof window.confetti !== 'function' || !shellEl) return;
      const rect = shellEl.getBoundingClientRect();
      const originX = Math.min(0.85, Math.max(0.15, (rect.left + rect.width / 2) / window.innerWidth));
      const originY = Math.min(0.85, Math.max(0.15, (rect.top + rect.height / 2) / window.innerHeight));

      window.confetti({
        particleCount: 38,
        spread: 64,
        startVelocity: 24,
        gravity: 0.85,
        scalar: 0.78,
        ticks: 180,
        origin: { x: originX, y: originY },
        colors: CONFIG.confettiColors,
        zIndex: 1200,
        disableForReducedMotion: true,
      });
    }

    function completeFoilReveal(withSparkle) {
      if (isRevealed) return;
      isRevealed = true;
      isDrawing = false;

      if (canvasEl) canvasEl.classList.add('is-cleared');
      if (shellEl) shellEl.classList.add('is-revealed');
      if (progressLabelEl) progressLabelEl.textContent = 'Promise unveiled \u2726';
      if (actionBtnEl) actionBtnEl.textContent = 'Re-coat Gold Foil';

      if (withSparkle) {
        firePromiseSparkle();
      }
    }

    function resetGoldFoil() {
      isRevealed = false;
      isDrawing = false;
      hasStartedScratching = false;
      if (shellEl) shellEl.classList.remove('is-revealed');
      paintGoldFoilSurface();
      if (canvasEl) canvasEl.classList.remove('is-cleared');
      if (progressLabelEl) {
        progressLabelEl.textContent = 'Scratch ~45% of the gold foil to unveil';
      }
      if (actionBtnEl) {
        actionBtnEl.textContent = 'Reveal Instantly';
      }
    }

    function bindCanvasEvents() {
      if (!canvasEl) return;

      canvasEl.addEventListener('mousedown', (event) => {
        if (isRevealed) return;
        isDrawing = true;
        const pt = getLocalCoords(event.clientX, event.clientY);
        scratchStroke(pt.x, pt.y, true);
      });

      window.addEventListener('mousemove', (event) => {
        if (!isDrawing || isRevealed) return;
        const pt = getLocalCoords(event.clientX, event.clientY);
        scratchStroke(pt.x, pt.y, false);
      });

      window.addEventListener('mouseup', () => {
        if (!isDrawing) return;
        isDrawing = false;
        evaluateScratchedPercentage();
      });

      canvasEl.addEventListener(
        'touchstart',
        (event) => {
          if (isRevealed || !event.touches || !event.touches.length) return;
          isDrawing = true;
          const pt = getLocalCoords(event.touches[0].clientX, event.touches[0].clientY);
          scratchStroke(pt.x, pt.y, true);
        },
        { passive: true }
      );

      canvasEl.addEventListener(
        'touchmove',
        (event) => {
          if (!isDrawing || isRevealed || !event.touches || !event.touches.length) return;
          // Prevent vertical page scroll while actively rubbing the gold foil canvas
          event.preventDefault();
          const pt = getLocalCoords(event.touches[0].clientX, event.touches[0].clientY);
          scratchStroke(pt.x, pt.y, false);
        },
        { passive: false }
      );

      canvasEl.addEventListener(
        'touchend',
        () => {
          if (!isDrawing) return;
          isDrawing = false;
          evaluateScratchedPercentage();
        },
        { passive: true }
      );

      window.addEventListener(
        'resize',
        () => {
          if (isRevealed || hasStartedScratching) return;
          if (resizeTimeoutId) window.clearTimeout(resizeTimeoutId);
          resizeTimeoutId = window.setTimeout(() => {
            if (!isRevealed && !hasStartedScratching) paintGoldFoilSurface();
          }, 180);
        },
        { passive: true }
      );
    }

    function init() {
      if (!canvasEl || !shellEl) return;
      populatePromiseCopy();
      paintGoldFoilSurface();

      // Re-paint once custom web fonts finish loading so serif foil text renders sharply
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!isRevealed && !hasStartedScratching) paintGoldFoilSurface();
        });
      }

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => {
          if (!isRevealed && !hasStartedScratching) {
            const rect = shellEl.getBoundingClientRect();
            if (Math.round(rect.width) !== cssWidth || Math.round(rect.height) !== cssHeight) {
              paintGoldFoilSurface();
            }
          }
        });
        ro.observe(shellEl);
      }

      bindCanvasEvents();

      if (actionBtnEl) {
        actionBtnEl.addEventListener('click', () => {
          if (isRevealed) {
            resetGoldFoil();
          } else {
            completeFoilReveal(true);
          }
        });
      }
    }

    return { init };
  })();

  /* =========================================================================
     11. Phase 5: "Leave a Note for Silas" Quick-Reply Card (#reply-card)
     ========================================================================= */
  const QuickReplyModule = (() => {
    const moodGroupEl = document.getElementById('reply-mood-group');
    const textareaEl = document.getElementById('reply-textarea');
    const whatsappBtnEl = document.getElementById('reply-whatsapp-btn');
    const copyBtnEl = document.getElementById('reply-copy-btn');
    const copyLabelEl = document.getElementById('reply-copy-label');
    const feedbackEl = document.getElementById('reply-feedback');

    const selectedMoods = new Set();
    let copyTimeoutId = null;

    function loadDraft() {
      if (!textareaEl) return;
      try {
        const saved = window.localStorage.getItem(CONFIG.replyDraftStorageKey);
        if (saved) textareaEl.value = saved;
      } catch (_err) {
        // Ignore storage restrictions silently
      }
    }

    function saveDraft(val) {
      try {
        window.localStorage.setItem(CONFIG.replyDraftStorageKey, val);
      } catch (_err) {
        // Ignore storage restrictions silently
      }
    }

    function buildFormattedMessage() {
      const moods = Array.from(selectedMoods);
      const note = textareaEl ? textareaEl.value.trim() : '';

      if (!moods.length && !note) {
        return '';
      }

      const lines = ['Hi Silas \u2726 (From my Boxing Day Gift)'];
      if (moods.length) {
        lines.push(`Feeling: ${moods.join(' \u2022 ')}`);
      }
      if (note) {
        lines.push('', note);
      }
      return lines.join('\n');
    }

    function setFeedback(text) {
      if (!feedbackEl) return;
      feedbackEl.textContent = text;
    }

    function handleWhatsAppSend() {
      const formatted = buildFormattedMessage();
      if (!formatted) {
        setFeedback('Tap a mood pill above or write a quick note first \u2726');
        if (textareaEl) textareaEl.focus();
        return;
      }

      setFeedback('');
      const cleanNumber = String(SILAS_WHATSAPP_NUMBER || '').replace(/\D/g, '');
      const baseWa = cleanNumber ? `https://wa.me/${cleanNumber}` : 'https://wa.me/';
      const url = `${baseWa}?text=${encodeURIComponent(formatted)}`;

      window.open(url, '_blank', 'noopener,noreferrer');
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (_err) {
        // Ignore silently
      }
      document.body.removeChild(ta);
    }

    function handleCopyMessage() {
      const formatted = buildFormattedMessage();
      if (!formatted) {
        setFeedback('Tap a mood pill above or write a quick note first \u2726');
        if (textareaEl) textareaEl.focus();
        return;
      }

      const showCopied = () => {
        setFeedback('Your note is copied and ready to paste anywhere \u2713');
        if (copyBtnEl) copyBtnEl.classList.add('is-copied');
        if (copyLabelEl) copyLabelEl.textContent = 'Copied Message \u2713';
        if (copyTimeoutId) window.clearTimeout(copyTimeoutId);
        copyTimeoutId = window.setTimeout(() => {
          if (copyBtnEl) copyBtnEl.classList.remove('is-copied');
          if (copyLabelEl) copyLabelEl.textContent = 'Copy Message';
        }, 2400);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(formatted)
          .then(showCopied)
          .catch(() => {
            fallbackCopy(formatted);
            showCopied();
          });
      } else {
        fallbackCopy(formatted);
        showCopied();
      }
    }

    function init() {
      if (!moodGroupEl && !textareaEl) return;

      loadDraft();

      if (moodGroupEl) {
        moodGroupEl.addEventListener('click', (event) => {
          const pill = event.target.closest('.mood-pill');
          if (!pill) return;
          const mood = pill.getAttribute('data-mood');
          if (!mood) return;

          if (selectedMoods.has(mood)) {
            selectedMoods.delete(mood);
            pill.classList.remove('is-selected');
            pill.setAttribute('aria-pressed', 'false');
          } else {
            selectedMoods.add(mood);
            pill.classList.add('is-selected');
            pill.setAttribute('aria-pressed', 'true');
          }
          setFeedback('');
        });
      }

      if (textareaEl) {
        textareaEl.addEventListener('input', () => {
          saveDraft(textareaEl.value);
          if (feedbackEl && feedbackEl.textContent) {
            setFeedback('');
          }
        });
      }

      if (whatsappBtnEl) whatsappBtnEl.addEventListener('click', handleWhatsAppSend);
      if (copyBtnEl) copyBtnEl.addEventListener('click', handleCopyMessage);
    }

    return { init };
  })();

  /* =========================================================================
     12. Navigation Scroll-Spy, Scroll Progress Bar & .reveal-on-scroll Observer
     ========================================================================= */
  const NavigationModule = (() => {
    const progressBarEl = document.getElementById('scroll-progress-bar');
    let isTickingProgress = false;

    function updateScrollProgress() {
      isTickingProgress = false;
      if (!progressBarEl) return;

      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const scrollableHeight = docEl.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollableHeight)) : 0;

      progressBarEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    function requestProgressTick() {
      if (!isTickingProgress) {
        isTickingProgress = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    }

    function initScrollProgressBar() {
      if (!progressBarEl) return;
      updateScrollProgress();
      window.addEventListener('scroll', requestProgressTick, { passive: true });
      window.addEventListener('resize', requestProgressTick, { passive: true });
    }

    function initScrollReveal() {
      const revealItems = document.querySelectorAll('.reveal-on-scroll, .reveal-item');
      if (!revealItems.length) return;

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealItems.forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              // Clear initial stagger delay after reveal so hover transitions stay instant
              window.setTimeout(() => {
                if (entry.target.style && entry.target.style.transitionDelay) {
                  entry.target.style.transitionDelay = '';
                }
              }, 850);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      revealItems.forEach((el) => revealObserver.observe(el));
    }

    function initScrollSpy() {
      const sections = document.querySelectorAll('main section[id]');
      const navLinks = document.querySelectorAll('.site-nav .nav-link');
      if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeId);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      sections.forEach((section) => spyObserver.observe(section));
    }

    function init() {
      initScrollProgressBar();
      initScrollReveal();
      initScrollSpy();
    }

    return { init };
  })();

  /* =========================================================================
     Bootstrap Application
     ========================================================================= */
  function bootstrap() {
    AudioModule.init();
    UnboxModule.init();
    WorldClocksModule.init();
    SkyPulseModule.init();
    GalleryModule.init();
    AdmireDeckModule.init();
    LettersModule.init();
    BlessingsJarModule.init();
    ScratchCardModule.init();
    QuickReplyModule.init();
    NavigationModule.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
