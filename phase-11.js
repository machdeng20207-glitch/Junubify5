function openFullPlayer() {
  const m = document.getElementById('full-player-modal');
  m.style.transform = '';
  m.style.opacity = '';
  m.classList.remove('hidden');
  m.classList.add('flex');
  updatePlayerUI();
  pushViewHistory('player');
}

function closeFullPlayer() {
  const m = document.getElementById('full-player-modal');
  m.style.transform = '';
  m.style.opacity = '';
  m.classList.add('hidden');
  m.classList.remove('flex');
  syncHistoryAfterClose();
}

function openProfileDrawer() {
  const d = document.getElementById('profile-drawer-modal');
  d.style.transform = '';
  d.style.opacity = '';
  d.classList.remove('hidden');
  d.classList.add('flex');
  pushViewHistory('profile');
}

function closeProfileDrawer() {
  const d = document.getElementById('profile-drawer-modal');
  d.style.transform = '';
  d.style.opacity = '';
  d.classList.add('hidden');
  d.classList.remove('flex');
  syncHistoryAfterClose();
}

function switchAccount(name, avatarUrl) {
  document.getElementById('drawer-profile-name').textContent = name;
  if (avatarUrl) {
    document.getElementById('header-avatar-img').src = avatarUrl;
    document.getElementById('drawer-profile-avatar').src = avatarUrl;
  }
  showToast(`Switched account to ${name}`);
}

function toggleFriendActivity() {
  appState.activityOn = !appState.activityOn;
  document.getElementById('drawer-activity-status').textContent = appState.activityOn ? 'On' : 'Off';
  showToast(`Friend Activity: ${appState.activityOn ? 'On' : 'Off'}`);
}

function openSettingsModal() {
  const qualityLabels = ['Automatic', 'High (320kbps)', 'Data Saver'];
  appState.audioQualityIdx = (appState.audioQualityIdx + 1) % qualityLabels.length;
  showToast(`Streaming Quality: ${qualityLabels[appState.audioQualityIdx]}`);
}

