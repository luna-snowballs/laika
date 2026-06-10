/* ============================================================
   Lyceum — UI
   ============================================================ */
const { useState, useRef, useEffect } = React;

const SWATCHES = ['#3D4EA8', '#A4632A', '#9A4B5A', '#3F7A52', '#7A5BA8', '#B58A2E', '#3E8C94', '#9C5430'];

function themeById(themes, id) {return themes.find((t) => t.id === id) || { name: 'Unfiled', hex: '#6B7280', color: '#6B7280', tint: '#EEF0F2', ink: '#4A5159' };}

/* ---------- Icons ---------- */
const Ic = {
  plus: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>,
  arrow: (p) => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  check: (p) => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}><path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  filter: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M2 4h12M4.5 8h7M6.5 12h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>,
  spark: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 1.5l1.4 4.1 4.1 1.4-4.1 1.4L8 12.5 6.6 8.4 2.5 7l4.1-1.4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>,
  book: (p) => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 3.5C6.5 2.5 4 2.5 2.5 3v9C4 11.5 6.5 11.5 8 12.5M8 3.5c1.5-1 4-1 5.5-.5v9c-1.5-.5-4-.5-5.5.5M8 3.5v9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  recall: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 4v4l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9M3 3v2h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  send: (p) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}><path d="M2.5 8h10M8 3.5L12.5 8 8 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  target: (p) => <svg width="17" height="17" viewBox="0 0 16 16" fill="none" {...p}><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.4" /></svg>,
  eye: (p) => <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}><path d="M1.5 8S3.8 3.5 8 3.5 14.5 8 14.5 8 12.2 12.5 8 12.5 1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><circle cx="8" cy="8" r="1.8" stroke="currentColor" strokeWidth="1.4" /></svg>,
  copy: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><rect x="5.5" y="5.5" width="8" height="8" rx="1.6" stroke="currentColor" strokeWidth="1.4" /><path d="M3.5 10.5A1.5 1.5 0 0 1 2.5 9V3.5A1.5 1.5 0 0 1 4 2h5a1.5 1.5 0 0 1 1.5 1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
};

/* ---------- Astronomy figure (honest schematic) ---------- */
function AstroFigure() {
  return (
    <figure className="figure">
      <svg viewBox="0 0 760 300" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, background: 'linear-gradient(160deg,#191C33,#10121F)', border: '1px solid #2a2d44' }}>
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5566C8" stopOpacity="0.42" />
            <stop offset="45%" stopColor="#3D4EA8" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#3D4EA8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF2C8" /><stop offset="60%" stopColor="#FFD37A" /><stop offset="100%" stopColor="#F2A43C" />
          </radialGradient>
        </defs>
        {/* diffuse halo */}
        <ellipse cx="380" cy="150" rx="350" ry="135" fill="url(#halo)" />
        {/* scattered DM specks */}
        {Array.from({ length: 90 }).map((_, i) => {
          const a = Math.random() * Math.PI * 2,r = Math.random();
          const x = 380 + Math.cos(a) * r * 330,y = 150 + Math.sin(a) * r * 125;
          return <circle key={i} cx={x} cy={y} r={Math.random() * 1.3 + 0.4} fill="#AEB8E8" opacity={0.25 + Math.random() * 0.4} />;
        })}
        {/* halo outline + label */}
        <ellipse cx="380" cy="150" rx="346" ry="132" fill="none" stroke="#5566C8" strokeOpacity="0.3" strokeDasharray="3 7" />
        <text x="380" y="34" textAnchor="middle" fill="#AEB8E8" fontFamily="Public Sans, sans-serif" fontSize="13" letterSpacing="1.5" opacity="0.85">DARK MATTER HALO · diffuse, galaxy-spanning</text>
        {/* tiny solar system */}
        <circle cx="380" cy="150" r="34" fill="none" stroke="#FFD37A" strokeOpacity="0.28" />
        <circle cx="380" cy="150" r="22" fill="none" stroke="#FFD37A" strokeOpacity="0.22" />
        <circle cx="380" cy="150" r="6.5" fill="url(#sun)" />
        <circle cx="414" cy="150" r="2.4" fill="#CBB6E8" />
        <circle cx="358" cy="150" r="1.8" fill="#9DC4E0" />
        {/* call-out line */}
        <line x1="380" y1="186" x2="380" y2="246" stroke="#7C84B8" strokeWidth="1" strokeOpacity="0.55" />
        <text x="380" y="266" textAnchor="middle" fill="#C7CDEA" fontFamily="Public Sans, sans-serif" fontSize="13">The <tspan fontWeight="700">entire solar system</tspan> — a dense speck in a vast, gentle fog</text>
      </svg>
      <figcaption className="cap">Not to scale. The point is the contrast: <b>ordinary matter clumps</b> into the bright knot at the centre, while <b>dark matter stays spread thin</b> across a halo thousands of times larger.</figcaption>
    </figure>);

}

