window.ALGO_META = [
  { id: 'bubble',    cn: '冒泡排序', en: 'Bubble Sort',    best: 'O(n)',      avg: 'O(n²)',     worst: 'O(n²)',     space: 'O(1)', stable: true,  inPlace: true,  adaptive: true,  size: '小',  diff: 1, use: '教学；基本有序数据' },
  { id: 'selection', cn: '选择排序', en: 'Selection Sort', best: 'O(n²)',     avg: 'O(n²)',     worst: 'O(n²)',     space: 'O(1)', stable: false, inPlace: true,  adaptive: false, size: '小',  diff: 1, use: '教学；写入开销大时' },
  { id: 'insertion', cn: '插入排序', en: 'Insertion Sort', best: 'O(n)',      avg: 'O(n²)',     worst: 'O(n²)',     space: 'O(1)', stable: true,  inPlace: true,  adaptive: true,  size: '小',  diff: 1, use: '小规模；基本有序；混合排序小段' },
  { id: 'shell',     cn: '希尔排序', en: 'Shell Sort',     best: 'O(n log n)', avg: 'O(n^1.3)', worst: 'O(n²)',     space: 'O(1)', stable: false, inPlace: true,  adaptive: true,  size: '中',  diff: 2, use: '中等规模；嵌入式' },
  { id: 'merge',     cn: '归并排序', en: 'Merge Sort',     best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true,  inPlace: false, adaptive: false, size: '大',  diff: 2, use: '大规模；外部排序；链表排序' },
  { id: 'quick',     cn: '快速排序', en: 'Quick Sort',     best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)',     space: 'O(log n)', stable: false, inPlace: true,  adaptive: false, size: '通用', diff: 2, use: '通用首选；库函数 (qsort)' },
  { id: 'heap',      cn: '堆排序',   en: 'Heap Sort',      best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: false, inPlace: true,  adaptive: false, size: '大',  diff: 2, use: 'Top-K；优先队列' },
  { id: 'counting',  cn: '计数排序', en: 'Counting Sort',  best: 'O(n+k)',   avg: 'O(n+k)',   worst: 'O(n+k)',   space: 'O(k)', stable: true,  inPlace: false, adaptive: false, size: '范围小', diff: 2, use: '排名；分数排序' },
  { id: 'bucket',    cn: '桶排序',   en: 'Bucket Sort',    best: 'O(n+k)',   avg: 'O(n+k)',   worst: 'O(n²)',     space: 'O(n+k)', stable: true,  inPlace: false, adaptive: false, size: '均匀分布', diff: 3, use: '均匀分布浮点；外部排序' },
  { id: 'radix',     cn: '基数排序', en: 'Radix Sort',     best: 'O(d·n)',   avg: 'O(d·n)',   worst: 'O(d·n)',   space: 'O(k)', stable: true,  inPlace: false, adaptive: false, size: '整数', diff: 2, use: '大整数；定长字符串' },
];

window.OP = {
  COMPARE: 'compare',
  SWAP: 'swap',
  SET: 'set',
  MARK: 'mark',
  UNMARK: 'unmark',
  NOTE: 'note',
  SUBARRAY: 'subarray',
};

