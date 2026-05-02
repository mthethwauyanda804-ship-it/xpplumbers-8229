import { useEffect, useRef, useState, useCallback } from "react";

// ─── Scroll reveal hook ───────────────────────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Counter hook ─────────────────────────────────────────────────────────────
function useCounter(target: number, active: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const prog = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      setVal(Math.floor(ease * target));
      if (prog < 1) requestAnimationFrame(step);
      else setVal(target);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return val;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = ["Services", "Gallery", "Reviews", "Contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(8,12,20,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.08)" : "none",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, #00D4FF, #0369A1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 17, color: "#fff",
            boxShadow: "0 0 20px rgba(0,212,255,0.35)",
          }}>XP</div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 3, color: "#fff" }}>XP PLUMBERS</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 8, color: "#00D4FF", letterSpacing: 3, textTransform: "uppercase" }}>(Pty) Ltd</div>
          </div>
        </div>

        {/* Center pill nav — desktop */}
        <div className="nav-center" style={{
          display: "flex", alignItems: "center", gap: 0,
          background: "rgba(12,18,32,0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,212,255,0.12)",
          borderRadius: 40, padding: "6px 6px",
        }}>
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#94A3B8",
              textDecoration: "none", padding: "8px 20px", borderRadius: 30,
              transition: "all 0.2s", letterSpacing: 0.3,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(0,212,255,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#94A3B8"; e.currentTarget.style.background = "transparent"; }}
            >{l}</a>
          ))}
        </div>

        {/* CTA */}
        <a href="tel:+27615817608" className="nav-cta" style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#00D4FF", color: "#080C14",
          padding: "10px 22px", borderRadius: 40,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13,
          textDecoration: "none",
          boxShadow: "0 0 25px rgba(0,212,255,0.35)",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.boxShadow = "0 0 40px rgba(0,212,255,0.6)"; e.currentTarget.style.transform = "scale(1.03)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#00D4FF"; e.currentTarget.style.boxShadow = "0 0 25px rgba(0,212,255,0.35)"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <span>📞</span> Call Now
        </a>

        {/* Mobile hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none",
          color: "#00D4FF", fontSize: 22, cursor: "pointer",
        }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0, zIndex: 99,
          background: "rgba(8,12,20,0.97)", backdropFilter: "blur(30px)",
          borderBottom: "1px solid rgba(0,212,255,0.1)",
          padding: "24px 32px 32px",
        }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{
              display: "block", padding: "14px 0",
              fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#94A3B8",
              textDecoration: "none", borderBottom: "1px solid rgba(0,212,255,0.06)",
            }}>{l}</a>
          ))}
          <a href="tel:+27615817608" style={{
            display: "inline-block", marginTop: 20,
            background: "#00D4FF", color: "#080C14",
            padding: "14px 32px", borderRadius: 40,
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15,
            textDecoration: "none",
          }}>📞 Call 061 581 7608</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-center { display: none !important; }
          .nav-cta { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center",
      overflow: "hidden", background: "#04080F",
    }}>
      {/* Full-bleed background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=85')`,
        backgroundSize: "cover", backgroundPosition: "center 40%",
        transform: "scale(1.04)",
      }} />

      {/* Layered dark overlays */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(4,8,15,0.97) 0%, rgba(4,8,15,0.80) 45%, rgba(4,8,15,0.40) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 70% at 70% 50%, rgba(0,212,255,0.06) 0%, transparent 70%)" }} />
      <div className="bg-grid" style={{ position: "absolute", inset: 0 }} />

      {/* Vertical cyan accent line */}
      <div style={{
        position: "absolute", top: 0, left: "52%", width: 1, height: "100%",
        background: "linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.25) 40%, rgba(0,212,255,0.4) 60%, transparent 100%)",
      }} />

      {/* GIANT background text — behind everything */}
      <div style={{
        position: "absolute", bottom: -20, left: -10, right: 0,
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(100px, 18vw, 220px)",
        lineHeight: 0.85,
        color: "transparent",
        WebkitTextStroke: "1px rgba(0,212,255,0.07)",
        letterSpacing: "0.02em",
        userSelect: "none",
        pointerEvents: "none",
        whiteSpace: "nowrap",
        overflow: "hidden",
      }}>
        PLUMBERS
      </div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "100px 40px 80px", width: "100%" }}>
        <div style={{ maxWidth: 660 }}>
          {/* Tag */}
          <div className={`anim-fade-up ${loaded ? "" : "opacity-0"}`} style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)",
            borderRadius: 40, padding: "6px 16px", marginBottom: 32,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00D4FF", boxShadow: "0 0 10px #00D4FF" }} className="anim-pulse-glow" />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 3, textTransform: "uppercase" }}>
              Richards Bay · Available 24/7
            </span>
          </div>

          {/* Hero headline — layered */}
          <div style={{ position: "relative" }}>
            <h1 className={`anim-fade-up d-100 ${loaded ? "" : "opacity-0"}`} style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(60px, 9vw, 112px)",
              lineHeight: 0.95, letterSpacing: "0.01em", color: "#fff",
              margin: 0,
            }}>
              Richards Bay's
            </h1>
            <h1 className={`anim-fade-up d-200 ${loaded ? "" : "opacity-0"}`} style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(60px, 9vw, 112px)",
              lineHeight: 0.95, letterSpacing: "0.01em",
              background: "linear-gradient(90deg, #00D4FF, #38BDF8)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              margin: 0,
            }}>
              Most Trusted
            </h1>
            <h1 className={`anim-fade-up d-300 ${loaded ? "" : "opacity-0"}`} style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(60px, 9vw, 112px)",
              lineHeight: 0.95, letterSpacing: "0.01em", color: "#fff",
              margin: 0,
            }}>
              Plumbers
            </h1>
          </div>

          <p className={`anim-fade-up d-400 ${loaded ? "" : "opacity-0"}`} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#7A8FA6",
            lineHeight: 1.75, maxWidth: 460, margin: "28px 0 44px",
          }}>
            Plumbing, renovations, tiling, building and painting — one trusted team for every job, available 24/7.
          </p>

          {/* CTA buttons */}
          <div className={`anim-fade-up d-500 ${loaded ? "" : "opacity-0"}`} style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <a href="tel:+27615817608" style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#00D4FF", color: "#080C14",
              padding: "16px 36px", borderRadius: 40,
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 16,
              textDecoration: "none",
              boxShadow: "0 0 40px rgba(0,212,255,0.4)",
              transition: "all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.02)"; e.currentTarget.style.boxShadow = "0 8px 60px rgba(0,212,255,0.6)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 0 40px rgba(0,212,255,0.4)"; }}
            >
              <span>📞</span> Call 061 581 7608
            </a>
            <a href="#services" style={{
              display: "flex", alignItems: "center", gap: 8,
              color: "#fff", padding: "16px 32px", borderRadius: 40,
              border: "1px solid rgba(255,255,255,0.15)",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16,
              textDecoration: "none", transition: "all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)"; e.currentTarget.style.background = "rgba(0,212,255,0.06)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Our Services <span style={{ opacity: 0.5 }}>↓</span>
            </a>
          </div>
        </div>

        {/* Floating stat cards — right side */}
        <div className={`anim-slide-l d-600 ${loaded ? "" : "opacity-0"}`} style={{
          position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 16,
        }} className={`floating-cards anim-slide-l d-600`}>
          {[
            { val: "24/7", label: "Emergency Response", icon: "🚨" },
            { val: "500+", label: "Jobs Completed", icon: "🔧" },
            { val: "10yr", label: "Experience", icon: "🏆" },
            { val: "100%", label: "Satisfaction", icon: "✅" },
          ].map((s, i) => (
            <div key={i} className="glass anim-float" style={{
              padding: "16px 22px", borderRadius: 16,
              minWidth: 180,
              animationDelay: `${i * 0.8}s`,
              transition: "all 0.3s",
              cursor: "default",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateX(-6px) translateY(-2px)"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0) translateY(0)"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.15)"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "#00D4FF", lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#5A7089", letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 160, background: "linear-gradient(transparent, #04080F)" }} />

      {/* Scroll indicator */}
      <div className={`anim-fade-in d-800 ${loaded ? "" : "opacity-0"}`} style={{
        position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
      }}>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#3A5068", letterSpacing: 3, textTransform: "uppercase" }}>Scroll</div>
        <div style={{ width: 1, height: 40, background: "linear-gradient(#00D4FF, transparent)" }} />
      </div>

      <style>{`
        .floating-cards { display: flex !important; }
        @media (max-width: 900px) {
          .floating-cards { display: none !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  { icon: "🚿", title: "24/7 Plumbing & Maintenance", desc: "Burst pipes, leaks, geysers, drains — full plumbing and ongoing maintenance. We respond any hour, any day, 365 days a year.", tag: "24/7" },
  { icon: "🏗️", title: "Renovations", desc: "Full property renovations from concept to completion. We bring your vision to life with quality craftsmanship that lasts.", tag: "Full Build" },
  { icon: "🪟", title: "Tiling", desc: "Precision floor and wall tiling for kitchens, bathrooms and outdoor spaces. Clean finishes, perfectly aligned every time.", tag: "Pro Finish" },
  { icon: "🧱", title: "Building", desc: "Structural building work, extensions, additions and new builds. Solid foundations, quality construction throughout.", tag: "Structural" },
  { icon: "🖌️", title: "Painting", desc: "Interior and exterior painting using premium paints. Flawless prep, clean lines, and a finish that transforms any space.", tag: "Interior/Ext" },
];

function Services() {
  const { ref, visible } = useReveal();
  return (
    <section id="services" style={{ background: "#06090F", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }} className="cyan-line" />
      <div className="bg-grid" style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 500, background: "radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Giant bg label */}
      <div style={{
        position: "absolute", top: 20, right: -20, fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(80px, 14vw, 180px)", color: "transparent",
        WebkitTextStroke: "1px rgba(0,212,255,0.04)", userSelect: "none", pointerEvents: "none", lineHeight: 1,
      }}>SERVICES</div>

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: 72 }} className={visible ? "anim-fade-up" : "reveal"}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>What We Do</div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 6vw, 80px)", lineHeight: 1, color: "#fff", margin: 0 }}>
            Every Plumbing Need,<br /><span style={{ background: "linear-gradient(90deg,#00D4FF,#38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Covered.</span>
          </h2>
        </div>

        {/* Asymmetric grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 2 }} className="services-grid">
          {services.map((s, i) => (
            <div key={i} className={visible ? `anim-fade-up d-${(i + 1) * 100}` : "reveal"} style={{
              background: i === 0 ? "rgba(0,212,255,0.06)" : "rgba(10,16,28,0.8)",
              border: "1px solid rgba(0,212,255,0.08)",
              padding: "40px 36px",
              transition: "all 0.35s cubic-bezier(.16,1,.3,1)",
              cursor: "default",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(0,212,255,0.07)";
              e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)";
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,212,255,0.08)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = i === 0 ? "rgba(0,212,255,0.06)" : "rgba(10,16,28,0.8)";
              e.currentTarget.style.borderColor = "rgba(0,212,255,0.08)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
            >
              {/* Glow spot on hover */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: i === 0 ? "linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)" : "none" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <span style={{ fontSize: 34 }}>{s.icon}</span>
                <span style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#00D4FF",
                  border: "1px solid rgba(0,212,255,0.3)", borderRadius: 20, padding: "3px 10px",
                  letterSpacing: 2, textTransform: "uppercase",
                }}>{s.tag}</span>
              </div>
              <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 19, color: "#fff", marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#5A7089", lineHeight: 1.75, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .services-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 700px) {
          .services-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Why Us ───────────────────────────────────────────────────────────────────
function WhyUs() {
  const { ref, visible } = useReveal();
  const c1 = useCounter(500, visible);
  const c2 = useCounter(10, visible);
  const c3 = useCounter(100, visible);

  return (
    <section style={{ background: "#04080F", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }} className="cyan-line" />

      {/* Side bg image */}
      <div style={{
        position: "absolute", top: 0, right: 0, bottom: 0, width: "45%",
        backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=75')`,
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.12,
      }} />
      <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "45%", background: "linear-gradient(90deg, #04080F 0%, transparent 40%)" }} />

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="why-grid">
          {/* Left */}
          <div className={visible ? "anim-slide-r" : "reveal"}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 4, textTransform: "uppercase", marginBottom: 20 }}>Why XP Plumbers</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,6vw,80px)", lineHeight: 1.0, color: "#fff", marginBottom: 28 }}>
              We Show Up.<br />We Fix It.<br /><span style={{ background: "linear-gradient(90deg,#00D4FF,#38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Every Time.</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#5A7089", lineHeight: 1.8, maxWidth: 440, marginBottom: 48 }}>
              XP Plumbers has built Richards Bay's most trusted reputation in plumbing — not through advertising, but through results. Punctual, professional, and precise on every single job.
            </p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              {[
                { val: c1, suffix: "+", label: "Jobs Done" },
                { val: c2, suffix: "yr", label: "Experience" },
                { val: c3, suffix: "%", label: "Satisfaction" },
              ].map((s, i) => (
                <div key={i} className={visible ? `anim-fade-up d-${(i+2)*100}` : "reveal"}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 52, color: "#00D4FF", lineHeight: 1 }}>
                    {s.val}{s.suffix}
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#3A5068", letterSpacing: 3, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — reason cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: "⏱", title: "Punctuality", desc: "We confirm, we arrive on time. No waiting around." },
              { icon: "🏆", title: "Quality First", desc: "Premium parts, clean workmanship, guaranteed results." },
              { icon: "✅", title: "True Professionals", desc: "Uniformed, insured, vetted — and respectful of your space." },
              { icon: "🌙", title: "Always On Call", desc: "Midnight burst pipe? We answer. Weekends too. No excuses." },
            ].map((r, i) => (
              <div key={i} className={visible ? `anim-slide-l d-${(i+1)*100}` : "reveal"} style={{
                display: "flex", gap: 18, alignItems: "center",
                padding: "22px 28px", borderRadius: 16,
                background: "rgba(10,18,32,0.7)", border: "1px solid rgba(0,212,255,0.08)",
                transition: "all 0.3s",
                cursor: "default",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,212,255,0.06)"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)"; e.currentTarget.style.transform = "translateX(6px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(10,18,32,0.7)"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.08)"; e.currentTarget.style.transform = "translateX(0)"; }}
              >
                <div style={{
                  width: 50, height: 50, borderRadius: 14, flexShrink: 0,
                  background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                }}>{r.icon}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 4 }}>{r.title}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#5A7089", lineHeight: 1.5 }}>{r.desc}</div>
                </div>
                <div style={{ marginLeft: "auto", color: "rgba(0,212,255,0.3)", fontSize: 18 }}>›</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
