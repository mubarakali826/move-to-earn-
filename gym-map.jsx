/* gym-map.jsx — Gym map: realistic SVG city map + expandable + gym list */
const { Icon: GM_Icon } = window;

/* Map pin: tip at (cx,cy), circle centred at (cx, cy-r) */
function GymPin({ cx, cy, r, fill, inner }) {
  const d = 'M ' + cx + ' ' + cy +
    ' L ' + (cx - r*0.72) + ' ' + (cy - r*0.32) +
    ' A ' + r + ' ' + r + ' 0 1 1 ' + (cx + r*0.72) + ' ' + (cy - r*0.32) + ' Z';
  return (
    <g>
      <ellipse cx={cx + 1.5} cy={cy + 3} rx={r * 0.62} ry={r * 0.22} fill="rgba(0,0,0,.5)" />
      <path d={d} fill={fill} stroke="rgba(0,0,0,.45)" strokeWidth="1.5" strokeLinejoin="round" />
      {inner === 'bolt' && (
        <text x={cx} y={cy - r + 4.5} textAnchor="middle" fontSize="10" fill="#071005" fontWeight="900">
          {'⚡'}
        </text>
      )}
      {inner === 'dot' && (
        <circle cx={cx} cy={cy - r} r="3.5" fill="rgba(255,255,255,.45)" />
      )}
    </g>
  );
}

