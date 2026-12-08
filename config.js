/* ==========================================================================
   KOTA KITA - config.js
   All game DATA lives here: constants, districts, buildings, jobs, items, NPCs.
   To add a new building, job, item or NPC, start in this file.
   ========================================================================== */
(function () {
  const KK = (window.KK = window.KK || {});

  KK.CFG = {
    VERSION: '0.1.0 prototype',
    SAVE_KEY: 'kotakita.save.v1',
    TILE: 48,
    MAP_W: 48,
    MAP_H: 34,
    RES: 2, // texture supersampling (art is drawn at 2x, displayed at 1/2)
    START_MONEY: 150,
    START_MINUTES: 8 * 60, // Day 1, 08:00
    START_WEEKDAY: 0, // 0 = Monday
    MIN_PER_SEC: 2, // game minutes per real second at 1x speed
    PLAYER_SPEED: 150, // px / second
    INTERACT_RANGE: 66,
    SHIFT_HOURS: 4,
    ACTIVITY_RATE: 130 // game minutes per real second during timed activities
  };

  KK.WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  /* ---------- Character look options ---------- */
  KK.SKINS = ['#ffe0c4', '#f6c89f', '#e0a878', '#c68642', '#8d5a2b'];
  KK.HAIR_COLORS = ['#2a1d1a', '#4a3020', '#8a5a2b', '#c9a227', '#7a1f3d', '#3b5bdb', '#e8e8f0'];
  KK.CLOTH_COLORS = ['#ef476f', '#ff9f1c', '#ffd23f', '#2ec4b6', '#3fa9f5', '#7b5cff', '#f4f4f8', '#3a3f58'];
  KK.BOTTOM_COLORS = ['#3a4f8a', '#2c2c3a', '#7a6a4f', '#c75c5c', '#4f8a6b', '#e9e1d0'];
  KK.HAIR_STYLES = [
    { id: 'short', label: 'Short' },
    { id: 'spiky', label: 'Spiky' },
    { id: 'long', label: 'Long' },
    { id: 'ponytail', label: 'Ponytail' },
    { id: 'tudung', label: 'Tudung' },
    { id: 'cap', label: 'Cap' }
  ];
  KK.OUTFITS = [
    { id: 'tee', label: 'T-shirt' },
    { id: 'kurung', label: 'Baju Kurung' }
  ];
  KK.ACCESSORIES = [
    { id: 'none', label: 'None' },
    { id: 'glasses', label: 'Glasses' }
  ];
  KK.DEFAULT_LOOK = {
    skin: 2, hair: 'short', hairColor: '#2a1d1a', outfit: 'tee',
    top: '#2ec4b6', bottom: '#3a4f8a', accessory: 'none'
  };

  /* ---------- Needs (brief section 4) ---------- */
  // decay = points lost per game hour
  KK.NEEDS = [
    { id: 'hunger', label: 'Hunger', icon: 'bowl', decay: 4.2, color: '#ff8a3d' },
    { id: 'energy', label: 'Energy', icon: 'bolt', decay: 3.0, color: '#ffc21a' },
    { id: 'hygiene', label: 'Hygiene', icon: 'drop', decay: 2.2, color: '#38b6ff' },
    { id: 'fun', label: 'Fun', icon: 'smile', decay: 2.6, color: '#ff5d9e' },
    { id: 'social', label: 'Social', icon: 'chat', decay: 1.6, color: '#8f7bff' }
  ];

  /* ---------- Districts (brief section 3) ---------- */
  KK.DISTRICTS = [
    { id: 'taman', name: 'Taman Seri Indah', unlocked: true,
      desc: 'Terrace houses, a neighbourhood park, a surau and the playground. Where your story begins.' },
    { id: 'commercial', name: 'Commercial Street', unlocked: true,
      desc: 'Mamak, kedai runcit, gym, offices and the nightly pasar malam.' },
    { id: 'centre', name: 'City Centre', unlocked: false,
      desc: 'Office towers, apartments, hotels, banks and the big shopping mall.' },
    { id: 'edu', name: 'Education District', unlocked: false,
      desc: 'Schools, colleges, a university and the library.' },
    { id: 'rec', name: 'Recreation District', unlocked: false,