function openAuthModal(mode = 'signup', role = null) {
  closeProfileDrawer();
  setAuthMode(mode);
  if (role) setAuthRole(role);
  const modal = document.getElementById('auth-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  pushViewHistory('auth');
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  syncHistoryAfterClose();
}

function setAuthMode(mode) {
  appState.authMode = mode;
  const isSignUp = mode === 'signup';
  const signUpTab = document.getElementById('auth-tab-signup');
  const signInTab = document.getElementById('auth-tab-signin');
  const nameGroup = document.getElementById('auth-name-group');
  const nameInput = document.getElementById('auth-name-input');
  const regionGroup = document.getElementById('auth-region-group');
  const titleEl = document.getElementById('auth-modal-title');
  const submitBtn = document.getElementById('auth-submit-btn');

  if (isSignUp) {
    signUpTab.className = 'py-2 rounded-xl text-xs font-extrabold bg-emerald-400 text-zinc-950 transition cursor-pointer';
    signInTab.className = 'py-2 rounded-xl text-xs font-bold text-zinc-300 hover:text-white transition cursor-pointer';
    nameGroup.classList.remove('hidden');
    nameInput.required = true;
    regionGroup.classList.remove('hidden');
    titleEl.textContent = appState.userRole === 'artist' ? 'Artist Sign Up & Upload' : 'Create Listener Account';
    submitBtn.textContent = appState.userRole === 'artist' ? 'Create Artist Profile & Publish' : 'Create Account';
  } else {
    signInTab.className = 'py-2 rounded-xl text-xs font-extrabold bg-emerald-400 text-zinc-950 transition cursor-pointer';
    signUpTab.className = 'py-2 rounded-xl text-xs font-bold text-zinc-300 hover:text-white transition cursor-pointer';
    nameGroup.classList.add('hidden');
    nameInput.required = false;
    regionGroup.classList.add('hidden');
    titleEl.textContent = appState.userRole === 'artist' ? 'Artist Sign In & Upload' : 'Sign In to Junubify';
    submitBtn.textContent = appState.userRole === 'artist' ? 'Sign In & Upload Song' : 'Sign In';
  }
}

function setAuthRole(role) {
  appState.userRole = role;
  const localBtn = document.getElementById('role-btn-local');
  const artistBtn = document.getElementById('role-btn-artist');
  const uploadFields = document.getElementById('artist-upload-fields');

  if (role === 'artist') {
    artistBtn.className = 'p-3 rounded-2xl border border-emerald-400 bg-emerald-500/15 text-left transition cursor-pointer';
    localBtn.className = 'p-3 rounded-2xl border border-white/10 bg-zinc-900 hover:border-emerald-400/40 text-left transition cursor-pointer';
    uploadFields.classList.remove('hidden');
  } else {
    localBtn.className = 'p-3 rounded-2xl border border-emerald-400 bg-emerald-500/15 text-left transition cursor-pointer';
    artistBtn.className = 'p-3 rounded-2xl border border-white/10 bg-zinc-900 hover:border-emerald-400/40 text-left transition cursor-pointer';
    uploadFields.classList.add('hidden');
  }
  setAuthMode(appState.authMode);
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const emailVal = document.getElementById('auth-email-input').value.trim();
  const nameInputVal = document.getElementById('auth-name-input').value.trim();
  const regionVal = document.getElementById('auth-region-input').value.trim() || 'Juba, South Sudan';
  const displayName = nameInputVal || (emailVal.includes('@') ? emailVal.split('@')[0] : emailVal);

  appState.userLocation = regionVal;
  document.getElementById('drawer-profile-name').textContent = displayName;
  document.getElementById('profile-account-meta').textContent = regionVal;

  const roleBadge = document.getElementById('profile-role-badge');
  if (appState.userRole === 'artist') {
    roleBadge.textContent = 'Verified Artist';
    const songTitle = document.getElementById('upload-song-title').value.trim();
    const targetGenreId = document.getElementById('upload-song-genre').value;
    const fileInput = document.getElementById('upload-audio-file');
    const fallbackTitle = fileInput && fileInput.files && fileInput.files[0]
      ? fileInput.files[0].name.replace(/\.[^/.]+$/, '')
      : '';
    const finalTitle = songTitle || fallbackTitle;

    if (finalTitle && CATALOGUES[targetGenreId]) {
      const cat = CATALOGUES[targetGenreId];
      cat.tracks.push({
        title: finalTitle,
        artist: displayName,
        duration: 195,
        plays: '1.2K',
        tempo: 114,
        baseFreq: 155.56,
        art: cat.cover
      });
      renderAllSections();
      renderDrawerIfOpen();
      showToast(`Uploaded "${finalTitle}" by ${displayName} to ${cat.title}!`);
    } else {
      showToast(`Signed in as Artist ${displayName}`);
    }
  } else {
    roleBadge.textContent = 'Local Listener';
    showToast(appState.authMode === 'signup' ? `Welcome to Junubify, ${displayName}!` : `Signed in as ${displayName}`);
  }

  closeAuthModal();
}

function shareCurrentTrack() {
  const { track } = getCurrentTrack();
  const shareText = `Listen to "${track.title}" by ${track.artist} on Junubify!`;
  const ta = document.createElement('textarea');
  ta.value = shareText;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`Copied share link for "${track.title}"`);
  } catch (e) {
    showToast(`Ready to share: ${track.title}`);
  }
  document.body.removeChild(ta);
}

function setFilterChip(chip) {
  document.querySelectorAll('.filter-chip').forEach(btn => {
    if (btn.dataset.chip === chip) {
      btn.classList.add('bg-emerald-400', 'text-zinc-950');
      btn.classList.remove('bg-zinc-900', 'text-zinc-200', 'text-white');
    } else {
      btn.classList.remove('bg-emerald-400', 'text-zinc-950');
      btn.classList.add('bg-zinc-900', 'text-zinc-200');
    }
  });

  document.querySelectorAll('[data-section]').forEach(sec => {
    if (chip === 'all' || sec.dataset.section === chip) sec.classList.remove('hidden');
    else sec.classList.add('hidden');
  });
}

function setFrameMode(mode) {
  const shell = document.getElementById('app-shell');
  const btnWeb = document.getElementById('btn-frame-web');
  const btnMob = document.getElementById('btn-frame-mobile');

  if (mode === 'mobile') {
    shell.classList.remove('max-w-7xl');
    shell.classList.add('max-w-[390px]', 'border-x', 'border-zinc-800', 'bg-[#050b08]');
    btnMob.classList.add('bg-emerald-400', 'text-zinc-950');
    btnMob.classList.remove('text-zinc-400');
    btnWeb.classList.remove('bg-emerald-400', 'text-zinc-950');
    btnWeb.classList.add('text-zinc-400');
  } else {
    shell.classList.add('max-w-7xl');
    shell.classList.remove('max-w-[390px]', 'border-x', 'border-zinc-800', 'bg-[#050b08]');
    btnWeb.classList.add('bg-emerald-400', 'text-zinc-950');
    btnWeb.classList.remove('text-zinc-400');
    btnMob.classList.remove('bg-emerald-400', 'text-zinc-950');
    btnMob.classList.add('text-zinc-400');
  }
}