function GymMap({ store, setTab }) {
  const M = window.M2E;
  const [partnerOnly, setPartnerOnly] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [expanded, setExpanded] = React.useState(false);

  const allLocs = partnerOnly ? M.GYM_LOCATIONS.filter(l => l.isPartner) : M.GYM_LOCATIONS;
  const sorted  = [...allLocs].sort((a, b) => a.distanceKm - b.distanceKm);
  const mapH    = expanded ? 420 : 248;

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>

      {/* ── header ── */}
      <div className="appbar">
        <div>
          <h1 style={{ fontSize: 26 }}>Gym Map</h1>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', fontWeight: 500, marginTop: 2 }}>
            {allLocs.length} gyms near you
          </div>
        </div>
        <button onClick={() => setPartnerOnly(p => !p)}
          style={{ border: '1px solid ' + (partnerOnly ? 'transparent' : 'rgba(200,255,89,.25)'),
            cursor: 'pointer', borderRadius: 12, padding: '8px 14px',
            fontFamily: 'var(--font)', fontWeight: 700, fontSize: 12.5,
            display: 'flex', alignItems: 'center', gap: 6,
            background: partnerOnly ? 'var(--lime)' : 'rgba(200,255,89,.08)',
            color: partnerOnly ? '#071005' : 'var(--lime)' }}>
          <GM_Icon name="star" size={14} color={partnerOnly ? '#071005' : 'var(--lime)'}
            fill={partnerOnly ? '#071005' : 'none'} />
          Partners
        </button>
      </div>

      {/* ── map container ── */}
      <div className="pad">
        <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden',
          height: mapH, transition: 'height .45s cubic-bezier(.4,0,.2,1)',
          boxShadow: '0 20px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.06)' }}>

          <svg viewBox="0 0 360 420" width="100%" height="100%"
            preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>

            {/* === base === */}
            <rect width="360" height="420" fill="#0d1117" />

            {/* === water — river left === */}
            <path d="M -4 75 C 14 88,32 108,26 138 C 20 165,8 172,16 198
                      C 24 218,52 222,56 252 C 60 278,44 293,-4 308 Z"
              fill="#0a1f38" />
            <path d="M -4 75 C 14 88,32 108,26 138 C 20 165,8 172,16 198
                      C 24 218,52 222,56 252 C 60 278,44 293,-4 308 Z"
              fill="none" stroke="#112540" strokeWidth="2" />

            {/* === park top-right === */}
            <path d="M 242 0 Q 298 0,342 18 Q 362 44,358 86 Q 348 115,306 118
                      Q 264 120,246 94 Q 232 66,244 34 Z"
              fill="#0b1d0d" />
            <path d="M 242 0 Q 298 0,342 18 Q 362 44,358 86 Q 348 115,306 118
                      Q 264 120,246 94 Q 232 66,244 34 Z"
              fill="none" stroke="#122414" strokeWidth="1.5" />
            {[[272,28],[296,44],[320,28],[306,70],[278,60],[258,54],[338,58],[330,90]].map(([px,py],i) =>
              <circle key={i} cx={px} cy={py} r="5.5" fill="#0f2712" />)}
            <text x="295" y="88" textAnchor="middle" fontSize="7.5"
              fill="#1c4020" fontWeight="700" letterSpacing="1">GREENPARK</text>

            {/* === small park south === */}
            <path d="M 82 370 Q 116 354,150 368 Q 158 396,128 415 Q 96 418,80 400 Z"
              fill="#0b1d0d" />

            {/* === buildings === */}
            {[
              [66,8,36,26],[112,8,44,26],[168,8,40,26],
              [66,48,36,24],[112,48,30,24],[152,48,36,24],
              [60,88,36,22],[106,88,28,22],[144,88,36,22],
              [60,126,34,22],[104,126,32,22],[146,126,30,22],
              [196,8,38,26],[246,8,30,22],[282,8,42,26],
              [196,48,36,24],[244,48,26,24],[278,48,38,24],
              [196,130,36,22],[238,128,28,22],[274,128,40,22],[322,128,28,22],
              [66,176,38,26],[114,176,32,26],[156,176,38,26],
              [196,176,36,26],[242,176,28,26],[278,176,42,26],[328,176,26,26],
              [66,222,36,26],[112,222,40,26],[162,222,36,26],
              [198,222,34,26],[242,222,30,26],[280,222,42,26],[330,222,24,26],
              [66,268,34,28],[110,268,38,28],[158,268,36,28],
              [200,268,36,28],[246,268,30,28],[284,268,40,28],
              [66,316,36,26],[112,316,40,26],[162,316,34,26],
              [202,316,36,26],[246,316,30,26],[284,316,42,26],[334,316,22,26],
              [66,362,36,28],[112,362,40,28],[162,362,34,28],
              [202,362,36,28],[246,362,32,28],[286,362,40,28],
            ].map(([x,y,w,h],i) =>
              <rect key={i} x={x} y={y} width={w} height={h} rx="2.5" fill="#161c28" />
            )}

            {/* === secondary streets === */}
            {[44,100,156,262,316,374].map(y =>
              <line key={'sh'+y} x1="0" y1={y} x2="360" y2={y} stroke="#1c2438" strokeWidth="5" />)}
            {[58,100,144,228,272,318].map(x =>
              <line key={'sv'+x} x1={x} y1="0" x2={x} y2="420" stroke="#1c2438" strokeWidth="5" />)}

            {/* === major roads === */}
            {/* Main Street y=210 */}
            <line x1="0" y1="210" x2="360" y2="210" stroke="#24344e" strokeWidth="13" />
            <line x1="0" y1="210" x2="360" y2="210" stroke="#1a2640" strokeWidth="10" />
            <line x1="0" y1="210" x2="360" y2="210"
              stroke="rgba(255,255,120,.05)" strokeWidth="1" strokeDasharray="14,9" />

            {/* Oak Avenue y=42 */}
            <line x1="60" y1="42" x2="360" y2="42" stroke="#1e2c45" strokeWidth="9" />
            <line x1="60" y1="42" x2="360" y2="42" stroke="#18203a" strokeWidth="7" />

            {/* Park Blvd y=350 */}
            <line x1="0" y1="350" x2="360" y2="350" stroke="#1e2c45" strokeWidth="9" />
            <line x1="0" y1="350" x2="360" y2="350" stroke="#18203a" strokeWidth="7" />

            {/* Central Ave x=180 */}
            <line x1="180" y1="0" x2="180" y2="420" stroke="#24344e" strokeWidth="13" />
            <line x1="180" y1="0" x2="180" y2="420" stroke="#1a2640" strokeWidth="10" />
            <line x1="180" y1="0" x2="180" y2="420"
              stroke="rgba(255,255,120,.05)" strokeWidth="1" strokeDasharray="14,9" />

            {/* West St x=82 */}
            <line x1="82" y1="0" x2="82" y2="420" stroke="#1e2c45" strokeWidth="8" />
            <line x1="82" y1="0" x2="82" y2="420" stroke="#18203a" strokeWidth="6" />

            {/* East Rd x=278 */}
            <line x1="278" y1="0" x2="278" y2="420" stroke="#1e2c45" strokeWidth="8" />
            <line x1="278" y1="0" x2="278" y2="420" stroke="#18203a" strokeWidth="6" />

            {/* Fitness Lane diagonal */}
            <line x1="308" y1="0" x2="80" y2="420" stroke="#1c2438" strokeWidth="5" />
            <line x1="308" y1="0" x2="80" y2="420" stroke="#171e30" strokeWidth="3.5" />

            {/* === road labels === */}
            <text x="88" y="207" fontSize="7.5" fill="#4a6280" fontWeight="700" letterSpacing="0.5">MAIN STREET</text>
            <text x="183" y="105" fontSize="7" fill="#4a6280" fontWeight="700" letterSpacing="0.5"
              transform="rotate(90,183,105)">CENTRAL AVE</text>
            <text x="85" y="125" fontSize="6.5" fill="#324a62" fontWeight="600" letterSpacing="0.5"
              transform="rotate(90,85,125)">WEST ST</text>
            <text x="281" y="155" fontSize="6.5" fill="#324a62" fontWeight="600" letterSpacing="0.5"
              transform="rotate(90,281,155)">EAST RD</text>
            <text x="60" y="346" fontSize="6.5" fill="#324a62" fontWeight="600" letterSpacing="0.5">PARK BLVD</text>
            <text x="192" y="39" fontSize="6" fill="#324a62" fontWeight="600" letterSpacing="0.5">OAK AVE</text>

            {/* === accuracy rings === */}
            <circle cx="180" cy="210" r="72" fill="none"
              stroke="rgba(84,217,255,.06)" strokeWidth="1" strokeDasharray="4,6" />
            <circle cx="180" cy="210" r="148" fill="none"
              stroke="rgba(84,217,255,.03)" strokeWidth="1" strokeDasharray="4,6" />

            {/* === gym pins === */}
            {allLocs.map(loc => {
              const cx    = (loc.x / 100) * 360;
              const cy    = (loc.y / 100) * 420;
              const isSel = selected && selected.id === loc.id;
              const r     = isSel ? 15 : (loc.isPartner ? 13 : 11);
              const fill  = loc.isPartner ? '#c8ff59' : (isSel ? '#a0b4c8' : '#4a5c70');
              return (
                <g key={loc.id} onClick={() => setSelected(isSel ? null : loc)}
                  style={{ cursor: 'pointer' }}>
                  {loc.isPartner && (
                    <circle cx={cx} cy={cy - r} r={isSel ? r * 1.8 : r * 1.4}
                      fill={isSel ? 'rgba(200,255,89,.22)' : 'rgba(200,255,89,.1)'} />
                  )}
                  <GymPin cx={cx} cy={cy} r={r} fill={fill}
                    inner={loc.isPartner ? 'bolt' : 'dot'} />
                  {isSel && (
                    <circle cx={cx} cy={cy - r} r={r + 5}
                      fill="none"
                      stroke={loc.isPartner ? '#c8ff59' : '#88aacc'}
                      strokeWidth="1.5" strokeDasharray="4,3" opacity="0.7" />
                  )}
                </g>
              );
            })}

            {/* === user dot === */}
            <circle cx="180" cy="210" r="26" fill="rgba(84,217,255,.08)" />
            <circle cx="180" cy="210" r="15" fill="rgba(84,217,255,.16)" />
            <ellipse cx="181.5" cy="214" rx="8" ry="3.5" fill="rgba(0,0,0,.55)" />
            <circle cx="180" cy="210" r="8.5" fill="#54d9ff" />
            <circle cx="180" cy="210" r="5"   fill="rgba(255,255,255,.92)" />
            <circle cx="178.5" cy="208.5" r="1.8" fill="rgba(255,255,255,.5)" />
            <rect x="161" y="222" width="38" height="15" rx="7.5"
              fill="rgba(4,10,20,.88)" stroke="rgba(84,217,255,.55)" strokeWidth="1" />
            <text x="180" y="233" textAnchor="middle" fontSize="8.5"
              fill="#54d9ff" fontWeight="800">You</text>
          </svg>

          {/* legend */}
          <div style={{ position: 'absolute', bottom: 12, left: 12,
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(4,8,16,.92)', borderRadius: 10,
            padding: '7px 11px', border: '1px solid rgba(255,255,255,.1)',
            backdropFilter: 'blur(12px)' }}>
            <MapLegendPin color="#c8ff59" label="Partner" />
            <div style={{ width: 1, background: 'rgba(255,255,255,.12)', height: 14 }} />
            <MapLegendPin color="#4a5c70" label="Gym" />
            <div style={{ width: 1, background: 'rgba(255,255,255,.12)', height: 14 }} />
            <MapLegendDot color="#54d9ff" label="You" />
          </div>

          {/* expand / collapse */}
          <button onClick={() => setExpanded(e => !e)}
            style={{ position: 'absolute', bottom: 12, right: 12,
              border: '1px solid rgba(255,255,255,.1)', cursor: 'pointer', borderRadius: 10,
              background: 'rgba(4,8,16,.92)', backdropFilter: 'blur(12px)',
              width: 36, height: 36, display: 'flex', alignItems: 'center',
              justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              {expanded
                ? <path d="M3 10 L8 5 L13 10" stroke="rgba(200,255,89,.85)"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                : <path d="M3 6 L8 11 L13 6" stroke="rgba(200,255,89,.85)"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
          </button>
        </div>
      </div>

      {/* selected gym detail */}
      {selected && (
        <GymDetailCard loc={selected} onClose={() => setSelected(null)} setTab={setTab} />
      )}

      {/* gym list */}
      <div className="pad">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          margin: '22px 0 14px' }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>Nearby gyms</h3>
          <span style={{ fontSize: 13, color: 'var(--ink-2)', fontWeight: 600 }}>
            {sorted.length} found
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {sorted.map(loc => {
            const gym    = M.GYMS.find(g => g.id === loc.gymId);
            if (!gym) return null;
            const isSel  = selected && selected.id === loc.id;
            const minT   = Math.min(...gym.tiles);
            return (
              <button key={loc.id} onClick={() => setSelected(isSel ? null : loc)}
                style={{ width: '100%', cursor: 'pointer', textAlign: 'left',
                  fontFamily: 'var(--font)', padding: '14px 16px', borderRadius: 18,
                  display: 'flex', alignItems: 'center', gap: 14,
                  background: isSel ? 'rgba(200,255,89,.07)' : 'rgba(255,255,255,.04)',
                  border: '1.5px solid ' + (isSel
                    ? 'rgba(200,255,89,.4)'
                    : 'rgba(255,255,255,.08)'),
                  boxShadow: isSel ? '0 0 0 3px rgba(200,255,89,.1)' : 'none' }}>

                {/* gym badge */}
                <div style={{ width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                  background: gym.bg, color: gym.fg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: 10, textAlign: 'center', lineHeight: 1.2,
                  padding: '0 4px', boxShadow: '0 4px 12px rgba(0,0,0,.35)' }}>
                  {gym.name}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
                    marginBottom: 3 }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: '#eef2ff' }}>
                      {loc.name}
                    </span>
                    {loc.isPartner && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3,
                        background: 'rgba(200,255,89,.14)', color: '#c8ff59',
                        fontSize: 10.5, fontWeight: 800, padding: '2px 8px', borderRadius: 99,
                        border: '1px solid rgba(200,255,89,.28)', whiteSpace: 'nowrap' }}>
                        {'⚡'} Partner
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: '#7d90aa', fontWeight: 500 }}>
                    {loc.address}
                  </div>
                  {loc.isPartner
                    ? <div style={{ fontSize: 12, color: '#c8ff59', fontWeight: 600, marginTop: 4 }}>
                        Cards from ${minT} {'·'} use credits
                      </div>
                    : <div style={{ fontSize: 12, color: '#4e6070', fontWeight: 500, marginTop: 4 }}>
                        {gym.cat}
                      </div>}
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="num"
                    style={{ fontSize: 18, fontWeight: 700, color: '#eef2ff', lineHeight: 1 }}>
                    {loc.distanceKm}
                  </div>
                  <div style={{ fontSize: 10.5, color: '#5a6e82', fontWeight: 600, marginTop: 2 }}>
                    km
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MapLegendPin({ color, label }) {
  const r = 5;
  const d = 'M 5 12 L ' + (5 - r*0.72) + ' ' + (12 - r*0.32) +
    ' A ' + r + ' ' + r + ' 0 1 1 ' + (5 + r*0.72) + ' ' + (12 - r*0.32) + ' Z';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <svg width="10" height="13" viewBox="0 0 10 13">
        <path d={d} fill={color} />
      </svg>
      <span style={{ fontSize: 11, fontWeight: 600, color: '#8090a8' }}>{label}</span>
    </div>
  );
}

