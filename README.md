# 排序算法可视化复习 / Sorting Algorithm Visualization

> 一个用于复习 C 语言 10 种常见排序算法的交互式可视化项目。
> An interactive visualization project for reviewing 10 common sorting algorithms in C.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Language: C](https://img.shields.io/badge/Language-C-blue.svg)](https://en.wikipedia.org/wiki/C_(programming_language))
[![Frontend: Vanilla JS](https://img.shields.io/badge/Frontend-Vanilla%20JS-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 简介 / Overview

本项目用纯 HTML / CSS / 原生 JavaScript 实现 10 种常见排序算法的**动态可视化**,并配以 C 语言源码、复杂度对比与优缺点分析。动画的每一步都对应真实 C 代码的执行过程,支持播放、暂停、单步前进、后退与重置控制。

This project implements **dynamic visualizations** of 10 common sorting algorithms using pure HTML, CSS, and vanilla JavaScript. It is paired with C source code, complexity comparisons, and pros/cons analysis. Every animation step corresponds to a real C code execution, and supports play / pause / step forward / step backward / reset controls.

---

## 特性 / Features

- ✅ **10 种排序算法完整实现** / **10 sorting algorithms fully implemented**
- 🎬 **动画步骤可前进 / 后退 / 单步控制** / **Animation with forward / backward / step-by-step control**
- 📊 **综合对比页** / **Comparison page** — 摘要表、复杂度曲线、竞赛模式、决策指南
- 🧪 **内置单元测试** / **Built-in unit tests** — 见 `test_algorithms.html`
- 🌓 **明暗主题切换** / **Light / dark theme toggle**
- 📝 **完整 C 语言源码展示** / **Complete C source code display**
- 🎯 **决策指南:选哪种算法?** / **Decision guide: which algorithm to choose?**
- 🔤 **零依赖,纯静态** / **Zero dependencies, fully static** — 直接双击 `index.html` 即可使用

---

## 快速开始 / Quick Start

### 方式 1:直接打开 / Direct Open

```bash
# 直接双击 index.html,或在浏览器中打开
# Double-click index.html, or open it in a browser
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### 方式 2:本地 HTTP 服务器(推荐) / Local HTTP Server (Recommended)

某些浏览器对 `file://` 协议有限制,推荐起一个本地服务:
Some browsers have restrictions on the `file://` protocol. A local server is recommended:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (需先安装 http-server)
npx http-server -p 8000

# 然后访问 http://localhost:8000
# Then visit http://localhost:8000
```

---

## 包含的算法 / Algorithms Included

| # | 中文 | English | 最好 / Best | 平均 / Avg | 最坏 / Worst | 空间 / Space | 稳定 / Stable | 原地 / In-place |
|---|------|---------|-------------|------------|--------------|--------------|---------------|-----------------|
| 1 | 冒泡排序 | Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ | ✅ |
| 2 | 选择排序 | Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ❌ | ✅ |
| 3 | 插入排序 | Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ | ✅ |
| 4 | 希尔排序 | Shell Sort | O(n log n) | O(n^1.3) | O(n²) | O(1) | ❌ | ✅ |
| 5 | 归并排序 | Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ | ❌ |
| 6 | 快速排序 | Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ | ✅ |
| 7 | 堆排序 | Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ | ✅ |
| 8 | 计数排序 | Counting Sort | O(n+k) | O(n+k) | O(n+k) | O(k) | ✅ | ❌ |
| 9 | 桶排序 | Bucket Sort | O(n+k) | O(n+k) | O(n²) | O(n+k) | ✅ | ❌ |
| 10 | 基数排序 | Radix Sort | O(d·n) | O(d·n) | O(d·n) | O(k) | ✅ | ❌ |

---

## 项目结构 / Project Structure

```
sort/
├── index.html              # 主页:10 算法卡片 + 复杂度速览 / Main page
├── comparison.html         # 综合对比页 / Comparison page
├── test_algorithms.html    # 算法单元测试 / Algorithm unit tests
├── algorithms/             # 10 个算法详情页 / 10 algorithm pages
│   ├── bubble.html         # 冒泡排序 / Bubble Sort
│   ├── selection.html      # 选择排序 / Selection Sort
│   ├── insertion.html      # 插入排序 / Insertion Sort
│   ├── shell.html          # 希尔排序 / Shell Sort
│   ├── merge.html          # 归并排序 / Merge Sort
│   ├── quick.html          # 快速排序 / Quick Sort
│   ├── heap.html           # 堆排序 / Heap Sort
│   ├── counting.html       # 计数排序 / Counting Sort
│   ├── bucket.html         # 桶排序 / Bucket Sort
│   └── radix.html          # 基数排序 / Radix Sort
├── assets/
│   ├── css/
│   │   └── main.css        # 全局样式 / Global styles
│   └── js/
│       ├── algorithms.js   # 10 算法生成器(ES6 Generator) / Algorithm generators
│       ├── visualizer.js   # 可视化渲染与控制 / Visualization engine
│       ├── code.js         # C 代码高亮 / C code highlighter
│       └── comparison.js   # 对比页逻辑 / Comparison page logic
├── LICENSE                 # MIT 协议 / MIT license
└── README.md               # 本文件 / This file
```

---

## 使用指南 / Usage Guide

### 单个算法页 / Single Algorithm Page

- **左侧**:动态可视化(▶ 播放 / ⏸ 暂停 / ⏭ 单步 / ⏮ 后退 / ⟳ 重置 / 速度滑块)
- **右侧**:C 语言实现(动画执行时高亮当前代码行)
- **底部**:关键指标、算法原理、优缺点分析
- 可输入自定义数组(如 `5,2,8,1,3`)或随机生成

- **Left**: Dynamic visualization (▶ Play / ⏸ Pause / ⏭ Step / ⏮ Back / ⟳ Reset / Speed slider)
- **Right**: C implementation (current line highlighted during animation)
- **Bottom**: Key metrics, algorithm principles, pros & cons
- Custom input (e.g. `5,2,8,1,3`) or random generation supported

### 综合对比页 / Comparison Page

- 📊 **10 种算法摘要表**:点击列头排序
- 📈 **理论复杂度曲线**(对数坐标)
- 🏁 **竞赛模式**:多个算法同步运行同一组数据
- 🎯 **决策指南**:输入规模与约束,推荐最适合的算法

- 📊 **Summary table**: click column headers to sort
- 📈 **Theoretical complexity curves** (log scale)
- 🏁 **Race mode**: multiple algorithms run on the same data
- 🎯 **Decision guide**: input size & constraints, get the best algorithm

---

## 技术栈 / Tech Stack

- **前端 / Frontend**: HTML5 + CSS3 + 原生 JavaScript (ES6+)
- **动画 / Animation**: 浏览器原生 DOM,ES6 Generator 驱动步骤序列
- **C 代码高亮 / C Highlighting**: 自实现的极简 tokenizer
- **构建工具 / Build Tools**: 无 / None — 零依赖,纯静态

---

## 浏览器兼容性 / Browser Compatibility

推荐使用现代浏览器 / Use a modern browser:
- Chrome / Edge ≥ 90
- Firefox ≥ 88
- Safari ≥ 14

使用了 ES6 Generator、模板字符串、可选链等现代特性。
Uses ES6 Generators, template strings, optional chaining, etc.

---

## 协议 / License

本项目基于 [MIT 协议](LICENSE)开源。
This project is licensed under the [MIT License](LICENSE).

---

## 作者 / Author

- GitHub: [@fragile-0118](https://github.com/fragile-0118)

## 致谢 / Acknowledgments

复习资料参考了经典算法教材中的标准实现。所有 C 代码均为教学示例,未针对极端边界做工业级优化。
References follow the standard implementations from classic algorithm textbooks. All C code is for teaching purposes and is not industrial-grade optimized for edge cases.
