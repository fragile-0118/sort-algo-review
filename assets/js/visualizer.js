class Visualizer {
  constructor(container, opts = {}) {
    this.container = container;
    this.barsEl = null;
    this.statusEl = null;
    this.stats = { compare: 0, swap: 0, set: 0, access: 0 };
    this.original = [];
    this.current = [];
    this.roles = {};
    this.steps = [];
    this.stepIdx = -1;
    this.playing = false;
    this.timer = null;
    this.speed = 300;
    this.onStep = opts.onStep || (() => {});
    this.onFinish = opts.onFinish || (() => {});
    this.build();
  }

  build() {
    this.container.innerHTML = '';
    const vizArea = document.createElement('div');
    vizArea.className = 'viz-area';
    const barsWrap = document.createElement('div');
    barsWrap.className = 'viz-bars';
    this.barsEl = barsWrap;
    const status = document.createElement('div');
    status.className = 'viz-status';
    status.textContent = '准备就绪';
    this.statusEl = status;
    vizArea.appendChild(barsWrap);
    vizArea.appendChild(status);
    this.container.appendChild(vizArea);
  }

  load(arr) {
    this.original = arr.slice();
    this.current = arr.slice();
    this.stats = { compare: 0, swap: 0, set: 0, access: 0 };
    this.steps = [];
    this.stepIdx = -1;
    this.roles = {};
    this.render();
    this.notifyStats();
  }

  setSteps(steps) {
    this.steps = steps;
    this.stepIdx = -1;
  }

  render() {
    const arr = this.current;
    const max = Math.max(...arr, 1);
    this.barsEl.innerHTML = '';
    arr.forEach((v, i) => {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = `${(v / max) * 100}%`;
      const roles = this.roles[i];
      if (roles) {
        for (const r of roles) bar.classList.add(r);
      }
      if (arr.length <= 30) {
        bar.textContent = v;
      }
      this.barsEl.appendChild(bar);
    });
  }

  applyOp(op) {
    this.stats.access++;
    switch (op.type) {
      case 'compare':
        this.stats.compare++;
        this.setRoles(op.indices, 'compare', true);
        this.setStatus(`比较 a[${op.indices.join('] 和 a[')}]：${op.indices.map(i => this.current[i]).join(' vs ')}`);
        break;
      case 'swap': {
        this.stats.swap++;
        const [i, j] = op.indices;
        [this.current[i], this.current[j]] = [this.current[j], this.current[i]];
        this.setRoles(op.indices, 'swap', true);
        this.setStatus(`交换 a[${i}] ↔ a[${j}]`);
        this.render();
        break;
      }
      case 'set': {
        this.stats.set++;
        this.current[op.index] = op.value;
        this.setStatus(`设置 a[${op.index}] = ${op.value}`);
        this.render();
        break;
      }
      case 'mark': {
        for (const i of op.indices) {
          if (!this.roles[i]) this.roles[i] = new Set();
          this.roles[i].add(op.role);
        }
        this.render();
        break;
      }
      case 'unmark': {
        for (const i of op.indices) {
          if (this.roles[i]) this.roles[i].delete(op.role);
        }
        this.render();
        break;
      }
      case 'note':
        this.setStatus(op.text);
        break;
      case 'subarray':
        break;
    }
    this.notifyStats();
  }

  setRoles(indices, role, transient = false) {
    for (const i of indices) {
      if (!this.roles[i]) this.roles[i] = new Set();
      this.roles[i].add(role);
    }
    this.render();
    if (transient) {
      setTimeout(() => {
        for (const i of indices) {
          if (this.roles[i]) this.roles[i].delete(role);
        }
        this.render();
      }, Math.max(50, this.speed * 0.6));
    }
  }

  setStatus(text) { if (this.statusEl) this.statusEl.textContent = text; }
  notifyStats() { this.onStep({ ...this.stats, step: this.stepIdx + 1, total: this.steps.length }); }

  stepForward() {
    if (this.stepIdx >= this.steps.length - 1) {
      this.pause();
      this.onFinish();
      return false;
    }
    this.stepIdx++;
    this.applyOp(this.steps[this.stepIdx]);
    return true;
  }

  stepBack() {
    if (this.stepIdx <= -1) return false;
    this.stepIdx--;
    this.current = this.original.slice();
    this.roles = {};
    this.stats = { compare: 0, swap: 0, set: 0, access: 0 };
    for (let k = 0; k <= this.stepIdx; k++) this.applyOpInternal(this.steps[k]);
    this.notifyStats();
    this.setStatus(`回退到第 ${this.stepIdx + 1} 步`);
    return true;
  }

  applyOpInternal(op) {
    switch (op.type) {
      case 'compare': this.stats.compare++; break;
      case 'swap': {
        const [i, j] = op.indices;
        [this.current[i], this.current[j]] = [this.current[j], this.current[i]];
        this.stats.swap++;
        break;
      }
      case 'set': this.current[op.index] = op.value; this.stats.set++; break;
      case 'mark':
        for (const i of op.indices) {
          if (!this.roles[i]) this.roles[i] = new Set();
          this.roles[i].add(op.role);
        }
        break;
      case 'unmark':
        for (const i of op.indices) if (this.roles[i]) this.roles[i].delete(op.role);
        break;
    }
    this.stats.access++;
  }

  reset() {
    this.pause();
    this.load(this.original);
  }

  play() {
    if (this.playing) return;
    this.playing = true;
    const tick = () => {
      if (!this.playing) return;
      const more = this.stepForward();
      if (more) this.timer = setTimeout(tick, this.speed);
      else { this.playing = false; }
    };
    tick();
  }

  pause() {
    this.playing = false;
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
  }

  setSpeed(ms) { this.speed = ms; }

  bindControls(controlsEl, statsEl) {
    controlsEl.innerHTML = `
      <div class="group">
        <button data-act="play">▶ 播放</button>
        <button data-act="pause">⏸ 暂停</button>
        <button data-act="next">⏭ 单步</button>
        <button data-act="prev">⏮ 后退</button>
        <button data-act="reset">⟳ 重置</button>
      </div>
      <div class="group">
        <label>速度</label>
        <input type="range" min="20" max="1000" value="${this.speed}" data-act="speed">
        <span data-speed-label>${this.speed}ms</span>
      </div>
    `;
    controlsEl.querySelector('[data-act="play"]').onclick = () => this.play();
    controlsEl.querySelector('[data-act="pause"]').onclick = () => this.pause();
    controlsEl.querySelector('[data-act="next"]').onclick = () => { this.pause(); this.stepForward(); };
    controlsEl.querySelector('[data-act="prev"]').onclick = () => { this.pause(); this.stepBack(); };
    controlsEl.querySelector('[data-act="reset"]').onclick = () => this.reset();
    const speedEl = controlsEl.querySelector('[data-act="speed"]');
    const speedLabel = controlsEl.querySelector('[data-speed-label]');
    speedEl.oninput = (e) => {
      this.setSpeed(Number(e.target.value));
      speedLabel.textContent = `${e.target.value}ms`;
    };
    if (statsEl) {
      this.onStep = (s) => {
        statsEl.innerHTML = `
          <div class="stat">比较<strong>${s.compare}</strong></div>
          <div class="stat">交换<strong>${s.swap}</strong></div>
          <div class="stat">写入<strong>${s.set}</strong></div>
          <div class="stat">访问<strong>${s.access}</strong></div>
          <div class="stat">步<strong>${s.step}/${s.total}</strong></div>
        `;
      };
      this.notifyStats();
    }
  }
}

window.Visualizer = Visualizer;
