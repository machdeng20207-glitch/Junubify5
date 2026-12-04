function drawSpectrumFrame() {
  const canvas = document.getElementById('fp-spectrum-canvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bars = 28;
  const gap = 3 * dpr;
  const barW = Math.max(2 * dpr, (canvas.width - gap * (bars - 1)) / bars);
  const now = performance.now() * 0.006;

  for (let i = 0; i < bars; i++) {
    const amp = appState.isPlaying
      ? (0.28 + 0.72 * Math.abs(Math.sin(now + i * 0.45)))
      : 0.16;
    const h = Math.max(4 * dpr, amp * (canvas.height - 4 * dpr));
    const x = i * (barW + gap);
    const y = canvas.height - h;
    ctx.fillStyle = appState.isPlaying ? '#34d399' : 'rgba(161, 161, 170, 0.5)';
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, 3 * dpr);
    ctx.fill();
  }

  if (spectrumRaf) cancelAnimationFrame(spectrumRaf);
  if (appState.isPlaying && appState.playerTab === 'player') {
    spectrumRaf = requestAnimationFrame(drawSpectrumFrame);
  }
}

function playSpecificTrack(catId, trackIdx) {
  appState.activeCatalogueId = catId;
  appState.activeTrackIndex = trackIdx;
  appState.elapsed = 0;
  appState.isPlaying = true;

  const { track } = getCurrentTrack();
  startAudioSynth(track);

  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    appState.elapsed++;
    if (appState.elapsed >= track.duration) {
      nextTrack();
    } else {
      updatePlayerUI();
    }
  }, 1000);

  updatePlayerUI();
  renderDrawerIfOpen();
  showToast(`Playing "${track.title}" — ${track.artist}`);
}

function togglePlayPause() {
  const { track } = getCurrentTrack();
  if (appState.isPlaying) {
    appState.isPlaying = false;
    stopAudioSynth();
    clearInterval(progressInterval);
  } else {
    appState.isPlaying = true;
    startAudioSynth(track);
    clearInterval(progressInterval);
    progressInterval = setInterval(() => {
      appState.elapsed++;
      if (appState.elapsed >= track.duration) nextTrack();
      else updatePlayerUI();
    }, 1000);
  }
  updatePlayerUI();
  renderDrawerIfOpen();
}

function seekTo(val) {
  appState.elapsed = Number(val);
  updatePlayerUI();
}

function setPlayerVolume(val) {
  appState.volume = Number(val);
  updatePlayerUI();
}

function toggleTrackLikeByKey(key, event) {
  if (event) event.stopPropagation();
  if (appState.likedIds.has(key)) {
    appState.likedIds.delete(key);
    showToast('Removed from Liked Songs');
  } else {
    appState.likedIds.add(key);
    showToast('Added to Liked Songs');
  }
  updatePlayerUI();
  renderDrawerIfOpen();
}

function toggleCurrentLike() {
  const key = `${appState.activeCatalogueId}-${appState.activeTrackIndex}`;
  toggleTrackLikeByKey(key);
}

function updatePlayerUI() {
  const { catalogue, track } = getCurrentTrack();
  const key = `${appState.activeCatalogueId}-${appState.activeTrackIndex}`;
  const isLiked = appState.likedIds.has(key);
  const pct = Math.min(100, (appState.elapsed / track.duration) * 100);

  document.getElementById('mini-art').src = track.art;
  document.getElementById('mini-title').textContent = track.title;
  document.getElementById('mini-artist').textContent = track.artist;
  document.getElementById('mini-device').textContent = `${catalogue.title} · ${track.plays} listens`;
  document.getElementById('mini-play-btn').textContent = appState.isPlaying ? '⏸' : '▶';
  document.getElementById('mini-progress-bar').style.width = `${pct}%`;

  const miniEq = document.getElementById('mini-eq');
  if (appState.isPlaying) {
    miniEq.classList.remove('hidden');
    miniEq.classList.add('flex');
  } else {
    miniEq.classList.add('hidden');
    miniEq.classList.remove('flex');
  }

  const miniLike = document.getElementById('mini-like-btn');
  miniLike.textContent = isLiked ? '♥' : '+';
  miniLike.className = isLiked
    ? 'w-8 h-8 rounded-full bg-emerald-400 text-zinc-950 font-black flex items-center justify-center cursor-pointer'
    : 'w-8 h-8 rounded-full bg-white/10 text-white font-bold flex items-center justify-center cursor-pointer';

  const fpLike = document.getElementById('fp-like-btn');
  if (fpLike) {
    fpLike.textContent = isLiked ? '♥' : '♡';
    fpLike.className = isLiked
      ? 'w-11 h-11 rounded-full bg-emerald-400 text-zinc-950 font-black flex items-center justify-center cursor-pointer shadow-md'
      : 'w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400 cursor-pointer';
  }
  const fpTopLike = document.getElementById('fp-top-like-btn');
  if (fpTopLike) {
    fpTopLike.textContent = isLiked ? '♥' : '♡';
    fpTopLike.className = isLiked
      ? 'w-10 h-10 rounded-full bg-emerald-400 text-zinc-950 font-black flex items-center justify-center cursor-pointer'
      : 'w-10 h-10 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 flex items-center justify-center text-emerald-400 cursor-pointer';
  }

  document.getElementById('fp-context').textContent = `PLAYING FROM ${catalogue.title.toUpperCase()}`;
  document.getElementById('fp-art').src = track.art;
  document.getElementById('fp-genre').textContent = catalogue.title;
  document.getElementById('fp-title').textContent = track.title;
  document.getElementById('fp-artist').textContent = track.artist;
  document.getElementById('fp-play-btn').innerHTML = `<span class="text-2xl font-black ${appState.isPlaying ? '' : 'ml-0.5'}">${appState.isPlaying ? '⏸' : '▶'}</span>`;
  document.getElementById('fp-elapsed').textContent = formatTime(appState.elapsed);
  document.getElementById('fp-duration').textContent = formatTime(track.duration);

  const scrub = document.getElementById('fp-scrub');
  scrub.max = track.duration;
  scrub.value = appState.elapsed;
  scrub.style.background = `linear-gradient(to right, #34d399 ${pct}%, #27272a ${pct}%)`;

  const volSlider = document.getElementById('fp-volume');
  volSlider.value = appState.volume;
  volSlider.style.background = `linear-gradient(to right, #34d399 ${appState.volume}%, #27272a ${appState.volume}%)`;
  document.getElementById('fp-vol-label').textContent = `${appState.volume}%`;

  drawSpectrumFrame();
  renderPlayerExtras();
}

