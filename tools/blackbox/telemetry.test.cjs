"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {initialRegions,permissions,applyRequest,createTelemetry,appendEvent,recordPermission}=require("../../assets/blackbox-memory.js");
for(const region of initialRegions())for(let mask=0;mask<8;mask++)test(region.id+" request "+mask+" telemetry",()=>{
 const regions=initialRegions(),result=applyRequest(regions,region.id,mask),effective=result.regions.find(r=>r.id===region.id),allowed=(mask&3)!==3;
 const base=createTelemetry(),log=recordPermission(base,region.id,permissions(region.mask),permissions(mask),permissions(effective.mask),result.allowed);
 assert.deepEqual(base.events,[]);
 assert.deepEqual(log.events[0],{id:1,severity:"INFO",type:"PERMISSION_REQUEST",region:region.id,before:permissions(region.mask),requested:permissions(mask),effective:permissions(region.mask),decision:"PENDING",requestId:1});
 assert.deepEqual(log.events[1],{id:2,severity:allowed?"INFO":"WARN",type:"POLICY_DECISION",region:region.id,before:permissions(region.mask),requested:permissions(mask),effective:permissions(allowed?mask:region.mask),decision:allowed?"ALLOW":"DENY",requestId:1});
});
test("retention and monotonic IDs",()=>{let log=createTelemetry();for(let i=0;i<205;i++)log=appendEvent(log,{type:"TEST",severity:"INFO"});assert.equal(log.events.length,200);assert.equal(log.events[0].id,6);assert.equal(log.events.at(-1).id,205);assert.equal(log.nextId,206)});
test("reset retains history and sequence",()=>{const log=appendEvent(createTelemetry(),{type:"PROCESS_INITIALIZED",severity:"INFO"}),reset=appendEvent(log,{type:"PROCESS_RESET",severity:"INFO"});assert.deepEqual(reset.events.map(e=>e.id),[1,2]);assert.equal(log.events.length,1)});
test("new session starts empty",()=>assert.deepEqual(createTelemetry(),{nextId:1,events:[]}));
