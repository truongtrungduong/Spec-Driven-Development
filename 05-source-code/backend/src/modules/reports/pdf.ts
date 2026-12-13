// Implements: US-031 | API-062 – minimal single-font PDF writer (no third-party library). Text is limited to WinAnsi characters.
export function textPdf(title: string, lines: string[]): Buffer {
  const clean = (s: string) => s.replace(/[–—]/g, '-').replace(/[·•]/g, '-').replace(/[^\x20-\x7E]/g, '?').replace(/([()\\])/g, '\\$1');
  const wrap = (s: string, n = 95) => { const out: string[] = []; let rest = s; while (rest.length > n) { const i = rest.lastIndexOf(' ', n); const cut = i > 20 ? i : n; out.push(rest.slice(0, cut)); rest = rest.slice(cut).trimStart(); } out.push(rest); return out; };
  const all = lines.flatMap((l) => wrap(l));
  const pages: string[][] = [];
  for (let i = 0; i < all.length; i += 48) pages.push(all.slice(i, i + 48));
  if (!pages.length) pages.push([]);
  const objs: string[] = [];
  objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  const kids: string[] = [];
  pages.forEach((pl, i) => {
    const pageNo = 5 + i * 2, contentNo = pageNo + 1;
    let y = 800;
    let stream = i === 0 ? `BT /F2 16 Tf 50 ${y} Td (${clean(title)}) Tj ET\n` : '';
    if (i === 0) y -= 30;
    for (const l of pl) { stream += `BT /F1 10 Tf 50 ${y} Td (${clean(l)}) Tj ET\n`; y -= 15; }
    objs[pageNo] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNo} 0 R >>`;
    objs[contentNo] = `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}endstream`;
    kids.push(`${pageNo} 0 R`);
  });
  objs[2] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (let n = 1; n < objs.length; n++) { offsets[n] = Buffer.byteLength(pdf, 'latin1'); pdf += `${n} 0 obj\n${objs[n]}\nendobj\n`; }
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objs.length}\n0000000000 65535 f \n` + offsets.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  pdf += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}
