const level = (value, label, description) => ({ value, label, description });

const domains = [
  {
    id: 'social', title: '与人相处',
    focus: '观察孩子是否会留意他人、回应互动，并根据熟悉程度调整相处方式。',
    levels: [
      level(1, '表现大致符合年龄特点', '多数时候愿意回应熟悉的人，也能在提醒下参与简单互动。'),
      level(2, '偶尔出现轻微差异', '有时显得被动、回避或只按自己的方式互动，但通常还能被带回互动。'),
      level(3, '差异较明显且经常出现', '经常很难加入来回互动，对他人的靠近或邀请回应有限，并影响日常相处。'),
      level(4, '差异突出并广泛影响生活', '在多种场合持续很少回应他人或强烈抗拒互动，家人很难建立共同活动。')
    ],
    scenes: ['叫名字、分享玩具或点心时的回应', '与家人玩轮流游戏时', '遇到不熟悉的大人或同龄孩子时'],
    selectionTip: '不要只看孩子是否“听话”，重点回忆互动是否有来有回，以及这种表现是否在不同场景持续出现。',
    resultInsight: '这一项反映日常社交回应和互动持续性。分数较高时，可记录孩子更容易互动的人、活动和环境。'
  },
  {
    id: 'imitation', title: '模仿',
    focus: '观察孩子能否看见或听见示范后，模仿动作、声音或简单做法。',
    levels: [
      level(1, '模仿能力大致符合年龄特点', '常能模仿熟悉动作或声音，较新的示范经过提醒也能尝试。'),
      level(2, '需要更多提示或等待', '简单模仿通常可以，但速度较慢、选择性明显或需要重复示范。'),
      level(3, '经常难以完成模仿', '即使多次示范和帮助，也常只模仿一部分或与示范关系不大。'),
      level(4, '在多类模仿中都明显困难', '动作、声音和物品操作等多种模仿都很少出现，持续帮助仍难建立。')
    ],
    scenes: ['跟着拍手、挥手或做儿歌动作', '学大人使用杯子、梳子等物品', '模仿一个简单声音或词语'],
    selectionTip: '区分“不会模仿”和“当时不想配合”，可在孩子放松且感兴趣时多观察几次。',
    resultInsight: '模仿是学习新动作和沟通方式的重要途径。可记录孩子最愿意模仿的内容及需要多少提示。'
  },
  {
    id: 'emotion', title: '情绪反应',
    focus: '观察情绪的强度、持续时间，以及是否与当时情境大致相称。',
    levels: [
      level(1, '情绪反应大致合宜', '开心、难过或生气通常有可理解的原因，也能在合理时间内缓和。'),
      level(2, '偶有偏强或偏弱反应', '有时反应比预期更大、更久或不明显，但安抚和转移通常有效。'),
      level(3, '不相称反应经常发生', '经常因小变化出现强烈或持久情绪，或在明显事件中反应很少，影响活动继续。'),
      level(4, '情绪调节持续非常困难', '多种日常情境都可能引发难以理解或很难缓和的反应，需要大量照护介入。')
    ],
    scenes: ['被拒绝、等待或活动结束时', '受到表扬、受伤或与家人重逢时', '从兴奋恢复平静的过程'],
    selectionTip: '以最近一个月的通常情况为准，不要把一次生病、困倦或特别事件当成长期表现。',
    resultInsight: '这一项关注情绪与情境的匹配及恢复能力。记录触发因素和有效安抚方式比只记“闹情绪”更有帮助。'
  },
  {
    id: 'body', title: '身体运用',
    focus: '观察走、跑、坐姿和手部动作是否协调，以及是否反复出现特殊身体动作。',
    levels: [
      level(1, '身体运用大致自然', '日常动作与年龄和能力大致相符，偶尔的小习惯不影响活动。'),
      level(2, '有轻微特殊或笨拙表现', '偶尔出现重复动作、姿势特别或协调欠佳，经提醒多能继续活动。'),
      level(3, '特殊动作较频繁', '摇晃、转圈、踮脚、摆手或身体紧绷等经常出现，并干扰游戏或生活。'),
      level(4, '特殊身体表现明显主导活动', '长时间或强烈重复身体动作，难以中断，或动作问题显著影响安全与日常参与。')
    ],
    scenes: ['兴奋、等待或无聊时的身体动作', '跑跳、上下楼和坐桌活动时', '被打断重复动作后的反应'],
    selectionTip: '正常儿童也会偶尔转圈或摆手，需综合频率、持续时间、能否转移和对生活的影响。',
    resultInsight: '可进一步记录特殊动作在何时出现、持续多久，以及是否伴随兴奋、压力或感官需求。'
  },
  {
    id: 'objects', title: '物体使用',
    focus: '观察孩子是否按物品常见功能玩耍，也能否发展出多样、灵活的玩法。',
    levels: [
      level(1, '物品使用大致灵活', '能按常见功能使用玩具和生活用品，也会尝试不同玩法。'),
      level(2, '偶尔偏好单一玩法', '有时反复排列、旋转或关注局部，但通常也能接受其他玩法。'),
      level(3, '单一或特殊使用较突出', '经常只关注物品某个部分或固定玩法，很难跟随他人扩展游戏。'),
      level(4, '特殊物品使用广泛而持续', '在多类物品上都表现出强烈固定方式，阻止时反应明显，功能性游戏很少。')
    ],
    scenes: ['玩小汽车、积木、玩偶时', '使用杯子、勺子、梳子等用品时', '别人改变玩具摆放或示范新玩法时'],
    selectionTip: '喜欢重复玩不一定异常，重点看孩子是否还能接受新玩法，以及固定玩法是否占据大部分活动。',
    resultInsight: '这一项可帮助整理游戏的灵活性。可记录孩子已有的功能性玩法和最容易扩展的兴趣。'
  },
  {
    id: 'change', title: '适应变化',
    focus: '观察日程、路线、顺序或规则发生变化时，孩子能否理解并逐步调整。',
    levels: [
      level(1, '通常能适应变化', '可能短暂不高兴，但经过解释或提醒能进入新安排。'),
      level(2, '对部分变化较敏感', '需要提前告知、重复解释或更多安抚，之后多数能继续。'),
      level(3, '经常强烈抗拒变化', '小变化也可能引起较大反应，恢复慢，并明显限制家庭安排。'),
      level(4, '固定需求广泛且难以调整', '多类日常活动都必须按特定方式进行，变化常导致长时间强烈反应。')
    ],
    scenes: ['出门路线、吃饭座位或睡前流程改变时', '喜欢的活动被暂停或替换时', '物品位置或游戏规则变化时'],
    selectionTip: '年龄小的孩子本就需要规律感，请比较同龄表现，并看准备和解释能否明显帮助。',
    resultInsight: '可记录最难接受的变化、提前多久告知有效，以及图片、倒计时或替代选项是否有帮助。'
  },
  {
    id: 'visual', title: '视觉反应',
    focus: '观察孩子如何看人和物，是否能灵活转移视线并利用视觉信息参与活动。',
    levels: [
      level(1, '视觉使用大致自然', '会看向重要的人或物，能跟随指向，并按需要转移视线。'),
      level(2, '偶有特殊看法或回避', '有时从侧面、很近处看物体，或眼神接触较短，但仍能完成多数活动。'),
      level(3, '特殊视觉反应较频繁', '经常凝视光影、物体局部或回避看人，影响理解提示和共同活动。'),
      level(4, '视觉使用明显受限或异常突出', '多数场景都难以用视觉配合互动，或长时间沉浸于特殊视觉刺激且难转移。')
    ],
    scenes: ['别人指向远处物品时是否跟随', '看绘本、屏幕、转动物或光影时', '需要看脸部表情理解情境时'],
    selectionTip: '不要把“眼神接触时间长”当作唯一标准，重点是孩子能否用视觉获取和分享有用信息。',
    resultInsight: '记录孩子在哪些距离、光线和活动中更容易看与跟随，有助于理解环境因素。'
  },
  {
    id: 'listening', title: '听觉反应',
    focus: '观察孩子对名字、语言和环境声音的反应是否稳定，并能否找到声源。',
    levels: [
      level(1, '听觉反应大致稳定', '通常能回应名字和重要声音，也能理解与年龄相符的口头提示。'),
      level(2, '偶尔反应不稳定', '专注时可能像没听见，或对某些声音偏敏感，但提醒后多能回应。'),
      level(3, '听觉反应明显不一致', '经常不回应名字或普通声音，却对特定细小声音强烈注意，影响沟通。'),
      level(4, '多种听觉反应持续突出', '在多场景下很难利用声音信息，或对日常声音反应极强并严重影响活动。')
    ],
    scenes: ['背后用正常音量叫名字时', '吸尘器、吹风机、冲水或突然声响时', '听一步口头指令时'],
    selectionTip: '持续像没听见也可能与听力、注意或理解有关，不能仅凭本项判断原因。',
    resultInsight: '若持续对名字或语言反应偏低，可同时记录声源距离和环境噪音，并考虑咨询听力评估。'
  },
  {
    id: 'sensory', title: '味觉、嗅觉与触觉反应',
    focus: '观察孩子对食物味道、气味、衣物触感、洗护和疼痛等刺激的反应。',
    levels: [
      level(1, '感官反应大致不影响生活', '有个人偏好但能接受日常照护、常见食物和触碰。'),
      level(2, '部分刺激下反应偏强或偏弱', '对少数材质、味道或触碰明显挑剔，但调整后多数活动可以完成。'),
      level(3, '感官差异经常影响生活', '明显回避或追求多类刺激，造成穿衣、进食、清洁或外出困难。'),
      level(4, '感官反应广泛且影响显著', '日常照护和饮食长期受强烈感官反应限制，或对疼痛和危险刺激反应异常。')
    ],
    scenes: ['刷牙、洗头、剪指甲和穿不同材质衣物时', '尝试新食物或闻到气味时', '轻微磕碰、冷热或脏手时'],
    selectionTip: '普通挑食不等于感官问题，请看食物范围是否持续缩小、营养和家庭生活是否受到影响。',
    resultInsight: '可按“回避什么、追求什么、如何影响生活”记录，而不是简单写成敏感或不敏感。'
  },
  {
    id: 'fear', title: '恐惧或紧张反应',
    focus: '观察孩子面对危险、陌生事物或分离时，警觉程度是否与情境大致相称。',
    levels: [
      level(1, '恐惧反应大致合宜', '会避开明显危险，也能在大人支持下逐渐接近陌生事物。'),
      level(2, '偶有过度担心或警觉不足', '对少数普通事物很害怕，或偶尔忽略风险，但提醒和陪伴通常有效。'),
      level(3, '反应经常与情境不相称', '对多种无害事物强烈恐惧，或反复接近明显危险，需要持续看护。'),
      level(4, '恐惧或风险意识问题严重影响生活', '强烈恐惧广泛限制外出和活动，或极少察觉危险并带来现实安全风险。')
    ],
    scenes: ['遇到陌生人、动物、电梯或新环境时', '靠近马路、高处、热源或水边时', '与照护者短暂分开时'],
    selectionTip: '把真实危险和无害刺激分开观察；若涉及走失或冲向危险，应优先处理现实安全。',
    resultInsight: '记录具体触发物、孩子如何表达害怕，以及陪伴后多久恢复，可帮助判断影响程度。'
  },
  {
    id: 'verbal', title: '语言沟通',
    focus: '观察孩子如何用声音、词语或句子表达需要、分享信息并进行来回交流。',
    levels: [
      level(1, '语言使用大致符合其能力阶段', '能用现有语言表达和回应，语言主要用于有意义的沟通。'),
      level(2, '语言沟通有轻微特殊之处', '可能较少主动、重复听过的话或语调特别，但多数时候仍能传达意思。'),
      level(3, '语言的沟通作用明显受限', '经常重复、答非所问或只围绕固定话题，来回交流较困难。'),
      level(4, '有效语言沟通非常有限', '很少用语言有目的地与人沟通，或大量语言难以被他人理解和接续。')
    ],
    scenes: ['想要帮助、拒绝或分享发现时', '回答简单问题并继续对话时', '出现重复台词、自言自语或特殊语调时'],
    selectionTip: '无口语儿童也可能通过其他方式有效沟通；本项只看语言，不把所有沟通能力混在一起。',
    resultInsight: '可分别记录主动表达、回应别人和来回交流的表现，避免只用“会说多少词”概括。'
  },
  {
    id: 'nonverbal', title: '非语言沟通',
    focus: '观察孩子是否使用指向、手势、表情、身体朝向和视线来表达或理解意思。',
    levels: [
      level(1, '非语言沟通大致自然', '会用多种手势和表情表达，也能理解他人的常见非语言提示。'),
      level(2, '非语言方式较少或略显生硬', '会用部分手势，但种类少、配合不够或需要提醒。'),
      level(3, '非语言沟通明显有限', '很少主动指给别人看，手势与表情较难被理解，也常漏掉他人提示。'),
      level(4, '几乎难以依靠非语言方式交流', '在多种场景中都很少使用或理解手势、表情和视线，沟通明显受阻。')
    ],
    scenes: ['想要拿不到的东西时如何表示', '看到有趣事物时是否指给别人看', '理解摇头、招手、表情和身体朝向时'],
    selectionTip: '拉着大人的手去拿东西也属于沟通，但要看是否还会指、看、展示或配合表情分享意图。',
    resultInsight: '可记录孩子已经会用的手势，以及表达需求和分享兴趣时使用方式是否不同。'
  },
  {
    id: 'activity', title: '活动水平',
    focus: '观察活动量、坐定和转换活动的能力是否与年龄、场景和睡眠状态相称。',
    levels: [
      level(1, '活动水平大致合宜', '在需要动和需要安静的场景中，经过正常提醒能作相应调整。'),
      level(2, '偶尔过多或过少', '部分场景明显坐不住、动作慢或显得被动，但日常活动仍可完成。'),
      level(3, '活动水平经常影响参与', '多数活动中都过度奔跑、难停下，或明显缺乏主动，需要大量协助。'),
      level(4, '活动状态极端且广泛影响生活', '活动过多或过少持续存在，显著影响进食、学习、睡眠、安全或家庭外出。')
    ],
    scenes: ['吃饭、看书或等待时能否短暂坐定', '户外活动后的恢复和转换', '自由活动时是否能主动开始并完成一件事'],
    selectionTip: '先排除睡眠不足、生病和环境过于单调等短期因素，再判断最近一个月的通常水平。',
    resultInsight: '建议同时记录活动量、持续注意和转换能力，以及睡眠、场地与任务难度的影响。'
  },
  {
    id: 'cognitive', title: '认知反应的一致性',
    focus: '观察孩子在不同时间和表达方式下，理解和解决相似任务的表现是否相对稳定。',
    levels: [
      level(1, '反应与能力大致一致', '熟悉任务表现较稳定，新任务在示范后也能逐步学习。'),
      level(2, '能力表现偶有明显落差', '某些内容做得很好、相近任务却困难，提示方式改变后常能改善。'),
      level(3, '能力差异较大且经常出现', '会完成较难的特定任务，却在简单日常理解或迁移中持续困难。'),
      level(4, '反应极不一致并影响日常判断', '各类任务表现差异非常突出，所学技能很难换场景使用，需要大量个别提示。')
    ],
    scenes: ['在家会做的事换到外面是否还能做', '听口头要求与看示范时表现是否不同', '记住感兴趣信息与处理日常指令的差别'],
    selectionTip: '兴趣、语言理解和任务熟悉度都会影响表现，请比较相近条件，而不是只比较题目难易。',
    resultInsight: '记录孩子在哪种提示下表现最好，以及技能能否迁移到新人物、地点和材料。'
  },
  {
    id: 'overall', title: '整体观察印象',
    focus: '综合前14项，判断这些特点在不同场景中的广泛程度和对日常生活的总体影响。',
    levels: [
      level(1, '整体差异不明显', '大多数领域表现与年龄和发展阶段大致相符，少数差异不明显影响生活。'),
      level(2, '整体存在轻微关注点', '若干领域出现可观察差异，但支持和调整后多数日常活动可以进行。'),
      level(3, '整体差异较明显', '多个领域的持续表现互相叠加，已明显影响沟通、学习、照护或家庭参与。'),
      level(4, '整体差异广泛且影响突出', '多领域表现持续、强烈并广泛影响日常生活，需要系统的专业了解与支持。')
    ],
    scenes: ['比较家庭、外出和集体环境中的共同表现', '回顾沟通、游戏、照护与安全受到的总体影响', '考虑这些特点是否持续至少一个月'],
    selectionTip: '这一项不是凭直觉贴标签，应回看前14项证据；如果拿不准，选择较保守等级并记录疑问。',
    resultInsight: '整体分数只能帮助整理观察，不能代替直接行为观察、发育史了解和专业判断。'
  }
];


