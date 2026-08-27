import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cpu } from "lucide-react";

import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { MeshDriftBackground } from "@/components/ui/mesh-drift-background";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "talentai-gateway-entered";

const BOOT_STAGES = [
  "Establishing secure channel",
  "Calibrating workforce graph",
  "Syncing delivery signals",
  "Verifying access protocols",
  "Systems online",
] as const;

export function wasGatewayEntered() {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markGatewayEntered() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* private mode */
  }
}

type AppPreloaderProps = {
  ready: boolean;
  onComplete: () => void;
};

export function AppPreloader({ ready, onComplete }: AppPreloaderProps) {
  const [progress, setProgress] = useState(6);
  const [exiting, setExiting] = useState(false);
  const [entered, setEntered] = useState(false);

  const stageIndex = useMemo(() => {
    if (progress >= 100) return BOOT_STAGES.length - 1;
    return Math.min(BOOT_STAGES.length - 2, Math.floor((progress / 100) * (BOOT_STAGES.length - 1)));
  }, [progress]);

  const canEnter = ready && progress >= 100;

  const enter = useCallback(() => {
    if (entered || exiting) return;
    if (!ready) return;
    setEntered(true);
    setExiting(true);
    window.setTimeout(onComplete, 720);
  }, [entered, exiting, onComplete, ready]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) return 100;
        const ceiling = ready ? 100 : 92;
        if (current >= ceiling) return current;
        const step = ready ? 4 + Math.random() * 6 : 1.2 + Math.random() * 2.4;
        return Math.min(ceiling, current + step);
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (!canEnter || entered) return;
    const id = window.setTimeout(enter, 1400);
    return () => window.clearTimeout(id);
  }, [canEnter, enter, entered]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" && canEnter) enter();
      if (event.key === "Escape") {
        setProgress(100);
        if (ready) enter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canEnter, enter, ready]);

  return (
    <div
      className={cn(
        "relative isolate min-h-screen overflow-hidden bg-[#101010] text-white",
        exiting && "pointer-events-none",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="TalentAI gateway"
    >
      <MeshDriftBackground />

      <AnimatePresence>
        <motion.div
          className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16"
          initial={{ opacity: 1, scale: 1 }}
          animate={exiting ? { opacity: 0, scale: 1.04, filter: "blur(10px)" } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="mb-8 grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/5 shadow-[0_0_40px_rgba(255,255,255,0.08)] backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Cpu className="h-7 w-7 text-white" strokeWidth={1.4} />
          </motion.div>

          <motion.p
            className="mb-3 text-[11px] font-light uppercase tracking-[0.42em] text-white/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Secure uplink
          </motion.p>

          <h1 className="flex flex-wrap justify-center gap-x-3 text-center text-4xl font-thin uppercase tracking-[0.18em] text-white sm:text-5xl">
            {"TalentAI".split("").map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                className="inline-block"
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ delay: 0.28 + index * 0.045, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-4 max-w-md text-center text-sm font-extralight leading-relaxed text-white/50"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            Workforce intelligence gateway. Verify identity to initialize the primary framework.
          </motion.p>

          <div className="mt-10 w-full max-w-sm">
            <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/40">
              <span>{BOOT_STAGES[stageIndex]}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-[2px] overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full origin-left bg-white shadow-[0_0_12px_rgba(255,255,255,0.65)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.2, ease: "linear" }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          </div>

          <div className="mt-10 flex min-h-16 items-center justify-center">
            <AnimatePresence mode="wait">
              {canEnter ? (
                <motion.div
                  key="enter"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45 }}
                >
                  <LiquidButton
                    type="button"
                    size="xl"
                    className="px-10 text-[11px] font-light uppercase tracking-[0.28em] text-white"
                    onClick={enter}
                  >
                    Initialize Uplink
                  </LiquidButton>
                </motion.div>
              ) : (
                <motion.p
                  key="wait"
                  className="text-[11px] font-extralight uppercase tracking-[0.32em] text-white/35"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.35, 0.7, 0.35] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  Awaiting handshake
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="mt-8 text-[10px] font-extralight uppercase tracking-[0.28em] text-white/25 transition-colors hover:text-white/60"
            onClick={() => {
              setProgress(100);
              if (ready) enter();
            }}
          >
            Skip intro
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
