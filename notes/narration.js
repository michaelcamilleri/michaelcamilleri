(() => {
  'use strict';

  const article = document.querySelector('.article');
  const meta = article?.querySelector('.article-meta');
  if (!meta || !window.fetch || !window.HTMLAudioElement) return;

  // A note needs only a sibling narration.mp3. Do not show empty players
  // or download the audio body while checking whether a recording exists.
  const path = window.location.pathname;
  const directory = path.endsWith('/') || path.endsWith('.html') ? path : path + '/';
  const source = new URL('narration.mp3', new URL(directory, window.location.origin));

  const timeLabel = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const total = Math.floor(seconds);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total / 60) % 60;
    const rest = String(total % 60).padStart(2, '0');
    return hours ? hours + ':' + String(minutes).padStart(2, '0') + ':' + rest
      : minutes + ':' + rest;
  };

  const playIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  const volumeIcon = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>';
  const mutedIcon = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM16 9l6 6m0-6-6 6"/></svg>';

  function mountPlayer() {
    const player = document.createElement('section');
    player.className = 'note-audio';
    player.setAttribute('aria-label', 'Note narration');
    player.innerHTML = `
      <audio preload="metadata"></audio>
      <button class="note-audio-play" type="button" aria-label="Play narration">${playIcon}</button>
      <div class="note-audio-main">
        <div class="note-audio-heading">
          <span class="note-audio-title">Listen to this note</span>
          <span class="note-audio-time">0:00 / --:--</span>
        </div>
        <input class="note-audio-seek" type="range" min="0" max="0" step="0.1" value="0" aria-label="Playback position" disabled>
        <p class="note-audio-status" role="status"></p>
      </div>
      <div class="note-audio-options">
        <select class="note-audio-speed" aria-label="Playback speed">
          <option value="0.75">0.75×</option>
          <option value="1" selected>1×</option>
          <option value="1.25">1.25×</option>
          <option value="1.5">1.5×</option>
          <option value="1.75">1.75×</option>
          <option value="2">2×</option>
        </select>
        <button class="note-audio-mute" type="button" aria-label="Mute narration">${volumeIcon}</button>
      </div>`;

    const audio = player.querySelector('audio');
    const play = player.querySelector('.note-audio-play');
    const seek = player.querySelector('.note-audio-seek');
    const time = player.querySelector('.note-audio-time');
    const speed = player.querySelector('.note-audio-speed');
    const mute = player.querySelector('.note-audio-mute');
    const status = player.querySelector('.note-audio-status');

    const syncTime = () => {
      const known = Number.isFinite(audio.duration) && audio.duration > 0;
      seek.disabled = !known;
      seek.max = known ? String(audio.duration) : '0';
      seek.value = String(audio.currentTime || 0);
      const elapsed = timeLabel(audio.currentTime);
      const duration = known ? timeLabel(audio.duration) : '--:--';
      time.textContent = elapsed + ' / ' + duration;
      seek.setAttribute('aria-valuetext', elapsed + (known ? ' of ' + duration : ''));
    };
    const syncPlay = () => {
      const playing = !audio.paused && !audio.ended;
      play.innerHTML = playing ? pauseIcon : playIcon;
      play.setAttribute('aria-label', playing ? 'Pause narration' : 'Play narration');
    };
    const syncMute = () => {
      const silent = audio.muted || audio.volume === 0;
      mute.innerHTML = silent ? mutedIcon : volumeIcon;
      mute.setAttribute('aria-label', silent ? 'Unmute narration' : 'Mute narration');
    };
    play.addEventListener('click', async () => {
      if (!audio.paused && !audio.ended) {
        audio.pause();
        return;
      }
      status.textContent = '';
      try {
        if (audio.error) audio.load();
        if (audio.ended) audio.currentTime = 0;
        audio.playbackRate = Number(speed.value);
        await audio.play();
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = 'Could not play the narration. Please try again.';
        syncPlay();
      }
    });
    seek.addEventListener('input', () => {
      if (!seek.disabled) audio.currentTime = Number(seek.value);
      syncTime();
    });
    speed.addEventListener('change', () => {
      audio.defaultPlaybackRate = Number(speed.value);
      audio.playbackRate = Number(speed.value);
    });
    mute.addEventListener('click', () => {
      if (audio.volume === 0) audio.volume = 1;
      audio.muted = !audio.muted;
    });
    ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'emptied'].forEach(event => audio.addEventListener(event, syncTime));
    ['play', 'playing', 'pause', 'ended'].forEach(event => audio.addEventListener(event, syncPlay));
    audio.addEventListener('volumechange', syncMute);
    audio.addEventListener('playing', () => { status.textContent = ''; });
    audio.addEventListener('error', () => {
      status.textContent = 'Narration unavailable. Please try again.';
      syncPlay();
      syncTime();
    });

    audio.src = source.href;
    meta.after(player);
    article.classList.add('has-narration');
    syncTime();
    syncMute();
  }

  fetch(source.href, { method: 'HEAD', cache: 'no-cache' })
    .then(response => {
      if (!response.ok) return;
      const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      // Some static hosts use application/octet-stream for MP3 files.
      // Reject HTML fallback pages even if the host returns HTTP 200.
      if (type.startsWith('audio/') || type === 'application/octet-stream') mountPlayer();
    })
    .catch(() => { /* Narration is optional; the article remains readable. */ });
})();
