/* eslint-disable react-hooks/purity */
import { useState, useEffect, useRef } from "react";

const ROYAL_BLUE = "#0A1F44";
const GOLD = "#D4AF37";
const LIGHT_GOLD = "#F5E6A3";
const DARK_GOLD = "#B8960C";

// ─── Sparkle Particle ───────────────────────────────────────────────────────
function Sparkle({ style }) {
  return (
    <div
      style={{
        position: "absolute",
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${LIGHT_GOLD}, ${GOLD})`,
        boxShadow: `0 0 6px 2px ${GOLD}`,
        animation: "sparkleFade 3s infinite ease-in-out",
        ...style,
      }}
    />
  );
}

// ─── Floating Floral ─────────────────────────────────────────────────────────
function FloralDecor({ style, size = 60 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ position: "absolute", opacity: 0.18, ...style }}
    >
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <ellipse
          key={i}
          cx={50 + 22 * Math.cos((deg * Math.PI) / 180)}
          cy={50 + 22 * Math.sin((deg * Math.PI) / 180)}
          rx={10}
          ry={18}
          fill={GOLD}
          transform={`rotate(${deg}, ${50 + 22 * Math.cos((deg * Math.PI) / 180)}, ${50 + 22 * Math.sin((deg * Math.PI) / 180)})`}
        />
      ))}
      <circle cx="50" cy="50" r="9" fill={LIGHT_GOLD} />
    </svg>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "24px auto", maxWidth: 340 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${GOLD})` }} />
      <span style={{ color: GOLD, fontSize: 22 }}>✦</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${GOLD})` }} />
    </div>
  );
}

// ─── Section Wrapper ─────────────────────────────────────────────────────────
function Section({ id, children, style }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: "opacity 0.9s ease, transform 0.9s ease",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── Countdown ───────────────────────────────────────────────────────────────
function Countdown() {
  const target = new Date("2026-02-23T20:30:00+05:30").getTime();
  const [diff, setDiff] = useState(target - Date.now());
  useEffect(() => {
    const id = setInterval(() => setDiff(target - Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const d = Math.max(0, Math.floor(diff / 86400000));
  const h = Math.max(0, Math.floor((diff % 86400000) / 3600000));
  const m = Math.max(0, Math.floor((diff % 3600000) / 60000));
  const s = Math.max(0, Math.floor((diff % 60000) / 1000));
  const box = (v, label) => (
    <div style={{ textAlign: "center", minWidth: 80 }}>
      <div style={{
        fontSize: 52, fontWeight: 700, color: GOLD,
        fontFamily: "'Playfair Display', serif",
        textShadow: `0 0 20px ${GOLD}60`,
        lineHeight: 1,
      }}>{String(v).padStart(2, "0")}</div>
      <div style={{ color: LIGHT_GOLD, fontSize: 11, letterSpacing: 3, marginTop: 6, fontFamily: "Poppins, sans-serif" }}>{label}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
      {box(d, "DAYS")}
      <div style={{ color: GOLD, fontSize: 48, lineHeight: "1.1" }}>:</div>
      {box(h, "HOURS")}
      <div style={{ color: GOLD, fontSize: 48, lineHeight: "1.1" }}>:</div>
      {box(m, "MINUTES")}
      <div style={{ color: GOLD, fontSize: 48, lineHeight: "1.1" }}>:</div>
      {box(s, "SECONDS")}
    </div>
  );
}

// ─── Event Card ───────────────────────────────────────────────────────────────
const events = [
  { icon: "💍", title: "Engagement", date: "20 February 2026", time: "6:00 PM onwards", venue: "The Grand Palace, Delhi", query: "The+Grand+Palace+Delhi" },
  { icon: "🌿", title: "Haldi Ceremony", date: "21 February 2026", time: "10:00 AM", venue: "Sharma Residence, Delhi", query: "Delhi" },
  { icon: "🪷", title: "Mehendi Ceremony", date: "21 February 2026", time: "4:00 PM", venue: "The Royal Lawn, Delhi", query: "The+Royal+Lawn+Delhi" },
  { icon: "🎶", title: "Sangeet Night", date: "22 February 2026", time: "7:00 PM", venue: "Hotel Leela Ambience, Delhi", query: "Hotel+Leela+Ambience+Delhi" },
  { icon: "🔥", title: "Wedding Ceremony", date: "23 February 2026", time: "8:30 PM onwards", venue: "Royal Banquet Hall, Delhi", query: "Royal+Banquet+Hall+Delhi" },
  { icon: "🥂", title: "Reception", date: "24 February 2026", time: "7:30 PM onwards", venue: "ITC Maurya, New Delhi", query: "ITC+Maurya+New+Delhi" },
];

function EventCard({ ev }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov
          ? `linear-gradient(135deg, #0d2659, #0A1F44)`
          : `linear-gradient(135deg, #091c3d, #0A1F44)`,
        border: `1px solid ${hov ? GOLD : "#1a3a6e"}`,
        borderRadius: 16,
        padding: "32px 28px",
        position: "relative",
        overflow: "hidden",
        transform: hov ? "translateY(-6px) scale(1.02)" : "none",
        transition: "all 0.4s ease",
        boxShadow: hov ? `0 20px 50px #00000080, 0 0 30px ${GOLD}20` : "0 4px 20px #00000050",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(to right, transparent, ${GOLD}, transparent)`,
        opacity: hov ? 1 : 0.4, transition: "opacity 0.4s",
      }} />
      <div style={{ fontSize: 36, marginBottom: 12 }}>{ev.icon}</div>
      <div style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: 22, marginBottom: 6 }}>{ev.title}</div>
      <div style={{ color: LIGHT_GOLD, fontSize: 13, fontFamily: "Poppins, sans-serif", marginBottom: 4 }}>📅 {ev.date}</div>
      <div style={{ color: LIGHT_GOLD, fontSize: 13, fontFamily: "Poppins, sans-serif", marginBottom: 4 }}>🕐 {ev.time}</div>
      <div style={{ color: "#aac4ff", fontSize: 13, fontFamily: "Poppins, sans-serif", marginBottom: 20 }}>📍 {ev.venue}</div>
      <a
        href={`https://maps.google.com/?q=${ev.query}`}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "inline-block",
          padding: "10px 22px",
          background: hov ? GOLD : "transparent",
          color: hov ? ROYAL_BLUE : GOLD,
          border: `1px solid ${GOLD}`,
          borderRadius: 30,
          fontSize: 12,
          fontFamily: "Poppins, sans-serif",
          letterSpacing: 1,
          textDecoration: "none",
          fontWeight: 600,
          transition: "all 0.3s ease",
        }}
      >
        View on Map →
      </a>
    </div>
  );
}

