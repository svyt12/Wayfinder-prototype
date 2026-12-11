import { useEffect, useState } from "react";

type Tab = "home" | "chat" | "ar" | "circle" | "privacy";
type IconName =
  | Tab
  | "search"
  | "bell"
  | "shield"
  | "pin"
  | "spark"
  | "arrow"
  | "chevron"
  | "clock"
  | "walk"
  | "sun"
  | "users"
  | "building"
  | "send"
  | "mic"
  | "check"
  | "close"
  | "thumbUp"
  | "thumbDown"
  | "navigation"
  | "lock"
  | "trash"
  | "contact"
  | "help";

const iconPaths: Record<IconName, React.ReactNode> = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  chat: <><path d="M21 12a8 8 0 0 1-8 8H6l-4 2 1.4-5A9 9 0 1 1 21 12Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
  ar: <><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" /><path d="m9 15 3-6 3 6M10 13h4" /></>,
  circle: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 20c0-4 2.5-6 6-6s6 2 6 6M15 15c3.6-.2 6 1.5 6 5" /></>,
  privacy: <><path d="M12 3 4.5 6v5.5c0 4.7 3.2 8 7.5 9.5 4.3-1.5 7.5-4.8 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 2.8 7.7 7 9.5 4.2-1.8 7-5 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-5" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  spark: <><path d="m12 2 1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" /></>,
  arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  walk: <><circle cx="13" cy="4" r="2" /><path d="m10 22 2-7-3-3 2-5 4 3h4M14 14l4 3v5M8 16l-3 4" /></>,
  sun: <><circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-4 2.5-6 6-6s6 2 6 6M16 4.5a3 3 0 0 1 0 6M17 14c2.5.4 4 2.2 4 5" /></>,
  building: <><path d="M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 9h1M15 9h1M8 12h1M15 12h1" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  thumbUp: <><path d="M7 10v11H3V10h4ZM7 19c3 2 8 2 10 1l3-7c.5-2-1-3-3-3h-3l1-4c.3-2-2-3-3-1l-5 6" /></>,
  thumbDown: <><path d="M7 14V3H3v11h4ZM7 5c3-2 8-2 10-1l3 7c.5 2-1 3-3 3h-3l1 4c.3 2-2 3-3 1l-5-6" /></>,
  navigation: <><path d="m3 11 18-8-8 18-2-8-8-2Z" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
  trash: <><path d="M4 7h16M9 3h6l1 4H8l1-4ZM6 7l1 14h10l1-14M10 11v6M14 11v6" /></>,
  contact: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.7-5 3.3-7 8-7s7.3 2 8 7" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.3 2.3 0 1 1 3.7 1.8c-1 .7-1.5 1.1-1.5 2.2M12 17h.01" /></>,
};

function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <span className="signal">||||</span><span>5G</span><span className="battery"><i /></span>
      </div>
    </div>
  );
}

function Header({ title, eyebrow, back }: { title: string; eyebrow?: string; back?: () => void }) {
  return (
    <header className="page-header">
      <div className="flex items-center gap-3">
        {back && <button className="icon-btn" onClick={back} aria-label="Go back"><Icon name="chevron" className="rotate-180" /></button>}
        <div><p className="eyebrow">{eyebrow || "WAYFINDER"}</p><h1>{title}</h1></div>
      </div>
      <button className="icon-btn" aria-label="Help and safety guide" onClick={() => window.dispatchEvent(new Event("wayfinder-help"))}><Icon name="help" size={19} /></button>
    </header>
  );
}

function MapGraphic() {
  return (
    <div className="map">
      <svg viewBox="0 0 390 330" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <rect width="390" height="330" fill="#101615" />
        <g stroke="#27312f" strokeWidth="20" fill="none">
          <path d="M-30 60C70 82 100 30 185 45s100 70 230 30" />
          <path d="M70-30c5 75-10 120 25 175s18 130-15 220" />
          <path d="M280-20c-25 90 18 130-5 210s-6 110 20 170" />
          <path d="M-20 245c90-25 150 30 235 4s125-35 210-10" />
        </g>
        <g stroke="#1a2221" strokeWidth="2" fill="none">
          <path d="M-10 140h410M170 0v330M350 0v330M0 300h390" />
        </g>
        <path d="M54 316c24-40 42-66 55-101 12-32-17-58 4-88 22-32 52-49 73-85" stroke="#f2b94b" strokeWidth="14" opacity=".12" fill="none" strokeLinecap="round" />
        <path d="M54 316c24-40 42-66 55-101 12-32-17-58 4-88 22-32 52-49 73-85" stroke="#f4bd50" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="5 4" />
        <circle cx="55" cy="314" r="8" fill="#67d5c1" stroke="#d7fff7" strokeWidth="3" />
        <circle cx="186" cy="42" r="7" fill="#f4bd50" stroke="#fff2cf" strokeWidth="3" />
      </svg>
      <div className="map-label" style={{ top: 27, left: 196 }}>NORTH QUAY</div>
      <div className="map-label" style={{ bottom: 45, right: 25 }}>UNION WALK</div>
      <div className="haven-pin" style={{ top: 92, right: 48 }}><Icon name="shield" size={16} /><span>24/7 Security</span></div>
      <div className="map-pin hazard" style={{ top: 160, left: 49 }}><Icon name="sun" size={16} /></div>
      <div className="map-pin" style={{ bottom: 68, right: 74 }}><Icon name="building" size={16} /></div>
      <button className="location-btn" aria-label="Center map"><Icon name="navigation" size={19} /></button>
    </div>
  );
}

function Home({ onCompare, onPin }: { onCompare: () => void; onPin: () => void }) {
  const [activeFilters, setActiveFilters] = useState(["Streetlamp Illumination", "Foot-Traffic Density"]);
  const filters = ["Streetlamp Illumination", "Foot-Traffic Density", "Near Open Hubs"];
  return (
    <div className="screen">
      <Header title="Good evening, Maya" />
      <main className="content pb-nav">
        <button className="search-bar"><Icon name="search" size={19} /><span>Where are you walking to?</span><span className="search-end"><Icon name="mic" size={17} /></span></button>
        <div className="mcp-pill"><span className="pulse-dot" /><span>Stateless MCP Mode</span><strong>Active</strong><Icon name="shield" size={15} /></div>
        <MapGraphic />
        <section className="route-panel">
          <div className="section-title-row"><div><p className="eyebrow">ROUTE PREFERENCES</p><h2>What matters tonight?</h2></div><button className="text-link">Reset</button></div>
          <div className="chips">{filters.map((filter) => <button key={filter} className={`chip ${activeFilters.includes(filter) ? "selected" : ""}`} onClick={() => setActiveFilters((v) => v.includes(filter) ? v.filter((x) => x !== filter) : [...v, filter])}>{filter === filters[0] && <Icon name="sun" size={14} />}{filter === filters[1] && <Icon name="users" size={14} />}{filter === filters[2] && <Icon name="building" size={14} />}{filter}</button>)}</div>
          <div className="action-row">
            <button className="secondary-btn" onClick={onPin}><Icon name="pin" size={18} />Drop Pin</button>
            <button className="primary-btn flex-1" onClick={onCompare}>Find Wayfinder Safe Route<Icon name="arrow" size={18} /></button>
          </div>
        </section>
      </main>
    </div>
  );
}

