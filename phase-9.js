      <div class="relative z-10 space-y-2 mt-4">
        <p class="text-xs text-zinc-200 line-clamp-2">${g.subtitle}</p>
        <div class="pt-2 border-t border-white/15 flex items-center justify-between gap-2">
          <div>
            <span class="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">${g.tag}</span>
            <span class="block text-[10px] text-zinc-300 truncate">${g.tracks.map(t => t.artist).join(', ')}</span>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[10px] font-extrabold text-emerald-300 shrink-0">${g.tracks.length} tracks</span>
        </div>
      </div>
    </div>
  `;
}).join('');
}

function renderAllSections() {
  const heroQueueEl = document.getElementById('hero-quick-tracks');
  heroQueueEl.innerHTML = CATALOGUES['juba-afrobeat'].tracks.map((t, idx) => `
    <button onclick="playSpecificTrack('juba-afrobeat', ${idx})" class="w-full flex items-center justify-between gap-2.5 p-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 text-left transition cursor-pointer">
      <div class="flex items-center gap-2.5 min-w-0"><span class="w-6 h-6 rounded-lg bg-emerald-400/20 text-emerald-300 font-black text-[11px] flex items-center justify-center shrink-0">▶</span><div class="min-w-0"><p class="text-xs font-extrabold text-white truncate">${t.title}</p><p class="text-[10px] text-zinc-400 truncate">${t.artist}</p></div></div>
      <span class="text-[10px] font-bold text-emerald-300 shrink-0">${formatTime(t.duration)}</span>
    </button>
  `).join('');

  renderGenresGrid();

  const forFansTracks = document.getElementById('for-fans-inline-tracks');
  forFansTracks.innerHTML = CATALOGUES['for-fans-lithe'].tracks.map((t, idx) => `
    <button onclick="playSpecificTrack('for-fans-lithe', ${idx})" class="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-black/35 hover:bg-black/55 border border-white/10 text-left transition cursor-pointer">
      <div class="flex items-center gap-2.5 min-w-0"><img src="${t.art}" alt="${t.title}" class="w-10 h-10 rounded-xl object-cover shrink-0" /><div class="min-w-0"><p class="text-xs font-extrabold text-white truncate">${t.title}</p><p class="text-[11px] text-purple-200 truncate">${t.artist}</p></div></div>
      <span class="w-7 h-7 rounded-full bg-emerald-400 text-zinc-950 font-black text-[11px] flex items-center justify-center shrink-0">▶</span>
    </button>
  `).join('');

  const radioKeys = ['radio-kenny', 'radio-theben', 'radio-pheelz'];
  const radioRow = document.getElementById('radio-stations-row');
  radioRow.innerHTML = radioKeys.map(key => {
    const r = CATALOGUES[key];
    return `
      <div onclick="openCatalogueDrawer('${r.id}')" style="background-color: ${r.bgHex};" class="w-[230px] sm:w-[255px] shrink-0 rounded-3xl p-4 text-zinc-950 flex flex-col justify-between gap-4 shadow-xl cursor-pointer hover:scale-[1.01] transition">
        <div class="flex items-center justify-between"><span class="w-6 h-6 rounded-full bg-zinc-950 text-emerald-400 flex items-center justify-center text-xs font-black">✦</span><span class="text-[10px] font-black uppercase tracking-widest text-zinc-950">RADIO · ${r.tracks.length} TRACKS</span></div>
        <div class="relative flex items-center justify-center my-1"><img src="${r.leftImg}" alt="" class="w-16 h-16 rounded-full object-cover border-2 border-zinc-950/20 -mr-4 grayscale" /><img src="${r.cover}" alt="${r.title}" class="w-24 h-24 rounded-full object-cover border-4 border-zinc-950/15 z-10 shadow-xl" /><img src="${r.rightImg}" alt="" class="w-16 h-16 rounded-full object-cover border-2 border-zinc-950/20 -ml-4 grayscale" /></div>
        <div class="space-y-1"><div class="flex items-center justify-between gap-2"><h3 class="text-xl font-black tracking-tight text-zinc-950 truncate">${r.title.replace(' Radio', '')}</h3><button onclick="event.stopPropagation(); playSpecificTrack('${r.id}', 0)" class="w-9 h-9 rounded-full bg-zinc-950 text-white font-black text-xs flex items-center justify-center shadow-md shrink-0 cursor-pointer">▶</button></div><p class="text-[11px] font-semibold text-zinc-900/85 line-clamp-2">${r.subtitle}</p></div>
      </div>
    `;
  }).join('');

  const artistProfilesData = [
    { catId: 'juba-afrobeat', idx: 0, badge: 'Verified Artist', title: 'Chief Butee', subtitle: '148.5K monthly · Juba Afrobeat', art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=500&q=85' },
    { catId: 'radio-kenny', idx: 0, badge: 'Verified Artist', title: 'Kenny Sol', subtitle: '210.4K monthly · Afropop & R&B', art: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=85' },
    { catId: 'radio-theben', idx: 0, badge: 'Verified Artist', title: 'The Ben', subtitle: '245.1K monthly · East Africa Soul', art: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=500&q=85' },
    { catId: 'for-fans-lithe', idx: 1, badge: 'Verified Artist', title: 'Alijoma', subtitle: '91.4K monthly · Juba & Nile Flow', art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=500&q=85' }
  ];
  document.getElementById('new-releases-row').innerHTML = artistProfilesData.map(item => `
    <div onclick="openCatalogueDrawer('${item.catId}')" class="group rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-white/10 p-3 space-y-2.5 cursor-pointer transition">
      <div class="relative aspect-square rounded-xl overflow-hidden bg-zinc-800"><img src="${item.art}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /><button onclick="event.stopPropagation(); playSpecificTrack('${item.catId}', ${item.idx})" class="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full bg-emerald-400 text-zinc-950 font-black text-xs flex items-center justify-center shadow-xl opacity-95 group-hover:scale-110 transition cursor-pointer" title="Play ${item.title}">▶</button></div>
      <div><span class="text-[10px] font-bold uppercase tracking-wider text-emerald-400">${item.badge}</span><h3 class="text-sm font-extrabold text-white truncate">${item.title}</h3><p class="text-xs text-zinc-400 truncate">${item.subtitle}</p></div>
    </div>
  `).join('');

  const hitsCards = [
    { catId: 'juba-afrobeat', title: 'Hot Hits Juba', desc: 'Chief Butee, John Frog, Silver X, Dynamq', grad: 'from-emerald-600 to-teal-950' },
    { catId: 'radio-pheelz', title: 'African Heat', desc: 'Pheelz, Oxlade, Asake, Rema, BNXN', grad: 'from-orange-500 to-red-950' },
    { catId: 'reggae-dancehall', title: 'Amapiano & Dancehall Mix', desc: 'Midnight Juba club energy & island bass', grad: 'from-sky-600 to-slate-950' },
    { catId: 'south-sudan-hiphop', title: 'Friday Late Night Daylist', desc: 'Your day in a playlist · 3 sample tracks', grad: 'from-zinc-700 to-zinc-950' }
  ];
  document.getElementById('biggest-hits-grid').innerHTML = hitsCards.map(h => `
    <div onclick="openCatalogueDrawer('${h.catId}')" class="rounded-2xl bg-gradient-to-br ${h.grad} border border-white/15 p-4 min-h-[165px] flex flex-col justify-between cursor-pointer hover:border-emerald-400/50 transition shadow-lg">
      <div class="flex items-center justify-between"><span class="px-2 py-0.5 rounded bg-black/40 text-[10px] font-black text-white uppercase">3 TRACKS</span><span class="w-8 h-8 rounded-full bg-white text-zinc-950 font-black text-xs flex items-center justify-center">▶</span></div>
      <div><h3 class="text-base font-black text-white leading-tight">${h.title}</h3><p class="text-[11px] text-zinc-200/85 line-clamp-2 mt-1">${h.desc}</p></div>
    </div>
  `).join('');
}

let currentDrawerCatId = null;

function openCatalogueDrawer(catId) {
  const cat = CATALOGUES[catId];
  if (!cat) return;
  currentDrawerCatId = catId;

  document.getElementById('drawer-cover').src = cat.cover;
  document.getElementById('drawer-tag').textContent = cat.tag;
  document.getElementById('drawer-title').textContent = cat.title;
  document.getElementById('drawer-subtitle').textContent = cat.subtitle;

  renderDrawerTracks();

  const modal = document.getElementById('catalogue-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  pushViewHistory('catalogue');
}

function renderDrawerIfOpen() {
  const modal = document.getElementById('catalogue-modal');
  if (!modal.classList.contains('hidden') && currentDrawerCatId) renderDrawerTracks();
}

function renderDrawerTracks() {
  const cat = CATALOGUES[currentDrawerCatId];
  if (!cat) return;
  const listEl = document.getElementById('drawer-tracks-list');
  listEl.innerHTML = cat.tracks.map((t, idx) => {
    const key = `${cat.id}-${idx}`;
    const isCurrent = appState.activeCatalogueId === cat.id && appState.activeTrackIndex === idx;
    const isLiked = appState.likedIds.has(key);

    return `
      <div onclick="playSpecificTrack('${cat.id}', ${idx})" class="flex items-center justify-between gap-3 p-3 rounded-2xl border ${isCurrent ? 'bg-emerald-500/15 border-emerald-400/50' : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10'} cursor-pointer transition">
        <div class="flex items-center gap-3 min-w-0"><div class="relative w-12 h-12 rounded-xl overflow-hidden shrink-0"><img src="${t.art}" alt="${t.title}" class="w-full h-full object-cover" /><div class="absolute inset-0 bg-black/45 flex items-center justify-center text-white font-black text-xs">${isCurrent && appState.isPlaying ? '⏸' : '▶'}</div></div><div class="min-w-0"><p class="text-sm font-extrabold ${isCurrent ? 'text-emerald-300' : 'text-white'} truncate">${idx + 1}. ${t.title}</p><p class="text-xs text-zinc-400 truncate">${t.artist} · ${t.plays} plays</p></div></div>
