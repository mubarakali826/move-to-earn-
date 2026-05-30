/* data.js — mock data, store, helpers. Plain JS → window. */
(function () {
  // 100 credits = $1.00
  const CREDITS_PER_DOLLAR = 100;
  const STORE_KEY = 'm2e_state_v1';
  const DEFAULT_DEMOGRAPHICS = {
    ageRange: '25-34',
    gender: 'Prefer not to say',
    region: 'Urban',
    fitnessLevel: 'Active',
    goalStyle: 'Gift cards',
    interests: ['Running', 'Wellness', 'Coffee'],
  };
  const DEMOGRAPHIC_OPTIONS = {
    ageRange: ['18-24', '25-34', '35-44', '45-54', '55+'],
    gender: ['Woman', 'Man', 'Non-binary', 'Prefer not to say'],
    region: ['Urban', 'Suburban', 'Rural', 'Campus'],
    fitnessLevel: ['Getting started', 'Active', 'Performance', 'Recovery focused'],
    goalStyle: ['Gift cards', 'Travel perks', 'Sport gear', 'Food rewards'],
    interests: ['Running', 'Cycling', 'Gym', 'Yoga', 'Walking', 'Wellness', 'Coffee', 'Tech'],
  };
  const DEFAULT_AUDIENCE = {
    age: [
      { label: '18-24', value: 18 },
      { label: '25-34', value: 42 },
      { label: '35-44', value: 25 },
      { label: '45+', value: 15 },
    ],
    region: [
      { label: 'Urban', value: 54 },
      { label: 'Suburban', value: 31 },
      { label: 'Campus', value: 15 },
    ],
    activity: [
      { label: 'Run', value: 36 },
      { label: 'Gym', value: 24 },
      { label: 'Walk', value: 22 },
      { label: 'Ride', value: 18 },
    ],
  };

  // ---------- helpers ----------
  const pad = (n) => String(n).padStart(2, '0');
  function genCode(brand) {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const seg = (n) => Array.from({ length: n }, () => A[Math.floor(Math.random() * A.length)]).join('');
    const pre = (brand || 'GC').replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase().padEnd(4, 'X');
    return `${pre}-${seg(4)}-${seg(4)}-${seg(4)}`;
  }
  function uid() { return Math.random().toString(36).slice(2, 10); }
  function daysAgo(d, h = 9, m = 0) {
    const t = new Date();
    t.setDate(t.getDate() - d); t.setHours(h, m, 0, 0);
    return t.toISOString();
  }
  function fmtDate(iso) {
    const d = new Date(iso), now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const y = new Date(now); y.setDate(now.getDate() - 1);
    const yest = d.toDateString() === y.toDateString();
    const time = `${(d.getHours() % 12) || 12}:${pad(d.getMinutes())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;
    if (sameDay) return `Today · ${time}`;
    if (yest) return `Yesterday · ${time}`;
    return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${time}`;
  }
  const dollars = (c) => (c / CREDITS_PER_DOLLAR);
  const fmt$ = (n) => `$${n.toFixed(2)}`;

  // ---------- activity model ----------
  // credits computed from calories so it always "adds up" consistently
  const ACT = {
    run:   { label: 'Morning Run',   icon: 'run',   calPerMin: 11, color: '#1d56e8' },
    bike:  { label: 'Cycling',       icon: 'bike',  calPerMin: 9,  color: '#15b36b' },
    gym:   { label: 'Strength',      icon: 'gym',   calPerMin: 8,  color: '#7c3aed' },
    walk:  { label: 'Walk',          icon: 'walk',  calPerMin: 5,  color: '#0ea5b7' },
    hiit:  { label: 'HIIT',          icon: 'hiit',  calPerMin: 13, color: '#e8932a' },
    yoga:  { label: 'Yoga',          icon: 'yoga',  calPerMin: 4,  color: '#e2486f' },
    swim:  { label: 'Swim',          icon: 'swim',  calPerMin: 10, color: '#0284c7' },
    steps: { label: 'Daily Steps',   icon: 'steps', calPerMin: 0,  color: '#44516b' },
  };
  const SOURCES = ['Apple Watch', 'Fitbit', 'Garmin', 'Strava', 'Google Fit', 'Samsung Health', 'WHOOP'];
  const creditsFromCalories = (cal) => Math.round(cal); // 1 credit per kcal burned

  function makeActivity({ type, day, h, m, durationMin, distanceKm, steps, source }) {
    const meta = ACT[type];
    let calories, credits;
    if (type === 'steps') {
      calories = Math.round(steps * 0.04);
      credits = Math.round(steps / 20); // 20 steps = 1 credit
    } else {
      calories = Math.round(durationMin * meta.calPerMin + (distanceKm ? distanceKm * 6 : 0));
      credits = creditsFromCalories(calories);
    }
    return {
      id: uid(), type, title: meta.label, source: source || 'Apple Watch',
      date: daysAgo(day, h, m), durationMin: durationMin || 0,
      distanceKm: distanceKm || 0, steps: steps || 0, calories, credits,
    };
  }

  function seedActivities() {
    const a = [
      makeActivity({ type: 'run',  day: 0, h: 7,  m: 12, durationMin: 32, distanceKm: 5.4, source: 'Apple Watch' }),
      makeActivity({ type: 'steps',day: 0, h: 21, m: 0,  steps: 9240, source: 'Apple Watch' }),
      makeActivity({ type: 'gym',  day: 1, h: 18, m: 30, durationMin: 48, source: 'Garmin' }),
      makeActivity({ type: 'walk', day: 1, h: 12, m: 40, durationMin: 24, distanceKm: 1.9, source: 'Fitbit' }),
      makeActivity({ type: 'hiit', day: 2, h: 6,  m: 50, durationMin: 26, source: 'Apple Watch' }),
      makeActivity({ type: 'bike', day: 3, h: 17, m: 10, durationMin: 55, distanceKm: 18.2, source: 'Strava' }),
      makeActivity({ type: 'yoga', day: 4, h: 8,  m: 0,  durationMin: 40, source: 'Fitbit' }),
      makeActivity({ type: 'run',  day: 5, h: 7,  m: 30, durationMin: 28, distanceKm: 4.6, source: 'Apple Watch' }),
      makeActivity({ type: 'swim', day: 6, h: 19, m: 0,  durationMin: 35, source: 'Garmin' }),
      makeActivity({ type: 'gym',  day: 7, h: 18, m: 0,  durationMin: 52, source: 'Garmin' }),
      makeActivity({ type: 'steps',day: 7, h: 21, m: 0,  steps: 11820, source: 'Apple Watch' }),
      makeActivity({ type: 'run',  day: 9, h: 7,  m: 0,  durationMin: 41, distanceKm: 7.1, source: 'Strava' }),
    ];
    return a.sort((x, y) => new Date(y.date) - new Date(x.date));
  }

  // random workout for "sync" action
  function randomWorkout() {
    const types = ['run', 'bike', 'gym', 'walk', 'hiit', 'swim'];
    const type = types[Math.floor(Math.random() * types.length)];
    const dur = 18 + Math.floor(Math.random() * 45);
    const dist = (type === 'run' || type === 'bike' || type === 'walk')
      ? +(dur * (type === 'bike' ? 0.32 : type === 'walk' ? 0.09 : 0.15)).toFixed(1) : 0;
    const src = SOURCES[Math.floor(Math.random() * SOURCES.length)];
    return makeActivity({ type, day: 0, h: new Date().getHours(), m: new Date().getMinutes(), durationMin: dur, distanceKm: dist, source: src });
  }

  // ---------- gift card brands ----------
  const BRANDS = [
    { id: 'amazon',    name: 'Amazon',        cat: 'Shopping',     bg: '#131921', fg: '#ff9900', tiles: [10, 25, 50, 100] },
    { id: 'starbucks', name: 'Starbucks',     cat: 'Food & Drink', bg: '#00684a', fg: '#ffffff', tiles: [5, 10, 25] },
    { id: 'nike',      name: 'Nike',          cat: 'Sport',        bg: '#111111', fg: '#ffffff', tiles: [25, 50, 100] },
    { id: 'target',    name: 'Target',        cat: 'Shopping',     bg: '#cc0000', fg: '#ffffff', tiles: [10, 25, 50] },
    { id: 'uber',      name: 'Uber',          cat: 'Travel',       bg: '#000000', fg: '#ffffff', tiles: [15, 25, 50] },
    { id: 'spotify',   name: 'Spotify',       cat: 'Entertain',    bg: '#1db954', fg: '#0c1424', tiles: [10, 30, 60] },
    { id: 'lululemon', name: 'lululemon',     cat: 'Sport',        bg: '#d31334', fg: '#ffffff', tiles: [25, 50, 100] },
    { id: 'sephora',   name: 'Sephora',       cat: 'Beauty',       bg: '#000000', fg: '#ff3a5e', tiles: [25, 50] },
    { id: 'doordash',  name: 'DoorDash',      cat: 'Food & Drink', bg: '#eb1700', fg: '#ffffff', tiles: [15, 25, 50] },
    { id: 'apple',     name: 'Apple',         cat: 'Tech',         bg: '#1d1d1f', fg: '#ffffff', tiles: [25, 50, 100] },
    { id: 'airbnb',    name: 'Airbnb',        cat: 'Travel',       bg: '#ff5a5f', fg: '#ffffff', tiles: [50, 100] },
    { id: 'rei',       name: 'REI Co-op',     cat: 'Sport',        bg: '#005343', fg: '#ffffff', tiles: [25, 50] },
    { id: 'adidas',    name: 'Adidas',        cat: 'Sport',        bg: '#111111', fg: '#ffffff', tiles: [25, 50, 100] },
    { id: 'netflix',   name: 'Netflix',       cat: 'Entertain',    bg: '#e50914', fg: '#ffffff', tiles: [15, 25, 50] },
    { id: 'chipotle',  name: 'Chipotle',      cat: 'Food & Drink', bg: '#451400', fg: '#f7d8ad', tiles: [10, 25, 50] },
    { id: 'wholefoods',name: 'Whole Foods',   cat: 'Food & Drink', bg: '#00674b', fg: '#ffffff', tiles: [25, 50, 100] },
  ];
  const CATS = ['All', 'Sport', 'Shopping', 'Food & Drink', 'Travel', 'Entertain', 'Beauty', 'Tech'];

  function seedRedemptions() {
    return [
      { id: uid(), brandId: 'starbucks', brandName: 'Starbucks', value: 10, code: genCode('Starbucks'), creditsUsed: 1000, topUp: 0, date: daysAgo(8, 16, 20) },
      { id: uid(), brandId: 'amazon', brandName: 'Amazon', value: 25, code: genCode('Amazon'), creditsUsed: 2500, topUp: 0, date: daysAgo(21, 11, 5) },
    ];
  }

  // ---------- initial state ----------
  function freshState() {
    const acts = seedActivities();
    const earned = acts.reduce((s, a) => s + a.credits, 0);
    const reds = seedRedemptions();
    const spent = reds.reduce((s, r) => s + r.creditsUsed, 0);
    return {
      role: null,                 // 'user' | 'partner' | null
      onboarded: false,
      user: { name: 'Alex Rivera', email: 'alex@example.com', device: 'Apple Watch', joined: daysAgo(34, 10, 0), goalValue: 50, demographics: { ...DEFAULT_DEMOGRAPHICS } },
      credits: earned - spent,
      lifetimeEarned: earned,
      activities: acts,
      redemptions: reds,
      // partner
      partner: {
        company: 'NovaFit Rewards', plan: 'Growth', email: 'partners@novafit.io',
        seatsBrand: 'Nike', // brand they issue
        inventory: 18,      // unused codes on hand
        issued: 1284, redeemed: 947,
        budgetMonthly: 5000, budgetUsed: 3120,
        audience: DEFAULT_AUDIENCE,
        recent: [
          { id: uid(), value: 25, status: 'redeemed', date: daysAgo(0, 14, 2), user: 'j.kim' },
          { id: uid(), value: 10, status: 'issued',   date: daysAgo(0, 11, 40), user: 's.patel' },
          { id: uid(), value: 50, status: 'redeemed', date: daysAgo(1, 19, 12), user: 'm.lopez' },
          { id: uid(), value: 25, status: 'redeemed', date: daysAgo(1, 9, 5),  user: 'a.rivera' },
          { id: uid(), value: 10, status: 'issued',   date: daysAgo(2, 16, 0), user: 'd.osei' },
        ],
      },
    };
  }

  function normalizeState(s) {
    return {
      ...s,
      user: {
        ...(s.user || {}),
        demographics: { ...DEFAULT_DEMOGRAPHICS, ...((s.user && s.user.demographics) || {}) },
      },
      partner: {
        ...(s.partner || {}),
        audience: { ...DEFAULT_AUDIENCE, ...((s.partner && s.partner.audience) || {}) },
      },
    };
  }

  // ---------- persistence ----------
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch (e) {}
    return freshState();
  }
  function save(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function reset() { try { localStorage.removeItem(STORE_KEY); } catch (e) {} }

  window.M2E = {
    CREDITS_PER_DOLLAR, ACT, SOURCES, BRANDS, CATS, DEFAULT_DEMOGRAPHICS, DEMOGRAPHIC_OPTIONS,
    genCode, uid, fmtDate, dollars, fmt$, daysAgo,
    makeActivity, randomWorkout, freshState, load, save, reset,
  };
})();
