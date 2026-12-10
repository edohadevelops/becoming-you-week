export const tm = (s) => { const [a, b] = s.split(":").map(Number); return a + b / 60; };
export const fmt = (h) => {
  const m = Math.round(h * 60); let H = Math.floor(m / 60) % 24; const M = m % 60;
  const ap = H >= 12 ? "PM" : "AM"; H = H % 12 || 12;
  return H + (M ? ":" + String(M).padStart(2, "0") : "") + " " + ap;
};
// Assign side-by-side lanes only inside clusters of overlapping events.
export function lanes(evs) {
  const sorted = evs.map((e) => ({ ...e })).sort((a, b) => tm(a.s) - tm(b.s));
  let cluster = [], cEnd = -1, ends = [];
  const close = () => { const n = Math.max(1, ends.length); cluster.forEach((e) => (e.lanes = n)); };
  sorted.forEach((e) => {
    if (tm(e.s) >= cEnd - 1e-6) { close(); cluster = []; ends = []; }
    let i = ends.findIndex((x) => x <= tm(e.s) + 1e-6); if (i < 0) i = ends.length;
    ends[i] = tm(e.e); e.lane = i; cluster.push(e); cEnd = Math.max(cEnd, tm(e.e));
  });
  close();
  return sorted;
}
export function nowInfo() {
  const n = new Date();
  return { inWeek: n.getFullYear() === 2026 && n.getMonth() === 11, d: n.getDate(), h: n.getHours() + n.getMinutes() / 60 };
}