const havens = [
  { name: "Campus Guard Post", meta: "120 m • Open 24 hours", icon: "shield" as IconName },
  { name: "Central LRT Hub", meta: "410 m • Open until 1:00 AM", icon: "building" as IconName },
  { name: "Night Owl Pharmacy", meta: "620 m • Open 24 hours", icon: "building" as IconName },
];

function Routes({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [selected, setSelected] = useState<"safe" | "fast">("safe");
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="screen">
      <Header title="Choose your route" eyebrow="3 ROUTES FOUND" back={onBack} />
      <main className="content pb-nav">
        <div className="route-summary"><div><span className="live-dot" /> Live route conditions</div><span>Updated now</span></div>
        <div className="comparison">
          <button className={`compare-card recommended ${selected === "safe" ? "active" : ""}`} onClick={() => setSelected("safe")}>
            <span className="recommend-tag"><Icon name="spark" size={12} /> RECOMMENDED</span><div className="route-radio"><i /></div><Icon name="shield" size={24} className="gold" /><h3>Wayfinder<br />Safe Route</h3><div className="route-time">18 <span>min</span></div><p>1.4 km</p><hr /><ul><li><Icon name="sun" size={14} />High illumination</li><li><Icon name="users" size={14} />High foot traffic</li><li><Icon name="shield" size={14} />2 Safe Havens</li></ul>
          </button>
          <button className={`compare-card ${selected === "fast" ? "active" : ""}`} onClick={() => setSelected("fast")}>
            <span className="fast-tag">FASTEST</span><div className="route-radio"><i /></div><Icon name="walk" size={24} /><h3>Fastest<br />Path</h3><div className="route-time">13 <span>min</span></div><p>1.1 km</p><hr /><ul className="muted-list"><li><Icon name="sun" size={14} />Unlit shortcut</li><li><Icon name="users" size={14} />Low foot traffic</li><li><Icon name="shield" size={14} />No Safe Havens</li></ul>
          </button>
        </div>
        <button className="drawer-header" onClick={() => setExpanded(!expanded)}><div className="flex items-center gap-3"><span className="drawer-icon"><Icon name="shield" size={18} /></span><div><p className="eyebrow">ALONG SAFE ROUTE</p><h2>Nearby Safe Havens</h2></div></div><Icon name="chevron" className={expanded ? "-rotate-90" : "rotate-90"} /></button>
        {expanded && <div className="haven-list">{havens.map((h, i) => <div className="haven-row" key={h.name}><span className="haven-icon"><Icon name={h.icon} size={19} /></span><div className="flex-1"><h3>{h.name} {i === 0 && <span className="verified"><Icon name="check" size={10} /></span>}</h3><p>{h.meta}</p><span className="open">Open Now</span></div><button className="reroute"><Icon name="navigation" size={15} /> Reroute</button></div>)}</div>}
        <button className="primary-btn w-full mt-4" onClick={onNext}>View Safe Havens <Icon name="arrow" size={18} /></button>
      </main>
    </div>
  );
}

function Chat({ onReport, onPreview }: { onReport: () => void; onPreview: () => void }) {
  return (
    <div className="screen">
      <Header title="Urban Context AI" />
      <main className="content chat-content pb-nav">
        <div className="secure-banner"><Icon name="shield" size={17} /><div><strong>Connected via Stateless MCP Host</strong><span>Zero Identity Exposure</span></div><span className="secure-live">SECURE</span></div>
        <div className="chat-day">TONIGHT • 9:41 PM</div>
        <div className="message user-message">What’s the weather, crowd density, and lighting like toward the LRT station?</div>
        <div className="ai-message-wrap"><div className="ai-avatar"><Icon name="spark" size={18} /></div><div><div className="message ai-message">Your walk to Central LRT looks comfortable right now. I checked live, anonymous urban signals along the route.</div><div className="context-grid"><div><Icon name="sun" /><strong>18°C</strong><span>Clear & dry</span></div><div><Icon name="users" /><strong>Moderate</strong><span>Crowd density</span></div><div><Icon name="sun" /><strong>82%</strong><span>Route lit</span></div></div><div className="chat-route-card"><div className="flex justify-between"><span className="recommend-tag"><Icon name="spark" size={11} /> SAFE MATCH</span><span>18 min</span></div><h3>Via Campus Walk</h3><p>Well-lit • 2 open safe havens</p><button onClick={onPreview}>Preview route <Icon name="arrow" size={15} /></button></div></div></div>
        <button className="quick-action" onClick={onReport}><span><Icon name="spark" size={17} /></span>Report Broken Streetlight via AI Agent<Icon name="chevron" size={17} /></button>
      </main>
      <div className="composer"><button aria-label="Voice input" className="voice-btn"><Icon name="mic" size={20} /></button><input aria-label="Message" placeholder="Ask about your route…" /><button aria-label="Send" className="send-btn"><Icon name="send" size={18} /></button></div>
    </div>
  );
}

