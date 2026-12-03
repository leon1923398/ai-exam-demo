/* 智考 Demo · 纯前端版
   出题与判分沿用本地规则算法（移植自 Python 引擎），无模型调用。 */

/* ============ 内置样例 ============ */
const SAMPLES = {
  '计算机网络': `计算机网络体系结构与传输层

计算机网络是指将地理位置不同的、具有独立功能的多台计算机通过通信线路连接起来，在网络协议和网络操作系统的管理下，实现资源共享和信息传递的计算机系统。计算机网络的基本功能包括数据通信、资源共享、分布式处理和负载均衡。

目前最通用的是 OSI 七层参考模型，自上而下依次为应用层、表示层、会话层、传输层、网络层、数据链路层和物理层。在实际工程中更常用的是 TCP/IP 四层模型，它把会话层和表示层合并进应用层，把数据链路层和物理层合并为网络接口层。分层设计的核心价值是让每一层只需要关心自己的职责，层与层之间通过接口约定交互，任何一层的实现变化都不会影响其他层。

应用层是用户与网络的界面，它为用户的应用程序提供网络服务。常见的应用层协议有 HTTP 协议、DNS 协议、SMTP 协议和 FTP 协议。HTTP 协议是超文本传输协议，它采用请求与响应的工作方式，默认端口是 80。DNS 协议负责把域名解析成 IP 地址。SMTP 协议用于电子邮件的发送。FTP 协议用于文件传输。

传输层是整个体系结构中最关键的一层，它为两台主机的应用进程之间提供端到端的逻辑通信。传输层使用端口号来区分不同的应用进程，端口号长度为 16 位，取值范围是 0 到 65535。传输层的两大代表协议是 TCP 和 UDP，TCP 是面向连接的可靠传输协议，UDP 是无连接的不可靠传输协议。

网络层负责把数据包从源主机送到目的主机，它的核心设备是路由器。网络层的主要协议是 IP 协议。IP 地址是网络层用来标识主机的逻辑地址，IPv4 地址长度为 32 位，通常写成点分十进制。IPv6 地址长度为 128 位，解决了 IPv4 地址枯竭的问题。

数据链路层负责相邻节点之间的数据传输，它的核心设备是交换机和网桥。常见的以太网帧使用 MAC 地址作为硬件地址，MAC 地址长度为 48 位，通常写成 12 位十六进制数。数据链路层还要完成差错检测，常用的检测方法是循环冗余校验。

物理层负责在物理介质上传输比特流，它规定了接口的机械特性、电气特性、功能特性和规程特性。物理层的传输介质包括双绞线、同轴电缆、光纤和无线信道。

网络性能的主要指标包括带宽、时延、吞吐量和丢包率。带宽是指单位时间内可以传输的最大数据量，单位是比特每秒。时延是指数据从源主机传送到目的主机所需要的时间，它包括发送时延、传播时延、处理时延和排队时延。吞吐量是指单位时间内实际通过网络的比特数。丢包率是指在传输过程中丢失的数据包占总发送数据包的比例。

网络安全的基本目标是保证信息的机密性、完整性和可用性。常见的网络攻击包括窃听、篡改、伪造和拒绝服务攻击。防火墙部署在网络边界，通过访问控制策略过滤进出网络的数据包，分为包过滤防火墙和应用层代理防火墙两类。加密技术是保证机密性的主要手段，它分为对称加密和非对称加密两种。`,

  '操作系统': `操作系统原理精要

操作系统是管理计算机硬件与软件资源的系统软件，它为用户和应用程序提供运行环境。操作系统的基本功能包括处理器管理、存储器管理、设备管理和文件管理。

进程是系统进行资源分配和调度的基本单位。进程与程序的区别在于，程序是静态的指令集合，进程是动态的执行过程。进程有三种基本状态，分别是就绪状态、运行状态和阻塞状态，这三种状态之间可以相互转换。

线程是进程内部的一个执行单元，它是处理器调度的基本单位。一个进程可以包含多个线程，这些线程共享进程的地址空间和资源。引入线程的目的是减少程序并发执行时的时空开销。

死锁是指两个或多个进程在执行过程中因争夺资源而造成的一种互相等待的现象。产生死锁的四个必要条件是互斥条件、请求与保持条件、不可剥夺条件和循环等待条件。处理死锁的策略包括预防死锁、避免死锁、检测死锁和解除死锁。

进程调度算法主要有先来先服务算法、短作业优先算法、时间片轮转算法和优先级调度算法。时间片轮转调度算法主要用于分时系统，它把处理器时间划分成固定长度的时间片，按顺序轮流分配给各个就绪进程。优先级调度算法按照进程的优先级高低分配处理器，优先级高的进程先执行。短作业优先算法可以让平均等待时间最短，但可能导致长作业饥饿。

存储器管理的主要任务是为多道程序提供良好的运行环境，提高存储器的利用率。分页存储管理把逻辑地址空间划分成大小相等的页，把物理内存划分成同样大小的块，通过页表完成逻辑地址到物理地址的转换。分段存储管理按照程序的逻辑结构划分地址空间，段的大小可以不同。段页式存储管理把分页和分段结合起来，先分段再分页。

虚拟存储器是指在物理内存之外，借助外存扩大逻辑内存容量的技术。虚拟存储器的实现依赖于程序的局部性原理。页面置换算法主要有最佳置换算法、先进先出置换算法和最近最久未使用置换算法。最佳置换算法置换以后不再访问或者最长时间内不再访问的页面，它的缺页率最低，但无法真正实现，只能作为评价其他算法的标准。

文件系统是操作系统中负责管理和存储文件信息的子系统。文件的逻辑结构分为有结构文件和无结构文件。文件目录的作用是实现按名存取。常见的目录结构有单级目录、两级目录和树形目录。

设备管理的主要任务是完成用户提出的输入输出请求，提高设备的利用率和系统的并行性。输入输出控制方式主要有程序查询方式、中断方式和直接存储器访问方式。在程序查询方式中，处理器与输入输出设备之间的数据传送是完全串行的。中断方式下，设备完成传输后向处理器发出中断请求。直接存储器访问方式允许设备与内存之间直接传送数据，不需要处理器干预。`,
};

