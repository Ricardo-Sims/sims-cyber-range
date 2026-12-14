"use strict";
function makeHeader(machine,little,type){
  const b=new Uint8Array(64);
  b.set([127,69,76,70,2,little?1:2,1]);
  const v=new DataView(b.buffer);
  v.setUint16(16,type,little);v.setUint16(18,machine,little);
  v.setUint32(20,1,little);v.setUint16(52,64,little);
  return b;
}
function decodeHeader(b){
  if(!(b instanceof Uint8Array)||b.length<64)throw Error("Expected a 64-byte ELF64 header");
  if([127,69,76,70].some((x,i)=>b[i]!==x)||b[4]!==2||![1,2].includes(b[5])||b[6]!==1)throw Error("Invalid or unsupported ELF identification");
  const little=b[5]===1,v=new DataView(b.buffer,b.byteOffset,b.byteLength);
  if(v.getUint32(20,little)!==1||v.getUint16(52,little)!==64)throw Error("Invalid ELF version or header size");
  return {little,machine:v.getUint16(18,little),type:v.getUint16(16,little),size:v.getUint16(52,little)};
}
(function(){
const root=document.getElementById("blackbox");
if(!root)return;
const machine=root.querySelector("#bb-machine"),order=root.querySelector("#bb-order"),type=root.querySelector("#bb-type"),hex=root.querySelector("#bb-hex"),detail=root.querySelector("#bb-detail");
const fields=[
{label:"Magic",start:0,end:3,describe:()=> "7F 45 4C 46 identifies ELF. A matching signature does not establish validity or maliciousness."},
{label:"Class",start:4,end:4,describe:()=> "02 declares ELF64 (64-bit format)."},
{label:"Byte order",start:5,end:5,describe:d=> d.little?"01 declares little-endian encoding: least significant byte first.":"02 declares big-endian encoding: most significant byte first."},
{label:"Identification version",start:6,end:6,describe:()=> "01 declares the current ELF identification version."},
{label:"Object type",start:16,end:17,describe:d=> d.type===3?"ET_DYN (3): shared objects and position-independent executables.":"ET_EXEC (2): executable object type."},
{label:"Architecture",start:18,end:19,describe:d=> d.machine===183?"EM_AARCH64 (183 / 0x00B7).":"EM_X86_64 (62 / 0x003E)."},
{label:"ELF version",start:20,end:23,describe:()=> "e_version = 1: current ELF version."},
{label:"Header size",start:52,end:53,describe:d=> "e_ehsize = "+d.size+" bytes for ELF64."}
];
let selected=0;const fieldButtons=root.querySelectorAll("[data-bb-field]");
function render(){
const b=makeHeader(Number(machine.value),order.value==="little",Number(type.value)),d=decodeHeader(b),f=fields[selected];
hex.replaceChildren();
for(let offset=0;offset<b.length;offset+=8){
const row=document.createElement("div");row.className="bb-row";
const address=document.createElement("span");address.className="bb-offset";address.textContent=offset.toString(16).padStart(4,"0");row.append(address);
for(let i=offset;i<offset+8;i++){
const cell=document.createElement("span");cell.textContent=b[i].toString(16).padStart(2,"0").toUpperCase();if(i>=f.start&&i<=f.end)cell.classList.add("bb-selected");row.append(cell);
}hex.append(row);
}
fieldButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===selected)));
detail.textContent=f.label+" | offset 0x"+f.start.toString(16).padStart(2,"0")+" | "+Array.from(b.slice(f.start,f.end+1),x=>x.toString(16).padStart(2,"0").toUpperCase()).join(" ")+" — "+f.describe(d);
}
fieldButtons.forEach((button,i)=>button.addEventListener("click",()=>{selected=i;render()}));
[machine,order,type].forEach(control=>control.addEventListener("change",render));
root.querySelector("#bb-reset").addEventListener("click",()=>{machine.value="183";order.value="little";type.value="3";selected=0;render()});
render();
})();
