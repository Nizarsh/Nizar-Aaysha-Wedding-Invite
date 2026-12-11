import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Pause, Play, RotateCcw } from "lucide-react";
import { weddingConfig as c } from "./weddingConfig";
import Envelope from "./components/Envelope";
import EventCard from "./components/EventCard";
import Music from "./components/Music";
import { dayName, prettyDate } from "./utils";
const Particles = lazy(() => import("./components/Particles"));
export default function App() {
  const [opened, setOpened] = useState(false);
  const reduce = useReducedMotion();
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollComplete, setScrollComplete] = useState(false);
  const music = useRef(null);
  const reveal = {
    hidden: { opacity: 1, y: reduce ? 0 : 24, clipPath: reduce ? "none" : "inset(0 0 12% 0)" },
    visible: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
  };
  const events = [["Nikah Ceremony", c.wedding], ["Valima Reception", c.reception]];

  useEffect(() => {
    if (opened) setAutoScroll(!reduce);
  }, [opened, reduce]);

  useEffect(() => {
    if (!opened || !autoScroll) return undefined;

    document.documentElement.classList.add("auto-scrolling");
    let frame;
    let previousTime;
    const scroll = (time) => {
      if (previousTime !== undefined) {
        const elapsed = Math.min(time - previousTime, 100);
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const nextPosition = Math.min(window.scrollY + elapsed * 0.036, maxScroll);
        window.scrollTo(0, nextPosition);
        if (nextPosition >= maxScroll) {
          setAutoScroll(false);
          setScrollComplete(true);
          return;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(scroll);
    };
    const pauseOnInput = (event) => {
      if (event.target instanceof Element && event.target.closest("[data-auto-scroll-control]")) return;
      setAutoScroll(false);
    };
    const pauseOnKey = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) pauseOnInput(event);
    };

    frame = window.requestAnimationFrame(scroll);
    window.addEventListener("wheel", pauseOnInput, { passive: true });
    window.addEventListener("touchstart", pauseOnInput, { passive: true });
    window.addEventListener("pointerdown", pauseOnInput);
    window.addEventListener("keydown", pauseOnKey);

    return () => {
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("auto-scrolling");
      window.removeEventListener("wheel", pauseOnInput);
      window.removeEventListener("touchstart", pauseOnInput);
      window.removeEventListener("pointerdown", pauseOnInput);
      window.removeEventListener("keydown", pauseOnKey);
    };
  }, [opened, autoScroll]);

  return (<>
    <AnimatePresence>{!opened && <Envelope key="env" onOpenStart={() => music.current?.play()} onOpen={() => setOpened(true)} />}</AnimatePresence>
    {opened && <motion.main initial={{ opacity: 0, scale: reduce ? 1 : 0.99 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0.01 : 1.1, ease: [0.22, 1, 0.36, 1] }}>
      <header className="relative min-h-screen pattern grid place-items-center text-center px-4 py-16 overflow-hidden">
        <Suspense fallback={null}><Particles /></Suspense>
        <span className="petal left-[12%] top-[24%]" aria-hidden="true" />
        <span className="petal right-[16%] top-[32%]" aria-hidden="true" />
        <span className="petal left-[22%] bottom-[18%]" aria-hidden="true" />
        <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduce ? 0 : 0.16, delayChildren: reduce ? 0 : 0.12 } } }} className="relative max-w-2xl">
          <motion.div variants={reveal} transition={{ duration: reduce ? 0.01 : 0.8 }}><Moon className="mx-auto text-gold" strokeWidth={1.4} /></motion.div>
          <motion.p variants={reveal} transition={{ duration: reduce ? 0.01 : 1 }} className="font-arabic text-5xl sm:text-7xl text-[#A8844D] my-6" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</motion.p>
          <motion.p variants={reveal} transition={{ duration: reduce ? 0.01 : 0.8 }} className="font-serif italic text-xl text-ink">In the Name of Allah, the Most Merciful, the Most Compassionate</motion.p>
          <motion.div variants={reveal} transition={{ duration: reduce ? 0.01 : 0.7 }} className="gold-line" />
          <motion.p variants={reveal} transition={{ duration: reduce ? 0.01 : 0.8 }} className="text-mute">With the blessings of Allah and our beloved families, we joyfully invite you to celebrate our wedding.</motion.p>
          <div className="mt-12 mx-auto max-w-xl relative arch-frame card rounded-t-[10rem] rounded-b-2xl px-6 pt-20 pb-10">
            <motion.span className="floral-corner -left-7 top-4" aria-hidden="true" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 0.72, x: 0 }} transition={{ delay: reduce ? 0 : 0.8, duration: reduce ? 0.01 : 1 }} />
            <motion.span className="floral-corner -right-7 top-4 -scale-x-100" aria-hidden="true" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 0.72, x: 0 }} transition={{ delay: reduce ? 0 : 0.95, duration: reduce ? 0.01 : 1 }} />
            <motion.h1 variants={reveal} transition={{ duration: reduce ? 0.01 : 1, ease: [0.22, 1, 0.36, 1] }} className="couple-name font-serif text-forest leading-tight whitespace-nowrap">{c.groomName || "Groom name"}</motion.h1>
            <motion.div initial={{ opacity: 0, rotateY: reduce ? 0 : -90, scale: 0.8 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} transition={{ delay: reduce ? 0 : 0.8, duration: reduce ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }} className="my-2 flex items-center justify-center gap-3 text-gold"><span className="h-px w-8 bg-gold/60" /><span className="font-serif text-3xl italic">&amp;</span><span className="h-px w-8 bg-gold/60" /></motion.div>
            <motion.h1 variants={reveal} transition={{ duration: reduce ? 0.01 : 1, ease: [0.22, 1, 0.36, 1] }} className="couple-name font-serif text-forest leading-tight whitespace-nowrap">{c.brideName || "Bride name"}</motion.h1>
            <motion.p variants={reveal} transition={{ duration: reduce ? 0.01 : 0.8 }} className="mt-6 text-mute">Together with their families, invite you to share in the joy of their wedding celebration.</motion.p>
          </div>
        </motion.div>
      </header>
      <EventCard id="nikah" title="The Nikah Ceremony" ev={c.wedding} groom={c.groomName} bride={c.brideName} tone="ivory" doneText="The Wedding Day Is Here!" />
      <EventCard id="reception" title="The Valima Reception" ev={c.reception} groom={c.groomName} bride={c.brideName} tone="green" doneText="The Reception Is Here!" />
      <section className="timeline-section relative py-24 px-4 overflow-hidden">
        <span className="petal right-[12%] top-[18%]" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto">
          <motion.h2 initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.35 }} transition={{ duration: reduce ? 0.01 : 0.8 }} className="font-serif text-4xl text-forest text-center">A Celebration in Two Chapters</motion.h2>
          <motion.div initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.35 }} transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.1 }} className="gold-line" />
          <ol className="relative max-w-md mx-auto border-l border-gold/70 ml-6 sm:mx-auto pl-8 space-y-10">
            {events.map(([t, e], index) => (<motion.li key={t} initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : index * 0.14, ease: [0.22, 1, 0.36, 1] }} className="relative"><motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, damping: 16, delay: reduce ? 0 : 0.18 }} className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-gold border-4 border-ivory shadow-[0_0_0_5px_rgba(214,185,130,.14)]" />
              <h3 className="font-serif text-2xl text-forest">{t}</h3><p className="text-mute">{prettyDate(e.date) || "Date to be added"} · {dayName(e.date)}<br />{e.time} · {e.venueName}</p></motion.li>))}
          </ol>
        </div>
      </section>
      <footer className="py-24 px-4 text-center pattern">
        <div className="relative max-w-xl mx-auto">
          <span className="petal left-[12%] top-12" aria-hidden="true" />
          <span className="petal right-[14%] bottom-16" aria-hidden="true" />
          <motion.div initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.8 }}><Moon className="mx-auto text-gold mb-5" strokeWidth={1.4} /></motion.div>
          <motion.p initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : 0.08 }} className="font-serif text-2xl italic">May Allah bless this beautiful union with endless love, happiness, peace, and barakah.</motion.p>
          <motion.div initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.7, delay: reduce ? 0 : 0.14 }} className="gold-line" />
          <motion.p initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.2 }} className="text-mute">We look forward to celebrating this special occasion with you.</motion.p>
          <motion.p initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.26 }} className="font-serif text-3xl text-forest mt-10">With Love &amp; Duas</motion.p>
          <motion.p initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 0.32 }} className="font-serif text-xl mt-2">{c.brideName} &amp; {c.groomName}</motion.p>
        </div></footer>
    </motion.main>}
    {opened && <button
      type="button"
      className="btn fixed bottom-4 right-4 z-40 shadow-lg"
      data-auto-scroll-control
      onClick={() => {
        if (scrollComplete) {
          document.documentElement.classList.add("auto-scrolling");
          window.scrollTo(0, 0);
          setScrollComplete(false);
          setAutoScroll(true);
        } else {
          setAutoScroll((running) => !running);
        }
      }}
      aria-label={scrollComplete ? "Restart automatic scrolling" : autoScroll ? "Pause automatic scrolling" : "Resume automatic scrolling"}
    >
      {scrollComplete ? <RotateCcw size={16} aria-hidden="true" /> : autoScroll ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      <span>{scrollComplete ? "Replay" : autoScroll ? "Pause scroll" : "Resume scroll"}</span>
    </button>}
    {c.music?.enabled && <Music ref={music} url={c.music.audioUrl} />}
  </>);
}
