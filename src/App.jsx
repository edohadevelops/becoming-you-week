import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { CATEGORIES, DAYS, TABLE, TABLE_COLS } from "./schedule.js";
import { dbEnabled, loadPlan, savePlan } from "./db.js";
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
  const [days, setDays] = useState(DAYS);
  const [table, setTable] = useState(TABLE);
  const [done, setDone] = useState({});
  const [sync, setSync] = useState(dbEnabled ? "Loading from Together…" : "Local only (no database keys set)");
  const ready = useRef(false);

  const pull = useCallback(async () => {
    const r = await loadPlan();
    if (r.status === "ok") {
      if (r.plan.days) setDays(r.plan.days);
      if (r.plan.table) setTable(r.plan.table);
      setDone(r.plan.done || {});
      setSync("Synced with Together");
    } else if (r.status === "empty") setSync("Not saved to Together yet. Tap Save to Together.");
    else if (r.status === "error") setSync("Could not reach Together (" + r.msg + ")");
    ready.current = true;
  }, []);
  useEffect(() => { pull(); const f = () => pull(); window.addEventListener("focus", f); return () => window.removeEventListener("focus", f); }, [pull]);

  const push = async (next) => {
    setSync("Saving…");
    const r = await savePlan(next);
    setSync(r.status === "ok" ? "Synced with Together" : r.status === "off" ? "Local only (no database keys set)" : "Save failed (" + r.msg + ")");
  };
  const toggleDone = (id) => {
    const nd = { ...done, [id]: !done[id] }; setDone(nd);
    if (dbEnabled && ready.current) push({ days, table, done: nd });
  };

  const pick = (v) => { setView(v); try { localStorage.setItem("byw-view", v); } catch {} };
  const toggle = (k) => setHidden((h) => { const n = new Set(h); n.has(k) ? n.delete(k) : n.add(k); return n; });

  const totals = useMemo(() => {
    const t = {};
    days.forEach((d) => d.events.forEach((e) => { t[e.c] = (t[e.c] || 0) + tm(e.e) - tm(e.s); }));
    return t;
  }, [days]);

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
        <button className="chip" disabled={!dbEnabled} onClick={() => push({ days, table, done })}>Save to Together</button>
        <span className="sync" role="status">{sync}</span>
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
          {view === "table" && <SimpleTable hidden={hidden} table={table} cols={TABLE_COLS} done={done} onToggle={toggleDone} />}
          {view === "timetable" && <Timetable days={days} hidden={hidden} onPick={setPicked} />}
          {view === "calendar" && <Calendar days={days} hidden={hidden} onPick={setPicked} />}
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
