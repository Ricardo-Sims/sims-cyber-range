/* Read-only educational PE inspection. Inert built-in fixtures; no execution. */
(function (root) {
  "use strict";
  function parse(bytes) {
    if (!(bytes instanceof Uint8Array)) throw Error("Expected a byte array.");
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    function requireRange(offset, length) {
      if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) ||
          offset < 0 || length < 0 || offset > bytes.length - length)
        throw Error("Field extends beyond the sample.");
    }
    const u16 = o => { requireRange(o, 2); return view.getUint16(o, true); };
    const u32 = o => { requireRange(o, 4); return view.getUint32(o, true); };
    function name(o, limit, terminated) {
      requireRange(o, limit);
      let result = "";
      for (let i = 0; i < limit; i++) {
        const b = bytes[o + i];
        if (!b) return result;
        result += b >= 32 && b <= 126 ? String.fromCharCode(b) : "?";
      }
      if (terminated) throw Error("Unterminated import name.");
      return result;
    }
    if (u16(0) !== 0x5a4d) throw Error("Invalid DOS signature.");
    const pe = u32(0x3c);
    if (pe < 64 || u32(pe) !== 0x4550) throw Error("Invalid PE signature or offset.");
    const coff = pe + 4, opt = coff + 20;
    requireRange(coff, 20);
    const machine = u16(coff), count = u16(coff + 2), optSize = u16(coff + 16);
    if (!count || count > 96) throw Error("Unsupported section count.");
    requireRange(opt, optSize);
    const magic = u16(opt);
    if (magic !== 0x10b && magic !== 0x20b) throw Error("Unsupported optional header format.");
    const is64 = magic === 0x20b, dir = is64 ? 112 : 96;
    if (optSize < dir) throw Error("Incomplete optional header.");
    const directoryCount = u32(opt + dir - 4);
    if (directoryCount > Math.floor((optSize - dir) / 8)) throw Error("Data directories exceed optional header.");
    const start = opt + optSize;
    requireRange(start, count * 40);
    const sections = [];
    for (let i = 0; i < count; i++) {
      const o = start + i * 40;
      const flags = u32(o + 36), rawSize = u32(o + 16), rawOffset = u32(o + 20);
      if (rawSize) requireRange(rawOffset, rawSize);
      sections.push({ name: name(o, 8, false), offset: o, virtualSize: u32(o + 8),
        rva: u32(o + 12), rawSize, rawOffset, flags,
        permissions: (flags & 0x40000000 ? "R" : "-") + (flags & 0x80000000 ? "W" : "-") + (flags & 0x20000000 ? "X" : "-") });
    }
    function map(rva, length) {
      const matches = sections.filter(s => rva >= s.rva && rva - s.rva <= s.rawSize - length);
      if (matches.length !== 1) throw Error("Import RVA has no unique file-backed mapping.");
      const s = matches[0], delta = rva - s.rva;
      return { offset: s.rawOffset + delta, remaining: s.rawSize - delta };
    }
    const imports = [];
    if (directoryCount >= 2) {
      const importRva = u32(opt + dir + 8), importSize = u32(opt + dir + 12);
      if (importRva || importSize) {
        if (!importRva || importSize < 20) throw Error("Invalid import directory.");
        const { offset } = map(importRva, importSize);
        let ended = false;
        for (let i = 0; i < Math.min(128, Math.floor(importSize / 20)); i++) {
          const o = offset + i * 20;
          if ([0, 4, 8, 12, 16].every(k => u32(o + k) === 0)) { ended = true; break; }
          const dll = map(u32(o + 12), 1);
          imports.push({ name: name(dll.offset, Math.min(dll.remaining, 256), true), offset: o });
        }
        if (!ended) throw Error("Import descriptor terminator missing or exceeds inspection limit.");
      }
    }
    const fields = [
      {label:"DOS signature", value:"MZ", offset:0, length:2, note:"Initial format marker."},
      {label:"PE header pointer", value:hex(pe), offset:0x3c, length:4, note:"Little-endian file offset to the PE signature."},
      {label:"PE signature", value:"PE 00 00", offset:pe, length:4, note:"Four-byte Portable Executable marker."},
      {label:"Machine", value:({332:"x86",34404:"x64",43620:"ARM64"})[machine] || hex(machine), offset:coff, length:2, note:"Target machine architecture."},
      {label:"Section count", value:String(count), offset:coff+2, length:2, note:"Number of 40-byte section headers."},
      {label:"Optional header size", value:hex(optSize), offset:coff+16, length:2, note:"Determines the section-table location."},
      {label:"Optional header magic", value:is64?"PE32+":"PE32", offset:opt, length:2, note:"Determines the header layout."},
      {label:"Entry point RVA", value:hex(u32(opt+16)), offset:opt+16, length:4, note:"Relative virtual address, not a file offset. Zero in these inert fixtures."}
    ];
    return { fields, sections, imports, length:bytes.length };
  }
  function hex(n) { return "0x" + n.toString(16).toUpperCase(); }
  function sample(kind = "standard") {
    // PE-shaped header fixture. No valid DOS stub, entry point, or instruction payload.
    if (!["standard", "permissions", "truncated"].includes(kind)) throw Error("Unknown specimen.");
    const bytes = new Uint8Array(0x600), v = new DataView(bytes.buffer);
    const put16 = (o,n) => v.setUint16(o,n,true), put32 = (o,n) => v.setUint32(o,n,true);
    const ascii = (o,s) => { for (let i=0;i<s.length;i++) bytes[o+i]=s.charCodeAt(i); };
    put16(0,0x5a4d); put32(0x3c,0x80); put32(0x80,0x4550);
    put16(0x84,0x8664); put16(0x86,3); put16(0x94,0xf0);
    const opt=0x98; put16(opt,0x20b); put32(opt+108,16);
    put32(opt+120,0x2000); put32(opt+124,40);
    const table=opt+0xf0;
    const sections=[[".text",0x1000,0x200,kind==="permissions"?0xe0000020:0x60000020],
      [".rdata",0x2000,0x300,0x40000040],[".data",0x3000,0x400,0xc0000040]];
    sections.forEach(([n,rva,raw,flags],i)=>{
      const o=table+i*40; ascii(o,n); put32(o+8,0x100); put32(o+12,rva);
      put32(o+16,0x100); put32(o+20,raw); put32(o+36,flags);
    });
    // Deliberately inert import descriptor, with a name but no callable thunk.
    put32(0x300+12,0x2040); ascii(0x340,"KERNEL32.dll");
    ascii(0x400,"SYNTHETIC DATA ONLY");
    return kind==="truncated"?bytes.slice(0,0xa0):bytes;
  }
  const api={parse,sample,hex};
  if (typeof module==="object" && module.exports) module.exports=api;
  else root.BinaryExplorer=api;
})(typeof globalThis==="object" ? globalThis : this);
