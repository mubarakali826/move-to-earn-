/* app.jsx — root state, routing, persistence, mount */
const {
  IOSDevice, Splash, Slides, SignUp, ConnectDevice, Login,
  Home, Activity, Profile, Store, TabBar, Toast,
} = window;
// GymMap accessed lazily inside render to avoid Babel async load-order issues

function App() {
  const M = window.M2E;
  const [state, setState] = React.useState(() => M.load());
  const [screen, setScreen] = React.useState(() =>
    state.role ? state.role : (state.onboarded ? 'login' : 'splash'));
  const [tab, setTab] = React.useState('home');
  const [toast, setToast] = React.useState(null);

  // persist on every change
  React.useEffect(() => { M.save(state); }, [state]);

  const toastMsg = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2600); };

  const actions = {
    setUser: (patch) => setState(s => ({ ...s, user: { ...s.user, ...patch } })),
    finishOnboarding: () => setState(s => ({ ...s, onboarded: true, role: 'user' })) || setScreen('user'),
    login: (role) => { setState(s => ({ ...s, role, onboarded: true })); setScreen(role); setTab('home'); },
    logout: () => { setState(s => ({ ...s, role: null })); setScreen('login'); },
    addActivity: (a) => setState(s => ({
      ...s, activities: [a, ...s.activities],
      credits: s.credits + a.credits, lifetimeEarned: s.lifetimeEarned + a.credits,
    })),
    redeem: (red) => setState(s => ({
      ...s, redemptions: [red, ...s.redemptions], credits: s.credits - red.creditsUsed,
    })),
    setGoal: (v) => setState(s => ({ ...s, user: { ...s.user, goalValue: v } })),
    setPartner: (patch) => setState(s => ({ ...s, partner: { ...s.partner, ...patch } })),
    resetDemo: () => { M.reset(); const fresh = M.freshState(); setState(fresh); setScreen('splash'); },
  };

  // finishOnboarding needs to set screen reliably
  const finishOnboarding = () => { setState(s => ({ ...s, onboarded: true, role: 'user' })); setScreen('user'); setTab('home'); };
  actions.finishOnboarding = finishOnboarding;

  const dark = true;

  let body;
  if (screen === 'splash') body = <Splash go={setScreen} />;
  else if (screen === 'slides') body = <Slides go={setScreen} />;
  else if (screen === 'signup') body = <SignUp go={setScreen} actions={actions} />;
  else if (screen === 'connect') body = <ConnectDevice go={setScreen} actions={actions} store={state} />;
  else if (screen === 'login') body = <Login go={setScreen} actions={actions} />;
  else if (screen === 'partner') {
    const PartnerApp = window.PartnerApp;
    body = PartnerApp ? <PartnerApp store={state} actions={actions} toast={toastMsg} /> : <ComingSoon actions={actions} />;
  } else {
    // user app — GymMap looked up at render time to avoid Babel async load-order issues
    const GymMap = window.GymMap;
    body = (
      <div className="app-shell">
        {tab === 'home'     && <Home store={state} actions={actions} setTab={setTab} />}
        {tab === 'activity' && <Activity store={state} />}
        {tab === 'map'      && GymMap && <GymMap store={state} setTab={setTab} />}
        {tab === 'store'    && <Store store={state} actions={actions} toast={toastMsg} />}
        {tab === 'profile'  && <Profile store={state} actions={actions} />}
        <TabBar tab={tab} setTab={setTab} />
        <Toast msg={toast} />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'linear-gradient(180deg,#1d1f1a,#050605)' }}>
      <IOSDevice dark={dark}>
        <div className="m2e">{body}</div>
      </IOSDevice>
    </div>
  );
}

function ComingSoon({ actions }) {
  return (
    <div className="center" style={{ flexDirection: 'column', height: '100%', background: '#fff', padding: 40, textAlign: 'center' }}>
      <window.Icon name="building" size={48} color="var(--blue-500)" />
      <div style={{ fontWeight: 700, fontSize: 20, marginTop: 16 }}>Partner dashboard</div>
      <div style={{ color: 'var(--ink-3)', fontSize: 14, marginTop: 8, fontWeight: 500 }}>Coming in the next build.</div>
      <button className="btn btn-ghost" style={{ marginTop: 24, width: 'auto', padding: '0 24px' }} onClick={actions.logout}>Back to login</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
