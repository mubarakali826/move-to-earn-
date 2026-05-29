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

  const today = store.activities.filter(a => M.fmtDate(a.date).startsWith('Today'));
  const todayCredits = today.reduce((s, a) => s + a.credits, 0);
  const todayCals = today.reduce((s, a) => s + a.calories, 0);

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
      {/* header */}
      <div className="appbar">
        <div>
          <div className="sub">Good morning</div>
          <h1>{store.user.name.split(' ')[0]}</h1>
        </div>
        <button onClick={() => setTab('profile')} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>
          <Avatar name={store.user.name} size={44} />
        </button>
      </div>

      {/* balance card */}
      <div className="pad">
        <div style={{ borderRadius: 'var(--r-xl)', padding: '24px 22px 22px', position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(155deg,#1d56e8,#1641c4 70%,#102a8f)', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,255,255,.16),transparent 65%)' }} />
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
            <button onClick={() => setTab('store')} style={{ border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.16)', color: '#fff', fontWeight: 600, fontSize: 13.5, padding: '10px 16px', borderRadius: 999, fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start' }}>
              Redeem <UI_Icon name="arrowR" size={15} color="#fff" />
            </button>
          </div>

          {/* progress toward goal */}
          <div style={{ position: 'relative', marginTop: 22 }}>
            <div className="between" style={{ fontSize: 12.5, color: 'rgba(255,255,255,.85)', fontWeight: 600, marginBottom: 8 }}>
              <span>Next reward goal · ${store.user.goalValue} card</span>
              <span className="num">{Math.round(pct * 100)}%</span>
            </div>
            <div style={{ height: 9, borderRadius: 99, background: 'rgba(255,255,255,.2)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct * 100}%`, borderRadius: 99, background: 'linear-gradient(90deg,#fff,#dde8ff)', transition: 'width .9s cubic-bezier(.3,.9,.3,1)' }} />
            </div>
            <div style={{ marginTop: 8, fontSize: 12.5, color: 'rgba(255,255,255,.72)', fontWeight: 500 }}>
              {remaining > 0
                ? <>{remaining.toLocaleString()} credits to go — about {Math.ceil(remaining / 250)} more workouts</>
                : <>Goal reached! You can redeem your ${store.user.goalValue} card now.</>}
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
          <Stat icon="bolt" value={todayCredits.toLocaleString()} label="Credits earned" color="#1d56e8" />
          <Stat icon="flame" value={todayCals.toLocaleString()} label="Calories" color="#e8932a" />
          <Stat icon="activity" value={today.length} label="Activities" color="#15b36b" />
        </div>
      </div>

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
  const types = ['all', ...Array.from(new Set(store.activities.map(a => a.type)))];
  const list = filter === 'all' ? store.activities : store.activities.filter(a => a.type === filter);

  const totalCredits = store.activities.reduce((s, a) => s + a.credits, 0);
  const totalCals = store.activities.reduce((s, a) => s + a.calories, 0);
  const totalMin = store.activities.reduce((s, a) => s + a.durationMin, 0);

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
        <div className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <ActivityTotal icon="bolt" value={totalCredits.toLocaleString()} label="Credits" color="#1d56e8" />
          <div style={{ width: 1, background: 'var(--line)' }} />
          <ActivityTotal icon="flame" value={totalCals.toLocaleString()} label="Calories" color="#e8932a" />
          <div style={{ width: 1, background: 'var(--line)' }} />
          <ActivityTotal icon="clock" value={`${Math.floor(totalMin / 60)}h ${totalMin % 60}m`} label="Active time" color="#15b36b" />
        </div>
      </div>

      {/* filter chips */}
      <div className="chip-scroll" style={{ paddingTop: 16 }}>
        {types.map(t => (
          <button key={t} className={'chip' + (filter === t ? ' active' : '')} onClick={() => setFilter(t)}>
            {t !== 'all' && <UI_Icon name={M.ACT[t].icon} size={15} sw={2.2} />}
            {t === 'all' ? 'All' : M.ACT[t].label}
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

  const settings = [
    { icon: 'watch', label: 'Connected device', detail: store.user.device || 'None', color: '#1d56e8', page: 'device' },
    { icon: 'target', label: 'Reward goal', detail: `$${store.user.goalValue} card`, color: '#15b36b', page: 'goal' },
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
    privacy: 'Privacy & data',
    help: 'Help & support',
  };
  const goalCredits = store.user.goalValue * M.CREDITS_PER_DOLLAR;
  const goalPct = Math.min(store.credits / goalCredits, 1);
  const lastActivity = store.activities[0];

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div className="appbar" style={{ gap: 12, justifyContent: 'flex-start' }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, border: 'none', background: '#fff', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
              <span style={{ color: 'var(--ink-3)', fontWeight: 600 }}>gift card</span>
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
                <div style={{ flex: 1, fontWeight: 600 }}>${v} gift card</div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>{(v * M.CREDITS_PER_DOLLAR).toLocaleString()} cr</div>
              </button>
            ))}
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

Object.assign(window, { Home, Activity, Profile, ActivityRow });