/* ============ 词典与规则 ============ */
const BAD_EDGE = new Set('的了着过把被让使对向从与和或而且并则其之在是以称来为于由当就都也还又再才只仅更很最太非常已将要会能可何怎哪谁啥这那此该各每某另用行责'.split(''));
const BAD_INNER = new Set('的了着过把被让使对向从与和或而且并则其之吗呢吧啊呀来'.split(''));
const VERBS = new Set(['采用','使用','通过','进行','保证','实现','包括','包含','传输','连接','加密','支持','提供','完成','分配','管理','调度','转换','保存','执行','处理','操作','控制','提高','降低','减少','增加','解决','导致','需要','要求','允许','禁止','决定','选择','设计','构造','建立','记录','描述','表示','说明','划分','组成','合并','区分','标识','解析','访问','发送','接收','检测','校验','过滤','部署','扩展','检查','评价','依赖','解决','存在','属于','称为','叫做','分为','得到','取得','产生','造成','引起','构成','形成']);
const HARD_PREFIX = ['进行','采用','使用','通过','可以','不能','没有','不是','如果','因为','所以','以及','并且','而且','但是','由于','对于','关于','按照','根据'];
const GENERIC = new Set(['特性', '性质', '作用', '含义', '概念', '特点', '内容', '方面', '方式', '情况', '问题', '部分', '时期', '时候', '过程','系统','设计','模型','接口','单位','方法','技术','过程','情况','问题','内容','部分','方面','方式','作用','特点','含义','概念','功能','结构','管理','程序','算法','地址','设备','请求','外部','事件','数据','时间','空间','信息','资源','长度','处理','操作','关系','状态','规则','标准','类型','文件','端口','质量','效率','性能','速度','数量','顺序','次序','行为','工作','运行','实现','控制','分配','调度','转换','保存','执行','基本','主要','常见','相关','不同','相同','一定','任何','其他','所有','每个','整个','全部','各种','多种','一般','通常','实际','具体','重要','关键','核心','必要','可能','必须','应该']);
const WEAK_HEAD = new Set('器间储帧址页码符块段级率量额数值'.split(''));
const DEF_PRED = /是指|指的是|定义为|是指一种|称为|叫做|又称|简称|包括|包含|由.{0,12}组成|分为|可分为|属于|表示|意味着|即为/;
const RIGHT_OK = '是的为在有、，。；：和与及等或从由跟中上层级类者性化';

