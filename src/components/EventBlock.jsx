import { CATEGORIES } from "../schedule.js";
import { fmt, tm } from "../util.js";
export default function EventBlock({ e, d, style, onPick }) {
  const label = `${e.t} ${fmt(tm(e.s))}–${fmt(tm(e.e))}`;
  return (
    <button className="ev" title={label} style={{ background: CATEGORIES[e.c].color, ...style }} onClick={() => onPick({ e, d })}>
      <b>{e.t}</b><small>{fmt(tm(e.s))}–{fmt(tm(e.e))}</small>
    </button>
  );
}