const bandDefinitions = [
  { min: 15, max: 29.99, key: 'below-reference', title: '未达到常用参考分界', text: '本次家长自填分数未达到常用参考分界。低分不能单独排除发育方面的关注；如日常仍有持续担忧，建议记录具体表现并咨询专业人员。' },
  { min: 30, max: 35.99, key: 'further-understanding', title: '需要进一步了解', text: '本次分数进入需要进一步了解的参考区间。建议带上具体生活观察，向儿童保健、发育行为儿科或其他合适的专业人员咨询。' },
  { min: 36, max: 60, key: 'professional-assessment', title: '建议尽快寻求专业评估', text: '本次分数较高，建议尽快寻求专业评估，以便结合直接观察、发育情况和家庭反馈作进一步了解。' }
];

function validateAnswers(answers) {
  const values = Object.values(answers ?? {});
  if (values.length !== 15) throw new Error('请完成全部15项后再生成结果');
  if (!values.every(value => Number.isInteger(value) && value >= 1 && value <= 4)) {
    throw new Error('每项答案必须是1至4的整数');
  }
  return true;
}

function calculateTotal(answers) {
  validateAnswers(answers);
  return Object.values(answers).reduce((sum, value) => sum + value, 0);
}

function getBand(total) {
  if (!Number.isFinite(total) || total < 15 || total > 60) throw new Error('总分必须在15至60之间');
  return bandDefinitions.find(item => total >= item.min && total <= item.max);
}