function switchThemeLook(lookId) {
  appState.currentLook = lookId;
  document.querySelectorAll('.look-btn').forEach(btn => {
    if (Number(btn.dataset.look) === lookId) {
      btn.classList.add('bg-emerald-400', 'text-zinc-950');
      btn.classList.remove('bg-zinc-900', 'text-zinc-300', 'border', 'border-zinc-800');
    } else {
      btn.classList.remove('bg-emerald-400', 'text-zinc-950');
      btn.classList.add('bg-zinc-900', 'text-zinc-300', 'border', 'border-zinc-800');
    }
  });

  const body = document.body;
  const hero = document.getElementById('hero-banner');
  const lookConfigs = {
    1: { bodyBg: '#040907', heroClass: 'from-[#0c1f16] via-[#07130d] to-[#040907] border-emerald-500/35', label: '1. Juba Emerald (Signature)' },
    2: { bodyBg: '#121212', heroClass: 'from-[#1f1f1f] via-[#181818] to-[#121212] border-zinc-700', label: '2. Spotify Dark Stream' },
    3: { bodyBg: '#0c0a05', heroClass: 'from-[#29200b] via-[#171206] to-[#0c0a05] border-amber-400/40', label: '3. Afro-Royal Gold' },
    4: { bodyBg: '#050d14', heroClass: 'from-[#0d273a] via-[#081826] to-[#050d14] border-cyan-400/35', label: '4. Frosted Glass Aurora' },
    5: { bodyBg: '#140806', heroClass: 'from-[#33140e] via-[#1f0c08] to-[#140806] border-orange-400/35', label: '5. Nile Sunset Warm' },
    6: { bodyBg: '#080512', heroClass: 'from-[#241147] via-[#130926] to-[#080512] border-fuchsia-400/40', label: '6. Midnight Club Neon' }
  };

  const cfg = lookConfigs[lookId];
  body.style.backgroundColor = cfg.bodyBg;
  hero.className = `relative overflow-hidden rounded-3xl border bg-gradient-to-br ${cfg.heroClass} p-5 sm:p-7 shadow-2xl`;
  showToast(`Switched App Look: ${cfg.label}`);
}

function openCodeModal() {
  document.getElementById('modal-code-box').textContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  const modal = document.getElementById('code-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  pushViewHistory('code');
}

function closeCodeModal() {
  const modal = document.getElementById('code-modal');
  modal.style.transform = '';
  modal.style.opacity = '';
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  syncHistoryAfterClose();
}

function downloadHtmlFile() {
  try {
    const cleanDoc = document.documentElement.cloneNode(true);
    const toastEl = cleanDoc.querySelector('#toast-banner');
    if (toastEl) {
      toastEl.classList.add('hidden');
      toastEl.classList.remove('flex');
    }
    const htmlContent = '<!DOCTYPE html>\n' + cleanDoc.outerHTML;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'junubify-spotlight-showcase.html';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Downloading complete junubify-spotlight-showcase.html');
  } catch (e) {
    openCodeModal();
    showToast('Opened full code — use Copy Code to save manually');
  }
}

function copyFullSource() {
  const ta = document.createElement('textarea');
  ta.value = document.getElementById('modal-code-box').textContent;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    const msg = document.getElementById('copy-status-msg');
    msg.classList.remove('opacity-0');
    setTimeout(() => msg.classList.add('opacity-0'), 2500);
  } catch (e) {}
  document.body.removeChild(ta);
}

let toastTimer = null;
function showToast(text) {
  const el = document.getElementById('toast-banner');
  document.getElementById('toast-text').textContent = text;
  el.classList.remove('hidden');
  el.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }, 2200);
}

const monetizationState = {
  planPrice: 2.99,
  rpmPer1k: 1.80,
  artistTipShare: 0.90,
  artistPassShare: 0.75
};

