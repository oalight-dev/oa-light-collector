import test from "node:test";
import assert from "node:assert/strict";
import {planPush} from "./qa-push-plan.mjs";
const verified = {ready:true, run:152};
const changed = [
  {operator:"poe",queue:"3.2",date:"2026-12-23"},
  {operator:"poe",queue:"3.2",date:"2026-12-22"},
  {operator:"poe",queue:"6.2",date:"2026-12-23"},
  {operator:"toe",queue:"6.1#\u041f\u0434",date:"2026-12-22"},
  {operator:"toe",queue:"6.1",date:"2026-12-22"},
  {operator:"coe",queue:"3.2",date:"2026-12-22"},
  {operator:"poe",queue:"6.1",date:"2026-12-22"},
];
test("three exact controls; one per route; prefer today",()=>{
 const p=planPush({run:152,changed},verified);
 assert.deepEqual(p.map(x=>[x.control_route,x.event_date]),[["if-32","2026-12-22"],["if-62","2026-12-23"],["toe-61-south","2026-12-22"]]);
 assert.ok(p.every(x=>x.expected_run==="152"&&x.deliver_to_poco==="true"));
});
test("no changes, no signal",()=>assert.deepEqual(planPush({run:152,changed:[]},verified),[]));
test("wrong readback, no signal",()=>assert.deepEqual(planPush({run:152,changed},{...verified,run:151}),[]));
test("invalid date ignored",()=>assert.deepEqual(planPush({run:152,changed:[{...changed[0],date:"garbage"}]},verified),[]));

test("first official tomorrow publication is a change; unavailable previous read is not",()=>{
 const missing={operator:"poe",queue:"3.2",days:[{date:"2026-12-23",status:"missing"}]};
 const fresh={...missing,days:[{date:"2026-12-23",status:"confirmed",intervals:[]}]};
 assert.equal(planPush({run:152,changed:[]},verified,[missing],[fresh]).length,1);
 assert.equal(planPush({run:152,changed:[]},verified,[null],[fresh]).length,0);
 assert.equal(planPush({run:152,changed:[]},verified,[fresh],[fresh]).length,0);
});