function ARView({ exit, inspect, dropPin }: { exit: () => void; inspect: () => void; dropPin: () => void }) {
  return (
    <div className="screen ar-screen">
      <img src="/assets/ar-night-street.png" className="ar-bg" alt="Nighttime city sidewalk camera view" />
      <div className="ar-shade" />
      <div className="perspective-grid" />
      <div className="ar-top">
        <button className="exit-ar" onClick={exit}><Icon name="chevron" className="rotate-180" /> Exit to 2D Map</button>
        <div className="ar-status"><span className="pulse-dot" /> AR GUIDANCE</div>
      </div>
      <div className="webgl-tag">WEBGL 2.0 / OPENGL ES<br /><b>SPATIAL LAYER ACTIVE</b></div>
      <div className="haven-distance"><span><Icon name="shield" size={21} /></span><div><strong>Campus Guard Post</strong><p>120m ahead • Open</p></div><Icon name="chevron" /></div>
      <div className="safety-orb orb-one"><span /><small>LIGHTING<br /><b>VERIFIED</b></small></div>
      <div className="safety-orb orb-two"><span /></div>
      <div className="ar-arrow arrow-one"><i /><i /></div>
      <div className="ar-arrow arrow-two"><i /><i /></div>
      <button className="ar-pin-card" onClick={inspect}><div className="flex items-start gap-2"><span className="tiny-pin"><Icon name="pin" size={15} /></span><div><strong>Well-lit corridor</strong><p>4.8 ★ • Tap to inspect</p></div></div></button>
      <div className="spatial-ping"><span className="audio-wave"><i /><i /><i /><i /></span>Spatial Audio Ping: Safe Haven 120m Ahead</div>
      <div className="ar-bottom"><div className="next-direction"><Icon name="arrow" size={25} /><div><span>IN 80 METRES</span><strong>Continue straight</strong></div><b>12:08</b></div><button className="drop-verified" onClick={dropPin}><Icon name="pin" size={19} />Drop Verified Pin</button><div className="camera-note"><Icon name="shield" size={13} /> Camera feed is processed on-device</div></div>
    </div>
  );
}

function AudioWave({ label }: { label?: string }) {
  return <span className="wave-badge"><span className="audio-wave"><i /><i /><i /><i /></span>{label && <b>{label}</b>}</span>;
}

function Splash({ next }: { next: () => void }) {
  return (
    <div className="screen intro-screen">
      <div className="intro-glow" />
      <div className="intro-top"><span className="sdg-badge">UN SDG 5</span><span>GENDER EQUALITY</span></div>
      <div className="intro-mark"><Icon name="navigation" size={39} /></div>
      <p className="intro-brand">WAYFINDER</p>
      <h1>Every walk should feel like <em>your city.</em></h1>
      <p className="intro-copy">A privacy-first safety companion built to help women and night commuters move with confidence.</p>
      <div className="pledge-card">
        <p className="eyebrow">OUR PRIVACY PLEDGE</p>
        <div><Icon name="lock" /><span><strong>Zero location tracking</strong><small>Your route disappears when your walk ends.</small></span></div>
        <div><Icon name="shield" /><span><strong>You own every signal</strong><small>Anonymous by design. Never sold or profiled.</small></span></div>
      </div>
      <button className="primary-btn intro-cta" onClick={next}>Get Started <Icon name="arrow" /></button>
      <p className="intro-foot">Designed with safety, dignity, and autonomy at its core.</p>
    </div>
  );
}

function SignIn({ next, back }: { next: () => void; back: () => void }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="screen auth-screen">
      <button className="auth-back" onClick={back}><Icon name="chevron" className="rotate-180" /> Back</button>
      <div className="auth-mark"><Icon name="navigation" size={25} /></div>
      <p className="eyebrow">WELCOME BACK</p><h1>Sign in securely</h1>
      <p className="auth-copy">Your account verifies community reports without exposing your identity.</p>
      <div className="verified-session"><Icon name="shield" size={18} /><span><strong>Cryptographic Session Verified</strong><small>End-to-end protected connection</small></span><Icon name="check" size={15} /></div>
      <label className="auth-label">EMAIL ADDRESS</label><input className="auth-input" defaultValue="maya@wayfinder.community" />
      <label className="auth-label">PASSWORD</label><div className="password-wrap"><input className="auth-input" type={visible ? "text" : "password"} defaultValue="wayfinder-alpha" /><button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button></div>
      <div className="auth-meta"><label><input type="checkbox" defaultChecked /> Keep me signed in</label><button>Forgot password?</button></div>
      <button className="primary-btn w-full auth-submit" onClick={next}>Sign In & Continue <Icon name="arrow" /></button>
      <p className="auth-alt">New to Wayfinder? <button>Create a private account</button></p>
      <div className="privacy-note"><Icon name="lock" size={17} /><p>Authentication proves report legitimacy. It never links your identity to route queries or walk history.</p></div>
    </div>
  );
}

function SafeHavenDirectory({ back, navigate }: { back: () => void; navigate: () => void }) {
  const [audio, setAudio] = useState(true);
  const directory = [
    { name: "Taylor's University Security Post", distance: "120m", hours: "Open 24 hours", icon: "shield" as IconName },
    { name: "Subang Jaya Police Beat", distance: "380m", hours: "Open Now • Closes 2 AM", icon: "building" as IconName },
    { name: "24/7 LRT Transit Hub", distance: "610m", hours: "Open 24 hours", icon: "navigation" as IconName },
  ];
  return (
    <div className="screen">
      <Header title="Safe Havens" eyebrow="VERIFIED LOCAL ORGANISATIONS" back={back} />
      <main className="content pb-nav">
        <div className="search-bar directory-search"><Icon name="search" size={18} /><input placeholder="Search nearby safe havens" /></div>
        <div className="directory-map"><MapGraphic /></div>
        <div className="audio-control"><AudioWave /><div><strong>Voice Turn-by-Turn Guidance</strong><p>Spatial cues for nearby safe havens</p></div><Toggle on={audio} setOn={setAudio} /></div>
        <div className="directory-heading"><div><p className="eyebrow">3 OPEN NEARBY</p><h2>Along your safe route</h2></div><button>Map view</button></div>
        <div className="organisation-list">{directory.map((item, index) => <article key={item.name}><span className="organisation-icon"><Icon name={item.icon} size={20} /></span><div className="flex-1"><div className="flex items-center gap-1"><h3>{item.name}</h3><span className="verified"><Icon name="check" size={9} /></span></div><p><b>Open Now</b> • {item.hours}</p><small>{item.distance} from your route</small></div><button onClick={index === 0 ? navigate : undefined}><Icon name="navigation" size={15} /><AudioWave />Navigate</button></article>)}</div>
        <div className="spatial-audio-card"><AudioWave /><div><strong>Spatial Audio Ping</strong><p>Safe Haven 120m Ahead</p></div><span>ACTIVE</span></div>
      </main>
    </div>
  );
}

