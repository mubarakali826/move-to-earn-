/* ui.jsx — shared UI components → window */
const { Icon, Credit, CreditAmt } = window;

/* progress ring */
function Ring({ size = 168, stroke = 14, pct = 0, track = '#dde8ff', children, gradient = true }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - Math.min(pct, 1));
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dfff88"/><stop offset="1" stopColor="#9fee38"/>
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={gradient ? 'url(#ringg)' : '#c8ff59'} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={off}
          style={{ transition: 'stroke-dashoffset .9s cubic-bezier(.3,.9,.3,1)' }}/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </div>
    </div>
  );
}

/* activity glyph in a tinted square */
function ActIcon({ type, size = 44, r = 13 }) {
  const meta = window.M2E.ACT[type] || window.M2E.ACT.run;
  return (
    <div style={{ width: size, height: size, borderRadius: r, flexShrink: 0,
      background: meta.color + '14', color: meta.color,
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={meta.icon} size={size * 0.5} color={meta.color} sw={2} />
    </div>
  );
}

/* gym card tile */
function GymTile({ gym, h = 92, r = 18, fontSize = 19, sub }) {
  return (
    <div style={{ height: h, borderRadius: r, background: gym.bg, color: gym.fg,
      position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 3,
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.07)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 80% 0%, rgba(255,255,255,.12), transparent 60%)' }} />
      <span style={{ fontWeight: 700, fontSize, letterSpacing: '-.02em', position: 'relative', zIndex: 1 }}>{gym.name}</span>
      {sub && <span style={{ position: 'relative', zIndex: 1, fontSize: 11.5, fontWeight: 600, opacity: .82 }}>{sub}</span>}
    </div>
  );
}

/* bottom tab bar */
function TabBar({ tab, setTab }) {
  const items = [
    { id: 'home',     label: 'Home',     icon: 'home'     },
    { id: 'activity', label: 'Activity', icon: 'activity' },
    { id: 'map',      label: 'Map',      icon: 'mapPin'   },
    { id: 'store',    label: 'Rewards',  icon: 'gift'     },
    { id: 'profile',  label: 'Profile',  icon: 'user'     },
  ];
  return (
    <nav className="tabbar">
      {items.map(it => (
        <button key={it.id} className={'tab' + (tab === it.id ? ' active' : '')} onClick={() => setTab(it.id)}>
          <Icon name={it.icon} size={24} sw={tab === it.id ? 2.3 : 2} />
          <span>{it.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* small stat block */
function Stat({ icon, value, label, color = 'var(--blue-600)', mono = true }) {
  return (
    <div className="card card-pad" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
      <div style={{ width: 34, height: 34, borderRadius: 10, background: color + '16', color,
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={19} color={color} />
      </div>
      <div className={mono ? 'num' : ''} style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

/* toast */
function Toast({ msg, icon = 'checkCircle' }) {
  if (!msg) return null;
  return (
    <div className="toast">
      <Icon name={icon} size={20} color="#7fffc4" />
      <span>{msg}</span>
    </div>
  );
}

/* section header row */
function SectionHead({ title, action, onAction }) {
  return (
    <div className="between" style={{ margin: '22px 0 12px' }}>
      <h3 style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-.01em' }}>{title}</h3>
      {action && <button onClick={onAction} style={{ border: 'none', background: 'none', color: 'var(--blue-600)', fontWeight: 600, fontSize: 14, fontFamily: 'var(--font)', cursor: 'pointer' }}>{action}</button>}
    </div>
  );
}

/* text input */
function Field({ label, type = 'text', value, onChange, placeholder, icon, autoFocus, onFocus }) {
  const [show, setShow] = React.useState(false);
  const isPw = type === 'password';
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <div className="input-wrap">
        <input className="input" type={isPw && !show ? 'password' : (isPw ? 'text' : type)}
          value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          autoFocus={autoFocus} onFocus={onFocus}
          style={icon ? { paddingLeft: 46 } : undefined} autoCapitalize="none" autoCorrect="off" />
        {icon && <span style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}><Icon name={icon} size={20} /></span>}
        {isPw && <span className="eye" onClick={() => setShow(s => !s)}><Icon name={show ? 'lock' : 'lock'} size={20} /></span>}
      </div>
    </div>
  );
}

/* avatar */
function Avatar({ name, size = 52 }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'linear-gradient(135deg,#dfff88,#7dbd23)', color: '#071005',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 800, fontSize: size * 0.36, boxShadow: 'var(--shadow-blue)' }}>
      {initials}
    </div>
  );
}

Object.assign(window, { Ring, ActIcon, GymTile, TabBar, Stat, Toast, SectionHead, Field, Avatar });