/* ---------- Sidebar ---------- */
function Sidebar({ themes, filters, toggleFilter, clearFilters, history, current, onOpen, onHome, onAddTheme }) {
  const counts = {};
  history.forEach((h) => {counts[h.themeId] = (counts[h.themeId] || 0) + 1;});
  const filtered = filters.length ? history.filter((h) => filters.includes(h.themeId)) : history;
  const anyFilter = filters.length > 0;

  return (
    <aside className="sidebar">
      <div className="brand" onClick={onHome} style={{ cursor: 'pointer' }}>
        <div className="mark"></div>
        <div className="name">Laika</div>
      </div>

      <button className="new-btn" onClick={onHome}>
        <Ic.plus /> What are you learning today?
      </button>

      <div className="side-label">
        Your themes
        <button title="Add a theme" onClick={onAddTheme}><Ic.plus /></button>
      </div>
      <div style={{ paddingBottom: 6 }}>
        {themes.map((t) => {
          const on = filters.includes(t.id);
          return (
            <div key={t.id} className={'theme-row' + (on ? ' on' : '') + (anyFilter && !on ? ' dim' : '')} onClick={() => toggleFilter(t.id)}>
              <span className="theme-dot" style={{ background: t.hex }}></span>
              {t.name}
              {on ? <span className="check"><Ic.check /></span> : <span className="count">{counts[t.id] || 0}</span>}
            </div>);

        })}
      </div>

      {anyFilter &&
      <div className="filterbar">
          <Ic.filter /> Filtering {filters.length} theme{filters.length > 1 ? 's' : ''}
          <span className="clear" onClick={clearFilters}>Clear</span>
        </div>
      }

      <div className="side-label" style={{ marginTop: 6 }}>{anyFilter ? 'Filtered seminars' : 'Recent seminars'}</div>
      <div className="hist">
        {filtered.map((h) => {
          const t = themeById(themes, h.themeId);
          const sel = current === h.id;
          return (
            <button key={h.id} className={'hist-item' + (sel ? ' sel' : '')}
            style={sel ? { borderLeftColor: t.hex } : null}
            onClick={() => onOpen(h.id)}>
              <div className="ht"><span className="hdot" style={{ background: t.hex }}></span>{h.title}</div>
              <div className="hm">{h.meta}</div>
            </button>);

        })}
        {filtered.length === 0 && <div style={{ padding: '18px 22px', fontSize: 13, color: 'var(--faint)', fontStyle: 'italic' }}>No seminars in this theme yet.</div>}
      </div>
    </aside>);

}

