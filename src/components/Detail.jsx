import { CATEGORIES } from "../schedule.js";
import { fmt, tm } from "../util.js";
export default function Detail({ picked }) {
  if (!picked) return <div id="detail">Tap a block to see details.</div>;
  const { e, d } = picked;
  return (
    <div id="detail">
      <h3>{e.t}</h3>
      <div>{d.name} {d.date} · {fmt(tm(e.s))} to {fmt(tm(e.e))} · {CATEGORIES[e.c].label}</div>
      <p>{e.n || "No extra notes."}</p>
    </div>
  );
}