const DIFF = {
  easy:   { lo: 18, hi: 58,  minFreq: 3 },
  medium: { lo: 18, hi: 88,  minFreq: 2 },
  hard:   { lo: 22, hi: 120, minFreq: 1 },
};

/* ============ 工具 ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg) {
  const w = $('#toast');
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  w.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

const isCN = (c) => /[\u4e00-\u9fa5]/.test(c);

function sentences(text) {
  return text.replace(/\r/g, '')
    .split(/(?<=[。！？；\n])/)
    .map((s) => s.replace(/^[\s\d.、．)）]+/, '').trim())
    .filter((s) => s.length >= 8 && /[\u4e00-\u9fa5]/.test(s));
}

function stats(text) {
  const cn = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  return { chars: text.length, cn, sents: sentences(text).length };
}

/* 术语抽取：n-gram + 名词性后缀白名单 + 边界检验 */
const HEAD_BAN = new Set('指据按由从在把被使让给对与和并而即且则也就都还又再更很最'.split(''));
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

function extractTerms(text, topk = 80, minFreq = 2) {
  const runs = text.match(/[\u4e00-\u9fa5]{2,60}/g) || [];
  const freq = new Map();
  for (const run of runs) {
    for (let n = 2; n <= 8; n++) {
      for (let i = 0; i + n <= run.length; i++) {
        const w = run.slice(i, i + n);
        freq.set(w, (freq.get(w) || 0) + 1);
      }
    }
  }

  /* 边界检验：每次出现，左右扩一字后频次更高就是被切碎的 */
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
    /* 名词性：尾字在白名单，或者是已知的双字基础词 */
    const tailOk = NOUN_TAIL.has(w[w.length - 1]);
    if (!tailOk && !WHITE2.has(w)) continue;
    if (w.length === 2 && !WHITE2.has(w) && f < 4) continue;
    if (fragmentRatio(w) > 0.4) continue;
    cands.push([w, f]);
  }

  /* 长词优先；被更长词包含的直接丢 */
  cands.sort((a, b) => (b[0].length * 10 + Math.min(b[1], 12)) - (a[0].length * 10 + Math.min(a[1], 12)));
  const kept = [];
  for (const [w, f] of cands) {
    if (kept.some(([kw]) => kw !== w && kw.includes(w))) continue;
    kept.push([w, f]);
    if (kept.length >= topk) break;
  }
  return kept.map(([w]) => w);
}

