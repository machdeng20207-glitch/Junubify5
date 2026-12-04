      <div class="flex items-center gap-2 shrink-0">
        <span class="text-[11px] font-bold text-zinc-400 tabular-nums hidden sm:inline">${formatTime(t.duration)}</span>
        <button onclick="toggleTrackLikeByKey('${key}', event)" class="w-8 h-8 rounded-full ${isLiked ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'} flex items-center justify-center text-xs cursor-pointer" title="Like">
          ♥
        </button>
      </div>
    </div>
  `;
}).join('');
}

let pushedOverlayHistory = false;

function pushViewHistory(viewName) {
  try {
    if (!pushedOverlayHistory) {
      window.history.pushState({ junubOverlay: viewName }, '');
      pushedOverlayHistory = true;
    }
  } catch (e) {}
}

function syncHistoryAfterClose() {
  const anyOpen = ['catalogue-modal', 'full-player-modal', 'your-library-modal', 'profile-drawer-modal', 'auth-modal', 'code-modal']
    .some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });
  if (!anyOpen && pushedOverlayHistory) {
    pushedOverlayHistory = false;
    try {
      window.history.back();
    } catch (e) {}
  }
}

function closeCatalogueDrawer() {
  const modal = document.getElementById('catalogue-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  syncHistoryAfterClose();
}

function playAllInDrawer() {
  if (currentDrawerCatId) {
    appState.playAllGlobalMode = false;
    playSpecificTrack(currentDrawerCatId, 0);
  }
}

function hideAllOverlayDoms() {
  ['catalogue-modal', 'full-player-modal', 'your-library-modal', 'profile-drawer-modal', 'auth-modal', 'code-modal'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.transform = '';
    el.style.opacity = '';
    el.classList.add('hidden');
    el.classList.remove('flex');
  });
}

window.addEventListener('popstate', () => {
  pushedOverlayHistory = false;
  hideAllOverlayDoms();
});

function enableSidewaysSwipeClose(overlayEl, closeHandler) {
  if (!overlayEl) return;
  let startX = 0;
  let startY = 0;
  let swiping = false;
  const swipeThreshold = 65;

  function onStart(x, y) {
    startX = x;
    startY = y;
    swiping = true;
  }

  function onMove(x, y) {
    if (!swiping) return;
    const dx = x - startX;
    const dy = Math.abs(y - startY);
    if (Math.abs(dx) > dy && Math.abs(dx) > 12) {
      const offset = Math.max(-150, Math.min(150, dx));
      overlayEl.style.transform = `translateX(${offset}px)`;
      overlayEl.style.opacity = `${Math.max(0.5, 1 - Math.abs(offset) / 300)}`;
    }
  }

  function onEnd(x, y) {
    if (!swiping) return;
    swiping = false;
    const dx = Math.abs(x - startX);
    const dy = Math.abs(y - startY);
    overlayEl.style.transform = '';
    overlayEl.style.opacity = '';
    if (dx >= swipeThreshold && dx > dy * 1.15) closeHandler();
  }

  overlayEl.addEventListener('touchstart', e => {
    if (!e.touches || !e.touches[0]) return;
    onStart(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  overlayEl.addEventListener('touchmove', e => {
    if (!e.touches || !e.touches[0]) return;
    onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  overlayEl.addEventListener('touchend', e => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    onEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  }, { passive: true });

  overlayEl.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') return;
    onStart(e.clientX, e.clientY);
  });
  overlayEl.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !swiping) return;
    onMove(e.clientX, e.clientY);
  });
  overlayEl.addEventListener('pointerup', e => {
    if (e.pointerType === 'touch') return;
    onEnd(e.clientX, e.clientY);
  });
}

function openLikedSongsModal() {
  openCatalogueDrawer('juba-afrobeat');
  document.getElementById('drawer-tag').textContent = 'SAVED LIBRARY';
  document.getElementById('drawer-title').textContent = `Liked Songs (${appState.likedIds.size} Tracks)`;
}

function openMyMusicModal() {
  openYourLibraryModal();
}

const libraryState = {
  category: null,
  sortAsc: false,
  gridMode: false
};

function openYourLibraryModal() {
  const modal = document.getElementById('your-library-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderYourLibraryList();
  pushViewHistory('library');
}

function closeYourLibraryModal() {
  const modal = document.getElementById('your-library-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  syncHistoryAfterClose();
}

function setLibraryCategory(cat) {
  libraryState.category = libraryState.category === cat ? null : cat;
  document.querySelectorAll('.lib-chip').forEach(btn => {
    if (btn.dataset.libChip === libraryState.category) {
      btn.className = 'lib-chip px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-emerald-400 text-zinc-950 shrink-0 transition cursor-pointer';
    } else {
      btn.className = 'lib-chip px-3.5 py-1.5 rounded-full text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 shrink-0 transition cursor-pointer';
    }
  });
  renderYourLibraryList();
}

function toggleLibrarySort() {
  libraryState.sortAsc = !libraryState.sortAsc;
  document.getElementById('library-sort-label').textContent = libraryState.sortAsc ? 'Alphabetical' : 'Recents';
  renderYourLibraryList();
}

function toggleLibraryGridMode() {
  libraryState.gridMode = !libraryState.gridMode;
  renderYourLibraryList();
}

function toggleLibrarySearchBar() {
  const wrap = document.getElementById('library-search-wrap');
  wrap.classList.toggle('hidden');
  if (!wrap.classList.contains('hidden')) {
    document.getElementById('library-filter-input').focus();
  }
}

function renderYourLibraryList() {
  const container = document.getElementById('your-library-items');
  const filterInput = document.getElementById('library-filter-input');
  const query = (filterInput ? filterInput.value : '').trim().toLowerCase();
  const ownerName = document.getElementById('drawer-profile-name')?.textContent || 'Prototype Protocol';

  const entries = [
    {
      id: 'liked-songs', kind: 'Playlists', pinned: true, title: 'Liked Songs',
      subtitle: `Playlist • ${appState.likedIds.size} saved tracks`, badgeType: 'liked',
      action: () => { closeYourLibraryModal(); openLikedSongsModal(); }
    },
    {
      id: 'your-episodes', kind: 'Podcasts', pinned: true, title: 'Your Episodes',
      subtitle: 'Playlist • Saved & featured episodes', badgeType: 'episodes',
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('gospel-choir'); }
    },
    {
      id: 'artist-chief-butee', kind: 'Artists', pinned: false, title: 'Chief Butee', subtitle: 'Artist',
      img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80', round: true,
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('juba-afrobeat'); }
    },
    {
      id: 'artist-kenny-sol', kind: 'Artists', pinned: false, title: 'Kenny Sol', subtitle: 'Artist',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', round: true,
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('radio-kenny'); }
    },
    {
      id: 'daily-mix-1', kind: 'Playlists', pinned: false, title: 'Daily Mix 1',
      subtitle: `Playlist • Made for ${ownerName}`,
      img: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=200&q=80', round: false,
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('for-fans-lithe'); }
    },
    {
      id: 'artist-the-ben', kind: 'Artists', pinned: false, title: 'The Ben', subtitle: 'Artist',
      img: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=200&q=80', round: true,
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('radio-theben'); }
    },
    {
      id: 'made-in-juba', kind: 'Albums', pinned: false, title: 'Made In Juba & East Africa',
      subtitle: 'Playlist • Junubify',
      img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=200&q=80', round: false,
      action: () => { closeYourLibraryModal(); openCatalogueDrawer('traditional-cultural'); }
    }
  ];

  let filtered = entries.filter(item => {
    const matchesCat = !libraryState.category || item.kind === libraryState.category;
    const matchesQuery = !query || item.title.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (libraryState.sortAsc) filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));

  container.className = libraryState.gridMode
    ? 'px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5 flex-1'
    : 'px-4 sm:px-6 space-y-2.5 flex-1';

  container.innerHTML = filtered.map(item => {
    let thumbHtml = '';
    if (item.badgeType === 'liked') {
      thumbHtml = `<div class="w-14 h-14 rounded-lg bg-gradient-to-br from-indigo-400 via-purple-400 to-emerald-200 flex items-center justify-center text-white text-xl shadow shrink-0">♥</div>`;
    } else if (item.badgeType === 'episodes') {
      thumbHtml = `<div class="w-14 h-14 rounded-lg bg-emerald-900 flex items-center justify-center text-emerald-400 text-xl shadow shrink-0">🔖</div>`;
    } else {
      thumbHtml = `<img src="${item.img}" alt="${item.title}" class="w-14 h-14 ${item.round ? 'rounded-full' : 'rounded-lg'} object-cover shrink-0 border border-white/10" />`;
    }

    const pinIcon = item.pinned ? `<span class="text-emerald-400 text-xs">📌</span>` : '';
    const titleColor = item.id === 'liked-songs' ? 'text-emerald-400' : 'text-white';

    return `
      <button onclick="(${item.action.toString()})()" class="w-full flex ${libraryState.gridMode ? 'flex-col items-center text-center p-3 bg-white/[0.04]' : 'items-center gap-3.5 p-2 bg-transparent hover:bg-white/[0.05]'} rounded-2xl transition cursor-pointer text-left">
        ${thumbHtml}
        <div class="min-w-0 flex-1">
          <p class="text-sm font-bold ${titleColor} truncate">${item.title}</p>
          <p class="text-xs text-zinc-400 flex items-center ${libraryState.gridMode ? 'justify-center' : ''} gap-1.5 truncate mt-0.5">${pinIcon}<span class="truncate">${item.subtitle}</span></p>
        </div>
      </button>
    `;
  }).join('');
}