// ─── Gallery placeholder images ───────────────────────────────────────────────
const galleryItems = [
  { bg: "linear-gradient(135deg, #1a1a4e, #2d1b69)", label: "Under the Stars" },
  { bg: "linear-gradient(135deg, #2d1b69, #4a0e8f)", label: "Golden Hour" },
  { bg: "linear-gradient(135deg, #0A1F44, #1a3a6e)", label: "The Promise" },
  { bg: "linear-gradient(135deg, #4a0e0e, #2d1b69)", label: "First Dance" },
  { bg: "linear-gradient(135deg, #0e2d2d, #0A1F44)", label: "Together Forever" },
  { bg: "linear-gradient(135deg, #1a4e1a, #0A1F44)", label: "Love Story" },
];

function GalleryCard({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: item.bg,
        borderRadius: 12,
        height: 220,
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        transform: hov ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.4s ease",
        border: `1px solid ${hov ? GOLD : "#1a3a6e"}`,
        boxShadow: hov ? `0 0 30px ${GOLD}30` : "none",
      }}
    >
      {/* decorative pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(circle at 30% 30%, ${GOLD}20 1px, transparent 1px), radial-gradient(circle at 70% 70%, ${GOLD}10 1px, transparent 1px)`,
        backgroundSize: "30px 30px",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
        display: "flex", alignItems: "flex-end", padding: 16,
        opacity: hov ? 1 : 0.7, transition: "opacity 0.4s",
      }}>
        <span style={{ color: LIGHT_GOLD, fontFamily: "'Playfair Display', serif", fontSize: 16 }}>{item.label}</span>
      </div>
      {/* Heart overlay on hover */}
      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 48, opacity: hov ? 1 : 0, transition: "opacity 0.4s", color: `${GOLD}90`,
      }}>💕</div>
    </div>
  );
}