/* 关键点：按标点/连词切，去引导词与重叠 */
function keyPoints(ref, limit = 6) {
  const parts = ref
    .split(/[、，,；;。：:]|以及|和|与|及|包括|包含|分为|有|即|其中/)
    .map((s) => s.trim()
      .replace(/^(主要|常见的|典型的|例如|比如|如|是指|指的是|定义为|其|它|该|这些|所述)/, '')
      .replace(/(等等|等|两类|三类|四类|几个|多种|两部分)$/, '')
      .trim())
    .filter((s) => s.length >= 2 && s.length <= 12 && !/[的了是]/.test(s));
  const out = [];
  for (const p of [...new Set(parts)].sort((a, b) => b.length - a.length)) {
    if (!out.some((q) => p.includes(q) || q.includes(p))) out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

const norm = (s) => String(s || '')
  .replace(/[\s\u3000]/g, '')
  .replace(/[，。；：、！？（）()【】\[\]"'“”‘’·,.;:!?\-—]/g, '')
  .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
  .toLowerCase();

function similarity(a, b) {
  const A = norm(a), B = norm(b);
  if (!A || !B) return 0;
  if (A === B) return 1;
  const grams = (s) => { const m = new Set(); for (let i = 0; i < s.length - 1; i++) m.add(s.slice(i, i + 2)); return m; };
  const ga = grams(A), gb = grams(B);
  let hit = 0;
  for (const g of ga) if (gb.has(g)) hit++;
  return (2 * hit) / (ga.size + gb.size || 1);
}

/* ============ 出题 ============ */
function makeQuestionId() { return 'q' + Math.random().toString(36).slice(2, 9); }

function distractors(term, pool, k = 3) {
  const byLen = (d) => pool.filter((p) => p !== term && !p.includes(term) && !term.includes(p) && Math.abs(p.length - term.length) <= d);
  let cands = byLen(0);
  for (const d of [1, 2, 3]) {
    if (cands.length >= k) break;
    cands = [...new Set([...cands, ...byLen(d)])];
  }
  for (let i = cands.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cands[i], cands[j]] = [cands[j], cands[i]];
  }
  return cands.slice(0, k);
}

function buildPaper(text, cfg) {
  const diff = DIFF[cfg.difficulty] || DIFF.medium;
  const sents = sentences(text).filter((s) => s.length >= diff.lo && s.length <= diff.hi);
  const terms = extractTerms(text, 80, diff.minFreq);
  const pool = extractTerms(text, 200, 1);
  const used = new Set();
  const qs = [];

  const defSents = sents.filter((s) => DEF_PRED.test(s));
  const plainSents = sents.filter((s) => !DEF_PRED.test(s));

  /* 单选题：从含术语的句子里挖空 */
  /* 一句话里若有多个术语命中，取最长的那个——避免把「应用层代理防火墙」切成「应用层」 */
  function bestTerm(sent) {
    let best = null;
    for (const t of terms) {
      const pos = sent.indexOf(t);
      if (pos < 0) continue;
      if (pos <= 3 || pos > sent.length - t.length - 3) continue;
      if (!best || t.length > best.t.length) best = { t, pos };
    }
    return best;
  }

  const choiceCand = [];
  for (const s of [...defSents, ...plainSents]) {
    if (used.has(s)) continue;
    const b = bestTerm(s);
    if (!b) continue;
    const wrong = distractors(b.t, pool, 3);
    if (wrong.length < 3) continue;
    choiceCand.push({ s, t: b.t, wrong });
  }

  /* 填空题：句中段挖空 */
  const blankCand = [];
  for (const s of plainSents) {
    if (anyUse(s)) continue;
    const b = bestTerm(s);
    if (!b) continue;
    blankCand.push({ s, t: b.t });
  }

  /* 简答题：定义句主语 + 谓语 */
  const shortCand = [];
  for (const s of defSents) {
    if (anyUse(s)) continue;
    const m = s.match(DEF_PRED);
    if (!m) continue;
    const cut = m.index;
    const head = s.slice(0, cut).replace(/^[^，。；]*[。；]\s*/, '').trim();
    /* 主语必须开在句首附近：只要求 head 含术语会让「目前最通用的…」这种句子被误配 */
    const subj = terms.filter((t) => t.length >= 3 && head.includes(t) && head.indexOf(t) <= 4)
      .sort((a, b) => b.length - a.length)[0];
    if (!subj) continue;
    const kps = keyPoints(s);
    if (kps.length < 2) continue;
    shortCand.push({ s, subj, kps });
  }

  function anyUse(s) {
    return qs.some((q) => q.stem.includes(s.slice(0, 12)) || q.source === s);
  }

  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  shuffle(choiceCand).slice(0, cfg.choice).forEach((c) => {
    if (used.has(c.s)) return;
    used.add(c.s);
    const opts = shuffle([c.t, ...c.wrong]);
    qs.push({
      id: makeQuestionId(), type: 'choice', score: 3,
      stem: c.s.replace(c.t, '＿＿＿＿＿'),
      options: opts,
      answerIndex: opts.indexOf(c.t),
      answer: c.t,
      source: c.s,
      tag: '概念',
    });
  });

  shuffle(blankCand).slice(0, cfg.blank).forEach((c) => {
    if (used.has(c.s)) return;
    used.add(c.s);
    qs.push({
      id: makeQuestionId(), type: 'blank', score: 2,
      stem: c.s.replace(c.t, '＿＿＿＿＿'),
      answer: c.t,
      source: c.s,
      tag: '术语记忆',
    });
  });

  shuffle(shortCand).slice(0, cfg.short).forEach((c) => {
    if (used.has(c.s)) return;
    used.add(c.s);
    qs.push({
      id: makeQuestionId(), type: 'short', score: 6,
      stem: `请简述「${c.subj}」的含义，并说明材料中它的特点或作用。`,
      answer: c.s,
      keyPoints: c.kps,
      source: c.s,
      tag: '理解与应用',
    });
  });

  const shortfall = {
    choice: Math.max(0, cfg.choice - qs.filter((q) => q.type === 'choice').length),
    blank: Math.max(0, cfg.blank - qs.filter((q) => q.type === 'blank').length),
    short: Math.max(0, cfg.short - qs.filter((q) => q.type === 'short').length),
  };

  return {
    title: cfg.title || '材料自测卷',
    difficulty: cfg.difficulty,
    questions: qs,
    totalScore: qs.reduce((a, q) => a + q.score, 0),
    shortfall,
  };
}

/* ============ 判分 ============ */
function gradePaper(paper, answers) {
  const items = [];
  let score = 0, full = 0;
  const byType = {};

  for (const q of paper.questions) {
    const mine = answers[q.id] ?? '';
    let got = 0, verdict = 'wrong', feedback = '', hit = [], miss = [];

    if (q.type === 'choice') {
      const ok = Number(mine) === q.answerIndex;
      got = ok ? q.score : 0;
      verdict = ok ? 'correct' : (mine === '' || mine == null ? 'blank' : 'wrong');
      feedback = ok ? '答案正确。'
        : (verdict === 'blank' ? `正确答案是「${q.answer}」，这题没作答。`
          : `正确答案是「${q.answer}」，你选的是「${q.options[Number(mine)] ?? '未作答'}」。`);
    } else if (q.type === 'blank') {
      const a = norm(mine), b = norm(q.answer);
      if (!a) { got = 0; verdict = 'blank'; feedback = '未作答。'; }
      else if (a === b) { got = q.score; verdict = 'correct'; feedback = '答案正确。'; }
      else if (a.includes(b) || b.includes(a)) { got = Math.round(q.score * 0.92 * 2) / 2; verdict = 'partial'; feedback = `与参考答案「${q.answer}」接近，按包含关系给分。`; }
      else {
        const sim = similarity(a, b);
        if (sim >= 0.75) { got = Math.round(q.score * 0.6 * 2) / 2; verdict = 'partial'; feedback = `与参考答案相似度 ${Math.round(sim * 100)}%，按部分分计。`; }
        else if (sim >= 0.5) { got = Math.round(q.score * 0.3 * 2) / 2; verdict = 'partial'; feedback = `与参考答案相似度 ${Math.round(sim * 100)}%，给少量分。`; }
        else { got = 0; verdict = 'wrong'; feedback = `参考答案是「${q.answer}」。`; }
      }
    } else {
      const kps = q.keyPoints || keyPoints(q.answer);
      const mineN = norm(mine);
      hit = kps.filter((k) => mineN.includes(norm(k)) || similarity(k, mine) >= 0.62);
      miss = kps.filter((k) => !hit.includes(k));
      const coverage = kps.length ? hit.length / kps.length : 0;
      const sem = similarity(mine, q.answer);
      let raw = 0.72 * coverage + 0.28 * sem;
      if (mineN.length < Math.max(6, norm(q.answer).length * 0.25)) raw *= 0.65;
      got = Math.round(q.score * raw * 2) / 2;
      if (!mineN) { got = 0; verdict = 'blank'; feedback = '未作答。'; }
      else if (got >= q.score * 0.85) { verdict = 'correct'; feedback = '要点覆盖完整。'; }
      else if (got > 0) { verdict = 'partial'; feedback = `要点不全：命中 ${hit.length}/${kps.length} 个要点，内容相似度 ${Math.round(sem * 100)}%。${miss.length ? '遗漏要点：' + miss.join('、') + '。' : ''}`; }
      else { verdict = 'wrong'; feedback = '没有命中关键要点，参考下面的评分点。'; }
    }

    score += got; full += q.score;
    const t = byType[q.type] || (byType[q.type] = { n: 0, score: 0, full: 0 });
    t.n++; t.score += got; t.full += q.score;
    items.push({ ...q, mine, got, verdict, feedback, hit, miss });
  }

  const ratio = full ? Math.round((score / full) * 1000) / 10 : 0;
  const level = ratio >= 85 ? '优秀' : ratio >= 70 ? '良好' : ratio >= 60 ? '及格' : '待加强';
  const comment = ratio >= 85 ? '掌握扎实，可以推进新章节。'
    : ratio >= 70 ? '主干清楚，把错题的知识点再过一遍。'
    : ratio >= 60 ? '基本框架在，细节和术语还需要夯实。'
    : '建议先回到材料，把定义和分类重新梳理一遍。';
  return { score, full, ratio, level, comment, items, byType };
}

/* ============ 状态与流程 ============ */
const S = {
  doc: null,
  counts: { choice: 5, blank: 3, short: 2 },
  difficulty: 'medium',
  paper: null,
  answers: {},
  result: null,
  startedAt: 0,
  timer: null,
};

function show(step) {
  for (const n of [1, 2, 3, 4]) $('#v' + n).classList.toggle('hide', n !== step);
  $$('.stp').forEach((b) => {
    const n = Number(b.dataset.step);
    b.classList.toggle('on', n === step);
    b.classList.toggle('done', n < step);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* --- 1 素材 --- */
function renderSamples() {
  $('#samples').innerHTML = Object.keys(SAMPLES).map((k) =>
    `<button class="sm-item" data-k="${esc(k)}">
      <svg viewBox="0 0 24 24" width="17" height="17" style="color:var(--muted);flex:none"><path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4"/></svg>
      <span><b>${esc(k)}</b><br><span>内置样例材料</span></span>
      <span class="spacer"></span><span class="small" style="color:var(--brand)">载入 →</span>
    </button>`).join('');
  $$('.sm-item').forEach((b) => b.onclick = () => loadDoc(b.dataset.k, SAMPLES[b.dataset.k]));
}

function loadDoc(name, text) {
  S.doc = { name, text };
  const st = stats(text);
  const terms = extractTerms(text, 60, 2);
  $('#doc-name').textContent = name;
  $('#s-chars').textContent = st.chars;
  $('#s-cn').textContent = st.cn;
  $('#s-sent').textContent = st.sents;
  $('#s-term').textContent = terms.length;
  $('#preview').textContent = text.slice(0, 260) + '……';
  $('#to-2').disabled = false;
  toast(`已载入「${name}」`);
}

$('#drop').onclick = () => $('#file').click();
$('#file').onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const text = await f.text();
  if (!text.trim()) return toast('这个文件里没读到文字');
  loadDoc(f.name.replace(/\.[^.]+$/, ''), text);
  e.target.value = '';
};
['dragover', 'dragenter'].forEach((ev) => $('#drop').addEventListener(ev, (e) => { e.preventDefault(); $('#drop').classList.add('hot'); }));
['dragleave', 'drop'].forEach((ev) => $('#drop').addEventListener(ev, () => $('#drop').classList.remove('hot')));
$('#drop').addEventListener('drop', async (e) => {
  e.preventDefault();
  const f = e.dataTransfer.files[0];
  if (!f) return;
  const text = await f.text();
  if (!text.trim()) return toast('这个文件里没读到文字');
  loadDoc(f.name.replace(/\.[^.]+$/, ''), text);
});
$('#use-paste').onclick = () => {
  const t = $('#paste').value.trim();
  if (t.length < 120) return toast('材料太短了，至少 120 字');
  loadDoc('粘贴的内容', t);
};
$('#to-2').onclick = () => { show(2); };

/* --- 2 设置 --- */
$$('[data-inc]').forEach((b) => b.onclick = () => {
  const k = b.dataset.inc;
  S.counts[k] = Math.min(20, S.counts[k] + 1);
  $('#n-' + k).textContent = S.counts[k];
});
$$('[data-dec]').forEach((b) => b.onclick = () => {
  const k = b.dataset.dec;
  S.counts[k] = Math.max(0, S.counts[k] - 1);
  $('#n-' + k).textContent = S.counts[k];
});
$$('#diff .seg').forEach((b) => b.onclick = () => {
  $$('#diff .seg').forEach((x) => x.classList.toggle('on', x === b));
  S.difficulty = b.dataset.d;
});
$('#back-1').onclick = () => show(1);

$('#to-3').onclick = () => {
  const total = S.counts.choice + S.counts.blank + S.counts.short;
  if (!total) return toast('至少选一种题型');
  const paper = buildPaper(S.doc.text, { ...S.counts, difficulty: S.difficulty, title: $('#title').value.trim() || '材料自测卷' });
  if (!paper.questions.length) return toast('这份材料出不了题，换一份或降低难度试试');
  const missed = Object.entries(paper.shortfall).filter(([, v]) => v > 0);
  if (missed.length) {
    const names = { choice: '单选', blank: '填空', short: '简答' };
    toast(`少出 ${missed.map(([k, v]) => names[k] + v + ' 道').join('、')}，材料里可用的句子不够`);
  }
  S.paper = paper;
  S.answers = {};
  startExam();
};

/* --- 3 作答 --- */
function startExam() {
  const p = S.paper;
  $('#ex-title').textContent = p.title;
  const distName = { easy: '简单', medium: '中等', hard: '困难' }[p.difficulty] || '中等';
  $('#ex-meta').textContent = `共 ${p.questions.length} 题 · 满分 ${p.totalScore} 分 · 难度 ${distName}`;
  $('#qs').innerHTML = p.questions.map((q, i) => {
    const head = `<h3><span class="no">${i + 1}</span>
      <span class="chip">${{ choice: '单选题', blank: '填空题', short: '简答题' }[q.type]}</span>
      <span class="chip">${q.tag || ''}</span><span class="spacer"></span>
      <span class="small muted">${q.score} 分</span></h3>`;
    const stem = `<div class="stem">${esc(q.stem).replace(/＿{2,}/g, '<span class="blankmark"></span>')}</div>`;
    if (q.type === 'choice') {
      return `<div class="q" data-q="${q.id}">${head}${stem}
        ${q.options.map((o, k) => `<div class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span>${esc(o)}</span></div>`).join('')}
      </div>`;
    }
    if (q.type === 'blank') {
      return `<div class="q" data-q="${q.id}">${head}${stem}
        <input class="blank" placeholder="在此填写答案" data-fill="${q.id}"></div>`;
    }
    return `<div class="q" data-q="${q.id}">${head}${stem}
      <textarea class="sol" placeholder="按要点作答，判分会按关键点覆盖给分" data-fill="${q.id}"></textarea></div>`;
  }).join('');

  $$('.q .opt').forEach((el) => el.onclick = () => {
    const box = el.closest('.q');
    $$('.opt', box).forEach((x) => x.classList.toggle('on', x === el));
    S.answers[box.dataset.q] = Number(el.dataset.k);
    updateProgress();
  });
  $$('[data-fill]').forEach((el) => el.oninput = () => {
    S.answers[el.dataset.fill] = el.value;
    updateProgress();
  });

  S.startedAt = Date.now();
  clearInterval(S.timer);
  S.timer = setInterval(() => {
    const s = Math.floor((Date.now() - S.startedAt) / 1000);
    $('#clock').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, 500);
  updateProgress();
  show(3);
}

function updateProgress() {
  const total = S.paper.questions.length;
  const done = S.paper.questions.filter((q) => {
    const v = S.answers[q.id];
    return v !== undefined && v !== '' && v !== null;
  }).length;
  $('#progress').textContent = `已答 ${done} / ${total}`;
  const left = total - done;
  $('#left-hint').textContent = left ? `还有 ${left} 题没作答` : '都答完了，可以交卷';
}

$('#back-2').onclick = () => { clearInterval(S.timer); show(2); };

$('#submit').onclick = () => {
  clearInterval(S.timer);
  S.result = gradePaper(S.paper, S.answers);
  renderResult();
  show(4);
};

/* --- 4 结果 --- */
function renderResult() {
  const r = S.result;
  $('#r-score').textContent = r.score;
  $('#r-full').textContent = `/ ${r.full}`;
  $('#r-level').textContent = r.level;
  $('#r-ratio').textContent = `得分率 ${r.ratio}% · ${r.comment}`;
  $('#r-sub').textContent = `${S.paper.title} · 共 ${r.items.length} 题 · 满分 ${r.full} 分`;

  const C = 2 * Math.PI * 42;
  const fg = $('#ring-fg');
  fg.setAttribute('stroke-dasharray', `${(C * r.ratio / 100).toFixed(1)} ${C.toFixed(1)}`);
  fg.setAttribute('stroke', r.ratio >= 70 ? '#2b7a5e' : r.ratio >= 60 ? '#a9761d' : '#b0423d');

  const names = { choice: '单选', blank: '填空', short: '简答' };
  const wrongN = r.items.filter((i) => i.verdict === 'wrong' || i.verdict === 'blank').length;
  $('#r-chips').innerHTML = Object.entries(r.byType).map(([k, v]) =>
    `<span class="chip">${names[k]} ${v.score}/${v.full}</span>`).join('')
    + `<span class="chip bad">错题 ${wrongN} 道</span>`;

  $('#items').innerHTML = r.items.map((it, i) => {
    const cls = it.verdict === 'correct' ? 'ok' : it.verdict === 'partial' ? 'partial' : 'wrong';
    const head = `<h3><span class="no" style="width:22px;height:22px;border-radius:6px;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center;font-size:12px">${i + 1}</span>
      <span class="chip">${{ choice: '单选题', blank: '填空题', short: '简答题' }[it.type]}</span>
      <span class="chip">${esc(it.tag || '')}</span>
      <span class="spacer"></span>
      <span class="chip ${cls === 'ok' ? 'ok' : cls === 'partial' ? 'warn' : 'bad'}">${it.got} / ${it.score}</span></h3>`;
    const stem = `<div class="stem" style="font-size:14px">${esc(it.stem).replace(/＿{2,}/g, '<span class="blankmark"></span>')}</div>`;

    let body = '';
    if (it.type === 'choice') {
      body = `<div class="ans"><div><div class="k">你的选择</div>
        <div class="${it.verdict === 'correct' ? 'ok-a' : 'bad-a'}">${esc(it.options[Number(it.mine)] ?? '未作答')}</div></div>
        <div><div class="k">正确答案</div><div class="ok-a">${esc(it.answer)}</div></div></div>`;
    } else if (it.type === 'blank') {
      body = `<div class="ans"><div><div class="k">你的答案</div>
        <div class="${it.verdict === 'correct' ? 'ok-a' : 'bad-a'}">${esc(it.mine || '（未作答）')}</div></div>
        <div><div class="k">参考答案</div><div class="ok-a">${esc(it.answer)}</div></div></div>`;
    } else {
      const kps = it.keyPoints || [];
      body = `<div class="ans" style="grid-template-columns:1fr"><div><div class="k">你的作答</div>
        <div style="white-space:pre-wrap">${esc(it.mine || '（未作答）')}</div></div></div>
        <div class="ans" style="grid-template-columns:1fr"><div><div class="k">参考答案</div>
        <div class="muted" style="white-space:pre-wrap">${esc(it.answer)}</div></div></div>
        ${kps.length ? `<div class="kp">${kps.map((k) =>
          `<em class="${it.hit.includes(k) ? 'hit' : 'miss'}">${it.hit.includes(k) ? '✓' : '✗'} ${esc(k)}</em>`).join('')}</div>` : ''}`;
    }
    return `<div class="it ${cls}">${head}${stem}${body}
      <div class="cmt"><b>点评：</b>${esc(it.feedback)}</div></div>`;
  }).join('');

  $('#again').onclick = () => { S.answers = {}; startExam(); };
  $('#fresh').onclick = () => { S.paper = buildPaper(S.doc.text, { ...S.counts, difficulty: S.difficulty, title: $('#title').value.trim() || '材料自测卷' }); S.answers = {}; startExam(); };
  $('#restart').onclick = () => { S.doc = null; S.paper = null; $('#to-2').disabled = true; show(1); };
}

/* ============ 启动 ============ */
renderSamples();
show(1);
