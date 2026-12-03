/* ============================================================
 * engine.js — 出题与判分引擎（纯函数，不碰 DOM）
 * 供 app.js 调用；node engine.test.js 可直接跑单元测试。
 * ============================================================ */
(function (root) {
  'use strict';

  /* 可复现随机：同一 seed 出同一套题，便于追溯与回归 */
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* ---------------- 停用词表 ---------------- */
  const BAD_EDGE = new Set(('的了着过把被让使对向从与和或而且并则其之在是以称来为于由当就都也还又再才只仅' +
    '更很最太非常已将要会能可何怎哪谁啥这那此该各每某另其用行责').split(''));
  const BAD_INNER = new Set('的了着过把被让使对向从与和或而且并则其之吗呢吧啊呀来'.split(''));
  const WEAK_HEAD = new Set('器间储帧址页码符块段级率量额数值'.split(''));
  const HEAD_BAN = new Set('指据按由从在把被使让给对与和并而即且则也就都还又再更很最'.split(''));
  const VERBS = new Set(('采用 使用 通过 进行 保证 实现 包括 包含 传输 连接 加密 解密 过滤 转换 分配 调度 ' +
    '保存 执行 处理 支持 提供 完成 形成 组成 属于 表示 意味 需要 要求 允许 禁止 影响 决定 表示 描述 定义 ' +
    '划分 合并 拆分 检测 校验 计算 存储 读取 写入 发送 接收 返回 调用 运行 启动 停止 加载 下载 上传 ' +
    '压缩 解压 编码 解码 认证 授权 审计 监控 统计 分析 优化 扩展 缩减 增加 减少 提高 降低 加强 保证').split(' '));
  const HARD_PREFIX = ['进行', '采用', '使用', '通过', '可以', '不能', '没有', '不是', '如果', '因为', '所以',
    '以及', '并且', '而且', '但是', '由于', '对于', '关于', '按照', '根据', '随着', '从而', '因此', '由此'];
  const GENERIC = new Set(['特性', '性质', '作用', '含义', '概念', '特点', '内容', '方面', '方式', '情况', '问题',
    '部分', '时期', '时候', '过程', '系统', '设计', '模型', '接口', '单位', '方法', '技术', '数据', '信息',
    '设备', '管理', '程序', '算法', '地址', '请求', '外部', '事件', '时间', '空间', '资源', '长度', '处理',
    '操作', '关系', '状态', '规则', '标准', '类型', '文件', '端口', '质量', '效率', '性能', '速度', '数量',
    '顺序', '次序', '行为', '工作', '运行', '控制', '分配', '调度', '转换', '保存', '执行', '主要', '基本',
    '不同', '相同', '相关', '一定', '各种', '一些', '所有', '每个', '任何', '其他']);

  /* 中文术语绝大多数以这些单字结尾 */
  const NOUN_TAIL = new Set(('层 图 式 器 库 化 率 量 度 性 能 力 域 址 号 值 项 级 类 体 词 句 ' +
    '章 节 元 型 构 术 法 件 备 程 序 状 态 则 例 区 围 间 长 位 比 差 销 带 延 点 站 线 径 质 源 池 栈 ' +
    '列 集 组 码 符 素 因 步 期 段 块 帧 包 数 端 口').split(' '));
  /* 双字基础术语：不以白名单字结尾，但确实是词 */
  const WHITE2 = new Set(['协议', '网络', '数据', '系统', '程序', '文件', '进程', '线程', '地址', '端口',
    '时延', '带宽', '算法', '结构', '模型', '方法', '技术', '设备', '状态', '条件', '规则', '类型',
    '函数', '变量', '接口', '目录', '页面', '内存', '磁盘', '作业', '路由', '交换', '中断', '死锁',
    '并发', '并行', '串行', '加密', '密钥', '域名', '报文', '分组', '字节', '比特', '光纤', '信道',
    '传输协议', '网络协议', '体系结构', '主机', '路由器', '交换机', '网桥', '主板', '寄存器']);

  const RIGHT_OK = '的一了是有在为、，。；：和与及等或从由跟中上层级类者性化';
  const DEF_PRED = /(是指|指的是|定义为|是指一种|称为|叫做|又称|简称|包括|包含|由.{0,12}组成|分为|可分为|属于|表示|意味着|即为|是)/;
  const SENT_SPLIT = /(?<=[。！？；!?;])|\n+/;

  /* ---------------- 基础工具 ---------------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').toLowerCase()
    .replace(/[\s\u3000]+/g, '')
    .replace(/[，。、；：！？（）【】“”‘’·,.;:!?()\[\]"'`~\-—_/\\]/g, '')
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248));
  let seq = 0;
  const makeId = (p) => (p || 'id') + '_' + Date.now().toString(36) + (seq++).toString(36);

  /* ---------------- 切句与统计 ---------------- */
  function sentences(text) {
    return String(text || '').replace(/\r/g, '\n')
      .split(SENT_SPLIT)
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((s) => s.length >= 8 && s.length <= 140 && /[\u4e00-\u9fa5]/.test(s));
  }

  function stats(text) {
    const t = String(text || '');
    return {
      chars: t.length,
      cn: (t.match(/[\u4e00-\u9fa5]/g) || []).length,
      sentences: sentences(t).length,
    };
  }

  /* ---------------- 术语抽取 ---------------- */
  function extractTerms(text, topk, minFreq) {
    topk = topk || 80; minFreq = minFreq || 2;
    const runs = String(text || '').match(/[\u4e00-\u9fa5]{2,60}/g) || [];
    const freq = new Map();
    for (const run of runs) {
      for (let n = 2; n <= 8; n++) {
        for (let i = 0; i + n <= run.length; i++) {
          const w = run.slice(i, i + n);
          freq.set(w, (freq.get(w) || 0) + 1);
        }
      }
    }

    /* 边界检验：每次出现左右各扩一字后频次更高 → 被切碎 */
    function fragmentRatio(w) {
      const f = freq.get(w) || 0;
      let cut = 0, total = 0;
      for (const run of runs) {
        let i = run.indexOf(w);
        while (i >= 0) {
          total++;
          const lc = i > 0 ? run[i - 1] : null;
          const rc = i + w.length < run.length ? run[i + w.length] : null;
          const growL = lc && (freq.get(lc + w) || 0) > f;
          const growR = rc && (freq.get(w + rc) || 0) > f;
          if (growL && growR) cut++;
          else if ((growL || growR) && w.length <= 3) cut++;
          i = run.indexOf(w, i + 1);
        }
      }
      return total ? cut / total : 1;
    }

    const cands = [];
    for (const [w, f] of freq) {
      if (f < minFreq || w.length < 2) continue;
      if (GENERIC.has(w) || VERBS.has(w)) continue;
      if (BAD_EDGE.has(w[0]) || BAD_EDGE.has(w[w.length - 1])) continue;
      if (HEAD_BAN.has(w[0]) || WEAK_HEAD.has(w[0])) continue;
      if ([...w].some((c) => BAD_INNER.has(c))) continue;
      if (HARD_PREFIX.some((pr) => w.startsWith(pr))) continue;
      const tailOk = NOUN_TAIL.has(w[w.length - 1]);
      if (!tailOk && !WHITE2.has(w)) continue;
      if (w.length === 2 && !WHITE2.has(w) && f < 4) continue;
      if (fragmentRatio(w) > 0.4) continue;
      cands.push([w, f]);
    }

    cands.sort((a, b) => (b[0].length * 10 + Math.min(b[1], 12)) - (a[0].length * 10 + Math.min(a[1], 12)));
    const kept = [];
    for (const [w, f] of cands) {
      if (kept.some(([kw]) => kw !== w && kw.includes(w))) continue;
      kept.push([w, f]);
      if (kept.length >= topk) break;
    }
    return kept.map(([w]) => w);
  }

  /* ---------------- 关键点 ---------------- */
  const LEAD_WORDS = ['主要', '常见的', '典型的', '例如', '比如', '如', '是指', '指的是', '定义为', '其', '它',
    '该', '这些', '所述', '第一', '第二', '第三'];
  const TAIL_WORDS = ['等等', '等', '两类', '三类', '四类', '几个', '多种', '两部分'];

  function keyPoints(reference, limit) {
    limit = limit || 6;
    const parts = String(reference || '')
      .split(/[、，,；;。]|以及|和|与|及|包括|包含|分为|有|即|其中/)
      .map((s) => s.trim())
      .map((s) => {
        let x = s;
        for (const w of LEAD_WORDS) if (x.startsWith(w)) x = x.slice(w.length);
        for (const w of TAIL_WORDS) if (x.endsWith(w)) x = x.slice(0, -w.length);
        return x.trim();
      })
      .filter((s) => s.length >= 2 && s.length <= 10 && !/[的了是]/.test(s));
    const out = [];
    for (const p of parts.sort((a, b) => b.length - a.length)) {
      if (out.some((o) => o === p || o.includes(p) || p.includes(o))) continue;
      out.push(p);
      if (out.length >= limit) break;
    }
    return out;
  }

  /* ---------------- 干扰项 ---------------- */
  function distractors(term, pool, k) {
    k = k || 3;
    const width = [...term].length;
    const bucket = (lo, hi) => pool.filter((w) => {
      const n = [...w].length;
      return w !== term && n >= lo && n <= hi && !w.includes(term) && !term.includes(w);
    });
    let out = bucket(width, width);
    if (out.length < k) out = out.concat(bucket(width - 1, width + 1).filter((w) => !out.includes(w)));
    if (out.length < k) out = out.concat(bucket(1, 99).filter((w) => !out.includes(w)));
    return out.slice(0, k);
  }

  /* ---------------- 出题 ---------------- */
  const DIFF = {
    easy: { lo: 16, hi: 52, minFreq: 3 },
    medium: { lo: 18, hi: 88, minFreq: 2 },
    hard: { lo: 22, hi: 120, minFreq: 1 },
  };

  function buildPaper(text, cfg, _noCap) {
    const seed = (cfg && cfg.seed) || 1;
    const rnd = mulberry32(seed);
    cfg = Object.assign({
      choice: { n: 5, score: 3 },
      blank: { n: 3, score: 2 },
      short: { n: 2, score: 6 },
      judge: { n: 0, score: 2 },
      difficulty: 'medium', title: '材料自测卷', duration: 30, passLine: 60,
    }, cfg || {});
    const D = DIFF[cfg.difficulty] || DIFF.medium;
    const terms = extractTerms(text, 80, D.minFreq);
    const pool = terms.length >= 8 ? terms : extractTerms(text, 120, 1);
    const sents = sentences(text);
    const poolSents = sents.filter((s) => s.length >= D.lo && s.length <= D.hi);

    const defSents = [];
    const plainSents = [];
    for (const s of poolSents) {
      (DEF_PRED.test(s) ? defSents : plainSents).push(s);
    }

    const qs = [];
    const used = new Set();
    const anyUse = (s) => qs.some((q) => q.source === s);
    const shuffle = (arr, R) => {
      const rand = R || rnd;
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    /* 一句话命中多个术语时取最长的 */
    function bestTerm(sent) {
      let best = null;
      for (const t of pool) {
        const pos = sent.indexOf(t);
        if (pos < 0) continue;
        if (pos <= 3 || pos > sent.length - t.length - 3) continue;
        if (!best || t.length > best.t.length) best = { t, pos };
      }
      return best;
    }

    /* ---- 单选 ---- */
    const choiceCand = [];
    for (const s of [...defSents, ...plainSents]) {
      if (anyUse(s)) continue;
      const b = bestTerm(s);
      if (!b) continue;
      const wrong = distractors(b.t, pool, 3);
      if (wrong.length < 3) continue;
      choiceCand.push({ s, t: b.t, wrong });
    }
    shuffle(choiceCand, rnd).slice(0, cfg.choice.n).forEach((c) => {
      if (anyUse(c.s)) return;
      const opts = shuffle([c.t, ...c.wrong], rnd);
      qs.push({
        id: makeId('q'), type: 'choice', score: Number(cfg.choice.score) || 3,
        stem: c.s.replace(c.t, '＿＿＿＿＿'),
        options: opts,
        answerIndex: opts.indexOf(c.t),
        answer: c.t,
        source: c.s,
        tag: '概念辨析',
        points: ['能在句中认出该术语的正确位置'],
      });
    });

    /* ---- 填空 ---- */
    const blankCand = [];
    for (const s of plainSents) {
      if (anyUse(s)) continue;
      const b = bestTerm(s);
      if (!b) continue;
      blankCand.push({ s, t: b.t });
    }
    shuffle(blankCand, rnd).slice(0, cfg.blank.n).forEach((c) => {
      if (anyUse(c.s)) return;
      qs.push({
        id: makeId('q'), type: 'blank', score: Number(cfg.blank.score) || 2,
        stem: c.s.replace(c.t, '＿＿＿＿＿'),
        answer: c.t,
        accept: [c.t],
        source: c.s,
        tag: '术语记忆',
      });
    });

    /* ---- 判断 ---- */
    const judgeCand = [];
    for (const s of [...defSents, ...plainSents]) {
      if (anyUse(s)) continue;
      const b = bestTerm(s);
      if (!b) continue;
      const others = pool.filter((t) => t !== b.t && [...t].length === [...b.t].length);
      const fake = others.length ? others[Math.floor(rnd() * others.length)] : null;
      judgeCand.push({ s, t: b.t, fake });
    }
    shuffle(judgeCand, rnd).slice(0, cfg.judge.n).forEach((c) => {
      if (anyUse(c.s)) return;
      const makeFalse = c.fake && rnd() < 0.5;
      const stem = makeFalse ? c.s.replace(c.t, c.fake) : c.s;
      qs.push({
        id: makeId('q'), type: 'judge', score: Number(cfg.judge.score) || 2,
        stem: stem,
        answer: makeFalse ? 'F' : 'T',
        explain: makeFalse
          ? `原句是「${c.t}」，这里换成了「${c.fake}」。`
          : '该陈述与材料一致。',
        source: c.s,
        tag: '正误判断',
      });
    });

    /* ---- 简答 ---- */
    const shortCand = [];
    for (const s of defSents) {
      if (anyUse(s)) continue;
      const m = s.match(DEF_PRED);
      if (!m) continue;
      const cut = m.index;
      const head = s.slice(0, cut).replace(/^[^，。；]*[。；]\s*/, '').trim();
      const subj = pool.filter((t) => t.length >= 3 && head.includes(t) && head.indexOf(t) <= 4)
        .sort((a, b) => b.length - a.length)[0];
      if (!subj) continue;
      const kps = keyPoints(s);
      if (kps.length < 2) continue;
      shortCand.push({ s, subj, kps });
    }
    shuffle(shortCand, rnd).slice(0, cfg.short.n).forEach((c) => {
      if (anyUse(c.s)) return;
      qs.push({
        id: makeId('q'), type: 'short', score: Number(cfg.short.score) || 6,
        stem: `请简述「${c.subj}」的含义，并说明材料中它的特点或作用。`,
        answer: c.s,
        keyPoints: c.kps,
        source: c.s,
        tag: '理解与应用',
      });
    });

    const totalScore = qs.reduce((a, q) => a + q.score, 0);
    const capacity = _noCap ? null : estimateCapacity(text, cfg);
    return {
      id: makeId('paper'),
      title: cfg.title || '材料自测卷',
      difficulty: cfg.difficulty,
      seed,
      duration: Number(cfg.duration) || 30,
      passLine: Number(cfg.passLine) || 60,
      questions: qs,
      totalScore,
      createdAt: Date.now(),
      shortfall: (() => {
        const actual = { choice: 0, blank: 0, short: 0, judge: 0 };
        qs.forEach((q) => { actual[q.type] = (actual[q.type] || 0) + 1; });
        return {
          choice: Math.max(0, cfg.choice.n - actual.choice),
          blank: Math.max(0, cfg.blank.n - actual.blank),
          short: Math.max(0, cfg.short.n - actual.short),
          judge: Math.max(0, (cfg.judge.n || 0) - actual.judge),
        };
      })(),
      meta: { terms: pool.length, sentences: sents.length },
    };
  }

  /* 材料能支撑多少道题（用于「题目不足」提示） */
  function estimateCapacity(text, cfg) {
    const probe = buildPaper(text, Object.assign({}, cfg, {
      choice: { n: 99, score: 3 }, blank: { n: 99, score: 2 },
      short: { n: 99, score: 6 }, judge: { n: 99, score: 2 },
    }), true);
    const by = { choice: 0, blank: 0, short: 0, judge: 0 };
    probe.questions.forEach((q) => { by[q.type] = (by[q.type] || 0) + 1; });
    return by;
  }

  /* ---------------- 质量检查 ---------------- */
  function validatePaper(paper) {
    const issues = [];
    const seen = new Map();
    (paper.questions || []).forEach((q, i) => {
      const key = norm(q.stem);
      if (seen.has(key)) issues.push({ level: 'warn', qid: q.id, msg: `第 ${i + 1} 题与第 ${seen.get(key) + 1} 题题干重复` });
      else seen.set(key, i);

      if (q.type === 'choice') {
        const opts = q.options || [];
        if (new Set(opts.map(norm)).size !== opts.length) issues.push({ level: 'error', qid: q.id, msg: `第 ${i + 1} 题有重复选项` });
        if (q.answerIndex < 0 || q.answerIndex >= opts.length) issues.push({ level: 'error', qid: q.id, msg: `第 ${i + 1} 题标准答案不在选项里` });
        if (opts.some((o) => !o)) issues.push({ level: 'error', qid: q.id, msg: `第 ${i + 1} 题有空选项` });
      }
      if ((q.type === 'blank' || q.type === 'short') && !q.answer) {
        issues.push({ level: 'error', qid: q.id, msg: `第 ${i + 1} 题缺少参考答案` });
      }
      if (!q.score || q.score <= 0) issues.push({ level: 'warn', qid: q.id, msg: `第 ${i + 1} 题分值为 0` });
    });
    const sum = (paper.questions || []).reduce((a, q) => a + (Number(q.score) || 0), 0);
    if (paper.totalScore && Math.abs(sum - paper.totalScore) > 0.001) {
      issues.push({ level: 'error', qid: null, msg: `题目分值合计 ${sum} 与试卷总分 ${paper.totalScore} 不一致` });
    }
    return { ok: !issues.some((x) => x.level === 'error'), issues, sum };
  }

  /* ---------------- 判分 ---------------- */
  function bigrams(s) {
    const t = norm(s);
    if (t.length < 2) return t ? [t] : [];
    const out = [];
    for (let i = 0; i + 2 <= t.length; i++) out.push(t.slice(i, i + 2));
    return out;
  }

  function similarity(a, b) {
    const A = bigrams(a), B = bigrams(b);
    if (!A.length || !B.length) return 0;
    const map = new Map();
    A.forEach((g) => map.set(g, (map.get(g) || 0) + 1));
    let hit = 0;
    B.forEach((g) => {
      const c = map.get(g) || 0;
      if (c > 0) { hit++; map.set(g, c - 1); }
    });
    return (2 * hit) / (A.length + B.length);
  }

  function gradeBlank(user, q) {
    const u = norm(user);
    const ref = norm(q.answer);
    if (!u) return { score: 0, verdict: 'wrong', feedback: '未作答。' };
    if (u === ref) return { score: q.score, verdict: 'correct', feedback: '与参考答案一致。' };
    if (u.includes(ref) || ref.includes(u)) return { score: q.score, verdict: 'correct', feedback: '包含参考答案，按满分计。' };
    const sim = similarity(u, ref);
    if (sim >= 0.75) return { score: round(q.score * 0.6), verdict: 'partial', feedback: `写法接近参考答案（相似度 ${Math.round(sim * 100)}%），给 60%。` };
    if (sim >= 0.5) return { score: round(q.score * 0.3), verdict: 'partial', feedback: `只对了一部分（相似度 ${Math.round(sim * 100)}%），给 30%。` };
    return { score: 0, verdict: 'wrong', feedback: `参考答案是「${q.answer}」。` };
  }

  function gradeShort(user, q) {
    const u = norm(user);
    if (!u) return { score: 0, verdict: 'wrong', feedback: '未作答。', hits: [], misses: q.keyPoints || [] };
    const kps = q.keyPoints || [];
    const hits = kps.filter((k) => u.includes(norm(k)));
    const misses = kps.filter((k) => !hits.includes(k));
    const coverage = kps.length ? hits.length / kps.length : 0;
    const sem = similarity(user, q.answer);
    let raw = 0.72 * coverage + 0.28 * sem;
    const minLen = Math.max(6, norm(q.answer).length * 0.25);
    if (u.length < minLen) raw *= 0.65;
    const score = round(q.score * raw);
    const share = score / q.score;
    const verdict = share >= 0.85 ? 'correct' : share >= 0.4 ? 'partial' : 'wrong';
    let feedback;
    if (!hits.length && !sem) feedback = '没有命中评分要点，也未与参考答案形成有效表述。';
    else {
      feedback = `命中 ${hits.length}/${kps.length} 个要点，内容相似度 ${Math.round(sem * 100)}%。`;
      if (misses.length) feedback += `遗漏：${misses.slice(0, 3).join('、')}。`;
      if (u.length < minLen) feedback += ' 作答过短，按规则做了折扣。';
    }
    return { score, verdict, feedback, hits, misses };
  }

  const round = (x) => Math.round(x * 2) / 2;

  function gradePaper(paper, answers) {
    const items = [];
    const byType = {};
    let score = 0, full = 0;
    const answered = (qid) => {
      const a = answers[qid];
      if (a == null) return null;
      if (typeof a === 'string') return a.trim() || null;
      return a;
    };
    for (const q of paper.questions) {
      const a = answered(q.id);
      const bt = byType[q.type] || (byType[q.type] = { score: 0, full: 0, count: 0 });
      bt.full += q.score; bt.count++;
      let r;
      if (q.type === 'choice') {
        if (typeof a === 'number') {
          r = a === q.answerIndex
            ? { score: q.score, verdict: 'correct', feedback: '答案正确。' }
            : { score: 0, verdict: 'wrong', feedback: `正确答案是「${q.answer}」，你选的是「${q.options[a] || '—'}」。` };
        } else {
          r = { score: 0, verdict: 'wrong', feedback: `未作答。正确答案是「${q.answer}」。` };
        }
        r.user = typeof a === 'number' ? q.options[a] : '';
        r.ref = q.answer;
      } else if (q.type === 'judge') {
        const u = a === 'T' || a === 'F' ? a : null;
        r = u === q.answer
          ? { score: q.score, verdict: 'correct', feedback: q.explain || '判断正确。' }
          : { score: 0, verdict: 'wrong', feedback: `正确答案是「${q.answer === 'T' ? '正确' : '错误'}」。${q.explain || ''}` };
        r.user = u === 'T' ? '正确' : u === 'F' ? '错误' : '';
        r.ref = q.answer === 'T' ? '正确' : '错误';
      } else if (q.type === 'blank') {
        r = gradeBlank(typeof a === 'string' ? a : '', q);
        r.user = typeof a === 'string' ? a : '';
        r.ref = q.answer;
      } else {
        r = gradeShort(typeof a === 'string' ? a : '', q);
        r.user = typeof a === 'string' ? a : '';
        r.ref = q.answer;
      }
      score += r.score; full += q.score; bt.score += r.score;
      items.push(Object.assign({ qid: q.id, type: q.type, stem: q.stem, full: q.score }, r));
    }
    const ratio = full ? score / full : 0;
    const level = ratio >= 0.85 ? '优秀' : ratio >= 0.7 ? '良好' : ratio >= 0.6 ? '合格' : '待加强';
    const comment = ratio >= 0.85 ? '掌握得很稳，可以把时间放到新章节。'
      : ratio >= 0.6 ? '基础在，错的集中在少数几个点上，按下面列出的遗漏点回看原文。'
        : '建议先回到材料，把定义和分类重新梳理一遍，再做一遍。';
    const wrongCount = items.filter((i) => i.verdict !== 'correct').length;
    return { score, full, ratio, level, comment, items, byType, wrongCount, traceable: true };
  }

  root.Engine = {
    esc, norm, sentences, stats, extractTerms, keyPoints, distractors,
    buildPaper, estimateCapacity, validatePaper, gradePaper, gradeBlank, gradeShort,
    similarity, round, makeId,
    DIFF, GENERIC, WHITE2, NOUN_TAIL,
  };
})(typeof window !== 'undefined' ? window : globalThis);
