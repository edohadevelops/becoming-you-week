import { DAYS } from "../schedule.js";
import { fmt, lanes, tm } from "../util.js";
import EventBlock from "./EventBlock.jsx";
const START = 6, END = 24, CP = 60, CH = (END - START) * CP;
export default function Calendar({ hidden, onPick }) {
  return (
    <div className="cal" style={{ "--ch": CH, "--cp": CP }}>
      <div className="ch" />
      {DAYS.map((d) => <div className="ch" key={d.key}><b>{d.name} {d.date}</b><span>{d.theme}</span></div>)}
      <div className="gut">
        {Array.from({ length: END - START }, (_, i) => <div key={i} style={{ top: i * CP }}>{fmt(START + i)}</div>)}
      </div>
      {DAYS.map((d) => (
        <div className="col" key={d.key}>
          {lanes(d.events.filter((e) => !hidden.has(e.c))).map((e, i) => (
            <EventBlock key={i} e={e} d={d} onPick={onPick} style={{
              top: (tm(e.s) - START) * CP, height: Math.max(18, (tm(e.e) - tm(e.s)) * CP),
              left: (e.lane * 100) / e.lanes + "%", width: 100 / e.lanes + "%" }} />
          ))}
        </div>
      ))}
    </div>
  );
}
