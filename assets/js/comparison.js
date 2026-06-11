(function () {
  function renderSummaryTable() {
    const tbody = document.getElementById('summary-tbody');
    const columns = [
      { key: 'cn', label: '算法', render: (m) => `<a href="algorithms/${m.id}.html">${m.cn}</a>` },
      { key: 'best', label: '最好' },
      { key: 'avg', label: '平均' },
      { key: 'worst', label: '最坏' },
      { key: 'space', label: '空间' },
      { key: 'stable', label: '稳定', render: (m) => m.stable ? '<span class="tag good">是</span>' : '<span class="tag bad">否</span>' },
      { key: 'inPlace', label: '原地', render: (m) => m.inPlace ? '<span class="tag good">是</span>' : '<span class="tag bad">否</span>' },
      { key: 'adaptive', label: '自适应', render: (m) => m.adaptive ? '<span class="tag good">是</span>' : '<span class="tag bad">否</span>' },
      { key: 'size', label: '适用规模' },
      { key: 'use', label: '典型应用' },
    ];
    function buildTable(sortKey, asc) {
      const sorted = window.ALGO_META.slice().sort((a, b) => {
        const va = String(a[sortKey] ?? ''), vb = String(b[sortKey] ?? '');
        return asc ? va.localeCompare(vb) : vb.localeCompare(va);
      });
      const thead = document.getElementById('summary-thead');
      thead.innerHTML = '<tr>' + columns.map(c =>
        `<th data-key="${c.key}">${c.label}${sortKey === c.key ? (asc ? ' ▲' : ' ▼') : ''}</th>`
      ).join('') + '</tr>';
      tbody.innerHTML = sorted.map(m => '<tr>' + columns.map(c =>
        `<td>${c.render ? c.render(m) : m[c.key]}</td>`
      ).join('') + '</tr>').join('');
      thead.querySelectorAll('th').forEach(th => {
        th.onclick = () => {
          const key = th.dataset.key;
          const ascNow = !(sortKey === key && asc);
          buildTable(key, ascNow);
        };
      });
    }
    buildTable('cn', true);
  }

  function renderComplexityChart() {
    const svg = document.getElementById('complexity-svg');
    const W = 700, H = 320, padL = 50, padB = 40, padT = 20, padR = 20;
    const ns = [10, 20, 50, 100, 200, 500, 1000];
    const funcs = {
      '冒泡': (n) => n * n,
      '选择': (n) => n * n,
      '插入': (n) => n * n,
      '希尔': (n) => n * Math.log2(n) * 1.3,
      '归并': (n) => n * Math.log2(n),
      '快速': (n) => n * Math.log2(n),
      '堆':   (n) => n * Math.log2(n),
      '计数': (n) => n + 100,
      '桶':   (n) => n + 100,
      '基数': (n) => 3 * n,
    };
    const colors = ['#ef4444','#f97316','#eab308','#22c55e','#10b981','#06b6d4','#3b82f6','#8b5cf6','#a855f7','#ec4899'];
    const maxY = Math.max(...Object.values(funcs).map(f => f(ns[ns.length - 1])));
    const minY = 1;
    function x(i) { return padL + (i / (ns.length - 1)) * (W - padL - padR); }
    function y(v) { const lg = Math.log10(Math.max(minY, v)); return H - padB - ((lg - Math.log10(minY)) / (Math.log10(maxY) - Math.log10(minY))) * (H - padT - padB); }
    let svgHtml = '';
    svgHtml += `<line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity=".3" />`;
    svgHtml += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="currentColor" stroke-opacity=".3" />`;
    ns.forEach((n, i) => { svgHtml += `<text x="${x(i)}" y="${H - padB + 16}" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".6">${n}</text>`; });
    svgHtml += `<text x="${(W) / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".6">n（数据规模）</text>`;
    for (let p = 0; p <= 6; p++) {
      const v = Math.pow(10, p);
      const yp = y(v);
      if (yp < padT || yp > H - padB) continue;
      svgHtml += `<line x1="${padL - 3}" y1="${yp}" x2="${W - padR}" y2="${yp}" stroke="currentColor" stroke-opacity=".1" stroke-dasharray="2,2" />`;
      svgHtml += `<text x="${padL - 6}" y="${yp + 3}" text-anchor="end" font-size="10" fill="currentColor" fill-opacity=".6">10^${p}</text>`;
    }
    svgHtml += `<text x="12" y="${H / 2}" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".6" transform="rotate(-90 12 ${H / 2})">操作次数（对数）</text>`;
    Object.entries(funcs).forEach(([name, f], idx) => {
      const pts = ns.map((n, i) => `${x(i)},${y(Math.max(minY, f(n)))}`).join(' ');
      svgHtml += `<polyline points="${pts}" fill="none" stroke="${colors[idx]}" stroke-width="2" />`;
    });
    Object.keys(funcs).forEach((name, idx) => {
      const lx = padL + 10 + (idx % 5) * 110;
      const ly = padT + 10 + Math.floor(idx / 5) * 18;
      svgHtml += `<rect x="${lx}" y="${ly - 8}" width="12" height="3" fill="${colors[idx]}" />`;
      svgHtml += `<text x="${lx + 16}" y="${ly - 3}" font-size="11" fill="currentColor">${name}</text>`;
    });
    svg.innerHTML = svgHtml;
  }

  function setupRace() {
    let raceTimer = null;
    const startBtn = document.getElementById('race-start');
    const stopBtn = document.getElementById('race-stop');
    const selAlgos = document.getElementById('race-algos');
    const sizeInput = document.getElementById('race-size');
    const statusEl = document.getElementById('race-status');
    const container = document.getElementById('race-container');

    function generateData(n) {
      return Array.from({ length: n }, () => Math.floor(Math.random() * 100));
    }

    function startRace() {
      if (raceTimer) { clearInterval(raceTimer); raceTimer = null; }
      const n = Math.max(5, Math.min(80, Number(sizeInput.value) || 20));
      const data = generateData(n);
      const algoIds = Array.from(selAlgos.selectedOptions).map(o => o.value);
      if (algoIds.length === 0) { statusEl.textContent = '请至少选择一个算法'; return; }
      container.innerHTML = '';
      statusEl.textContent = '运行中…';
      const runners = algoIds.map(id => {
        const meta = window.ALGO_META.find(m => m.id === id);
        const item = document.createElement('div');
        item.className = 'race-item';
        const stats = { compare: 0, swap: 0, set: 0, access: 0, done: false, finished: 0 };
        item.innerHTML = `<h4>${meta.cn} <span style="color:var(--text-muted);font-weight:400;">(${meta.en})</span></h4>
          <div class="race-bars"></div>
          <div class="race-stats">步 0 · 比较 0 · 交换 0</div>`;
        container.appendChild(item);
        const barsEl = item.querySelector('.race-bars');
        const statsEl = item.querySelector('.race-stats');
        const arr = data.slice();
        const steps = [];
        for (const op of window.ALGORITHMS[id](arr)) steps.push(op);
        let idx = -1;
        const current = data.slice();
        const roles = {};
        function render() {
          const max = Math.max(...current, 1);
          barsEl.innerHTML = '';
          current.forEach((v, i) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${(v / max) * 100}%`;
            const r = roles[i];
            if (r) for (const x of r) bar.classList.add(x);
            barsEl.appendChild(bar);
          });
        }
        render();
        return {
          id, meta, stats, steps, current, roles, barsEl, statsEl, render,
          tick() {
            if (idx >= steps.length - 1) { stats.done = true; stats.finished = performance.now(); return false; }
            idx++;
            const op = steps[idx];
            stats.access++;
            switch (op.type) {
              case 'compare': stats.compare++; {
                for (const i of op.indices) { if (!roles[i]) roles[i] = new Set(); roles[i].add('compare'); }
                break;
              }
              case 'swap': {
                stats.swap++;
                const [i, j] = op.indices;
                [current[i], current[j]] = [current[j], current[i]];
                for (const i2 of op.indices) { if (!roles[i2]) roles[i2] = new Set(); roles[i2].add('swap'); }
                break;
              }
              case 'set': { stats.set++; current[op.index] = op.value; break; }
              case 'mark': for (const i of op.indices) { if (!roles[i]) roles[i] = new Set(); roles[i].add(op.role); } break;
              case 'unmark': for (const i of op.indices) if (roles[i]) roles[i].delete(op.role); break;
            }
            statsEl.textContent = `步 ${idx + 1}/${steps.length} · 比较 ${stats.compare} · 交换 ${stats.swap} · 写入 ${stats.set}`;
            render();
            return true;
          }
        };
      });
      const startedAt = performance.now();
      const tick = () => {
        let allDone = true;
        for (const r of runners) {
          if (!r.stats.done) { r.tick(); allDone = false; }
        }
        if (allDone) {
          clearInterval(raceTimer); raceTimer = null;
          const elapsed = (performance.now() - startedAt).toFixed(0);
          const summary = runners.map(r => `${r.meta.cn}: ${r.steps.length} 步`).join(' · ');
          statusEl.textContent = `完成！耗时 ${elapsed}ms。${summary}`;
        }
      };
      raceTimer = setInterval(tick, 30);
      stopBtn.onclick = () => { if (raceTimer) { clearInterval(raceTimer); raceTimer = null; } statusEl.textContent = '已停止'; };
    }
    startBtn.onclick = startRace;
  }

  function setupDecision() {
    const size = document.getElementById('dec-size');
    const needStable = document.getElementById('dec-stable');
    const memLimit = document.getElementById('dec-memory');
    const nearlySorted = document.getElementById('dec-nearly');
    const resultEl = document.getElementById('decision-result');
    function recommend() {
      const n = Number(size.value);
      const stable = needStable.value === 'yes';
      const mem = memLimit.value;
      const nearly = nearlySorted.value === 'yes';
      const candidates = [];
      if (n < 50) {
        if (nearly) candidates.push({ id: 'insertion', reason: '基本有序的小规模数据，插入排序接近 O(n)，常数小' });
        else if (stable) candidates.push({ id: 'insertion', reason: '小规模且需稳定，插入排序最优' });
        else candidates.push({ id: 'insertion', reason: '小规模数据，插入排序常数小' });
      } else if (n < 5000) {
        if (stable) candidates.push({ id: 'merge', reason: '中等规模且需稳定，归并排序保证 O(n log n)' });
        else if (mem === 'tight') candidates.push({ id: 'heap', reason: '内存受限，堆排序 O(1) 空间且 O(n log n) 最坏' });
        else candidates.push({ id: 'quick', reason: '中等规模通用首选，平均最快、缓存友好' });
      } else {
        if (stable && mem === 'loose') candidates.push({ id: 'merge', reason: '大规模且需稳定，归并排序最坏 O(n log n)' });
        else candidates.push({ id: 'quick', reason: '大规模通用首选；如担心最坏 O(n²) 可改用堆排序' });
      }
      const c = candidates[0];
      if (!c) { resultEl.innerHTML = '请补全所有选项'; return; }
      const m = window.ALGO_META.find(x => x.id === c.id);
      resultEl.innerHTML = `推荐：<strong><a href="algorithms/${c.id}.html">${m.cn}</a></strong>（${m.en}）<br>原因：${c.reason}<br>复杂度：${m.best} / ${m.avg} / ${m.worst}，空间 ${m.space}，${m.stable ? '稳定' : '不稳定'}，${m.inPlace ? '原地' : '非原地'}`;
    }
    [size, needStable, memLimit, nearlySorted].forEach(el => el.addEventListener('change', recommend));
    recommend();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSummaryTable();
    renderComplexityChart();
    setupRace();
    setupDecision();
  });
})();