function ActiveNavigation({ back, ar }: { back: () => void; ar: () => void }) {
  const [audio, setAudio] = useState(true);
  const [rerouted, setRerouted] = useState(true);
  return (
    <div className="screen">
      <Header title="Navigating to Central LRT" eyebrow="12 MINUTES REMAINING" back={back} />
      <main className="content pb-nav nav2d-content">
        {rerouted && <div className="recalc-banner"><Icon name="sun" size={19} /><div><strong>Low lighting ahead</strong><p>Rerouting to a better-lit path</p></div><button onClick={() => setRerouted(false)}>Undo</button></div>}
        <div className="nav-map"><MapGraphic /><div className="route-progress"><span>1.1 km</span><b>•</b><span>12 min</span><b>•</b><span>Arrival 9:54 PM</span></div></div>
        <div className="turn-card"><span className="turn-icon"><Icon name="arrow" size={28} /></span><div><p>IN 80 METRES</p><h2>Continue straight</h2><small>Then turn left onto Campus Walk</small></div></div>
        <button className={`audio-guidance ${audio ? "active" : ""}`} onClick={() => setAudio(!audio)}><AudioWave /><div><strong>Audio Guidance: {audio ? "ON" : "OFF"}</strong><span>{audio ? "Voice and spatial cues enabled" : "Tap to resume voice cues"}</span></div><Toggle on={audio} /></button>
        <div className="fallback-tag"><Icon name="navigation" size={15} /><div><strong>2D Low-Bandwidth Mode</strong><p>Using 74% less data • GPS remains on-device</p></div><span>ACTIVE</span></div>
        <button className="secondary-btn w-full ar-launch" onClick={ar}><Icon name="ar" size={18} /> Switch to AR Heads-Up View</button>
      </main>
    </div>
  );
}

function ARInspection({ back }: { back: () => void }) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  return (
    <div className="screen ar-inspection">
      <img src="/assets/ar-night-street.png" className="ar-bg" alt="Nighttime city sidewalk camera view" /><div className="ar-shade" /><div className="perspective-grid" />
      <button className="exit-ar inspection-back" onClick={back}><Icon name="chevron" className="rotate-180" /> Back to AR</button>
      <div className="inspection-orb"><span /><i /></div>
      <div className="inspection-sheet">
        <div className="sheet-handle" />
        <div className="inspection-title"><span className="tiny-pin"><Icon name="sun" size={16} /></span><div><p className="eyebrow">VERIFIED COMMUNITY PIN</p><h2>Well-lit corridor</h2></div><span className="rating">4.8 ★</span></div>
        <div className="freshness"><span className="pulse-dot" /> Confirmed 14 minutes ago <b>• 128 verifications</b></div>
        <p className="inspection-copy">Continuous street lighting with visible campus security patrols. Sidewalk is clear and moderately busy.</p>
        <div className="rating-bars"><span>Lighting <i><b style={{ width: "92%" }} /></i><strong>Excellent</strong></span><span>Foot traffic <i><b style={{ width: "74%" }} /></i><strong>Moderate</strong></span></div>
        <p className="field-label">IS THIS STILL ACCURATE?</p>
        <div className="moderation-buttons"><button className={vote === "up" ? "active" : ""} onClick={() => setVote("up")}><Icon name="thumbUp" />Yes, helpful <small>128</small></button><button className={vote === "down" ? "active" : ""} onClick={() => setVote("down")}><Icon name="thumbDown" />Needs review <small>3</small></button></div>
        {vote && <button className="undo-vote" onClick={() => setVote(null)}>Response saved • Undo</button>}
      </div>
    </div>
  );
}

function DropPin({ back, done }: { back: () => void; done: () => void }) {
  const [category, setCategory] = useState("Broken Streetlight");
  const [confirming, setConfirming] = useState(false);
  const [chime, setChime] = useState(false);
  const categories = ["Broken Streetlight", "Isolated Area", "Well-Lit Guard Post"];
  const confirm = () => { setConfirming(false); setChime(true); window.setTimeout(done, 1200); };
  return (
    <div className="screen">
      <Header title="Drop a Safety Pin" eyebrow="COMMUNITY VERIFICATION" back={back} />
      <main className="content pb-nav">
        <div className="pin-map"><MapGraphic /><span className="pin-crosshair"><Icon name="pin" /></span><p>Drag map to fine-tune placement</p></div>
        <section className="pin-form"><p className="field-label">WHAT ARE YOU REPORTING?</p><div className="category-grid">{categories.map((item) => <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}><Icon name={item === categories[0] ? "sun" : item === categories[1] ? "users" : "shield"} size={18} />{item}</button>)}</div>
          <label className="field-label">OPTIONAL NOTE</label><textarea placeholder="Add a short, factual description…" defaultValue="Streetlight flickering near the north entrance." />
          <div className="privacy-note"><Icon name="shield" size={17} /><p><strong>Agent-signed, location-obfuscated</strong><br />Your exact coordinates and identity will not be published.</p></div>
          <button className="primary-btn w-full" onClick={() => setConfirming(true)}>Review Pin Placement <Icon name="arrow" /></button>
        </section>
      </main>
      {confirming && <div className="modal-backdrop"><div className="modal"><div className="modal-icon"><Icon name="pin" size={25} /></div><p className="eyebrow">ERROR PREVENTION CHECK</p><h2>Confirm Pin Placement</h2><p>You are publishing <strong>{category}</strong> near Union Walk, Block 4. Is this accurate and personally verified?</p><div className="confirm-summary"><Icon name="check" /><span><strong>Visible for 24 hours</strong><small>Community votes determine freshness</small></span></div><button className="primary-btn w-full" onClick={confirm}>Confirm & Publish Pin</button><button className="ghost-btn w-full" onClick={() => setConfirming(false)}>Go back and edit</button></div></div>}
      {chime && <div className="chime-toast"><AudioWave /><div><strong>Chime Played</strong><span>Pin verified and published</span></div><Icon name="check" /></div>}
    </div>
  );
}

function AgentReport({ back, done }: { back: () => void; done: () => void }) {
  const [published, setPublished] = useState(false);
  return (
    <div className="screen">
      <Header title="Verify Agent Report" eyebrow="HUMAN CONFIRMATION REQUIRED" back={back} />
      <main className="content pb-nav report-page">
        <div className="agent-seal"><span><Icon name="shield" size={30} /></span><div><p>CRYPTOGRAPHIC AI AGENT</p><h2>Identity Token Signed</h2><small>Human-verified submission • ZK proof valid</small></div><Icon name="check" size={19} /></div>
        <section className="report-preview"><p className="eyebrow">REPORT PREVIEW</p><h2>Broken streetlight</h2><p>Streetlight #U-184 is flickering and not providing continuous illumination near the north entrance of Union Walk.</p><div className="report-photo"><Icon name="sun" size={31} /><span>Visual evidence processed on-device</span></div><dl><div><dt>Submitting to</dt><dd>Subang Jaya City Council</dd></div><div><dt>Location</dt><dd>Approximate • Block-level only</dd></div><div><dt>Your identity</dt><dd className="teal">Not attached</dd></div><div><dt>Agent credential</dt><dd className="teal">Valid • Rotates in 08:42</dd></div></dl></section>
        <div className="consent-check"><Icon name="check" /><p>I confirm that I observed this hazard and the description is accurate.</p></div>
        <button className="primary-btn w-full" onClick={() => setPublished(true)}>{published ? "Report Published Securely" : "Sign & Publish Anonymously"}<Icon name={published ? "check" : "send"} /></button>
        {published && <button className="ghost-btn w-full" onClick={done}>Return to AI Assistant</button>}
      </main>
    </div>
  );
}

