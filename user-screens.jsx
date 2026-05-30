/* user-screens.jsx — Home, Activity, Profile → window */
const { Icon: UI_Icon, Credit: UI_Credit, CreditAmt: UI_CreditAmt, Ring, ActIcon, Stat, SectionHead, Avatar } = window;

/* ============ HOME ============ */
function Home({ store, actions, setTab }) {
  const M = window.M2E;
  const goalCredits = store.user.goalValue * M.CREDITS_PER_DOLLAR;
  const pct = Math.min(store.credits / goalCredits, 1);
  const remaining = Math.max(goalCredits - store.credits, 0);
  const [syncing, setSyncing] = React.useState(false);
  const [justEarned, setJustEarned] = React.useState(null);
  const [intent, setIntent] = React.useState('Energize');

  const today = store.activities.filter(a => M.fmtDate(a.date).startsWith('Today'));
  const todayCredits = today.reduce((s, a) => s + a.credits, 0);
  const todayCals = today.reduce((s, a) => s + a.calories, 0);
  const todayMin = today.reduce((s, a) => s + a.durationMin, 0);
  const todayKm = today.reduce((s, a) => s + (a.distanceKm || 0), 0);
  const activityScore = Math.min(99, Math.round(58 + Math.min(todayCredits / 18, 24) + Math.min(todayMin / 3, 17)));

  const sync = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      const w = M.randomWorkout();
      actions.addActivity(w);
      setSyncing(false);
      setJustEarned(w);
      setTimeout(() => setJustEarned(null), 2600);
    }, 1400);
  };

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: 'calc(var(--safe-top) + 6px) 14px 0' }}>
        <div className="hero-runner-card">
          <div className="hero-toolbar">
            <button className="icon-glass" onClick={() => setTab('activity')}><UI_Icon name="chevL" size={19} color="#fff" /></button>
            <span className="glass-pill">{store.user.device || 'No device'} <UI_Icon name="chevD" size={13} color="#fff" /></span>
            <button className="icon-glass" onClick={() => setTab('profile')}><UI_Icon name="user" size={18} color="#fff" /></button>
          </div>

          <div style={{ marginBottom: 68 }}>
            <div className="glass-pill" style={{ marginBottom: 10, color: 'rgba(255,255,255,.82)' }}>
              <UI_Icon name="mapPin" size={13} color="var(--lime)" /> Partly cloudy - 20C
            </div>
            <div className="display-title" style={{ fontSize: 48, maxWidth: 250 }}>
              Morning,<br />{store.user.name.split(' ')[0]}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8, paddingTop: 18, paddingBottom: 3 }}>
              {[
                ['Energize', 'bolt'],
                ['Recover', 'plus'],
                ['Focus', 'activity'],
                ['Calm', 'heart'],
              ].map(([label, icon]) => (
                <button key={label} className="glass-pill" onClick={() => setIntent(label)} style={{ width: '100%', borderColor: intent === label ? 'rgba(200,255,89,.8)' : undefined, color: intent === label ? 'var(--lime)' : '#fff', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  <UI_Icon name={icon} size={13} color={intent === label ? 'var(--lime)' : '#fff'} /> {label}
                </button>
              ))}
            </div>
            <div className="frost-panel" style={{ marginTop: 10 }}>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.68)', lineHeight: 1.45 }}>
                How are you feeling, and how do you want to move today?
              </div>
            </div>
          </div>

          <div className="action-dock">
            <button className="icon-glass"><UI_Icon name="plus" size={19} color="var(--lime)" /></button>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="neon-action" onClick={sync} disabled={syncing}>
                <UI_Icon name={syncing ? 'sync' : 'play'} size={18} color="#071005" style={syncing ? { animation: 'spin 1s linear infinite' } : undefined} />
              </button>
              <button className="neon-action" onClick={() => setTab('store')}><UI_Icon name="arrowR" size={18} color="#071005" /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="pad" style={{ marginTop: 16 }}>
        <div className="card card-pad">
          <div className="between">
            <div>
              <h2 className="display-title" style={{ fontSize: 28 }}>Current State</h2>
              <div style={{ color: 'var(--ink-3)', fontSize: 12.5, marginTop: 2 }}>Today - activity score</div>
            </div>
            <Avatar name={store.user.name} size={42} />
          </div>
          <div className="center" style={{ marginTop: 16 }}>
            <Ring size={192} stroke={14} pct={activityScore / 100} track="rgba(255,255,255,.08)">
              <div className="num" style={{ fontSize: 48, fontWeight: 500, color: '#fff', lineHeight: 1 }}>{activityScore}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>Activity score</div>
              <div style={{ color: 'var(--amber)', fontSize: 13, marginTop: 5 }}>* * -</div>
            </Ring>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
            <HomeMetric icon="bolt" label="Move" value={todayCredits.toLocaleString()} unit="/ 750 Kcal" fill={7} />
            <HomeMetric icon="run" label="Exercise" value={todayMin || 40} unit="/ 60 Min" fill={6} hot />
          </div>
        </div>
      </div>

      {/* balance card */}
      <div className="pad">
        <div className="card" style={{ borderRadius: 'var(--r-xl)', padding: '24px 22px 22px', position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(155deg,#12160f,#252d1c 70%,#080a07)', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ position: 'absolute', left: 20, right: 20, bottom: 12, height: 1, background: 'linear-gradient(90deg,transparent,rgba(200,255,89,.7),transparent)' }} />
          <div className="between" style={{ position: 'relative' }}>
            <div>
              <div style={{ color: 'rgba(255,255,255,.78)', fontSize: 13.5, fontWeight: 600 }}>Credit balance</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 6 }}>
                <UI_Credit size={26} tone="white" />
                <span className="num" style={{ fontSize: 42, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{store.credits.toLocaleString()}</span>
              </div>
              <div style={{ color: 'rgba(255,255,255,.7)', fontSize: 13, marginTop: 7, fontWeight: 500 }}>
                ≈ {M.fmt$(M.dollars(store.credits))} in rewards
              </div>
            </div>
            <button onClick={() => setTab('store')} style={{ border: 'none', cursor: 'pointer', background: 'var(--lime)', color: '#071005', fontWeight: 700, fontSize: 13.5, padding: '10px 16px', borderRadius: 999, fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start' }}>
              Redeem <UI_Icon name="arrowR" size={15} color="#071005" />
            </button>
          </div>

          {/* progress toward goal */}
          <div style={{ position: 'relative', marginTop: 22 }}>
            <div className="between" style={{ fontSize: 12.5, color: 'rgba(255,255,255,.85)', fontWeight: 600, marginBottom: 8 }}>
              <span>Next reward goal · ${store.user.goalValue} gym card</span>
              <span className="num">{Math.round(pct * 100)}%</span>
            </div>
            <div style={{ height: 9, borderRadius: 99, background: 'rgba(255,255,255,.2)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct * 100}%`, borderRadius: 99, background: 'linear-gradient(90deg,var(--lime),var(--cyan))', transition: 'width .9s cubic-bezier(.3,.9,.3,1)' }} />
            </div>
            <div style={{ marginTop: 8, fontSize: 12.5, color: 'rgba(255,255,255,.72)', fontWeight: 500 }}>
              {remaining > 0
                ? <>{remaining.toLocaleString()} credits to go — about {Math.ceil(remaining / 250)} more workouts</>
                : <>Goal reached! You can redeem your ${store.user.goalValue} gym card now.</>}
            </div>
          </div>
        </div>
      </div>

      {/* sync button */}
      <div className="pad" style={{ marginTop: 14 }}>
        <button className="btn btn-dark" onClick={sync} disabled={syncing}>
          {syncing
            ? <><UI_Icon name="sync" size={20} color="#fff" style={{ animation: 'spin 1s linear infinite' }} /> Syncing {store.user.device || 'device'}…</>
            : <><UI_Icon name="sync" size={20} color="#fff" /> Sync a new workout</>}
        </button>
      </div>

      {/* today stats */}
      <div className="pad">
        <SectionHead title="Today" />
        <div style={{ display: 'flex', gap: 12 }}>
          <Stat icon="bolt" value={todayCredits.toLocaleString()} label="Credits earned" color="var(--lime)" />
          <Stat icon="flame" value={todayCals.toLocaleString()} label="Calories" color="#e8932a" />
          <Stat icon="route" value={todayKm.toFixed(1)} label="Kilometers" color="var(--cyan)" />
        </div>
      </div>

      {/* weekly credits chart */}
      <WeeklyCreditsChart store={store} />

      {/* recent activity */}
      <div className="pad">
        <SectionHead title="Recent activity" action="See all" onAction={() => setTab('activity')} />
        <div className="card" style={{ padding: '4px 18px' }}>
          {store.activities.slice(0, 4).map(a => <ActivityRow key={a.id} a={a} />)}
        </div>
      </div>

      {justEarned && (
        <div className="toast">
          <UI_Icon name="checkCircle" size={20} color="#7fffc4" />
          <span>{justEarned.title} synced · <b className="num">+{justEarned.credits}</b> credits earned!</span>
        </div>
      )}
    </div>
  );
}

function HomeMetric({ icon, label, value, unit, fill, hot }) {
  return (
    <div style={{ borderRadius: 20, background: 'rgba(255,255,255,.045)', border: '1px solid var(--line)', padding: 13 }}>
      <div className="between">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-3)', fontSize: 12, fontWeight: 700 }}>
          <UI_Icon name={icon} size={14} color={hot ? 'var(--amber)' : 'var(--lime)'} /> {label}
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="num" style={{ fontSize: 24, fontWeight: 500, color: '#fff' }}>{value}</span>
          <div style={{ fontSize: 10.5, color: 'var(--ink-4)', fontWeight: 600 }}>{unit}</div>
        </div>
      </div>
      <MiniBars fill={fill} hot={hot} />
    </div>
  );
}

function MiniBars({ fill = 5, hot }) {
  return (
    <div className="metric-bars" style={{ marginTop: 14 }}>
      {Array.from({ length: 10 }).map((_, i) => (
        <span key={i} className={i < fill ? (hot && i > fill - 3 ? 'hot' : 'on') : ''} style={{ height: 7 + (i % 5) * 4 }} />
      ))}
    </div>
  );
}

/* one activity list row */
function ActivityRow({ a }) {
  const M = window.M2E;
  const sub = a.type === 'steps'
    ? `${a.steps.toLocaleString()} steps · ${a.calories} kcal`
    : `${a.durationMin} min${a.distanceKm ? ` · ${a.distanceKm} km` : ''} · ${a.calories} kcal`;
  return (
    <div className="row">
      <ActIcon type={a.type} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="between">
          <div style={{ fontWeight: 700, fontSize: 15 }}>{a.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--blue-600)', fontWeight: 700 }}>
            <UI_Credit size={15} />
            <span className="num" style={{ fontSize: 15 }}>+{a.credits}</span>
          </div>
        </div>
        <div className="between" style={{ marginTop: 2 }}>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>{sub}</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-4)', fontWeight: 500 }}>{M.fmtDate(a.date).split(' · ')[0]}</div>
        </div>
      </div>
    </div>
  );
}

/* ============ ACTIVITY ============ */
function Activity({ store }) {
  const M = window.M2E;
  const [filter, setFilter] = React.useState('all');
  const [source, setSource] = React.useState('all');
  const [period, setPeriod] = React.useState('30d');
  const types = ['all', ...Array.from(new Set(store.activities.map(a => a.type)))];
  const sources = ['all', ...Array.from(new Set(store.activities.map(a => a.source)))];
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 365;
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const list = store.activities
    .filter(a => filter === 'all' || a.type === filter)
    .filter(a => source === 'all' || a.source === source)
    .filter(a => new Date(a.date).getTime() >= cutoff);

  const totalCredits = list.reduce((s, a) => s + a.credits, 0);
  const totalCals = list.reduce((s, a) => s + a.calories, 0);
  const totalMin = list.reduce((s, a) => s + a.durationMin, 0);
  const totalKm = list.reduce((s, a) => s + (a.distanceKm || 0), 0);

  // group by day label
  const groups = {};
  list.forEach(a => {
    const key = M.fmtDate(a.date).split(' · ')[0];
    (groups[key] = groups[key] || []).push(a);
  });

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div className="appbar"><div><h1>Activity</h1><div className="sub">Every workout you’ve logged</div></div></div>

      <div className="pad">
        <div className="route-card">
          <div className="route-grid" />
          <svg className="route-svg" viewBox="0 0 260 150" preserveAspectRatio="none">
            <path d="M28 105 H82 V72 H116 V108 H154 V46 H210 L232 24" fill="none" stroke="rgba(200,255,89,.3)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 105 H82 V72 H116 V108 H154 V46 H210 L232 24" fill="none" stroke="rgba(200,255,89,.95)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="28" cy="105" r="10" fill="var(--lime)" opacity=".9" />
            <circle cx="232" cy="24" r="12" fill="var(--lime)" />
          </svg>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <span className="glass-pill"><UI_Icon name="route" size={13} color="var(--lime)" /> Activity route</span>
          </div>
          <div className="route-stats">
            <div>
              <div className="display-title" style={{ fontSize: 44 }}>{Math.floor(totalMin / 60)}:{String(totalMin % 60).padStart(2, '0')}</div>
              <div style={{ color: 'var(--ink-3)', fontSize: 12, marginTop: 2 }}>Active time</div>
            </div>
            <div style={{ display: 'flex', gap: 16, textAlign: 'center' }}>
              <RouteStat icon="bolt" value={totalCredits.toLocaleString()} label="Kcal" color="var(--lime)" />
              <RouteStat icon="mapPin" value={totalKm.toFixed(1)} label="Km" color="var(--amber)" />
              <RouteStat icon="heart" value="108" label="Bpm" color="var(--rose)" />
            </div>
          </div>
        </div>
      </div>

      <div className="pad">
        <div className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <ActivityTotal icon="bolt" value={totalCredits.toLocaleString()} label="Credits" color="var(--lime)" />
          <div style={{ width: 1, background: 'var(--line)' }} />
          <ActivityTotal icon="flame" value={totalCals.toLocaleString()} label="Calories" color="#e8932a" />
          <div style={{ width: 1, background: 'var(--line)' }} />
          <ActivityTotal icon="clock" value={`${Math.floor(totalMin / 60)}h ${totalMin % 60}m`} label="Active time" color="var(--cyan)" />
        </div>
      </div>

      {/* training mix chart */}
      <div className="pad" style={{ marginTop: 14 }}>
        <TrainingMixChart activities={store.activities} />
      </div>

      {/* filter chips */}
      <div className="chip-scroll" style={{ paddingTop: 4 }}>
        {types.map(t => (
          <button key={t} className={'chip' + (filter === t ? ' active' : '')} onClick={() => setFilter(t)}>
            {t !== 'all' && <UI_Icon name={M.ACT[t].icon} size={15} sw={2.2} />}
            {t === 'all' ? 'All' : M.ACT[t].label}
          </button>
        ))}
      </div>
      <div className="chip-scroll" style={{ paddingTop: 10 }}>
        {[
          ['7d', '7 days'],
          ['30d', '30 days'],
          ['365d', 'All year'],
        ].map(([k, label]) => (
          <button key={k} className={'chip' + (period === k ? ' active' : '')} onClick={() => setPeriod(k)}>
            <UI_Icon name="calendar" size={14} /> {label}
          </button>
        ))}
      </div>
      <div className="chip-scroll" style={{ paddingTop: 10 }}>
        {sources.map(s => (
          <button key={s} className={'chip' + (source === s ? ' active' : '')} onClick={() => setSource(s)}>
            <UI_Icon name="watch" size={14} /> {s === 'all' ? 'All devices' : s}
          </button>
        ))}
      </div>

      <div className="pad" style={{ marginTop: 6 }}>
        {Object.keys(groups).map(day => (
          <div key={day}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-3)', margin: '10px 4px 10px' }}>{day}</div>
            <div className="card" style={{ padding: '4px 18px' }}>
              {groups[day].map(a => <ActivityRowFull key={a.id} a={a} />)}
            </div>
          </div>
        ))}
        {list.length === 0 && <div className="center muted" style={{ padding: 40, fontSize: 14 }}>No activities yet.</div>}
      </div>
    </div>
  );
}

function ActivityTotal({ icon, value, label, color }) {
  return (
    <div style={{ flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <UI_Icon name={icon} size={20} color={color} />
      <div className="num" style={{ fontSize: 18, fontWeight: 700 }}>{value}</div>
      <div style={{ fontSize: 11.5, color: 'var(--ink-3)', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function RouteStat({ icon, value, label, color }) {
  return (
    <div>
      <UI_Icon name={icon} size={15} color={color} />
      <div className="num" style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginTop: 4 }}>{value}</div>
      <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function ActivityRowFull({ a }) {
  const M = window.M2E;
  const sub = a.type === 'steps'
    ? `${a.steps.toLocaleString()} steps`
    : `${a.durationMin} min${a.distanceKm ? ` · ${a.distanceKm} km` : ''}`;
  return (
    <div className="row">
      <ActIcon type={a.type} size={46} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{a.title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>
          {sub} · {a.calories} kcal
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-4)', background: 'var(--line-2)', padding: '2px 8px', borderRadius: 99 }}>{a.source}</span>
          <span style={{ fontSize: 11.5, color: 'var(--ink-4)', fontWeight: 500 }}>{M.fmtDate(a.date).split(' · ')[1]}</span>
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--blue-600)', fontWeight: 700 }}>
          <UI_Credit size={16} /><span className="num" style={{ fontSize: 16 }}>+{a.credits}</span>
        </div>
      </div>
    </div>
  );
}

/* ============ PROFILE ============ */
function Profile({ store, actions }) {
  const M = window.M2E;
  const joined = new Date(store.user.joined).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const workouts = store.activities.filter(a => a.type !== 'steps').length;
  const [notif, setNotif] = React.useState(true);
  const [page, setPage] = React.useState(null);
  const demo = { ...M.DEFAULT_DEMOGRAPHICS, ...(store.user.demographics || {}) };

  const settings = [
    { icon: 'watch', label: 'Connected device', detail: store.user.device || 'None', color: '#1d56e8', page: 'device' },
    { icon: 'target', label: 'Reward goal', detail: `$${store.user.goalValue} gym card`, color: '#15b36b', page: 'goal' },
    { icon: 'users', label: 'Demographics', detail: `${demo.ageRange} - ${demo.fitnessLevel}`, color: '#54d9ff', page: 'demographics' },
    { icon: 'bell', label: 'Notifications', toggle: true, color: '#e8932a' },
    { icon: 'shield', label: 'Privacy & data', detail: '', color: '#7c3aed', page: 'privacy' },
    { icon: 'info', label: 'Help & support', detail: '', color: '#0ea5b7', page: 'help' },
  ];

  if (page) return <ProfileDetail page={page} store={store} actions={actions} onBack={() => setPage(null)} />;

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div className="appbar"><h1>Profile</h1></div>

      <div className="pad">
        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Avatar name={store.user.name} size={64} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 19, letterSpacing: '-.01em' }}>{store.user.name}</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-3)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{store.user.email}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 7, background: 'var(--blue-50)', color: 'var(--blue-600)', padding: '3px 10px', borderRadius: 99, fontSize: 11.5, fontWeight: 700 }}>
              <UI_Icon name="trophy" size={13} color="var(--blue-600)" /> Member since {joined}
            </div>
          </div>
        </div>
      </div>

      {/* lifetime stats */}
      <div className="pad">
        <SectionHead title="Lifetime stats" />
        <div style={{ display: 'flex', gap: 12 }}>
          <Stat icon="bolt" value={store.lifetimeEarned.toLocaleString()} label="Credits earned" color="#1d56e8" />
          <Stat icon="activity" value={workouts} label="Workouts" color="#15b36b" />
          <Stat icon="gift" value={store.redemptions.length} label="Rewards" color="#e2486f" />
        </div>
      </div>

      {/* settings list */}
      <div className="pad">
        <SectionHead title="Settings" />
        <div className="card" style={{ padding: '4px 16px' }}>
          {settings.map((s, i) => (
            <div key={s.label} className="row" onClick={() => s.page && setPage(s.page)} style={{ cursor: s.page ? 'pointer' : 'default' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color + '16', color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <UI_Icon name={s.icon} size={19} color={s.color} />
              </div>
              <div style={{ flex: 1, fontWeight: 600, fontSize: 15 }}>{s.label}</div>
              {s.toggle ? (
                <button onClick={(e) => { e.stopPropagation(); setNotif(n => !n); }} style={{ width: 48, height: 28, borderRadius: 99, border: 'none', cursor: 'pointer', position: 'relative', background: notif ? 'var(--blue-600)' : 'var(--line)', transition: 'background .2s' }}>
                  <span style={{ position: 'absolute', top: 3, left: notif ? 23 : 3, width: 22, height: 22, borderRadius: '50%', background: '#fff', boxShadow: 'var(--shadow-sm)', transition: 'left .2s' }} />
                </button>
              ) : (
                <>
                  {s.detail && <span style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 500 }}>{s.detail}</span>}
                  <UI_Icon name="chevR" size={18} color="var(--ink-4)" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="pad" style={{ marginTop: 18 }}>
        <button className="btn btn-line" onClick={actions.logout} style={{ color: 'var(--red)' }}>
          <UI_Icon name="logout" size={19} color="var(--red)" /> Log out
        </button>
        <div className="center muted" style={{ fontSize: 12, marginTop: 16, gap: 6 }}>
          <window.Logo size={20} r={6} /> Move-to-Earn · v1.0.0
        </div>
      </div>
    </div>
  );
}

function ProfileDetail({ page, store, actions, onBack }) {
  const M = window.M2E;
  const titles = {
    device: 'Connected device',
    goal: 'Reward goal',
    demographics: 'Demographics',
    privacy: 'Privacy & data',
    help: 'Help & support',
  };
  const goalCredits = store.user.goalValue * M.CREDITS_PER_DOLLAR;
  const goalPct = Math.min(store.credits / goalCredits, 1);
  const lastActivity = store.activities[0];
  const demo = { ...M.DEFAULT_DEMOGRAPHICS, ...(store.user.demographics || {}) };
  const setDemo = (patch) => actions.setUser({ demographics: { ...demo, ...patch } });

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div className="appbar" style={{ gap: 12, justifyContent: 'flex-start' }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, border: 'none', background: 'rgba(255,255,255,.06)', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <UI_Icon name="chevL" size={20} color="var(--ink)" />
        </button>
        <div>
          <h1 style={{ fontSize: 23 }}>{titles[page]}</h1>
          <div className="sub">Profile settings</div>
        </div>
      </div>

      {page === 'device' && (
        <div className="pad stack" style={{ gap: 14 }}>
          <div className="card card-pad">
            <div className="center" style={{ width: 58, height: 58, borderRadius: 18, background: 'var(--blue-50)', marginBottom: 14 }}>
              <UI_Icon name="watch" size={30} color="var(--blue-600)" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{store.user.device || 'No device connected'}</div>
            <div style={{ fontSize: 13.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 5 }}>Workout syncs use this device for rewards.</div>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 16 }} onClick={() => actions.setUser({ device: store.user.device || 'Apple Watch' })}>
              <UI_Icon name="sync" size={17} color="#fff" /> {store.user.device ? 'Reconnect device' : 'Connect device'}
            </button>
          </div>
          <ProfileLine icon="activity" label="Last sync" value={lastActivity ? M.fmtDate(lastActivity.date) : 'Not synced yet'} />
          <ProfileLine icon="checkCircle" label="Rewards enabled" value="Calories, time, and steps" />
        </div>
      )}

      {page === 'goal' && (
        <div className="pad stack" style={{ gap: 14 }}>
          <div className="card card-pad">
            <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>Current goal</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <span className="num" style={{ fontSize: 36, fontWeight: 700 }}>${store.user.goalValue}</span>
              <span style={{ color: 'var(--ink-3)', fontWeight: 600 }}>gym card</span>
            </div>
            <div style={{ height: 9, borderRadius: 99, background: 'var(--bg)', overflow: 'hidden', marginTop: 14 }}>
              <div style={{ height: '100%', width: `${goalPct * 100}%`, borderRadius: 99, background: 'linear-gradient(90deg,#3b74ff,#1641c4)' }} />
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 8 }}>{store.credits.toLocaleString()} of {goalCredits.toLocaleString()} credits</div>
          </div>
          <div className="card" style={{ padding: '6px 16px' }}>
            {[10, 25, 50].map(v => (
              <button key={v} onClick={() => actions.setGoal(v)} className="row" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--font)', textAlign: 'left' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: v === store.user.goalValue ? 'var(--blue-50)' : 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UI_Icon name={v === store.user.goalValue ? 'check' : 'target'} size={18} color={v === store.user.goalValue ? 'var(--blue-600)' : 'var(--ink-3)'} />
                </div>
                <div style={{ flex: 1, fontWeight: 600 }}>${v} gym card</div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>{(v * M.CREDITS_PER_DOLLAR).toLocaleString()} cr</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {page === 'demographics' && (
        <div className="pad stack" style={{ gap: 14 }}>
          <div className="card card-pad">
            <div className="between" style={{ marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17 }}>Reward profile</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>Used to personalize existing rewards and insights.</div>
              </div>
              <div style={{ width: 42, height: 42, borderRadius: 14, background: 'var(--lime-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UI_Icon name="users" size={21} color="var(--lime)" />
              </div>
            </div>
            <div className="option-grid">
              <DemographicSelect title="Age" value={demo.ageRange} options={M.DEMOGRAPHIC_OPTIONS.ageRange} onPick={v => setDemo({ ageRange: v })} />
              <DemographicSelect title="Gender" value={demo.gender} options={M.DEMOGRAPHIC_OPTIONS.gender} onPick={v => setDemo({ gender: v })} />
              <DemographicSelect title="Region" value={demo.region} options={M.DEMOGRAPHIC_OPTIONS.region} onPick={v => setDemo({ region: v })} />
              <DemographicSelect title="Fitness" value={demo.fitnessLevel} options={M.DEMOGRAPHIC_OPTIONS.fitnessLevel} onPick={v => setDemo({ fitnessLevel: v })} />
              <DemographicSelect title="Goal" value={demo.goalStyle} options={M.DEMOGRAPHIC_OPTIONS.goalStyle} onPick={v => setDemo({ goalStyle: v })} />
            </div>
          </div>

          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Interests</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {M.DEMOGRAPHIC_OPTIONS.interests.map(tag => {
                const on = demo.interests.includes(tag);
                return (
                  <button key={tag} className={'chip' + (on ? ' active' : '')} onClick={() => {
                    const next = on ? demo.interests.filter(t => t !== tag) : [...demo.interests, tag];
                    setDemo({ interests: next });
                  }}>{tag}</button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {page === 'privacy' && (
        <div className="pad stack" style={{ gap: 14 }}>
          <div className="card" style={{ padding: '6px 16px' }}>
            <ProfileLine icon="shield" label="Activity data" value="Used to calculate credits" bare />
            <ProfileLine icon="gift" label="Reward history" value="Saved for your receipts" bare />
            <ProfileLine icon="user" label="Account details" value="Name, email, and device" bare />
          </div>
          <button className="btn btn-line">
            <UI_Icon name="download" size={18} color="var(--ink)" /> Export data
          </button>
        </div>
      )}

      {page === 'help' && (
        <div className="pad stack" style={{ gap: 14 }}>
          <div className="card" style={{ padding: '6px 16px' }}>
            <ProfileLine icon="info" label="FAQs" value="Rewards, credits, and devices" bare />
            <ProfileLine icon="mail" label="Email support" value="support@move-to-earn.app" bare />
            <ProfileLine icon="bell" label="Status" value="All systems normal" bare />
          </div>
          <button className="btn btn-primary">
            <UI_Icon name="mail" size={18} color="#fff" /> Contact support
          </button>
        </div>
      )}
    </div>
  );
}

function ProfileLine({ icon, label, value, bare }) {
  const inner = (
    <>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--blue-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <UI_Icon name={icon} size={18} color="var(--blue-600)" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{label}</div>
        <div style={{ color: 'var(--ink-3)', fontSize: 12.5, fontWeight: 500, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</div>
      </div>
    </>
  );

  if (bare) return <div className="row">{inner}</div>;
  return <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>{inner}</div>;
}

function DemographicSelect({ title, value, options, onPick }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="option-tile" onClick={() => setOpen(o => !o)}>
      <div style={{ fontSize: 11.5, color: 'var(--ink-3)', fontWeight: 700, textTransform: 'uppercase' }}>{title}</div>
      <div className="between" style={{ marginTop: 8 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</div>
        <UI_Icon name={open ? 'chevD' : 'chevR'} size={16} color="var(--lime)" />
      </div>
      {open && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
          {options.map(opt => (
            <button key={opt} className={'chip' + (value === opt ? ' active' : '')} onClick={(e) => { e.stopPropagation(); onPick(opt); setOpen(false); }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============ WEEKLY CREDITS CHART ============ */
function WeeklyCreditsChart({ store }) {
  const M = window.M2E;
  const now = new Date();
  const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const bars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - 6 + i);
    const dayStr = d.toDateString();
    const credits = store.activities
      .filter(a => new Date(a.date).toDateString() === dayStr)
      .reduce((s, a) => s + a.credits, 0);
    return { label: DAY_LABELS[d.getDay()], credits, isToday: dayStr === now.toDateString() };
  });
  const maxCred = Math.max(...bars.map(b => b.credits), 1);
  const weekTotal = bars.reduce((s, b) => s + b.credits, 0);
  const MAX_H = 68;

  return (
    <div className="pad">
      <div className="card card-pad">
        <div className="between" style={{ marginBottom: 18 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>This week</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>Credits earned per day</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <UI_Credit size={18} />
              <span className="num" style={{ fontSize: 22, fontWeight: 700, color: 'var(--lime)', lineHeight: 1 }}>{weekTotal.toLocaleString()}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 600, marginTop: 2 }}>this week</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: MAX_H + 34 }}>
          {bars.map((b, i) => {
            const h = b.credits > 0 ? Math.max(10, (b.credits / maxCred) * MAX_H) : 5;
            return (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
                {/* value label above bar */}
                <div className="num" style={{ fontSize: 9.5, fontWeight: 700, marginBottom: 5, color: b.isToday ? 'var(--lime)' : (b.credits > 0 ? 'var(--ink-3)' : 'transparent') }}>
                  {b.credits > 999 ? `${(b.credits / 1000).toFixed(1)}k` : (b.credits || '·')}
                </div>
                {/* bar */}
                <div style={{
                  width: '100%', height: h, borderRadius: b.isToday ? 7 : 5,
                  background: b.isToday
                    ? 'linear-gradient(180deg, #dfff88, #9fee38)'
                    : b.credits > 0
                      ? 'rgba(200,255,89,.26)'
                      : 'rgba(255,255,255,.05)',
                  boxShadow: b.isToday ? '0 0 14px rgba(200,255,89,.35)' : 'none',
                  transition: 'height .7s cubic-bezier(.3,.9,.3,1)',
                }} />
                {/* day label */}
                <div style={{ fontSize: 10.5, fontWeight: 700, marginTop: 7, color: b.isToday ? 'var(--lime)' : 'var(--ink-4)' }}>{b.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============ TRAINING MIX CHART ============ */
function TrainingMixChart({ activities }) {
  const M = window.M2E;
  if (!activities.length) return null;

  const byType = {};
  activities.filter(a => a.type !== 'steps').forEach(a => {
    byType[a.type] = (byType[a.type] || 0) + a.credits;
  });
  const total = Object.values(byType).reduce((s, v) => s + v, 0) || 1;
  const sorted = Object.entries(byType).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div className="card card-pad" style={{ marginBottom: 14 }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Training mix</div>

      {/* segmented bar */}
      <div style={{ display: 'flex', height: 8, borderRadius: 99, overflow: 'hidden', gap: 2, marginBottom: 16 }}>
        {sorted.map(([type, creds]) => (
          <div key={type} style={{
            flex: creds / total, borderRadius: 99,
            background: M.ACT[type] ? M.ACT[type].color : '#888',
            transition: 'flex .8s cubic-bezier(.3,.9,.3,1)',
          }} />
        ))}
      </div>

      {/* legend rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {sorted.map(([type, creds]) => {
          const meta = M.ACT[type];
          if (!meta) return null;
          const pct = Math.round((creds / total) * 100);
          const barW = Math.max(4, pct);
          return (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: meta.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>{meta.label}</div>
              <div style={{ width: 80, height: 5, borderRadius: 99, background: 'rgba(255,255,255,.07)', overflow: 'hidden' }}>
                <div style={{ width: `${barW}%`, height: '100%', borderRadius: 99, background: meta.color, opacity: .75 }} />
              </div>
              <div className="num" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-3)', width: 28, textAlign: 'right' }}>{pct}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { Home, Activity, Profile, ActivityRow, WeeklyCreditsChart, TrainingMixChart });
