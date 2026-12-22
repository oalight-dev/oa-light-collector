const controls = new Map([
  ["poe/3.2", "if-32"],
  ["poe/6.2", "if-62"],
  ["toe/6.1#\u041f\u0434", "toe-61-south"],
]);
export const controlKeys = [...controls.keys()];
export function firstPublications(before, after) {
  return after.flatMap(row => {
    if (!row || !controls.has(row.operator + "/" + row.queue)) return [];
    const old=before.find(v=>v?.operator===row.operator&&v?.queue===row.queue);
    if (!old) return [];
    return (row.days||[]).filter(d=>d.status==="confirmed"&&old.days?.some(x=>x.date===d.date&&x.status==="missing")).map(d=>({operator:row.operator,queue:row.queue,date:d.date}));
  });
}
export function planPush(receipt, verified, before=[], after=[]) {
  if (!verified?.ready || verified.run !== receipt.run || !Array.isArray(receipt.changed)) return [];
  const routes = new Map();
  for (const row of [...receipt.changed, ...firstPublications(before,after)]) {
    const control = controls.get(row.operator + "/" + row.queue);
    if (!control || !/^2026-12-(22|23|24|25)$/.test(row.date)) continue;
    if (!routes.has(control) || row.date < routes.get(control).event_date)
      routes.set(control, {control_route: control, event_date: row.date, expected_run: String(receipt.run), deliver_to_poco: "true"});
  }
  return [...routes.values()];
}
