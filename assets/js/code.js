function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightCLine(line) {
  const tokens = [];
  let s = line;
  s = s.replace(/"([^"\\]|\\.)*"/g, (m) => { tokens.push({ t: 'str', v: m }); return ` STR${tokens.length - 1} `; });
  s = s.replace(/'([^'\\]|\\.)*'/g, (m) => { tokens.push({ t: 'str', v: m }); return ` STR${tokens.length - 1} `; });
  if (s.trimStart().startsWith('//')) {
    return `<span class="comment">${escapeHtml(s)}</span>`;
  }
  s = s.replace(/\b\d+(\.\d+)?\b/g, (m) => { tokens.push({ t: 'num', v: m }); return ` STR${tokens.length - 1} `; });
  const kws = ['int','char','float','double','void','long','short','unsigned','signed','const','static','return','if','else','for','while','do','break','continue','switch','case','default','sizeof','typedef','struct','enum','union','goto','include','define'];
  const kwRe = new RegExp(`\\b(${kws.join('|')})\\b`, 'g');
  s = s.replace(kwRe, (m) => { tokens.push({ t: 'kw', v: m }); return ` STR${tokens.length - 1} `; });
  s = escapeHtml(s);
  s = s.replace(/ STR(\d+) /g, (_, idx) => {
    const t = tokens[Number(idx)];
    return `<span class="${t.t}">${escapeHtml(t.v)}</span>`;
  });
  return s || '&nbsp;';
}

function highlightC(code, container) {
  const lines = code.split('\n');
  const html = lines.map((line, i) =>
    `<span class="code-line" data-line="${i + 1}">${highlightCLine(line) || '&nbsp;'}</span>`
  ).join('\n');
  container.innerHTML = `<pre>${html}</pre>`;
  return container.querySelectorAll('.code-line');
}

function highlightCodeLine(lineEls, lineNum) {
  lineEls.forEach(el => el.classList.remove('active'));
  for (const el of lineEls) {
    if (Number(el.dataset.line) === lineNum) {
      el.classList.add('active');
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }
  }
}

window.highlightC = highlightC;
window.highlightCodeLine = highlightCodeLine;