function CircleConsent({ active, incoming }: { active: () => void; incoming: () => void }) {
  const [consent, setConsent] = useState(false);
  return (
    <div className="screen"><Header title="Inner Circle" /><main className="content pb-nav">
      <div className="sharing-banner"><div className="sharing-icon"><Icon name="shield" size={23} /></div><div><p>STATUS</p><h2>Not Sharing</h2><span>Zero Location Footprint</span></div><span className="status-light" /></div>
      <button className="incoming-request-card" onClick={incoming}><span className="incoming-avatar">PK</span><div><p className="eyebrow">INCOMING CONSENT REQUEST</p><strong>Priya wants you to watch her walk</strong><small>Campus Library → SS15 LRT • Expires in 8 min</small></div><span className="request-count">1</span><Icon name="chevron" size={17} /></button>
      <section className="circle-intro"><p className="eyebrow">PRIVACY-FIRST SHARING</p><h2>Walk with someone you trust</h2><p>Your coordinates exist only for this walk, and only after both people agree.</p></section>
      <section className="settings-card"><label className="field-label">TRUSTED CONTACT</label><button className="contact-select"><span className="contact-avatar">JL</span><div><strong>Jordan Lee</strong><p>Inner Circle • Verified</p></div><Icon name="chevron" className="ml-auto rotate-90" /></button>
      {!consent ? <button className="consent-btn" onClick={() => setConsent(true)}><Icon name="contact" size={19} />Request Mutual Consent<Icon name="arrow" size={17} /></button> : <div className="consent-success"><span><Icon name="check" size={16} /></span><div><strong>Mutual consent confirmed</strong><p>Jordan approved this walk request</p></div></div>}
      <div className="handshake-steps"><span className="done"><Icon name="check" />You requested</span><i /><span className={consent ? "done" : ""}><Icon name={consent ? "check" : "clock"} />Jordan approves</span><i /><span><Icon name="lock" />Encrypted link</span></div></section>
      <div className="privacy-note"><Icon name="lock" size={18} /><p><strong>Anti-stalking protection</strong><br />No history, background tracking, or silent extensions.</p></div>
      <button className="primary-btn w-full start-share" disabled={!consent} onClick={active}><Icon name="navigation" />Start Sharing for This Walk</button>
      {!consent && <p className="disabled-help">Mutual consent is required before sharing can begin</p>}
    </main></div>
  );
}

function CircleActive({ stop }: { stop: () => void }) {
  const [stopped, setStopped] = useState(false);
  return (
    <div className="screen"><Header title="Live Walk Sharing" eyebrow="INNER CIRCLE ACTIVE" /><main className="content pb-nav">
      <div className="sharing-banner active"><div className="sharing-icon"><Icon name="navigation" size={23} /></div><div><p>STATUS</p><h2>{stopped ? "Sharing Stopped" : "Sharing with Jordan"}</h2><span>{stopped ? "Session data purged" : "Live • End-to-end encrypted"}</span></div><span className="status-light" /></div>
      <div className="arrival-card"><div className="arrival-ring"><strong>{stopped ? "—" : "12"}</strong><span>MIN</span></div><div><p className="eyebrow">AUTO-EXPIRES UPON ARRIVAL</p><h2>{stopped ? "Session ended" : "Home • 1.1 km away"}</h2><p>{stopped ? "No coordinates remain on this device." : "Expected arrival at 9:54 PM"}</p></div></div>
      <div className="active-map"><MapGraphic /><div className="contact-bubble"><span>JL</span><div><strong>Jordan is watching</strong><p>Last confirmed now</p></div></div></div>
      <div className="session-details"><div><Icon name="users" /><span><strong>Mutual consent</strong><small>Confirmed by both people</small></span><b>ACTIVE</b></div><div><Icon name="clock" /><span><strong>Automatic expiry</strong><small>On arrival or in 30 minutes</small></span><b>ON</b></div><div><Icon name="lock" /><span><strong>Coordinate stream</strong><small>Encrypted • No history stored</small></span><b>LIVE</b></div></div>
      {!stopped ? <button className="kill-switch" onClick={() => setStopped(true)}><span><Icon name="close" size={20} /></span><div>STOP SHARING<strong>KILL-SWITCH • PURGE NOW</strong></div></button> : <button className="secondary-btn w-full" onClick={stop}>Return to Inner Circle</button>}
    </main></div>
  );
}

