import { DAYS } from "../schedule.js";
import { fmt, lanes, nowInfo, tm } from "../util.js";
import EventBlock from "./EventBlock.jsx";
const START = 6, END = 24, HW = 70, ROWH = 92;
export default function Timetable({ hidden, onPick }) {
  const n = nowInfo();
  const hours = Array.from({ length: END - START }, (_, i) => START + i);
  return (
    <div className="tt" style={{ "--hour": HW + "px" }}>
      <div className="head"><div className="corner" />{hours.map((h) => <div className="hr" key={h}>{fmt(h)}</div>)}</div>
      {DAYS.map((d, di) => (
        <div className="row" key={d.key}>
          <div className="label"><b>{d.name} {d.date.replace("Dec ", "")}</b><span>{d.theme}</span></div>
          <div className="track" style={{ width: (END - START) * HW }}>
            {lanes(d.events.filter((e) => !hidden.has(e.c))).map((e, i) => (
              <EventBlock key={i} e={e} d={d} onPick={onPick} style={{
                left: (tm(e.s) - START) * HW, width: Math.max(24, (tm(e.e) - tm(e.s)) * HW),
                top: (e.lane * ROWH) / e.lanes, height: ROWH / e.lanes }} />
            ))}
            {n.inWeek && n.d === 14 + di && n.h >= START && n.h < END && <div className="now" style={{ left: (n.h - START) * HW }} />}
          </div>
        </div>
      ))}
    </div>
  );
}
