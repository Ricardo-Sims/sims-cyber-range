"use strict";
function createBlackbox(){
 const initial=[["Code","RX"],["Read-only data","R"],["Writable data","RW"],["Heap","RW"],["Stack","RW"]];
 const stages=["Unallocated","Allocated","Populated","Validated","Measured","Zeroed","Released"];
 const actions=["Allocate","Populate","Validate","Measure","Zero","Release"];
 let regions,events,stage,threshold,denials;
 function log(action,region,requested,decision,severity,reason){events.push({id:events.length+1,action,region,requested,decision,severity,reason});}
 function reset(){regions=Object.fromEntries(initial);events=[];stage=0;threshold=3;denials=0;log("Reset","All","—","Baseline","INFO","Synthetic baseline restored");}
 function request(region,flags){if(!Object.hasOwn(regions,region)||!Array.isArray(flags)||flags.some(x=>!["R","W","X"].includes(x)))throw Error("Invalid permission request");const p=["R","W","X"].filter(x=>flags.includes(x)).join("");if(p.includes("W")&&p.includes("X")){denials++;log("Permission request",region,p,"Denied","WARN","BB-001: simultaneous writable and executable permissions");if(denials===threshold)log("Threshold","All","—","Alert","HIGH","BB-002: repeated simulated policy denials");return false;}regions[region]=p;log("Permission request",region,p||"None","Allowed","INFO","No simultaneous W+X");return true;}
 function configure(n){if(!Number.isInteger(n)||n<1||n>10)throw Error("Threshold must be 1–10");threshold=n;denials=0;log("Configure","All","—","Applied","INFO","Denial counter reset; threshold "+n);}
 function advance(){if(stage===6)return false;const action=actions[stage];stage++;log(action,"Heap","—","Simulated","INFO",stages[stage]);return true;}
 function snapshot(){return {regions:{...regions},events:events.map(x=>({...x})),stage,stageName:stages[stage],next:actions[stage]||"Complete",threshold,denials,bytes:Array.from({length:16},(_,i)=>stage===0||stage===6?"--":stage>=2&&stage<=4?(65+i).toString(16).toUpperCase():"00")};}
 reset();return {reset,request,configure,advance,snapshot};
}
if(typeof module!=="undefined")module.exports={createBlackbox};