function IncomingConsent({ back, accept, decline }: { back: () => void; accept: () => void; decline: () => void }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="screen">
      <Header title="Location Sharing Request" eyebrow="INNER CIRCLE • INCOMING" back={back} />
      <main className="content pb-nav">
        <div className="request-hero"><div className="request-avatar">PK<span><Icon name="check" size={10} /></span></div><p className="eyebrow">VERIFIED INNER CIRCLE CONTACT</p><h1>Priya would like you to watch her walk.</h1><p>She is walking from Campus Library to SS15 LRT and has asked you to monitor her temporary live location.</p></div>
        <div className="request-status"><span className="pulse-dot" /><div><strong>Request is waiting for your consent</strong><p>Expires automatically in 08:42</p></div><Icon name="clock" size={18} /></div>
        <section className="permission-card"><p className="field-label">YOU WILL BE ABLE TO SEE</p><div><Icon name="navigation" /><span><strong>Priya's live position</strong><small>Only while this walk is active</small></span><b>ALLOWED</b></div><div><Icon name="clock" /><span><strong>Arrival progress and ETA</strong><small>Auto-expires when she arrives</small></span><b>ALLOWED</b></div><div><Icon name="shield" /><span><strong>Safety status updates</strong><small>Route changes and safe-haven stops</small></span><b>ALLOWED</b></div></section>
        <div className="consent-boundary"><Icon name="lock" size={19} /><div><strong>Mutual consent boundary</strong><p>Accepting does not share your location. You cannot extend, record, or forward Priya's session.</p></div></div>
        <div className="request-route"><div><span className="route-point start" /><i /><span className="route-point finish" /></div><section><strong>Campus Library</strong><p>1.2 km • About 14 minutes</p><strong>SS15 LRT Station</strong></section><span>9:56 PM</span></div>
        <button className="primary-btn w-full consent-accept" onClick={() => setConfirming(true)}><Icon name="shield" />Accept & Monitor This Walk</button>
        <button className="secondary-btn w-full decline-btn" onClick={decline}>Decline Request</button>
        <p className="request-help">Priya will be notified of your choice. Declining never shares a reason.</p>
      </main>
      {confirming && <div className="modal-backdrop"><div className="modal"><div className="modal-icon consent-modal-icon"><Icon name="users" size={25} /></div><p className="eyebrow">MUTUAL CONSENT CHECK</p><h2>Watch Priya's walk?</h2><p>Priya will be notified that you accepted. Access ends automatically when she arrives, stops sharing, or you leave.</p><div className="confirm-summary"><Icon name="lock" /><span><strong>View-only encrypted session</strong><small>No download, replay, or background access</small></span></div><button className="primary-btn w-full" onClick={accept}>Confirm & Start Monitoring</button><button className="ghost-btn w-full" onClick={() => setConfirming(false)}>Not now</button></div></div>}
    </div>
  );
}

function ActiveMonitoring({ end }: { end: (reason: "left" | "arrived") => void }) {
  const [messageSent, setMessageSent] = useState(false);
  const [leaving, setLeaving] = useState(false);
  return (
    <div className="screen">
      <Header title="Priya's Live Walk" eyebrow="MONITORING • MUTUAL CONSENT ACTIVE" />
      <main className="content pb-nav">
        <div className="monitor-banner"><span className="monitor-avatar">PK</span><div><p>PRIYA IS SHARING</p><h2>Walking to SS15 LRT</h2><span><i /> Live position updated now</span></div><span className="encrypted-badge"><Icon name="lock" size={11} /> ENCRYPTED</span></div>
        <div className="monitor-map"><MapGraphic /><div className="walker-marker"><span>PK</span><i /></div><div className="monitor-destination"><Icon name="building" size={14} />SS15 LRT • 620m</div></div>
        <div className="monitor-progress"><div className="arrival-ring"><strong>8</strong><span>MIN</span></div><div><p className="eyebrow">EXPECTED ARRIVAL • 9:56 PM</p><h2>Priya is on the safe route</h2><p>High lighting • Moderate foot traffic</p></div><button onClick={() => end("arrived")} aria-label="Simulate arrival">Demo arrival</button></div>
        <div className="monitor-events"><p className="field-label">LIVE WALK STATUS</p><div className="current"><span><Icon name="walk" size={15} /></span><section><strong>Passing Campus Guard Post</strong><p>Now • Verified Safe Haven nearby</p></section></div><div><span><Icon name="navigation" size={15} /></span><section><strong>Route started</strong><p>6 minutes ago • Campus Library</p></section></div></div>
        <div className="monitor-actions"><button onClick={() => setMessageSent(true)}><Icon name={messageSent ? "check" : "chat"} /><span><strong>{messageSent ? "Check-in sent" : "Send check-in"}</strong><small>{messageSent ? "Priya was notified" : "Let Priya know you're here"}</small></span></button><a href="tel:+60123456789"><Icon name="contact" /><span><strong>Call Priya</strong><small>Opens your phone app</small></span></a></div>
        <div className="viewer-boundary"><Icon name="shield" /><p><strong>You are a trusted viewer, not a tracker.</strong><br />No route history is saved. Priya can stop sharing at any moment.</p></div>
        <button className="stop-monitoring" onClick={() => setLeaving(true)}><Icon name="close" size={17} />Stop Monitoring</button>
      </main>
      {leaving && <div className="modal-backdrop"><div className="modal"><div className="modal-icon consent-modal-icon"><Icon name="close" /></div><p className="eyebrow">LEAVE LIVE SESSION</p><h2>Stop monitoring Priya?</h2><p>Your access will end immediately. Priya can continue her walk and choose another trusted contact.</p><button className="primary-btn w-full" onClick={() => end("left")}>Stop Monitoring Now</button><button className="ghost-btn w-full" onClick={() => setLeaving(false)}>Keep Monitoring</button></div></div>}
    </div>
  );
}

function MonitoringEnded({ back, reason }: { back: () => void; reason: "left" | "arrived" }) {
  const arrived = reason === "arrived";
  return (
    <div className="screen">
      <Header title="Live Session Ended" eyebrow="INNER CIRCLE" />
      <main className="content pb-nav ended-content">
        <div className="ended-symbol"><Icon name={arrived ? "check" : "lock"} size={34} /></div>
        <p className="eyebrow">{arrived ? "ARRIVAL CONFIRMED" : "MONITORING STOPPED"}</p>
        <h1>{arrived ? "Priya arrived safely." : "Your access has ended."}</h1>
        <p>{arrived ? "Her live sharing session auto-expired when she reached SS15 LRT." : "Priya was notified that you left the live monitoring session."}</p>
        <div className="purge-receipt"><div><Icon name="trash" /><span><strong>Live coordinates purged</strong><small>No route history retained</small></span><Icon name="check" /></div><div><Icon name="lock" /><span><strong>Encryption keys destroyed</strong><small>This session cannot be reopened</small></span><Icon name="check" /></div><div><Icon name="contact" /><span><strong>Consent link expired</strong><small>A new request is required next time</small></span><Icon name="check" /></div></div>
        <div className="session-receipt"><p className="field-label">SESSION RECEIPT</p><span><b>Contact</b>Priya Kumar</span><span><b>Duration</b>{arrived ? "14 minutes" : "6 minutes"}</span><span><b>Data retained</b>None</span><small><Icon name="shield" size={12} /> Cryptographically verified expiry</small></div>
        <button className="primary-btn w-full" onClick={back}>Return to Inner Circle</button>
        <button className="ghost-btn w-full">Send Priya a message</button>
      </main>
    </div>
  );
}