/* ---------- Entrance ---------- */
function Entrance({ themes, history, onOpen, onAsk }) {
  const [val, setVal] = useState('');
  const go = () => {
    const v = val.trim();
    if (v) onAsk(v);
  };
  const recent = history.filter((h) => SEMINARS[h.id]).slice(0, 2);

  const astro = themeById(themes, 'astro'),cs = themeById(themes, 'cs');

  return (
    <div className="main-inner entrance">
      <div className="ent-greet">Tuesday · good evening</div>
      <h1 className="ent-q">What are you going to learn today?</h1>
      <div className="ent-input">
        <input autoFocus value={val} placeholder="Ask anything — “how do black holes evaporate?”, “the basics of supply and demand”…"
        onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => {if (e.key === 'Enter') go();}} />
        <button className="ent-go" onClick={go}>Begin <Ic.arrow /></button>
      </div>
      <div className="ent-hint">Laika builds you a seminar — a structured class, not just an answer — and remembers where you left off.</div>

      <div className="ent-section">
        <div className="ent-sec-label">Or start from a sample</div>
        <div className="sample-grid">
          <button className="sample-card" onClick={() => onOpen('darkmatter')}>
            <span className="chip" style={{ background: astro.tint, color: astro.ink }}><span className="theme-dot" style={{ background: astro.hex, width: 8, height: 8 }}></span>Astronomy</span>
            <h4>How much dark matter is there in the solar system?</h4>
            <p>A conceptual seminar — diagrams, real measurements, and a genuinely surprising answer.</p>
            <div className="arrow" style={{ color: astro.ink }}>Open seminar <Ic.arrow /></div>
          </button>
          <button className="sample-card" onClick={() => onOpen('java')}>
            <span className="chip" style={{ background: cs.tint, color: cs.ink }}><span className="theme-dot" style={{ background: cs.hex, width: 8, height: 8 }}></span>Computer Science</span>
            <h4>Beginning to code in Java</h4>
            <p>A hands-on seminar — live code, line-by-line breakdowns, and a first program you understand fully.</p>
            <div className="arrow" style={{ color: cs.ink }}>Open seminar <Ic.arrow /></div>
          </button>
        </div>
      </div>

      <div className="ent-section">
        <div className="ent-sec-label">Pick up where you left off</div>
        <div className="continue-row">
          {recent.map((h) => {
            const t = themeById(themes, h.themeId);
            return (
              <button key={h.id} className="continue-item" onClick={() => onOpen(h.id)}>
                <span className="cdot" style={{ background: t.hex }}></span>
                <span className="ctitle">{h.title}</span>
                <span className="cmeta">{h.meta}</span>
              </button>);

          })}
        </div>
      </div>
    </div>);

}

/* ---------- Body renderer (splits on figure) ---------- */
function SeminarBody({ html, figure }) {
  if (figure && html.includes('__FIGURE__')) {
    const [a, b] = html.split('<div class="figure">__FIGURE__</div>');
    return (
      <div className="prose">
        <div dangerouslySetInnerHTML={{ __html: a }} />
        <AstroFigure />
        <div dangerouslySetInnerHTML={{ __html: b }} />
      </div>);

  }
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html.replace('<div class="figure">__FIGURE__</div>', '') }} />;
}

/* ---------- Professor follow-up ---------- */
function Professor({ follows }) {
  const [thread, setThread] = useState([]);
  const [remaining, setRemaining] = useState(follows);
  const [typing, setTyping] = useState(false);

  const ask = (item) => {
    setRemaining((r) => r.filter((x) => x !== item));
    setThread((t) => [...t, { q: item.q, a: null }]);
    setTyping(true);
    setTimeout(() => {
      setThread((t) => t.map((x) => x.q === item.q ? { ...x, a: item.a } : x));
      setTyping(false);
    }, 850);
  };

  return (
    <div className="prof">
      <div className="prof-head">
        <div className="prof-av">L</div>
        <div>
          <div className="ph1">Ask the professor</div>
          <div className="ph2">Follow a thread further, in plain conversation</div>
        </div>
      </div>

      <div className="qa">
        {thread.map((m, i) =>
        <div key={i} className="fade-in-soft">
            <div className="you"><span>{m.q}</span></div>
            {m.a ?
          <div className="them"><div className="pa"></div><div className="bubble" dangerouslySetInnerHTML={{ __html: m.a }} /></div> :
          typing && <div className="them"><div className="pa"></div><div className="bubble" style={{ color: 'var(--faint)', fontStyle: 'italic' }}>thinking…</div></div>
          }
          </div>
        )}
      </div>

      {remaining.length > 0 &&
      <div className="chips">
          {remaining.map((f, i) =>
        <button key={i} className="chip-q" onClick={() => ask(f)}><span className="pl">+</span>{f.q}</button>
        )}
        </div>
      }

      <div className="composer">
        <input placeholder="Ask your own follow-up…" onKeyDown={(e) => {if (e.key === 'Enter' && e.target.value.trim()) {ask({ q: e.target.value.trim(), a: '<p>Great question. In the full app, the professor answers here in the same structured, conversational voice — picking up the exact thread you’re pulling on and offering to spin it into its own seminar if it deserves one.</p>' });e.target.value = '';}}} />
        <button className="send"><Ic.send /></button>
      </div>
    </div>);

}

