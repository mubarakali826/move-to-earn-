/* data.js — mock data, store, helpers. Plain JS → window. */
(function () {
  // 100 credits = $1.00
  const CREDITS_PER_DOLLAR = 100;
  const STORE_KEY = 'm2e_state_v2';
  const DEFAULT_DEMOGRAPHICS = {
    ageRange: '25-34',
    gender: 'Prefer not to say',
    region: 'Urban',
    fitnessLevel: 'Active',
    goalStyle: 'Gym memberships',
    interests: ['Running', 'Wellness', 'Coffee'],
  };
  const DEMOGRAPHIC_OPTIONS = {
    ageRange: ['18-24', '25-34', '35-44', '45-54', '55+'],
    gender: ['Woman', 'Man', 'Non-binary', 'Prefer not to say'],
    region: ['Urban', 'Suburban', 'Rural', 'Campus'],
    fitnessLevel: ['Getting started', 'Active', 'Performance', 'Recovery focused'],
    goalStyle: ['Gym memberships', 'Supplements', 'Training gear', 'Recovery'],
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

  // ---------- gym cards ----------
  const GYMS = [
    { id: 'equinox',      name: 'Equinox',          cat: 'Fitness',   bg: '#111111', fg: '#c8a96a', tiles: [40, 80, 150] },
    { id: 'puregym',      name: 'PureGym',           cat: 'Fitness',   bg: '#c8002a', fg: '#ffffff', tiles: [25, 45, 90]  },
    { id: 'goldsgym',     name: "Gold's Gym",         cat: 'Fitness',   bg: '#1a1a1a', fg: '#f5c518', tiles: [30, 60, 120] },
    { id: 'anytime',      name: 'Anytime Fitness',   cat: 'Fitness',   bg: '#7a2283', fg: '#ffffff', tiles: [30, 55, 100] },
    { id: 'crunch',       name: 'Crunch Fitness',    cat: 'Fitness',   bg: '#1a1a1a', fg: '#ffd800', tiles: [20, 40, 80]  },
    { id: 'orangetheory', name: 'Orangetheory',      cat: 'Fitness',   bg: '#f15a24', fg: '#ffffff', tiles: [50, 100, 150]},
    { id: 'f45',          name: 'F45 Training',      cat: 'Fitness',   bg: '#1a1a1a', fg: '#ff4500', tiles: [45, 90, 135] },
    { id: 'ymca',         name: 'YMCA',              cat: 'Wellness',  bg: '#1c3476', fg: '#f7c921', tiles: [25, 50, 100] },
    { id: 'lifetime',     name: 'Life Time',         cat: 'Wellness',  bg: '#0057b8', fg: '#ffffff', tiles: [60, 120, 200]},
    { id: 'therabody',    name: 'Therabody',         cat: 'Recovery',  bg: '#1a1a1a', fg: '#00d4aa', tiles: [50, 100, 150]},
    { id: 'myprotein',    name: 'Myprotein',         cat: 'Nutrition', bg: '#1a1a2e', fg: '#e94560', tiles: [25, 50, 100] },
    { id: 'gnc',          name: 'GNC',               cat: 'Nutrition', bg: '#c8151c', fg: '#ffffff', tiles: [20, 40, 75]  },
    { id: 'rogue',        name: 'Rogue Fitness',     cat: 'Equipment', bg: '#1a1a1a', fg: '#e8432d', tiles: [50, 100, 200]},
    { id: 'decathlon',    name: 'Decathlon',         cat: 'Equipment', bg: '#0077c3', fg: '#ffffff', tiles: [25, 50, 100] },
    { id: 'barrys',       name: "Barry's",           cat: 'Fitness',   bg: '#d0002b', fg: '#ffffff', tiles: [40, 80, 120] },
    { id: 'cryozone',     name: 'CryoZone',          cat: 'Recovery',  bg: '#0b2d5e', fg: '#54d9ff', tiles: [30, 60, 90]  },
  ];
  const GYM_CATS = ['All', 'Fitness', 'Wellness', 'Nutrition', 'Equipment', 'Recovery'];

  // ---------- gym locations (for map) ----------
  // x/y are 0–100 percentages of a 300×220 SVG viewBox; center (150,110) = user location
  // x/y are 0-100% of the SVG viewBox (360 x 420). User is at (50%, 50%) = SVG (180,210).
  // Safe visible range in collapsed map: x 6-94, y 19-81.
  const GYM_LOCATIONS = [
    { id: 'gloc1', name: 'Equinox Downtown',     gymId: 'equinox',  address: '125 Main St',     distanceKm: 0.4, isPartner: true,  x: 52, y: 35 },
    { id: 'gloc2', name: 'PureGym Central',      gymId: 'puregym',  address: '88 Market Ave',   distanceKm: 0.7, isPartner: true,  x: 32, y: 55 },
    { id: 'gloc3', name: "Gold's Gym North",      gymId: 'goldsgym', address: '210 Oak Road',    distanceKm: 1.1, isPartner: false, x: 66, y: 23 },
    { id: 'gloc4', name: 'Crunch Fitness East',  gymId: 'crunch',   address: '45 Park Blvd',    distanceKm: 1.4, isPartner: true,  x: 78, y: 60 },
    { id: 'gloc5', name: 'YMCA Westside',        gymId: 'ymca',     address: '320 West St',     distanceKm: 1.8, isPartner: false, x: 21, y: 68 },
    { id: 'gloc6', name: 'F45 Training Hub',     gymId: 'f45',      address: '67 Fitness Lane', distanceKm: 2.1, isPartner: true,  x: 60, y: 73 },
    { id: 'gloc7', name: 'Anytime Fitness Plus', gymId: 'anytime',  address: '190 North Ave',   distanceKm: 2.5, isPartner: false, x: 40, y: 20 },
    { id: 'gloc8', name: "Barry's Bootcamp",      gymId: 'barrys',   address: '31 Energy Blvd',  distanceKm: 3.0, isPartner: false, x: 82, y: 42 },
  ];

  function seedRedemptions() {
    return [
      { id: uid(), gymId: 'puregym',  gymName: 'PureGym',  value: 25,  code: genCode('PureGym'),  creditsUsed: 2500, topUp: 0, date: daysAgo(8, 16, 20) },
      { id: uid(), gymId: 'equinox',  gymName: 'Equinox',  value: 40,  code: genCode('Equinox'),  creditsUsed: 4000, topUp: 0, date: daysAgo(21, 11, 5) },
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
        seatsGym: 'Equinox', // gym they issue cards for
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
    CREDITS_PER_DOLLAR, ACT, SOURCES, GYMS, GYM_CATS, GYM_LOCATIONS, DEFAULT_DEMOGRAPHICS, DEMOGRAPHIC_OPTIONS,
    genCode, uid, fmtDate, dollars, fmt$, daysAgo,
    makeActivity, randomWorkout, freshState, load, save, reset,
  };
})();
