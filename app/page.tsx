"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { FiMail, FiPhone, FiLinkedin } from "react-icons/fi";
import Image from "next/image";

// Asset Imports
import logo from "../public/logo.jpeg";
import factory_floor from "../public/Factory floor, precise machinery, assembly line.jpg";
import freight_coridor from "../public/logistics transportation.jpg";
import rabbit from "../public/rabbit helps the tortoise in the racetrack ( the non traditional thinking where they are not compete in the marathon, rather cooperating).jpg";
import retail from "../public/retail.jpg";
import girl from "../public/Gemini_Generated_Image_p425nlp425nlp425.png";
import art from "../public/Art gallery.png";
import shipment from "../public/shipment.png";
import officework from "../public/officework.png";
import girl1 from "../public/Gemini_Generated_Image_bt7pq1bt7pq1bt7p.png";

const IMGS = {
  marketNoisy: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1600&q=85&auto=format&fit=crop",
};

const EQ_COLS = [3, 5, 7, 9, 11, 13, 15, 13, 11, 10, 8, 6, 5, 6, 8, 10, 12, 14, 12, 10, 8, 6, 4];
const CATALOG_ITEMS = [
  "Data Integration & Governance",
  "Demand Trend Analysis",
  "Competitive Intelligence & Benchmarking",
  "Customer Analytics & Segmentation",
  "Business Intelligence & Market Dashboards",
];
const NAV_ITEMS: [string, string][] = [
  ["about", "About Us"],
  ["team", "Team"],
  ["offerings", "Offerings"],
  ["contact", "Contact"],
];

const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,.06)",
  border: "1px solid rgba(255,255,255,.14)",
  borderRadius: "8px",
  color: "#f0f4f8",
  fontFamily: "var(--fB)",
  fontSize: ".88rem",
  padding: "10px 13px",
  outline: "none",
  width: "100%",
  transition: "border-color .2s, box-shadow .2s",
};

