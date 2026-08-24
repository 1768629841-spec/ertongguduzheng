import { domains } from './content.js';
import { buildResult } from './scoring.js';

const state = { profile: {}, signals: {}, answers: {}, currentIndex: 0, view: 'start' };
const $ = selector => document.querySelector(selector);
const views = ['start','question','review','result'];

function showView(name) {
  state.view = name;
  for (const view of views) $(`#${view}-view`).hidden = view !== name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function radioValue(form, name) { return new FormData(form).get(name); }

function requiredCompletion(form) {
  const age = Number(form.elements.ageMonths.value);
  return [
    Number.isInteger(age) && age >= 24 && age <= 216,
    Boolean(form.elements.relationship.value),
    Boolean(radioValue(form, 'observedMonth'))
  ];
}

function updateRequiredProgress(form) {
  const completed = requiredCompletion(form).filter(Boolean).length;
  $('#required-progress').textContent = `${completed}/3`;
}

function focusFirstError(form, errorNames) {
  const firstName = errorNames[0];
  const field = document.querySelector(`[data-field="${firstName}"]`);
  const control = firstName === 'observedMonth' ? form.querySelector('[name="observedMonth"]') : form.elements[firstName];
  field.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => control.focus({ preventScroll: true }), 350);
}

function validateStart(form) {
  const age = Number(form.elements.ageMonths.value);
  const relationship = form.elements.relationship.value;
  const observedMonth = radioValue(form, 'observedMonth');
  const errors = {
    ageMonths: Number.isInteger(age) && age >= 24 && age <= 216 ? '' : '请输入24至216之间的整数月龄',
    relationship: relationship ? '' : '请选择填写人与儿童的关系',
    observedMonth: observedMonth ? '' : '请选择是否已观察至少一个月'
  };
  Object.entries(errors).forEach(([key, message]) => {
    $(`[data-error="${key}"]`).textContent = message;
    document.querySelector(`[data-field="${key}"]`).classList.toggle('field-error', Boolean(message));
  });
  const errorNames = Object.entries(errors).filter(([, message]) => message).map(([key]) => key);
  if (errorNames.length) {
    $('#start-error-summary').textContent = `还有 ${errorNames.length} 项必填信息未完成，请先补充红框内容`;
    $('#start-error-summary').hidden = false;
    focusFirstError(form, errorNames);
    return false;
  }
  $('#start-error-summary').hidden = true;
  state.profile = { ageMonths: age, relationship, observedMonth };
  for (const key of ['regression','hearingConcern','selfInjury','elopement','pica']) state.signals[key] = radioValue(form, key) === 'yes';
  return true;
}

function renderQuestion() {
  const domain = domains[state.currentIndex];
  $('#progress-text').textContent = `${state.currentIndex + 1} / ${domains.length}`;
  $('#progress-bar').style.width = `${((state.currentIndex + 1) / domains.length) * 100}%`;
  $('#question-number').textContent = `第 ${state.currentIndex + 1} 项`;
  $('#question-title').textContent = domain.title;
  $('#question-focus').textContent = domain.focus;
  $('#scene-list').innerHTML = domain.scenes.map(scene => `<li>${scene}</li>`).join('');
  $('#selection-tip').textContent = domain.selectionTip;
  $('#level-options').innerHTML = domain.levels.map(item => `<label class="level-option"><input type="radio" name="domainLevel" value="${item.value}" ${state.answers[domain.id] === item.value ? 'checked' : ''}><span class="level-head"><span class="level-number">${item.value}</span>${item.label}</span><p>${item.description}</p></label>`).join('');
  $('#prev-button').disabled = state.currentIndex === 0;
  $('#next-button').textContent = state.currentIndex === domains.length - 1 ? '进入复核' : '下一项';
  $('#question-error').textContent = '';
}

function saveCurrentAnswer() {
  const checked = document.querySelector('input[name="domainLevel"]:checked');
  if (!checked) { $('#question-error').textContent = '请选择最接近通常表现的一项'; return false; }
  state.answers[domains[state.currentIndex].id] = Number(checked.value);
  return true;
}

