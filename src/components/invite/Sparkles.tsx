import { motion } from "framer-motion";

const rnd = (i: number, s: number) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Burst of gold sparkles from a point (percent coords inside parent). */
export function Sparkles({ count, x = "50%", y = "50%", spread = 60, rise = 0, delay = 0, duration = 1.1, seed = 1 }: {
  count: number; x?: string; y?: string; spread?: number; rise?: number; delay?: number; duration?: number; seed?: number;
}) {
  return (
    <div className="layer" style={{ zIndex: 60 }} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + rnd(i, seed) * 0.6;
        const d = spread * (0.5 + rnd(i, seed + 2) * 0.6);
        const s = 4 + rnd(i, seed + 4) * 5;
        return (
          <motion.svg key={i} width={s * 2} height={s * 2} viewBox="-10 -10 20 20"
            style={{ position: "absolute", left: x, top: y, marginLeft: -s, marginTop: -s }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d - rise * (0.6 + rnd(i, seed + 6)), scale: [0, 1, 0.6], opacity: [0, 1, 0] }}
            transition={{ duration: duration * (0.8 + rnd(i, seed + 8) * 0.5), delay: delay + rnd(i, seed + 9) * 0.25, ease: [0.22, 1, 0.36, 1] }}>
            <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2Z" fill="var(--gold)" />
          </motion.svg>
        );
      })}
    </div>
  );
}
