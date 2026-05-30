/* partner.jsx — partner/brand app: dashboard, bulk upload, billing → window */
const { Icon: P_Icon, Credit: P_Credit, Avatar: P_Avatar } = window;

function PartnerApp({ store, actions, toast }) {
  const [tab, setTab] = React.useState('dash');
  const p = store.partner;
  return (
    <div className="app-shell">
      {tab === 'dash' && <PartnerDash p={p} setTab={setTab} />}
      {tab === 'upload' && <PartnerUpload p={p} actions={actions} toast={toast} />}
      {tab === 'billing' && <PartnerBilling p={p} actions={actions} />}
      <PartnerTabs tab={tab} setTab={setTab} />
      <window.Toast msg={null} />
    </div>
  );
}

function PartnerTabs({ tab, setTab }) {
  const items = [
    { id: 'dash', label: 'Dashboard', icon: 'chart' },
    { id: 'upload', label: 'Upload', icon: 'upload' },
    { id: 'billing', label: 'Account', icon: 'building' },
  ];
  return (
    <nav className="tabbar">
      {items.map(it => (
        <button key={it.id} className={'tab' + (tab === it.id ? ' active' : '')} onClick={() => setTab(it.id)}>
          <P_Icon name={it.icon} size={24} sw={tab === it.id ? 2.3 : 2} />
          <span>{it.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ---------- Dashboard ---------- */
function PartnerDash({ p, setTab }) {
  const M = window.M2E;
  const rate = Math.round((p.redeemed / p.issued) * 100);
  const weekly = [42, 58, 35, 71, 64, 88, 53];
  const wmax = Math.max(...weekly);
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const budgetPct = Math.round((p.budgetUsed / p.budgetMonthly) * 100);
  const budgetLeft = p.budgetMonthly - p.budgetUsed;

  return (
    <div className="screen scroll-pad fade-in">
      <div className="appbar">
        <div>
          <div className="sub">{p.company}</div>
          <h1>Dashboard</h1>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 13, background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{p.seatsGym}</div>
      </div>

      <div className="pad">
        <div className="card partner-hero">
          <div className="partner-hero-main">
            <div className="partner-brand-badge">{p.seatsGym}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, opacity: .78, fontWeight: 600 }}>Active reward program</div>
              <div style={{ fontWeight: 700, fontSize: 21, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.company}</div>
            </div>
          </div>
          <div className="partner-hero-stats">
            <div className="partner-hero-stat">
              <div style={{ fontSize: 12, opacity: .75, fontWeight: 600 }}>Budget left</div>
              <div className="num" style={{ fontSize: 22, fontWeight: 700, marginTop: 3 }}>{M.fmt$(budgetLeft)}</div>
            </div>
            <div className="partner-hero-stat">
              <div style={{ fontSize: 12, opacity: .75, fontWeight: 600 }}>Redemption</div>
              <div className="num" style={{ fontSize: 22, fontWeight: 700, marginTop: 3 }}>{rate}%</div>
            </div>
          </div>
          <button className="partner-hero-action" onClick={() => setTab('upload')}>
            <P_Icon name="upload" size={18} color="var(--blue-600)" /> Upload gym card codes
          </button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="pad" style={{ marginTop: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <KPI icon="gift" value={p.issued.toLocaleString()} label="Gym cards issued" color="var(--lime)" trend="+12% this month" />
          <KPI icon="checkCircle" value={p.redeemed.toLocaleString()} label="Cards redeemed" color="#15b36b" trend="+8% this month" />
          <KPI icon="target" value={rate + '%'} label="Redemption rate" color="var(--violet)" trend="Above avg" />
          <KPI icon="wallet" value={p.inventory} label="Codes in stock" color={p.inventory < 25 ? '#e8932a' : '#0ea5b7'} trend={p.inventory < 25 ? 'Low — top up' : 'Healthy'} warn={p.inventory < 25} />
        </div>
      </div>

      {/* weekly chart */}
      <div className="pad">
        <div className="card card-pad">
          <div className="between" style={{ marginBottom: 16 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Cards issued</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>Last 7 days</div>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--green-bg)', color: 'var(--green)', padding: '5px 11px', borderRadius: 99, fontSize: 12.5, fontWeight: 700 }}>
              <P_Icon name="arrowUp" size={13} color="var(--green)" /> {weekly.reduce((a, b) => a + b, 0)} total
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 130, padding: '0 2px' }}>
            {weekly.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: '100%', height: 100 * (v / wmax), borderRadius: 8, background: i === 5 ? 'linear-gradient(180deg,#3b74ff,#1641c4)' : 'var(--blue-100)', transition: 'height .6s' }} />
                <span style={{ fontSize: 11.5, color: 'var(--ink-3)', fontWeight: 600 }}>{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* budget */}
      <div className="pad">
        <div className="card card-pad">
          <div className="between">
            <div style={{ fontWeight: 700, fontSize: 15 }}>Monthly budget</div>
            <span className="num" style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--ink-3)' }}>{M.fmt$(p.budgetUsed)} / {M.fmt$(p.budgetMonthly)}</span>
          </div>
          <div style={{ height: 9, borderRadius: 99, background: 'var(--bg)', overflow: 'hidden', marginTop: 12 }}>
            <div style={{ height: '100%', width: budgetPct + '%', borderRadius: 99, background: budgetPct > 85 ? 'var(--amber)' : 'linear-gradient(90deg,#3b74ff,#1641c4)' }} />
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 8 }}>{M.fmt$(p.budgetMonthly - p.budgetUsed)} remaining · resets in 9 days</div>
        </div>
      </div>

      <div className="pad">
        <window.SectionHead title="Audience demographics" />
        <div className="card card-pad">
          <AudienceBlock title="Age mix" rows={p.audience.age} />
          <div className="divider" style={{ margin: '16px 0' }} />
          <AudienceBlock title="Region" rows={p.audience.region} />
          <div className="divider" style={{ margin: '16px 0' }} />
          <AudienceBlock title="Activity type" rows={p.audience.activity} />
        </div>
      </div>

      {/* recent */}
      <div className="pad">
        <window.SectionHead title="Recent redemptions" />
        <div className="card" style={{ padding: '4px 16px' }}>
          {p.recent.map(r => (
            <div key={r.id} className="row">
              <div style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: r.status === 'redeemed' ? 'var(--green-bg)' : 'var(--blue-50)', color: r.status === 'redeemed' ? 'var(--green)' : 'var(--blue-600)' }}>
                <P_Icon name={r.status === 'redeemed' ? 'checkCircle' : 'gift'} size={19} color={r.status === 'redeemed' ? 'var(--green)' : 'var(--blue-600)'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>${r.value} card {r.status}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>@{r.user} · {M.fmtDate(r.date)}</div>
              </div>
              <span className="pill-tag" style={{ background: r.status === 'redeemed' ? 'var(--green-bg)' : 'var(--blue-50)', color: r.status === 'redeemed' ? 'var(--green)' : 'var(--blue-600)' }}>{r.status}</span>
            </div>
          ))}
        </div>
        <button className="btn btn-ghost" style={{ marginTop: 14 }} onClick={() => setTab('upload')}>
          <P_Icon name="upload" size={19} color="var(--blue-600)" /> Upload more codes
        </button>
      </div>
    </div>
  );
}

function KPI({ icon, value, label, color, trend, warn }) {
  return (
    <div className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      <div className="between">
        <div style={{ width: 34, height: 34, borderRadius: 10, background: color + '16', color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <P_Icon name={icon} size={19} color={color} />
        </div>
      </div>
      <div className="num" style={{ fontSize: 25, fontWeight: 700, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 11.5, fontWeight: 600, color: warn ? 'var(--amber)' : color }}>{trend}</div>
    </div>
  );
}

function AudienceBlock({ title, rows }) {
  const max = Math.max(...rows.map(r => r.value), 1);
  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 11 }}>{title}</div>
      <div className="audience-bars">
        {rows.map(r => (
          <div className="audience-line" key={r.label}>
            <span>{r.label}</span>
            <div className="bar"><span style={{ width: `${Math.max(8, (r.value / max) * 100)}%` }} /></div>
            <span className="num" style={{ textAlign: 'right', color: '#fff' }}>{r.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Bulk upload ---------- */
function PartnerUpload({ p, actions, toast }) {
  const [text, setText] = React.useState('');
  const [done, setDone] = React.useState(null);
  const lines = text.split(/[\n,\s]+/).map(s => s.trim()).filter(Boolean);
  const valid = lines.filter(l => /^[A-Za-z0-9-]{8,}$/.test(l));

  const genSample = () => {
    const arr = Array.from({ length: 20 }, () => window.M2E.genCode(p.seatsGym));
    setText(arr.join('\n'));
  };
  const upload = () => {
    actions.setPartner({ inventory: p.inventory + valid.length, issued: p.issued });
    setDone(valid.length);
    setText('');
    toast && toast(`${valid.length} codes added to inventory`);
    setTimeout(() => setDone(null), 4000);
  };

  return (
    <div className="screen scroll-pad fade-in">
      <div className="appbar"><div><div className="sub">{p.seatsGym} gym cards</div><h1>Upload codes</h1></div></div>

      <div className="pad">
        <div className="card card-pad between" style={{ padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--blue-50)', color: 'var(--blue-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <P_Icon name="wallet" size={22} color="var(--blue-600)" />
            </div>
            <div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>Current inventory</div>
              <div className="num" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>{p.inventory} <span style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500 }}>codes</span></div>
            </div>
          </div>
          {p.inventory < 25 && <span className="pill-tag" style={{ background: '#fdf0dd', color: 'var(--amber)' }}>Low stock</span>}
        </div>
      </div>

      <div className="pad" style={{ marginTop: 6 }}>
        <div className="card card-pad">
          <div className="between" style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Paste gym card codes</div>
            <button onClick={genSample} style={{ border: 'none', background: 'var(--blue-50)', color: 'var(--blue-600)', fontWeight: 600, fontSize: 12.5, padding: '6px 12px', borderRadius: 9, cursor: 'pointer', fontFamily: 'var(--font)' }}>Generate sample</button>
          </div>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder={"One code per line, e.g.\nEQUI-A1B2-C3D4-E5F6\nEQUI-G7H8-J9K0-L1M2"}
            style={{ width: '100%', minHeight: 150, border: '1.5px solid var(--line)', borderRadius: 14, padding: 14, fontFamily: 'var(--mono)', fontSize: 13.5, color: 'var(--ink)', resize: 'vertical', outline: 'none', lineHeight: 1.7 }}
            onFocus={e => e.target.style.borderColor = 'var(--blue-500)'} onBlur={e => e.target.style.borderColor = 'var(--line)'} />
          <div className="between" style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', gap: 16, fontSize: 13, fontWeight: 600 }}>
              <span style={{ color: 'var(--ink-2)' }}><span className="num">{lines.length}</span> detected</span>
              <span style={{ color: 'var(--green)' }}><span className="num">{valid.length}</span> valid</span>
              {lines.length - valid.length > 0 && <span style={{ color: 'var(--red)' }}><span className="num">{lines.length - valid.length}</span> invalid</span>}
            </div>
          </div>
        </div>

        <button className="btn btn-primary" style={{ marginTop: 16 }} disabled={valid.length === 0} onClick={upload}>
          <P_Icon name="upload" size={19} color="#fff" /> Upload {valid.length || ''} {valid.length === 1 ? 'code' : 'codes'}
        </button>

        {done !== null && (
          <div style={{ background: 'var(--green-bg)', borderRadius: 16, padding: '14px 16px', marginTop: 14, display: 'flex', gap: 11, alignItems: 'center' }}>
            <P_Icon name="checkCircle" size={22} color="var(--green)" />
            <div style={{ fontSize: 13.5, color: '#0b7a4a', fontWeight: 600 }}>{done} codes uploaded successfully and added to your live inventory.</div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 16, padding: '0 4px' }}>
          <P_Icon name="info" size={16} color="var(--ink-4)" style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ fontSize: 12, color: 'var(--ink-4)', fontWeight: 500, lineHeight: 1.55 }}>Gym card codes are encrypted at rest and released to members automatically as they redeem. Accepted formats: CSV, TXT, or pasted text.</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Billing / account ---------- */
function PartnerBilling({ p, actions }) {
  const M = window.M2E;
  const features = ['Up to 10,000 gym cards / month', 'Real-time redemption analytics', 'Bulk code upload & API', 'Priority partner support'];
  const invoices = [
    { id: 'INV-2043', date: M.daysAgo(4, 9, 0), amt: 499 },
    { id: 'INV-1987', date: M.daysAgo(34, 9, 0), amt: 499 },
    { id: 'INV-1931', date: M.daysAgo(64, 9, 0), amt: 499 },
  ];
  return (
    <div className="screen scroll-pad fade-in">
      <div className="appbar"><h1>Account</h1></div>

      <div className="pad">
        <div className="card card-pad" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{p.seatsGym}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{p.company}</div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.email}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 7, background: 'var(--blue-600)', color: '#fff', padding: '3px 11px', borderRadius: 99, fontSize: 11.5, fontWeight: 700 }}>
              <P_Icon name="star" size={12} color="#fff" fill="#fff" /> {p.plan} plan
            </div>
          </div>
        </div>
      </div>

      {/* plan card */}
      <div className="pad">
        <window.SectionHead title="Your plan" />
        <div className="card card-pad">
          <div className="between">
            <div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{p.plan}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500 }}>Billed monthly</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="num" style={{ fontSize: 26, fontWeight: 700 }}>$499</span>
              <span style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500 }}>/mo</span>
            </div>
          </div>
          <div className="divider" style={{ margin: '14px 0' }} />
          <div className="stack" style={{ gap: 10 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--ink-2)', fontWeight: 500 }}>
                <P_Icon name="check" size={17} color="var(--green)" sw={2.6} /> {f}
              </div>
            ))}
          </div>
          <button className="btn btn-line" style={{ marginTop: 16 }}>Manage plan</button>
        </div>
      </div>

      {/* payment method */}
      <div className="pad">
        <window.SectionHead title="Payment method" />
        <div className="card card-pad between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 30, borderRadius: 7, background: 'linear-gradient(135deg,#1d56e8,#102a8f)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <P_Icon name="card" size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>Visa •••• 8842</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>Expires 09 / 27</div>
            </div>
          </div>
          <span style={{ fontSize: 13, color: 'var(--blue-600)', fontWeight: 600 }}>Edit</span>
        </div>
      </div>

      {/* invoices */}
      <div className="pad">
        <window.SectionHead title="Invoices" />
        <div className="card" style={{ padding: '4px 16px' }}>
          {invoices.map(inv => (
            <div key={inv.id} className="row">
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <P_Icon name="doc" size={18} color="var(--ink-2)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5 }}>{inv.id}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500 }}>{M.fmtDate(inv.date).split(' · ')[0]}</div>
              </div>
              <span className="num" style={{ fontWeight: 600, fontSize: 14 }}>{M.fmt$(inv.amt)}</span>
              <button style={{ border: 'none', background: 'none', cursor: 'pointer', marginLeft: 10, color: 'var(--blue-600)' }}><P_Icon name="download" size={19} color="var(--blue-600)" /></button>
            </div>
          ))}
        </div>
      </div>

      <div className="pad" style={{ marginTop: 14 }}>
        <button className="btn btn-line" onClick={actions.logout} style={{ color: 'var(--red)' }}>
          <P_Icon name="logout" size={19} color="var(--red)" /> Log out
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { PartnerApp });