function MapLegendDot({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <div style={{ width: 10, height: 10, borderRadius: '50%', background: color,
        flexShrink: 0 }} />
      <span style={{ fontSize: 11, fontWeight: 600, color: '#8090a8' }}>{label}</span>
    </div>
  );
}

function GymDetailCard({ loc, onClose, setTab }) {
  const M   = window.M2E;
  const gym = M.GYMS.find(g => g.id === loc.gymId);
  if (!gym) return null;
  const minT = Math.min(...gym.tiles);
  return (
    <div style={{ padding: '0 20px', marginTop: 10 }}>
      <div style={{ background: 'rgba(255,255,255,.055)',
        border: '1px solid rgba(255,255,255,.12)',
        borderRadius: 18, padding: '14px 16px',
        display: 'flex', gap: 14, alignItems: 'flex-start',
        boxShadow: '0 6px 24px rgba(0,0,0,.4)' }}>

        <div style={{ width: 54, height: 54, borderRadius: 14, flexShrink: 0,
          background: gym.bg, color: gym.fg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 10, textAlign: 'center', lineHeight: 1.2,
          padding: '0 4px', boxShadow: '0 4px 14px rgba(0,0,0,.35)' }}>
          {gym.name}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: 16, color: '#eef2ff' }}>{loc.name}</span>
            {loc.isPartner && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3,
                background: 'rgba(200,255,89,.14)', color: '#c8ff59',
                fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 99,
                border: '1px solid rgba(200,255,89,.28)' }}>
                {'⚡'} Partner
              </span>
            )}
          </div>
          <div style={{ fontSize: 12.5, color: '#7d90aa', fontWeight: 500, marginTop: 3 }}>
            {loc.address} {'·'} {loc.distanceKm} km away
          </div>
          <div style={{ fontSize: 12.5, color: '#5a6e82', fontWeight: 500, marginTop: 1 }}>
            {gym.cat}
          </div>
          {loc.isPartner && (
            <div style={{ fontSize: 12.5, color: '#c8ff59', fontWeight: 600, marginTop: 5 }}>
              Gym cards from ${minT} {'·'} redeem with credits
            </div>
          )}
        </div>

        <button onClick={onClose}
          style={{ border: 'none', background: 'rgba(255,255,255,.09)', borderRadius: 10,
            width: 32, height: 32, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <GM_Icon name="x" size={14} color="#8090a8" />
        </button>
      </div>

      {loc.isPartner && (
        <button onClick={() => setTab('store')}
          style={{ width: '100%', marginTop: 10, padding: '13px 0', borderRadius: 14,
            border: 'none', cursor: 'pointer', fontFamily: 'var(--font)',
            fontWeight: 700, fontSize: 15, background: 'var(--lime)', color: '#071005',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: '0 4px 20px rgba(200,255,89,.28)' }}>
          <GM_Icon name="gift" size={18} color="#071005" />
          View Gym Cards
        </button>
      )}
    </div>
  );
}

Object.assign(window, { GymMap });