/* ---------- Knowledge check ---------- */
function KnowledgeCheck({ check, theme }) {
  if (!check) return null;
  return check.type === 'practice' ?
  <PracticeCheck check={check} theme={theme} /> :
  <WrittenCheck check={check} theme={theme} />;
}

function WrittenCheck({ check, theme }) {
  const [revealed, setRevealed] = useState({});
  const [grade, setGrade] = useState({});
  return (
    <div className="check">
      <div className="check-head" style={{ background: theme.tint }}>
        <div className="ci" style={{ color: theme.hex }}><Ic.target /></div>
        <div>
          <div className="ct1">{check.label}</div>
          <div className="ct2">{check.intro}</div>
        </div>
      </div>
      <div className="check-body">
        {check.questions.map((q, i) =>
        <div className="kq" key={i}>
            <div className="qnum">Question {i + 1}</div>
            <div className="qtext" dangerouslySetInnerHTML={{ __html: q.prompt }} />
            <textarea className="qresp" placeholder="Write your answer in your own words…" />
            {!revealed[i] ?
          <button className="reveal-btn" onClick={() => setRevealed((r) => ({ ...r, [i]: true }))}><Ic.eye /> Reveal a model answer</button> :

          <div className="model fade-in-soft">
                  <div className="ml"><Ic.check /> Model response</div>
                  <div className="mtext" dangerouslySetInnerHTML={{ __html: q.model }} />
                  <ul className="points">
                    <li className="pl">A strong answer touches on</li>
                    {q.points.map((p, j) => <li key={j}><span className="pc"><Ic.check /></span>{p}</li>)}
                  </ul>
                  <div className="self">
                    <span className="sl">How did you do?</span>
                    {['I had this', 'Partly', 'Revisit'].map((g) =>
              <button key={g} className={grade[i] === g ? 'on' : ''} onClick={() => setGrade((s) => ({ ...s, [i]: g }))}>{g}</button>
              )}
                  </div>
                </div>
          }
          </div>
        )}
      </div>
    </div>);

}

