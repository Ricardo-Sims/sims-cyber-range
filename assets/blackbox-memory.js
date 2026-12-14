"use strict";
function initialRegions(){
 return [
 {id:"code",name:"Code / .text",range:"0x1000–0x1FFF",mask:5,description:"Illustrative executable instructions; readable and executable, not writable."},
 {id:"rodata",name:"Read-only data / .rodata",range:"0x2000–0x2FFF",mask:4,description:"Illustrative constants and other read-only data."},
 {id:"data",name:"Writable data / .data",range:"0x3000–0x3FFF",mask:6,description:"Illustrative initialized writable global and static data."},
 {id:"heap",name:"Heap",range:"0x4000–0x4FFF",mask:6,description:"Illustrative dynamically allocated memory."},
 {id:"stack",name:"Stack",range:"0x8000–0x8FFF",mask:6,description:"Illustrative call frames and local storage."}
 ];
}
function permissions(mask){
 if(!Number.isInteger(mask)||mask<0||mask>7)throw new RangeError("Permission mask must be 0–7");
 return (mask&4?"R":"-")+(mask&2?"W":"-")+(mask&1?"X":"-");
}
function applyRequest(regions,id,requested){
 permissions(requested);
 const current=regions.find(region=>region.id===id);
 if(!current)throw new Error("Unknown region");
 if((requested&3)===3)return {allowed:false,regions,message:"W^X denies simultaneous write and execute. Existing permissions are unchanged."};
 return {allowed:true,regions:regions.map(region=>region.id===id?{...region,mask:requested}:region),message:"Permission change accepted by the simulated W^X policy."};
}
function evaluateAccess(mask,operation){
 permissions(mask);
 if(![4,2,1].includes(operation))throw new Error("Unknown operation");
 return (mask&operation)===operation;
}
if(typeof module==="object"&&module.exports)module.exports={initialRegions,permissions,applyRequest,evaluateAccess};
if(typeof document!=="undefined"){
 const root=document.getElementById("bb-memory");
 if(root){
  let regions=initialRegions(),selected="code";
  const controls=[...root.querySelectorAll("[data-bbm-bit]")];
  const buttons=[...root.querySelectorAll("[data-bbm-region]")];
  const current=root.querySelector("#bbm-current"),description=root.querySelector("#bbm-description"),status=root.querySelector("#bbm-status"),access=root.querySelector("#bbm-access");
  const active=()=>regions.find(r=>r.id===selected);
  function requested(){return controls.reduce((mask,input)=>mask|(input.checked?Number(input.dataset.bbmBit):0),0)}
  function syncControls(){controls.forEach(input=>input.checked=Boolean(active().mask&Number(input.dataset.bbmBit)))}
  function render(){
   buttons.forEach(button=>{const region=regions.find(r=>r.id===button.dataset.bbmRegion);button.setAttribute("aria-pressed",String(region.id===selected));button.querySelector(".bbm-perm").textContent=permissions(region.mask)});
   const region=active();
   current.textContent=region.name+" | Effective: "+permissions(region.mask)+" | Requested: "+permissions(requested());
   description.textContent=region.range+" (synthetic) — "+region.description;
   access.textContent=[[4,"Read"],[2,"Write"],[1,"Execute"]].map(([bit,name])=>name+": "+(evaluateAccess(region.mask,bit)?"allowed":"denied")).join(" · ");
  }
  buttons.forEach(button=>button.addEventListener("click",()=>{selected=button.dataset.bbmRegion;syncControls();status.textContent="Region selected. No change applied.";render()}));
  controls.forEach(input=>input.addEventListener("change",()=>{status.textContent="Request edited. Effective permissions remain unchanged until applied.";render()}));
  root.querySelector("#bbm-apply").addEventListener("click",()=>{const result=applyRequest(regions,selected,requested());regions=result.regions;status.textContent=result.message;render()});
  root.querySelector("#bbm-reset").addEventListener("click",()=>{regions=initialRegions();selected="code";syncControls();status.textContent="All regions reset to their initial simulated permissions.";render()});
  syncControls();render();
 }
}
