// Connects to the same Supabase table Together uses (`together_data`, columns key/value/updated_at).
// This app only reads and writes ONE row: PLAN_KEY. It never touches Together's other keys.
const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_KEY;
export const PLAN_KEY = "week_plan_2026_12_14";
export const dbEnabled = Boolean(URL && KEY);

const H = () => ({ "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}`, Prefer: "resolution=merge-duplicates" });

// Same convention as Together: value is stored as a JSON string.
export async function loadPlan() {
  if (!dbEnabled) return { status: "off" };
  try {
    const r = await fetch(`${URL}/rest/v1/together_data?key=eq.${PLAN_KEY}&select=value,updated_at`, { headers: H() });
    if (!r.ok) return { status: "error", msg: "HTTP " + r.status };
    const d = await r.json();
    return d.length ? { status: "ok", plan: JSON.parse(d[0].value), updatedAt: d[0].updated_at } : { status: "empty" };
  } catch (e) { return { status: "error", msg: String(e.message || e) }; }
}
export async function savePlan(plan) {
  if (!dbEnabled) return { status: "off" };
  try {
    const r = await fetch(`${URL}/rest/v1/together_data`, {
      method: "POST", headers: H(),
      body: JSON.stringify({ key: PLAN_KEY, value: JSON.stringify(plan), updated_at: new Date().toISOString() }),
    });
    return r.ok ? { status: "ok" } : { status: "error", msg: "HTTP " + r.status };
  } catch (e) { return { status: "error", msg: String(e.message || e) }; }
}