function toggleGenreSearch(forceOpen = false) {
  const panel = document.getElementById('genre-search-panel');
  const input = document.getElementById('genre-search-input');
  if (!panel || !input) return;
  if (forceOpen) panel.classList.remove('hidden');
  else panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    input.focus();
  }
}

function clearGenreSearch() {
  const input = document.getElementById('genre-search-input');
  if (input) input.value = '';
  handleGenreSearchInput();
}

function handleGenreSearchInput() {
  const input = document.getElementById('genre-search-input');
  const resultsEl = document.getElementById('genre-search-results');
  const query = (input ? input.value : '').trim().toLowerCase();

  const genreKeys = ['juba-afrobeat', 'traditional-cultural', 'south-sudan-hiphop', 'reggae-dancehall', 'gospel-choir', 'oldies-classics'];
  const matchingKeys = !query
    ? genreKeys
    : genreKeys.filter(key => {
        const g = CATALOGUES[key];
        const inGenre = g.title.toLowerCase().includes(query) || g.subtitle.toLowerCase().includes(query);
        const inTracks = g.tracks.some(t => t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query));
        return inGenre || inTracks;
      });

  renderGenresGrid(matchingKeys);

  if (!resultsEl) return;
  if (!query) {
    resultsEl.classList.add('hidden');
    resultsEl.innerHTML = '';
    return;
  }

  const matchingTracks = getAllSongsQueue().filter(item =>
    item.track.title.toLowerCase().includes(query) ||
    item.track.artist.toLowerCase().includes(query) ||
    item.catalogue.title.toLowerCase().includes(query)
  );

  resultsEl.classList.remove('hidden');
  resultsEl.innerHTML = `
    <div class="flex items-center justify-between text-[11px] font-bold text-emerald-300">
      <span>${matchingKeys.length} genres · ${matchingTracks.length} matching tracks</span>
      <span>Tap to play</span>
    </div>
    ${matchingTracks.length ? matchingTracks.slice(0, 5).map(item => `
      <button onclick="playSpecificTrack('${item.catId}', ${item.trackIdx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-xl bg-black/40 hover:bg-emerald-500/15 border border-white/10 text-left transition cursor-pointer">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${item.track.art}" alt="${item.track.title}" class="w-9 h-9 rounded-lg object-cover shrink-0" />
          <div class="min-w-0"><p class="text-xs font-extrabold text-white truncate">${item.track.title}</p><p class="text-[10px] text-zinc-400 truncate">${item.track.artist} · ${item.catalogue.title}</p></div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-400 text-zinc-950 text-[10px] font-black shrink-0">▶ Play</span>
      </button>
    `).join('') : '<p class="text-xs text-zinc-400 py-1">No matching genres or songs found.</p>'}
  `;
}

function renderGenresGrid(keys = ['juba-afrobeat', 'traditional-cultural', 'south-sudan-hiphop', 'reggae-dancehall', 'gospel-choir', 'oldies-classics']) {
  const genresGrid = document.getElementById('genres-grid');
  if (!genresGrid) return;
  genresGrid.innerHTML = keys.map(key => {
    const g = CATALOGUES[key];
    return `
      <div onclick="openCatalogueDrawer('${g.id}')" class="group relative overflow-hidden rounded-3xl border border-white/10 hover:border-emerald-400/60 bg-zinc-900 min-h-[210px] sm:min-h-[235px] p-4 sm:p-5 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-xl">
        <img src="${g.cover}" onerror="this.onerror=null; this.src='https://placehold.co/400x400/0b291a/34d399?text=${encodeURIComponent(g.title)}';" alt="${g.title}" class="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#050b08] via-[#07130d]/70 to-black/30"></div>
        <div class="relative z-10 flex items-start justify-between gap-2">
          <h3 class="text-base sm:text-xl font-black text-white leading-tight">${g.title}</h3>
          <button onclick="event.stopPropagation(); playSpecificTrack('${g.id}', 0)" class="w-9 h-9 rounded-full bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-black text-xs flex items-center justify-center shadow-lg shrink-0 transition cursor-pointer" title="Play ${g.title}">▶</button>
        </div>
