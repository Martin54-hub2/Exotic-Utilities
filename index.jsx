import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');`;

const T = {
  bg: "#030712", surface: "#0a0f1a", card: "#0c1222", cardHover: "#101829",
  border: "rgba(255,255,255,0.05)", borderHover: "rgba(99,144,255,0.3)",
  blue: "#6390ff", blueBright: "#7ba4ff", blueDim: "rgba(99,144,255,0.1)",
  blueGlow: "rgba(99,144,255,0.3)", accent: "#818cf8",
  white: "#f0f2f8", gray: "#6b7280", grayLight: "#9ca3af", grayDark: "#1f2937",
};

const DISCORD = "https://discord.gg/tfvNFNmHMY";

const STATS = [
  { value: "20+", label: "Bots Delivered" },
  { value: "4.9/5", label: "Client Rating" },
  { value: "25+", label: "Happy Customers" },
  { value: "24/7", label: "Support" },
];

const PACKAGES = [
  { name: "Basic", price: "5", tag: "Simple & affordable", icon: "⚡", features: ["Up to 3 custom commands", "Basic moderation (kick/ban/mute)", "Welcome messages", "24h delivery", "3 days free support"], excluded: ["Ticket system", "Review system", "Economy", "Source code"] },
  { name: "Standard", price: "10", tag: "Best value", popular: true, icon: "🔥", features: ["Up to 10 custom commands", "Full moderation suite", "Welcome system + auto-roles", "Ticket system w/ transcripts", "Review system", "Embed builder", "12h delivery", "14 days free support"], excluded: ["Economy system", "Source code"] },
  { name: "Premium", price: "20", tag: "Everything included", icon: "💎", features: ["Unlimited custom commands", "Everything in Standard", "Economy / currency system", "Auto-mod & logging", "Custom utilities & tools", "Music or AI features", "6h priority delivery", "30 days priority support", "Source code included"], excluded: [] },
];

const FEATURES = [
  { icon: "🛡️", title: "Moderation", desc: "Auto-mod, logging, warnings, bans, mutes, and purge — fully configured to your server's rules.", cat: "core" },
  { icon: "🎫", title: "Ticket System", desc: "Support tickets with HTML transcripts, staff claiming, user management, and premium panel embeds.", cat: "core" },
  { icon: "⭐", title: "Review System", desc: "Star-rated reviews with clean embeds, user profiles, stats tracking, and banner images.", cat: "core" },
  { icon: "👋", title: "Welcome System", desc: "Canvas welcome cards with avatars, auto-roles, custom messages, and member counts.", cat: "core" },
  { icon: "💰", title: "Economy", desc: "Full currency systems with shops, daily rewards, gambling, transfers, and leaderboards.", cat: "advanced" },
  { icon: "🎵", title: "Music", desc: "High-quality music playback with queue management, filters, and playlist support.", cat: "advanced" },
  { icon: "🤖", title: "AI Features", desc: "ChatGPT integration, image generation, and smart auto-responses powered by AI.", cat: "advanced" },
  { icon: "📊", title: "Logging", desc: "Comprehensive audit logs for messages, roles, channels, joins, leaves, and mod actions.", cat: "core" },
  { icon: "🎮", title: "Mini Games", desc: "Trivia, 8ball, coinflip, RPS, and custom games to keep your community engaged.", cat: "fun" },
  { icon: "📢", title: "Announcements", desc: "Rich embed announcements with colors, images, thumbnails, and @everyone pings.", cat: "core" },
  { icon: "🔧", title: "Utilities", desc: "Server info, user lookup, avatar commands, Robux converter, and custom tools.", cat: "fun" },
  { icon: "🔒", title: "Auto-Mod", desc: "Anti-spam, anti-link, word filters, raid protection, and verification systems.", cat: "advanced" },
];

const STEPS = [
  { n: "01", title: "Join Our Discord", desc: "Click the Discord button and join the Exotic Utilities server.", icon: "💬" },
  { n: "02", title: "Open a Ticket", desc: "Open a support ticket and tell us exactly what you need for your bot.", icon: "🎫" },
  { n: "03", title: "We Build It", desc: "Our team builds your bot from scratch with updates along the way.", icon: "⚙️" },
  { n: "04", title: "Delivered & Live", desc: "Your bot is delivered, tested, and set up live in your server.", icon: "🚀" },
];

