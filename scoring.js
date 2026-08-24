const bandDefinitions = [
  { min: 15, max: 29.99, key: 'below-reference', title: '未达到常用参考分界', text: '本次家长自填分数未达到常用参考分界。低分不能单独排除发育方面的关注；如日常仍有持续担忧，建议记录具体表现并咨询专业人员。' },
  { min: 30, max: 35.99, key: 'further-understanding', title: '需要进一步了解', text: '本次分数进入需要进一步了解的参考区间。建议带上具体生活观察，向儿童保健、发育行为儿科或其他合适的专业人员咨询。' },
  { min: 36, max: 60, key: 'professional-assessment', title: '建议尽快寻求专业评估', text: '本次分数较高，建议尽快寻求专业评估，以便结合直接观察、发育情况和家庭反馈作进一步了解。' }
];

export function validateAnswers(answers) {
  const values = Object.values(answers ?? {});
  if (values.length !== 15) throw new Error('请完成全部15项后再生成结果');
  if (!values.every(value => Number.isInteger(value) && value >= 1 && value <= 4)) {
    throw new Error('每项答案必须是1至4的整数');
  }
  return true;
}

export function calculateTotal(answers) {
  validateAnswers(answers);
  return Object.values(answers).reduce((sum, value) => sum + value, 0);
}

export function getBand(total) {
  if (!Number.isFinite(total) || total < 15 || total > 60) throw new Error('总分必须在15至60之间');
  return bandDefinitions.find(item => total >= item.min && total <= item.max);
}

export function getTopDomains(answers, domains, limit = 3) {
  validateAnswers(answers);
  return domains
    .map((domain, index) => ({ ...domain, score: answers[domain.id], originalIndex: index }))
    .sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex)
    .slice(0, limit);
}

export function buildSafetyNotices(signals = {}) {
  const notices = [];
  if (signals.regression) notices.push({ level: 'urgent', text: '你提到孩子近期出现已经会的能力明显退步。请不要只依赖本次分数，建议尽快向儿童保健、发育行为儿科或其他合适的专业人员咨询。' });
  if (signals.selfInjury || signals.elopement || signals.pica) notices.push({ level: 'urgent', text: '你提到了自伤、走失/冲向危险或吞食异物等现实安全风险。请先加强现场看护、减少危险暴露，并尽快寻求专业帮助；紧急危险时请立即联系当地急救。' });
  if (signals.hearingConcern) notices.push({ level: 'attention', text: '你提到孩子持续像没听见或对声音反应不稳定。原因可能不止一种，可同时考虑正规听力评估。' });
  return notices;
}

export function buildResult(answers, domains, signals = {}) {
  const total = calculateTotal(answers);
  return {
    total,
    band: getBand(total),
    topDomains: getTopDomains(answers, domains),
    details: domains.map(domain => ({ ...domain, score: answers[domain.id], selected: domain.levels[answers[domain.id] - 1] })),
    notices: buildSafetyNotices(signals)
  };
}
