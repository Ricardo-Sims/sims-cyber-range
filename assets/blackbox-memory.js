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
function createTelemetry(){return {nextId:1,events:[]}}
function appendEvent(log,event){
 const record={...event,id:log.nextId};
 return {nextId:log.nextId+1,events:[...log.events,record].slice(-200)};
}
function recordPermission(log,region,before,requested,after,allowed){
 const requestId=log.nextId;
 const first=appendEvent(log,{severity:"INFO",type:"PERMISSION_REQUEST",region,before,requested,effective:before,decision:"PENDING",requestId});
 return appendEvent(first,{severity:allowed?"INFO":"WARN",type:"POLICY_DECISION",region,before,requested,effective:after,decision:allowed?"ALLOW":"DENY",requestId});
}
function detectAlerts(events,threshold=3){
 if(!Number.isInteger(threshold)||threshold<2||threshold>10)throw new RangeError("Threshold must be an integer from 2 to 10");
 const regions=["code","rodata","data","heap","stack"],groups=new Map(),seen=new Set(),alerts=[];
 const validMask=/^[R-][W-][X-]$/;
 for(const e of [...events].sort((a,b)=>a.id-b.id)){
  if(e.type!=="POLICY_DECISION"||e.decision!=="DENY"||!regions.includes(e.region)||!Number.isSafeInteger(e.id)||!Number.isSafeInteger(e.requestId)||e.requestId<1||e.id<=e.requestId||!validMask.test(e.requested)||e.requested[1]!=="W"||e.requested[2]!=="X"||seen.has(e.requestId))continue;
  seen.add(e.requestId);
  alerts.push({rule:"BB-DET-001",severity:"MEDIUM",region:e.region,evidence:[e.id],requestIds:[e.requestId],explanation:"Simulated W^X denial: requested writable and executable permissions. A denied request alone does not establish compromise."});
  if(!groups.has(e.region))groups.set(e.region,[]);
  groups.get(e.region).push(e);
 }
 for(const [region,denials] of groups)if(denials.length>=threshold)alerts.push({rule:"BB-DET-002",severity:"HIGH",region,evidence:denials.map(e=>e.id),requestIds:denials.map(e=>e.requestId),explanation:denials.length+" distinct W^X denials for this region in retained telemetry; threshold "+threshold+". Review context; no compromise is established."});
 return alerts;
}
if(typeof module==="object"&&module.exports)module.exports={initialRegions,permissions,applyRequest,evaluateAccess,createTelemetry,appendEvent,recordPermission,detectAlerts};
if(typeof document!=="undefined"){
 const root=document.getElementById("bb-memory");
 if(root){
  let regions=initialRegions(),selected="code",telemetry=appendEvent(createTelemetry(),{severity:"INFO",type:"PROCESS_INITIALIZED"});
  const controls=[...root.querySelectorAll("[data-bbm-bit]")];
  const buttons=[...root.querySelectorAll("[data-bbm-region]")];
  const current=root.querySelector("#bbm-current"),description=root.querySelector("#bbm-description"),status=root.querySelector("#bbm-status"),access=root.querySelector("#bbm-access");
  const active=()=>regions.find(r=>r.id===selected);
  const eventList=root.querySelector("#bbm-events"),eventCount=root.querySelector("#bbm-event-count");
  const threshold=root.querySelector("#bbd-threshold"),alertList=root.querySelector("#bbd-alerts"),alertCount=root.querySelector("#bbd-count");
  function renderAlerts(){
   const alerts=detectAlerts(telemetry.events,Number(threshold.value));
   alertList.replaceChildren();
   const high=alerts.filter(a=>a.severity==="HIGH").length;
   alertCount.textContent=alerts.length+" current matches · "+high+" high · "+(alerts.length-high)+" medium";
   alerts.forEach(alert=>{
    const item=document.createElement("li"),heading=document.createElement("strong"),body=document.createElement("span"),evidence=document.createElement("span");
    item.dataset.severity=alert.severity;
    heading.textContent=alert.severity+" | "+alert.rule+" | "+alert.region;
    body.textContent=alert.explanation;
    evidence.textContent="Decision events: "+alert.evidence.map(id=>"#"+id).join(", ")+" | Request IDs: "+alert.requestIds.map(id=>"#"+id).join(", ");
    item.append(heading,body,evidence);alertList.append(item);
   });
  }
  threshold.addEventListener("change",renderAlerts);
  function renderEvents(){
   eventList.replaceChildren();
   telemetry.events.forEach(event=>{
    const item=document.createElement("li"),heading=document.createElement("strong"),body=document.createElement("span");
    heading.textContent=String(event.id).padStart(4,"0")+" | "+event.severity+" | "+event.type;
    item.dataset.severity=event.severity;
    body.textContent=event.region?event.region+" | previous "+event.before+" | requested "+event.requested+" | effective "+event.effective+" | "+event.decision+" | request #"+event.requestId:"Simulated process lifecycle event.";
    item.append(heading,body);eventList.append(item);
   });
   eventCount.textContent=telemetry.events.length+" retained events · "+(telemetry.nextId-1)+" generated";
   eventList.scrollTop=eventList.scrollHeight;
   renderAlerts();
  }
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
  root.querySelector("#bbm-apply").addEventListener("click",()=>{const before=permissions(active().mask),request=requested(),result=applyRequest(regions,selected,request);regions=result.regions;telemetry=recordPermission(telemetry,selected,before,permissions(request),permissions(active().mask),result.allowed);status.textContent=result.message;render();renderEvents()});
  root.querySelector("#bbm-reset").addEventListener("click",()=>{regions=initialRegions();selected="code";syncControls();status.textContent="All regions reset to their initial simulated permissions.";telemetry=appendEvent(telemetry,{severity:"INFO",type:"PROCESS_RESET"});render();renderEvents()});
  syncControls();render();renderEvents();
 }
}
