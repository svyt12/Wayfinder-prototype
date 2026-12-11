import { useState } from "react";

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
  | "contact";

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
      <button className="icon-btn" aria-label="Notifications"><Icon name="bell" size={19} /><span className="notification-dot" /></button>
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

function Home({ onCompare }: { onCompare: () => void }) {
  const [pinModal, setPinModal] = useState(false);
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
            <button className="secondary-btn" onClick={() => setPinModal(true)}><Icon name="pin" size={18} />Drop Pin</button>
            <button className="primary-btn flex-1" onClick={onCompare}>Find Wayfinder Safe Route<Icon name="arrow" size={18} /></button>
          </div>
        </section>
      </main>
      {pinModal && <div className="modal-backdrop" onClick={() => setPinModal(false)}><div className="modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setPinModal(false)}><Icon name="close" /></button><div className="modal-icon"><Icon name="pin" size={25} /></div><p className="eyebrow">COMMUNITY REPORT</p><h2>Confirm Pin Placement</h2><p>Your pin will appear near <strong>Union Walk & 4th</strong>. Add only what you can personally verify.</p><div className="mini-map"><span className="pin-pulse"><Icon name="pin" size={20} /></span></div><button className="primary-btn w-full" onClick={() => setPinModal(false)}>Confirm & Continue</button><button className="ghost-btn w-full" onClick={() => setPinModal(false)}>Cancel</button></div></div>}
    </div>
  );
}

const havens = [
  { name: "Campus Guard Post", meta: "120 m • Open 24 hours", icon: "shield" as IconName },
  { name: "Central LRT Hub", meta: "410 m • Open until 1:00 AM", icon: "building" as IconName },
  { name: "Night Owl Pharmacy", meta: "620 m • Open 24 hours", icon: "building" as IconName },
];

function Routes({ onBack }: { onBack: () => void }) {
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
        <button className="primary-btn w-full mt-4">Start Safe Route <Icon name="arrow" size={18} /></button>
      </main>
    </div>
  );
}

function Chat() {
  const [report, setReport] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="screen">
      <Header title="Urban Context AI" />
      <main className="content chat-content pb-nav">
        <div className="secure-banner"><Icon name="shield" size={17} /><div><strong>Connected via Stateless MCP Host</strong><span>Zero Identity Exposure</span></div><span className="secure-live">SECURE</span></div>
        <div className="chat-day">TONIGHT • 9:41 PM</div>
        <div className="message user-message">What’s the weather, crowd density, and lighting like toward the LRT station?</div>
        <div className="ai-message-wrap"><div className="ai-avatar"><Icon name="spark" size={18} /></div><div><div className="message ai-message">Your walk to Central LRT looks comfortable right now. I checked live, anonymous urban signals along the route.</div><div className="context-grid"><div><Icon name="sun" /><strong>18°C</strong><span>Clear & dry</span></div><div><Icon name="users" /><strong>Moderate</strong><span>Crowd density</span></div><div><Icon name="sun" /><strong>82%</strong><span>Route lit</span></div></div><div className="chat-route-card"><div className="flex justify-between"><span className="recommend-tag"><Icon name="spark" size={11} /> SAFE MATCH</span><span>18 min</span></div><h3>Via Campus Walk</h3><p>Well-lit • 2 open safe havens</p><button>View route <Icon name="arrow" size={15} /></button></div></div></div>
        <button className="quick-action" onClick={() => setReport(true)}><span><Icon name="spark" size={17} /></span>Report Broken Streetlight via AI Agent<Icon name="chevron" size={17} /></button>
        {sent && <div className="sent-note"><Icon name="check" size={16} /> Report submitted anonymously</div>}
      </main>
      <div className="composer"><button aria-label="Voice input" className="voice-btn"><Icon name="mic" size={20} /></button><input aria-label="Message" placeholder="Ask about your route…" /><button aria-label="Send" className="send-btn"><Icon name="send" size={18} /></button></div>
      {report && <div className="modal-backdrop" onClick={() => setReport(false)}><div className="modal report-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setReport(false)}><Icon name="close" /></button><div className="token-badge"><Icon name="shield" size={23} /><span>CRYPTOGRAPHIC AI AGENT<br /><strong>IDENTITY TOKEN SIGNED</strong></span><Icon name="check" size={18} /></div><p className="eyebrow">VERIFY AGENT ACTION</p><h2>Report broken streetlight?</h2><p>The AI agent will submit this verified report for <strong>Streetlight #U-184</strong>. Your identity and location history are never attached.</p><div className="report-data"><span>Authority</span><strong>City Works • Lighting</strong><span>Approx. location</span><strong>Union Walk, Block 4</strong></div><button className="primary-btn w-full" onClick={() => { setReport(false); setSent(true); }}>Sign & Submit Anonymously</button></div></div>}
    </div>
  );
}

