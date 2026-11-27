import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig as c } from "../weddingConfig";

const Seal = () => (
  <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-lg" aria-hidden="true">
    <defs>
      <radialGradient id="wax" cx="30%" cy="24%">
        <stop stopColor="#F0DBAA" />
        <stop offset=".58" stopColor="#D6B982" />
        <stop offset="1" stopColor="#A8844D" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="29" fill="url(#wax)" />
    <circle cx="32" cy="32" r="24" fill="none" stroke="#FFF9F2" strokeOpacity=".7" />
    <path d="M36 17a15 15 0 1 0 0 30 11.5 11.5 0 1 1 0-30z" fill="#FFF9F2" />
    <circle cx="43" cy="26" r="2.5" fill="#FFF9F2" />
  </svg>
);

export default function Envelope({ onOpen, onOpenStart }) {
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();
  const motionDuration = reduce ? 0.01 : 1;

  const open = () => {
    if (opening) return;
    onOpenStart?.();
    setOpening(true);
    setTimeout(onOpen, reduce ? 80 : 3000);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 pattern flex flex-col items-center justify-center px-4 overflow-hidden"
      exit={{ opacity: 0, scale: 1.025, filter: "blur(5px)" }}
      transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span className="floral-corner left-[7%] top-[15%]" aria-hidden="true"
        animate={reduce ? {} : { y: [0, -8, 0], rotate: [0, 2, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      <motion.span className="floral-corner right-[7%] bottom-[15%] -scale-x-100" aria-hidden="true"
        animate={reduce ? {} : { y: [0, 7, 0], rotate: [0, -2, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
      <motion.p
        className="font-serif text-3xl sm:text-5xl text-forest text-center mb-8"
        animate={opening ? { opacity: 0, y: -18, letterSpacing: ".12em" } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7 * motionDuration }}
      >
        You're Cordially Invited
      </motion.p>
      <div style={{ perspective: 1400 }} className="relative w-[88vw] max-w-md aspect-[4/3]">
        <motion.div
          className="absolute -inset-2 rounded-xl bg-[#E8D8C8]/60 shadow-2xl"
          animate={opening ? { scale: 1.08, y: 14, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 1.1 * motionDuration, delay: 1.2 * motionDuration }}
        />
        <div className="absolute inset-0 rounded-lg border border-gold/80 bg-[#EED7D4] shadow-[0_35px_80px_-30px_rgba(85,66,71,.55)]" />
        <div className="absolute inset-[7px] rounded-md border border-[#D6B982]/50 bg-gradient-to-br from-[#F8E8E5] via-[#F3D6D8] to-[#D9A7AC]/70" />
        <motion.div
          className="absolute left-4 right-4 bottom-4 top-5 rounded-md bg-ivory border border-gold/80 p-4 text-center flex flex-col items-center justify-center shadow-[0_16px_30px_-20px_rgba(85,66,71,.6)]"
          initial={{ y: "4%", z: 0, rotateX: 0, scale: 0.96 }}
          animate={opening ? { y: ["4%", "-28%", "-54%"], z: [0, 35, 155], rotateX: [0, 4, 0], scale: [0.96, 1, 1.07] } : { y: "4%", z: 0, rotateX: 0, scale: 0.96 }}
          transition={{ duration: 1.85 * motionDuration, delay: 0.65 * motionDuration, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
          style={{ zIndex: opening ? 24 : 5, transformStyle: "preserve-3d" }}
        >
          <motion.span className="gold-line w-20" initial={{ scaleX: 0, opacity: 0 }} animate={opening ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ delay: 1.2 * motionDuration, duration: 0.7 * motionDuration }} />
          <p className="font-arabic text-2xl sm:text-3xl text-[#A8844D]" dir="rtl">بسم الله الرحمن الرحيم</p>
          <p className="font-serif text-xl sm:text-2xl text-forest mt-3">{c.groomName} <span className="text-gold">&amp;</span> {c.brideName}</p>
          <motion.span className="gold-line w-20" initial={{ scaleX: 0, opacity: 0 }} animate={opening ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ delay: 1.5 * motionDuration, duration: 0.7 * motionDuration }} />
        </motion.div>
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            zIndex: 12,
            background: "linear-gradient(135deg,#F3D6D8 49%,transparent 50%) left/51% 100% no-repeat,linear-gradient(225deg,#F3D6D8 49%,transparent 50%) right/51% 100% no-repeat,linear-gradient(0deg,#FFF9F2 60%,transparent 61%)",
            clipPath: "inset(0 round 8px)"
          }}
        />
        <motion.div
          className="absolute top-0 left-0 right-0 h-1/2 origin-top border border-gold/80"
          style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", zIndex: opening ? 18 : 30, transformStyle: "preserve-3d", backfaceVisibility: "hidden", background: "linear-gradient(145deg,#F3D6D8,#E9C4C7 55%,#D9A7AC)" }}
          animate={opening ? { rotateX: -178 } : { rotateX: 0 }}
          transition={{ duration: 1.15 * motionDuration, delay: 0.28 * motionDuration, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 grid place-items-center pointer-events-none" style={{ zIndex: 40 }}>
          <motion.button
            type="button"
            className="cursor-pointer rounded-full border-0 bg-transparent p-0 pointer-events-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest disabled:cursor-default"
            animate={opening ? { opacity: 0, scale: 0.35, rotate: 24, y: 12 } : { opacity: 1, scale: 1, rotate: 0, y: 0 }}
            whileHover={reduce || opening ? {} : { scale: 1.08, rotate: -5 }}
            whileTap={reduce || opening ? {} : { scale: 0.9 }}
            transition={{ duration: 0.45 * motionDuration, ease: [0.22, 1, 0.36, 1] }}
            onClick={open}
            disabled={opening}
            aria-label="Open wedding invitation"
            title="Open wedding invitation"
          >
            <Seal />
          </motion.button>
        </div>
      </div>
      <motion.p
        className="mt-8 text-xs sm:text-sm tracking-[.22em] text-rosewood/80 uppercase"
        initial={{ opacity: 0, y: 8 }}
        animate={opening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Tap the seal to unveil
      </motion.p>
    </motion.div>
  );
}