// All 9 real photos from Google Maps — uploaded to permanent CDN
const photos = [
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2F2GftCjg-pX_awFCF3oYHH%2Fphoto_1.jpg", col: "span 2", row: "span 1", label: "Bathroom Renovation" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2FaMx3GBuavPCvUTpHUAGBM%2Fphoto_2.jpg", col: "span 1", row: "span 2", label: "Kitchen Sink Installation" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2FnI8Qrjdmc-y76Wl-j96v2%2Fphoto_3.jpg", col: "span 1", row: "span 1", label: "Geyser & Pipe Installation" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2Ftebdg7LgMVksukihRh8EY%2Fphoto_4.jpg", col: "span 1", row: "span 1", label: "Vanity Installation" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2FpCtvGHZarHVvidgQKTVoR%2Fphoto_5.jpg", col: "span 1", row: "span 1", label: "Toilet Installation" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2FsJEhpzMzgqqGxp5Osz0EB%2Fphoto_6.jpg", col: "span 1", row: "span 1", label: "Shower Tiling" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2Fr2Rv13OE_5-kznG5ZBKMB%2Fphoto_7.jpg", col: "span 1", row: "span 1", label: "Kitchen Plumbing" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2FxKaOX4VT9M2D7XWpr5XGz%2Fphoto_8.jpg", col: "span 1", row: "span 1", label: "Before & After Pipe Repair" },
  { url: "https://storage.googleapis.com/runable-templates/cli-uploads%2FyTxbqC6aCMAZnHVouz3WUhRSEPMmvB5O%2F_t5mChwm1a6_eUp74LCEj%2Fphoto_9.jpg", col: "span 2", row: "span 1", label: "XP Plumbers — Richards Bay & Empangeni" },
];

