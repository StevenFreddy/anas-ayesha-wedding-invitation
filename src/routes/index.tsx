import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MUSIC_SRC, SCENE_DURATIONS } from "@/config";
import { Cover } from "@/components/invite/Cover";
import { FairyLights, FlowerCorners, PetalRain } from "@/components/invite/Decor";
import { Scene } from "@/components/invite/Scenes";

const TITLE = "Anas & Ayesha – Nikah & Walima Invitation";
const OG_IMAGE = "https://anas-ayesha-wedding-invitation.vercel.app/og-image.jpg";
const DESC = "With the blessings of Late. Arif Nisar Qureshi — Nikah: Sat 19 Dec 2026 · Walima: Mon 21 Dec 2026, Mumbra";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [stage, setStage] = useState<"cover" | "story">("cover");
  const [scene, setScene] = useState(0);
  const [burst, setBurst] = useState(0);
  const [hasMusic, setHasMusic] = useState(false);
  const [muted, setMuted] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (stage !== "story") return;
    const d = SCENE_DURATIONS[scene];
    if (d == null) return;
    const t = setTimeout(() => setScene((s) => s + 1), d);
    return () => clearTimeout(t);
  }, [stage, scene]);

  const startMusic = useCallback(() => {
    try {
      if (!audio.current) {
        const a = new Audio(MUSIC_SRC);
        a.loop = true;
        a.addEventListener("playing", () => setHasMusic(true));
        a.addEventListener("error", () => setHasMusic(false));
        audio.current = a;
      }
      audio.current.currentTime = 0;
      audio.current.muted = muted;
      void audio.current.play().catch(() => undefined);
    } catch {
      /* no music available */
    }
  }, [muted]);

  const toggleMute = () => {
    const m = !muted;
    setMuted(m);
    if (audio.current) audio.current.muted = m;
  };

  return (
    <main className="flex h-dvh w-full items-center justify-center overflow-hidden bg-navy-deep">
      <div className="relative h-full w-full max-w-[calc(100dvh*9/16)] min-w-0 overflow-hidden bg-night shadow-2xl">
        <FairyLights />
        <FlowerCorners />
        <AnimatePresence mode="wait">
          {stage === "cover" ? (
            <Cover
              key="cover"
              onOpen={() => {
                startMusic();
                setBurst((b) => b + 1);
              }}
              onDone={() => {
                setScene(0);
                setStage("story");
              }}
            />
          ) : (
            <motion.div key="story" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AnimatePresence>
                <Scene
                  key={scene}
                  index={scene}
                  onMonogram={() => setBurst((b) => b + 1)}
                  onReplay={() => {
                    setStage("cover");
                    setScene(0);
                  }}
                />
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
        <PetalRain burst={burst} />
        {stage === "story" && hasMusic && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            className="absolute right-3 top-[max(4.5rem,calc(env(safe-area-inset-top)+4rem))] z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-navy/70 text-gold backdrop-blur-sm"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        )}
      </div>
    </main>
  );
}
