import { useState, useMemo } from "react";
import { CATEGORIES, DAYS } from "./schedule.js";
import { tm } from "./util.js";
import SimpleTable from "./components/SimpleTable.jsx";
import Timetable from "./components/Timetable.jsx";
import Calendar from "./components/Calendar.jsx";
import Detail from "./components/Detail.jsx";

const VIEWS = [["table", "Simple table"], ["timetable", "Horizontal timetable"], ["calendar", "Calendar view"]];
const load = () => { try { return localStorage.getItem("byw-view") || "table"; } catch { return "table"; } };

export default function App() {
  const [view, setView] = useState(load);
  const [hidden, setHidden] = useState(new Set());
  const [picked, setPicked] = useState(null);

  const pick = (v) => { setView(v); try { localStorage.setItem("byw-view", v); } catch {} };
  const toggle = (k) => setHidden((h) => { const n = new Set(h); n.has(k) ? n.delete(k) : n.add(k); return n; });

  const totals = useMemo(() => {
    const t = {};
    DAYS.forEach((d) => d.events.forEach((e) => { t[e.c] = (t[e.c] || 0) + tm(e.e) - tm(e.s); }));
    return t;
  }, []);

  return (
    <>
      <header>
        <h1>Becoming You Week · Dec 14 to 20, 2026</h1>
        <p>Gloria and Amen. Prayer every morning, planning Mon to Thu, deliveries 5 to 10 PM, bed by 11. The simple table is the at-a-glance view; the other two show exact times.</p>
      </header>
      <div className="bar">
        <div className="tabs">
          {VIEWS.map(([k, l]) => <button key={k} aria-pressed={view === k} onClick={() => pick(k)}>{l}</button>)}
        </div>
        <button className="chip" onClick={() => window.print()}>Print</button>
      </div>
      <div className="bar">
        {Object.entries(CATEGORIES).map(([k, v]) => (
          <button key={k} className={"chip" + (hidden.has(k) ? " off" : "")} onClick={() => toggle(k)}>
            <i style={{ background: v.color }} />{v.label}
          </button>
        ))}
      </div>
      <main>
        <div className="scroll">
          {view === "table" && <SimpleTable hidden={hidden} />}
          {view === "timetable" && <Timetable hidden={hidden} onPick={setPicked} />}
          {view === "calendar" && <Calendar hidden={hidden} onPick={setPicked} />}
        </div>
        {view !== "table" && <Detail picked={picked} />}
        <div className="sum">
          {["prayer", "plan", "work", "outing"].map((k) => (
            <div key={k}><b>{totals[k].toFixed(1)} h</b>{CATEGORIES[k].label} this week</div>
          ))}
          <div><b>$1,100</b>delivery goal ($500 Mon-Thu, $600 Sat-Sun)</div>
        </div>
        <p className="notes">Placeholders to confirm: Highway Patrol time, Sat/Sun delivery hours, Sunday church time, Gloria's work hours, restaurant lunch hours, and the Dec 18 Showboat lunch sailing. Edit <code>src/schedule.js</code> to change anything.</p>
      </main>
    </>
  );
}
