(function () {
  "use strict";
  const model=globalThis.BinaryExplorer;
  const el=id=>document.getElementById(id);
  let bytes, selected={offset:0,length:2};
  function node(tag,text) {
    const n=document.createElement(tag);
    if (text!==undefined) n.textContent=text;
    return n;
  }
  function showHex(offset,length) {
    selected={offset,length};
    const start=Math.floor(offset/8)*8, end=Math.min(bytes.length,Math.max(start+32,Math.ceil((offset+length)/8)*8));
    const output=el("be-hex"); output.replaceChildren();
    for(let o=start;o<end;o+=8){
      const line=node("div"); line.append(node("span",model.hex(o).padStart(6," ")+"  "));
      for(let i=o;i<Math.min(o+8,end);i++){
        const cell=node("span",bytes[i].toString(16).padStart(2,"0").toUpperCase()+" ");
        if(i>=offset && i<offset+length) cell.className="be-selected";
        line.append(cell);
      }
      output.append(line);
    }
    el("be-hex-label").textContent="Selected: "+model.hex(offset)+" · "+length+" byte(s)";
  }
  function row(parent,label,value,detail,offset,length){
    const button=node("button"); button.type="button"; button.className="be-row";
    button.append(node("strong",label),node("span",value));
    button.append(node("small",detail+" · "+model.hex(offset)));
    button.addEventListener("click",()=>{
      parent.closest("main").querySelectorAll(".be-row").forEach(b=>b.setAttribute("aria-pressed","false"));
      button.setAttribute("aria-pressed","true");
      showHex(offset,length);
      if (window.matchMedia("(max-width:760px)").matches) el("be-hex-label").scrollIntoView({block:"center"});
    });
    button.setAttribute("aria-pressed","false"); parent.append(button);
  }
  function render(){
    bytes=model.sample(el("be-sample").value);
    const fields=el("be-fields"), sections=el("be-sections"), imports=el("be-imports"), findings=el("be-findings");
    [fields,sections,imports,findings].forEach(n=>n.replaceChildren());
    showHex(0,Math.min(2,bytes.length));
    try {
      const result=model.parse(bytes);
      el("be-status").textContent="Parsed "+result.length+" bytes · "+result.sections.length+" sections";
      result.fields.forEach(f=>row(fields,f.label,f.value,f.note,f.offset,f.length));
      result.sections.forEach(s=>row(sections,s.name,s.permissions,
        "RVA "+model.hex(s.rva)+" · Raw "+model.hex(s.rawOffset)+" · "+s.rawSize+" bytes",s.offset,40));
      result.imports.forEach(i=>row(imports,i.name,"DLL descriptor","Name declared; no functions decoded",i.offset,20));
      if(!result.imports.length) imports.append(node("p","No import descriptors declared."));
      const wx=result.sections.filter(s=>s.permissions.includes("W")&&s.permissions.includes("X"));
      findings.append(node("p",wx.length?"Review flag: "+wx.map(s=>s.name).join(", ")+" declares writable and executable permissions. This is a static indicator, not proof of malware.":"No section declares both write and execute permissions. This does not establish that a binary is safe."));
      findings.append(node("p","Import names and section flags describe file metadata, not observed process behavior."));
    } catch(error) {
      el("be-status").textContent="Parser rejected sample: "+error.message;
      findings.append(node("p","Inspection stopped safely. No partial analysis is presented as valid."));
    }
  }
  el("be-sample").addEventListener("change",render);
  el("be-prev").addEventListener("click",()=>showHex(Math.max(0,selected.offset-32),1));
  el("be-next").addEventListener("click",()=>showHex(Math.min(bytes.length-1,selected.offset+32),1));
  render();
})();