window.ALGORITHMS = {
  bubble: function*(arr) {
    const n = arr.length;
    yield { type: 'note', text: '开始冒泡排序，n = ' + n };
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      yield { type: 'note', text: `第 ${i + 1} 轮：扫描区间 [0, ${n - 1 - i}]` };
      for (let j = 0; j < n - 1 - i; j++) {
        yield { type: 'compare', indices: [j, j + 1] };
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          yield { type: 'swap', indices: [j, j + 1] };
          swapped = true;
        }
      }
      yield { type: 'mark', indices: [n - 1 - i], role: 'sorted' };
      if (!swapped) {
        yield { type: 'note', text: '本轮无交换，提前结束' };
        for (let k = 0; k <= n - 1 - i; k++) {
          yield { type: 'mark', indices: [k], role: 'sorted' };
        }
        break;
      }
    }
    yield { type: 'mark', indices: [0], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  selection: function*(arr) {
    const n = arr.length;
    yield { type: 'note', text: '开始选择排序，n = ' + n };
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      yield { type: 'note', text: `第 ${i + 1} 轮：寻找区间 [${i}, ${n - 1}] 中的最小元素` };
      for (let j = i + 1; j < n; j++) {
        yield { type: 'compare', indices: [minIdx, j] };
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        yield { type: 'swap', indices: [i, minIdx] };
      }
      yield { type: 'mark', indices: [i], role: 'sorted' };
    }
    yield { type: 'mark', indices: [n - 1], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  insertion: function*(arr) {
    const n = arr.length;
    yield { type: 'note', text: '开始插入排序，n = ' + n };
    for (let i = 1; i < n; i++) {
      yield { type: 'note', text: `将 a[${i}] 插入到已排序区间 [0, ${i - 1}]` };
      let j = i;
      while (j > 0) {
        yield { type: 'compare', indices: [j - 1, j] };
        if (arr[j - 1] > arr[j]) {
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          yield { type: 'swap', indices: [j - 1, j] };
          j--;
        } else break;
      }
    }
    for (let k = 0; k < n; k++) yield { type: 'mark', indices: [k], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  shell: function*(arr) {
    const n = arr.length;
    yield { type: 'note', text: '开始希尔排序，n = ' + n };
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      yield { type: 'note', text: `当前增量 gap = ${gap}` };
      for (let i = gap; i < n; i++) {
        let j = i;
        while (j >= gap) {
          yield { type: 'compare', indices: [j - gap, j] };
          if (arr[j - gap] > arr[j]) {
            [arr[j - gap], arr[j]] = [arr[j], arr[j - gap]];
            yield { type: 'swap', indices: [j - gap, j] };
            j -= gap;
          } else break;
        }
      }
    }
    for (let k = 0; k < n; k++) yield { type: 'mark', indices: [k], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  merge: function*(arr) {
    const n = arr.length;
    const aux = arr.slice();
    yield* mergeSortHelper(arr, aux, 0, n - 1);
    for (let k = 0; k < n; k++) yield { type: 'mark', indices: [k], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };

    function* mergeSortHelper(a, aux, lo, hi) {
      if (lo >= hi) return;
      const mid = Math.floor((lo + hi) / 2);
      yield { type: 'note', text: `分治区间 [${lo}, ${mid}] 和 [${mid + 1}, ${hi}]` };
      yield* mergeSortHelper(a, aux, lo, mid);
      yield* mergeSortHelper(a, aux, mid + 1, hi);
      yield* mergeArrays(a, aux, lo, mid, hi);
    }
    function* mergeArrays(a, aux, lo, mid, hi) {
      for (let k = lo; k <= hi; k++) aux[k] = a[k];
      let i = lo, j = mid + 1;
      yield { type: 'note', text: `合并 [${lo}, ${mid}] 和 [${mid + 1}, ${hi}]，使用辅助数组` };
      for (let k = lo; k <= mid; k++) yield { type: 'mark', indices: [k], role: 'pivot' };
      for (let k = mid + 1; k <= hi; k++) yield { type: 'mark', indices: [k], role: 'temp' };
      for (let k = lo; k <= hi; k++) {
        if (i > mid) {
          a[k] = aux[j++];
        } else if (j > hi) {
          a[k] = aux[i++];
        } else if (aux[j] < aux[i]) {
          a[k] = aux[j++];
        } else {
          a[k] = aux[i++];
        }
        yield { type: 'set', index: k, value: a[k] };
      }
      for (let k = lo; k <= hi; k++) {
        yield { type: 'unmark', indices: [k], role: 'pivot' };
        yield { type: 'unmark', indices: [k], role: 'temp' };
      }
    }
  },
  quick: function*(arr) {
    const n = arr.length;
    yield* quickHelper(arr, 0, n - 1);
    for (let k = 0; k < n; k++) yield { type: 'mark', indices: [k], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };

    function* quickHelper(a, lo, hi) {
      if (lo >= hi) return;
      const pivot = a[hi];
      yield { type: 'note', text: `分区 [${lo}, ${hi}]，基准 a[${hi}] = ${pivot}` };
      yield { type: 'mark', indices: [hi], role: 'pivot' };
      let i = lo - 1;
      for (let j = lo; j < hi; j++) {
        yield { type: 'compare', indices: [j, hi] };
        if (a[j] <= pivot) {
          i++;
          if (i !== j) {
            [a[i], a[j]] = [a[j], a[i]];
            yield { type: 'swap', indices: [i, j] };
          }
        }
      }
      [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
      yield { type: 'swap', indices: [i + 1, hi] };
      yield { type: 'unmark', indices: [i + 1], role: 'pivot' };
      yield { type: 'mark', indices: [i + 1], role: 'sorted' };
      yield* quickHelper(a, lo, i);
      yield* quickHelper(a, i + 2, hi);
    }
  },
  heap: function*(arr) {
    const n = arr.length;
    yield { type: 'note', text: '开始堆排序，n = ' + n };
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      yield* siftDown(arr, n, i);
    }
    yield { type: 'note', text: '堆已建成，开始排序' };
    for (let i = n - 1; i > 0; i--) {
      yield { type: 'note', text: `将堆顶 a[0]=${arr[0]} 与末尾 a[${i}] 交换` };
      [arr[0], arr[i]] = [arr[i], arr[0]];
      yield { type: 'swap', indices: [0, i] };
      yield { type: 'mark', indices: [i], role: 'sorted' };
      yield* siftDown(arr, i, 0);
    }
    yield { type: 'mark', indices: [0], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };

    function* siftDown(a, heapSize, i) {
      while (true) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let largest = i;
        if (l < heapSize) {
          yield { type: 'compare', indices: [largest, l] };
          if (a[l] > a[largest]) largest = l;
        }
        if (r < heapSize) {
          yield { type: 'compare', indices: [largest, r] };
          if (a[r] > a[largest]) largest = r;
        }
        if (largest === i) break;
        [a[i], a[largest]] = [a[largest], a[i]];
        yield { type: 'swap', indices: [i, largest] };
        i = largest;
      }
    }
  },
  counting: function*(arr) {
    if (arr.length === 0) return;
    const n = arr.length;
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const k = max - min + 1;
    const count = new Array(k).fill(0);
    yield { type: 'note', text: `范围 [${min}, ${max}]，计数数组大小 k=${k}` };
    for (let i = 0; i < n; i++) {
      count[arr[i] - min]++;
      yield { type: 'note', text: `count[${arr[i] - min}]++（值 ${arr[i]}）` };
    }
    for (let i = 1; i < k; i++) count[i] += count[i - 1];
    yield { type: 'note', text: '前缀和已计算（保证稳定排序）' };
    const output = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
      output[count[arr[i] - min] - 1] = arr[i];
      count[arr[i] - min]--;
      yield { type: 'note', text: `output[count[${arr[i] - min}]] = ${arr[i]}` };
    }
    for (let i = 0; i < n; i++) {
      arr[i] = output[i];
      yield { type: 'set', index: i, value: output[i] };
    }
    for (let k2 = 0; k2 < n; k2++) yield { type: 'mark', indices: [k2], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  bucket: function*(arr) {
    if (arr.length === 0) return;
    const n = arr.length;
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    const bucketCount = Math.min(n, 10);
    const range = max - min + 1;
    const bucketSize = Math.max(1, Math.ceil(range / bucketCount));
    const buckets = Array.from({ length: bucketCount }, () => []);
    yield { type: 'note', text: `分 ${bucketCount} 个桶，桶大小 ${bucketSize}` };
    for (let i = 0; i < n; i++) {
      let idx = Math.floor((arr[i] - min) / bucketSize);
      if (idx >= bucketCount) idx = bucketCount - 1;
      buckets[idx].push(arr[i]);
      yield { type: 'note', text: `${arr[i]} → 桶 ${idx}` };
    }
    for (let b = 0; b < bucketCount; b++) {
      if (buckets[b].length > 1) {
        yield { type: 'note', text: `对桶 ${b} 进行插入排序（${buckets[b].length} 个元素）` };
        for (let i = 1; i < buckets[b].length; i++) {
          let j = i;
          while (j > 0 && buckets[b][j - 1] > buckets[b][j]) {
            [buckets[b][j - 1], buckets[b][j]] = [buckets[b][j], buckets[b][j - 1]];
            j--;
          }
        }
      }
    }
    let pos = 0;
    for (let b = 0; b < bucketCount; b++) {
      for (const v of buckets[b]) {
        arr[pos] = v;
        yield { type: 'set', index: pos, value: v };
        pos++;
      }
    }
    for (let k2 = 0; k2 < n; k2++) yield { type: 'mark', indices: [k2], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
  radix: function*(arr) {
    if (arr.length === 0) return;
    const n = arr.length;
    const max = Math.max(...arr);
    let exp = 1;
    yield { type: 'note', text: `LSD 基数排序，max=${max}` };
    let digitPos = 1;
    while (Math.floor(max / exp) > 0) {
      yield { type: 'note', text: `按第 ${digitPos} 位（exp=${exp}）排序` };
      const output = new Array(n);
      const count = new Array(10).fill(0);
      for (let i = 0; i < n; i++) {
        const d = Math.floor(arr[i] / exp) % 10;
        count[d]++;
      }
      for (let i = 1; i < 10; i++) count[i] += count[i - 1];
      for (let i = n - 1; i >= 0; i--) {
        const d = Math.floor(arr[i] / exp) % 10;
        output[count[d] - 1] = arr[i];
        count[d]--;
      }
      for (let i = 0; i < n; i++) {
        arr[i] = output[i];
        yield { type: 'set', index: i, value: output[i] };
      }
      exp *= 10;
      digitPos++;
    }
    for (let k = 0; k < n; k++) yield { type: 'mark', indices: [k], role: 'sorted' };
    yield { type: 'note', text: '排序完成' };
  },
};