function HelpGuide({ back }: { back: () => void }) {
  const [open, setOpen] = useState(0);
  const guides = [
    { title: "AR symbols & Safety Orbs", icon: "ar" as IconName, text: "Amber orbs mark verified lighting and activity. Teal shields indicate staffed Safe Havens. Anchored chevrons remain grounded to the recommended sidewalk." },
    { title: "Community moderation", icon: "thumbUp" as IconName, text: "Upvote only what you can currently verify. Stale, inaccurate, or abusive pins should be marked for review. Reports automatically expire." },
    { title: "Spatial audio cues", icon: "mic" as IconName, text: "Soft directional pings indicate nearby Safe Havens. Voice guidance can be muted at any time without interrupting navigation." },
    { title: "Privacy & session controls", icon: "lock" as IconName, text: "Route requests are stateless. Inner Circle coordinates are temporary and the kill-switch immediately purges the live session." },
  ];
  return (
    <div className="screen"><Header title="Help & Safety Guide" eyebrow="ALWAYS AVAILABLE" back={back} /><main className="content pb-nav">
      <div className="help-hero"><Icon name="help" size={28} /><div><h2>How can we help?</h2><p>Understand every symbol and safety control.</p></div></div>
      <p className="eyebrow help-label">USING WAYFINDER</p><div className="guide-list">{guides.map((g, i) => <button className={open === i ? "open" : ""} key={g.title} onClick={() => setOpen(i)}><span><Icon name={g.icon} size={20} /></span><div><strong>{g.title}</strong>{open === i && <p>{g.text}</p>}</div><Icon name="chevron" className={open === i ? "-rotate-90" : "rotate-90"} /></button>)}</div>
      <p className="eyebrow help-label">QUICK-DIAL RESOURCES</p><div className="resource-list"><a href="tel:999"><span className="resource-icon"><Icon name="shield" /></span><div><strong>Malaysia Emergency Services</strong><p>Police, fire, or medical emergency</p></div><b>999</b></a><a href="tel:+60356295678"><span className="resource-icon"><Icon name="building" /></span><div><strong>Taylor's Campus Security</strong><p>24/7 security assistance</p></div><b>CALL</b></a><a href="tel:15999"><span className="resource-icon"><Icon name="contact" /></span><div><strong>Talian Kasih Support Line</strong><p>24-hour support and counselling</p></div><b>15999</b></a></div>
      <div className="help-note"><Icon name="shield" /><p><strong>If you are in immediate danger</strong><br />Move toward a staffed, well-lit place and contact local emergency services. Wayfinder supports, but does not replace, emergency response.</p></div>
    </main></div>
  );
}

function Toggle({ on, setOn, locked = false }: { on: boolean; setOn?: (v: boolean) => void; locked?: boolean }) {
  return <button className={`toggle ${on ? "on" : ""}`} onClick={() => !locked && setOn?.(!on)} aria-pressed={on} aria-label={on ? "Enabled" : "Disabled"}><span /></button>;
}

function InnerCircle() {
  const [contact, setContact] = useState("Jordan Lee");
  const [sharing, setSharing] = useState(false);
  const [consent, setConsent] = useState(false);
  const [expiry, setExpiry] = useState(true);
  return (
    <div className="screen">
      <Header title="Inner Circle" />
      <main className="content pb-nav">
        <div className={`sharing-banner ${sharing ? "active" : ""}`}><div className="sharing-icon"><Icon name={sharing ? "navigation" : "shield"} size={23} /></div><div><p>STATUS</p><h2>{sharing ? "Sharing with Jordan" : "Not Sharing"}</h2><span>{sharing ? "Live • Auto-expires on arrival" : "Zero Location Footprint"}</span></div><span className="status-light" /></div>
        <section className="circle-intro"><p className="eyebrow">PRIVACY-FIRST SHARING</p><h2>Walk with someone you trust</h2><p>Your live coordinates exist only for this walk, and only after both people agree.</p></section>
        <section className="settings-card">
          <label className="field-label">TRUSTED CONTACT</label>
          <button className="contact-select"><span className="contact-avatar">{contact.split(" ").map((x) => x[0]).join("")}</span><div><strong>{contact}</strong><p>Inner Circle • Verified</p></div><Icon name="chevron" className="ml-auto rotate-90" /></button>
          {!consent ? <button className="consent-btn" onClick={() => setConsent(true)}><Icon name="contact" size={19} /> Request Mutual Consent <Icon name="arrow" size={17} /></button> : <div className="consent-success"><span><Icon name="check" size={16} /></span><div><strong>Mutual consent confirmed</strong><p>Jordan approved this walk request</p></div></div>}
          <div className="setting-line"><div><strong>Auto-expire when I get home</strong><p>Immediately purges the sharing session</p></div><Toggle on={expiry} setOn={setExpiry} /></div>
        </section>
        <div className="privacy-note"><Icon name="lock" size={18} /><p><strong>Anti-stalking protection</strong><br />No history, no background tracking, no silent extensions.</p></div>
        {!sharing ? <button className="primary-btn w-full start-share" disabled={!consent} onClick={() => setSharing(true)}><Icon name="navigation" size={19} /> Start Sharing for This Walk</button> : <button className="kill-switch" onClick={() => { setSharing(false); setConsent(false); }}><span><Icon name="close" size={20} /></span><div>STOP SHARING<strong>KILL-SWITCH • PURGE NOW</strong></div></button>}
        {!consent && <p className="disabled-help">Mutual consent is required before sharing can begin</p>}
      </main>
    </div>
  );
}

