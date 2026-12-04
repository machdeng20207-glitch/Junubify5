const CATALOGUES = {
  'juba-afrobeat': {
    id: 'juba-afrobeat',
    category: 'genre',
    title: 'Juba Afrobeat',
    subtitle: 'Modern rhythms from Juba and beyond',
    tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'O.G.', artist: 'Chief Butee', duration: 185, plays: '148.5K', tempo: 112, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=85' },
      { title: 'Guwangi', artist: 'John Frog', duration: 198, plays: '112.4K', tempo: 118, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85' },
      { title: 'Juba To The World', artist: 'Silver X', duration: 210, plays: '96.2K', tempo: 115, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'traditional-cultural': {
    id: 'traditional-cultural', category: 'genre', title: 'Traditional & Cultural',
    subtitle: 'Heritage sounds and cultural rhythms', tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'Nile River Drums', artist: 'Equatoria Ensemble', duration: 224, plays: '64.1K', tempo: 104, baseFreq: 110.00, art: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=85' },
      { title: 'Bari Sunset Chant', artist: 'Mama Nyandeng', duration: 192, plays: '51.8K', tempo: 98, baseFreq: 123.47, art: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85' },
      { title: 'Unity Dance (Kambala)', artist: 'Juba Cultural Troupe', duration: 205, plays: '49.0K', tempo: 122, baseFreq: 138.59, art: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'south-sudan-hiphop': {
    id: 'south-sudan-hiphop', category: 'genre', title: 'South Sudan Hip-Hop',
    subtitle: 'Stories and bars from across South Sudan', tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'Konyo Konyo Hustle', artist: 'Lual Carter', duration: 176, plays: '88.3K', tempo: 94, baseFreq: 98.00, art: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=85' },
      { title: '211 State of Mind', artist: 'Hardlife Avenue Stars', duration: 201, plays: '79.5K', tempo: 90, baseFreq: 110.00, art: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=85' },
      { title: 'Crown The Nile', artist: 'Alijoma', duration: 189, plays: '72.1K', tempo: 96, baseFreq: 116.54, art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'reggae-dancehall': {
    id: 'reggae-dancehall', category: 'genre', title: 'Reggae & Dancehall',
    subtitle: 'Island rhythms with a South Sudan sound', tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'One Love Juba', artist: 'Dynamq', duration: 215, plays: '104.2K', tempo: 86, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=85' },
      { title: 'Fire Burn Dem', artist: 'Rasta Bwoy 211', duration: 194, plays: '67.4K', tempo: 92, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85' },
      { title: 'Midnight Riddim', artist: 'Lady K', duration: 182, plays: '59.9K', tempo: 100, baseFreq: 155.56, art: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'gospel-choir': {
    id: 'gospel-choir', category: 'genre', title: 'Gospel & Choir', subtitle: 'Choirs and voices from home',
    tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'Grace Over Juba', artist: 'St. Teresa Choir', duration: 240, plays: '93.7K', tempo: 82, baseFreq: 174.61, art: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=85' },
      { title: 'Hallelujah Nile', artist: 'Mary Boyoi', duration: 218, plays: '81.0K', tempo: 88, baseFreq: 196.00, art: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85' },
      { title: 'Peace In Our Land', artist: 'Juba Praise Voices', duration: 229, plays: '75.3K', tempo: 84, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'oldies-classics': {
    id: 'oldies-classics', category: 'genre', title: 'Oldies & Classics',
    subtitle: 'Timeless favorites and legacy sounds', tag: 'YOUR NEXT FAVORITE SOUND',
    cover: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'Juba Nights 1998', artist: 'Emmanuel Kembe', duration: 235, plays: '121.6K', tempo: 95, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=400&q=85' },
      { title: 'Golden Guitar', artist: 'Wani Orchestra', duration: 212, plays: '84.5K', tempo: 102, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=85' },
      { title: 'Mama Africa Acoustic', artist: 'Yusuf Juba', duration: 204, plays: '77.8K', tempo: 90, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'for-fans-lithe': {
    id: 'for-fans-lithe', category: 'playlist', title: 'Most Necessary: Juba & East Africa',
    subtitle: '106 songs · Chief Butee, John Frog, Kenny Sol, Rema', tag: 'EDITORIAL PLAYLIST',
    cover: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85',
    tracks: [
      { title: 'O.G. (Club Mix)', artist: 'Chief Butee', duration: 185, plays: '148.5K', tempo: 114, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=85' },
      { title: 'Ana Connected', artist: 'Alijoma', duration: 193, plays: '91.4K', tempo: 116, baseFreq: 155.56, art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85' },
      { title: 'Tempted To Touch', artist: 'Virusi Mbaya', duration: 201, plays: '83.2K', tempo: 110, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'radio-kenny': {
    id: 'radio-kenny', category: 'radio', title: 'Kenny Sol Radio',
    subtitle: 'Ish Kevin, Kenny Sol, Kevin Kade, Chriss Eazy, Chief Butee', tag: 'RADIO', bgHex: '#ff7b6b',
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85',
    leftImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    rightImg: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=200&q=80',
    tracks: [
      { title: 'Quality', artist: 'Kenny Sol', duration: 190, plays: '210.4K', tempo: 108, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85' },
      { title: 'Haso', artist: 'Kenny Sol', duration: 184, plays: '175.0K', tempo: 112, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=85' },
      { title: 'O.G. (East Africa Remix)', artist: 'Chief Butee ft. Kenny Sol', duration: 202, plays: '132.8K', tempo: 115, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'radio-theben': {
    id: 'radio-theben', category: 'radio', title: 'The Ben Radio',
    subtitle: 'ELEMENT EleéeH, Bruce Melodie, Meddy, The Ben, Silver X', tag: 'RADIO', bgHex: '#d59bf6',
    cover: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=85',
    leftImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    rightImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    tracks: [
      { title: 'Plenty', artist: 'The Ben', duration: 196, plays: '245.1K', tempo: 105, baseFreq: 174.61, art: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=85' },
      { title: 'Why', artist: 'The Ben & Diamond', duration: 214, plays: '310.9K', tempo: 102, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85' },
      { title: 'Nile Romance', artist: 'Silver X', duration: 188, plays: '94.3K', tempo: 106, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85' }
    ]
  },
  'radio-pheelz': {
    id: 'radio-pheelz', category: 'radio', title: 'Pheelz & Oxlade Radio',
    subtitle: 'Shallipopi, Runtown, Qing Madi, Pheelz, Oxlade, John Frog', tag: 'RADIO', bgHex: '#8be8b5',
    cover: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85',
    leftImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rightImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    tracks: [
      { title: 'Finesse', artist: 'Pheelz & BNXN', duration: 179, plays: '412.0K', tempo: 112, baseFreq: 130.81, art: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=85' },
      { title: 'Ku Lo Sa', artist: 'Oxlade', duration: 168, plays: '389.5K', tempo: 106, baseFreq: 146.83, art: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=400&q=85' },
      { title: 'Juba Bounce', artist: 'John Frog', duration: 191, plays: '108.7K', tempo: 116, baseFreq: 164.81, art: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=85' }
    ]
  }
};

const appState = {
  userRole: 'local',
  userLocation: 'Juba, South Sudan',
  authMode: 'signup',
  activeCatalogueId: 'juba-afrobeat',
  activeTrackIndex: 0,
  isPlaying: false,
  elapsed: 0,
  volume: 80,
  likedIds: new Set(['juba-afrobeat-0', 'juba-afrobeat-1', 'radio-kenny-0', 'radio-theben-0']),
  currentLook: 1,
  activityOn: true,
  audioQualityIdx: 0,
  playerTab: 'player',
  repeatMode: 'off',
  playAllGlobalMode: false,
  followedArtists: new Set(['Chief Butee'])
};

let audioCtx = null;
let synthInterval = null;
let progressInterval = null;
let spectrumRaf = null;

function getAllSongsQueue() {
  const list = [];
  Object.keys(CATALOGUES).forEach(catId => {
    const cat = CATALOGUES[catId];
    cat.tracks.forEach((track, idx) => {
      list.push({ catId, trackIdx: idx, catalogue: cat, track });
    });
  });
  return list;
}
