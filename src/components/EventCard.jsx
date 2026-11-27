import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MapPin, Clock, Navigation } from "lucide-react";
import Countdown from "./Countdown";
import QR from "./QR";
import { Ph, dayName, prettyDate, startOf } from "../utils";
export default function EventCard({ id, title, ev, groom, bride, doneText, tone }) {
  const reduce = useReducedMotion();
  const reveal = {
    hidden: { opacity: 1, y: reduce ? 0 : 28, rotateX: reduce ? 0 : 4, clipPath: "inset(0 0 5% 0 round 2rem)" },
    visible: { opacity: 1, y: 0, rotateX: 0, clipPath: "inset(0 0 0% 0 round 2rem)" }
  };
  const revealProps = (delay = 0) => ({
    initial: reveal.hidden,
    whileInView: reveal.visible,
    viewport: { once: true, amount: 0.18, margin: "-40px" },
    transition: { duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }
  });
  return (
    <section id={id} className={`event-section relative py-20 px-4 overflow-hidden ${tone === "green" ? "bg-soft" : "bg-ivory"}`}>
      {tone === "green" && <><span className="petal left-[8%] top-12" aria-hidden="true" /><span className="petal right-[10%] bottom-16" aria-hidden="true" /></>}
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2 {...revealProps()} className="font-serif text-4xl sm:text-5xl text-forest">{title}</motion.h2>
        <motion.div {...revealProps(0.08)} className="gold-line" />
        <motion.div {...revealProps(0.16)}>
          <Countdown target={startOf(ev.date, ev.time)} doneText={doneText} />
        </motion.div>
        <motion.div
          {...revealProps(0.22)}
          style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
          className="event-card card rounded-t-[8rem] rounded-b-2xl mt-10 pt-16 pb-8 px-5 sm:px-10 grid sm:grid-cols-2 gap-8 text-left items-center"
        >
          <motion.p {...revealProps(0.08)} className="font-serif text-xl sm:text-2xl text-forest text-center sm:col-span-2">
            {groom} <span className="text-gold">&amp;</span> {bride}
          </motion.p>
          <ul className="event-details space-y-4 text-ink">
            <li className="flex gap-3"><CalendarDays className="event-icon text-gold shrink-0" /><span><Ph v={prettyDate(ev.date)} label="date" /> · <Ph v={dayName(ev.date)} label="day" /></span></li>
            <li className="flex gap-3"><Clock className="event-icon text-gold shrink-0" /><Ph v={ev.time} label="time" /></li>
            <li className="flex gap-3"><MapPin className="event-icon text-gold shrink-0" /><span><b className="font-serif text-lg">{ev.venueName || <Ph label="venue" />}</b><br /><span className="text-mute text-sm"><Ph v={ev.address} label="address" /></span></span></li>
          </ul>
          <motion.div {...revealProps(0.08)} className="flex flex-col items-center gap-4"><QR url={ev.mapsUrl} name={ev.venueName || title} />
            {ev.mapsUrl && <a className="btn" href={ev.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={16} />GET DIRECTIONS</a>}</motion.div>
        </motion.div>
      </div>
    </section>
  );
}
