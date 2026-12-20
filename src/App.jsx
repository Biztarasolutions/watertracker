import React, { useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Droplets, LayoutDashboard, Trophy, Plus, ChartNoAxesColumnIncreasing,
  UserRound, Bell, Flame, Target, Sparkles, ChevronRight, ChevronDown,
  GlassWater, Waves, Users, CalendarDays, Clock3, Check, X, Leaf,
  Heart, Settings, LogOut, Menu, ArrowUpRight, LockKeyhole, Smartphone,
  Medal, Zap, Gift, PawPrint, CircleHelp, Send, ShieldCheck
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const initialLogs = [
  { id: 1, amount: 250, time: '8:15 AM', label: 'Morning water' },
  { id: 2, amount: 300, time: '10:40 AM', label: 'Mid-morning' },
  { id: 3, amount: 250, time: '12:25 PM', label: 'With lunch' },
  { id: 4, amount: 200, time: '1:50 PM', label: 'Afternoon sip' }
];
const initialChallenges = [
  { id: 1, name: 'Hydration besties', subtitle: 'A little progress, every day', people: 8, days: '5 days left', type: 'Friends', joined: true, progress: 68 },
  { id: 2, name: 'Team splash vs. Team wave', subtitle: 'Small sips. Big team energy.', people: 12, days: '12 days left', type: 'Team battle', joined: true, progress: 54 },
  { id: 3, name: 'The 7-day reset', subtitle: 'Build a gentle daily habit', people: 24, days: 'Starts tomorrow', type: 'Community', joined: false, progress: 0 }
];
const nav = [
  { id: 'home', label: 'Home', icon: LayoutDashboard },
  { id: 'compete', label: 'Compete', icon: Trophy },
  { id: 'insights', label: 'Insights', icon: ChartNoAxesColumnIncreasing },
  { id: 'pet', label: 'My aqua pet', icon: PawPrint }
];
const fmt = n => (n || 0).toLocaleString('en-IN');

function Ring({ value, size = 174 }) {
  const radius = 68, circumference = 2 * Math.PI * radius;
  const progress = Math.min(value, 100) / 100;
  return <div className="ring-wrap" style={{ width: size, height: size }}>
    <svg viewBox="0 0 160 160" className="ring-svg" aria-label={value + '% of daily goal'}>
      <circle cx="80" cy="80" r={radius} className="ring-track" />
      <circle cx="80" cy="80" r={radius} className="ring-progress" style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - progress) }} />
    </svg>
    <div className="ring-center"><Droplets size={19} /><strong>{value}%</strong><span>of daily goal</span></div>
  </div>;
}