function getTopDomains(answers, domains, limit = 3) {
  validateAnswers(answers);
  return domains
    .map((domain, index) => ({ ...domain, score: answers[domain.id], originalIndex: index }))
    .sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex)
    .slice(0, limit);
}

function buildSafetyNotices(signals = {}) {
  const notices = [];
  if (signals.regression) notices.push({ level: 'urgent', text: '你提到孩子近期出现已经会的能力明显退步。请不要只依赖本次分数，建议尽快向儿童保健、发育行为儿科或其他合适的专业人员咨询。' });
  if (signals.selfInjury || signals.elopement || signals.pica) notices.push({ level: 'urgent', text: '你提到了自伤、走失/冲向危险或吞食异物等现实安全风险。请先加强现场看护、减少危险暴露，并尽快寻求专业帮助；紧急危险时请立即联系当地急救。' });
  if (signals.hearingConcern) notices.push({ level: 'attention', text: '你提到孩子持续像没听见或对声音反应不稳定。原因可能不止一种，可同时考虑正规听力评估。' });
  return notices;
}

function buildResult(answers, domains, signals = {}) {
  const total = calculateTotal(answers);
  return {
    total,
    band: getBand(total),
    topDomains: getTopDomains(answers, domains),
    details: domains.map(domain => ({ ...domain, score: answers[domain.id], selected: domain.levels[answers[domain.id] - 1] })),
    notices: buildSafetyNotices(signals)
  };
}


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