function CatalogFlipCard() {
  const [catSel, setCatSel] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const backRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);

  const toggleCat = (v: string) =>
    setCatSel(p => (p.includes(v) ? p.filter(x => x !== v) : [...p, v]));
  const toggleInt = (v: string) =>
    setInterests(p => (p.includes(v) ? p.filter(x => x !== v) : [...p, v]));

  const reset = () => {
    setFlipped(false);
    setFormSent(false);
    setCatSel([]);
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setInterests([]);
    if (backRef.current) backRef.current.scrollTop = 0;
  };

  useEffect(() => {
    if (flipped && backRef.current) backRef.current.scrollTop = 0;
  }, [flipped]);

  const handleMessageSent = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message, interests, catalog: catSel }),
      });

      const data = await res.json();
      if (res.ok) {
        setFormSent(true);
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ perspective: "1400px", width: "100%" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: "640px",
          transformStyle: "preserve-3d",
          transition: "transform 0.8s cubic-bezier(0.4,0.2,0.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "#1a1a1a",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
            padding: "3rem 3.5rem",
          }}
        >
          <div className="catalog-pill-tag">Catalog</div>
          <p className="catalog-intro-txt" style={{ color: "var(--t2)", fontSize: "1rem" }}>
            See what we solve. Let&apos;s figure out the rest together.
          </p>
          <div className="cat-items">
            {CATALOG_ITEMS.map(item => (
              <div
                key={item}
                className={`cat-row${catSel.includes(item) ? " sel" : ""}`}
                onClick={() => toggleCat(item)}
              >
                <div className="cat-checkbox">{catSel.includes(item) ? "✓" : ""}</div>
                {item}
              </div>
            ))}
          </div>
          <p className="cat-foot-txt">Pick what you need. We&apos;ll cook up the details.</p>
          <button
            className="btn3d primary"
            style={{ width: "fit-content", marginTop: ".5rem" }}
            onClick={() => setFlipped(true)}
          >
            <span className="top">Submit</span>
            <span className="bot" />
          </button>
        </div>

        {/* BACK */}
        <div
          ref={backRef}
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "#111827",
            overflowY: "auto",
            padding: "2.5rem 3.5rem 3.5rem",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {!formSent ? (
            <form onSubmit={handleMessageSent} style={{ display: "flex", flexDirection: "column", gap: ".9rem" }}>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#00e5c8",
                  fontFamily: "var(--fM)",
                  fontSize: ".72rem",
                  cursor: "pointer",
                  letterSpacing: ".08em",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  width: "fit-content",
                  marginBottom: ".4rem",
                }}
              >
                ← Back to Catalog
              </button>
              <h3 style={{ fontFamily: "var(--fD)", fontWeight: 800, fontSize: "1.35rem" }}>Tell us more</h3>
              <p style={{ color: "var(--t2)", fontSize: ".82rem", lineHeight: 1.65 }}>
                We&apos;ll craft the right solution for you.
              </p>
              {catSel.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem" }}>
                  {catSel.map(s => (
                    <span
                      key={s}
                      style={{
                        background: "rgba(0,229,200,.1)",
                        border: "1px solid #00e5c8",
                        borderRadius: "100px",
                        padding: "2px 11px",
                        fontSize: ".7rem",
                        fontFamily: "var(--fM)",
                        color: "#00e5c8",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".7rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: ".25rem" }}>
                  <label style={{ fontFamily: "var(--fM)", fontSize: ".65rem", color: "var(--t2)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                    Name *
                  </label>
                  <input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: ".25rem" }}>
                  <label style={{ fontFamily: "var(--fM)", fontSize: ".65rem", color: "var(--t2)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                    Email *
                  </label>
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" style={inputStyle} />
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".25rem" }}>
                <label style={{ fontFamily: "var(--fM)", fontSize: ".65rem", color: "var(--t2)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                  Company
                </label>
                <input value={company} onChange={e => setCompany(e.target.value)} placeholder="Your company name" style={inputStyle} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".35rem" }}>
                <label style={{ fontFamily: "var(--fM)", fontSize: ".65rem", color: "var(--t2)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                  Also interested in
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem" }}>
                  {["Premium Solutions", "Custom Research", "Partnership"].map(v => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => toggleInt(v)}
                      style={{
                        background: interests.includes(v) ? "rgba(0,229,200,.1)" : "rgba(255,255,255,.04)",
                        border: `1px solid ${interests.includes(v) ? "#00e5c8" : "rgba(255,255,255,.12)"}`,
                        borderRadius: "100px",
                        padding: "5px 13px",
                        fontSize: ".76rem",
                        color: interests.includes(v) ? "#00e5c8" : "#f0f4f8",
                        cursor: "pointer",
                        fontFamily: "var(--fB)",
                        transition: "all .2s",
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".25rem" }}>
                <label style={{ fontFamily: "var(--fM)", fontSize: ".65rem", color: "var(--t2)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                  Message
                </label>
                <textarea rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us about your challenge..." style={{ ...inputStyle, resize: "none" }} />
              </div>
              <div style={{ paddingTop: ".3rem" }}>
                <button
                  type="submit"
                  className="btn3d primary"
                  disabled={loading}
                  style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}
                >
                  <span className="top">{loading ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          ) : (
            <div style={{ textAlign: "center", margin: "auto", padding: "2rem 0" }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#00e5c8,#00aaff)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.4rem",
                  fontSize: "1.9rem",
                  color: "#000",
                  fontWeight: 800,
                }}
              >
                ✓
              </div>
              <h3 style={{ fontFamily: "var(--fD)", fontSize: "1.5rem", fontWeight: 800, marginBottom: ".4rem" }}>Message sent!</h3>
              <p style={{ color: "var(--t2)", fontSize: ".88rem", lineHeight: 1.8 }}>
                We&apos;ll get back to you before the coffee wears off ☕
              </p>
              <button
                type="button"
                onClick={reset}
                style={{
                  marginTop: "1.4rem",
                  background: "none",
                  border: "1px solid rgba(0,229,200,.3)",
                  borderRadius: "8px",
                  padding: "8px 20px",
                  color: "#00e5c8",
                  fontFamily: "var(--fM)",
                  fontSize: ".73rem",
                  cursor: "pointer",
                }}
              >
                ← Start over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showBtt, setShowBtt] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [weather, setWeather] = useState<any>(null);
  const [showEmail, setShowEmail] = useState(false);

  useEffect(() => {
    const ids = ["home", "about", "team", "offerings", "contact"];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setShowBtt(y > 400);

      const vid = videoRef.current;
      if (vid) {
        const progress = Math.min(y / window.innerHeight, 1);
        const scale = 1 + progress * 0.12;
        const blurPx = progress * 3;
        const opacity = 1 - progress * 0.35;
        const translateY = progress * -40;
        vid.style.transform = `scale(${scale}) translateY(${translateY}px)`;
        vid.style.filter = `blur(${blurPx}px)`;
        vid.style.opacity = String(opacity);
      }

      let cur = "home";
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop - 130) cur = id;
      });
      setActiveId(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const now = new Date();
  const time = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" });
  const date = now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" });

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("on"), i * 90);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal, .txt-reveal, .slide-up, .fade-scale").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.playsInline = true;

    const play = () => {
      vid.play().catch(() => {});
    };

    play();
    vid.addEventListener("canplay", play, { once: true });
    return () => {
      vid.removeEventListener("canplay", play);
    };
  }, []);

  useEffect(() => {
    const cg = document.getElementById("cg");
    if (!cg) return;
    let cx = 0, cy = 0, tx = 0, ty = 0, raf = 0;
    const fn = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const animate = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      cg.style.left = cx + "px";
      cg.style.top = cy + "px";
      raf = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", fn);
    animate();
    return () => {
      window.removeEventListener("mousemove", fn);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = useCallback(
    (id: string) => {
      setDrawerOpen(false);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), drawerOpen ? 300 : 0);
    },
    [drawerOpen]
  );

  const getWeather = async () => {
    try {
      const res = await fetch("/api/weather");
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <>
      <div id="cg" />

      {/* NAVBAR */}
      <nav id="navbar" className={scrolled ? "scrolled" : ""}>
        <button className="nav-logo" onClick={() => go("home")}>
          <Image src={logo} alt="logo" height={70} width={70} style={{ borderRadius: "50%" }} />
        </button>
        <div className="nav-right">
        
          <button
            className={`ham-btn${drawerOpen ? " open" : ""}`}
            onClick={() => setDrawerOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* SIDE DRAWER */}
      <div id="drawer" className={drawerOpen ? "open" : ""}>
        <div className="drawer-header">
          <button className="nav-logo" onClick={() => go("home")}>
            <Image src={logo} alt="logo" height={42} width={42} style={{ borderRadius: "50%" }} />
          </button>
        </div>
        <ul className="drawer-links">
          {NAV_ITEMS.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={e => {
                  e.preventDefault();
                  go(id);
                }}
                style={{ color: activeId === id ? "#00e5c8" : undefined }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="drawer-divider" />
        <a
          href="#contact"
          className="drawer-cta"
          onClick={e => {
            e.preventDefault();
            go("contact");
          }}
        >
          Let&apos;s Talk
        </a>
      </div>

      {/* HERO */}
     {/* HERO SECTION */}
{/* HERO SECTION */}
<section 
  id="home" 
>
  <video
    ref={videoRef}
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    suppressHydrationWarning
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center",
      zIndex: 0,
    }}
  >
    <source src="/hj.mp4" type="video/mp4" />
  </video>

  {/* Overlay */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 1,
      background: "linear-gradient(to bottom, rgba(3,8,18,.58) 0%, rgba(3,8,18,.3) 50%, rgba(3,8,18,.8) 100%)",
    }}
  />

  {/* Content */}
<div className="hero-content my-auto" style={{ marginTop: "auto", marginBottom: "auto" }}>
  <h1 className="hero-title txt-reveal" style={{ textAlign: "center" }}>
    Decoding Business
    <br />
    Chaos Into Clarity
  </h1>
</div>

  {/* Cloud Info */}
  <div className="hero-cloud" style={{ left: "50%", right: "auto", transform: "translateX(-50%)", textAlign: "center" }}>
    <span style={{ fontSize: "1.4rem", verticalAlign: "middle", lineHeight: 1 }}>☁️</span>
    {weather && (
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span>{Math.round(weather.main?.temp)}°C</span>
        <span>{weather?.weather?.[0]?.main || "Clear"}</span>
      </div>
    )}
    <span style={{ marginLeft: "4px" }}>{time}</span>
    <span style={{ marginLeft: "4px" }}>{date}</span>
  </div>

  {/* Explore Button */}
  <div className="hero-explore">
    <button
      className="explore-arrow-btn"
      onClick={() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }}
      aria-label="Scroll down"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#ffffff" }}>
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <polyline points="19 12 12 19 5 12"></polyline>
      </svg>
    </button>
  </div>
</section>

      {/* ABOUT */}
      <section id="about">
        <div className="about-intro">
          <h2 className="txt-reveal" style={{ color: "#ffffff", fontFamily: "var(--fD)", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 500, marginTop: 0, paddingTop: 0, textAlign: "left" }}>
            About Us
          </h2>
          <h2 className="txt-reveal">The market is noisy!</h2>
          <p className="slide-up" style={{ marginTop: "1rem", fontSize: "1.1rem" }}>
            Conflicting data, scattered signals, price shifts that don&apos;t make sense, and decisions that hinge on guesswork.
          </p>
        </div>

        <div className="about-ship-img">
          <Image src={IMGS.marketNoisy} alt="Aerial shipping port — noisy market" fill style={{ objectFit: "cover", objectPosition: "center" }} />
        </div>

        <div className="about-ocean">
          <div>
            <h3 className="ocean-h txt-reveal">
              We dive into the ocean of your data so you can surface with one thing: a decision you can trust.
            </h3>
            <p className="approach-txt slide-up" style={{ color: "var(--t2)", fontSize: "1.1rem" }}>
              Our approach is principle-driven:
              <br />
              <strong style={{ color: "#fff" }}>ingest, validate, probe, optimize, deliver.</strong>
            </p>
          </div>
          <div className="about-photo fade-scale" style={{ position: "relative", width: "100%", aspectRatio: "4/3", borderRadius: "0 80px 0 0", overflow: "hidden" }}>
            <Image src={girl1} alt="Business data analytics" fill style={{ objectFit: "cover", borderRadius: "0 80px 0 0" }} />
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team">
       <div className="team-hero">
    <Image src={officework} alt="Cognosutra Team" priority />
    <div className="team-hero-ov" />
    <div className="team-hero-content">
      
      {/* 1. Left Top Heading Added */}
      <h2 className="team-top-heading">Team</h2>

      <div className="team-hero-txt">
        <span style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#00e5c8", textTransform: "uppercase", letterSpacing: "2px" }}>
          Cognosutra
        </span>
        <h3 className="team-sub-heading">Built by Friends, Driven by Curiosity</h3>
        <p className="slide-up">Our Values</p>
      </div>
    </div>
  </div>

        <div className="val-disciplined">
          <div className="left-img img-zoom-hover">
            <Image src={factory_floor} alt="Precision factory" fill style={{ objectFit: "cover" }} />
          </div>
          <div className="right-col">
            <div className="right-text disciplined-text">
              <span className="slide-up disciplined-num">
                01
              </span>
              <h3 className="txt-reveal" style={{ fontFamily: "var(--fD)", fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 200, letterSpacing: "-.02em", marginBottom: ".8rem" }}>
                DISCIPLINED
              </h3>
              <p className="slide-up disciplined-desc">
                Structure without rigidity. Every step measured,<br />nothing wasted.
              </p>
            </div>
            <div className="right-img img-zoom-hover">
              <Image src={freight_coridor} alt="Business strategy session" fill style={{ objectFit: "cover", objectPosition: "center" }} />
            </div>
          </div>
        </div>

<div className="val-agility">
  
<div
  className="agility-strip-top agility-consumer-strip"
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "0.3rem",
    padding: "1.2rem 3rem",
    background: "#000",
  }}
>
    <div className="consumer-left">
      <p
        className="slide-up"
        style={{
          color: "var(--t2)",
          fontSize: "1.1rem",
          margin: 0,
        }}
      >
        We put people first. Every insight and decision begins with understanding our clients.
      </p>
    </div>
    <div className="consumer-right">
      <span
        className="slide-up"
        style={{
          display: "block",
          fontFamily: "var(--fM)",
          fontSize: ".7rem",
          color: "var(--ac)",
          letterSpacing: ".12em",
          opacity: 0.6,
          marginBottom: ".5rem",
        }}
      >
        02
      </span>
      <h3
        className="txt-reveal"
        style={{
          margin: 0,
        }}
      >
        CONSUMER CENTRIC
      </h3>
    </div>
</div>
  {/* Image Container */}
  <div className="agility-full-img img-zoom-hover">
    <Image src={retail} alt="Shipyard containers" fill style={{ objectFit: "cover" }} />
  </div>

  {/* BOTTOM STRIP */}
<div className="agility-strip-top pragmatic-strip" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "0.3rem", padding: "1.2rem 3rem", background: "#000" }}>

    <div className="pragmatic-left">
      <span
        className="slide-up"
        style={{
          display: "block",
          fontFamily: "var(--fM)",
          fontSize: ".7rem",
          color: "var(--ac)",
          letterSpacing: ".12em",
          opacity: 0.6,
          marginBottom: ".5rem",
        }}
      >
        03
      </span>
      <h3 className="txt-reveal" style={{ margin: 0 }}>PRAGMATIC</h3>
    </div>

    <div className="pragmatic-right">
      <p
        className="slide-up"
        style={{
          color: "var(--t2)",
          fontSize: "1.1rem",
          margin: 0,
        }}
      >
        We optimize for decisions you can actually execute.
      </p>
    </div>

</div>
</div>
        <div className="val-pragmatic-img img-zoom-hover">
          <Image src={girl} alt="Consumer centric" fill style={{ objectFit: "cover" }} />
        </div>
  <div
  className="agility-strip-top agility-strip"
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "0.3rem",
    padding: "1.2rem 3rem",
    background: "#000",
  }}
>
    <div className="agility-left">
      <span
        className="slide-up"
        style={{
          display: "block",
          fontFamily: "var(--fM)",
          fontSize: ".7rem",
          color: "var(--ac)",
          letterSpacing: ".12em",
          opacity: 0.6,
          marginBottom: ".5rem",
        }}
      >
        04
      </span>
      <h3
        className="txt-reveal"
        style={{
          margin: 0,
        }}
      >
        AGILITY
      </h3>
    </div>

    <div className="agility-right">
      <p
        className="slide-up"
        style={{
          color: "var(--t2)",
          fontSize: "1.1rem",
          margin: 0,
        }}
      >
        Responsive, iterative approach. We adjust course when conditions shift.
      </p>
    </div>
</div>

        <div className="motto-banner">
          <Image src={rabbit} alt="Fast thinkers. Careful validators." fill style={{ objectFit: "cover", objectPosition: "center 55%" }} />
          <div className="motto-ov" />
          <div className="motto-content">
            <h2 className="txt-reveal">
              Fast thinkers. Careful validators.
              <br />
              Both equal, both essential.
            </h2>
            <button onClick={() => go("contact")} className="meet-us-btn">
              Meet Us
            </button>
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section id="offerings">
        <div className="off-header">
          <h2 className="txt-reveal" style={{ color: "#ffffff", fontFamily: "var(--fD)", fontSize: "clamp(2rem, 4vw, 3.1rem)", fontWeight: 500, textAlign: "center" }}>
           Offerings
          </h2>
          <h2 className="txt-reveal">What We Do, We search!</h2>
        </div>
        <div className="eq-visualizer fade-scale">
          {EQ_COLS.map((baseHeight, ci) => (
            <div
              key={ci}
              className="eq-bar"
              style={{
                "--base-height": `${baseHeight * 5}px`,
                animationDelay: `${(ci % 6) * 0.15}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>

        <h2 className="amplitude">Amplitude over noise</h2>

        <div className="amp-label txt-reveal">
          
        </div>

        <div className="catalog-split">
          <CatalogFlipCard />
          <div className="catalog-right img-zoom-hover">
            <Image src={art} alt="Data analytics solutions" fill style={{ objectFit: "cover" }} />
          </div>
        </div>

        <div className="premium-section" style={{ position: "relative", overflow: "hidden" }}>
          <Image src={shipment} alt="Premium solutions background" fill priority style={{ objectFit: "cover", objectPosition: "center", zIndex: 0 }} />
          <div className="premium-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0, 0, 0, 0.65)", zIndex: 1 }} />
          <div className="premium-inner" style={{ position: "relative", zIndex: 2 }}>
         
            <h2 className="txt-reveal">Premium Solutions !!</h2>
            <p className="slide-up" style={{ color: "#ffffff", fontSize: "1rem" }}>
              We also offer advanced, customizable offers, but those deserve a proper conversation first.
            </p>
            <a href="#contact" className="coffee-btn fade-scale" onClick={e => { e.preventDefault(); go("contact"); }}>
              <span className="coffee-emoji">☕</span>
              <div className="coffee-btn-text">
                <span>Let&apos;s Talk</span>
                <span>Before the Coffee Wears Off</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-header">
          <h2 className="txt-reveal">Find Us Without Getting Lost</h2>
          <p className="slide-up" style={{ color: "var(--t2)", fontSize: "1rem" }}>
            Here&apos;s where the data magic brews. Drop by, call us, or just send a message.
          </p>
        </div>

        <div className="contact-body">
          <div className="fade-scale">
            <div className="map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14732.223847863116!2d88.3415124!3d22.623722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8832a898436b7%3A0x6b30ff5e91eb7fa3!2sBelur%2C%20Howrah%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="380"
                style={{ border: "none", borderRadius: "12px", display: "block", filter: "invert(90%) hue-rotate(180deg) brightness(0.82) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cognosutra — Bidhannagar, Kolkata"
              />
            </div>
          </div>

          <div className="contact-right-col reveal">
            <p className="contact-tagline">
              Here&apos;s where the data magic brews.
              <br />
              Drop by, call us, or just send a message.
            </p>
            <div className="contact-card-grid">
              <div
                className="social-contact-card"
                style={{ cursor: "pointer" }}
                onClick={() => setShowEmail((v) => !v)}
              >
                <div className="icon-box">
                  <FiMail className="card-icon" />
                </div>
                <span className="card-label">EMAIL</span>
              </div>

              {showEmail && (
                <div className="email-reveal">
                  <a href="mailto:banerjeesanket2024@gmail.com">
                    banerjeesanket2024@gmail.com
                  </a>
                </div>
              )}

              <a href="tel:+919433543610" className="social-contact-card">
                <div className="icon-box">
                  <FiPhone className="card-icon" />
                </div>
                <span className="card-label">CALL US</span>
              </a>

              <a href="https://www.linkedin.com/in/sanket-banerjee-mba-b30851140" target="_blank" rel="noopener noreferrer" className="social-contact-card">
                <div className="icon-box">
                  <FiLinkedin className="card-icon" />
                </div>
                <span className="card-label">LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo-row">
 <div className="logo-row">
 <div className="rounded-full overflow-hidden">
  <Image
    src={logo}
    alt="logo"
    width={48}
    height={48}
    className="w-full h-full object-cover"
  />
</div>
  
</div>

  <span className="nav-logo-txt">Cognosutra</span>
</div>
              <p className="text-green">
                Decoding business chaos into clarity.
                <br />
                Kolkata, West Bengal, India.
              </p>
               <div className="footer-socials">
  <a href="mailto:banerjeesanket2024@gmail.com" className="f-ico" title="Email">
    ✉
  </a>
  <a href="tel:+919433543610" className="f-ico" title="Phone">
    ☏
  </a>
  <a 
    href="https://www.linkedin.com/in/sanket-banerjee-mba-b30851140" 
    className="f-ico f-li" 
    title="LinkedIn" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    in
  </a>
</div>
            </div>
            <div className="footer-cols">
              <div className="f-col">
                <h4>Navigate</h4>
                {NAV_ITEMS.map(([id, label]) => (
                  <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }}>
                    {label}
                  </a>
                ))}
              </div>
              <div className="f-col">
                <h4>Services</h4>
                {CATALOG_ITEMS.map(s => (
                  <a key={s} href="#offerings" onClick={e => { e.preventDefault(); go("offerings"); }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="footer-bar">
            <span>© 2026 Cognosutra. All rights reserved.</span>
            <span>Built with data, driven by curiosity.</span>
          </div>
        </div>
      </footer>

      <button id="btt" className={showBtt ? "show" : ""} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        ↑
      </button>
    </>
  );
}