function PracticeCheck({ check, theme }) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [work, setWork] = useState('');
  const [saved, setSaved] = useState(false);
  const copy = () => {
    try {navigator.clipboard && navigator.clipboard.writeText(check.starter);} catch (e) {}
    setCopied(true);setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="check">
      <div className="check-head" style={{ background: theme.tint }}>
        <div className="ci" style={{ color: theme.hex }}><Ic.target /></div>
        <div>
          <div className="ct1">{check.label}</div>
          <div className="ct2">Apply it yourself — reading code and writing it are different muscles.</div>
        </div>
      </div>
      <div className="check-body">
        <div className="kc-prompt" dangerouslySetInnerHTML={{ __html: check.prompt }} />

        <div className="kc-label">Start from this</div>
        <div className="starter-wrap">
          <button className="copy-starter" onClick={copy}>
            {copied ? <React.Fragment><Ic.check /> Copied</React.Fragment> : <React.Fragment><Ic.copy /> Copy</React.Fragment>}
          </button>
          <pre className="code">{check.starter}</pre>
        </div>

        <div className="kc-label">Where to run it</div>
        <div className="practice-links">
          {check.links.map((l, i) => l.url ?
          <a key={i} className="plink" href={l.url} target="_blank" rel="noopener noreferrer">
                <span className="pic">{l.name[0]}</span>
                <div><div className="pn">{l.name}</div><div className="pnote">{l.note}</div></div>
                <span className="pgo"><Ic.arrow /></span>
              </a> :
          <div key={i} className="plink">
                <span className="pic">{l.name[0]}</span>
                <div><div className="pn">{l.name}</div><div className="pnote">{l.note}</div></div>
              </div>
          )}
        </div>

        <div className="kc-label">Paste your working code here</div>
        <textarea className="qresp code-resp" value={work} spellCheck={false}
        onChange={(e) => {setWork(e.target.value);setSaved(false);}}
        placeholder="// paste your solution to file it with this seminar" />

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 12, flexWrap: 'wrap' }}>
          <button className="reveal-btn" onClick={() => setSaved(true)} disabled={!work.trim()} style={!work.trim() ? { opacity: .45, cursor: 'default' } : null}><Ic.check /> Save my work</button>
          {!revealed && <button className="reveal-btn" onClick={() => setRevealed(true)}><Ic.eye /> Reveal a model solution</button>}
          {saved && <span className="saved-tag"><Ic.check /> Saved to this seminar</span>}
        </div>

        {revealed &&
        <div className="model fade-in-soft" style={{ marginTop: 16 }}>
            <div className="ml"><Ic.check /> Model solution</div>
            <pre className="code">{check.model}</pre>
            <div className="mnote">{check.modelNote}</div>
          </div>
        }
      </div>
    </div>);

}

/* ---------- Seminar view ---------- */
function Seminar({ sem, themes, onOpenNext }) {
  const t = themeById(themes, sem.themeId);
  const mainRef = useRef(null);
  useEffect(() => {if (mainRef.current) mainRef.current.scrollTop = 0;}, [sem.id]);

  return (
    <div className="main" ref={mainRef}>
      <div className="main-inner sem" key={sem.id}>
        <div className="sem-top">
          <span className="sem-chip" style={{ background: t.tint, color: t.ink }}>
            <span className="theme-dot" style={{ background: t.hex, width: 8, height: 8 }}></span>{t.name}
          </span>
          {sem.secondary.map((s, i) => <span key={i} className="sem-chip2">+ {s.name}</span>)}
          <span className="sem-course">
            <b>{sem.course}</b>
            <span className="sem-pip">
              {Array.from({ length: Math.max(sem.session, sem.totalSessions) }).map((_, i) =>
              <i key={i} style={i < sem.session ? { background: t.hex } : null}></i>
              )}
            </span>
            Session {sem.session}
          </span>
        </div>

        <h1 className="sem-title">{sem.title}</h1>
        <div className="sem-byline">
          <span>{sem.asked}</span><span className="dot"></span><span>{sem.readMins} min seminar</span><span className="dot"></span><span>{sem.reading.length} sources</span>
        </div>

        {sem.recall &&
        <div className="recall">
            <div className="ric" style={{ color: t.hex }}><Ic.recall /></div>
            <div>
              <div className="rl">Previously, in this course</div>
              <div className="rt">{sem.recall}</div>
            </div>
          </div>
        }

        <div className="overview">
          <span className="ol">The short answer</span>
          <span dangerouslySetInnerHTML={{ __html: sem.overview }} />
        </div>

        <SeminarBody html={sem.body} figure={sem.figure} />

        <KnowledgeCheck check={sem.check} theme={t} />

        <div className="reading">
          <h5><Ic.book /> Further reading · curated &amp; checked</h5>
          {sem.reading.map((r, i) =>
          <div key={i} className="read-item">
              <span className="rk">{r.kind}</span>
              <div>
                <div className="rtitle">{r.title}</div>
                <div className="rauth">{r.authors}</div>
                <div className="rnote">{r.note}</div>
                {r.verified && <span className="rverify"><Ic.check /> source verified</span>}
              </div>
            </div>
          )}
        </div>

        <Professor follows={sem.follows} />

        <div className={'next' + (sem.themeId === 'cs' ? ' cs' : '')} onClick={() => onOpenNext(sem)}>
          <div className="deco"></div><div className="deco2"></div>
          <div className="nl"><Ic.spark /> Next in {sem.course} · Session {sem.next.session}</div>
          <div className="nt">{sem.next.title}</div>
          <div className="nb">{sem.next.blurb}</div>
          <span className="ngo">Continue the thread <Ic.arrow /></span>
        </div>
      </div>
    </div>);

}

