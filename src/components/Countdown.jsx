import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { diff } from "../utils";
export default function Countdown({ target, doneText = "The Wedding Day Is Here!" }) {
  const [now, setNow] = useState(Date.now());
  const reduce = useReducedMotion();
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!target) return <p className="ph text-center">Set a valid date and time in weddingConfig.js</p>;
  const v = diff(target, now);
  if (v.done) return <motion.p initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: reduce ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }} className="font-serif text-3xl text-forest text-center">{doneText}</motion.p>;
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto" role="timer" aria-label="Countdown">
      {["days", "hours", "minutes", "seconds"].map(k => (
        <motion.div key={k} className={`count-card card rounded-xl py-3 sm:py-5 text-center overflow-hidden ${k === "seconds" ? "count-card-late" : ""}`}>
          <div className="count-number h-10 sm:h-14 relative" style={{ perspective: 500 }}><AnimatePresence mode="popLayout" initial={false}><motion.span key={v[k]} initial={{ y: reduce ? 0 : -18, rotateX: reduce ? 0 : 28, opacity: 0 }} animate={{ y: 0, rotateX: 0, opacity: 1 }} exit={{ y: reduce ? 0 : 18, rotateX: reduce ? 0 : -22, opacity: 0 }} transition={{ duration: reduce ? 0.01 : .32, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 font-serif text-3xl sm:text-5xl text-forest" style={{ backfaceVisibility: "hidden" }}>{String(v[k]).padStart(2, "0")}</motion.span></AnimatePresence></div>
          <div className="text-[10px] sm:text-xs tracking-widest text-mute mt-1">{k.toUpperCase()}</div>
        </motion.div>
      ))}
    </div>
  );
}
