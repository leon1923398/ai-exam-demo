/* ============================================================
 * app.js — 状态、持久化、视图与事件
 * 依赖 engine.js（window.Engine）；无框架、无构建。
 * ============================================================ */
(function () {
  'use strict';
  const E = window.Engine;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = E.esc;
  const LS = 'zhikao.v2';

  /* ---------------- 样例材料 ---------------- */
  const SAMPLES = {
    '计算机网络': `计算机网络是指将地理位置不同的、具有独立功能的多台计算机通过通信线路连接起来，在网络协议和网络操作系统的管理下，实现资源共享和信息传递的计算机系统。
计算机网络的基本功能包括数据通信、资源共享、分布式处理和负载均衡。
OSI 参考模型把网络通信划分为七层，自上而下依次为应用层、表示层、会话层、传输层、网络层、数据链路层和物理层。每一层都建立在下层提供的服务之上，并向上层提供服务。
应用层是用户与网络的界面，它为用户的应用程序提供网络服务，常见的应用层协议有 HTTP、DNS、SMTP 和 FTP。
表示层负责数据的表示、加密和压缩，会话层负责建立、管理和终止会话。
传输层使用端口号来区分不同的应用进程，端口号长度为 16 位，取值范围是 0 到 65535。传输层还提供端到端的差错控制和流量控制。
传输层的两大代表协议是 TCP 和 UDP，TCP 是面向连接的可靠传输协议，UDP 是无连接的不可靠传输协议。
网络层负责把数据包从源主机送到目的主机，它的核心设备是路由器。网络层的主要协议是 IP 协议。
IP 地址是网络层用来标识主机的逻辑地址，IPv4 地址长度为 32 位，通常写成点分十进制。IPv6 地址长度为 128 位，解决了 IPv4 地址枯竭的问题。
数据链路层负责相邻节点之间的数据传输，它的核心设备是交换机和网桥。数据链路层把数据封装成帧，并在帧中加入差错检测码。
物理层负责在物理介质上传输比特流，它规定了接口的机械特性、电气特性、功能特性和规程特性。
网络性能的主要指标包括带宽、时延、吞吐量和丢包率。带宽是指单位时间内可以传输的最大数据量，单位是比特每秒。
时延是指数据从源主机传送到目的主机所需要的时间，它包括发送时延、传播时延、处理时延和排队时延。
网络安全的基本目标是保证信息的机密性、完整性和可用性。加密技术是保证机密性的主要手段，它分为对称加密和非对称加密两种。
防火墙部署在网络边界，通过访问控制策略过滤进出网络的数据包，分为包过滤防火墙和应用层代理防火墙两类。`,
    '操作系统': `操作系统是管理计算机硬件与软件资源的系统软件，它向上为用户和应用程序提供接口，向下管理处理器、存储器、设备和文件。
操作系统的四大功能是处理器管理、存储器管理、设备管理和文件管理，此外还提供用户接口和作业管理。
进程是系统进行资源分配和调度的基本单位，线程是进程中的一个执行单元，同一进程的多个线程共享内存空间。
进程有三种基本状态：就绪状态、运行状态和阻塞状态，状态之间可以相互转换。
死锁是指两个或多个进程在执行过程中因争夺资源而造成的一种互相等待的现象，产生死锁的四个必要条件是互斥条件、请求与保持条件、不可剥夺条件和循环等待条件。
页面置换算法用于在内存不足时选择淘汰哪个页面，常见的页面置换算法有最佳置换算法、先进先出置换算法和最近最久未使用置换算法。
虚拟存储器把内存和外存结合起来，使用户看到的存储空间远大于实际内存，它的实现依赖页表和缺页中断机制。
文件的逻辑结构分为有结构文件和无结构文件，文件的物理结构分为连续分配、链接分配和索引分配。
设备管理的主要任务是设备分配、设备驱动和缓冲技术，其中缓冲技术用于缓解处理器与外设之间的速度差异。
分时操作系统采用时间片轮转调度，把处理器时间划分成很短的时间片，轮流分配给各个终端作业。
实时操作系统要求在严格的时间限制内响应外部事件，它分为硬实时和软实时两类。`,
  };

  /* ---------------- 图标 ---------------- */
  const ICO = (() => {
    const s = {
      home: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
      book: 'M5 4h9l3 3v13H5z M14 4v4h4',
      upload: 'M12 16V4m0 0L8 8m4-4 4 4 M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
      edit: 'M4 20h4l10-10-4-4L4 16z M14 6l4 4',
      play: 'M7 4l13 8-13 8z',
      chart: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
      arrow: 'M5 12h13M13 6l6 6-6 6',
      check: 'M4 13l5 5L20 6',
      x: 'M6 6l12 12M18 6L6 18',
      clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2',
      flag: 'M6 21V4h12l-3 5 3 5H6',
      save: 'M5 4h11l3 3v13H5z M8 4v5h6V4 M8 20v-6h8v6',
      info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v6 M12 8h.01',
      trash: 'M5 7h14 M9 7V4h6v3 M7 7l1 13h8l1-13',
      refresh: 'M4 12a8 8 0 0 1 13.7-5.7L20 8 M20 4v4h-4 M20 12a8 8 0 0 1-13.7 5.7L4 16 M4 20v-4h4',
    };
    return Object.keys(s).reduce((acc, k) => {
      acc[k] = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s[k]}"/></svg>`;
      return acc;
    }, {});
  })();

  /* ---------------- 默认状态 ---------------- */
  const defaultConfig = () => ({
    title: '材料自测卷',
    difficulty: 'medium',
    duration: 30,
    passLine: 60,
    choice: { n: 5, score: 3 },
    blank: { n: 3, score: 2 },
    short: { n: 2, score: 6 },
    judge: { n: 0, score: 2 },
  });

  const S = {
    view: 'workbench',
    step: 1,
    doc: null,
    config: defaultConfig(),
    paper: null,
    answers: {},
    flags: {},
    attempt: null,
    result: null,
    history: [],
    savedAt: 0,
  };

  /* ---------------- 持久化 ---------------- */
  function setSaveState(kind, detail) {
    const el = document.getElementById('save-state');
    if (!el) return;
    const map = {
      saving: ['保存中…', 'small muted'],
      saved: ['已自动保存', 'small muted'],
      failed: ['保存失败：' + (detail || '浏览器存储不可用'), 'small bad-text'],
    };
    const [txt, cls] = map[kind] || map.saved;
    el.textContent = txt;
    el.className = cls;
  }

  function save() {
    setSaveState('saving');
    try {
      localStorage.setItem(LS, JSON.stringify({
        v: 2, view: S.view, step: S.step, doc: S.doc, config: S.config,
        paper: S.paper, answers: S.answers, flags: S.flags,
        attempt: S.attempt, result: S.result, history: S.history.slice(0, 40),
      }));
      S.savedAt = Date.now();
      setSaveState('saved');
    } catch (err) {
      /* 配额满或隐私模式：必须让用户看见，不能假装已保存 */
      setSaveState('failed', err && err.name === 'QuotaExceededError' ? '本机存储已满' : '浏览器拒绝写入');
      console.warn('保存失败', err);
    }
  }

  function load() {
    try {
      const raw = localStorage.getItem(LS);
      if (!raw) return false;
      const d = JSON.parse(raw);
      if (d.v !== 2) return false;
      Object.assign(S, {
        view: d.view || 'workbench', step: d.step || 1, doc: d.doc || null,
        config: Object.assign(defaultConfig(), d.config || {}),
        paper: d.paper || null, answers: d.answers || {}, flags: d.flags || {},
        attempt: d.attempt || null, result: d.result || null, history: d.history || [],
      });
      return true;
    } catch (err) {
      console.warn('恢复失败', err);
      return false;
    }
  }

  /* 同一份材料永远出同一套题：seed 由正文哈希决定，写入试卷便于追溯 */
  function seedOf(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h >>> 0) % 90000 + 10000;
  }

  const resetPaper = () => {
    S.paper = null; S.answers = {}; S.flags = {}; S.attempt = null; S.result = null;
    stopTimer(); save();
  };

  /* ---------------- 交互基础设施 ---------------- */
  function toast(msg, ms) {
    const wrap = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), ms || 2600);
  }

  let modalResolve = null;
  function modal(opts) {
    return new Promise((resolve) => {
      modalResolve = resolve;
      $('#modal-title').textContent = opts.title || '确认';
      $('#modal-body').innerHTML = opts.body || '';
      $('#modal-ok').textContent = opts.ok || '确定';
      $('#modal-ok').className = 'btn ' + (opts.danger ? 'danger' : 'primary');
      $('#modal-cancel').textContent = opts.cancel || '取消';
      $('#modal-cancel').hidden = opts.cancel === false;
      $('#modal').hidden = false;
      $('#modal-ok').focus();
    });
  }
  function closeModal(val) {
    $('#modal').hidden = true;
    if (modalResolve) { const r = modalResolve; modalResolve = null; r(val); }
  }

  const fmtTime = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(s / 60);
    return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };
  const fmtDate = (ts) => {
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getMonth() + 1}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  const TYPE_LABEL = { choice: '单选题', blank: '填空题', short: '简答题', judge: '判断题' };
  const TYPE_SHORT = { choice: '单选', blank: '填空', short: '简答', judge: '判断' };
  const DIFF_LABEL = { easy: '简单', medium: '中等', hard: '困难' };

  /* ---------------- 视图切换 ---------------- */
  function go(view) {
    S.view = view;
    save();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render() {
    $$('#nav .nav-item').forEach((b) => {
      b.setAttribute('aria-current', b.dataset.view === S.view ? 'page' : 'false');
    });
    const v = $('#view');
    if (S.view === 'workbench') { $('#crumb').textContent = '工作台'; v.innerHTML = viewWorkbench(); }
    else if (S.view === 'practice') { $('#crumb').textContent = '练习'; v.innerHTML = viewPractice(); }
    else { $('#crumb').textContent = '说明'; v.innerHTML = viewAbout(); }
    afterRender();
  }

  /* ---------------- 工作台 ---------------- */
  function viewWorkbench() {
    const running = S.attempt && S.paper && !S.attempt.submittedAt;
    const unfinished = running
      ? `<div class="notice mt"><div>${ICO.clock}<b>有一场没交卷的考试</b>　《${esc(S.paper.title)}》· 已答 ${countAnswered()} / ${S.paper.questions.length} 题<br>
         <span class="small">答案已自动保存在本机，继续作答即可。</span></div></div>` : '';
    const hist = S.history.length
      ? `<table class="tb"><thead><tr><th>试卷</th><th class="num">得分</th><th class="num">得分率</th><th>用时</th><th>时间</th><th></th></tr></thead><tbody>
        ${S.history.map((h) => `<tr>
          <td><b>${esc(h.title)}</b></td>
          <td class="num">${h.score} / ${h.full}</td>
          <td class="num">${Math.round(h.ratio * 100)}%</td>
          <td class="small muted">${h.duration ? Math.round(h.duration / 60) + ' 分钟' : '—'}</td>
          <td class="small muted">${fmtDate(h.at)}</td>
          <td class="num"><button class="btn sm" data-act="hist-detail" data-i="${S.history.indexOf(h)}">查看</button></td>
        </tr>`).join('')}
      </tbody></table>`
      : `<div class="empty">${ICO.book}<strong>还没有考试记录</strong>去「练习」上传一份材料，生成第一份试卷。</div>`;

    return `
      <div class="row-between">
        <div>
          <h1>工作台</h1>
          <p class="muted mt" style="margin-top:6px">把课程资料变成可练习、可考试、可分析的学习内容。</p>
        </div>
        <button class="btn primary" data-act="goto-practice">${ICO.play}开始练习</button>
      </div>
      ${unfinished}
      <div class="grid-4 mt-lg">
        <div class="stat"><div class="v">${S.history.length}</div><div class="k">历史考试</div></div>
        <div class="stat"><div class="v">${S.history.length ? Math.round(avg(S.history.map((h) => h.ratio)) * 100) + '%' : '—'}</div><div class="k">平均得分率</div></div>
        <div class="stat"><div class="v">${S.doc ? E.stats(S.doc.text).chars : '—'}</div><div class="k">当前材料字数</div></div>
        <div class="stat"><div class="v">${S.paper ? S.paper.questions.length : '—'}</div><div class="k">当前试卷题量</div></div>
      </div>
      <div class="card mt-lg">
        <div class="card-head"><h2>最近考试记录</h2><div class="grow"></div>
          <span class="small muted">全部存在本机浏览器，不上传服务器</span></div>
        <div class="card-body" style="padding:0">${hist}</div>
      </div>
      <div class="card mt-lg"><div class="card-body">
        <div class="row" style="gap:10px">${ICO.info}<b>这是一份能力演示，不是接了大模型的真实 AI 产品</b></div>
        <p class="small muted" style="margin-top:8px">出题与判分全部由浏览器内的规则算法完成：术语抽取 → 挖空/造干扰项 → 关键点覆盖打分。
        没有调用任何模型接口，因此没有 API Key 泄露风险，也做不到真正的语义理解。详见「说明」。</p>
      </div></div>`;
  }
  const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

  /* ---------------- 练习向导 ---------------- */
  function viewPractice() {
    const steps = [
      { i: 1, t: '素材' }, { i: 2, t: '组卷' }, { i: 3, t: '预览' },
      { i: 4, t: '作答' }, { i: 5, t: '结果' },
    ];
    const bar = steps.map((s, k) => {
      const cls = s.i === S.step ? 'active' : s.i < S.step ? 'done' : '';
      const line = k < steps.length - 1 ? '<span class="step-line"></span>' : '';
      return `<button class="step ${cls}" data-act="step" data-i="${s.i}" ${s.i > S.step ? 'disabled' : ''}>
        <span class="num">${s.i < S.step ? '✓' : s.i}</span>${s.t}</button>${line}`;
    }).join('');

    let body = '';
    if (S.step === 1) body = step1();
    else if (S.step === 2) body = step2();
    else if (S.step === 3) body = step3();
    else if (S.step === 4) body = step4();
    else body = step5();

    return `<div class="steps">${bar}</div>${body}`;
  }

  /* ---------------- 步骤 1：素材 ---------------- */
  function step1() {
    const st = S.doc ? E.stats(S.doc.text) : null;
    const terms = S.doc ? E.extractTerms(S.doc.text, 80, 2).length : 0;
    return `
      <h1>素材</h1>
      <p class="muted" style="margin:6px 0 18px">上传 .txt/.md、粘贴文本，或直接用内置样例。纯前端处理，文件不会离开这台电脑。</p>
      <div class="grid-2">
        <div class="card card-pad">
          <div class="row-between" style="margin-bottom:12px">
            <b class="small">上传或粘贴</b><span class="small muted">.txt / .md / 直接粘贴 · 单文件 ≤ 2 MB</span>
          </div>
          <label class="drop" id="drop">
            ${ICO.upload}
            <b>点击选择文件，或把文件拖到这</b>
            <span>纯文本即可；PDF 请先复制文字，本演示不做 OCR</span>
            <input type="file" id="file" accept=".txt,.md,text/plain" hidden>
          </label>
          <div class="row" style="margin:14px 0 8px"><span class="small muted">或者直接粘贴</span></div>
          <textarea class="ta" id="paste" placeholder="把课件、笔记、题库粘贴到这里……"></textarea>
          <div class="row" style="margin-top:10px;justify-content:flex-end">
            <button class="btn" data-act="use-paste">用这段文字</button>
          </div>
        </div>

        <div class="col" style="gap:14px">
          <div class="card card-pad">
            <div class="row-between" style="margin-bottom:10px"><b class="small">内置样例</b><span class="small muted">不用上传也能看效果</span></div>
            <div class="samples">
              ${Object.keys(SAMPLES).map((k) => `<button class="sample" data-act="sample" data-k="${esc(k)}">
                ${ICO.book}<span class="t"><b>${esc(k)}</b><span>约 ${SAMPLES[k].length} 字</span></span><span class="go">载入 →</span>
              </button>`).join('')}
            </div>
          </div>

          <div class="card card-pad">
            <div class="row-between" style="margin-bottom:10px">
              <b class="small">材料概况</b>
              <span class="small muted">${S.doc ? esc(S.doc.name) : '尚未载入'}</span>
            </div>
            <div class="grid-4" style="gap:8px">
              <div class="stat"><div class="v">${st ? st.chars : '—'}</div><div class="k">字符</div></div>
              <div class="stat"><div class="v">${st ? st.cn : '—'}</div><div class="k">中文字</div></div>
              <div class="stat"><div class="v">${st ? st.sentences : '—'}</div><div class="k">可出题句</div></div>
              <div class="stat"><div class="v">${terms || '—'}</div><div class="k">候选术语</div></div>
            </div>
            ${S.doc ? `<div class="notice mt small">${esc(S.doc.text.slice(0, 180).replace(/\s+/g, ' '))}…</div>` : `<div class="notice mt small">载入材料后这里显示前几百字，确认内容没解析错。</div>`}
            <div class="row" style="margin-top:14px;justify-content:flex-end;gap:8px">
              ${S.doc ? `<button class="btn ghost" data-act="clear-doc">重新选材料</button>` : ''}
              <button class="btn primary" data-act="to-step" data-i="2" ${S.doc ? '' : 'disabled'}>下一步：组卷</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ---------------- 步骤 2：组卷 ---------------- */
  function step2() {
    const c = S.config;
    const types = [
      { k: 'choice', label: '单选题', hint: '从定义句挖空，干扰项取同长度术语' },
      { k: 'blank', label: '填空题', hint: '句中段挖空，句首句尾不挖' },
      { k: 'judge', label: '判断题', hint: '改写术语造错句，考查正误辨别' },
      { k: 'short', label: '简答题', hint: '按评分要点覆盖给分' },
    ];
    const cap = S.doc ? E.estimateCapacity(S.doc.text, c) : null;
    const want = types.reduce((a, t) => a + (c[t.k].n || 0), 0);
    const total = types.reduce((a, t) => a + (c[t.k].n || 0) * (c[t.k].score || 0), 0);
    const gaps = cap ? types.filter((t) => (c[t.k].n || 0) > (cap[t.k] || 0)) : [];

    return `
      <h1>组卷</h1>
      <p class="muted" style="margin:6px 0 18px">题目全部从当前材料生成；条件不满足时会说明缺口，而不是静默少出题。</p>
      <div class="grid-2" style="grid-template-columns:1.15fr .85fr">
        <div class="card card-pad">
          <div class="field"><label for="cfg-title">试卷名称</label>
            <input class="input" id="cfg-title" data-cfg="title" value="${esc(c.title)}" maxlength="40">
          </div>
          <div class="row" style="margin-top:16px;gap:12px">
            <div class="field" style="flex:1"><label for="cfg-diff">难度</label>
              <select class="select" id="cfg-diff" data-cfg="difficulty">
                ${Object.entries(DIFF_LABEL).map(([k, v]) => `<option value="${k}" ${c.difficulty === k ? 'selected' : ''}>${v}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label for="cfg-dur">时长（分钟）</label>
              <input class="input" type="number" min="3" max="180" id="cfg-dur" data-cfg="duration" value="${c.duration}">
            </div>
            <div class="field"><label for="cfg-pass">及格线（%）</label>
              <input class="input" type="number" min="0" max="100" id="cfg-pass" data-cfg="passLine" value="${c.passLine}">
            </div>
          </div>

          <div class="row-between" style="margin:18px 0 10px"><b class="small">题型与数量</b><span class="small muted">数量填 0 即不考该题型</span></div>
          ${types.map((t) => `
            <div class="row" style="gap:12px;padding:11px 0;border-top:1px solid var(--line)">
              <div style="flex:1;min-width:0">
                <b class="small">${t.label}</b>
                <div class="small muted">${t.hint}</div>
              </div>
              <div class="field"><label for="n-${t.k}">题数</label>
                <input class="input" type="number" min="0" max="30" id="n-${t.k}" data-cfg="${t.k}.n" value="${c[t.k].n}">
              </div>
              <div class="field"><label for="s-${t.k}">每题分</label>
                <input class="input" type="number" min="1" max="50" id="s-${t.k}" data-cfg="${t.k}.score" value="${c[t.k].score}">
              </div>
            </div>`).join('')}

          <div class="row" style="margin-top:18px;justify-content:flex-end;gap:8px">
            <button class="btn ghost" data-act="to-step" data-i="1">← 换材料</button>
            <button class="btn primary" data-act="generate">生成试卷</button>
          </div>
        </div>

        <div class="col" style="gap:14px">
          <div class="card card-pad">
            <div class="row-between" style="margin-bottom:10px"><b class="small">本次配置</b><span class="small muted">实时预估</span></div>
            <div class="grid-4" style="grid-template-columns:1fr 1fr;gap:8px">
              <div class="stat"><div class="v" id="cfg-want">${want}</div><div class="k">题目数</div></div>
              <div class="stat"><div class="v" id="cfg-total">${total}</div><div class="k">总分</div></div>
            </div>
            <div id="cfg-cap">${cap ? `<div class="mt small muted">材料能力上限：单选 ${cap.choice} · 填空 ${cap.blank} · 判断 ${cap.judge} · 简答 ${cap.short}</div>` : ''}</div>
            <div id="cfg-gap">${gaps.length ? `<div class="notice warn mt small"><div>有题型超出材料能力：${gaps.map((g) => `${g.label}要 ${c[g.k].n} 道、最多 ${cap[g.k] || 0} 道`).join('；')}。<br>生成时会自动少出，并在预览页提示补救方式。</div></div>` : ''}</div>
          </div>
          <div class="card card-pad">
            <b class="small">出题规则</b>
            <ul class="small muted" style="margin:10px 0 0;padding-left:18px;line-height:1.9">
              <li>术语按 n-gram 频次 + 名词性尾字白名单抽取，边界检验剔除被切碎的碎片</li>
              <li>一句话命中多个术语时取最长的，避免把长术语截成前缀</li>
              <li>干扰项优先取同字数术语，避免一眼排除</li>
              <li>判断题由正确陈述改写术语生成，答案与解析都能追溯原句</li>
            </ul>
          </div>
        </div>
      </div>`;
  }

  /* ---------------- 步骤 3：预览 ---------------- */
  function step3() {
    const p = S.paper;
    if (!p) return `<div class="empty">${ICO.book}<strong>还没有生成试卷</strong>回到上一步生成。</div>`;
    const chk = E.validatePaper(p);
    const gap = p.shortfall && Object.values(p.shortfall).some((x) => x > 0);
    const gapText = gap ? Object.entries(p.shortfall).filter(([, v]) => v > 0)
      .map(([k, v]) => `${TYPE_LABEL[k]}少 ${v} 道`).join('，') : '';

    return `
      <div class="row-between">
        <div>
          <h1>${esc(p.title)}</h1>
          <p class="muted small" style="margin-top:6px">
            ${p.questions.length} 题 · 总分 ${p.totalScore} · 时长 ${p.duration} 分钟 · 及格线 ${p.passLine}% · 难度 ${DIFF_LABEL[p.difficulty] || p.difficulty} · 生成种子 <span class="mono">${p.seed || '—'}</span>
          </p>
        </div>
        <div class="row">
          <button class="btn" data-act="to-step" data-i="2">← 改配置</button>
          <button class="btn primary" data-act="start-exam" ${chk.ok ? '' : 'disabled'}>开始考试</button>
        </div>
      </div>

      ${gap ? `<div class="notice warn mt"><div><b>题目数量不足：</b>${gapText}。
        可以减少题数重新生成，或换一份更长的材料。</div></div>` : ''}
      ${chk.issues.length ? `<div class="notice ${chk.ok ? 'warn' : 'bad'} mt">
        <div><b>质量检查发现 ${chk.issues.length} 项：</b><br>${chk.issues.map((x) => esc(x.msg)).join('<br>')}</div></div>` : ''}

      <div class="mt-lg">
        ${p.questions.map((q, i) => `
          <div class="q" data-qid="${q.id}">
            <div class="q-head">
              <span class="q-no">${i + 1}</span>
              <span class="chip">${TYPE_LABEL[q.type]}</span>
              <span class="chip info">${esc(q.tag || '')}</span>
              <span class="q-score">
                分值 <input class="input" type="number" min="1" max="50" value="${q.score}" data-act="set-score" data-qid="${q.id}" style="width:64px;height:28px;display:inline-block">
              </span>
              <button class="btn sm ghost" data-act="del-q" data-qid="${q.id}" title="删除这道题">删除</button>
            </div>
            <div class="q-stem">${stemHtml(q.stem)}</div>
            ${q.type === 'choice' ? `<div>${q.options.map((o, k) => `
              <div class="opt ${k === q.answerIndex ? 'correct-opt' : ''}">
                <span class="lx">${'ABCD'[k]}</span><span class="txt">${esc(o)}</span>
                ${k === q.answerIndex ? '<span class="chip ok">标准答案</span>' : ''}
              </div>`).join('')}</div>` : ''}
            ${q.type === 'judge' ? `<div class="ans-line"><span class="k">标准答案</span>${q.answer === 'T' ? '正确' : '错误'}</div>
              ${q.explain ? `<div class="feedback"><span class="tag muted">解析</span>${esc(q.explain)}</div>` : ''}` : ''}
            ${q.type === 'blank' ? `<div class="ans-line"><span class="k">参考答案</span>${esc(q.answer)}</div>` : ''}
            ${q.type === 'short' ? `<div class="ans-line"><span class="k">参考答案</span>${esc(q.answer)}</div>
              <div class="kps">${(q.keyPoints || []).map((k) => `<span class="kp">${esc(k)}</span>`).join('')}</div>` : ''}
          </div>`).join('')}
      </div>`;
  }

  const stemHtml = (stem) => esc(stem).replace(/＿{2,}/g, '<span class="blank"></span>');

  /* ---------------- 步骤 4：作答 ---------------- */
  function step4() {
    const p = S.paper;
    if (!p || !S.attempt) return `<div class="empty">${ICO.info}<strong>没有进行中的考试</strong>回到预览页开始。</div>`;
    const answered = countAnswered();
    const remain = Math.max(0, S.attempt.endsAt - Date.now());

    return `
      <div class="exam-bar">
        <div>
          <b>${esc(p.title)}</b>
          <div class="small muted">${p.questions.length} 题 · 总分 ${p.totalScore}</div>
        </div>
        <div class="grow"></div>
        <div class="col" style="align-items:flex-end;gap:0">
          <span class="timer ${remain < 60000 ? 'low' : ''}" id="timer">${fmtTime(remain)}</span>
          <span class="small muted">剩余时间</span>
        </div>
        <div class="col" style="align-items:flex-end;gap:0">
          <span class="mono" style="font-weight:600">${answered} / ${p.questions.length}</span>
          <span class="small muted" id="save-state">已自动保存</span>
        </div>
        <button class="btn primary" data-act="submit">交卷</button>
      </div>

      <div class="exam-grid">
        <div class="qlist">
          ${p.questions.map((q, i) => qCard(q, i)).join('')}
          <div class="row" style="justify-content:flex-end;margin-bottom:20px">
            <button class="btn primary" data-act="submit">交卷判分</button>
          </div>
        </div>

        <div class="qnav">
          <h3>答题卡</h3>
          <div class="qnav-grid">
            ${p.questions.map((q, i) => {
              const done = isAnswered(q);
              const flag = S.flags[q.id];
              return `<button class="${flag ? 'flag' : done ? 'done' : ''}" data-act="jump" data-i="${i}"
                title="${flag ? '已标记待检查' : done ? '已作答' : '未作答'}">${i + 1}</button>`;
            }).join('')}
          </div>
          <div class="legend">
            <span><i style="background:var(--brand-soft);border:1px solid var(--brand)"></i>已答</span>
            <span><i style="background:var(--warn-soft);border:1px solid var(--warn)"></i>标记</span>
            <span><i style="background:#fff;border:1px solid var(--line-2)"></i>未答</span>
          </div>
          <div class="mt small muted" style="line-height:1.8">
            ${answered < p.questions.length ? `还有 <b>${p.questions.length - answered}</b> 题没作答` : '全部题目已作答'}
          </div>
        </div>
      </div>`;
  }

  function qCard(q, i) {
    const a = S.answers[q.id];
    const flag = S.flags[q.id];
    let body = '';
    if (q.type === 'choice') {
      body = q.options.map((o, k) => `
        <label class="opt ${a === k ? 'sel' : ''}">
          <input type="radio" name="q-${q.id}" value="${k}" ${a === k ? 'checked' : ''} data-act="pick" data-qid="${q.id}">
          <span class="lx">${'ABCD'[k]}</span><span class="txt">${esc(o)}</span>
        </label>`).join('');
    } else if (q.type === 'judge') {
      body = `
        <label class="opt ${a === 'T' ? 'sel' : ''}">
          <input type="radio" name="q-${q.id}" value="T" ${a === 'T' ? 'checked' : ''} data-act="pick" data-qid="${q.id}">
          <span class="lx">✓</span><span class="txt">这句话是对的</span></label>
        <label class="opt ${a === 'F' ? 'sel' : ''}">
          <input type="radio" name="q-${q.id}" value="F" ${a === 'F' ? 'checked' : ''} data-act="pick" data-qid="${q.id}">
          <span class="lx">✗</span><span class="txt">这句话是错的</span></label>`;
    } else if (q.type === 'blank') {
      body = `<input class="input" data-act="fill" data-qid="${q.id}" value="${esc(a || '')}" placeholder="在此填写答案" autocomplete="off">`;
    } else {
      const len = (a || '').length;
      body = `<textarea class="ta" data-act="fill" data-qid="${q.id}" placeholder="按要点作答，评分会按关键点覆盖给分">${esc(a || '')}</textarea>
        <div class="small muted" style="text-align:right;margin-top:4px"><span data-count="${q.id}">${len}</span> 字</div>`;
    }
    return `<div class="q" id="q-${q.id}" data-qid="${q.id}">
      <div class="q-head">
        <span class="q-no">${i + 1}</span>
        <span class="chip">${TYPE_LABEL[q.type]}</span>
        <span class="q-score">${q.score} 分</span>
        <button class="btn sm ghost ${flag ? '' : 'muted'}" data-act="flag" data-qid="${q.id}" title="标记后可在答题卡里看到">
          ${ICO.flag}${flag ? '已标记' : '标记'}</button>
      </div>
      <div class="q-stem">${stemHtml(q.stem)}</div>
      ${body}
    </div>`;
  }

  const isAnswered = (q) => {
    const a = S.answers[q.id];
    if (a == null) return false;
    if (typeof a === 'string') return a.trim().length > 0;
    return true;
  };
  const countAnswered = () => (S.paper ? S.paper.questions.filter(isAnswered).length : 0);

  /* ---------------- 步骤 5：结果 ---------------- */
  function step5() {
    const r = S.result;
    const p = S.paper;
    if (!r || !p) return `<div class="empty">${ICO.chart}<strong>还没有判卷结果</strong></div>`;
    const R = 46, C = 2 * Math.PI * R;
    const dash = C * (1 - r.ratio);
    const color = r.ratio >= 0.85 ? 'var(--ok)' : r.ratio >= 0.6 ? 'var(--brand)' : 'var(--bad)';
    const spent = r.spentMs ? Math.round(r.spentMs / 1000) : 0;
    const byTag = {};
    r.items.forEach((it) => {
      const q = p.questions.find((x) => x.id === it.qid);
      const tag = q ? q.tag : '其他';
      const t = byTag[tag] || (byTag[tag] = { s: 0, f: 0 });
      t.s += it.score; t.f += it.full;
    });

    return `
      <div class="card card-pad">
        <div class="row-between">
          <div class="ring-wrap">
            <svg class="ring" width="112" height="112" viewBox="0 0 112 112">
              <circle class="bg" cx="56" cy="56" r="${R}"></circle>
              <circle class="fg" cx="56" cy="56" r="${R}" stroke="${color}"
                stroke-dasharray="${C}" stroke-dashoffset="${dash}"></circle>
            </svg>
            <div>
              <div class="row" style="align-items:baseline;gap:6px">
                <span class="score-big">${r.score}</span><span class="muted">/ ${r.full}</span>
              </div>
              <div class="row mt" style="gap:8px">
                <span class="chip ${r.ratio >= 0.6 ? 'ok' : 'bad'}">${r.level}</span>
                <span class="muted small">得分率 ${Math.round(r.ratio * 100)}%</span>
              </div>
              <p class="small muted" style="margin-top:8px;max-width:520px">${esc(r.comment)}</p>
            </div>
          </div>
          <div class="col" style="align-items:flex-end;gap:8px">
            <button class="btn" data-act="export">导出结果 JSON</button>
            <button class="btn" data-act="retry-wrong" ${r.wrongCount ? '' : 'disabled'}>只练错题</button>
            <button class="btn primary" data-act="new-practice">重新开始</button>
          </div>
        </div>

        <div class="row mt-lg" style="gap:8px;flex-wrap:wrap">
          <span class="chip info">用时 ${Math.floor(spent / 60)} 分 ${spent % 60} 秒</span>
          ${Object.entries(r.byType).map(([k, v]) => `<span class="chip">${TYPE_SHORT[k]} ${v.score}/${v.full}</span>`).join('')}
          <span class="chip ${r.wrongCount ? 'warn' : 'ok'}">错题 ${r.wrongCount} 道</span>
          <span class="chip">本地规则判分 · 无模型调用</span>
        </div>

        <div class="mt-lg">
          <b class="small">考查维度表现</b>
          <div class="mt" style="display:flex;flex-direction:column;gap:10px">
            ${Object.entries(byTag).map(([tag, v]) => {
              const pct = v.f ? v.s / v.f : 0;
              return `<div class="bar-row">
                <span class="small muted">${esc(tag)}</span>
                <span class="bar"><i style="width:${Math.round(pct * 100)}%;background:${pct >= 0.6 ? 'var(--brand)' : 'var(--bad)'}"></i></span>
                <span class="small mono muted" style="text-align:right">${v.s} / ${v.f} · ${Math.round(pct * 100)}%</span>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="notice mt"><div><b>评分说明：</b>客观题按标准答案判分；填空允许包含关系与近似写法；
      简答按「关键点覆盖 72% + 句子相似度 28%」估算，属于规则判分，不等同于语义理解。
      标为「可复核」的题可以手动改分，改分后总分立即重算。</div></div>

      <div class="qlist mt-lg">
        ${r.items.map((it, i) => resultCard(it, i)).join('')}
      </div>`;
  }

  function resultCard(it, i) {
    const q = S.paper.questions.find((x) => x.id === it.qid) || {};
    const cls = it.verdict === 'correct' ? 'correct' : it.verdict === 'partial' ? 'partial' : 'wrong';
    const label = it.verdict === 'correct' ? '正确' : it.verdict === 'partial' ? '部分正确' : '错误';
    const chipCls = it.verdict === 'correct' ? 'ok' : it.verdict === 'partial' ? 'warn' : 'bad';
    let body = '';
    if (q.type === 'choice') {
      body = `<div class="ans-line"><span class="k">你的选择</span>
        <span class="${it.verdict === 'correct' ? '' : 'strike'}">${esc(it.user || '（未作答）')}</span></div>
        <div class="ans-line"><span class="k">正确答案</span>${esc(it.ref)}</div>`;
    } else if (q.type === 'judge') {
      body = `<div class="ans-line"><span class="k">你的判断</span>
        <span class="${it.verdict === 'correct' ? '' : 'strike'}">${esc(it.user || '（未作答）')}</span></div>
        <div class="ans-line"><span class="k">正确答案</span>${esc(it.ref)}</div>`;
    } else if (q.type === 'blank') {
      body = `<div class="ans-line"><span class="k">你的作答</span>
        <span class="${it.verdict === 'correct' ? '' : 'strike'}">${esc(it.user || '（未作答）')}</span></div>
        <div class="ans-line"><span class="k">参考答案</span>${esc(it.ref)}</div>`;
    } else {
      body = `<div class="ans-line"><span class="k">你的作答</span>${it.user ? esc(it.user) : '<span class="muted">（未作答）</span>'}</div>
        <div class="ans-line"><span class="k">参考答案</span>${esc(it.ref)}</div>
        ${(it.hits || []).length || (it.misses || []).length ? `<div class="kps">
          ${(it.hits || []).map((k) => `<span class="kp">✓ ${esc(k)}</span>`).join('')}
          ${(it.misses || []).map((k) => `<span class="kp miss">✗ ${esc(k)}</span>`).join('')}
        </div>` : ''}`;
    }
    return `<div class="q ${cls}">
      <div class="q-head">
        <span class="q-no">${i + 1}</span>
        <span class="chip">${TYPE_LABEL[it.type]}</span>
        <span class="chip ${chipCls}">${label}</span>
        <span class="q-score">${it.score} / ${it.full}</span>
      </div>
      <div class="q-stem">${stemHtml(it.stem)}</div>
      ${body}
      <div class="feedback"><span class="tag">点评：</span>${esc(it.feedback)}</div>
      ${it.type === 'short' ? `<div class="row" style="margin-top:10px;gap:8px">
        <span class="small muted">人工复核</span>
        <input class="input" type="number" min="0" max="${it.full}" step="0.5" value="${it.score}"
          data-act="manual-score" data-qid="${it.qid}" style="width:80px">
        <button class="btn sm" data-act="apply-score" data-qid="${it.qid}">采用</button>
        <span class="small faint">范围 0–${it.full}</span>
      </div>` : ''}
    </div>`;
  }

  /* ---------------- 说明页 ---------------- */
  function viewAbout() {
    return `
      <h1>说明</h1>
      <p class="muted" style="margin:6px 0 18px">这个演示刻意不接大模型：所有出题与判分都在浏览器里用规则算出来。</p>
      <div class="grid-2">
        <div class="card card-pad">
          <h2>它能做什么</h2>
          <ul class="small muted" style="margin:10px 0 0;padding-left:18px;line-height:1.95">
            <li>从 txt/md 或粘贴文本里抽术语，生成单选、填空、判断、简答四类题</li>
            <li>按题型配置数量与分值，实时预估材料能力上限</li>
            <li>试卷预览可逐题删除、调分，并做质量检查</li>
            <li>答题过程自动保存在本机，刷新或误关后可恢复</li>
            <li>倒计时、答题卡标记、交卷二次确认</li>
            <li>按知识点统计得分，错题可单独重练，主观题可人工改分</li>
          </ul>
        </div>
        <div class="card card-pad">
          <h2>它做不到什么</h2>
          <ul class="small muted" style="margin:10px 0 0;padding-left:18px;line-height:1.95">
            <li>不做 OCR：PDF、扫描件、图片进不来，只能复制文字后粘贴</li>
            <li>不调用模型：没有语义理解，同义改写的简答会被判低</li>
            <li>不做真正的知识点体系：结果页的「考查维度」来自题型意图，不是知识点实体，本演示没有知识图谱</li>
            <li>没有账号与后端：数据只在这台电脑的浏览器里</li>
            <li>不生成比较、推理、计算类题目，只能做概念记忆与判断</li>
          </ul>
        </div>
      </div>
      <div class="card card-pad mt">
        <h2>算法</h2>
        <div class="grid-2 mt" style="gap:20px">
          <div>
            <b class="small">术语抽取</b>
            <ol class="small muted" style="margin:8px 0 0;padding-left:18px;line-height:1.9">
              <li>2–8 字 n-gram 统计频次</li>
              <li>边界检验：左右各扩一字后频次更高 → 判为碎片丢弃</li>
              <li>名词性尾字白名单 + 双字基础词表兜底</li>
              <li>长词优先，被更长词包含的直接丢弃</li>
            </ol>
          </div>
          <div>
            <b class="small">判分</b>
            <ol class="small muted" style="margin:8px 0 0;padding-left:18px;line-height:1.9">
              <li>客观题精确匹配</li>
              <li>填空：包含关系按满分，字符二元组相似度 ≥75% 给 60%、≥50% 给 30%</li>
              <li>简答：<span class="mono">0.72 × 要点覆盖 + 0.28 × 相似度</span>，作答过短打 0.65 折</li>
              <li>机读分与人工分分开记录，改分后总分重算</li>
            </ol>
          </div>
        </div>
      </div>
      <div class="card card-pad mt">
        <h2>本地自测</h2>
        <p class="small muted" style="margin-top:8px">引擎有 35 条单元测试，覆盖切句、术语抽取、出题约束、质量检查、填空与简答判分的边界值：</p>
        <pre class="sol" style="margin-top:10px">node engine.test.js</pre>
      </div>`;
  }

  /* ---------------- 行为：生成 / 开考 / 交卷 ---------------- */
  function generate() {
    if (!S.doc) { toast('先载入材料'); return; }
    const cfg = JSON.parse(JSON.stringify(S.config));
    cfg.seed = S.doc.seed || seedOf(S.doc.text);
    const paper = E.buildPaper(S.doc.text, cfg);
    if (!paper.questions.length) {
      modal({
        title: '这份材料凑不出题',
        body: '当前材料里没有可用的定义句或术语。换一份更完整的材料（建议 ≥800 字），或调低难度。',
        ok: '知道了', cancel: false,
      });
      return;
    }
    S.paper = paper; S.answers = {}; S.flags = {}; S.attempt = null; S.result = null;
    S.step = 3; save(); render();
    const gap = paper.shortfall && Object.values(paper.shortfall).some((x) => x > 0);
    toast(`生成 ${paper.questions.length} 题 · ${paper.totalScore} 分${gap ? '，部分题型因材料不足少出' : ''}`);
  }

  async function startExam() {
    const p = S.paper;
    if (!p) return;
    const chk = E.validatePaper(p);
    if (!chk.ok) {
      await modal({ title: '试卷还有问题', body: chk.issues.filter((x) => x.level === 'error').map((x) => esc(x.msg)).join('<br>'), ok: '知道了', cancel: false });
      return;
    }
    const ok = await modal({
      title: '开始考试？',
      body: `共 ${p.questions.length} 题、总分 ${p.totalScore}，限时 <b>${p.duration} 分钟</b>。<br>
        开始后计时立即生效，答案会自动保存在本机；时间到会自动交卷。`,
      ok: '开始作答',
    });
    if (!ok) return;
    S.answers = {}; S.flags = {};
    S.attempt = { startedAt: Date.now(), endsAt: Date.now() + p.duration * 60000, submittedAt: null };
    S.result = null; S.step = 4; save(); render(); startTimer();
  }

  async function submitExam(auto) {
    const p = S.paper;
    if (!p || !S.attempt || S.attempt.submittedAt) return;
    const unanswered = p.questions.length - countAnswered();
    if (!auto && unanswered > 0) {
      const ok = await modal({
        title: '确认交卷？',
        body: `还有 <b>${unanswered}</b> 道题没作答，交卷后不能再修改答案，未答按 0 分计入。`,
        ok: '确认交卷',
      });
      if (!ok) return;
    }
    const result = E.gradePaper(p, S.answers);
    result.spentMs = Date.now() - S.attempt.startedAt;
    S.attempt.submittedAt = Date.now();
    S.result = result;
    S.step = 5;
    S.history.unshift({
      id: p.id, title: p.title, score: result.score, full: result.full, ratio: result.ratio,
      at: Date.now(), duration: result.spentMs,
    });
    S.history = S.history.slice(0, 40);
    stopTimer(); save(); render();
    toast(auto ? '时间到，已自动交卷' : `已交卷，得分 ${Math.round(result.ratio * 100)}%`);
  }

  /* ---------------- 计时器 ---------------- */
  let timerId = null;
  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      if (!S.attempt || S.attempt.submittedAt) { stopTimer(); return; }
      const remain = S.attempt.endsAt - Date.now();
      const el = $('#timer');
      if (el) {
        el.textContent = fmtTime(Math.max(0, remain));
        el.classList.toggle('low', remain < 60000);
      }
      if (remain <= 0) { stopTimer(); submitExam(true); }
    }, 500);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  /* ---------------- 事件 ---------------- */
  const CFG_TYPES = [
    { k: 'choice', label: '单选题' }, { k: 'blank', label: '填空题' },
    { k: 'judge', label: '判断题' }, { k: 'short', label: '简答题' },
  ];

  /* 只更新右侧预估，不重绘整页：输入框不会失焦 */
  function refreshConfigSummary() {
    const c = S.config;
    const want = CFG_TYPES.reduce((a, t) => a + (Number(c[t.k].n) || 0), 0);
    const total = CFG_TYPES.reduce((a, t) => a + (Number(c[t.k].n) || 0) * (Number(c[t.k].score) || 0), 0);
    const setV = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setV('cfg-want', want);
    setV('cfg-total', total);
    const capEl = document.getElementById('cfg-cap');
    const gapEl = document.getElementById('cfg-gap');
    if (!capEl || !gapEl || !S.doc) return;
    const cap = E.estimateCapacity(S.doc.text, c);
    capEl.innerHTML = `<div class="mt small muted">材料能力上限：单选 ${cap.choice} · 填空 ${cap.blank} · 判断 ${cap.judge} · 简答 ${cap.short}</div>`;
    const gaps = CFG_TYPES.filter((t) => (Number(c[t.k].n) || 0) > (cap[t.k] || 0));
    gapEl.innerHTML = gaps.length
      ? `<div class="notice warn mt small"><div>有题型超出材料能力：${gaps.map((g) => `${g.label}要 ${c[g.k].n} 道、最多 ${cap[g.k] || 0} 道`).join('；')}。<br>生成时会自动少出，并在预览页提示补救方式。</div></div>`
      : '';
  }

  const cfgInput = (path, val) => {
    const [k, sub] = path.split('.');
    if (sub) S.config[k][sub] = Math.max(0, Number(val) || 0);
    else S.config[k] = typeof val === 'string' ? val : Number(val);
    save();
    refreshConfigSummary();   // 局部更新预估，避免重绘把输入框焦点打断
  };

  function afterRender() {
    if (S.view === 'practice' && S.step === 4 && S.attempt && !S.attempt.submittedAt) startTimer();
    else if (!(S.view === 'practice' && S.step === 4)) stopTimer();
    if (S.step === 4) restoreCounters();
  }

  function restoreCounters() {
    $$('.ta[data-act="fill"]').forEach((ta) => {
      const qid = ta.dataset.qid;
      const c = $(`[data-count="${qid}"]`);
      if (c) c.textContent = (S.answers[qid] || '').length;
    });
  }

  document.addEventListener('click', async (ev) => {
    const btn = ev.target.closest('[data-act]');
    if (!btn || btn.tagName === 'INPUT' || btn.tagName === 'TEXTAREA') return;
    const act = btn.dataset.act;

    if (act === 'goto-practice') { S.view = 'practice'; S.step = S.result ? 5 : S.doc ? (S.paper ? 3 : 2) : 1; save(); render(); return; }
    if (act === 'step') { const i = Number(btn.dataset.i); if (i <= S.step) { S.step = i; save(); render(); } return; }
    if (act === 'to-step') { S.step = Number(btn.dataset.i); save(); render(); return; }
    if (act === 'sample') {
      const k = btn.dataset.k;
      S.doc = { name: k, text: SAMPLES[k], at: Date.now(), seed: seedOf(SAMPLES[k]) };
      resetPaper(); render(); toast(`已载入《${k}》，${E.stats(S.doc.text).chars} 字`);
      return;
    }
    if (act === 'use-paste') {
      const txt = ($('#paste') || {}).value || '';
      if (txt.trim().length < 120) { toast('至少粘贴 120 字，太短了抽不出题'); return; }
      S.doc = { name: '粘贴的内容', text: txt.trim(), at: Date.now(), seed: seedOf(txt.trim()) };
      resetPaper(); render(); toast(`已载入 ${txt.trim().length} 字`);
      return;
    }
    if (act === 'clear-doc') { S.doc = null; resetPaper(); render(); return; }
    if (act === 'generate') { generate(); return; }
    if (act === 'del-q') {
      S.paper.questions = S.paper.questions.filter((q) => q.id !== btn.dataset.qid);
      S.paper.totalScore = S.paper.questions.reduce((a, q) => a + q.score, 0);
      save(); render(); return;
    }
    if (act === 'start-exam') { startExam(); return; }
    if (act === 'submit') { submitExam(false); return; }
    if (act === 'flag') { const qid = btn.dataset.qid; S.flags[qid] = !S.flags[qid]; save(); render(); return; }
    if (act === 'jump') {
      const i = Number(btn.dataset.i);
      const el = $$('.qlist .q')[i];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (act === 'retry-wrong') {
      const wrongIds = S.result.items.filter((x) => x.verdict !== 'correct').map((x) => x.qid);
      if (!wrongIds.length) { toast('这次全对，没有错题'); return; }
      S.paper = Object.assign({}, S.paper, {
        id: E.makeId('paper'),
        title: S.paper.title + '（错题重练）',
        questions: S.paper.questions.filter((q) => wrongIds.includes(q.id)),
      });
      S.paper.totalScore = S.paper.questions.reduce((a, q) => a + q.score, 0);
      S.answers = {}; S.flags = {}; S.attempt = null; S.result = null; S.step = 3;
      save(); render(); toast(`已筛出 ${wrongIds.length} 道错题`);
      return;
    }
    if (act === 'new-practice') {
      S.paper = null; S.answers = {}; S.flags = {}; S.attempt = null; S.result = null; S.step = 1;
      save(); render(); return;
    }
    if (act === 'export') {
      const blob = new Blob([JSON.stringify({
        paper: { title: S.paper.title, total: S.paper.totalScore, duration: S.paper.duration },
        result: S.result,
      }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `成绩_${S.paper.title}_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      return;
    }
    if (act === 'hist-detail') {
      const h = S.history[Number(btn.dataset.i)];
      if (!h) return;
      await modal({ title: h.title, body: `得分 <b>${h.score} / ${h.full}</b>（${Math.round(h.ratio * 100)}%）<br>用时 ${Math.round((h.duration || 0) / 60000)} 分钟<br>时间 ${fmtDate(h.at)}<br><br><span class="small muted">历史记录的明细只保留当次会话，重新开始后不恢复逐题数据。</span>`, ok: '知道了', cancel: false });
      return;
    }
    if (act === 'apply-score') {
      const qid = btn.dataset.qid;
      const inp = $(`[data-act="manual-score"][data-qid="${qid}"]`);
      const item = S.result.items.find((x) => x.qid === qid);
      if (!inp || !item) return;
      let v = Number(inp.value);
      if (!isFinite(v)) v = item.score;
      v = Math.max(0, Math.min(item.full, Math.round(v * 2) / 2));
      const delta = v - item.score;
      item.score = v;
      item.manual = true;
      S.result.score = E.round(S.result.score + delta);
      S.result.ratio = S.result.full ? S.result.score / S.result.full : 0;
      S.result.level = S.result.ratio >= 0.85 ? '优秀' : S.result.ratio >= 0.7 ? '良好' : S.result.ratio >= 0.6 ? '合格' : '待加强';
      S.result.wrongCount = S.result.items.filter((x) => x.verdict !== 'correct').length;
      /* 历史摘要必须与人工终评一致，否则工作台显示的是旧机评分 */
      const h = S.history[0];
      if (h && h.id === S.paper.id) {
        h.score = S.result.score; h.ratio = S.result.ratio;
        h.manualAdjusted = true;
      }
      save(); render(); toast(`已改为 ${v} 分，总分重算为 ${S.result.score}`);
      return;
    }
    if (act === 'modal-ok') { closeModal(true); return; }
    if (act === 'modal-cancel') { closeModal(false); return; }
  });

  document.addEventListener('input', (ev) => {
    const el = ev.target;
    const act = el.dataset.act;
    if (act === 'fill') {
      S.answers[el.dataset.qid] = el.value;
      const c = $(`[data-count="${el.dataset.qid}"]`);
      if (c) c.textContent = el.value.length;
      const st = $('#save-state');
      if (st) st.textContent = '已自动保存';
      saveDebounced();
    } else if (act === 'manual-score') {
      /* 只在点「采用」时生效 */
    } else if (el.dataset.cfg) {
      cfgInput(el.dataset.cfg, el.value);
    } else if (act === 'set-score') {
      const q = S.paper.questions.find((x) => x.id === el.dataset.qid);
      if (q) {
        q.score = Math.max(1, Math.min(50, Number(el.value) || 1));
        S.paper.totalScore = S.paper.questions.reduce((a, x) => a + x.score, 0);
        save();
      }
    }
  });

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (el.dataset.act === 'pick') {
      const qid = el.dataset.qid;
      const q = S.paper.questions.find((x) => x.id === qid);
      S.answers[qid] = q && q.type === 'judge' ? el.value : Number(el.value);
      save();
      const card = $(`#q-${qid}`);
      if (card) {
        $$('.opt', card).forEach((o) => o.classList.toggle('sel', $('input', o).checked));
        const st = $('#save-state');
        if (st) st.textContent = '已自动保存';
      }
      const nav = $$('.qnav-grid button')[S.paper.questions.findIndex((x) => x.id === qid)];
      if (nav) nav.classList.add('done');
      const counter = $('.exam-bar .mono');
      if (counter) counter.textContent = `${countAnswered()} / ${S.paper.questions.length}`;
    } else if (el.id === 'file') {
      handleFile(el.files && el.files[0]);
    }
  });

  let saveT = null;
  function saveDebounced() {
    clearTimeout(saveT);
    saveT = setTimeout(save, 400);
  }

  /* 拖拽 */
  document.addEventListener('dragover', (ev) => {
    const d = ev.target.closest && ev.target.closest('#drop');
    if (d) { ev.preventDefault(); d.classList.add('hot'); }
  });
  document.addEventListener('dragleave', (ev) => {
    const d = ev.target.closest && ev.target.closest('#drop');
    if (d) d.classList.remove('hot');
  });
  document.addEventListener('drop', (ev) => {
    const d = ev.target.closest && ev.target.closest('#drop');
    if (!d) return;
    ev.preventDefault(); d.classList.remove('hot');
    const f = ev.dataTransfer.files && ev.dataTransfer.files[0];
    handleFile(f);
  });

  async function handleFile(file) {
    if (!file) return;
    const okExt = /\.(txt|md|markdown|text)$/i.test(file.name);
    if (!okExt) {
      await modal({
        title: '这个格式进不来',
        body: `当前只能读纯文本（.txt / .md），你选的是 <b>${esc(file.name)}</b>。<br><br>
          PDF、Word、图片需要 OCR 和后端，本演示没有。<br>可以打开文件后全选复制，粘贴到「直接粘贴」框里。`,
        ok: '知道了', cancel: false,
      });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      await modal({ title: '文件太大', body: `上限 2 MB，这个文件 ${(file.size / 1024 / 1024).toFixed(1)} MB。`, ok: '知道了', cancel: false });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      if (text.trim().length < 120) { toast('内容太少（不足 120 字），抽不出题'); return; }
      S.doc = { name: file.name, text: text.trim(), at: Date.now(), seed: seedOf(text.trim()) };
      resetPaper(); render();
      toast(`已载入 ${file.name}，${E.stats(text).chars} 字`);
    };
    reader.onerror = () => toast('读取失败，换 UTF-8 编码的文本试试');
    reader.readAsText(file, 'utf-8');
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    const restored = load();
    const tpl = `
      <div class="shell">
        <aside class="side">
          <div class="brand">
            <div class="brand-mark">智</div>
            <div class="brand-txt"><b>智考</b><span>课程资料 → 练习与考试</span></div>
          </div>
          <nav class="nav" id="nav">
            <button class="nav-item" data-view="workbench">${ICO.home}工作台</button>
            <button class="nav-item" data-view="practice">${ICO.edit}练习</button>
            <button class="nav-item" data-view="about">${ICO.info}说明</button>
          </nav>
          <div class="side-foot">
            <div>本地规则算法 · 无模型调用</div>
            <div style="margin-top:4px">数据只存这台电脑</div>
          </div>
        </aside>
        <div class="main">
          <header class="topbar">
            <span class="crumb" id="crumb">工作台</span>
            <div class="grow"></div>
            <span class="chip info">纯前端演示</span>
            <a class="btn sm" href="https://github.com/leon1923398/ai-exam-demo" target="_blank" rel="noopener">源码</a>
          </header>
          <main class="view" id="view"></main>
        </div>
      </div>
      <div class="modal-wrap" id="modal" hidden>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-head"><h3 id="modal-title">确认</h3>
            <button class="x-btn" data-act="modal-cancel" aria-label="关闭">${ICO.x}</button></div>
          <div class="modal-body" id="modal-body"></div>
          <div class="modal-foot">
            <button class="btn" id="modal-cancel" data-act="modal-cancel">取消</button>
            <button class="btn primary" id="modal-ok" data-act="modal-ok">确定</button>
          </div>
        </div>
      </div>
      <div class="toast-wrap" id="toasts"></div>`;
    document.getElementById('app').innerHTML = tpl;

    $$('#nav .nav-item').forEach((b) => b.onclick = () => go(b.dataset.view));

    /* 若上次停在作答页且考试未结束，回到作答；否则回工作台 */
    if (restored && S.paper && S.attempt && !S.attempt.submittedAt) {
      S.view = 'practice'; S.step = 4; save();
    } else if (restored && S.view === 'practice' && S.step === 4 && (!S.attempt || S.attempt.submittedAt)) {
      S.step = S.result ? 5 : 3; save();
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