// ─── RSVP Form ────────────────────────────────────────────────────────────────
function RSVPForm() {
  const [form, setForm] = useState({ name: "", phone: "", guests: "", attend: "yes", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const inp = {
    background: "#0d2659", border: `1px solid #1a3a6e`, color: "#e8d5a3",
    borderRadius: 10, padding: "14px 18px", width: "100%", boxSizing: "border-box",
    fontSize: 14, fontFamily: "Poppins, sans-serif", outline: "none",
    transition: "border-color 0.3s",
  };
  if (submitted) return (
    <div style={{ textAlign: "center", padding: 60 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>💌</div>
      <div style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: 30, marginBottom: 12 }}>Thank You!</div>
      <div style={{ color: LIGHT_GOLD, fontFamily: "Poppins, sans-serif" }}>We can't wait to celebrate with you!</div>
    </div>
  );
  return (
    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <input style={inp} placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input style={inp} placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
      </div>
      <input style={inp} placeholder="Number of Guests" type="number" min="1" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} />
      <select style={{ ...inp }} value={form.attend} onChange={e => setForm({ ...form, attend: e.target.value })}>
        <option value="yes">✓ Yes, I will attend!</option>
        <option value="no">✗ Unfortunately, I cannot attend</option>
      </select>
      <textarea style={{ ...inp, minHeight: 100, resize: "vertical" }} placeholder="A message for the couple..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
      <button
        type="submit"
        style={{
          background: `linear-gradient(135deg, ${GOLD}, ${DARK_GOLD})`,
          color: ROYAL_BLUE, border: "none", borderRadius: 50,
          padding: "16px 40px", fontSize: 15, fontWeight: 700,
          fontFamily: "Poppins, sans-serif", cursor: "pointer",
          letterSpacing: 1, boxShadow: `0 4px 20px ${GOLD}50`,
          transition: "all 0.3s ease",
        }}
        onMouseEnter={e => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = `0 8px 40px ${GOLD}80`; }}
        onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = `0 4px 20px ${GOLD}50`; }}
      >
        Confirm Your Presence ♥
      </button>
    </form>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function WeddingInvitation() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [sparkles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 3}s`,
    }))
  );

  const openCurtain = () => {
    setCurtainOpen(true);
    setTimeout(() => setCurtainDone(true), 1600);
  };

  const sectionStyle = {
    padding: "80px 20px",
    maxWidth: 1100,
    margin: "0 auto",
    position: "relative",
  };

  const headingStyle = {
    fontFamily: "'Great Vibes', cursive",
    color: GOLD,
    fontSize: 52,
    textAlign: "center",
    marginBottom: 8,
    textShadow: `0 0 30px ${GOLD}50`,
  };

  const subHeadingStyle = {
    fontFamily: "'Playfair Display', serif",
    color: LIGHT_GOLD,
    fontSize: 14,
    textAlign: "center",
    letterSpacing: 4,
    marginBottom: 48,
    textTransform: "uppercase",
  };

  return (
    <div style={{ background: ROYAL_BLUE, minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@300;400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: ${ROYAL_BLUE}; }
        @keyframes sparkleFade {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes curtainLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        @keyframes curtainRight {
          from { transform: translateX(0); }
          to { transform: translateX(100%); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.1); }
          70% { transform: scale(1); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px ${GOLD}40; }
          50% { box-shadow: 0 0 50px ${GOLD}80, 0 0 80px ${GOLD}30; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${ROYAL_BLUE}; }
        ::-webkit-scrollbar-thumb { background: ${GOLD}; border-radius: 3px; }
        @media (max-width: 600px) {
          .events-grid { grid-template-columns: 1fr !important; }
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          .hero-names { font-size: 52px !important; }
          .countdown-row { gap: 16px !important; }
        }
      `}</style>

      {/* ── CURTAIN ── */}
      {!curtainDone && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer",
        }} onClick={openCurtain}>
          {/* Left curtain */}
          <div style={{
            position: "absolute", top: 0, left: 0, width: "50%", height: "100%",
            background: `linear-gradient(to right, #04112a, #0d2a5e, #1a3a7e)`,
            animation: curtainOpen ? "curtainLeft 1.5s cubic-bezier(0.76,0,0.24,1) forwards" : "none",
            zIndex: 2,
            boxShadow: "inset -30px 0 60px rgba(0,0,0,0.5)",
          }}>
            {/* Velvet folds */}
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{
                position: "absolute", top: 0, bottom: 0,
                left: `${i * 22}%`, width: 3,
                background: `linear-gradient(to bottom, transparent, ${GOLD}30, transparent)`,
              }} />
            ))}
            {/* Gold fringe top */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 12,
              background: `linear-gradient(to right, ${GOLD}, ${DARK_GOLD}, ${GOLD})`,
            }} />
            {[...Array(20)].map((_, i) => (
              <div key={i} style={{
                position: "absolute", top: 12, left: `${i * 5.2}%`,
                width: 4, height: 32, borderRadius: "0 0 4px 4px",
                background: `linear-gradient(${GOLD}, ${DARK_GOLD})`,
              }} />
            ))}
          </div>

          {/* Right curtain */}
          <div style={{
            position: "absolute", top: 0, right: 0, width: "50%", height: "100%",
            background: `linear-gradient(to left, #04112a, #0d2a5e, #1a3a7e)`,
            animation: curtainOpen ? "curtainRight 1.5s cubic-bezier(0.76,0,0.24,1) forwards" : "none",
            zIndex: 2,
            boxShadow: "inset 30px 0 60px rgba(0,0,0,0.5)",
          }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{
                position: "absolute", top: 0, bottom: 0,
                left: `${i * 22}%`, width: 3,
                background: `linear-gradient(to bottom, transparent, ${GOLD}30, transparent)`,
              }} />
            ))}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 12,
              background: `linear-gradient(to right, ${GOLD}, ${DARK_GOLD}, ${GOLD})`,
            }} />
            {[...Array(20)].map((_, i) => (
              <div key={i} style={{
                position: "absolute", top: 12, left: `${i * 5.2}%`,
                width: 4, height: 32, borderRadius: "0 0 4px 4px",
                background: `linear-gradient(${GOLD}, ${DARK_GOLD})`,
              }} />
            ))}
          </div>

          {/* Center text */}
          {!curtainOpen && (
            <div style={{
              position: "absolute", zIndex: 3, textAlign: "center", padding: 32,
              pointerEvents: "none",
            }}>
              <div style={{
                fontFamily: "'Great Vibes', cursive",
                color: GOLD, fontSize: 22,
                textShadow: `0 0 20px ${GOLD}`, marginBottom: 16,
                animation: "glow 2s ease infinite",
              }}>
                Together With Their Families,
              </div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                color: LIGHT_GOLD, fontSize: 15, letterSpacing: 4,
                textTransform: "uppercase", marginBottom: 32,
              }}>
                You Are Invited
              </div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                border: `1px solid ${GOLD}60`, borderRadius: 50,
                padding: "10px 24px",
                fontFamily: "Poppins, sans-serif", color: GOLD, fontSize: 12,
                letterSpacing: 2, animation: "glow 2s ease infinite",
              }}>
                ✦ TAP TO OPEN ✦
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── MUSIC TOGGLE ── */}
      <div
        onClick={() => setMusicOn(!musicOn)}
        style={{
          position: "fixed", bottom: 30, right: 30, zIndex: 500,
          width: 56, height: 56, borderRadius: "50%",
          background: `linear-gradient(135deg, ${GOLD}, ${DARK_GOLD})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", fontSize: 22,
          boxShadow: `0 4px 20px ${GOLD}60`,
          animation: "glow 2s ease infinite",
          transition: "transform 0.3s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.15)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        title={musicOn ? "Mute Music" : "Play Music"}
      >
        {musicOn ? "🔊" : "🔇"}
      </div>

      {/* ── SPARKLES ── */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
        {sparkles.map((s, i) => <Sparkle key={i} style={s} />)}
      </div>

      {/* ── FLORAL DECORATIONS ── */}
      <FloralDecor style={{ top: 60, left: 20, animation: "floatUp 6s ease infinite" }} size={80} />
      <FloralDecor style={{ top: 60, right: 20, animation: "floatUp 7s ease infinite 1s" }} size={80} />
      <FloralDecor style={{ top: "40%", left: 10, animation: "floatUp 8s ease infinite 2s" }} size={60} />
      <FloralDecor style={{ top: "40%", right: 10, animation: "floatUp 8s ease infinite 0.5s" }} size={60} />

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "60px 20px",
        position: "relative",
        background: `radial-gradient(ellipse at center, #0d2659 0%, ${ROYAL_BLUE} 70%)`,
      }}>
        {/* Corner ornaments */}
        {["top left", "top right", "bottom left", "bottom right"].map((pos, i) => (
          <div key={i} style={{
            position: "absolute",
            [pos.split(" ")[0]]: 20,
            [pos.split(" ")[1]]: 20,
            width: 80, height: 80,
            borderTop: i < 2 ? `2px solid ${GOLD}` : "none",
            borderBottom: i >= 2 ? `2px solid ${GOLD}` : "none",
            borderLeft: [0, 2].includes(i) ? `2px solid ${GOLD}` : "none",
            borderRight: [1, 3].includes(i) ? `2px solid ${GOLD}` : "none",
            opacity: 0.5,
          }} />
        ))}

        <div style={{
          fontFamily: "'Playfair Display', serif", color: GOLD,
          fontSize: 12, letterSpacing: 6, marginBottom: 24, textTransform: "uppercase",
        }}>
          ✦ Wedding Invitation ✦
        </div>

        {/* Couple Names */}
        <div className="hero-names" style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 88, color: GOLD, lineHeight: 1.1,
          textShadow: `0 0 60px ${GOLD}60, 0 4px 30px rgba(0,0,0,0.5)`,
          background: `linear-gradient(135deg, ${LIGHT_GOLD}, ${GOLD}, ${DARK_GOLD}, ${GOLD}, ${LIGHT_GOLD})`,
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: "shimmer 4s linear infinite",
        }}>
          Ananya & Rohan
        </div>

        <div style={{
          fontFamily: "'Playfair Display', serif",
          color: LIGHT_GOLD, fontSize: 16, fontStyle: "italic",
          maxWidth: 500, margin: "20px auto 0",
          lineHeight: 1.8,
        }}>
          "Two Hearts, One Soul, One Beautiful Journey Begins"
        </div>

        <GoldDivider />

        {/* Couple illustration */}
        <div style={{
          width: 180, height: 180, borderRadius: "50%",
          background: `radial-gradient(circle, #1a3a6e, #0A1F44)`,
          border: `3px solid ${GOLD}`,
          boxShadow: `0 0 40px ${GOLD}40, inset 0 0 40px rgba(0,0,0,0.5)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 80, margin: "0 auto 32px",
          animation: "heartbeat 2.5s ease infinite",
        }}>
          💑
        </div>

        {/* Date */}
        <div style={{
          fontFamily: "'Playfair Display', serif",
          color: LIGHT_GOLD, fontSize: 18, letterSpacing: 2,
        }}>
          23 February 2026
        </div>
        <div style={{ color: `${GOLD}80`, fontSize: 12, letterSpacing: 3, marginTop: 6, fontFamily: "Poppins, sans-serif" }}>
          ROYAL BANQUET HALL · NEW DELHI
        </div>
      </section>

      {/* ══ FAMILY ════════════════════════════════════════════════════════════ */}
      <Section id="family">
        <div style={sectionStyle}>
          <div style={headingStyle}>Our Families</div>
          <div style={subHeadingStyle}>With Their Blessings & Love</div>
          <p style={{
            textAlign: "center", color: LIGHT_GOLD, fontFamily: "'Playfair Display', serif",
            fontStyle: "italic", fontSize: 16, maxWidth: 600, margin: "0 auto 48px",
            lineHeight: 2,
          }}>
            "Request the honour of your gracious presence at the wedding ceremony of their beloved children"
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[
              { label: "Bride's Family", names: ["Mr. Rajesh Sharma", "Mrs. Sunita Sharma"], icon: "🌸" },
              { label: "Groom's Family", names: ["Mr. Amit Verma", "Mrs. Kavita Verma"], icon: "🌺" },
            ].map((f, i) => (
              <div key={i} style={{
                background: `linear-gradient(135deg, #0d2659, #091c3d)`,
                border: `1px solid ${GOLD}40`,
                borderRadius: 16, padding: "36px 28px", textAlign: "center",
                boxShadow: `0 4px 30px rgba(0,0,0,0.4)`,
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <div style={{
                  fontFamily: "'Playfair Display', serif", color: GOLD,
                  fontSize: 18, marginBottom: 16, letterSpacing: 1,
                }}>{f.label}</div>
                {f.names.map((n, j) => (
                  <div key={j} style={{
                    color: LIGHT_GOLD, fontFamily: "Poppins, sans-serif",
                    fontSize: 14, marginBottom: 6,
                  }}>{n}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══ COUNTDOWN ═════════════════════════════════════════════════════════ */}
      <Section id="countdown">
        <div style={{
          background: `linear-gradient(135deg, #0d2659, #091c3d)`,
          borderTop: `1px solid ${GOLD}30`, borderBottom: `1px solid ${GOLD}30`,
          padding: "80px 20px", textAlign: "center",
        }}>
          <div style={headingStyle}>The Big Day</div>
          <div style={subHeadingStyle}>Counting Down Every Moment</div>
          <div className="countdown-row" style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
            <Countdown />
          </div>
          <div style={{
            color: `${GOLD}80`, fontFamily: "Poppins, sans-serif",
            fontSize: 12, letterSpacing: 3, marginTop: 32, textTransform: "uppercase",
          }}>
            23 Feb 2026 · 8:30 PM · Royal Banquet Hall
          </div>
        </div>
      </Section>

      {/* ══ EVENTS ════════════════════════════════════════════════════════════ */}
      <Section id="events">
        <div style={sectionStyle}>
          <div style={headingStyle}>Wedding Celebrations</div>
          <div style={subHeadingStyle}>Join Us For Every Beautiful Moment</div>
          <div
            className="events-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}
          >
            {events.map((ev, i) => <EventCard key={i} ev={ev} />)}
          </div>
        </div>
      </Section>

      {/* ══ VENUE ═════════════════════════════════════════════════════════════ */}
      <Section id="venue">
        <div style={{
          background: `linear-gradient(135deg, #0d2659, #091c3d)`,
          borderTop: `1px solid ${GOLD}30`, borderBottom: `1px solid ${GOLD}30`,
          padding: "80px 20px", textAlign: "center",
        }}>
          <div style={headingStyle}>Main Venue</div>
          <div style={subHeadingStyle}>Where The Magic Happens</div>
          <div style={{
            background: "#091c3d", border: `1px solid ${GOLD}40`,
            borderRadius: 20, padding: "40px 40px", maxWidth: 600, margin: "0 auto",
            boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
          }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🏛️</div>
            <div style={{
              fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: 28, marginBottom: 8,
            }}>Royal Banquet Hall</div>
            <div style={{ color: LIGHT_GOLD, fontFamily: "Poppins, sans-serif", fontSize: 14, marginBottom: 8 }}>
              Connaught Place, New Delhi - 110001
            </div>
            <div style={{ color: "#aac4ff", fontFamily: "Poppins, sans-serif", fontSize: 13, marginBottom: 32 }}>
              Wedding Ceremony · 23 February 2026 · 8:30 PM
            </div>
            <a
              href="https://maps.google.com/?q=Royal+Banquet+Hall+Delhi"
              target="_blank" rel="noreferrer"
              style={{
                display: "inline-block",
                background: `linear-gradient(135deg, ${GOLD}, ${DARK_GOLD})`,
                color: ROYAL_BLUE, borderRadius: 50,
                padding: "14px 36px", fontSize: 14, fontWeight: 700,
                fontFamily: "Poppins, sans-serif", textDecoration: "none",
                letterSpacing: 1, boxShadow: `0 4px 20px ${GOLD}50`,
              }}
            >
              📍 Open in Google Maps
            </a>
          </div>
        </div>
      </Section>

      {/* ══ GALLERY ═══════════════════════════════════════════════════════════ */}
      <Section id="gallery">
        <div style={sectionStyle}>
          <div style={headingStyle}>Our Love Story</div>
          <div style={subHeadingStyle}>Pre-Wedding Moments</div>
          <div
            className="gallery-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}
          >
            {galleryItems.map((item, i) => <GalleryCard key={i} item={item} />)}
          </div>
        </div>
      </Section>

      {/* ══ RSVP ══════════════════════════════════════════════════════════════ */}
      <Section id="rsvp">
        <div style={{
          background: `linear-gradient(135deg, #0d2659, #091c3d)`,
          borderTop: `1px solid ${GOLD}30`, padding: "80px 20px",
        }}>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <div style={headingStyle}>RSVP</div>
            <div style={subHeadingStyle}>Will You Join Our Celebration?</div>
            <div style={{
              background: "#091c3d", border: `1px solid ${GOLD}30`,
              borderRadius: 20, padding: "48px 40px",
              boxShadow: `0 20px 60px rgba(0,0,0,0.4)`,
            }}>
              <RSVPForm />
            </div>
          </div>
        </div>
      </Section>

      {/* ══ FOOTER ════════════════════════════════════════════════════════════ */}
      <footer style={{
        background: `linear-gradient(to bottom, ${ROYAL_BLUE}, #040f22)`,
        borderTop: `1px solid ${GOLD}30`,
        padding: "60px 20px", textAlign: "center",
        position: "relative",
      }}>
        <FloralDecor style={{ bottom: 20, left: 40, opacity: 0.1 }} size={100} />
        <FloralDecor style={{ bottom: 20, right: 40, opacity: 0.1 }} size={100} />

        <div style={{
          fontFamily: "'Great Vibes', cursive",
          color: GOLD, fontSize: 48, marginBottom: 16,
          textShadow: `0 0 30px ${GOLD}50`,
        }}>
          Ananya & Rohan
        </div>

        <div style={{
          color: LIGHT_GOLD, fontFamily: "'Playfair Display', serif",
          fontStyle: "italic", fontSize: 16, maxWidth: 500, margin: "0 auto 32px",
          lineHeight: 2,
        }}>
          "Your presence will make our day even more special. We look forward to celebrating with you."
        </div>

        <GoldDivider />

        <div style={{ color: `${GOLD}90`, fontFamily: "Poppins, sans-serif", fontSize: 14, marginBottom: 8 }}>
          📞 +91 9876543210
        </div>
        <div style={{ color: `${GOLD}90`, fontFamily: "Poppins, sans-serif", fontSize: 14, marginBottom: 32 }}>
          ✉️ rohan.ananya.wedding@gmail.com
        </div>

        {/* WhatsApp Share */}
        <a
          href="https://wa.me/?text=You%20are%20cordially%20invited%20to%20the%20wedding%20of%20Ananya%20%26%20Rohan%20on%2023%20February%202026!"
          target="_blank" rel="noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "#25D366", color: "#fff",
            borderRadius: 50, padding: "12px 28px",
            fontFamily: "Poppins, sans-serif", fontSize: 14, fontWeight: 600,
            textDecoration: "none", marginBottom: 40,
            boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          }}
        >
          <span style={{ fontSize: 20 }}>💬</span> Share on WhatsApp
        </a>

        <div style={{
          color: `${GOLD}50`, fontFamily: "Poppins, sans-serif",
          fontSize: 11, letterSpacing: 3, textTransform: "uppercase",
        }}>
          ✦ With Love & Joy ✦
        </div>
      </footer>
    </div>
  );
}
