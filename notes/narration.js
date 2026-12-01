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
      </div>`;

    const audio = player.querySelector('audio');
    const play = player.querySelector('.note-audio-play');
    const seek = player.querySelector('.note-audio-seek');
    const time = player.querySelector('.note-audio-time');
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
    play.addEventListener('click', async () => {
      if (!audio.paused && !audio.ended) {
        audio.pause();
        return;
      }
      status.textContent = '';
      try {
        if (audio.error) audio.load();
        if (audio.ended) audio.currentTime = 0;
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
    ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'emptied'].forEach(event => audio.addEventListener(event, syncTime));
    ['play', 'playing', 'pause', 'ended'].forEach(event => audio.addEventListener(event, syncPlay));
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
