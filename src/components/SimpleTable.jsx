import { CATEGORIES, TABLE, TABLE_COLS } from "../schedule.js";
import { nowInfo } from "../util.js";
export default function SimpleTable({ hidden }) {
  const n = nowInfo(), today = n.inWeek ? String(n.d) : "";
  return (
    <div className="st-wrap">
      <table className="st">
        <thead><tr><th className="corner">Day</th>{TABLE_COLS.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>
          {TABLE.map((r) => (
            <tr key={r.day} className={r.date === today ? "today" : ""}>
              <th scope="row"><b>{r.day}</b><span>Dec {r.date}</span></th>
              {r.cells.map((c, i) => (
                <td key={i} colSpan={c.span || 1} style={{ background: CATEGORIES[c.c].color, opacity: hidden.has(c.c) ? 0.18 : 1 }}>
                  <span className="ic">{c.i}</span><b>{c.t}</b>{c.s && <small>{c.s}</small>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
