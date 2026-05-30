/* user-store.jsx — Rewards store, redeem flow, redeemed codes → window */
const { Icon: ST_Icon, Credit: ST_Credit, BrandTile, SectionHead } = window;

function Store({ store, actions, toast }) {
  const M = window.M2E;
  const [cat, setCat] = React.useState('All');
  const [q, setQ] = React.useState('');
  const [availability, setAvailability] = React.useState('all');
  const [sort, setSort] = React.useState('featured');
  const [active, setActive] = React.useState(null);     // brand being viewed
  const [view, setView] = React.useState('shop');        // 'shop' | 'mine'

  let brands = M.BRANDS;
  if (cat !== 'All') brands = brands.filter(b => b.cat === cat);
  if (q.trim()) brands = brands.filter(b => b.name.toLowerCase().includes(q.toLowerCase()));
  if (availability !== 'all') {
    brands = brands.filter(b => {
      const min = Math.min(...b.tiles) * M.CREDITS_PER_DOLLAR;
      return availability === 'ready' ? store.credits >= min : store.credits < min;
    });
  }
  brands = [...brands].sort((a, b) => {
    if (sort === 'low') return Math.min(...a.tiles) - Math.min(...b.tiles);
    if (sort === 'high') return Math.max(...b.tiles) - Math.max(...a.tiles);
    return 0;
  });

  return (
    <div className="screen scroll-pad fade-in" style={{ background: 'var(--bg)' }}>
      <div className="appbar">
        <div><h1>Rewards</h1><div className="sub">Spend credits on real gift cards</div></div>
      </div>

      {/* balance strip */}
      <div className="pad">
        <div className="card card-pad between" style={{ padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ST_Credit size={26} />
            <div>
              <div className="num" style={{ fontSize: 21, fontWeight: 700, lineHeight: 1 }}>{store.credits.toLocaleString()}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>≈ {M.fmt$(M.dollars(store.credits))} available</div>
            </div>
          </div>
          <div style={{ display: 'flex', background: 'rgba(255,255,255,.055)', borderRadius: 12, padding: 3, boxShadow: 'inset 0 0 0 1px var(--line)' }}>
            {[['shop', 'Shop'], ['mine', `Mine${store.redemptions.length ? ' · ' + store.redemptions.length : ''}`]].map(([k, l]) => (
              <button key={k} onClick={() => setView(k)} style={{ border: 'none', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13, padding: '7px 13px', borderRadius: 9,
                background: view === k ? 'var(--lime)' : 'transparent', color: view === k ? '#071005' : 'var(--ink-3)', boxShadow: view === k ? 'var(--shadow-blue)' : 'none' }}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      {view === 'mine' ? <MyRewards store={store} /> : (
        <>
          {/* search */}
          <div className="pad" style={{ marginTop: 14 }}>
            <div className="input-wrap">
              <span style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }}><ST_Icon name="search" size={19} /></span>
              <input className="input" value={q} onChange={e => setQ(e.target.value)} placeholder="Search brands" style={{ paddingLeft: 44, height: 48 }} />
            </div>
          </div>

          {/* categories */}
          <div className="chip-scroll" style={{ paddingTop: 14 }}>
            {M.CATS.map(c => (
              <button key={c} className={'chip' + (cat === c ? ' active' : '')} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          <div className="chip-scroll" style={{ paddingTop: 10 }}>
            {[
              ['all', 'All balances'],
              ['ready', 'Ready now'],
              ['topup', 'Top-up options'],
            ].map(([k, label]) => (
              <button key={k} className={'chip' + (availability === k ? ' active' : '')} onClick={() => setAvailability(k)}>
                <ST_Icon name={k === 'ready' ? 'check' : k === 'topup' ? 'card' : 'filter'} size={14} /> {label}
              </button>
            ))}
          </div>

          <div className="chip-scroll" style={{ paddingTop: 10 }}>
            {[
              ['featured', 'Featured'],
              ['low', 'Lowest cost'],
              ['high', 'Highest value'],
            ].map(([k, label]) => (
              <button key={k} className={'chip' + (sort === k ? ' active' : '')} onClick={() => setSort(k)}>
                {label}
              </button>
            ))}
          </div>

          {/* grid */}
          <div className="pad" style={{ marginTop: 10 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {brands.map(b => {
                const min = Math.min(...b.tiles);
                const afford = store.credits >= min * M.CREDITS_PER_DOLLAR;
                return (
                  <button key={b.id} onClick={() => setActive(b)} style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
                    <BrandTile brand={b} h={96} sub={`from $${min}`} />
                    <div style={{ padding: '8px 4px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 600 }}>{b.cat}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 700, color: afford ? 'var(--green)' : 'var(--ink-4)' }}>
                        {afford ? <><ST_Icon name="check" size={13} color="var(--green)" sw={3} /> Affordable</> : 'Keep moving'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            {brands.length === 0 && <div className="center muted" style={{ padding: 40, fontSize: 14 }}>No brands match.</div>}
          </div>
        </>
      )}

      {active && <RedeemSheet brand={active} store={store} actions={actions} toast={toast} onClose={() => setActive(null)} onDone={() => { setActive(null); setView('mine'); }} />}
    </div>
  );
}

/* ---------- Redeem bottom sheet ---------- */
function RedeemSheet({ brand, store, actions, toast, onClose, onDone }) {
  const M = window.M2E;
  const [value, setValue] = React.useState(brand.tiles[0]);
  const [step, setStep] = React.useState('choose');   // choose | success
  const [result, setResult] = React.useState(null);
  const [copied, setCopied] = React.useState(false);

  const cost = value * M.CREDITS_PER_DOLLAR;
  const creditsApplied = Math.min(store.credits, cost);
  const coverDollars = M.dollars(creditsApplied);
  const topUp = Math.max(value - coverDollars, 0);

  const confirm = () => {
    const code = M.genCode(brand.name);
    const red = { id: M.uid(), brandId: brand.id, brandName: brand.name, value, code, creditsUsed: creditsApplied, topUp, date: new Date().toISOString() };
    actions.redeem(red);
    setResult(red);
    setStep('success');
  };

  const copy = () => {
    try { navigator.clipboard.writeText(result.code); } catch (e) {}
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="sheet-scrim" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-grip" />

        {step === 'choose' && (
          <>
            <BrandTile brand={brand} h={120} r={22} fontSize={26} />
            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 19 }}>{brand.name} Gift Card</div>
              <div style={{ fontSize: 13.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>Digital code · delivered instantly · {brand.cat}</div>
            </div>

            {/* value tiles */}
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', margin: '20px 0 10px' }}>Choose an amount</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {brand.tiles.map(v => {
                const on = v === value;
                return (
                  <button key={v} onClick={() => setValue(v)} style={{ border: 'none', cursor: 'pointer', borderRadius: 16, padding: '14px 6px', fontFamily: 'var(--font)',
                    background: on ? 'var(--lime)' : 'rgba(255,255,255,.045)', color: on ? '#071005' : 'var(--ink)',
                    boxShadow: on ? 'var(--shadow-blue)' : 'inset 0 0 0 1.5px var(--line)', transition: 'all .15s' }}>
                    <div className="num" style={{ fontSize: 22, fontWeight: 700 }}>${v}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, opacity: on ? .9 : .55, marginTop: 3 }}>{(v * M.CREDITS_PER_DOLLAR).toLocaleString()} cr</div>
                  </button>
                );
              })}
            </div>

            {/* breakdown */}
            <div style={{ background: 'var(--bg)', borderRadius: 18, padding: 16, marginTop: 20 }}>
              <BreakRow label="Card value" value={M.fmt$(value)} />
              <BreakRow label={<>Credits applied <span style={{ color: 'var(--ink-4)', fontWeight: 500 }}>({creditsApplied.toLocaleString()} cr)</span></>} value={`– ${M.fmt$(coverDollars)}`} green />
              <div style={{ height: 1, background: 'var(--line)', margin: '10px 0' }} />
              <div className="between">
                <span style={{ fontWeight: 700, fontSize: 15 }}>{topUp > 0 ? 'You top up' : 'You pay'}</span>
                <span className="num" style={{ fontWeight: 700, fontSize: 19, color: topUp > 0 ? 'var(--ink)' : 'var(--green)' }}>{M.fmt$(topUp)}</span>
              </div>
              {topUp > 0 && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, paddingTop: 12, borderTop: '1px dashed var(--line)' }}>
                  <ST_Icon name="card" size={18} color="var(--ink-3)" />
                  <span style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, flex: 1 }}>Visa •••• 4291</span>
                  <span style={{ fontSize: 12.5, color: 'var(--blue-600)', fontWeight: 600 }}>Change</span>
                </div>
              )}
            </div>

            <button className="btn btn-primary" style={{ marginTop: 18 }} onClick={confirm}>
              {topUp > 0 ? <>Redeem & pay {M.fmt$(topUp)}</> : <>Redeem for {creditsApplied.toLocaleString()} credits</>}
            </button>
            <div className="center" style={{ gap: 6, fontSize: 12, color: 'var(--ink-4)', marginTop: 12, marginBottom: 4 }}>
              <ST_Icon name="lock" size={13} color="var(--ink-4)" /> Encrypted checkout · codes never expire
            </div>
          </>
        )}

        {step === 'success' && result && (
          <div style={{ textAlign: 'center', padding: '6px 0 8px' }}>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--green-bg)', margin: '6px auto 0', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pop .5s cubic-bezier(.2,.9,.3,1)' }}>
              <ST_Icon name="check" size={40} color="var(--green)" sw={3} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 22, marginTop: 16 }}>You’re all set!</div>
            <div style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 500, marginTop: 4 }}>
              Your ${result.value} {result.brandName} card is ready.
            </div>

            <div style={{ marginTop: 20, textAlign: 'left' }}>
              <BrandTile brand={brand} h={108} r={20} fontSize={22} sub={`$${result.value} Gift Card`} />
              <div style={{ background: 'var(--bg)', borderRadius: 16, padding: '14px 16px', marginTop: 12 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '.06em', textTransform: 'uppercase' }}>Redemption code</div>
                <div className="between" style={{ marginTop: 8 }}>
                  <span className="num" style={{ fontSize: 18, fontWeight: 700, letterSpacing: '.04em' }}>{result.code}</span>
                  <button onClick={copy} style={{ border: 'none', background: copied ? 'var(--green)' : 'var(--blue-600)', color: '#fff', cursor: 'pointer', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font)', fontWeight: 600, fontSize: 13 }}>
                    <ST_Icon name={copied ? 'check' : 'copy'} size={15} color="#fff" sw={copied ? 3 : 2} /> {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, marginTop: 12, padding: '0 2px' }}>
                <span>Paid with credits</span>
                <span className="num" style={{ color: 'var(--ink)', fontWeight: 600 }}>{result.creditsUsed.toLocaleString()} cr</span>
              </div>
              {result.topUp > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, marginTop: 6, padding: '0 2px' }}>
                  <span>Topped up on card</span>
                  <span className="num" style={{ color: 'var(--ink)', fontWeight: 600 }}>{M.fmt$(result.topUp)}</span>
                </div>
              )}
            </div>

            <button className="btn btn-primary" style={{ marginTop: 22 }} onClick={onDone}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}

