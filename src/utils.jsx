export const startOf = (d, t) => {
  const m = (t || "").match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!d || !m) return null;
  let h = (+m[1]) % 12; if (/pm/i.test(m[3])) h += 12;
  const x = new Date(`${d}T${String(h).padStart(2, "0")}:${m[2]}:00+05:30`);
  return isNaN(x) ? null : x;
};
export const dayName = d => { const x = new Date(`${d}T00:00:00+05:30`); return isNaN(x) ? null : x.toLocaleDateString("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }); };
export const prettyDate = d => { const x = new Date(`${d}T00:00:00+05:30`); return isNaN(x) ? null : x.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }); };
export const diff = (target, now) => { const s = Math.max(0, Math.floor((target - now) / 1000)); return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60, done: s === 0 }; };
export const Ph = ({ v, label }) => v || <span className="ph">Add {label} in weddingConfig.js</span>;
