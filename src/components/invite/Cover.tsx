import { motion, useReducedMotion, type Transition } from "framer-motion";
import { useState } from "react";
import { COUPLE } from "@/config";
import { Sparkles } from "./Sparkles";

const EASE = [0.22, 1, 0.36, 1] as const;
const seg = (a: number, b: number, extra: Partial<Transition> = {}): Transition => ({ delay: a, duration: b - a, ease: EASE, ...extra });
const u = (n: number) => `calc(var(--u) * ${n})`;

function Seal() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%">
          <stop offset="0" stopColor="oklch(0.34 0.01 270)" />
          <stop offset="0.6" stopColor="var(--seal)" />
          <stop offset="1" stopColor="oklch(0.1 0.01 270)" />
        </radialGradient>
      </defs>
      <path d="M32 2c4 0 5 2 8 3s6 0 8 3 1 5 3 8 4 4 4 8-2 5-2 8 2 6 0 9-5 3-7 6-1 6-5 7-6-1-9 0-5 4-8 4-5-3-8-4-6 1-8-2-1-5-3-7-5-3-6-7 2-5 1-8-3-5-1-9 5-3 7-6 1-6 5-8 6 0 9-1 5-3 8-3z" fill="url(#wax)" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="var(--gold)" strokeWidth="1.1" />
      <circle cx="32" cy="32" r="19.5" fill="none" stroke="var(--gold)" strokeOpacity=".4" strokeWidth=".5" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <circle key={i} className="bulb" style={{ animationDelay: `${(i % 6) * 0.4}s` }} cx={(32 + Math.cos(a) * 25).toFixed(2)} cy={(32 + Math.sin(a) * 25).toFixed(2)} r=".7" fill="var(--gold)" />;
      })}
      <text x="32" y="38.5" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontWeight={500} fontSize="16" fill="var(--gold)">{COUPLE.monogram}</text>
    </svg>
  );
}

function Tag() {
  return (
    <svg viewBox="0 0 44 74" width="100%" height="100%" aria-hidden="true">
      <path d="M22 0 V14" stroke="oklch(0.92 0.02 85)" strokeWidth=".8" />
      <g transform="translate(0 14)">
        <rect x="1" y="1" width="42" height="58" rx="3" fill="oklch(0.99 0.005 85)" />
        <rect x="3.5" y="3.5" width="37" height="53" rx="2" fill="none" stroke="var(--gold-deep)" strokeWidth=".6" />
        <path d="M30 59 C34 50 40 48 43 44 V56 a3 3 0 0 1-3 3z" fill="oklch(0.72 0.1 255 / .55)" />
        <circle cx="22" cy="6" r="1.6" fill="none" stroke="oklch(0.7 0.02 85)" strokeWidth=".6" />
        {[[9, 50], [13, 53], [7, 54]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="2.4" fill="oklch(0.97 0.01 85)" stroke="oklch(0.8 0.02 85)" strokeWidth=".4" />
            <circle r="1" fill="none" stroke="oklch(0.82 0.03 85)" strokeWidth=".35" />
          </g>
        ))}
        <path d="M5 52 q3-4 6-3 M15 51 q3-1 4 2" stroke="oklch(0.6 0.05 150)" strokeWidth=".6" fill="none" />
        <text x="22" y="27" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontWeight={500} fontSize="9" fill="var(--navy)">Anas</text>
        <text x="22" y="34" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontSize="6" fill="var(--gold-deep)">&amp;</text>
        <text x="22" y="42" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontStyle="italic" fontWeight={500} fontSize="9" fill="var(--navy)">Ayesha</text>
      </g>
    </svg>
  );
}