function BreakRow({ label, value, green }) {
  return (
    <div className="between" style={{ padding: '4px 0' }}>
      <span style={{ fontSize: 14, color: 'var(--ink-2)', fontWeight: 500 }}>{label}</span>
      <span className="num" style={{ fontSize: 14.5, fontWeight: 600, color: green ? 'var(--green)' : 'var(--ink)' }}>{value}</span>
    </div>
  );
}

/* ---------- My rewards (redeemed codes) ---------- */
function MyRewards({ store }) {
  const M = window.M2E;
  const [open, setOpen] = React.useState(null);
  if (store.redemptions.length === 0) {
    return (
      <div className="center" style={{ flexDirection: 'column', padding: '60px 40px', textAlign: 'center', color: 'var(--ink-3)' }}>
        <div style={{ width: 64, height: 64, borderRadius: 20, background: 'var(--blue-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
          <ST_Icon name="gift" size={32} color="var(--blue-400)" />
        </div>
        <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--ink)' }}>No rewards yet</div>
        <div style={{ fontSize: 14, marginTop: 6, fontWeight: 500 }}>Redeem your first gift card from the Shop tab.</div>
      </div>
    );
  }
  const sorted = [...store.redemptions].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <div className="pad" style={{ marginTop: 8 }}>
      <div className="stack" style={{ gap: 12 }}>
        {sorted.map(r => {
          const brand = M.BRANDS.find(b => b.id === r.brandId) || { name: r.brandName, bg: '#1d56e8', fg: '#fff', cat: '' };
          const isOpen = open === r.id;
          return (
            <div key={r.id} className="card" style={{ overflow: 'hidden' }}>
              <button onClick={() => setOpen(isOpen ? null : r.id)} style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', padding: 14, display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left', fontFamily: 'var(--font)' }}>
                <div style={{ width: 58, height: 40, borderRadius: 10, background: brand.bg, color: brand.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, overflow: 'hidden', padding: '0 4px', textAlign: 'center', lineHeight: 1.1 }}>{brand.name}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>${r.value} {brand.name} Card</div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500, marginTop: 2 }}>{M.fmtDate(r.date)}</div>
                </div>
                <ST_Icon name={isOpen ? 'chevD' : 'chevR'} size={18} color="var(--ink-4)" />
              </button>
              {isOpen && (
                <div style={{ padding: '0 14px 14px' }}>
                  <div style={{ background: 'var(--bg)', borderRadius: 14, padding: '12px 14px' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '.06em', textTransform: 'uppercase' }}>Code</div>
                    <div className="between" style={{ marginTop: 6 }}>
                      <span className="num" style={{ fontSize: 16, fontWeight: 700, letterSpacing: '.04em' }}>{r.code}</span>
                      <CopyBtn text={r.code} />
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12.5, color: 'var(--ink-3)', fontWeight: 500 }}>
                      <span>{r.creditsUsed.toLocaleString()} cr used</span>
                      {r.topUp > 0 && <span>+ {M.fmt$(r.topUp)} topped up</span>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CopyBtn({ text }) {
  const [c, setC] = React.useState(false);
  return (
    <button onClick={() => { try { navigator.clipboard.writeText(text); } catch (e) {} setC(true); setTimeout(() => setC(false), 1600); }}
      style={{ border: 'none', background: c ? 'var(--green)' : 'var(--blue-600)', color: '#fff', cursor: 'pointer', borderRadius: 9, padding: '7px 11px', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12.5 }}>
      <ST_Icon name={c ? 'check' : 'copy'} size={14} color="#fff" sw={c ? 3 : 2} /> {c ? 'Copied' : 'Copy'}
    </button>
  );
}

Object.assign(window, { Store, RedeemSheet, MyRewards });