function Gallery() {
  const { ref, visible } = useReveal();
  const [light, setLight] = useState<number | null>(null);

  const prev = () => setLight(l => l === null ? null : (l - 1 + photos.length) % photos.length);
  const next = () => setLight(l => l === null ? null : (l + 1) % photos.length);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLight(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <section id="gallery" style={{ background: "#06090F", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }} className="cyan-line" />

      {/* Giant bg text */}
      <div style={{
        position: "absolute", top: 10, left: -10, fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(80px, 14vw, 180px)", color: "transparent",
        WebkitTextStroke: "1px rgba(0,212,255,0.04)", userSelect: "none", pointerEvents: "none",
      }}>GALLERY</div>

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 56 }}
          className={visible ? "anim-fade-up" : "reveal"}>
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>Our Work</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,6vw,80px)", lineHeight: 1, color: "#fff", margin: 0 }}>Recent Projects</h2>
          </div>
          <a href="https://maps.app.goo.gl/XPPlumbersRichardsBay" target="_blank" rel="noreferrer" style={{
            fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF",
            border: "1px solid rgba(0,212,255,0.25)", padding: "10px 20px", borderRadius: 40,
            letterSpacing: 2, textTransform: "uppercase", textDecoration: "none", transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,212,255,0.08)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >View on Google Maps ↗</a>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "230px",
          gap: 8,
        }}>
          {photos.map((p, i) => (
            <div key={i} onClick={() => setLight(i)} className={visible ? `anim-scale-in d-${(i+1) * 70 > 700 ? 700 : (i+1)*70}` : "reveal"} style={{
              gridColumn: p.col, gridRow: p.row,
              borderRadius: 12, overflow: "hidden", cursor: "zoom-in",
              position: "relative", border: "1px solid rgba(0,212,255,0.06)",
            }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `url(${p.url})`,
                backgroundSize: "cover", backgroundPosition: "center",
                transition: "transform 0.5s cubic-bezier(.16,1,.3,1)",
              }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, transparent 50%, rgba(4,8,15,0.7) 100%)",
                opacity: 0, transition: "opacity 0.3s",
              }} className="photo-overlay" />
              <div style={{
                position: "absolute", inset: 0, display: "flex",
                alignItems: "center", justifyContent: "center",
                opacity: 0, transition: "opacity 0.3s",
              }} className="photo-zoom">
                <div style={{
                  width: 50, height: 50, borderRadius: "50%",
                  background: "rgba(0,212,255,0.2)", backdropFilter: "blur(10px)",
                  border: "1px solid rgba(0,212,255,0.5)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 20, color: "#00D4FF",
                }}>⊕</div>
              </div>
              <style>{`
                div:hover .photo-overlay { opacity: 1 !important; }
                div:hover .photo-zoom { opacity: 1 !important; }
                div:hover > div:first-child { transform: scale(1.06) !important; }
              `}</style>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {light !== null && (
        <div onClick={() => setLight(null)} style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(4,8,15,0.96)", backdropFilter: "blur(20px)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <button onClick={() => setLight(null)} style={{
            position: "absolute", top: 24, right: 24, width: 44, height: 44,
            borderRadius: "50%", background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)",
            color: "#fff", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>
          <button onClick={e => { e.stopPropagation(); prev(); }} style={{
            position: "absolute", left: 24, width: 48, height: 48, borderRadius: "50%",
            background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)",
            color: "#fff", cursor: "pointer", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center",
          }}>←</button>
          <img src={photos[light].url} alt="" onClick={e => e.stopPropagation()} style={{
            maxWidth: "86vw", maxHeight: "86vh", objectFit: "contain",
            borderRadius: 12, boxShadow: "0 0 80px rgba(0,212,255,0.15)",
          }} />
          <button onClick={e => { e.stopPropagation(); next(); }} style={{
            position: "absolute", right: 24, width: 48, height: 48, borderRadius: "50%",
            background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)",
            color: "#fff", cursor: "pointer", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center",
          }}>→</button>
          <div style={{ position: "absolute", bottom: 24, fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#3A5068", letterSpacing: 2 }}>
            {light + 1} / {photos.length}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          #gallery [style*="grid-template-columns"] { grid-template-columns: repeat(2,1fr) !important; }
          #gallery [style*="span 2"] { grid-column: span 1 !important; }
          #gallery [style*="span 2"][style*="row"] { grid-row: span 1 !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  { name: "Renier Potgieter", review: "Excellent work done. Professional team, solved our burst pipe issue within the hour. Would not hesitate to recommend XP Plumbers.", stars: 5 },
  { name: "Salmon Coertze", review: "Positive: Punctuality, Quality and Professionalism. Called at 11pm and they were at my door within 45 minutes. Incredible service.", stars: 5 },
  { name: "Richards Bay Resident", review: "Best plumbers in Richards Bay, no question. Fixed what two other companies couldn't. Fair pricing and spotless workmanship.", stars: 5 },
];

function Testimonials() {
  const { ref, visible } = useReveal();
  return (
    <section id="reviews" style={{ background: "#04080F", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }} className="cyan-line" />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Giant bg text */}
      <div style={{
        position: "absolute", bottom: -30, right: -20, fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(80px, 14vw, 180px)", color: "transparent",
        WebkitTextStroke: "1px rgba(0,212,255,0.04)", userSelect: "none", pointerEvents: "none",
        lineHeight: 1,
      }}>REVIEWS</div>

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 72 }} className={visible ? "anim-fade-up" : "reveal"}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>Client Reviews</div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,6vw,80px)", lineHeight: 1, color: "#fff", margin: 0 }}>
            What Richards Bay Says
          </h2>
          <div style={{ margin: "20px auto 0", width: 60, height: 2, background: "linear-gradient(90deg, transparent, #00D4FF, transparent)" }} />
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="reviews-grid">
          {testimonials.map((t, i) => (
            <div key={i} className={visible ? `anim-fade-up d-${(i+1)*150}` : "reveal"} style={{
              background: "rgba(8,14,26,0.8)", border: "1px solid rgba(0,212,255,0.08)",
              borderRadius: 20, padding: "40px 36px", position: "relative",
              transition: "all 0.35s cubic-bezier(.16,1,.3,1)", cursor: "default",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 24px 80px rgba(0,212,255,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {/* Top cyan accent */}
              <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: i === 0 ? "linear-gradient(90deg,transparent,#00D4FF,transparent)" : "none" }} />

              {/* Quote icon */}
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 100, color: "rgba(0,212,255,0.05)", lineHeight: 0.7, marginBottom: 20, position: "absolute", top: 24, right: 28 }}>"</div>

              {/* Stars */}
              <div style={{ marginBottom: 20 }}>
                {Array(t.stars).fill(0).map((_, j) => <span key={j} style={{ color: "#FBBF24", fontSize: 16, marginRight: 2 }}>★</span>)}
              </div>

              {/* Review text */}
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#7A8FA6", lineHeight: 1.8, marginBottom: 32, fontStyle: "italic" }}>
                "{t.review}"
              </p>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "50%",
                  background: "linear-gradient(135deg, #00D4FF, #0369A1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: "#fff",
                  boxShadow: "0 0 16px rgba(0,212,255,0.3)", flexShrink: 0,
                }}>{t.name.charAt(0)}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>{t.name}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#00D4FF", letterSpacing: 2, textTransform: "uppercase" }}>Richards Bay</div>
                </div>
                <div style={{ marginLeft: "auto", background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 20, padding: "3px 10px", fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#00D4FF", letterSpacing: 1 }}>
                  Verified
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .reviews-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 601px) and (max-width: 900px) { .reviews-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  const { ref, visible } = useReveal();
  return (
    <section style={{ position: "relative", overflow: "hidden" }}>
      {/* Full-bleed background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1600&q=75')`,
        backgroundSize: "cover", backgroundPosition: "center 30%",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,100,200,0.92) 0%, rgba(0,60,120,0.95) 50%, rgba(4,8,15,0.98) 100%)" }} />
      <div className="bg-grid" style={{ position: "absolute", inset: 0 }} />

      {/* Giant bg text */}
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(80px,16vw,200px)",
        color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.04)",
        userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap",
      }}>EMERGENCY</div>

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px", position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 40 }}>
        <div className={visible ? "anim-slide-r" : "reveal"}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>Plumbing Emergency?</div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,6vw,80px)", color: "#fff", lineHeight: 1, margin: "0 0 16px" }}>
            We're Available<br />Right Now
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.6)", maxWidth: 380, lineHeight: 1.7 }}>
            Don't let a plumbing emergency ruin your night. One call and we're on our way.
          </p>
        </div>
        <div className={visible ? "anim-slide-l d-200" : "reveal"} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
          <a href="tel:+27615817608" style={{
            display: "flex", alignItems: "center", gap: 12,
            background: "#fff", color: "#0369A1",
            padding: "20px 44px", borderRadius: 50,
            fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 18,
            textDecoration: "none",
            boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
            transition: "all 0.25s",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px) scale(1.02)"; e.currentTarget.style.boxShadow = "0 16px 60px rgba(0,0,0,0.4)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,0,0,0.3)"; }}
          >
            <span style={{ fontSize: 24 }}>📞</span>
            061 581 7608
          </a>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: 3, paddingLeft: 8 }}>AVAILABLE 24 / 7 · 365 DAYS</div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, visible } = useReveal();
  return (
    <section id="contact" style={{ background: "#06090F", padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }} className="cyan-line" />
      <div className="bg-grid" style={{ position: "absolute", inset: 0 }} />

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="contact-grid">
          {/* Left */}
          <div className={visible ? "anim-slide-r" : "reveal"}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#00D4FF", letterSpacing: 4, textTransform: "uppercase", marginBottom: 20 }}>Get In Touch</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,6vw,80px)", lineHeight: 1, color: "#fff", marginBottom: 24 }}>
              Contact<br />XP Plumbers
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#5A7089", lineHeight: 1.8, maxWidth: 420, marginBottom: 48 }}>
              Based in Richards Bay, serving the greater KwaZulu-Natal North Coast. One call and we're on our way.
            </p>

            {/* Info list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "📍", label: "Location", val: "Richards Bay, KwaZulu-Natal" },
                { icon: "📞", label: "Phone", val: "061 581 7608" },
                { icon: "🕒", label: "Hours", val: "24/7 incl. Weekends & Holidays" },
                { icon: "📧", label: "Email", val: "info@xpplumbers.co.za" },
              ].map((item, i) => (
                <div key={i} className={visible ? `anim-fade-up d-${(i+1)*100}` : "reveal"} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#00D4FF", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#CBD5E1" }}>{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — action cards */}
          <div className={visible ? "anim-slide-l d-200" : "reveal"} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: "📞", title: "Call Us Now", sub: "Tap to call — 061 581 7608", href: "tel:+27615817608", primary: true },
              { icon: "💾", title: "Save Contact", sub: "Add us to your phone for emergencies", href: "#" },
              { icon: "🔗", title: "Share Our Details", sub: "Refer us to someone who needs a plumber", href: "#", share: true },
            ].map((c, i) => (
              <a key={i} href={c.href}
                onClick={c.share ? (e) => {
                  e.preventDefault();
                  if (navigator.share) navigator.share({ title: "XP Plumbers", text: "Richards Bay's most trusted plumbers 24/7", url: window.location.href });
                  else { navigator.clipboard.writeText(window.location.href); alert("Link copied!"); }
                } : undefined}
                style={{
                  display: "flex", alignItems: "center", gap: 20,
                  padding: "26px 28px", borderRadius: 16, textDecoration: "none",
                  background: c.primary ? "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,212,255,0.06))" : "rgba(8,14,26,0.7)",
                  border: c.primary ? "1px solid rgba(0,212,255,0.4)" : "1px solid rgba(0,212,255,0.1)",
                  transition: "all 0.3s cubic-bezier(.16,1,.3,1)",
                  cursor: "pointer",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(0,212,255,0.5)"; e.currentTarget.style.boxShadow = "0 16px 50px rgba(0,212,255,0.1)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = c.primary ? "rgba(0,212,255,0.4)" : "rgba(0,212,255,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                  background: c.primary ? "linear-gradient(135deg,#00D4FF,#0369A1)" : "rgba(0,212,255,0.08)",
                  border: c.primary ? "none" : "1px solid rgba(0,212,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                  boxShadow: c.primary ? "0 0 24px rgba(0,212,255,0.35)" : "none",
                }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 4 }}>{c.title}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#5A7089" }}>{c.sub}</div>
                </div>
                <div style={{ marginLeft: "auto", fontSize: 20, color: c.primary ? "#00D4FF" : "rgba(0,212,255,0.3)" }}>→</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#04080F", borderTop: "1px solid rgba(0,212,255,0.06)", padding: "48px 40px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24, marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: "linear-gradient(135deg,#00D4FF,#0369A1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, color: "#fff",
            }}>XP</div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 3, color: "#fff" }}>XP PLUMBERS (PTY) LTD</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#3A5068", letterSpacing: 2 }}>Richards Bay · South Africa</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {["Services", "Gallery", "Reviews", "Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#3A5068",
                textDecoration: "none", letterSpacing: 2, textTransform: "uppercase", transition: "color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "#00D4FF"}
              onMouseLeave={e => e.currentTarget.style.color = "#3A5068"}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 24, borderTop: "1px solid rgba(0,212,255,0.05)" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2A3A4E" }}>© {new Date().getFullYear()} XP Plumbers (Pty) Ltd. All rights reserved.</div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "#2A3A4E", letterSpacing: 3 }}>REGISTERED · INSURED · TRUSTED</div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Index() {
  return (
    <div style={{ background: "#04080F", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
}
