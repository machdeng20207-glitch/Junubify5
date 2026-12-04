function getCurrentTrack() {
  const cat = CATALOGUES[appState.activeCatalogueId] || CATALOGUES['juba-afrobeat'];
  const track = cat.tracks[appState.activeTrackIndex] || cat.tracks[0];
  return { catalogue: cat, track };
}

function playAllSongsGlobal() {
  const allSongs = getAllSongsQueue();
  if (!allSongs.length) return;
  appState.playAllGlobalMode = true;
  playSpecificTrack(allSongs[0].catId, allSongs[0].trackIdx);
  showToast(`Playing all ${allSongs.length} songs in Junubify`);
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

function startAudioSynth(track) {
  try {
    stopAudioSynth();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const stepMs = Math.max(220, Math.round((60 / (track.tempo || 110)) * 500));
    const scaleRatios = [1, 1.125, 1.25, 1.5, 1.667, 1.333];
    let step = 0;

    synthInterval = setInterval(() => {
      if (!appState.isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const ratio = scaleRatios[step % scaleRatios.length];
      osc.type = step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime((track.baseFreq || 130.81) * ratio, now);

      const volGain = Math.max(0.001, (appState.volume / 100) * 0.05);
      gain.gain.setValueAtTime(volGain, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + stepMs / 1000);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + stepMs / 1000);
      step++;
    }, stepMs);
  } catch (e) {}
}

function stopAudioSynth() {
  clearInterval(synthInterval);
  synthInterval = null;
}

function nextTrack() {
  if (appState.repeatMode === 'one') {
    playSpecificTrack(appState.activeCatalogueId, appState.activeTrackIndex);
    return;
  }
  if (appState.playAllGlobalMode) {
    const allSongs = getAllSongsQueue();
    const curPos = allSongs.findIndex(
      item => item.catId === appState.activeCatalogueId && item.trackIdx === appState.activeTrackIndex
    );
    const nextItem = allSongs[(curPos + 1) % allSongs.length];
    if (nextItem) {
      playSpecificTrack(nextItem.catId, nextItem.trackIdx);
      return;
    }
  }
  const cat = CATALOGUES[appState.activeCatalogueId];
  const nextIdx = (appState.activeTrackIndex + 1) % cat.tracks.length;
  playSpecificTrack(appState.activeCatalogueId, nextIdx);
}

function prevTrack() {
  if (appState.playAllGlobalMode) {
    const allSongs = getAllSongsQueue();
    const curPos = allSongs.findIndex(
      item => item.catId === appState.activeCatalogueId && item.trackIdx === appState.activeTrackIndex
    );
    const prevItem = allSongs[(curPos - 1 + allSongs.length) % allSongs.length];
    if (prevItem) {
      playSpecificTrack(prevItem.catId, prevItem.trackIdx);
      return;
    }
  }
  const cat = CATALOGUES[appState.activeCatalogueId];
  const prevIdx = (appState.activeTrackIndex - 1 + cat.tracks.length) % cat.tracks.length;
  playSpecificTrack(appState.activeCatalogueId, prevIdx);
}

function cycleRepeatMode() {
  const order = ['off', 'all', 'one'];
  const labels = { off: '🔁 Off', all: '🔁 All', one: '🔂 One' };
  appState.repeatMode = order[(order.indexOf(appState.repeatMode) + 1) % order.length];
  const btn = document.getElementById('fp-repeat-btn');
  if (btn) {
    btn.textContent = labels[appState.repeatMode];
    btn.className = appState.repeatMode !== 'off'
      ? 'px-2.5 h-10 rounded-full bg-emerald-400 text-zinc-950 flex items-center justify-center text-xs font-extrabold transition cursor-pointer'
      : 'px-2.5 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-xs font-extrabold text-zinc-300 hover:text-white transition cursor-pointer';
  }
  showToast(`Repeat: ${appState.repeatMode.toUpperCase()}`);
}

function switchPlayerTab(tab) {
  appState.playerTab = tab;
  ['player', 'lyrics', 'artist', 'queue'].forEach(t => {
    const btn = document.getElementById(`fp-tab-${t}`);
    const panel = document.getElementById(`fp-panel-${t}`);
    if (btn) {
      btn.className = t === tab
        ? 'fp-tab py-1.5 rounded-xl bg-emerald-400 text-zinc-950 transition cursor-pointer'
        : 'fp-tab py-1.5 rounded-xl text-zinc-300 hover:text-white transition cursor-pointer';
    }
    if (panel) panel.classList.toggle('hidden', t !== tab);
  });
  if (tab === 'player') drawSpectrumFrame();
  renderPlayerExtras();
}

function toggleFollowArtist() {
  const { track } = getCurrentTrack();
  if (appState.followedArtists.has(track.artist)) {
    appState.followedArtists.delete(track.artist);
    showToast(`Unfollowed ${track.artist}`);
  } else {
    appState.followedArtists.add(track.artist);
    showToast(`Following ${track.artist}`);
  }
  renderPlayerExtras();
}

function renderPlayerExtras() {
  const { catalogue, track } = getCurrentTrack();

  const lyricsLines = [
    `♪ "${track.title}" — ${track.artist} (${catalogue.title})`,
    'From Juba to the Nile, feel the rhythm rise',
    'Heavy bassline rolling underneath the night skies',
    'Every beat a story, every chorus loud and clear',
    'Turn the volume up and keep the good sound here'
  ];
  const activeLineIdx = Math.min(
    lyricsLines.length - 1,
    Math.floor((appState.elapsed / Math.max(1, track.duration)) * lyricsLines.length)
  );
  const lyricsEl = document.getElementById('fp-lyrics-list');
  if (lyricsEl) {
    lyricsEl.innerHTML = lyricsLines.map((line, i) => {
      const targetSec = Math.floor((i / lyricsLines.length) * track.duration);
      const active = i === activeLineIdx;
      return `<button onclick="seekTo(${targetSec})" class="w-full text-left px-3 py-2 rounded-xl transition cursor-pointer ${active ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40' : 'text-zinc-400 hover:text-white hover:bg-white/5'}">${line}</button>`;
    }).join('');
  }

  const belowLyricsEl = document.getElementById('fp-below-lyrics-list');
  if (belowLyricsEl) {
    belowLyricsEl.innerHTML = lyricsLines.map((line, i) => {
      const targetSec = Math.floor((i / lyricsLines.length) * track.duration);
      const active = i === activeLineIdx;
      return `<button onclick="seekTo(${targetSec})" class="w-full text-left px-2.5 py-1.5 rounded-xl transition cursor-pointer ${active ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/35' : 'text-zinc-400 hover:text-white hover:bg-white/5'}">${line}</button>`;
    }).join('');
  }

  const artistNameEl = document.getElementById('fp-artist-name');
  const artistStatsEl = document.getElementById('fp-artist-stats');
  const followBtn = document.getElementById('fp-follow-btn');
  const belowNameEl = document.getElementById('fp-below-artist-name');
  const belowMetaEl = document.getElementById('fp-below-artist-meta');
  const belowBioEl = document.getElementById('fp-below-artist-bio');
  const belowFollowBtn = document.getElementById('fp-below-follow-btn');
  const playingBadgeEl = document.getElementById('fp-playing-badge');
  const following = appState.followedArtists.has(track.artist);

  if (artistNameEl) artistNameEl.textContent = track.artist;
  if (artistStatsEl) artistStatsEl.textContent = `${track.plays} monthly listeners · ${appState.userLocation}`;
  if (followBtn) {
    followBtn.textContent = following ? 'Following ✓' : 'Follow';
    followBtn.className = following
      ? 'px-4 py-2 rounded-full bg-white/15 border border-emerald-400/40 text-emerald-300 font-extrabold text-xs shrink-0 transition cursor-pointer'
      : 'px-4 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-extrabold text-xs shrink-0 transition cursor-pointer';
  }

  if (belowNameEl) belowNameEl.textContent = track.artist;
  if (belowMetaEl) {
    belowMetaEl.textContent = `${track.plays} monthly listeners · ${appState.userLocation} · ${track.tempo || 110} BPM · ${catalogue.title}`;
  }
  if (belowBioEl) {
    belowBioEl.textContent = `${track.artist} shapes the ${catalogue.title} wave with signature grooves, high-energy studio sessions, and deep roots across South Sudan and East Africa.`;
  }

  const allQueue = getAllSongsQueue();
  const artistTracks = allQueue.filter(item => item.track.artist.toLowerCase().includes(track.artist.toLowerCase()));
  const extraTracks = [
    ...artistTracks,
    ...allQueue.filter(item => !artistTracks.includes(item) && item.catId === catalogue.id),
    ...allQueue.filter(item => !artistTracks.includes(item) && item.catId !== catalogue.id)
  ].slice(0, 5);

  const albumsData = [
    {
      title: `${track.artist} — Live From Juba (LP)`, year: '2026',
      tracksCount: `${Math.max(6, catalogue.tracks.length + 3)} tracks`, cover: track.art,
      playItem: extraTracks[0] || { catId: appState.activeCatalogueId, trackIdx: appState.activeTrackIndex }
    },
    {
      title: 'Nile Sessions & Collabs (EP)', year: '2025', tracksCount: '5 tracks · Collabs',
      cover: catalogue.cover,
      playItem: extraTracks[1] || { catId: appState.activeCatalogueId, trackIdx: 0 }
    }
  ];

  const albumsHtml = albumsData.map(alb => `
    <button onclick="playSpecificTrack('${alb.playItem.catId}', ${alb.playItem.trackIdx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-2xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-left transition cursor-pointer">
      <div class="flex items-center gap-2.5 min-w-0">
        <img src="${alb.cover}" alt="${alb.title}" class="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10" />
        <div class="min-w-0"><p class="text-xs font-extrabold text-white truncate">${alb.title}</p><p class="text-[10px] text-emerald-300 truncate">Album · ${alb.year} · ${alb.tracksCount}</p></div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-emerald-400 text-zinc-950 text-[10px] font-black shrink-0">▶ Play</span>
    </button>
  `).join('');

  const songsHtml = extraTracks.map(item => `
    <button onclick="playSpecificTrack('${item.catId}', ${item.trackIdx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-left transition cursor-pointer">
      <div class="flex items-center gap-2.5 min-w-0">
        <img src="${item.track.art}" alt="${item.track.title}" class="w-9 h-9 rounded-lg object-cover shrink-0" />
        <div class="min-w-0"><p class="text-xs font-bold text-white truncate">${item.track.title}</p><p class="text-[10px] text-zinc-400 truncate">${item.track.artist} · ${item.catalogue.title}</p></div>
      </div>
      <span class="text-[10px] font-bold text-emerald-300 tabular-nums shrink-0">${formatTime(item.track.duration)}</span>
    </button>
  `).join('');

  const fpAlbumsEl = document.getElementById('fp-artist-albums');
  if (fpAlbumsEl) fpAlbumsEl.innerHTML = `<span class="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block">ALBUMS</span>` + albumsHtml;
  const fpMoreSongsEl = document.getElementById('fp-artist-more-songs');
  if (fpMoreSongsEl) fpMoreSongsEl.innerHTML = `<span class="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block">MORE SONGS &amp; COLLABS</span>` + songsHtml;
  const belowDiscogEl = document.getElementById('fp-below-artist-discography');
  if (belowDiscogEl) belowDiscogEl.innerHTML = albumsHtml + songsHtml;
  const albumCountBadge = document.getElementById('fp-below-album-count');
  if (albumCountBadge) albumCountBadge.textContent = `2 Albums · ${extraTracks.length} Songs`;

  if (belowFollowBtn) {
    belowFollowBtn.textContent = following ? 'Following ✓' : 'Follow';
    belowFollowBtn.className = following
      ? 'px-3.5 py-1.5 rounded-full bg-white/15 border border-emerald-400/40 text-emerald-300 font-extrabold text-[11px] shrink-0 transition cursor-pointer'
      : 'px-3.5 py-1.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-extrabold text-[11px] shrink-0 transition cursor-pointer';
  }
  if (playingBadgeEl) playingBadgeEl.textContent = appState.isPlaying ? '● Playing now' : 'Paused · Tap to play';

  const belowSuggestionsEl = document.getElementById('fp-below-suggestions');
  if (belowSuggestionsEl) {
    const allItems = getAllSongsQueue().filter(
      item => !(item.catId === appState.activeCatalogueId && item.trackIdx === appState.activeTrackIndex)
    );
    const sameArtistOrCat = allItems.filter(
      item => item.track.artist === track.artist || item.catId === appState.activeCatalogueId
    );
    const otherItems = allItems.filter(item => !sameArtistOrCat.includes(item));
    const suggestions = [...sameArtistOrCat, ...otherItems].slice(0, 4);

    belowSuggestionsEl.innerHTML = suggestions.map(item => `
      <button onclick="playSpecificTrack('${item.catId}', ${item.trackIdx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-2xl bg-white/[0.03] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-left transition cursor-pointer">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${item.track.art}" alt="${item.track.title}" class="w-10 h-10 rounded-xl object-cover shrink-0" />
          <div class="min-w-0"><p class="text-xs font-extrabold text-white truncate">${item.track.title}</p><p class="text-[11px] text-zinc-400 truncate">${item.track.artist} · ${item.catalogue.title}</p></div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 text-[10px] font-extrabold shrink-0">▶ Play</span>
      </button>
    `).join('');
  }

  const queueEl = document.getElementById('fp-queue-list');
  if (queueEl) {
    queueEl.innerHTML = catalogue.tracks.map((qt, idx) => {
      const current = idx === appState.activeTrackIndex;
      return `
        <button onclick="playSpecificTrack('${catalogue.id}', ${idx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-xl border text-left transition cursor-pointer ${current ? 'bg-emerald-500/20 border-emerald-400/45 text-emerald-300' : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-white'}">
          <div class="flex items-center gap-2.5 min-w-0"><img src="${qt.art}" alt="${qt.title}" class="w-9 h-9 rounded-lg object-cover shrink-0" /><div class="min-w-0"><p class="text-xs font-extrabold truncate">${qt.title}</p><p class="text-[11px] text-zinc-400 truncate">${qt.artist}</p></div></div>
          <span class="text-[11px] font-bold tabular-nums shrink-0">${formatTime(qt.duration)}</span>
        </button>
      `;
    }).join('');
  }
}