export function Cover({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const reduced = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const [bursts, setBursts] = useState(0);
  const go = opening && !reduced;

  const handle = () => {
    if (opening) return;
    setBursts((b) => b + 1);
    navigator.vibrate?.(12);
    setOpening(true);
    onOpen();
    window.setTimeout(onDone, reduced ? 600 : 3000);
  };

  return (
    <motion.div className="absolute inset-0 z-30" style={{ containerType: "size" }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}>
      <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ ["--u" as string]: "calc(100cqw / 390)", paddingTop: u(80) }}>
        <div style={{ height: u(24) }} />
        <div className="float"><motion.div className="envelope" animate={go ? { scale: [1, 1.04, 1] } : {}} transition={seg(0, 0.55)}>
          <div className="env-shadow" />
          <motion.div aria-hidden="true" style={{ position: "absolute", inset: "-20%", borderRadius: "50%", background: "radial-gradient(circle, oklch(0.88 0.1 82 / .55), transparent 65%)" }}
            initial={{ opacity: 0, scale: 0.6 }} animate={go ? { opacity: [0, 1, 0.8], scale: [0.6, 1.2, 1.4] } : {}} transition={seg(1.3, 2.7)} />
          <motion.div aria-hidden="true" style={{ position: "absolute", inset: "6% 8%", borderRadius: 8, display: "grid", placeItems: "center",
            background: "linear-gradient(180deg, var(--navy), var(--navy-deep))", border: "1px solid color-mix(in oklab, var(--gold) 60%, transparent)", boxShadow: "var(--shadow-soft)" }}
            initial={{ opacity: 0, y: "12%", scale: 0.92 }}
            animate={go ? { opacity: [0, 1, 1], y: ["12%", "-2%", "-2%"], scale: [0.92, 1, 3.2] } : {}}
            transition={{ delay: 1.7, duration: 1.7, ease: EASE, times: [0, 0.47, 1] }}>
            <span className="font-display italic text-gold-gradient" style={{ fontSize: u(54), fontWeight: 500 }}>{COUPLE.monogram}</span>
          </motion.div>
          {(["l", "r"] as const).map((s) => (
            <motion.div key={s} className={`vellum vellum-${s}`}
              animate={go ? { rotateY: s === "l" ? -105 : 105 } : {}} transition={seg(1.3, 2.3)}>
              <motion.div className="vellum-sheen" animate={go ? { opacity: [0, 1, 0], x: ["-40%", "40%"] } : {}} transition={seg(1.3, 2.3)} />
            </motion.div>
          ))}
          {(["l", "r"] as const).map((s) => (
            <motion.div key={s} className={`ribbon ribbon-${s}`}
              animate={go ? { x: s === "l" ? ["0%", "-30%", "-90%"] : ["0%", "30%", "90%"], y: [0, -3, 2], opacity: [1, 1, 0] } : {}}
              transition={seg(0.8, 1.55)}>
              <span className="rb-shimmer" />
            </motion.div>
          ))}
          <div style={{ position: "absolute", left: "30%", top: "60%", width: u(58), height: u(44), marginLeft: u(-29), marginTop: u(-20) }} aria-hidden="true">
            <motion.svg viewBox="0 0 58 44" style={{ position: "absolute", inset: 0, overflow: "visible" }}
              animate={go ? { scaleX: [1, 1.25, 1.4], x: [0, 0, -30], opacity: [1, 1, 0] } : {}} transition={seg(0, 1.05, { times: [0, 0.5, 1] })}>
              <path d="M27 22 L16 42 L21 40 L23 44 L29 24Z" fill="oklch(0.6 0.15 265)" stroke="oklch(0.85 0.06 260)" strokeWidth=".6" />
              <path d="M31 22 L42 42 L37 40 L35 44 L29 24Z" fill="oklch(0.55 0.16 265)" stroke="oklch(0.85 0.06 260)" strokeWidth=".6" />
            </motion.svg>
            <motion.svg viewBox="0 0 58 44" style={{ position: "absolute", inset: 0, overflow: "visible" }}
              animate={go ? { scale: [1, 0.7, 0.3], y: [0, -6, -12], opacity: [1, 1, 0] } : {}} transition={seg(0, 1.0, { times: [0, 0.55, 1] })}>
              <path d="M29 20 C20 6 4 4 3 14 C2 24 18 26 29 21Z" fill="oklch(0.66 0.14 265)" stroke="oklch(0.88 0.05 260)" strokeWidth=".7" />
              <path d="M29 20 C38 6 54 4 55 14 C56 24 40 26 29 21Z" fill="oklch(0.62 0.15 265)" stroke="oklch(0.88 0.05 260)" strokeWidth=".7" />
              <path d="M8 13 C12 9 20 11 26 18 M50 13 C46 9 38 11 32 18" stroke="oklch(0.9 0.05 260 / .7)" strokeWidth=".8" fill="none" />
            </motion.svg>
            <motion.svg viewBox="0 0 58 44" style={{ position: "absolute", inset: 0, overflow: "visible" }}
              animate={go ? { scale: [1, 0.55, 0.4], rotate: [0, -8, -8], opacity: [1, 1, 0] } : {}} transition={seg(0, 1.05, { times: [0, 0.52, 1] })}>
              <ellipse cx="29" cy="20.5" rx="6" ry="5.5" fill="oklch(0.58 0.15 265)" stroke="oklch(0.88 0.05 260)" strokeWidth=".7" />
              <circle cx="29" cy="20.5" r="2.4" fill="oklch(0.97 0.01 85)" />
              <circle cx="28.3" cy="19.8" r=".8" fill="oklch(1 0 0)" />
            </motion.svg>
          </div>
          <motion.div aria-hidden="true" style={{ position: "absolute", left: "30%", top: `calc(60% + ${u(6)})`, width: u(44), height: u(74), marginLeft: u(-22) }}
            animate={go ? { opacity: 0, y: 10 } : {}} transition={seg(0.45, 1.05)}>
            <div className="tag-sway" style={{ width: "100%", height: "100%" }}><Tag /></div>
          </motion.div>
          <motion.div style={{ position: "absolute", left: "72%", top: "60%", width: 0, height: 0 }}
            animate={go ? { scale: [1, 1.08, 1.08], y: [0, 0, 12], opacity: [1, 1, 0] } : {}} transition={seg(0.8, 1.55)}>
            <motion.button type="button" className="seal-btn" aria-label="Tap the seal to open the invitation" disabled={opening}
              style={{ left: u(-38), top: u(-38) }} onClick={handle}
              whileTap={{ scale: 0.92 }} animate={bursts ? { scale: [0.92, 1.05, 1] } : {}} transition={{ duration: 0.45, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}>
              {!opening && <span className="seal-ring" />}
              <span style={{ width: u(58), height: u(58), display: "block", filter: "drop-shadow(0 4px 6px oklch(0 0 0 / .5))" }}><Seal /></span>
            </motion.button>
            {bursts > 0 && (
              <div key={bursts} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
                <motion.span style={{ position: "absolute", width: u(60), height: u(60), left: u(-30), top: u(-30), borderRadius: "50%", border: "2px solid var(--gold)" }}
                  initial={{ scale: 0.6, opacity: 0.9 }} animate={{ scale: 2.4, opacity: 0 }} transition={{ duration: 0.9, ease: EASE }} />
                <div style={{ position: "absolute", left: -1, top: -1, width: 2, height: 2 }}><Sparkles count={12} spread={70} seed={bursts} /></div>
              </div>
            )}
          </motion.div>
          {go && <div style={{ position: "absolute", left: "30%", top: "60%", width: 2, height: 2 }}><Sparkles count={14} spread={60} delay={0.45} seed={5} /></div>}
          {go && <Sparkles count={20} spread={50} rise={110} delay={1.8} duration={1.6} seed={9} />}
        </motion.div></div>
        <div style={{ height: u(32) }} />
        <h1 className="font-display italic text-gold-gradient gold-glow" style={{ whiteSpace: "nowrap", margin: 0, fontWeight: 500, lineHeight: 1.15, fontSize: "clamp(34px, calc(var(--u) * 46), 50px)" }}>
          {COUPLE.groom.split(" ")[0]} &amp; {COUPLE.bride.split(" ")[0]}
        </h1>
        <div style={{ height: u(12) }} />
        <p className="font-serif text-gold" style={{ margin: 0, fontSize: 12, letterSpacing: "0.3em" }}>NIKAH &amp; WALIMA INVITATION</p>
        <div style={{ height: u(20) }} />
        <motion.p className={opening ? "font-serif text-gold" : "font-serif text-gold hint"} style={{ margin: 0, fontSize: 11, letterSpacing: "0.3em" }}
          animate={opening ? { opacity: 0 } : {}} transition={{ duration: 0.4 }}>TAP THE SEAL</motion.p>
      </div>
    </motion.div>
  );
}