function Privacy() {
  const [ram, setRam] = useState(true);
  const [gps, setGps] = useState(true);
  const [audio, setAudio] = useState(true);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [purged, setPurged] = useState(false);
  const settings = [
    { icon: "lock" as IconName, title: "RAM-Only Anonymous Mode", text: "Auto-wipe on app close", control: <Toggle on={ram} setOn={setRam} /> },
    { icon: "navigation" as IconName, title: "GPS Coordinate Obfuscation", text: "Share block-level location only", control: <Toggle on={gps} setOn={setGps} /> },
    { icon: "mic" as IconName, title: "Spatial Audio Cues", text: "Directional safe-haven chimes", control: <Toggle on={audio} setOn={setAudio} /> },
    { icon: "building" as IconName, title: "2D Low-Bandwidth Mode", text: "Reduce data use and disable camera", control: <Toggle on={lowBandwidth} setOn={setLowBandwidth} /> },
  ];
  return (
    <div className="screen">
      <Header title="Privacy & Identity" />
      <main className="content pb-nav">
        <div className="privacy-hero"><div className="shield-rings"><Icon name="shield" size={30} /></div><div><span>YOUR PRIVACY STATUS</span><h2>Fully protected</h2><p>{[ram, gps, audio].filter(Boolean).length + 1} core safeguards active</p></div><Icon name="check" size={20} className="hero-check" /></div>
        <section className="sovereignty"><p className="eyebrow">DATA SOVEREIGNTY</p><h2>You are in control</h2><p>Wayfinder cannot sell what it never stores. Change any setting at any time.</p></section>
        <div className="privacy-settings">{settings.map((s) => <div className="privacy-row" key={s.title}><span className="privacy-icon"><Icon name={s.icon} size={20} /></span><div className="flex-1"><h3>{s.title}</h3><p>{s.text}</p></div>{s.control || <span className="verified-badge"><Icon name="check" size={11} />{s.badge}</span>}</div>)}</div>
        <section className="identity-card"><div className="flex justify-between items-start"><div><p className="eyebrow">AGENT IDENTITY</p><h3>Wayfinder Reporting Agent</h3></div><span className="verified-badge"><Icon name="check" size={11} /> VALID</span></div><div className="token">wf_agent •••• 7A2F <button>View proof</button></div><p><Icon name="lock" size={13} /> Rotating zero-knowledge credential</p></section>
        <button className="purge-btn" onClick={() => setPurged(true)}><Icon name="trash" size={18} />{purged ? "All Session Data Wiped" : "Wipe All Session Data"}</button>
        <p className="purge-note">{purged ? "No local session data remains on this device." : "This cannot be undone. Your saved preferences will remain."}</p>
      </main>
    </div>
  );
}

const navItems: { id: Tab; label: string }[] = [
  { id: "home", label: "Home" }, { id: "chat", label: "AI Chat" }, { id: "ar", label: "AR View" }, { id: "circle", label: "Inner Circle" }, { id: "privacy", label: "Privacy" },
];

function BottomNav({ active, setActive }: { active: Tab; setActive: (tab: Tab) => void }) {
  return <nav className="bottom-nav" aria-label="Main navigation">{navItems.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => setActive(item.id)}><span className="nav-icon"><Icon name={item.id} size={21} /></span><span>{item.label}</span></button>)}</nav>;
}

const screenTitles = [
  "Privacy Pledge", "Verified Sign In", "Home Safety Map", "Route Comparison", "Safe-Haven Directory",
  "Active 2D Navigation", "XR / AR Navigation", "AR Pin Inspection", "Drop Safety Pin", "Urban Context AI",
  "Agent Report", "Mutual Consent", "Active Sharing", "Privacy Controls", "Help & Resources",
  "Incoming Consent Request", "Monitor Contact Live", "Monitoring Ended",
];

function ScreenJump({ screen, setScreen }: { screen: number; setScreen: (screen: number) => void }) {
  return <label className="screen-jump"><span>SCREEN JUMP</span><select value={screen} onChange={(e) => setScreen(Number(e.target.value))} aria-label="Jump to storyboard screen">{screenTitles.map((title, index) => <option value={index + 1} key={title}>{index + 1} — {title}</option>)}</select><b>{String(screen).padStart(2, "0")}/18</b></label>;
}

export default function App() {
  const [screen, setScreen] = useState(1);
  const [previousScreen, setPreviousScreen] = useState(3);
  const [monitorEndReason, setMonitorEndReason] = useState<"left" | "arrived">("arrived");
  const go = (next: number) => { setPreviousScreen(screen); setScreen(next); };
  useEffect(() => {
    const openHelp = () => { setPreviousScreen(screen); setScreen(15); };
    window.addEventListener("wayfinder-help", openHelp);
    return () => window.removeEventListener("wayfinder-help", openHelp);
  }, [screen]);
  const activeTab: Tab = screen === 10 || screen === 11 ? "chat" : screen === 7 || screen === 8 || screen === 9 ? "ar" : screen === 12 || screen === 13 || screen >= 16 ? "circle" : screen === 14 || screen === 15 ? "privacy" : "home";
  const navigateTab = (tab: Tab) => {
    const destinations: Record<Tab, number> = { home: 3, chat: 10, ar: 7, circle: 12, privacy: 14 };
    go(destinations[tab]);
  };
  return (
    <div className="app-shell">
      <div className="brand-panel">
        <div className="brand-mark"><Icon name="navigation" size={28} /></div>
        <p>WAYFINDER</p><h1>Move through<br />your city with<br /><em>confidence.</em></h1>
        <div className="brand-rule" /><span>Privacy-first urban navigation.<br />Built for every walk home.</span>
      </div>
      <div className="phone">
        <ScreenJump screen={screen} setScreen={(next) => { setPreviousScreen(screen); setScreen(next); }} />
        <StatusBar />
        {screen === 1 && <Splash next={() => go(2)} />}
        {screen === 2 && <SignIn back={() => go(1)} next={() => go(3)} />}
        {screen === 3 && <Home onCompare={() => go(4)} onPin={() => go(9)} />}
        {screen === 4 && <Routes onBack={() => go(3)} onNext={() => go(5)} />}
        {screen === 5 && <SafeHavenDirectory back={() => go(4)} navigate={() => go(6)} />}
        {screen === 6 && <ActiveNavigation back={() => go(5)} ar={() => go(7)} />}
        {screen === 7 && <ARView exit={() => go(6)} inspect={() => go(8)} dropPin={() => go(9)} />}
        {screen === 8 && <ARInspection back={() => go(7)} />}
        {screen === 9 && <DropPin back={() => go(3)} done={() => go(3)} />}
        {screen === 10 && <Chat onReport={() => go(11)} onPreview={() => go(4)} />}
        {screen === 11 && <AgentReport back={() => go(10)} done={() => go(10)} />}
        {screen === 12 && <CircleConsent active={() => go(13)} incoming={() => go(16)} />}
        {screen === 13 && <CircleActive stop={() => go(12)} />}
        {screen === 14 && <Privacy />}
        {screen === 15 && <HelpGuide back={() => go(previousScreen === 15 ? 3 : previousScreen)} />}
        {screen === 16 && <IncomingConsent back={() => go(12)} decline={() => go(12)} accept={() => go(17)} />}
        {screen === 17 && <ActiveMonitoring end={(reason) => { setMonitorEndReason(reason); go(18); }} />}
        {screen === 18 && <MonitoringEnded reason={monitorEndReason} back={() => go(12)} />}
        {screen >= 3 && <BottomNav active={activeTab} setActive={navigateTab} />}
      </div>
      <div className="side-note"><span>01 — 18</span><p>INTERACTIVE ALPHA<br />STORYBOARD PROTOTYPE</p></div>
    </div>
  );
}
