/* onboarding.jsx — splash, slides, signup, connect device, login → window */
const { Icon: OBIcon, Credit: OBCredit } = window;

/* brand logo mark */
function Logo({ size = 64, r = 18, light = false }) {
  return (
    <div style={{ width: size, height: size, borderRadius: r, flexShrink: 0, position: 'relative',
      background: light ? '#fff' : 'linear-gradient(140deg,#dfff88,#7dbd23)',
      boxShadow: light ? 'var(--shadow)' : '0 10px 26px rgba(200,255,89,.26)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(100% 80% at 70% 0%, rgba(255,255,255,.25), transparent 55%)' }} />
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" style={{ position: 'relative' }}>
        <path d="M13 2 5.5 13H11l-1 9 8.5-12.2H12.4z" fill="#071005" />
      </svg>
    </div>
  );
}

function Wordmark({ light }) {
  return (
    <span style={{ fontWeight: 700, fontSize: 19, letterSpacing: '-.02em', color: light ? '#fff' : 'var(--ink)' }}>
      Move<span style={{ color: light ? 'var(--lime)' : 'var(--lime)' }}>-to-</span>Earn
    </span>
  );
}

/* ---------- Splash ---------- */
function Splash({ go }) {
  React.useEffect(() => {
    const t = setTimeout(() => go('slides'), 2300);
    return () => clearTimeout(t);
  }, []);
  return (
    <div onClick={() => go('slides')} style={{ height: '100%', background: 'linear-gradient(180deg,rgba(0,0,0,.14),rgba(0,0,0,.72)), url("assets/runner-hero.png") center / cover',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'linear-gradient(0deg,rgba(200,255,89,.42),transparent)' }} />
      <div style={{ animation: 'pop .7s cubic-bezier(.2,.9,.3,1)' }}><Logo size={88} r={26} /></div>
      <div style={{ marginTop: 26, fontWeight: 700, fontSize: 30, letterSpacing: '-.03em', color: '#fff', animation: 'fade .8s ease .2s both' }}>
        Move<span style={{ color: 'var(--lime)' }}>-to-</span>Earn
      </div>
      <div style={{ marginTop: 8, fontSize: 15, color: 'rgba(255,255,255,.78)', fontWeight: 500, animation: 'fade 1s ease .45s both' }}>
        Turn your sweat into rewards.
      </div>
      <div style={{ position: 'absolute', bottom: 64, color: 'rgba(255,255,255,.6)', fontSize: 13, fontWeight: 500, animation: 'fade 1s ease 1.2s both' }}>
        Tap to continue
      </div>
    </div>
  );
}