const REVIEWS = [
  { name: "zy", stars: 5, text: "Best bot devs. Got my full server bot in under 12 hours. Clean code, clean embeds, 10/10.", avatar: "Z" },
  { name: "kxiro", stars: 5, text: "Ordered Standard and it blew me away. Ticket system is insane and the welcome cards are fire.", avatar: "K" },
  { name: "marsh", stars: 5, text: "Premium package was worth it. Economy, music, the whole thing. Legit team.", avatar: "M" },
  { name: "volt", stars: 4, text: "Solid work. Quick turnaround and they actually listen to feedback. Will order again.", avatar: "V" },
  { name: "astro", stars: 5, text: "Cheapest prices for this quality. Bot looks like I paid way more. Highly recommend.", avatar: "A" },
  { name: "nyx", stars: 5, text: "Needed a custom mod bot ASAP. Delivered in 6 hours. Absolute legends.", avatar: "N" },
];

const FAQ = [
  { q: "How long does delivery take?", a: "Basic bots within 24h, Standard within 12h, Premium within 6h. Complex custom features may take slightly longer." },
  { q: "Do I get the source code?", a: "Source code is included with Premium. Basic and Standard include hosting help. Add source code to any package for a small fee." },
  { q: "What if I need changes after delivery?", a: "Every package includes free support (3-30 days). We'll make adjustments and fix issues at no extra cost." },
  { q: "Can I request features not listed?", a: "Absolutely. Open a ticket describing what you need and we'll give you a quote." },
  { q: "What payment methods do you accept?", a: "PayPal, Cashapp, Crypto, and Robux. All handled securely through our ticket system." },
  { q: "Can I see examples of your work?", a: "Check the #portfolio channel in our Discord for screenshots and demos." },
];

