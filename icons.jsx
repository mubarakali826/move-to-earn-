/* icons.jsx — single Icon component + brand/credit marks. Stroke-based, 24 grid. */

function Icon({ name, size = 22, color = 'currentColor', sw = 2, fill = 'none', style }) {
  const p = { fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home: <><path d="M3 10.5 12 3l9 7.5" {...p}/><path d="M5 9.5V20h14V9.5" {...p}/><path d="M9.5 20v-5h5v5" {...p}/></>,
    activity: <><path d="M3 12h3.5l2.5 6 4-13 2.5 7H21" {...p}/></>,
    gift: <><rect x="3.5" y="9" width="17" height="11.5" rx="2" {...p}/><path d="M3.5 13h17M12 9v11.5" {...p}/><path d="M12 9S10.5 4.5 8 4.5 5.5 8 8 9M12 9s1.5-4.5 4-4.5 2.5 3.5 0 4.5" {...p}/></>,
    user: <><circle cx="12" cy="8" r="3.6" {...p}/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" {...p}/></>,
    run: <><circle cx="14" cy="4.6" r="1.9" fill={color} stroke="none"/><path d="M13.5 9 9 12l2.5 2.5.5 5M13.5 9l3.5 2 3 .5M13.5 9l-3 1.2-2 4M12 14.5 8 21" {...p}/></>,
    bike: <><circle cx="5.5" cy="16.5" r="3.3" {...p}/><circle cx="18.5" cy="16.5" r="3.3" {...p}/><path d="M5.5 16.5 10 8h4l3 5.5M9 8h3.5M14 6.5l1.5 1.5" {...p}/><circle cx="13.5" cy="4.8" r="1.4" fill={color} stroke="none"/></>,
    gym: <><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" {...p}/></>,
    walk: <><circle cx="13" cy="4.4" r="1.9" fill={color} stroke="none"/><path d="M12.5 8.5 10 13l1 3M12.5 8.5l3 1.5.8 3.5M12.5 8.5 11 16l-2 4.5M11 16l3 4.5" {...p}/></>,
    hiit: <><path d="m13 2-8 11h6l-1 9 8-11h-6z" {...p} fill={fill}/></>,
    yoga: <><circle cx="12" cy="4.4" r="1.9" fill={color} stroke="none"/><path d="M12 8v5m0 0-6 2m6-2 6 2m-6 4-3 4m3-4 3 4" {...p}/></>,
    swim: <><circle cx="8" cy="7.5" r="1.9" fill={color} stroke="none"/><path d="m6 14 4-3 3.5 2.5L11 16" {...p}/><path d="M3 19c1.5-1.2 2.5-1.2 4 0s2.5 1.2 4 0 2.5-1.2 4 0 2.5 1.2 4 0" {...p}/><path d="m11 11 6-3" {...p}/></>,
    steps: <><path d="M8 21c-2 0-3-1.4-3-4 0-2 .4-4 .4-6C5.4 8 6.5 7 8 7s2.4 1.2 2.4 3.4c0 2 .6 3.6.6 6.6 0 2.6-1 4-3 4Z" {...p}/><path d="M16.5 16c-1.8 0-2.6-1.2-2.6-3.4 0-1.8.4-3.6.4-5.4C14.3 5.2 15.2 4 16.6 4s2.2 1 2.2 3c0 1.8.5 3.2.5 5.8 0 2.2-1 3.2-2.8 3.2Z" {...p}/></>,
    bolt: <><path d="m13 2-8 11h6l-1 9 8-11h-6z" {...p} fill={fill}/></>,
    chevR: <path d="m9 5 7 7-7 7" {...p}/>,
    chevL: <path d="m15 5-7 7 7 7" {...p}/>,
    chevD: <path d="m5 9 7 7 7-7" {...p}/>,
    check: <path d="m4 12.5 5 5 11-11" {...p}/>,
    checkCircle: <><circle cx="12" cy="12" r="9.2" {...p}/><path d="m8 12.5 2.7 2.7L16 9.5" {...p}/></>,
    plus: <path d="M12 5v14M5 12h14" {...p}/>,
    sync: <><path d="M20 11a8 8 0 0 0-14-4.5L4 8M4 13a8 8 0 0 0 14 4.5L20 16" {...p}/><path d="M4 4v4h4M20 20v-4h-4" {...p}/></>,
    arrowR: <path d="M5 12h14M13 6l6 6-6 6" {...p}/>,
    arrowUp: <path d="M12 19V5M6 11l6-6 6 6" {...p}/>,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2.4" {...p}/><path d="M8 11V8a4 4 0 0 1 8 0v3" {...p}/></>,
    bell: <><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" {...p}/><path d="M10 19a2 2 0 0 0 4 0" {...p}/></>,
    settings: <><circle cx="12" cy="12" r="3" {...p}/><path d="M19 12a7 7 0 0 0-.1-1.3l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2.2-1.3L14 2h-4l-.4 2.5a7 7 0 0 0-2.2 1.3l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.3l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2.2 1.3L10 22h4l.4-2.5a7 7 0 0 0 2.2-1.3l2.3 1 2-3.4-2-1.5A7 7 0 0 0 19 12Z" {...p}/></>,
    logout: <><path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" {...p}/><path d="M17 8l4 4-4 4M21 12H9" {...p}/></>,
    card: <><rect x="3" y="5.5" width="18" height="13" rx="2.6" {...p}/><path d="M3 9.5h18M7 14.5h4" {...p}/></>,
    upload: <><path d="M12 16V4m-5 5 5-5 5 5" {...p}/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" {...p}/></>,
    doc: <><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" {...p}/><path d="M14 3v5h5M9 13h6M9 17h6" {...p}/></>,
    chart: <><path d="M4 20V4M4 20h16" {...p}/><rect x="7" y="11" width="3" height="6" rx="1" fill={color} stroke="none"/><rect x="12" y="7" width="3" height="10" rx="1" fill={color} stroke="none"/><rect x="17" y="13" width="3" height="4" rx="1" fill={color} stroke="none"/></>,
    flame: <><path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-.8-.3-1.4-.5-2 2 1.4 3.5 3.6 3.5 6.2A5 5 0 0 1 7 14.5C7 10 11 8 12 3Z" {...p} fill={fill}/></>,
    clock: <><circle cx="12" cy="12" r="9" {...p}/><path d="M12 7v5l3.5 2" {...p}/></>,
    target: <><circle cx="12" cy="12" r="9" {...p}/><circle cx="12" cy="12" r="5" {...p}/><circle cx="12" cy="12" r="1.4" fill={color} stroke="none"/></>,
    trophy: <><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" {...p}/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3M9 20h6M12 13v4" {...p}/></>,
    watch: <><rect x="7" y="6" width="10" height="12" rx="3" {...p}/><path d="M9 6l.6-3h4.8L15 6M9 18l.6 3h4.8l.6-3" {...p}/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2.4" {...p}/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" {...p}/></>,
    shield: <><path d="M12 3 5 6v5c0 4.3 3 7.4 7 9 4-1.6 7-4.7 7-9V6l-7-3Z" {...p}/><path d="m9 12 2 2 4-4" {...p}/></>,
    search: <><circle cx="11" cy="11" r="6.5" {...p}/><path d="m16 16 4 4" {...p}/></>,
    x: <path d="M6 6l12 12M18 6 6 18" {...p}/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2.4" {...p}/><path d="m3.5 7 8.5 6 8.5-6" {...p}/></>,
    star: <path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.5l1.1-6L3.4 9.3l6-.8Z" {...p} fill={fill}/>,
    info: <><circle cx="12" cy="12" r="9" {...p}/><path d="M12 11v5M12 8h.01" {...p}/></>,
    download: <><path d="M12 4v11m-5-4 5 4 5-4" {...p}/><path d="M5 20h14" {...p}/></>,
    building: <><rect x="5" y="3" width="14" height="18" rx="1.6" {...p}/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" {...p}/></>,
    users: <><circle cx="9" cy="8" r="3" {...p}/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" {...p}/><path d="M16 5.5a3 3 0 0 1 0 5.5M21 19c0-2.4-1.4-3.8-3.5-4.5" {...p}/></>,
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2.6" {...p}/><path d="M3 10h18M16 14h2" {...p}/></>,
    heart: <path d="M12 20s-7.5-4.6-8.8-9.2C2.3 7.6 4.3 5 7.1 5c1.7 0 3.1.9 4 2.2C12 5.9 13.4 5 15.1 5c2.8 0 4.8 2.6 3.9 5.8C19.5 15.4 12 20 12 20Z" {...p} fill={fill}/>,
    mapPin: <><path d="M19 10c0 5.4-7 11-7 11S5 15.4 5 10a7 7 0 1 1 14 0Z" {...p}/><circle cx="12" cy="10" r="2.3" {...p}/></>,
    play: <path d="M8 5.5v13l11-6.5Z" fill={color} stroke="none"/>,
    filter: <><path d="M4 6h16M7 12h10M10 18h4" {...p}/></>,
    calendar: <><rect x="4" y="5" width="16" height="15" rx="2.4" {...p}/><path d="M8 3v4M16 3v4M4 10h16" {...p}/></>,
    award: <><circle cx="12" cy="8" r="5" {...p}/><path d="m9 12-1.3 8L12 17l4.3 3-1.3-8" {...p}/></>,
    route: <><circle cx="5" cy="6" r="2" {...p}/><circle cx="19" cy="18" r="2" {...p}/><path d="M7 6h3a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8" {...p}/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block', flexShrink: 0, ...style }}>
      {paths[name] || null}
    </svg>
  );
}

/* The credit currency mark — a spark coin */
function Credit({ size = 18, tone = 'blue' }) {
  const grad = tone === 'white';
  const id = 'cg' + Math.round(size);
  return (
    <span className="credit-mark" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={grad ? '#ffffff' : '#dfff88'}/>
            <stop offset="1" stopColor={grad ? '#f1ffd0' : '#7dbd23'}/>
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" fill={`url(#${id})`}/>
        <circle cx="12" cy="12" r="11" fill="none" stroke={grad ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.35)'} strokeWidth="1"/>
        <path d="M13 5 7.5 13H11l-.8 6 5.8-8.2H12.3z" fill={grad ? '#071005' : '#071005'}/>
      </svg>
    </span>
  );
}

/* number + credit mark inline */
function CreditAmt({ value, size = 18, weight = 700, tone = 'blue', textColor, gap = 5 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap }}>
      <Credit size={size} tone={tone} />
      <span className="num" style={{ fontWeight: weight, color: textColor }}>{value.toLocaleString()}</span>
    </span>
  );
}

Object.assign(window, { Icon, Credit, CreditAmt });
