import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { COUPLE } from "@/config";

export function Cover({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();
  const k = reduce ? 0.3 : 1;

  const tap = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    setTimeout(onDone, 2900 * k);
  };

  const ease = [0.65, 0, 0.35, 1] as const;

  return (
    <motion.div
      className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6"
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.8 } }}
    >
      <motion.p
        className="mb-6 font-display text-2xl italic text-gold-gradient"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
      >
        {COUPLE.groom.split(" ")[0]} &amp; {COUPLE.bride.split(" ")[0]}
      </motion.p>
      <div className="relative w-[82%] max-w-[330px] aspect-[4/3]" style={{ perspective: 1000 }}>
        {/* letter rising */}
        <motion.div
          className="absolute inset-x-[6%] top-[8%] bottom-[8%] rounded-sm bg-ivory/95 shadow-lg"
          initial={{ y: 0 }}
          animate={opening ? { y: "-28%", transition: { delay: 1.7 * k, duration: 0.9 * k, ease } } : {}}
        >
          <div className="flex h-[45%] items-center justify-center font-script text-3xl text-gold-deep">{COUPLE.monogram}</div>
        </motion.div>
        {/* envelope body */}
        <div className="absolute inset-0 overflow-hidden rounded-md border border-ivory/40 bg-ivory/20 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <div className="absolute inset-0 bg-linear-to-b from-ivory/10 to-ivory/30" />
          <div className="absolute inset-x-0 bottom-0 h-[60%] bg-ivory/15" style={{ clipPath: "polygon(0 100%, 50% 15%, 100% 100%)" }} />
        </div>
        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[58%] origin-top"
          style={{ transformStyle: "preserve-3d", zIndex: 5 }}
          animate={opening ? { rotateX: 180, zIndex: 0, transition: { delay: 0.9 * k, duration: 1.1 * k, ease } } : { rotateX: 0 }}
        >
          <div
            className="absolute inset-0 border-t border-ivory/40 bg-ivory/35 backdrop-blur-md"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }}
          />
          <div className="absolute inset-0 bg-ivory/25" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }} />
        </motion.div>
        {/* ribbons */}
        <motion.div
          className="absolute inset-x-0 top-[calc(56%-6px)] z-10 h-3 bg-gold-gradient shadow-md"
          animate={opening ? { scaleX: 0, opacity: 0, transition: { duration: 0.8 * k, ease } } : {}}
        />
        <motion.div
          className="absolute inset-y-0 left-[calc(50%-6px)] z-10 w-3 bg-gold-gradient shadow-md"
          animate={opening ? { scaleY: 0, opacity: 0, transition: { duration: 0.8 * k, ease } } : {}}
        />
        {/* bow */}
        <div className="pointer-events-none absolute left-1/2 top-[56%] z-10 h-0 w-0">
          {[-1, 1].map((s) => (
            <motion.svg
              key={s}
              viewBox="0 0 60 40"
              className="absolute -top-[22px] h-11 w-16"
              style={{ left: s < 0 ? -78 : 14, transformOrigin: s < 0 ? "100% 50%" : "0% 50%" }}
              animate={opening ? { rotate: s * 40, x: s * 30, opacity: 0, transition: { duration: 0.9 * k, ease } } : {}}
            >
              <path
                d={s < 0 ? "M60 20 C 30 -5, 0 0, 4 20 C 0 40, 30 45, 60 20 Z" : "M0 20 C 30 -5, 60 0, 56 20 C 60 40, 30 45, 0 20 Z"}
                fill="url(#gg)"
                stroke="var(--gold-deep)"
              />
              <defs>
                <linearGradient id="gg" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--gold-deep)" />
                  <stop offset="0.5" stopColor="var(--gold-soft)" />
                  <stop offset="1" stopColor="var(--gold)" />
                </linearGradient>
              </defs>
            </motion.svg>
          ))}
        </div>
        {/* seal */}
        <motion.button
          type="button"
          onClick={tap}
          aria-label="Tap the seal to open the invitation"
          className="absolute left-1/2 top-[56%] z-20 flex h-20 w-20 items-center justify-center rounded-full bg-seal shadow-[0_6px_18px_rgba(0,0,0,0.6),inset_0_-4px_8px_rgba(255,255,255,0.08)] ring-2 ring-gold/60 focus-visible:outline-2 focus-visible:outline-gold"
          style={{ x: "-50%", y: "-50%" }}
          animate={opening ? { scale: 1.3, opacity: 0, transition: { delay: 0.5 * k, duration: 0.6 * k } } : reduce ? {} : { scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
          whileTap={{ scale: 0.92 }}
        >
          <span className="absolute inset-1.5 rounded-full border border-gold/40" />
          <span className="font-display text-xl italic text-gold-gradient">{COUPLE.monogram}</span>
        </motion.button>
      </div>
      <motion.p
        className="mt-8 font-serif text-xs tracking-[0.35em] text-gold-soft"
        animate={opening ? { opacity: 0 } : { opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: opening ? 0 : Infinity, duration: 2.4 }}
      >
        TAP THE SEAL
      </motion.p>
    </motion.div>
  );
}