/* ── Crosshair ────────────────────────────────── */
function Crosshair() {
  const dot = useRef(null);
  const ring = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ d: { x: -100, y: -100 }, r: { x: -100, y: -100 } });
  const hover = useRef(false);

  useEffect(() => {
    const mm = e => { mouse.current = { x: e.clientX, y: e.clientY }; };
    const mo = e => { if (e.target.closest("a,button,.clickable")) hover.current = true; };
    const ml = e => { if (e.target.closest("a,button,.clickable")) hover.current = false; };
    window.addEventListener("mousemove", mm);
    window.addEventListener("mouseover", mo);
    window.addEventListener("mouseout", ml);
    let id;
    const tick = () => {
      pos.current.d.x += (mouse.current.x - pos.current.d.x) * 0.45;
      pos.current.d.y += (mouse.current.y - pos.current.d.y) * 0.45;
      pos.current.r.x += (mouse.current.x - pos.current.r.x) * 0.12;
      pos.current.r.y += (mouse.current.y - pos.current.r.y) * 0.12;
      if (dot.current) dot.current.style.transform = `translate(${pos.current.d.x - 5}px,${pos.current.d.y - 5}px)`;
      if (ring.current) {
        const s = hover.current ? 1.8 : 1;
        ring.current.style.transform = `translate(${pos.current.r.x - 22}px,${pos.current.r.y - 22}px) scale(${s})`;
        ring.current.style.opacity = hover.current ? "0.7" : "0.4";
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", mm); window.removeEventListener("mouseover", mo); window.removeEventListener("mouseout", ml); cancelAnimationFrame(id); };
  }, []);

  return (
    <>
      {/* Center dot */}
      <div ref={dot} style={{ position: "fixed", top: 0, left: 0, width: 10, height: 10, borderRadius: "50%", background: T.blue, zIndex: 9999, pointerEvents: "none", boxShadow: `0 0 14px ${T.blueGlow}`, mixBlendMode: "screen" }} />
      {/* Crosshair ring + lines */}
      <div ref={ring} style={{ position: "fixed", top: 0, left: 0, width: 44, height: 44, zIndex: 9998, pointerEvents: "none", transition: "opacity 0.2s, transform 0.18s ease" }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" style={{ display: "block" }}>
          <circle cx="22" cy="22" r="18" stroke={T.blue} strokeWidth="1" opacity="0.6" />
          {/* Crosshair lines */}
          <line x1="22" y1="0" x2="22" y2="8" stroke={T.blue} strokeWidth="1" opacity="0.4" />
          <line x1="22" y1="36" x2="22" y2="44" stroke={T.blue} strokeWidth="1" opacity="0.4" />
          <line x1="0" y1="22" x2="8" y2="22" stroke={T.blue} strokeWidth="1" opacity="0.4" />
          <line x1="36" y1="22" x2="44" y2="22" stroke={T.blue} strokeWidth="1" opacity="0.4" />
        </svg>
      </div>
    </>
  );
}

/* ── Scroll Reveal ────────────────────────────── */
function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`, ...style }}>{children}</div>;
}

/* ── Navbar ────────────────────────────────────── */
function Navbar({ page, go }) {
  const [sc, setSc] = useState(false);
  useEffect(() => { const h = () => setSc(window.scrollY > 50); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  const links = ["Home", "Features", "Pricing", "Reviews", "FAQ"];
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: sc ? "rgba(3,7,18,0.92)" : "transparent", backdropFilter: sc ? "blur(24px) saturate(1.4)" : "none", borderBottom: sc ? `1px solid ${T.border}` : "1px solid transparent", transition: "all 0.5s cubic-bezier(.4,0,.2,1)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div className="clickable" style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => go("Home")}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono'", boxShadow: `0 0 20px ${T.blueGlow}` }}>EU</div>
          <span style={{ fontSize: 18, fontWeight: 700, color: T.white, fontFamily: "'Outfit'" }}>Exotic <span style={{ color: T.blue }}>Utilities</span></span>
        </div>
        <div className="dlinks" style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {links.map(l => (
            <a key={l} className="clickable" onClick={() => go(l)} style={{ color: page === l ? T.blue : T.grayLight, padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s", fontFamily: "'Outfit'", textDecoration: "none", background: page === l ? T.blueDim : "transparent" }}>{l}</a>
          ))}
          <a href={DISCORD} target="_blank" rel="noreferrer" className="clickable" style={{ padding: "10px 22px", borderRadius: 10, marginLeft: 8, background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, color: "#fff", fontWeight: 700, fontSize: 14, textDecoration: "none", fontFamily: "'Outfit'", boxShadow: `0 0 24px ${T.blueGlow}` }}>Join Discord ↗</a>
        </div>
      </div>
    </nav>
  );
}

/* ── Hero ──────────────────────────────────────── */
function Hero() {
  const [c, setC] = useState(0);
  useEffect(() => { let i = 0; const t = setInterval(() => { i++; if (i > 20) { setC(20); clearInterval(t); } else setC(i); }, 50); return () => clearInterval(t); }, []);
  return (
    <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", paddingTop: 72 }}>
      <div style={{ position: "absolute", top: "18%", left: "28%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,144,255,0.13) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none", animation: "f1 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: "55%", right: "18%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(129,140,248,0.09) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none", animation: "f2 10s ease-in-out infinite" }} />
      {/* Dot grids */}
      <div style={{ position: "absolute", top: 110, left: 60, opacity: 0.15, pointerEvents: "none" }}>
        <svg width="120" height="120">{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={(i % 6) * 22 + 10} cy={Math.floor(i / 6) * 22 + 10} r="2" fill={T.blue} />)}</svg>
      </div>
      <div style={{ position: "absolute", bottom: 140, right: 70, opacity: 0.08, pointerEvents: "none" }}>
        <svg width="100" height="100">{Array.from({ length: 25 }, (_, i) => <circle key={i} cx={(i % 5) * 22 + 10} cy={Math.floor(i / 5) * 22 + 10} r="2" fill={T.accent} />)}</svg>
      </div>
      {/* Fine grid */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: `linear-gradient(${T.blue} 1px, transparent 1px), linear-gradient(90deg, ${T.blue} 1px, transparent 1px)`, backgroundSize: "80px 80px", pointerEvents: "none" }} />
      <div style={{ position: "relative", textAlign: "center", padding: "0 24px", maxWidth: 900, zIndex: 2 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 18px", borderRadius: 50, background: T.blueDim, border: "1px solid rgba(99,144,255,0.15)", fontSize: 13, fontWeight: 600, color: T.blue, marginBottom: 32, fontFamily: "'Outfit'", animation: "fid 0.6s ease" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.blue, boxShadow: `0 0 10px ${T.blue}`, animation: "blink 2s infinite" }} />
          Rated 4.9/5 from {c}+ customers
        </div>
        <h1 style={{ fontSize: "clamp(38px, 6.5vw, 76px)", fontWeight: 900, lineHeight: 1.02, color: T.white, margin: "0 0 24px", fontFamily: "'Outfit'", letterSpacing: "-0.035em", animation: "fiu 0.8s ease" }}>
          Custom Discord Bots{" "}
          <span style={{ background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Built to Order</span>
        </h1>
        <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: T.grayLight, maxWidth: 580, margin: "0 auto 44px", lineHeight: 1.65, fontFamily: "'Outfit'", fontWeight: 400, animation: "fiu 1s ease" }}>
          Premium custom bots for your Discord server. Moderation, tickets, reviews, economy — whatever you need, we build it from scratch.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "fiu 1.2s ease" }}>
          <a href={DISCORD} target="_blank" rel="noreferrer" className="clickable" style={{ padding: "15px 36px", borderRadius: 12, background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, color: "#fff", fontWeight: 700, fontSize: 16, textDecoration: "none", fontFamily: "'Outfit'", boxShadow: `0 0 40px ${T.blueGlow}, 0 8px 32px rgba(0,0,0,0.4)` }}>Order Now ↗</a>
          <a href="#pricing" className="clickable" style={{ padding: "15px 36px", borderRadius: 12, background: "rgba(255,255,255,0.03)", color: T.white, fontWeight: 600, fontSize: 16, textDecoration: "none", fontFamily: "'Outfit'", border: `1px solid ${T.border}` }}>View Pricing</a>
        </div>
        {/* Stats */}
        <div style={{ marginTop: 72, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: T.border, borderRadius: 18, overflow: "hidden", animation: "fiu 1.5s ease" }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ padding: "30px 16px", background: T.surface, textAlign: "center" }}>
              <div style={{ fontSize: 30, fontWeight: 800, color: T.white, fontFamily: "'Outfit'" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: T.gray, fontFamily: "'Outfit'", marginTop: 4, textTransform: "uppercase", letterSpacing: 1.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Features ─────────────────────────────────── */
function Features() {
  const [f, setF] = useState("all");
  const cats = ["all", "core", "advanced", "fun"];
  const items = f === "all" ? FEATURES : FEATURES.filter(x => x.cat === f);
  return (
    <section id="features" style={{ padding: "140px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <Reveal><div style={{ textAlign: "center", marginBottom: 20 }}><span style={{ fontSize: 12, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 4, fontFamily: "'Outfit'" }}>What We Build</span><h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, color: T.white, margin: "14px 0", fontFamily: "'Outfit'", letterSpacing: "-0.02em" }}>Everything Your Server Needs</h2></div></Reveal>
      <Reveal delay={0.1}>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 48, flexWrap: "wrap" }}>
          {cats.map(c => (<button key={c} className="clickable" onClick={() => setF(c)} style={{ padding: "8px 20px", borderRadius: 8, border: `1px solid ${f === c ? "rgba(99,144,255,0.2)" : T.border}`, cursor: "pointer", background: f === c ? T.blueDim : "rgba(255,255,255,0.03)", color: f === c ? T.blue : T.grayLight, fontWeight: 600, fontSize: 13, fontFamily: "'Outfit'", textTransform: "capitalize", transition: "all 0.2s" }}>{c}</button>))}
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {items.map((ft, i) => (
          <Reveal key={ft.title} delay={i * 0.04}>
            <div style={{ padding: 28, borderRadius: 16, background: T.card, border: `1px solid ${T.border}`, transition: "all 0.3s", height: "100%" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.background = T.cardHover; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.card; }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: T.blueDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>{ft.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: T.white, margin: "0 0 8px", fontFamily: "'Outfit'" }}>{ft.title}</h3>
              <p style={{ fontSize: 13.5, color: T.gray, lineHeight: 1.65, margin: 0, fontFamily: "'Outfit'" }}>{ft.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── How to Order ─────────────────────────────── */
function HowTo() {
  return (
    <section style={{ padding: "120px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <Reveal><div style={{ textAlign: "center", marginBottom: 64 }}><span style={{ fontSize: 12, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 4, fontFamily: "'Outfit'" }}>Purchasing</span><h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, color: T.white, margin: "14px 0 12px", fontFamily: "'Outfit'" }}>How to Order</h2><p style={{ fontSize: 16, color: T.gray, fontFamily: "'Outfit'", maxWidth: 480, margin: "0 auto" }}>Get your custom bot in 4 simple steps</p></div></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
        {STEPS.map((s, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div style={{ padding: 32, borderRadius: 18, background: T.card, border: `1px solid ${T.border}`, textAlign: "center", position: "relative", overflow: "hidden", transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
              onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
              <div style={{ position: "absolute", top: 12, right: 18, fontSize: 68, fontWeight: 900, color: "rgba(99,144,255,0.04)", fontFamily: "'Outfit'", lineHeight: 1 }}>{s.n}</div>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: T.blueDim, border: "1px solid rgba(99,144,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 20px", position: "relative" }}>{s.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: T.white, margin: "0 0 10px", fontFamily: "'Outfit'", position: "relative" }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: T.gray, lineHeight: 1.6, margin: 0, fontFamily: "'Outfit'", position: "relative" }}>{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Pricing ──────────────────────────────────── */
function Pricing() {
  return (
    <section id="pricing" style={{ padding: "140px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <Reveal><div style={{ textAlign: "center", marginBottom: 64 }}><span style={{ fontSize: 12, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 4, fontFamily: "'Outfit'" }}>Pricing</span><h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, color: T.white, margin: "14px 0", fontFamily: "'Outfit'" }}>Simple, Fair Pricing</h2></div></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18, alignItems: "start" }}>
        {PACKAGES.map((p, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div style={{ borderRadius: 20, overflow: "hidden", border: `1px solid ${p.popular ? "rgba(99,144,255,0.25)" : T.border}`, background: T.card, position: "relative", boxShadow: p.popular ? "0 0 80px rgba(99,144,255,0.06)" : "none", transition: "all 0.3s" }}
              onMouseEnter={e => { if (!p.popular) e.currentTarget.style.borderColor = T.borderHover; }}
              onMouseLeave={e => { if (!p.popular) e.currentTarget.style.borderColor = T.border; }}>
              {p.popular && <div style={{ position: "absolute", top: 18, right: 18, padding: "5px 14px", borderRadius: 50, background: T.blueDim, border: "1px solid rgba(99,144,255,0.2)", fontSize: 11, fontWeight: 700, color: T.blue, fontFamily: "'Outfit'", textTransform: "uppercase", letterSpacing: 1.5 }}>Popular</div>}
              <div style={{ padding: "36px 32px 0" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: p.popular ? T.blueDim : "rgba(255,255,255,0.03)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 20 }}>{p.icon}</div>
                <h3 style={{ fontSize: 24, fontWeight: 700, color: T.white, margin: "0 0 4px", fontFamily: "'Outfit'" }}>{p.name}</h3>
                <p style={{ fontSize: 13, color: T.gray, margin: "0 0 24px", fontFamily: "'Outfit'" }}>{p.tag}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 30 }}>
                  <span style={{ fontSize: 16, color: T.gray, fontFamily: "'Outfit'" }}>$</span>
                  <span style={{ fontSize: 52, fontWeight: 900, color: T.white, fontFamily: "'Outfit'", lineHeight: 1 }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: T.gray, fontFamily: "'Outfit'", marginLeft: 4 }}>USD</span>
                </div>
              </div>
              <div style={{ padding: "0 32px 36px" }}>
                <div style={{ height: 1, background: T.border, marginBottom: 24 }} />
                {p.features.map((ft, j) => <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14 }}><span style={{ fontSize: 13, color: T.blue, marginTop: 1, flexShrink: 0 }}>✓</span><span style={{ fontSize: 14, color: T.grayLight, fontFamily: "'Outfit'", lineHeight: 1.4 }}>{ft}</span></div>)}
                {p.excluded.map((ft, j) => <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14, opacity: 0.3 }}><span style={{ fontSize: 13, color: T.gray, marginTop: 1, flexShrink: 0 }}>✕</span><span style={{ fontSize: 14, color: T.gray, fontFamily: "'Outfit'", textDecoration: "line-through", lineHeight: 1.4 }}>{ft}</span></div>)}
                <a href={DISCORD} target="_blank" rel="noreferrer" className="clickable" style={{ display: "block", textAlign: "center", marginTop: 28, padding: "14px", borderRadius: 12, textDecoration: "none", fontWeight: 700, fontSize: 15, fontFamily: "'Outfit'", background: p.popular ? `linear-gradient(135deg, ${T.blue}, ${T.accent})` : "rgba(255,255,255,0.04)", color: p.popular ? "#fff" : T.white, border: p.popular ? "none" : `1px solid ${T.border}`, boxShadow: p.popular ? `0 0 30px ${T.blueGlow}` : "none", transition: "all 0.25s" }}>Get Started ↗</a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.3}><p style={{ textAlign: "center", marginTop: 36, fontSize: 14, color: T.gray, fontFamily: "'Outfit'" }}>Need something custom? <a href={DISCORD} target="_blank" rel="noreferrer" style={{ color: T.blue, textDecoration: "none" }}>Contact us</a> for a quote.</p></Reveal>
    </section>
  );
}

/* ── Reviews ──────────────────────────────────── */
function ReviewsSec() {
  return (
    <section id="reviews" style={{ padding: "140px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <Reveal><div style={{ textAlign: "center", marginBottom: 64 }}><span style={{ fontSize: 12, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 4, fontFamily: "'Outfit'" }}>Testimonials</span><h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, color: T.white, margin: "14px 0", fontFamily: "'Outfit'" }}>What Our Clients Say</h2></div></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>
        {REVIEWS.map((r, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div style={{ padding: 28, borderRadius: 16, background: T.card, border: `1px solid ${T.border}`, transition: "all 0.3s", height: "100%" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = T.borderHover}
              onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg, ${T.blueDim}, rgba(129,140,248,0.08))`, border: "1px solid rgba(99,144,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: T.blue, fontFamily: "'Outfit'" }}>{r.avatar}</div>
                <div><div style={{ fontSize: 15, fontWeight: 600, color: T.white, fontFamily: "'Outfit'" }}>{r.name}</div><div style={{ fontSize: 12, color: "#facc15", marginTop: 2 }}>{"⭐".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div></div>
              </div>
              <p style={{ fontSize: 14, color: T.grayLight, lineHeight: 1.65, margin: 0, fontFamily: "'Outfit'" }}>"{r.text}"</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── FAQ ───────────────────────────────────────── */
function FAQSec() {
  const [o, setO] = useState(null);
  return (
    <section id="faq" style={{ padding: "140px 24px 80px", maxWidth: 800, margin: "0 auto" }}>
      <Reveal><div style={{ textAlign: "center", marginBottom: 64 }}><span style={{ fontSize: 12, fontWeight: 700, color: T.blue, textTransform: "uppercase", letterSpacing: 4, fontFamily: "'Outfit'" }}>FAQ</span><h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, color: T.white, margin: "14px 0", fontFamily: "'Outfit'" }}>Got Questions?</h2></div></Reveal>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {FAQ.map((f, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div style={{ borderRadius: 14, overflow: "hidden", background: T.card, border: `1px solid ${o === i ? T.borderHover : T.border}`, transition: "border-color 0.3s" }}>
              <button className="clickable" onClick={() => setO(o === i ? null : i)} style={{ width: "100%", padding: "22px 26px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", color: o === i ? T.blue : T.white, fontSize: 15, fontWeight: 600, fontFamily: "'Outfit'", textAlign: "left", transition: "color 0.2s" }}>
                {f.q}
                <span style={{ fontSize: 22, color: o === i ? T.blue : T.gray, transform: o === i ? "rotate(45deg)" : "rotate(0)", transition: "all 0.3s", flexShrink: 0, marginLeft: 16 }}>+</span>
              </button>
              <div style={{ maxHeight: o === i ? 200 : 0, overflow: "hidden", transition: "max-height 0.35s ease" }}>
                <p style={{ padding: "0 26px 22px", margin: 0, fontSize: 14, color: T.grayLight, lineHeight: 1.7, fontFamily: "'Outfit'" }}>{f.a}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────────── */
function CTA() {
  return (
    <section style={{ padding: "80px 24px 120px", maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
      <Reveal>
        <div style={{ padding: "72px 48px", borderRadius: 24, background: T.card, border: `1px solid ${T.border}`, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 450, height: 450, borderRadius: "50%", background: `radial-gradient(circle, ${T.blueGlow} 0%, transparent 70%)`, filter: "blur(60px)", opacity: 0.15, pointerEvents: "none" }} />
          <h2 style={{ fontSize: "clamp(24px, 4vw, 42px)", fontWeight: 800, color: T.white, margin: "0 0 16px", fontFamily: "'Outfit'", position: "relative" }}>Ready to Level Up Your Server?</h2>
          <p style={{ fontSize: 16, color: T.gray, margin: "0 0 36px", fontFamily: "'Outfit'", position: "relative" }}>Join our Discord, open a ticket, and we'll build exactly what you need.</p>
          <a href={DISCORD} target="_blank" rel="noreferrer" className="clickable" style={{ display: "inline-block", padding: "16px 44px", borderRadius: 14, background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, color: "#fff", fontWeight: 700, fontSize: 17, textDecoration: "none", fontFamily: "'Outfit'", position: "relative", boxShadow: `0 0 50px ${T.blueGlow}` }}>Join Discord & Order ↗</a>
        </div>
      </Reveal>
    </section>
  );
}

/* ── Footer ───────────────────────────────────── */
function Foot() {
  return (
    <footer style={{ padding: "36px 24px", maxWidth: 1200, margin: "0 auto", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: `linear-gradient(135deg, ${T.blue}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono'" }}>EU</div>
        <span style={{ fontSize: 13, color: T.gray, fontFamily: "'Outfit'" }}>© 2025 Exotic Utilities</span>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {[{ l: "Discord", h: DISCORD }, { l: "Terms", h: "#" }, { l: "Contact", h: DISCORD }].map(x => (
          <a key={x.l} href={x.h} target={x.h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="clickable" style={{ fontSize: 13, color: T.gray, textDecoration: "none", fontFamily: "'Outfit'", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = T.blue} onMouseLeave={e => e.target.style.color = T.gray}>{x.l}</a>
        ))}
      </div>
    </footer>
  );
}

/* ── App ──────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("Home");
  const go = (p) => { setPage(p); if (p === "Home") window.scrollTo({ top: 0, behavior: "smooth" }); else { const el = document.getElementById(p.toLowerCase()); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); } };
  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.white, cursor: "none" }}>
      <style>{FONTS}{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        body{background:${T.bg};overflow-x:hidden;cursor:none}
        a,button{cursor:none}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:${T.bg}}
        ::-webkit-scrollbar-thumb{background:${T.grayDark};border-radius:3px}
        ::-webkit-scrollbar-thumb:hover{background:${T.blue}}
        ::selection{background:${T.blueDim};color:${T.blue}}
        @keyframes fiu{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fid{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes f1{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-40px)}}
        @keyframes f2{0%,100%{transform:translate(0,0)}50%{transform:translate(-20px,30px)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}
        @media(max-width:768px){.dlinks{display:none!important}}
        @media(max-width:500px){body,div,a,button{cursor:auto!important}}
      `}</style>
      <Crosshair />
      <Navbar page={page} go={go} />
      <Hero />
      <Features />
      <HowTo />
      <Pricing />
      <ReviewsSec />
      <FAQSec />
      <CTA />
      <Foot />
    </div>
  );
}
