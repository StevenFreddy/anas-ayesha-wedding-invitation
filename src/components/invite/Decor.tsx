import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { USE_FLOWER_IMAGES } from "@/config";

export function FairyLights() {
  const bulbs = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    const x = t * 400;
    const y = 10 + Math.sin(t * Math.PI * 3) * 8 + Math.sin(t * Math.PI) * 18;
    return { x, y, d: (i % 5) * 0.4 };
  });
  return (
    <svg className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 w-full" viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden>
      <path
        d={`M0 10 ${bulbs.map((b) => `L${b.x.toFixed(1)} ${b.y.toFixed(1)}`).join(" ")}`}
        fill="none"
        stroke="var(--gold-deep)"
        strokeOpacity="0.5"
        strokeWidth="0.6"
      />
      {bulbs.map((b, i) => (
        <g key={i} className="twinkle" style={{ animation: `twinkle 2.4s ease-in-out ${b.d}s infinite` }}>
          <circle cx={b.x} cy={b.y + 3} r="4" fill="var(--gold-soft)" opacity="0.22" />
          <circle cx={b.x} cy={b.y + 3} r="1.5" fill="var(--ivory)" />
        </g>
      ))}
    </svg>
  );
}

function Peony({ x, y, r, rot = 0 }: { x: number; y: number; r: number; rot?: number }) {
  const layers = [1, 0.78, 0.56, 0.36];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {layers.map((s, li) =>
        Array.from({ length: 9 - li }, (_, k) => (
          <ellipse
            key={`${li}-${k}`}
            cx="0"
            cy={-r * s * 0.5}
            rx={r * s * 0.42}
            ry={r * s * 0.55}
            transform={`rotate(${(360 / (9 - li)) * k + li * 17})`}
            fill={li % 2 ? "url(#petalB)" : "url(#petalA)"}
            stroke="oklch(0.85 0.02 260)"
            strokeWidth="0.3"
          />
        )),
      )}
      <circle r={r * 0.12} fill="oklch(0.9 0.06 90)" />
    </g>
  );
}

function Rose({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="url(#petalA)" stroke="oklch(0.85 0.02 260)" strokeWidth="0.4" />
      {[0.8, 0.6, 0.42, 0.25].map((s, i) => (
        <path
          key={i}
          d={`M${-r * s} 0 A ${r * s} ${r * s} 0 1 1 ${r * s * 0.7} ${r * s * 0.6}`}
          fill="none"
          stroke="oklch(0.8 0.02 260)"
          strokeWidth="0.7"
          transform={`rotate(${i * 70})`}
        />
      ))}
    </g>
  );
}

function Leaf({ x, y, rot, s = 1 }: { x: number; y: number; rot: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 10 -8, 30 -8, 42 0 C 30 8, 10 8, 0 0 Z" fill="oklch(0.42 0.06 160)" opacity="0.9" />
      <path d="M0 0 L40 0" stroke="oklch(0.6 0.06 150)" strokeWidth="0.6" />
    </g>
  );
}

function FlowerSvg({ flip }: { flip?: boolean }) {
  const dots = Array.from({ length: 26 }, (_, i) => ({ x: 20 + ((i * 37) % 150), y: 15 + ((i * 53) % 120) }));
  return (
    <svg viewBox="0 0 200 170" className="h-full w-full" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <defs>
        <radialGradient id="petalA" cx="40%" cy="35%">
          <stop offset="0%" stopColor="oklch(1 0 0)" />
          <stop offset="70%" stopColor="oklch(0.95 0.01 260)" />
          <stop offset="100%" stopColor="oklch(0.82 0.02 260)" />
        </radialGradient>
        <radialGradient id="petalB" cx="50%" cy="30%">
          <stop offset="0%" stopColor="oklch(0.99 0.01 80)" />
          <stop offset="100%" stopColor="oklch(0.86 0.02 260)" />
        </radialGradient>
      </defs>
      <Leaf x={20} y={95} rot={60} s={1.2} />
      <Leaf x={90} y={20} rot={-10} s={1.3} />
      <Leaf x={120} y={60} rot={20} s={1.1} />
      <Leaf x={40} y={40} rot={110} s={1} />
      <Leaf x={70} y={110} rot={50} s={0.9} />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={i % 3 ? 1.6 : 2.4} fill="oklch(0.98 0 0)" opacity="0.9" />
      ))}
      <Peony x={45} y={45} r={34} rot={10} />
      <Rose x={105} y={35} r={20} />
      <Peony x={28} y={110} r={22} rot={40} />
      <Rose x={80} y={85} r={16} />
      <Peony x={140} y={18} r={16} rot={-20} />
    </svg>
  );
}

function useImage(src: string) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!USE_FLOWER_IMAGES) return;
    const img = new Image();
    img.onload = () => setOk(true);
    img.onerror = () => setOk(false);
    img.src = src;
  }, [src]);
  return ok;
}

export function FlowerCorners() {
  const tl = useImage("/flowers-tl.png");
  const tr = useImage("/flowers-tr.png");
  const cls = "pointer-events-none absolute top-0 z-20 w-[42%] max-w-[220px] aspect-[200/170]";
  return (
    <>
      <div className={`${cls} -left-3 -top-2`}>{tl ? <img src="/flowers-tl.png" alt="" className="h-full w-full object-contain" /> : <FlowerSvg />}</div>
      <div className={`${cls} -right-3 -top-2`}>{tr ? <img src="/flowers-tr.png" alt="" className="h-full w-full object-contain" /> : <FlowerSvg flip />}</div>
    </>
  );
}

type Piece = { id: number; x: number; size: number; delay: number; dur: number; rot: number; sway: number; kind: number };

export function PetalRain({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  const [pieces, setPieces] = useState<Piece[]>([]);
  useEffect(() => {
    if (!burst) return;
    const n = reduce ? 12 : 46;
    setPieces(
      Array.from({ length: n }, (_, i) => ({
        id: burst * 1000 + i,
        x: Math.random() * 100,
        size: 8 + Math.random() * 12,
        delay: Math.random() * 1.6,
        dur: 2.6 + Math.random() * 1.6,
        rot: Math.random() * 360,
        sway: (Math.random() - 0.5) * 60,
        kind: i % 3,
      })),
    );
    const t = setTimeout(() => setPieces([]), 5000);
    return () => clearTimeout(t);
  }, [burst, reduce]);
  return (
    <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.x}%`, width: p.size, height: p.size }}
          initial={{ y: "-10vh", x: 0, rotate: p.rot, opacity: 0 }}
          animate={{ y: "110vh", x: [0, p.sway, -p.sway / 2, p.sway / 3], rotate: p.rot + 360, opacity: [0, 1, 1, 0.8] }}
          transition={{ duration: p.dur, delay: p.delay, ease: "linear" }}
        >
          <svg viewBox="0 0 20 20" className="h-full w-full">
            {p.kind === 0 && <path d="M10 1 C 17 5, 17 15, 10 19 C 3 15, 3 5, 10 1 Z" fill="oklch(0.98 0.01 80)" opacity="0.92" />}
            {p.kind === 1 && <ellipse cx="10" cy="10" rx="6" ry="9" fill="oklch(0.96 0.01 260)" opacity="0.85" />}
            {p.kind === 2 && (
              <g fill="oklch(1 0 0)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse key={a} cx="10" cy="5" rx="3" ry="4.5" transform={`rotate(${a} 10 10)`} />
                ))}
                <circle cx="10" cy="10" r="2" fill="var(--gold)" />
              </g>
            )}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