function setMonetizationPlan(planKey) {
  const plans = {
    'juba-pass': { price: 2.99, rpm: 1.80 },
    'hi-fi': { price: 5.99, rpm: 2.60 },
    'fan-club': { price: 12.99, rpm: 3.40 }
  };
  const chosen = plans[planKey] || plans['juba-pass'];
  monetizationState.planPrice = chosen.price;
  monetizationState.rpmPer1k = chosen.rpm;

  document.querySelectorAll('.mon-plan-btn').forEach(btn => {
    const active = btn.dataset.monPlan === planKey;
    btn.className = active
      ? 'mon-plan-btn py-2 px-3 rounded-2xl text-xs font-extrabold bg-emerald-400 text-zinc-950 transition cursor-pointer'
      : 'mon-plan-btn py-2 px-3 rounded-2xl text-xs font-bold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 transition cursor-pointer';
  });
  recalcMonetization();
}

function recalcMonetization() {
  const streamsEl = document.getElementById('mon-streams-range');
  const tipsEl = document.getElementById('mon-tips-range');
  const fansEl = document.getElementById('mon-fans-range');
  if (!streamsEl || !tipsEl || !fansEl) return;

  const streams = Number(streamsEl.value) || 0;
  const tips = Number(tipsEl.value) || 0;
  const fans = Number(fansEl.value) || 0;
  const streamPct = ((streams - Number(streamsEl.min)) / (Number(streamsEl.max) - Number(streamsEl.min))) * 100;
  const tipPct = ((tips - Number(tipsEl.min)) / (Number(tipsEl.max) - Number(tipsEl.min))) * 100;
  const fanPct = ((fans - Number(fansEl.min)) / (Number(fansEl.max) - Number(fansEl.min))) * 100;

  streamsEl.style.background = `linear-gradient(to right, #34d399 ${streamPct}%, #27272a ${streamPct}%)`;
  tipsEl.style.background = `linear-gradient(to right, #34d399 ${tipPct}%, #27272a ${tipPct}%)`;
  fansEl.style.background = `linear-gradient(to right, #34d399 ${fanPct}%, #27272a ${fanPct}%)`;

  const streamRev = (streams / 1000) * monetizationState.rpmPer1k;
  const tipRev = tips * monetizationState.artistTipShare;
  const passRev = fans * monetizationState.planPrice * monetizationState.artistPassShare;
  const total = streamRev + tipRev + passRev;

  document.getElementById('mon-streams-val').textContent = streams.toLocaleString();
  document.getElementById('mon-tips-val').textContent = `$${tips.toLocaleString()}`;
  document.getElementById('mon-fans-val').textContent = fans.toLocaleString();
  document.getElementById('mon-total-payout').textContent = `$${total.toFixed(2)}/mo`;
  document.getElementById('mon-breakdown-text').textContent =
    `Streams ($${monetizationState.rpmPer1k.toFixed(2)}/1k): $${streamRev.toFixed(2)} · Tips (90%): $${tipRev.toFixed(2)} · Pass (75%): $${passRev.toFixed(2)}`;
}

function applyMonetizationToProfile() {
  const totalText = document.getElementById('mon-total-payout')?.textContent || '$0.00/mo';
  document.getElementById('profile-account-meta').textContent = `${appState.userLocation} · Est. ${totalText}`;
  showToast(`Attached ${totalText} estimate to profile`);
}

function applyMonetizationToProfile() {
  const totalText = document.getElementById('mon-total-payout')?.textContent || '$0.00';
  document.getElementById('profile-account-meta').textContent = `${appState.userLocation} · Est. ${totalText}/mo`;
  showToast(`Saved ${totalText}/mo monetization model to profile`);
}

window.addEventListener('DOMContentLoaded', () => {
  renderAllSections();
  updatePlayerUI();
  recalcMonetization();
  enableSidewaysSwipeClose(document.getElementById('catalogue-modal'), closeCatalogueDrawer);
  enableSidewaysSwipeClose(document.getElementById('full-player-modal'), closeFullPlayer);
  enableSidewaysSwipeClose(document.getElementById('your-library-modal'), closeYourLibraryModal);
  enableSidewaysSwipeClose(document.getElementById('profile-drawer-modal'), closeProfileDrawer);
  enableSidewaysSwipeClose(document.getElementById('auth-modal'), closeAuthModal);
  enableSidewaysSwipeClose(document.getElementById('code-modal'), closeCodeModal);
});