function renderReview() {
  $('#review-list').innerHTML = domains.map((domain, index) => {
    const score = state.answers[domain.id];
    const chosen = domain.levels[score - 1];
    return `<button class="review-item" type="button" data-edit-index="${index}"><span class="review-score">${score}</span><span><strong>${index + 1}. ${domain.title}</strong><small>${chosen.label}</small></span><span aria-hidden="true">修改 ›</span></button>`;
  }).join('');
  $('#high-score-reminder').hidden = Object.values(state.answers).filter(score => score === 4).length < 5;
  document.querySelectorAll('[data-edit-index]').forEach(button => button.addEventListener('click', () => editAnswer(Number(button.dataset.editIndex))));
}

function editAnswer(index) {
  state.currentIndex = index;
  renderQuestion();
  showView('question');
}

function renderResult() {
  const result = buildResult(state.answers, domains, state.signals);
  $('#result-score').textContent = result.total;
  $('#result-band-title').textContent = result.band.title;
  $('#result-band-text').textContent = result.band.text;
  $('#safety-notices').innerHTML = result.notices.map(item => `<div class="notice ${item.level}"><strong>优先提醒</strong><p>${item.text}</p></div>`).join('');
  $('#top-domains').innerHTML = result.topDomains.map(item => `<article class="top-card"><span class="badge">${item.score}分</span><h3>${item.title}</h3><p>${item.resultInsight}</p></article>`).join('');
  $('#result-details').innerHTML = result.details.map((item, index) => `<article class="detail-item"><div class="detail-head"><strong>${index + 1}. ${item.title}</strong><span class="detail-score">${item.score} / 4</span></div><p>${item.selected.label}：${item.selected.description}</p><small>${item.resultInsight}</small></article>`).join('');
  $('#report-date').textContent = `生成日期：${new Date().toLocaleDateString('zh-CN')}`;
  $('#report-profile').textContent = `${state.profile.ageMonths}月龄 · ${state.profile.relationship}填写 · ${state.profile.observedMonth === 'yes' ? '观察已满一个月' : '观察未满一个月'}`;
  showView('result');
}

function resetAssessment() {
  if (!window.confirm('重新测评会清空当前答案，是否继续？')) return;
  state.profile = {}; state.signals = {}; state.answers = {}; state.currentIndex = 0;
  $('#start-form').reset();
  updateRequiredProgress($('#start-form'));
  $('#start-error-summary').hidden = true;
  document.querySelectorAll('[data-field]').forEach(field => field.classList.remove('field-error'));
  showView('start');
}

$('#start-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!validateStart(event.currentTarget)) return;
  state.currentIndex = 0; renderQuestion(); showView('question');
});
$('#start-form').addEventListener('input', event => updateRequiredProgress(event.currentTarget));
$('#start-form').addEventListener('change', event => updateRequiredProgress(event.currentTarget));
$('#next-button').addEventListener('click', () => {
  if (!saveCurrentAnswer()) return;
  if (state.currentIndex < domains.length - 1) { state.currentIndex += 1; renderQuestion(); }
  else { renderReview(); showView('review'); }
});
$('#prev-button').addEventListener('click', () => { if (state.currentIndex > 0) { saveCurrentAnswer(); state.currentIndex -= 1; renderQuestion(); } });
$('#exit-button').addEventListener('click', () => { if (window.confirm('退出会清空本次答案，是否继续？')) { state.answers = {}; showView('start'); } });
$('#back-to-questions').addEventListener('click', () => editAnswer(domains.length - 1));
$('#generate-result').addEventListener('click', () => { try { renderResult(); } catch (error) { $('#review-error').textContent = error.message; } });
$('#edit-answers').addEventListener('click', () => { renderReview(); showView('review'); });
$('#reset-button').addEventListener('click', resetAssessment);

export { editAnswer, renderReview, renderResult, resetAssessment };
