const {test}=require("node:test");
const assert=require("node:assert/strict");
const {parse,sample}=require("../../assets/binary-explorer-model.js");
const change=(offset,value,size=4)=>{
  const b=sample(),v=new DataView(b.buffer);
  if(size===2)v.setUint16(offset,value,true);else v.setUint32(offset,value,true);
  return b;
};
test("decodes selected fields and the exact little-endian evidence",()=>{
  const b=sample(),r=parse(b);
  assert.equal(r.fields.find(f=>f.label==="Machine").value,"x64");
  assert.equal(r.fields.find(f=>f.label==="PE header pointer").value,"0x80");
  assert.deepEqual([...b.slice(0x3c,0x40)],[0x80,0,0,0]);
  assert.equal(r.fields.find(f=>f.label==="Optional header magic").value,"PE32+");
});
test("decodes three section flags and raw offsets",()=>{
  assert.deepEqual(parse(sample()).sections.map(s=>[s.name,s.permissions,s.rawOffset]),[
    [".text","R-X",0x200],[".rdata","R--",0x300],[".data","RW-",0x400]]);
});
test("reads a declared DLL from its mapped RVA",()=>{
  assert.deepEqual(parse(sample()).imports,[{name:"KERNEL32.dll",offset:0x300}]);
});
test("permission specimen differs in parsed flags",()=>assert.equal(parse(sample("permissions")).sections[0].permissions,"RWX"));
test("rejects truncated specimen",()=>assert.throws(()=>parse(sample("truncated")),/beyond/));
test("rejects wrong DOS signature",()=>assert.throws(()=>parse(change(0,0,2)),/DOS signature/));
test("rejects bad PE offset",()=>assert.throws(()=>parse(change(0x3c,0xffffffff)),/beyond/));
test("rejects PE signature mismatch",()=>assert.throws(()=>parse(change(0x80,0)),/PE signature/));
test("rejects unsupported optional magic",()=>assert.throws(()=>parse(change(0x98,0,2)),/optional header/));
test("rejects invalid section count",()=>assert.throws(()=>parse(change(0x86,97,2)),/section count/));
test("rejects raw data beyond buffer",()=>assert.throws(()=>parse(change(0x188+20,0xffffff)),/beyond/));
test("rejects unmapped import RVA",()=>assert.throws(()=>parse(change(0x98+120,0x7000)),/mapping/));
test("rejects too many declared data directories",()=>assert.throws(()=>parse(change(0x98+108,99)),/directories/));
test("rejects import directory without zero terminator",()=>assert.throws(()=>parse(change(0x98+124,20)),/terminator/));
test("handles a typed array slice with a nonzero backing offset",()=>{
  const b=new Uint8Array(1600);b.set(sample(),12);assert.equal(parse(b.subarray(12,12+1536)).sections.length,3);
});
test("parser handles absent import directory",()=>{
  const b=change(0x98+120,0);
  new DataView(b.buffer).setUint32(0x98+124,0,true);
  assert.deepEqual(parse(b).imports,[]);
});