/* ---------- Add-theme dialog ---------- */
function AddTheme({ onClose, onCreate, used }) {
  const [name, setName] = useState('');
  const avail = SWATCHES.filter((s) => !used.includes(s.toUpperCase()));
  const [color, setColor] = useState(avail[0] || SWATCHES[0]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>Add a theme</h3>
        <p className="sub">Themes are yours to invent. Make one whenever a question starts to feel like a subject of its own — Laika will start filing future seminars under it.</p>
        <label>Theme name</label>
        <input className="tname" autoFocus value={name} placeholder="e.g. Marine Biology, Music Theory, Stoicism…"
        onChange={(e) => setName(e.target.value)} onKeyDown={(e) => {if (e.key === 'Enter' && name.trim()) onCreate(name.trim(), color);}} />
        <label style={{ marginTop: 20 }}>Colour</label>
        <div className="swatches">
          {avail.map((s) =>
          <div key={s} className={'sw' + (color === s ? ' on' : '')} style={{ background: s, color: s }} onClick={() => setColor(s)}></div>
          )}
        </div>
        <div className="dialog-actions">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-solid" disabled={!name.trim()} onClick={() => onCreate(name.trim(), color)}>Create theme</button>
        </div>
      </div>
    </div>);

}

/* ---------- Generating state ---------- */
const GEN_STEPS = [
  'Reading your question…',
  'Finding the genuinely surprising angle…',
  'Structuring the seminar…',
  'Gathering further reading…',
  'Writing it out…' ];


function Generating({ question, error }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (error) return;
    const t = setInterval(() => setStep((s) => Math.min(s + 1, GEN_STEPS.length - 1)), 1400);
    return () => clearInterval(t);
  }, [error]);
  return (
    <div className="main-inner gen">
      <div className="gen-orbit">
        <div className="gen-ring"></div>
        <div className="gen-ring r2"></div>
        <div className="gen-core"></div>
      </div>
      <div className="gen-label">Laika is composing</div>
      <div className="gen-q">{question}</div>
      {error ?
      <div className="gen-err">{error}</div> :
      <div className="gen-steps fade-in-soft" key={step}>{GEN_STEPS[step]}</div>}
    </div>);

}

/* Fill in anything the model left out so the components never crash. */
function normalizeSeminar(raw, question, id) {
  raw = raw || {};
  const check = raw.check || null;
  return {
    id,
    themeId: raw.themeId || 'general',
    secondary: Array.isArray(raw.secondary) ? raw.secondary : [],
    course: raw.course || 'A new inquiry',
    session: 1,
    totalSessions: raw.next ? 2 : 1,
    recall: raw.recall || null,
    title: raw.title || question,
    asked: 'Asked just now',
    readMins: raw.readMins || 6,
    overview: raw.overview || '',
    body: raw.body || '<p>(No seminar body returned.)</p>',
    figure: null, // the hand-built figure is sample-only for now
    check: check,
    // We can't actually verify generated sources — be honest, no checkmark.
    reading: (Array.isArray(raw.reading) ? raw.reading : []).map((r) => ({ ...r, verified: false })),
    follows: Array.isArray(raw.follows) ? raw.follows : [],
    next: raw.next ?
    { title: raw.next.title, blurb: raw.next.blurb, session: 2 } :
    { title: 'Keep pulling this thread', blurb: 'Ask Laika a follow-up below to branch this into the next class.', session: 2 } };

}

