/* engine.test.js — 直接 `node engine.test.js` 跑，无依赖 */
require('./engine.js');
const E = globalThis.Engine;

let pass = 0, fail = 0;
const ok = (name, cond, extra) => {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); }
};

const CN = `计算机网络是指将地理位置不同的、具有独立功能的多台计算机通过通信线路连接起来，在网络协议和网络操作系统的管理下，实现资源共享和信息传递的计算机系统。
计算机网络的基本功能包括数据通信、资源共享、分布式处理和负载均衡。
OSI 参考模型分为七层，自上而下依次为应用层、表示层、会话层、传输层、网络层、数据链路层和物理层。
传输层使用端口号来区分不同的应用进程，端口号长度为 16 位。
IP 地址是网络层用来标识主机的逻辑地址，IPv4 地址长度为 32 位。
数据链路层负责相邻节点之间的数据传输，它的核心设备是交换机和网桥。
网络安全的基本目标是保证信息的机密性、完整性和可用性。
防火墙部署在网络边界，通过访问控制策略过滤进出网络的数据包。`;

console.log('\n[切句与统计]');
const sents = E.sentences(CN);
ok('切出多句', sents.length >= 7, 'got ' + sents.length);
ok('没有空句', sents.every((s) => s.trim().length > 0));
const st = E.stats(CN);
ok('中文字数 > 200', st.cn > 200, 'got ' + st.cn);
ok('句子数与切句一致', st.sentences === sents.length);

console.log('\n[术语抽取]');
const terms = E.extractTerms(CN, 120, 1);
ok('抽到至少 8 个术语', terms.length >= 8, 'got ' + terms.length);
ok('不含切碎的前缀碎片', !terms.some((t) => ['算机网络', '据链路层', '机网络', '输层'].includes(t)), terms.join('/'));
ok('不含泛词', !terms.some((t) => ['特性', '作用', '内容', '系统'].includes(t)));
ok('包含核心术语', terms.includes('传输层') || terms.includes('网络层') || terms.includes('协议'), terms.join('/'));
ok('术语长度合理', terms.every((t) => t.length >= 2 && t.length <= 8));

console.log('\n[出题]');
const cfg = {
  choice: { n: 4, score: 3 }, blank: { n: 2, score: 2 },
  short: { n: 2, score: 6 }, judge: { n: 2, score: 2 },
  difficulty: 'medium', title: 'T', duration: 30,
};
const paper = E.buildPaper(CN, cfg);
ok('题目数量不超过请求', paper.questions.length <= 10 && paper.questions.length >= 6, 'got ' + paper.questions.length);
ok('总分等于各题分值之和', paper.totalScore === paper.questions.reduce((a, q) => a + q.score, 0), 'got ' + paper.totalScore);
ok('缺口如实记录', paper.shortfall && typeof paper.shortfall.choice === 'number', JSON.stringify(paper.shortfall));
ok('单选题答案在选项内', paper.questions.filter((q) => q.type === 'choice')
  .every((q) => q.answerIndex >= 0 && q.options[q.answerIndex] === q.answer));
ok('单选题四个选项且互不相同', paper.questions.filter((q) => q.type === 'choice')
  .every((q) => q.options.length === 4 && new Set(q.options).size === 4));
ok('判断题答案只有 T/F', paper.questions.filter((q) => q.type === 'judge')
  .every((q) => q.answer === 'T' || q.answer === 'F'));
ok('填空题题干有挖空', paper.questions.filter((q) => q.type === 'blank').every((q) => q.stem.includes('＿＿＿')));
ok('简答题有关键点', paper.questions.filter((q) => q.type === 'short').every((q) => q.keyPoints.length >= 2));

console.log('\n[质量检查]');
const good = E.validatePaper(paper);
ok('正常试卷无 error', good.ok, JSON.stringify(good.issues));
const bad = JSON.parse(JSON.stringify(paper));
bad.questions[0].options = ['A', 'A', 'B', 'C'];
bad.questions[0].answerIndex = 0;
ok('能检出重复选项', !E.validatePaper(bad).ok);
const bad2 = JSON.parse(JSON.stringify(paper));
bad2.totalScore = 999;
ok('能检出总分不一致', !E.validatePaper(bad2).ok);

console.log('\n[判分-填空]');
const bq = { id: 'b', type: 'blank', score: 2, answer: '传输层' };
ok('空作答 0 分', E.gradeBlank('', bq).score === 0);
ok('完全一致满分', E.gradeBlank('传输层', bq).score === 2);
ok('包含关系按满分', E.gradeBlank('传输层协议', bq).score === 2, String(E.gradeBlank('传输层协议', bq).score));
ok('错答 0 分', E.gradeBlank('物理层', bq).score === 0, String(E.gradeBlank('物理层', bq).score));

console.log('\n[判分-简答]');
const sq = {
  id: 's', type: 'short', score: 6,
  answer: '防火墙部署在网络边界，通过访问控制策略过滤进出网络的数据包，分为包过滤防火墙和应用层代理防火墙两类。',
  keyPoints: ['防火墙部署在网络边界', '访问控制策略', '包过滤防火墙'],
};
const g1 = E.gradeShort('防火墙部署在网络边界，通过访问控制策略过滤进出网络的数据包，分为包过滤防火墙和应用层代理防火墙两类。', sq);
ok('完整作答接近满分', g1.score >= 5.5, String(g1.score));
const g2 = E.gradeShort('防火墙在网络边界做过滤。', sq);
ok('部分作答给部分分', g2.score > 0 && g2.score < 6, String(g2.score));
ok('部分作答能报遗漏点', g2.misses.length > 0);
const g3 = E.gradeShort('', sq);
ok('空答 0 分', g3.score === 0);
const g4 = E.gradeShort('今天天气不错', sq);
ok('无关作答 0 分', g4.score === 0, String(g4.score));

console.log('\n[整卷判分]');
const paper2 = E.buildPaper(CN, cfg);
const answers = {};
paper2.questions.forEach((q) => {
  if (q.type === 'choice') answers[q.id] = q.answerIndex;
  if (q.type === 'judge') answers[q.id] = q.answer;
  if (q.type === 'blank') answers[q.id] = q.answer;
  if (q.type === 'short') answers[q.id] = q.answer;
});
const res = E.gradePaper(paper2, answers);
ok('全对满分', res.score === res.full, res.score + '/' + res.full);
ok('得分率 1', Math.abs(res.ratio - 1) < 1e-9);
ok('分题型统计齐全', Object.keys(res.byType).length >= 2 && Object.values(res.byType).reduce((a, b) => a + b.count, 0) === paper2.questions.length, JSON.stringify(Object.keys(res.byType)));
const res0 = E.gradePaper(paper2, {});
ok('全空 0 分', res0.score === 0);
ok('全空错题数 = 题数', res0.wrongCount === paper2.questions.length);

console.log('\n[容量预估]');
const cap = E.estimateCapacity(CN, cfg);
ok('容量能给出每类数量', cap && typeof cap.choice === 'number' && cap.choice >= 4, JSON.stringify(cap));

console.log(`\n结果：${pass} 通过，${fail} 失败\n`);
process.exit(fail ? 1 : 0);