/* ---------- Slides ---------- */
function Slides({ go }) {
  const [i, setI] = React.useState(0);
  const slides = [
    { icon: 'activity', title: 'Move your body', body: 'Connect your watch or tracker. Every run, ride, gym session and step is counted automatically.' },
    { icon: 'bolt',     title: 'Earn credits',   body: 'Workouts convert into credits based on the calories you burn. The harder you train, the faster they stack up.' },
    { icon: 'gift',     title: 'Redeem rewards', body: "Spend credits on gym memberships, supplements, and gear from our partner gyms. Top up the difference if you're a little short." },
  ];
  const s = slides[i];
  const last = i === slides.length - 1;
  return (
    <div style={{ height: '100%', background: 'linear-gradient(180deg,#11150f,#050605 72%)', display: 'flex', flexDirection: 'column', color: '#fff', padding: 'calc(var(--safe-top) + 8px) 26px 30px' }}>
      <div className="between">
        <Logo size={34} r={11} />
        <button onClick={() => go('login')} style={{ border: 'none', background: 'rgba(255,255,255,.1)', color: '#fff', fontWeight: 600, fontSize: 14, padding: '8px 16px', borderRadius: 999, cursor: 'pointer', fontFamily: 'var(--font)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.12)' }}>Skip</button>
      </div>

      <div key={i} className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
        <div style={{ width: 96, height: 96, borderRadius: 28, background: 'rgba(200,255,89,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 30, boxShadow: 'inset 0 0 0 1px rgba(200,255,89,.22), 0 18px 36px rgba(0,0,0,.22)' }}>
          <OBIcon name={s.icon} size={48} color="var(--lime)" sw={1.9} fill={s.icon === 'bolt' ? 'rgba(200,255,89,.25)' : 'none'} />
        </div>
        <div style={{ fontWeight: 700, fontSize: 34, letterSpacing: '-.03em', lineHeight: 1.05 }}>{s.title}</div>
        <p style={{ marginTop: 14, fontSize: 16.5, lineHeight: 1.55, color: 'rgba(255,255,255,.82)', maxWidth: 320, textWrap: 'pretty' }}>{s.body}</p>
      </div>

      <div className="between">
        <div style={{ display: 'flex', gap: 8 }}>
          {slides.map((_, k) => (
            <div key={k} style={{ height: 7, width: k === i ? 26 : 7, borderRadius: 99, background: k === i ? 'var(--lime)' : 'rgba(255,255,255,.22)', transition: 'all .3s' }} />
          ))}
        </div>
        <button onClick={() => last ? go('signup') : setI(i + 1)}
          className="btn btn-pill" style={{ width: 'auto', background: 'var(--lime)', color: '#071005', padding: '0 26px', boxShadow: '0 8px 22px rgba(0,0,0,.18)' }}>
          {last ? 'Get started' : 'Next'} <OBIcon name="arrowR" size={18} color="#071005" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Sign up ---------- */
function SignUp({ go, actions }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [pw, setPw] = React.useState('');
  const { Field } = window;
  const valid = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email) && pw.length >= 6;
  return (
    <div className="screen" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: 'calc(var(--safe-top) + 6px) 26px 0' }}>
        <button onClick={() => go('slides')} style={{ border: 'none', background: 'var(--lime-soft)', width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--lime)' }}><OBIcon name="chevL" size={20} /></button>
        <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-.03em', marginTop: 22 }}>Create your account</h1>
        <p style={{ color: 'var(--ink-3)', fontSize: 15, marginTop: 6, fontWeight: 500 }}>Start earning on your very next workout.</p>
      </div>
      <div style={{ padding: '26px 26px 36px' }}>
        <Field label="Full name" value={name} onChange={setName} placeholder="Alex Rivera" icon="user" />
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" icon="mail" />
        <Field label="Password" type="password" value={pw} onChange={setPw} placeholder="At least 6 characters" icon="lock" />
        <button className="btn btn-primary" disabled={!valid} style={{ marginTop: 8 }}
          onClick={() => { actions.setUser({ name: name.trim(), email: email.trim() }); go('connect'); }}>
          Create account <OBIcon name="arrowR" size={18} color="#071005" />
        </button>
        <p style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--ink-4)', marginTop: 14, lineHeight: 1.5 }}>
          By continuing you agree to our Terms & Privacy Policy.
        </p>
        <div className="center" style={{ gap: 6, marginTop: 18, fontSize: 14.5 }}>
          <span style={{ color: 'var(--ink-3)' }}>Already have an account?</span>
          <button onClick={() => go('login')} style={{ border: 'none', background: 'none', color: 'var(--lime)', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 14.5 }}>Log in</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Connect device ---------- */
function ConnectDevice({ go, actions, store }) {
  const devices = [
    { id: 'Apple Watch', desc: 'Health & Fitness', color: '#0c1424' },
    { id: 'Fitbit', desc: 'Steps, sleep & heart rate', color: '#00b0b9' },
    { id: 'Garmin', desc: 'Runs, rides & training', color: '#007cc3' },
    { id: 'Strava', desc: 'Activities & routes', color: '#fc4c02' },
    { id: 'Google Fit', desc: 'Android health data', color: '#4285f4' },
    { id: 'Samsung Health', desc: 'Galaxy activity sync', color: '#1428a0' },
    { id: 'WHOOP', desc: 'Recovery & strain', color: '#111111' },
  ];
  const [sel, setSel] = React.useState(store.user.device || null);
  const [connecting, setConnecting] = React.useState(false);
  const connect = () => {
    setConnecting(true);
    setTimeout(() => { actions.setUser({ device: sel }); actions.finishOnboarding(); }, 1300);
  };
  return (
    <div className="screen" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: 'calc(var(--safe-top) + 6px) 26px 0' }}>
        <h1 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-.03em' }}>Connect a device</h1>
        <p style={{ color: 'var(--ink-3)', fontSize: 15, marginTop: 6, fontWeight: 500, lineHeight: 1.5 }}>
          We sync your workouts securely through your tracker. Pick the one you use.
        </p>
      </div>
      <div style={{ padding: '22px 26px 36px' }}>
        <div className="stack" style={{ gap: 12 }}>
          {devices.map(d => {
            const on = sel === d.id;
            return (
              <button key={d.id} onClick={() => setSel(d.id)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 18, cursor: 'pointer', textAlign: 'left',
                background: on ? 'var(--lime-soft)' : 'rgba(255,255,255,.045)', border: 'none', color: 'var(--ink)',
                boxShadow: on ? 'inset 0 0 0 2px var(--lime)' : 'inset 0 0 0 1.5px var(--line)', transition: 'all .15s', fontFamily: 'var(--font)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: d.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <OBIcon name="watch" size={23} color="#fff" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{d.id}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500 }}>{d.desc}</div>
                </div>
                <div style={{ width: 24, height: 24, borderRadius: '50%', flexShrink: 0, background: on ? 'var(--lime)' : 'transparent', boxShadow: on ? 'none' : 'inset 0 0 0 2px var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {on && <OBIcon name="check" size={15} color="#071005" sw={3} />}
                </div>
              </button>
            );
          })}
        </div>
        <button className="btn btn-primary" disabled={!sel || connecting} style={{ marginTop: 22 }} onClick={connect}>
          {connecting ? <><OBIcon name="sync" size={19} color="#fff" style={{ animation: 'spin 1s linear infinite' }} /> Connecting…</> : <>Connect {sel || 'device'} <OBIcon name="arrowR" size={18} color="#fff" /></>}
        </button>
        <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => actions.finishOnboarding()}>Skip for now</button>
      </div>
    </div>
  );
}

/* ---------- Login (member / partner) ---------- */
function Login({ go, actions }) {
  const [mode, setMode] = React.useState('user');
  const [email, setEmail] = React.useState(mode === 'user' ? 'alex@example.com' : '');
  const [pw, setPw] = React.useState('movemore');
  const { Field } = window;
  React.useEffect(() => { setEmail(mode === 'user' ? 'alex@example.com' : 'partners@novafit.io'); setPw('movemore'); }, [mode]);
  const valid = /\S+@\S+\.\S+/.test(email) && pw.length >= 1;
  return (
    <div className="screen" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: 'calc(var(--safe-top) + 6px) 26px 0' }}>
        <button onClick={() => go('slides')} style={{ border: 'none', background: 'var(--lime-soft)', width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--lime)' }}><OBIcon name="chevL" size={20} /></button>
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Logo size={48} r={15} />
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-.03em' }}>Welcome back</h1>
            <p style={{ color: 'var(--ink-3)', fontSize: 14, fontWeight: 500 }}>Log in to continue.</p>
          </div>
        </div>
      </div>
      <div style={{ padding: '22px 26px 36px' }}>
        {/* segmented */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,.055)', borderRadius: 14, padding: 4, marginBottom: 22, boxShadow: 'inset 0 0 0 1px var(--line)' }}>
          {[['user', 'Member'], ['partner', 'Partner']].map(([k, l]) => (
            <button key={k} onClick={() => setMode(k)} style={{ flex: 1, height: 40, border: 'none', borderRadius: 11, cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 14.5,
              background: mode === k ? 'var(--lime)' : 'transparent', color: mode === k ? '#071005' : 'var(--ink-3)', boxShadow: mode === k ? 'var(--shadow-blue)' : 'none', transition: 'all .15s' }}>{l}</button>
          ))}
        </div>
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" icon="mail" />
        <Field label="Password" type="password" value={pw} onChange={setPw} placeholder="Enter your password" icon="lock" />
        <div style={{ textAlign: 'right', marginTop: -4, marginBottom: 14 }}>
          <button style={{ border: 'none', background: 'none', color: 'var(--lime)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer', fontFamily: 'var(--font)' }}>Forgot password?</button>
        </div>
        <button className="btn btn-primary" disabled={!valid} onClick={() => actions.login(mode)}>
          Log in as {mode === 'user' ? 'Member' : 'Partner'} <OBIcon name="arrowR" size={18} color="#071005" />
        </button>
        <div style={{ background: 'var(--lime-soft)', borderRadius: 14, padding: '12px 14px', marginTop: 18, display: 'flex', gap: 10, alignItems: 'flex-start', boxShadow: 'inset 0 0 0 1px rgba(200,255,89,.14)' }}>
          <OBIcon name="info" size={18} color="var(--lime)" style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            Demo — credentials are pre-filled. Any password works. Switch to <b>Partner</b> to see the gym partner dashboard.
          </div>
        </div>
        {mode === 'user' && (
          <div className="center" style={{ gap: 6, marginTop: 20, fontSize: 14.5 }}>
            <span style={{ color: 'var(--ink-3)' }}>New here?</span>
            <button onClick={() => go('signup')} style={{ border: 'none', background: 'none', color: 'var(--lime)', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 14.5 }}>Create an account</button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { Logo, Wordmark, Splash, Slides, SignUp, ConnectDevice, Login });