/* ---------- App ---------- */
function App() {
  const [themes, setThemes] = useState(THEMES);
  const [history] = useState(HISTORY);
  const [filters, setFilters] = useState([]);
  const [view, setView] = useState('home'); // 'home' | 'generating' | seminar id
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState(null);
  const [generated, setGenerated] = useState({}); // id -> seminar
  const [pending, setPending] = useState({ question: '', error: null });

  const toggleFilter = (id) => setFilters((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
  const clearFilters = () => setFilters([]);

  const flash = (msg, ms = 3600) => {setToast(msg);setTimeout(() => setToast(null), ms);};

  // The Phase 1 magic moment: question -> Worker -> OpenRouter -> seminar.
  const generate = async (question) => {
    setPending({ question, error: null });
    setView('generating');
    try {
      const res = await fetch('/api/seminar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }) });

      if (!res.ok) {
        let detail = '';
        try {detail = (await res.json()).error || '';} catch (e) {}
        throw new Error(detail || ('The seminar service returned ' + res.status + '.'));
      }
      const raw = await res.json();
      const id = 'gen-' + Date.now();
      const sem = normalizeSeminar(raw, question, id);
      setGenerated((g) => ({ ...g, [id]: sem }));
      setView(id);
    } catch (e) {
      // No backend yet (e.g. the design preview, or before you've run
      // `npm run dev`). Explain it, then fall back to a built-in sample.
      setPending((p) => ({ ...p, error:
        'Live generation needs your Worker running — start it with “npm run dev” (key in .dev.vars) or deploy to Cloudflare. Showing a built-in sample so you can see the shape.' }));
      setTimeout(() => {
        const fallback = /java|code|coding|program|python|loop/i.test(question) ? 'java' : 'darkmatter';
        setView(fallback);
      }, 2600);
    }
  };

  const open = (id) => {
    if (SEMINARS[id] || generated[id]) {setView(id);} else
    {// history items without full content
      const h = history.find((x) => x.id === id);
      flash(`“${h?.title || 'This seminar'}” lives in your history — once Phase 2 adds memory (D1), reopening it loads the real thing. The two samples are fully built.`, 4200);
    }
  };

  const openNext = (sem) => {
    // Branching is Phase 3; for now the “next” card simply asks Laika the
    // next question, which generates a fresh seminar.
    generate(sem.next.title);
  };

  const createTheme = (name, hex) => {
    const id = 'u-' + name.toLowerCase().replace(/\s+/g, '-').slice(0, 20);
    setThemes((ts) => [...ts, { id, name, hex, color: hex, tint: hex + '1A', ink: hex }]);
    setShowAdd(false);
    setToast(`Theme “${name}” created. New seminars that fit will be filed here automatically.`);
    setTimeout(() => setToast(null), 3600);
  };

  const sem = SEMINARS[view] || generated[view];

  return (
    <div className="app">
      <Sidebar themes={themes} filters={filters} toggleFilter={toggleFilter} clearFilters={clearFilters}
      history={history} current={view} onOpen={open} onHome={() => setView('home')} onAddTheme={() => setShowAdd(true)} />

      {view === 'home' ?
      <div className="main"><Entrance themes={themes} history={history} onOpen={open} onAsk={generate} /></div> :
      view === 'generating' ?
      <div className="main"><Generating question={pending.question} error={pending.error} /></div> :
      sem ?
      <Seminar sem={sem} themes={themes} onOpenNext={openNext} /> :
      <div className="main"><Entrance themes={themes} history={history} onOpen={open} onAsk={generate} /></div>
      }

      {showAdd && <AddTheme onClose={() => setShowAdd(false)} onCreate={createTheme} used={themes.map((t) => t.hex.toUpperCase())} />}

      {toast &&
      <div style={{ position: 'fixed', bottom: 26, left: '50%', transform: 'translateX(-50%)', zIndex: 60,
        background: 'var(--ink)', color: '#FBF4E6', padding: '14px 20px', borderRadius: 12, fontSize: 14,
        maxWidth: 520, boxShadow: 'var(--shadow-lg)', lineHeight: 1.45, display: 'flex', gap: 10, alignItems: 'center' }} className="fade-in">
          <span style={{ color: '#E7C9A8', flex: 'none' }}><Ic.spark /></span>{toast}
        </div>
      }
    </div>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);