function App() {
  const [page, setPage] = useState('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [logs, setLogs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aqua-logs')) || initialLogs; } catch { return initialLogs; }
  });
  const [goal, setGoal] = useState(() => Number(localStorage.getItem('aqua-goal')) || 2000);
  const [challenges, setChallenges] = useState(initialChallenges);
  const [showLog, setShowLog] = useState(false);
  const [amount, setAmount] = useState(250);
  const [showCreate, setShowCreate] = useState(false);
  const [challengeName, setChallengeName] = useState('');
  const [toast, setToast] = useState('');
  const [profileName, setProfileName] = useState(() => localStorage.getItem('aqua-name') || 'Rishika');
  const [editingName, setEditingName] = useState(false);
  const total = logs.reduce((sum, item) => sum + item.amount, 0);
  const percent = Math.round(total / goal * 100);
  const safeScore = Math.min(percent, 100);
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const addLog = () => {
    if (!amount || amount < 1) return;
    const entry = { id: Date.now(), amount: Number(amount), time: new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }), label: 'Water logged' };
    const next = [entry, ...logs];
    setLogs(next);
    localStorage.setItem('aqua-logs', JSON.stringify(next));
    setShowLog(false);
    setToast('A little sip, a lovely step. Added ' + amount + ' ml!');
    setTimeout(() => setToast(''), 2800);
  };
  const createChallenge = () => {
    if (!challengeName.trim()) return;
    setChallenges([{ id: Date.now(), name: challengeName, subtitle: 'Your challenge, your community', people: 1, days: 'Just started', type: 'Your challenge', joined: true, progress: 0 }, ...challenges]);
    setChallengeName('');
    setShowCreate(false);
    setToast('Your challenge is ready to invite friends!');
    setTimeout(() => setToast(''), 2800);
  };
  const toggleJoin = id => setChallenges(challenges.map(c => c.id === id ? { ...c, joined: !c.joined, people: c.people + (c.joined ? -1 : 1) } : c));
  const changeGoal = value => { setGoal(value); localStorage.setItem('aqua-goal', String(value)); };
  const saveName = () => { localStorage.setItem('aqua-name', profileName); setEditingName(false); };

  return <div className="app-shell">
    <aside className={'sidebar ' + (mobileMenu ? 'sidebar-open' : '')}>
      <div className="brand"><div className="brand-mark"><Droplets size={22} fill="white" /></div><span>AQUA</span><span className="brand-dot">.</span></div>
      <div className="side-label">MENU</div>
      <nav className="side-nav">{nav.map(item => <button key={item.id} className={'nav-item ' + (page === item.id ? 'active' : '')} onClick={() => { setPage(item.id); setMobileMenu(false); }}><item.icon size={19} /><span>{item.label}</span>{item.id === 'compete' && <span className="nav-count">2</span>}</button>)}</nav>
      <div className="side-card">
        <div className="side-card-icon"><Sparkles size={17} /></div>
        <strong>Little sips add up.</strong>
        <p>You're building a habit, one glass at a time.</p>
        <div className="side-wave">〰 〰 〰</div>
      </div>
      <div className="sidebar-bottom">
        <button className="nav-item" onClick={() => setPage('profile')}><Settings size={18} /><span>Settings & profile</span></button>
        <div className="mini-profile"><div className="avatar">R</div><div><strong>{profileName}</strong><span>Hydration explorer</span></div><ChevronDown size={16} /></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={21}/></button>
        <div className="breadcrumb">Workspace <span>/</span> <strong>{nav.find(n => n.id === page)?.label || 'Profile'}</strong></div>
        <div className="top-actions"><span className="date-chip"><CalendarDays size={15}/>{today}</span><button className="icon-btn" aria-label="Notifications" onClick={() => {setToast('You’re all caught up!'); setTimeout(() => setToast(''), 2200);}}><Bell size={18}/><i /></button><div className="avatar top-avatar">{profileName.charAt(0).toUpperCase()}</div></div>
      </header>

      {page === 'home' && <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR DAILY CHECK-IN</div><h1>{greeting}, {profileName} <span className="wave">✦</span></h1><p className="subheading">A fresh start is just a sip away. Here's your hydration today.</p></div><div className="streak-pill"><Flame size={17} fill="#ff9e61"/> <strong>4 day streak</strong></div></section>
        <section className="hero-grid">
          <div className="card hydration-card"><div className="card-heading"><div><span className="section-kicker">TODAY'S HYDRATION</span><h2>Your water story</h2></div><span className="soft-tag"><span className="green-dot"/> On track</span></div>
            <div className="hydration-main"><Ring value={safeScore}/><div className="hydration-stats"><div className="big-number">{fmt(total)}<span> ml</span></div><p>of {fmt(goal)} ml daily goal</p><div className="stat-divider"/><div className="remaining"><Target size={16}/><span><strong>{fmt(Math.max(goal-total, 0))} ml</strong> {total >= goal ? 'goal reached — lovely!' : 'to reach your goal'}</span></div><button className="primary-btn" onClick={() => setShowLog(true)}><Plus size={18}/> Log water</button></div></div>
            <div className="hydration-footer"><span><span className="legend-dot blue"/> Logged today</span><span><span className="legend-dot pale"/> Daily target</span><button onClick={() => setPage('insights')}>View details <ArrowUpRight size={14}/></button></div>
          </div>
          <div className="card pet-card"><div className="pet-top"><span className="section-kicker">YOUR AQUA PET</span><button className="dots-btn" onClick={() => setPage('pet')}>•••</button></div><div className="pet-art"><div className="pet-glow"/><div className="pet-drop"><div className="pet-face"><span>•</span><span>•</span><b>⌣</b></div><div className="pet-shine"/></div><span className="sparkle s1">✦</span><span className="sparkle s2">✧</span><span className="sparkle s3">✦</span></div><div className="pet-copy"><h3>Meet Bubbles</h3><p>{percent >= 75 ? 'Bubbles is feeling wonderfully hydrated!' : 'A few more sips will make Bubbles smile.'}</p></div><div className="pet-level"><div><span>LEVEL 03</span><strong>Little wave</strong></div><div className="level-track"><span style={{width: Math.min(percent,100)+'%'}}/></div><button onClick={() => setPage('pet')}><ChevronRight size={17}/></button></div></div>
        </section>

        <section className="lower-grid"><div className="card activity-card"><div className="card-heading"><div><span className="section-kicker">YOUR ACTIVITY</span><h2>Today's sips</h2></div><button className="text-link" onClick={() => setPage('insights')}>See history <ChevronRight size={15}/></button></div>
          {logs.length ? <div className="log-list">{logs.slice(0,5).map((log, i) => <div className="log-row" key={log.id}><div className="log-icon"><GlassWater size={17}/></div><div className="log-info"><strong>{log.label}</strong><span>{log.time}</span></div><strong className="log-amount">+{fmt(log.amount)} ml</strong></div>)}</div> : <div className="empty-state">Your first sip is waiting. Tap “Log water” to begin.</div>}
          <button className="add-another" onClick={() => setShowLog(true)}><Plus size={16}/> Add a drink</button>
        </div>
        <div className="card goal-card"><div className="card-heading"><div><span className="section-kicker">YOUR PERSONAL GOAL</span><h2>Make it yours</h2></div><div className="goal-icon"><Target size={19}/></div></div><p className="goal-desc">Your daily target is a guide, not a competition. Adjust it to suit your needs.</p><div className="goal-options">{[1500,1800,2000,2200,2500,3000].map(g => <button key={g} className={goal===g?'selected':''} onClick={() => changeGoal(g)}>{(g/1000).toFixed(g%1000===0?0:1)}L</button>)}</div><div className="goal-note"><ShieldCheck size={15}/> Choose a comfortable goal. Your needs can vary.</div></div></section>

        <section className="challenge-strip"><div className="challenge-intro"><div className="challenge-bubble"><Trophy size={20}/></div><div><span className="section-kicker">A LITTLE FRIENDLY FUN</span><h2>Better together</h2><p>Celebrate consistency with your people.</p></div></div><div className="challenge-mini">{challenges.filter(c=>c.joined).slice(0,2).map(c=><div className="mini-challenge" key={c.id}><div className="mini-avatars"><span>J</span><span>M</span><span>+</span></div><div><strong>{c.name}</strong><span>{c.people} members · {c.days}</span></div><ChevronRight size={17}/></div>)}</div><button className="outline-btn" onClick={()=>setPage('compete')}>Explore challenges <ArrowUpRight size={15}/></button></section>
      </div>}

      {page === 'compete' && <div className="content page-content"><div className="page-title-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> FRIENDLY COMPETITION</div><h1>Make waves together <span className="wave">✦</span></h1><p className="subheading">A little encouragement goes a long way. Compete on consistency, not who drinks the most.</p></div><button className="primary-btn" onClick={()=>setShowCreate(true)}><Plus size={18}/> Create challenge</button></div>
        <div className="compete-banner"><div className="banner-icon"><Users size={25}/></div><div><strong>Your circle, your challenge.</strong><p>Host a challenge, invite friends or make teams. Only accepted members can see shared progress.</p></div><div className="banner-spark">✧</div></div>
        <div className="section-row"><div><span className="section-kicker">YOUR CHALLENGES</span><h2>In the mix</h2></div><span className="soft-tag">{challenges.filter(c=>c.joined).length} joined</span></div>
        <div className="challenge-grid">{challenges.map((c,i)=><div className="card challenge-card" key={c.id}><div className="challenge-card-top"><div className={'challenge-symbol symbol-'+i}>{i===1?<Waves size={22}/>:i===2?<Leaf size={22}/>:<Droplets size={22}/>}</div><span className="soft-tag">{c.type}</span></div><h3>{c.name}</h3><p>{c.subtitle}</p><div className="challenge-meta"><span><Users size={15}/>{c.people} members</span><span><Clock3 size={15}/>{c.days}</span></div>{c.joined && <div className="challenge-progress"><div><span>Group consistency</span><strong>{c.progress}%</strong></div><div className="level-track"><span style={{width:c.progress+'%'}}/></div></div>}<button className={c.joined?'outline-btn full-btn':'primary-btn full-btn'} onClick={()=>toggleJoin(c.id)}>{c.joined?'Joined · Leave':'Join challenge'} {c.joined?<Check size={16}/>:<ChevronRight size={16}/>}</button></div>)}</div>
        <div className="safety-note"><ShieldCheck size={17}/><span><strong>Good habits, healthy pace.</strong> Challenge rankings use goal completion and consistency, capped at 100% of each person's daily target — never excess water intake.</span></div>
      </div>}

      {page === 'insights' && <div className="content page-content"><div className="eyebrow"><span className="eyebrow-dot"/> THE BIGGER PICTURE</div><h1>Your hydration, in focus <span className="wave">✦</span></h1><p className="subheading">Notice your patterns. Celebrate the little wins.</p><div className="insight-cards"><div className="card insight-stat"><span className="section-kicker">TODAY</span><strong>{fmt(total)} <small>ml</small></strong><span className="stat-caption">Water logged</span><div className="insight-icon"><Droplets/></div></div><div className="card insight-stat"><span className="section-kicker">DAILY GOAL</span><strong>{safeScore}<small>%</small></strong><span className="stat-caption">Goal completion</span><div className="insight-icon"><Target/></div></div><div className="card insight-stat"><span className="section-kicker">CURRENT STREAK</span><strong>4 <small>days</small></strong><span className="stat-caption">Showing up counts</span><div className="insight-icon"><Flame/></div></div></div><div className="card chart-card"><div className="card-heading"><div><span className="section-kicker">HYDRATION RHYTHM</span><h2>Your sips today</h2></div><span className="soft-tag">Today</span></div><div className="bar-chart">{[{t:'8 AM',v:250},{t:'10 AM',v:300},{t:'12 PM',v:250},{t:'2 PM',v:200},{t:'4 PM',v:0},{t:'6 PM',v:0},{t:'8 PM',v:0}].map((d,i)=><div className="bar-col" key={d.t}><div className="bar-value">{d.v||''}</div><div className="bar-track"><span style={{height:Math.max(5,d.v/350*100)+'%'}} className={d.v?'bar-filled':''}/></div><span className="bar-label">{d.t}</span></div>)}</div><p className="chart-footnote">A gentle reminder: spread water through the day and follow your body's cues.</p></div><div className="card calendar-card"><div className="card-heading"><div><span className="section-kicker">YOUR ROUTINE</span><h2>Small wins calendar</h2></div><span className="soft-tag">This week</span></div><div className="week-row">{['M','T','W','T','F','S','S'].map((d,i)=><div className="week-day" key={i}><span>{d}</span><div className={'day-bubble '+(i<4?'day-done':'')}>{i<4?<Check size={17}/>:i===4?'•':'·'}</div><small>{12+i}</small></div>)}</div></div></div>}

      {page === 'pet' && <div className="content page-content pet-page"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR LITTLE COMPANION</div><h1>A little love for Bubbles <span className="wave">✦</span></h1><p className="subheading">Every healthy habit helps your aqua pet grow. No rush — enjoy the journey.</p><div className="pet-detail card"><div className="pet-art big-pet"><div className="pet-glow"/><div className="pet-drop"><div className="pet-face"><span>•</span><span>•</span><b>⌣</b></div><div className="pet-shine"/></div><span className="sparkle s1">✦</span><span className="sparkle s2">✧</span><span className="sparkle s3">✦</span></div><div className="pet-detail-copy"><span className="section-kicker">LEVEL 03 · LITTLE WAVE</span><h2>Hi, I'm Bubbles!</h2><p>I'm happiest when you build a steady hydration routine. Remember, your wellbeing comes first — no need to drink more than you need.</p><div className="pet-xp"><div><span>Today's growth</span><strong>{safeScore}%</strong></div><div className="level-track"><span style={{width:safeScore+'%'}}/></div></div><div className="pet-rewards"><div><Gift size={18}/><span>Pet accessories</span><strong>Coming soon</strong></div><div><Medal size={18}/><span>Next level</span><strong>Level 04</strong></div></div></div></div></div>}

      {page === 'profile' && <div className="content page-content"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR SPACE</div><h1>Profile & preferences</h1><p className="subheading">Make AQUA feel like yours.</p><div className="card profile-card"><div className="profile-avatar">{profileName.charAt(0).toUpperCase()}</div><div className="profile-fields"><label>Your display name</label>{editingName?<div className="inline-edit"><input value={profileName} onChange={e=>setProfileName(e.target.value)}/><button className="primary-btn small-btn" onClick={saveName}>Save</button></div>:<div className="profile-name-line"><strong>{profileName}</strong><button className="text-link" onClick={()=>setEditingName(true)}>Edit</button></div>}<p>Your name is stored in this browser in this preview.</p></div></div><div className="card settings-card"><h3><Target size={18}/> Daily hydration goal</h3><p>Set a comfortable personal target.</p><div className="goal-options">{[1500,1800,2000,2200,2500,3000].map(g=><button key={g} className={goal===g?'selected':''} onClick={()=>changeGoal(g)}>{(g/1000).toFixed(g%1000===0?0:1)}L</button>)}</div><div className="goal-note"><ShieldCheck size={15}/> Hydration needs vary. Follow medical advice if you have a condition that affects fluid intake.</div></div><div className="card settings-card"><h3><Bell size={18}/> Reminders</h3><p>Reminder scheduling will be available after account setup.</p><span className="soft-tag">Coming soon</span></div><div className="card settings-card"><h3><LockKeyhole size={18}/> Account & privacy</h3><p>Phone verification and private friend challenges are part of the connected-account release.</p><span className="soft-tag">Supabase setup required</span></div></div>}

      <footer className="footer"><div className="footer-brand"><Droplets size={16}/> AQUA</div><span>Make every sip count. <span className="footer-heart">♥</span></span><span>Small sips. Big energy.</span></footer>
    </main>

    {showLog && <div className="modal-backdrop" onClick={()=>setShowLog(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="section-kicker">QUICK CHECK-IN</span><h2>Log a little water</h2></div><button className="icon-btn" onClick={()=>setShowLog(false)}><X size={19}/></button></div><p className="modal-desc">Every sip counts. How much did you drink?</p><div className="amount-options">{[150,200,250,300,500].map(n=><button key={n} className={amount===n?'selected':''} onClick={()=>setAmount(n)}>{n} ml</button>)}</div><label className="field-label">Or enter an amount (ml)</label><input className="amount-input" type="number" min="1" max="2000" value={amount} onChange={e=>setAmount(e.target.value)}/><button className="primary-btn full-btn modal-submit" onClick={addLog}><Plus size={17}/> Add to my day</button><p className="modal-safe"><ShieldCheck size={14}/> Log what you drank — don't drink extra just to reach a number.</p></div></div>}

    {showCreate && <div className="modal-backdrop" onClick={()=>setShowCreate(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="section-kicker">BRING YOUR PEOPLE TOGETHER</span><h2>Create a challenge</h2></div><button className="icon-btn" onClick={()=>setShowCreate(false)}><X size={19}/></button></div><p className="modal-desc">Start with a name. You can invite friends once accounts are connected.</p><label className="field-label">Challenge name</label><input className="amount-input" placeholder="e.g. The lunchtime sip club" value={challengeName} onChange={e=>setChallengeName(e.target.value)}/><div className="goal-note"><ShieldCheck size={15}/> Scores reward consistency and goal completion, not drinking the most.</div><button className="primary-btn full-btn modal-submit" onClick={createChallenge} disabled={!challengeName.trim()}><Plus size={17}/> Create my challenge</button></div></div>}

    {toast && <div className="toast"><span className="toast-check"><Check size={15}/></span>{toast}</div>}
  </div>;
}
export default App;