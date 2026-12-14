"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {initialRegions,permissions,applyRequest,evaluateAccess}=require("../../assets/blackbox-memory.js");
test("initial permissions",()=>assert.deepEqual(initialRegions().map(r=>permissions(r.mask)),["R-X","R--","RW-","RW-","RW-"]));
for(const id of initialRegions().map(r=>r.id))for(let mask=0;mask<8;mask++)test(id+" request "+mask,()=>{
 const original=initialRegions(),snapshot=initialRegions(),result=applyRequest(original,id,mask),allowed=(mask&3)!==3;
 assert.equal(result.allowed,allowed);assert.deepEqual(original,snapshot);
 assert.deepEqual(result.regions,snapshot.map(r=>allowed&&r.id===id?{...r,mask}:r));
});
for(let mask=0;mask<8;mask++)for(const op of [4,2,1])test("access "+mask+"/"+op,()=>assert.equal(evaluateAccess(mask,op),Boolean(mask&op)));
for(const mask of [-1,8,1.5])test("invalid mask "+mask,()=>assert.throws(()=>permissions(mask)));
test("unknown region",()=>assert.throws(()=>applyRequest(initialRegions(),"unknown",4)));