function ARView({ exit }: { exit: () => void }) {
  const [voted, setVoted] = useState<"up" | "down" | null>(null);
  return (
    <div className="screen ar-screen">
      <img src="/assets/ar-night-street.png" className="ar-bg" alt="Nighttime city sidewalk camera view" />
      <div className="ar-shade" />
      <div className="ar-top">
        <button className="exit-ar" onClick={exit}><Icon name="chevron" className="rotate-180" /> Exit to 2D Map</button>
        <div className="ar-status"><span className="pulse-dot" /> AR GUIDANCE</div>
      </div>
      <div className="haven-distance"><span><Icon name="shield" size={21} /></span><div><strong>Campus Guard Post</strong><p>120m ahead • Open</p></div><Icon name="chevron" /></div>
      <div className="safety-orb orb-one"><span /><small>LIGHTING<br /><b>VERIFIED</b></small></div>
      <div className="safety-orb orb-two"><span /></div>
      <div className="ar-arrow arrow-one"><i /><i /></div>
      <div className="ar-arrow arrow-two"><i /><i /></div>
      <div className="ar-pin-card"><div className="flex items-start gap-2"><span className="tiny-pin"><Icon name="pin" size={15} /></span><div><strong>Well-lit corridor</strong><p>4.8 ★ Community Rating</p></div></div><div className="vote-row"><span>Helpful?</span><button className={voted === "up" ? "voted" : ""} onClick={() => setVoted("up")}><Icon name="thumbUp" size={15} /> 128</button><button className={voted === "down" ? "voted" : ""} onClick={() => setVoted("down")}><Icon name="thumbDown" size={15} /> 3</button></div></div>
      <div className="ar-bottom"><div className="next-direction"><Icon name="arrow" size={25} /><div><span>IN 80 METRES</span><strong>Continue straight</strong></div><b>12:08</b></div><button className="drop-verified"><Icon name="pin" size={19} />Drop Verified Pin</button><div className="camera-note"><Icon name="shield" size={13} /> Camera feed is processed on-device</div></div>
    </div>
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
  const [mcp, setMcp] = useState(true);
  const [ram, setRam] = useState(true);
  const [purged, setPurged] = useState(false);
  const settings = [
    { icon: "spark" as IconName, title: "Stateless MCP Urban Context Queries", text: "Queries are never linked to your identity", control: <Toggle on={mcp} setOn={setMcp} /> },
    { icon: "shield" as IconName, title: "Cryptographic AI Agent Signing", text: "For verified hazard reports", badge: "VERIFIED" },
    { icon: "lock" as IconName, title: "RAM-Only Anonymous Mode", text: "Auto-wipe on app close", control: <Toggle on={ram} setOn={setRam} /> },
    { icon: "users" as IconName, title: "Mutual Consent Handshake", text: "Required for Inner Circle sharing", badge: "REQUIRED" },
  ];
  return (
    <div className="screen">
      <Header title="Privacy & Identity" />
      <main className="content pb-nav">
        <div className="privacy-hero"><div className="shield-rings"><Icon name="shield" size={30} /></div><div><span>YOUR PRIVACY STATUS</span><h2>Fully protected</h2><p>4 of 4 safeguards active</p></div><Icon name="check" size={20} className="hero-check" /></div>
        <section className="sovereignty"><p className="eyebrow">DATA SOVEREIGNTY</p><h2>You are in control</h2><p>Wayfinder cannot sell what it never stores. Change any setting at any time.</p></section>
        <div className="privacy-settings">{settings.map((s) => <div className="privacy-row" key={s.title}><span className="privacy-icon"><Icon name={s.icon} size={20} /></span><div className="flex-1"><h3>{s.title}</h3><p>{s.text}</p></div>{s.control || <span className="verified-badge"><Icon name="check" size={11} />{s.badge}</span>}</div>)}</div>
        <section className="identity-card"><div className="flex justify-between items-start"><div><p className="eyebrow">AGENT IDENTITY</p><h3>Wayfinder Reporting Agent</h3></div><span className="verified-badge"><Icon name="check" size={11} /> VALID</span></div><div className="token">wf_agent •••• 7A2F <button>View proof</button></div><p><Icon name="lock" size={13} /> Rotating zero-knowledge credential</p></section>
        <button className="purge-btn" onClick={() => setPurged(true)}><Icon name="trash" size={18} />{purged ? "Session & Cache Data Purged" : "Purge All Session & Cache Data"}</button>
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

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [routes, setRoutes] = useState(false);
  const navigate = (next: Tab) => { setTab(next); setRoutes(false); };
  return (
    <div className="app-shell">
      <div className="brand-panel">
        <div className="brand-mark"><Icon name="navigation" size={28} /></div>
        <p>WAYFINDER</p><h1>Move through<br />your city with<br /><em>confidence.</em></h1>
        <div className="brand-rule" /><span>Privacy-first urban navigation.<br />Built for every walk home.</span>
      </div>
      <div className="phone">
        <StatusBar />
        {tab === "home" && (routes ? <Routes onBack={() => setRoutes(false)} /> : <Home onCompare={() => setRoutes(true)} />)}
        {tab === "chat" && <Chat />}
        {tab === "ar" && <ARView exit={() => navigate("home")} />}
        {tab === "circle" && <InnerCircle />}
        {tab === "privacy" && <Privacy />}
        {tab !== "ar" && <BottomNav active={tab} setActive={navigate} />}
      </div>
      <div className="side-note"><span>01 — 05</span><p>INTERACTIVE<br />MOBILE PROTOTYPE</p></div>
    </div>
  );
}
