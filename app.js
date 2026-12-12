(() => {
  const STORAGE_KEY = 'happy-forest-home-v2';
  const USERS = {
    panda: { name: '小熊猫', short: '熊', className: 'panda' },
    crab: { name: '小螃蟹', short: '蟹', className: 'crab' }
  };
  const ROUTES = {
    overview: '森林总览', scenes: '生活场景', house: '房屋摸底', requirements: '需求清单',
    style: '风格与系统', spaces: '空间方案', inspiration: '灵感池', execution: '执行与复盘'
  };
  const PRIORITIES = { must: '必须', nice: '最好', optional: '可选' };
  const SPACE_NAMES = ['全屋', '玄关', '主卧', '次卧', '客厅', '餐厨', '阳台', '卫生间'];
  const SPACE_COLORS = ['#e1e6d9', '#eee1cc', '#e4dfd4', '#e0e6df', '#e8e2d2', '#eedfd5', '#dfe7e4', '#e5e3dc'];

  const baseScenes = [
    { id: 's1', title: '前一晚准备，第二天直接出门', summary: '提前准备次日衣物、外套和简单的运动用品，减少早晨翻找与来回走动。', route: '卧室次净衣 → 玄关外套与运动用品 → 直接出门', priority: 'must', tags: ['高频', '两人'] },
    { id: 's2', title: '进门、换鞋与外套挂放', summary: '一进门就能坐下换鞋，拖鞋、外出鞋和大衣各有顺手的位置，不妨碍小狗进出。', route: '进门 → 坐下换鞋 → 挂外套 → 鞋履归位', priority: 'must', tags: ['高频', '两人', '狗狗'] },
    { id: 's3', title: '游泳、网球与运动用品归位', summary: '一个网球拍和两人的简单游泳装备有固定位置，湿泳衣洗净后直接去阳台。', route: '干净装备归位 → 泳衣清洗 → 阳台沥水晾晒', priority: 'must', tags: ['高频', '运动'] },
    { id: 's4', title: '狗狗在家自由、安全地通行', summary: '通过适合哈瓦那犬体型的小狗门，让它不必每次依赖人开门，也兼顾安全与隔声。', route: '实际测量体型与通过姿态 → 核查门体 → 确定小狗门', priority: 'must', tags: ['高频', '狗狗'] },
    { id: 's5', title: '遛狗回家后的擦脚与晾干', summary: '在玄关短暂停留擦脚，用品就近收纳、通风晾干，同时保持入户通道顺畅。', route: '遛狗回家 → 玄关擦脚 → 用品晾干 → 干净进入室内', priority: 'must', tags: ['高频', '狗狗'] },
    { id: 's6', title: '湿物处理、晾衣与净污分区', summary: '洗净后的泳衣、湿毛巾集中去阳台沥水晾干，干净装备与待处理湿物不混放。', route: '湿物清洗 → 阳台沥水 → 通风晾晒 → 净物归位', priority: 'must', tags: ['高频', '家政'] },
    { id: 's7', title: '次卧单人办公与临时留宿', summary: '约9㎡次卧以高频单人办公为主，L型桌与1.2m床并存，留宿不削弱桌面和座椅活动。', route: '实测房间 → 排布L型桌与床 → 校核座椅和通行空间', priority: 'must', tags: ['高频', '专注'] },
    { id: 's8', title: '做饭与两人放松用餐', summary: '匹配每周做几次饭的真实频率，备餐顺手、常用物品好拿、饭后容易收拾。', route: '备餐 → 烹饪 → 两人用餐 → 餐后清理', priority: 'must', tags: ['两人', '日常'] },
    { id: 's9', title: '客厅观影、阅读与小狗陪伴', summary: '两人和小狗一起观影，也能一人观影、一人阅读，灯光、视线和声音尽量少干扰。', route: '共同观影 ⇄ 一人观影＋一人阅读，无需搬动家具', priority: 'must', tags: ['高频', '两人', '狗狗'] },
    { id: 's10', title: '亲友来访与偶尔留宿', summary: '保留次卧临时留宿能力，低频聚会不抢占客厅和次卧的长期核心功能。', route: '短聚为主 → 偶尔使用次卧留宿 → 不为低频增加过多家具', priority: 'optional', tags: ['低频', '亲友'] }
  ];

  const baseRequirements = [
    ['r1', '玄关', '设置一个不妨碍通行的换鞋坐点', '坐着换鞋是高频动作，需要与鞋柜、挂衣和狗狗擦脚位置一起排布。', 'must'],
    ['r2', '玄关', '拖鞋与外出鞋收进明确、顺手的鞋柜', '柜体底部不做开放格，减少积灰与狗狗接触物品的机会。', 'must'],
    ['r3', '玄关', '设置大衣、冲锋衣的次日暂存位置', '采用挂钩或墙面横向衣架，具体形式与高度待现场实测。', 'must'],
    ['r4', '玄关', '为1个网球拍和少量干净运动用品保留固定位', '不按大型器材或大量运动装备估算容量。', 'nice'],
    ['r5', '玄关', '设置狗狗擦脚、用品收纳与通风晾干位置', '擦脚用品与干净用品分隔，兼顾滴水、通风和清洁。', 'must'],
    ['r6', '玄关', '玄关及入户相关柜体底部不做开放格', '这是已经明确的设计边界。', 'must'],
    ['r7', '主卧', '设置与干净衣物分开的次净衣区', '可用独立衣架或其他开放、易拿取的形式，避免变成长期堆积区。', 'must'],
    ['r8', '主卧', '袜子采用成对、分隔、易识别的收纳方式', '拿取一双时不弄乱其他袜子。', 'nice'],
    ['r9', '主卧', '评估门体并安装适合哈瓦那犬的小狗门', '尺寸结合肩宽、背长、腹部离地高度与通过姿态，不能只按29cm站高开洞。', 'must'],
    ['r10', '次卧', '以单人办公为主，配置70–80cm宽L型桌', '实测后确定两边长度和方向，保证座椅后移、起身和床侧通行。', 'must'],
    ['r11', '次卧', '配置1.2m床，保留临时留宿能力', '床和留宿功能不能明显削弱高频办公体验。', 'nice'],
    ['r12', '次卧', '不做衣柜，也不按双人长期办公设计', '局部收纳按真实设备、阅读和文件需要补充。', 'must'],
    ['r13', '客厅', '优先满足两人与小狗共同观影', '观影座位舒适，并为小狗共同停留留出位置。', 'must'],
    ['r14', '客厅', '支持一人观影、一人阅读同时进行', '阅读位配置独立局部照明，控制眩光、视线与声音干扰。', 'must'],
    ['r15', '客厅', '不为低频聚会或临时办公牺牲核心布局', '运动、聚会与临时办公仅作为弹性需求。', 'must'],
    ['r16', '餐厨', '常用餐具、烹饪用品和清洁用品各有固定位', '匹配每周数次做饭的频率，优化备餐、拿取和餐后清理。', 'must'],
    ['r17', '餐厨', '优先选择易清洁、易维护的台面与饰面', '不为展示性配置增加复杂设备。', 'nice'],
    ['r18', '阳台', '集中处理洗净后的湿物、沥水与晾晒', '玄关不承担全部湿物处理，阳台通过晾晒与通风控制异味。', 'must'],
    ['r19', '阳台', '净物、待处理湿物与家政用品分区', '核实可用面积、通风、日照、防水与排水条件。', 'must'],
    ['r20', '全屋', '狗狗可接触材料兼顾耐抓、耐磨、耐水与易清洁', '同时评估脚感和维护成本，不只看风格图片。', 'must'],
    ['r21', '全屋', '减少容易积灰或成为堆积区的开放格', '收纳服务真实动作和动线，不单纯增加柜体数量。', 'nice'],
    ['r22', '全屋', '不拆改户型，不进行硬装格局改造', '地板、饰面、灯光、家具、收纳和门体宠物设施可以更新。', 'must'],
    ['r23', '全屋', '不做整屋定制，优先可实施、可维护的局部更新', '服务方式可比较宜家全包或半包局部改造。', 'must'],
    ['r24', '全屋', '高频两人一狗生活优先于低频接待', '家的布局首先服务长期日常，而非偶尔来访。', 'must']
  ].map(([id, room, title, detail, priority]) => ({ id, room, title, detail, priority }));

  const baseVerifications = [
    ['v1', '玄关实测与通行校核', '墙面长度、门洞位置、通行净宽，以及换鞋凳、鞋柜和挂衣区的排布。'],
    ['v2', '狗狗体型与通过姿态', '记录肩宽、背长、腹部离地高度和实际钻洞姿态，再确定小狗门尺寸。'],
    ['v3', '卧室门体条件', '核查现有门能否改造；重做时同时考虑边缘安全、开合和隔声。'],
    ['v4', '次卧家具与活动范围', '实测约3m×3m房间，校核L型桌、1.2m床、座椅活动与通行空间。'],
    ['v5', '阳台家政条件', '核实家政区、晾衣区面积，以及通风、日照、防水、排水与净污分区。'],
    ['v6', '观影、阅读与小狗休息位置', '检查座位关系、局部照明、屏幕眩光和不同活动之间的干扰。'],
    ['v7', '全屋材料样板测试', '比较耐抓、耐磨、耐水、清洁便利和脚感，保留测试与选择依据。'],
    ['v8', '预算、工期与现状资料', '补充预算上限、期望工期、现状照片和带尺寸户型图。']
  ].map(([id, title, description]) => ({ id, title, description, done: false }));

  const baseSpaces = [
    { id: 'entry', name: '玄关', subtitle: '回家先松下来，也照顾好小狗', description: '换鞋、挂衣、少量运动用品和擦脚在同一动线上被妥善安放。', needs: ['坐着换鞋，鞋履就近收纳', '外套次日暂存与少量运动用品固定位', '狗狗擦脚、用品收纳和小规模晾干', '柜体底部不做开放格，保持通行净宽'], next: ['实测墙面、门洞和通行净宽', '比较挂钩与横向衣架的位置和高度', '验证换鞋、擦脚和狗狗进出是否互相干扰'] },
    { id: 'bedroom', name: '主卧', subtitle: '衣物有秩序，小狗有自由', description: '次净衣、细分配袜收纳与宠物通行共同服务轻松的日常。', needs: ['次净衣与长期干净衣物分开', '袜子成对、分隔、易识别', '评估门体改造或重做并安装小狗门', '次净衣区兼顾通风与视觉整洁'], next: ['测量狗狗实际体型与通过姿态', '核查门体结构、开合和隔声', '确定次净衣区的容量上限与位置'] },
    { id: 'study', name: '次卧', subtitle: '办公是日常，留宿是弹性', description: '约9㎡空间首先保证一张好用的L型桌，再安放1.2m床。', needs: ['只按单人长期办公设计', 'L型桌板宽度目标70–80cm', '配置1.2m床，保留偶尔留宿', '不做衣柜，补充必要的局部收纳'], next: ['实测并绘制房间尺寸图', '排布桌、床、座椅、开门与小狗通行', '校核座椅后移、起身和床侧通行'] },
    { id: 'living', name: '客厅', subtitle: '一起观影，也各自安静', description: '同一个客厅里，观影、阅读和小狗陪伴可以同时发生。', needs: ['共同观影与小狗陪伴优先', '阅读位有独立、舒适的局部照明', '减少灯光、视线和声音之间的干扰', '耐磨、耐抓、易清洁的可接触饰面'], next: ['确定观影位、阅读位与小狗休息位', '测试阅读灯与电视屏幕的眩光', '用真实家具尺寸校核布局'] },
    { id: 'kitchen', name: '餐厨', subtitle: '做几顿家常饭，好好一起吃饭', description: '不追求展示性设备，把备餐、拿取、收拾和两人用餐做顺手。', needs: ['匹配每周数次做饭的真实频率', '常用物品有固定、易拿取的位置', '台面与饰面易清洁、易维护', '两人用餐舒适、放松'], next: ['盘点常用餐具与烹饪用品', '梳理冰箱到备餐、烹饪、餐桌的动线', '核对插座、设备与清洁需求'] },
    { id: 'balcony', name: '阳台', subtitle: '湿物有去处，家政有秩序', description: '洗净后的泳衣、湿毛巾在这里集中沥水、晾晒和通风。', needs: ['集中处理洗净后的湿物', '净物、待处理湿物和家政用品分区', '通过晾晒与通风控制异味', '不妨碍正常通行和家务操作'], next: ['核实位置、面积、通风和日照', '检查防水、排水与使用安全', '规划晾晒设施和家政用品收纳'] },
    { id: 'whole', name: '全屋', subtitle: '材料与系统，默默支持生活', description: '地板、墙面、灯光和五金共同决定家是否耐用、舒适、好维护。', needs: ['可接触材料耐抓、耐磨、易清洁', '减少容易积灰的开放格', '不拆改户型，不做整屋定制', '物理性能与布局优先于风格表达'], next: ['收集材料样板并做维护测试', '梳理全屋照明场景与电位', '建立材料、产品和验收清单'] }
  ];

  function createDefaultState() {
    return {
      app: 'happy-forest', version: 1, currentUser: 'panda',
      scenes: baseScenes.map(item => ({ ...item, approvals: ['panda'], comments: [] })),
      requirements: baseRequirements.map(item => ({ ...item, approvals: ['panda'], comments: [] })),
      verifications: baseVerifications.map(item => ({ ...item })),
      house: { budget: '', timeline: '', floorplan: null, roomNotes: {} },
      style: { ratio: [60, 30, 10], approvals: ['panda'] },
      spaceMeta: Object.fromEntries(baseSpaces.map(space => [space.id, { status: '需求梳理', approvals: ['panda'], note: '' }])),
      inspirations: [
        { id: 'i1', title: '一进门，就能坐下来换鞋', source: '装修节目', space: '玄关', note: '换鞋凳和鞋柜放在一起，拖鞋不必摊在地面。再把外套挂放与小狗擦脚的位置一起考虑。', url: '', image: '', icon: 'home', cover: '#e7dfcf', likedBy: ['panda'], status: '待讨论', promoted: false },
        { id: 'i2', title: '阿尔托的曲木与柔和边界', source: '设计参考', space: '全屋', note: '用浅桦木、自然曲线和温暖触感做底色，让家具服务身体与日常，而不是先追求造型。', url: '', image: '', icon: 'leaf', cover: '#dfe5d6', likedBy: ['panda'], status: '待讨论', promoted: false },
        { id: 'i3', title: '包豪斯色彩，只做小面积停顿', source: '灵感假设', space: '客厅', note: '森林绿和暖白保持安静，陶土色或几何色块只出现在单椅、灯具和小物件上。', url: '', image: '', icon: 'palette', cover: '#ead9ce', likedBy: [], status: '待讨论', promoted: false }
      ],
      tasks: [
        { id: 't1', title: '完成生活场景与需求初稿', group: '设计准备', date: '', done: true },
        { id: 't2', title: '小熊猫与小螃蟹共同确认需求基线', group: '设计准备', date: '', done: false },
        { id: 't3', title: '完成全屋实测与现状照片归档', group: '房屋摸底', date: '', done: false },
        { id: 't4', title: '确认预算上限、工期与服务方式', group: '执行准备', date: '', done: false },
        { id: 't5', title: '至少三家按同一需求口径报价', group: '比价决策', date: '', done: false },
        { id: 't6', title: '材料样板、图纸与施工交底书面确认', group: '施工执行', date: '', done: false },
        { id: 't7', title: '按空间与系统完成竣工验收', group: '交付验收', date: '', done: false }
      ],
      quotes: [],
      reviews: [
        { id: 'week', title: '入住 1 周', subtitle: '先看动线是否顺手', score: 0, note: '' },
        { id: 'month', title: '入住 1 个月', subtitle: '检查收纳与清洁负担', score: 0, note: '' },
        { id: 'season', title: '入住 3 个月', subtitle: '复盘材料、灯光与真实习惯', score: 0, note: '' }
      ],
      activity: [{ id: 'a1', user: 'panda', text: '创建了「快乐森林」需求基线', at: new Date().toISOString() }]
    };
  }

  function normalizeState(raw) {
    const fallback = createDefaultState();
    if (!raw || typeof raw !== 'object') return fallback;
    return {
      ...fallback, ...raw,
      house: { ...fallback.house, ...(raw.house || {}) },
      style: { ...fallback.style, ...(raw.style || {}) },
      spaceMeta: { ...fallback.spaceMeta, ...(raw.spaceMeta || {}) },
      scenes: Array.isArray(raw.scenes) ? raw.scenes : fallback.scenes,
      requirements: Array.isArray(raw.requirements) ? raw.requirements : fallback.requirements,
      verifications: Array.isArray(raw.verifications) ? raw.verifications : fallback.verifications,
      inspirations: Array.isArray(raw.inspirations) ? raw.inspirations : fallback.inspirations,
      tasks: Array.isArray(raw.tasks) ? raw.tasks : fallback.tasks,
      quotes: Array.isArray(raw.quotes) ? raw.quotes : [],
      reviews: Array.isArray(raw.reviews) ? raw.reviews : fallback.reviews,
      activity: Array.isArray(raw.activity) ? raw.activity : fallback.activity,
      currentUser: USERS[raw.currentUser] ? raw.currentUser : 'panda'
    };
  }

  let state;
  try { state = normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY))); }
  catch { state = createDefaultState(); }
  let sceneFilter = 'all';
  let requirementFilter = 'all';
  let requirementQuery = '';
  let inspirationFilter = 'all';
  let executionTab = 'tasks';
  let toastTimer;

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');

  function icon(name, className = '') { return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`; }
  function esc(value = '') {
    return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }
  function safeUrl(value = '') {
    if (!String(value).trim()) return '';
    try {
      const url = new URL(value, window.location.href);
      return ['http:', 'https:'].includes(url.protocol) ? esc(url.href) : '';
    } catch { return ''; }
  }
  function safeImage(value = '') {
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(value)) return value;
    return safeUrl(value);
  }
  function uid(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`; }
  function userKey() { return USERS[state.currentUser] ? state.currentUser : 'panda'; }
  function userName() { return USERS[userKey()].name; }
  function isApproved(item) { return (item.approvals || []).includes(userKey()); }
  function bothApproved(item) { return ['panda', 'crab'].every(user => (item.approvals || []).includes(user)); }
  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }
  function toast(message) {
    const element = document.getElementById('toast');
    element.textContent = message;
    element.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => element.classList.remove('show'), 2400);
  }
  function addActivity(text) {
    state.activity.unshift({ id: uid('a'), user: userKey(), text, at: new Date().toISOString() });
    state.activity = state.activity.slice(0, 80);
  }
  function save(message) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      updateShell();
      if (message) toast(message);
    } catch { toast('本机存储空间不足，请先导出备份并移除大尺寸图片'); }
  }
  function updateShell() {
    const pending = state.requirements.filter(item => !bothApproved(item)).length;
    document.getElementById('pending-nav-count').textContent = pending;
    document.getElementById('inspiration-nav-count').textContent = state.inspirations.length;
    document.getElementById('current-identity-label').textContent = `当前：${userName()}`;
  }
  function avatar(user, approved = true) {
    const data = USERS[user];
    return `<span class="avatar ${data.className} ${approved ? 'approved' : ''}" title="${data.name}${approved ? '已确认' : '待确认'}">${data.short}</span>`;
  }
  function approvals(item) {
    return `<span class="approval-avatars">${avatar('panda', (item.approvals || []).includes('panda'))}${avatar('crab', (item.approvals || []).includes('crab'))}</span>`;
  }
  function priorityTag(priority) { return `<span class="tag ${priority}">${PRIORITIES[priority] || '最好'}</span>`; }
  function routeLink(route, label, className = 'text-link') {
    return `<button class="${className}" data-go="${route}">${label}${icon('arrow')}</button>`;
  }
  function navigate(route) {
    if (location.hash.slice(1) === route) render();
    else location.hash = route;
    closeSidebar();
  }
  function currentRoute() { return location.hash.slice(1) || 'overview'; }
  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-scrim').classList.remove('open');
  }

  function openModal(content, wide = false) {
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true">${content}</section></div>`;
    document.body.style.overflow = 'hidden';
    setTimeout(() => modalRoot.querySelector('input:not([type="hidden"]), textarea, select, button')?.focus(), 30);
  }
  function modalHeader(title, subtitle = '') {
    return `<div class="modal-header"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div><button class="icon-button modal-close" data-action="close-modal" aria-label="关闭">${icon('x')}</button></div>`;
  }
  function closeModal() { modalRoot.innerHTML = ''; document.body.style.overflow = ''; }

  function renderHero() {
    return `<section class="forest-hero">
      <div class="hero-content">
        <div class="hero-kicker">OUR HOME, OUR EVERYDAY</div>
        <h1 class="hero-title">把日子，<br>住进森林里。</h1>
        <p class="hero-description">这里记录小熊猫、小螃蟹和一只哈瓦那犬的生活。<br>从真实日常出发，一起把94㎡慢慢变成快乐森林。</p>
        <div class="hero-meta"><span>94㎡ · 两房</span><span>两人一狗</span><span>不拆改户型</span></div>
        <div class="hero-actions"><button class="button button-primary" data-go="scenes">继续梳理生活${icon('arrow')}</button><button class="button button-ghost" data-go="requirements">查看共同需求</button></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <svg viewBox="0 0 460 315" preserveAspectRatio="xMidYMax slice">
          <path d="M70 315C58 235 94 167 163 158c71-10 81 45 143 24 57-19 110-5 154 45v88H70Z" fill="#cdd7c2"/>
          <path d="M184 282V133c0-62 46-105 99-105s99 43 99 105v149Z" fill="#f4f0e4"/>
          <path d="M217 277V147c0-44 29-77 67-77s67 33 67 77v130Z" fill="#d8bd91"/>
          <path d="M231 266V150c0-35 23-61 53-61s53 26 53 61v116Z" fill="#b5c6b3"/>
          <path d="M284 90v176M231 170h106" stroke="#435c4a" stroke-width="5"/>
          <path d="M121 283c-2-48 24-82 64-82 44 0 70 33 66 82Z" fill="#899b7d"/>
          <path d="M130 261c20-20 81-24 111 0l-7 35h-97Z" fill="#a8b39b"/>
          <path d="M141 288l-7 25M229 288l8 25" stroke="#795e41" stroke-width="6"/>
          <ellipse cx="95" cy="273" rx="48" ry="17" fill="#bd9867"/>
          <path d="M65 277l-5 34M125 277l6 34" stroke="#8d6b46" stroke-width="5"/>
          <path d="M39 296V175M27 202l12-35 12 35H27ZM21 229l18-49 18 49H21Z" fill="#47614e"/>
          <path d="M404 296V169M386 213l18-52 18 52h-36ZM381 248l23-64 23 64h-46Z" fill="#355143"/>
          <path d="M258 300c32-22 61-19 90-2" fill="none" stroke="#6f8067" stroke-width="2" stroke-dasharray="4 7"/>
          <circle cx="362" cy="290" r="15" fill="#f5f1e7"/><circle cx="350" cy="280" r="7" fill="#f5f1e7"/><circle cx="374" cy="280" r="7" fill="#f5f1e7"/>
          <circle cx="357" cy="288" r="1.8" fill="#425047"/><circle cx="367" cy="288" r="1.8" fill="#425047"/><path d="M359 294q3 3 6 0" fill="none" stroke="#425047" stroke-width="1.5"/>
        </svg>
        <span class="hero-caption">A SMALL CABIN FOR THREE</span>
      </div>
    </section>`;
  }

  function phaseData() {
    const scenesDone = state.scenes.every(bothApproved);
    const houseDone = state.verifications.every(item => item.done);
    const requirementsDone = state.requirements.every(bothApproved);
    const styleDone = bothApproved(state.style);
    const pendingScenes = state.scenes.filter(item => !bothApproved(item)).length;
    const pendingReqs = state.requirements.filter(item => !bothApproved(item)).length;
    return [
      { no: '01', route: 'scenes', name: '生活场景', desc: '先把每天怎么过说清楚', status: scenesDone ? '已共识' : '正在进行', type: scenesDone ? 'done' : 'current', count: scenesDone ? '' : `${pendingScenes}项待确认` },
      { no: '02', route: 'house', name: '房屋摸底', desc: '实测户型、现状与房屋条件', status: houseDone ? '已核实' : scenesDone ? '待测量' : '同步收集', type: houseDone ? 'done' : '', count: `${state.verifications.filter(item => item.done).length}/${state.verifications.length}` },
      { no: '03', route: 'requirements', name: '需求汇总', desc: '必须／最好／可选，共同确认', status: requirementsDone ? '已共识' : '需求基线', type: requirementsDone ? 'done' : '', count: `${pendingReqs}项待确认` },
      { no: '04', route: 'style', name: '风格与系统', desc: '暖木阿尔托为主，功能优先', status: styleDone ? '已共识' : '方向草案', type: styleDone ? 'done' : '', count: '' },
      { no: '05', route: 'spaces', name: '空间方案', desc: '按功能区深化并校核动线', status: '待深化', type: '', count: '7个空间' },
      { no: '06', route: 'execution', name: '执行交付', desc: '比价、施工、验收与变更留痕', status: '提前准备', type: '', count: '' },
      { no: '07', route: 'execution', name: '入住复盘', desc: '用真实生活检验并慢慢调整', status: '入住后开启', type: '', count: '' }
    ];
  }

  function renderOverview() {
    const confirmed = state.requirements.filter(bothApproved).length;
    const pendingScenes = state.scenes.filter(item => !bothApproved(item));
    const next = pendingScenes[0] || state.requirements.find(item => !bothApproved(item));
    const verified = state.verifications.filter(item => item.done).length;
    return `<div class="page-enter">
      ${renderHero()}
      <section class="metrics-grid">
        <div class="metric"><div class="metric-top"><span>生活场景</span>${icon('sun')}</div><div class="metric-value">${state.scenes.length}<small>个真实日常</small></div></div>
        <div class="metric"><div class="metric-top"><span>共同需求</span>${icon('check')}</div><div class="metric-value">${confirmed}<small>/ ${state.requirements.length} 已共识</small></div></div>
        <div class="metric"><div class="metric-top"><span>现场核实</span>${icon('ruler')}</div><div class="metric-value">${verified}<small>/ ${state.verifications.length} 已完成</small></div></div>
        <div class="metric"><div class="metric-top"><span>灵感种子</span>${icon('leaf')}</div><div class="metric-value">${state.inspirations.length}<small>颗慢慢生长</small></div></div>
      </section>
      <div class="dashboard-grid">
        <section class="panel">
          <div class="panel-header"><div><h2 class="section-title">快乐森林的生长路径</h2><p class="section-subtitle">五个设计阶段，加上执行交付与入住复盘</p></div><span class="tag">阶段工作台</span></div>
          <div class="phase-list">${phaseData().map(phase => `<button class="phase-item ${phase.type === 'current' ? 'current' : ''}" data-go="${phase.route}">
            <span class="phase-number">${phase.no}</span><span><span class="phase-name">${phase.name}</span><span class="phase-desc">${phase.desc}</span></span>
            <span class="phase-status">${phase.type === 'done' ? icon('check') : ''}${phase.count || phase.status}${phase.type === 'current' ? icon('arrow') : ''}</span>
          </button>`).join('')}</div>
        </section>
        <div class="dashboard-side">
          <section class="panel consensus-panel">
            <div class="panel-header"><div><h2 class="section-title">我们家的三个共识</h2><p class="section-subtitle">方案改变时，先回到这里</p></div>${icon('leaf')}</div>
            <div class="consensus-list">
              <div class="consensus-item"><span class="consensus-icon">${icon('sun')}</span><div><strong>高频日常优先</strong><p>不为低频聚会和偶尔留宿，牺牲两个人与小狗的长期体验。</p></div></div>
              <div class="consensus-item"><span class="consensus-icon">${icon('layout')}</span><div><strong>功能先于风格</strong><p>先让动线、布局和房屋系统可靠，再讨论材料、配色和家具。</p></div></div>
              <div class="consensus-item"><span class="consensus-icon">${icon('users')}</span><div><strong>共同确认才落地</strong><p>灵感先收集；两个人都确认后，才成为方案和施工依据。</p></div></div>
            </div>
          </section>
          <section class="focus-panel">
            <span class="focus-label">NEXT SMALL STEP · 下一小步</span>
            <h3>${next ? `一起确认：${esc(next.title)}` : '生活需求已经形成共同基线'}</h3>
            <p>${next ? `当前由${userName()}记录。切换到对方身份查看并确认，让想法真正成为两人的共识。` : '下一步补充现场尺寸、预算和房屋现状，让需求落到真实的房子里。'}</p>
            <button class="button" data-go="${next ? (pendingScenes.length ? 'scenes' : 'requirements') : 'house'}">${next ? '去共同确认' : '开始房屋摸底'}${icon('arrow')}</button>
          </section>
        </div>
      </div>
    </div>`;
  }

  function filteredScenes() {
    if (sceneFilter === 'all') return state.scenes;
    if (sceneFilter === 'pending') return state.scenes.filter(item => !bothApproved(item));
    return state.scenes.filter(item => item.tags.includes(sceneFilter));
  }

  function renderScenes() {
    const filters = [['all', '全部场景'], ['高频', '高频日常'], ['两人', '两人时光'], ['狗狗', '狗狗友好'], ['pending', '待共同确认']];
    return `<div class="page-enter">
      <div class="page-heading"><div><p class="eyebrow">PHASE 01 · LIFE BEFORE DESIGN</p><h1 class="page-title">日子怎么过，家就怎么长</h1><p class="page-description">不先问“要做什么风格”，先把每一个真实动作、使用频率和期望体验说清楚。点击“去确认”，可以直接认同，也可以补充自己的想法；只记录想法，不代表已经确认。</p></div><div class="page-heading-actions"><button class="button button-ghost" data-action="add-scene">${icon('plus')}补充场景</button></div></div>
      <div class="toolbar"><div class="filter-group">${filters.map(([key, label]) => `<button class="filter-button ${sceneFilter === key ? 'active' : ''}" data-action="filter-scenes" data-filter="${key}">${label}</button>`).join('')}</div><span class="tag neutral">${filteredScenes().length} 个场景</span></div>
      <section class="scene-grid">${filteredScenes().map((scene, index) => {
        const approved = isApproved(scene);
        const sceneComments = scene.comments || [];
        const latestThought = sceneComments[sceneComments.length - 1];
        return `<article class="scene-card">
          <div class="scene-top"><span class="scene-index">SCENE ${String(state.scenes.indexOf(scene) + 1).padStart(2, '0')}</span><div>${priorityTag(scene.priority)}</div></div>
          <h3>${esc(scene.title)}</h3><p>${esc(scene.summary)}</p>
          <div class="scene-route">${esc(scene.route)}</div>
          <button class="scene-thoughts" data-action="scene-detail" data-id="${scene.id}">${latestThought ? `<span><strong>${USERS[latestThought.user]?.name || '家庭成员'}：</strong>${esc(latestThought.text)}</span><small>${sceneComments.length} 条想法 · 点击查看</small>` : `<span>确认时可以补充自己的想法，也可以只讨论、不确认。</span><small>写下第一句话 →</small>`}</button>
          <div class="scene-footer"><div class="approval-group">${approvals(scene)}<span class="approval-label">${bothApproved(scene) ? '两人已共识' : '等待共同确认'}</span></div><button class="approval-button ${approved ? 'approved' : ''}" data-action="scene-detail" data-id="${scene.id}">${approved ? '补充想法' : '去确认'}</button></div>
        </article>`;
      }).join('')}</section>
      ${filteredScenes().length ? '' : `<div class="empty-state">${icon('sun')}<h3>这里暂时没有场景</h3><p>换一个筛选条件，或补充一个真实日常。</p></div>`}
    </div>`;
  }

  function renderHouse() {
    const house = state.house;
    const verified = state.verifications.filter(item => item.done).length;
    return `<div class="page-enter">
      <div class="page-heading"><div><p class="eyebrow">PHASE 02 · KNOW THE HOUSE</p><h1 class="page-title">先知道房子，真实的样子</h1><p class="page-description">把带尺寸户型图、现状照片、预算与工期放在这里。现场核实解决“能不能做”，生活需求回答“为什么做”。</p></div><div class="page-heading-actions"><span class="tag ${verified === state.verifications.length ? 'confirmed' : 'neutral'}">${verified} / ${state.verifications.length} 项已核实</span></div></div>
      <div class="house-grid">
        <section class="panel floorplan-panel"><div class="panel-header"><div><h2 class="section-title">房屋档案</h2><p class="section-subtitle">94㎡ · 两房 · 不拆改户型</p></div>${icon('ruler')}</div><div class="panel-body">
          <div class="floorplan-drop">${house.floorplan ? `<img src="${safeImage(house.floorplan)}" alt="已上传的户型图"><button class="button button-small button-ghost floorplan-overlay" data-action="upload-floorplan">更换户型图</button>` : `${icon('layout')}<h3>放入带尺寸的户型图</h3><p>后续所有家具、门洞和通行尺寸，都以现场测量与产品适配为准。</p><button class="button button-small button-soft" data-action="upload-floorplan">${icon('upload')}上传户型图</button>`}</div>
          <div class="house-facts"><div class="house-fact"><small>长期居住</small><strong>小熊猫、小螃蟹与哈瓦那犬</strong></div><div class="house-fact"><small>改造边界</small><strong>不拆户型 · 不做整屋定制</strong></div></div>
          <form data-form="house-profile" class="field-grid" style="margin-top:16px"><div class="field"><label for="budget">预算上限</label><input id="budget" name="budget" value="${esc(house.budget)}" placeholder="例如：25万，尚未锁定"></div><div class="field"><label for="timeline">期望工期 / 入住时间</label><input id="timeline" name="timeline" value="${esc(house.timeline)}" placeholder="例如：希望明年春天入住"></div><div class="field full"><button class="button button-ghost" type="submit">保存房屋信息</button></div></form>
        </div></section>
        <section class="panel"><div class="panel-header"><div><h2 class="section-title">现场核实清单</h2><p class="section-subtitle">资料不足时，不提前锁定尺寸与施工做法</p></div><span class="tag neutral">${verified}/${state.verifications.length}</span></div><div class="verification-list">${state.verifications.map(item => `<div class="verification-item"><button class="check-control ${item.done ? 'checked' : ''}" data-action="toggle-verification" data-id="${item.id}" aria-label="${item.done ? '标记为待核实' : '标记为已核实'}">${icon('check')}</button><div class="verification-copy"><strong>${esc(item.title)}</strong><p>${esc(item.description)}</p></div><span class="tag ${item.done ? 'confirmed' : 'neutral'}">${item.done ? '已核实' : '待现场'}</span></div>`).join('')}</div></section>
      </div>
      <section class="panel" style="margin-top:18px"><div class="panel-header"><div><h2 class="section-title">当前房屋状态</h2><p class="section-subtitle">随手记录保留项、问题与现场发现，离开输入框后自动保存</p></div>${icon('note')}</div><div class="panel-body"><div class="room-note-list">${SPACE_NAMES.slice(1).map(room => `<div class="room-note"><div class="room-note-head"><strong>${room}</strong><span class="tag neutral">现状记录</span></div><textarea data-room-note="${room}" placeholder="记录现状、需要保留或更新的部分……">${esc(house.roomNotes[room] || '')}</textarea></div>`).join('')}</div></div></section>
    </div>`;
  }

  function filteredRequirements() {
    return state.requirements.filter(item => {
      const statusMatch = requirementFilter === 'all' || (requirementFilter === 'pending' ? !bothApproved(item) : bothApproved(item));
      const query = requirementQuery.trim().toLowerCase();
      const queryMatch = !query || `${item.title}${item.detail}${item.room}`.toLowerCase().includes(query);
      return statusMatch && queryMatch;
    });
  }

  function requirementRows() {
    const list = filteredRequirements();
    if (!list.length) return `<div class="empty-state">${icon('list')}<h3>没有符合条件的需求</h3><p>换一个关键词或筛选条件。</p></div>`;
    return list.map(item => {
      const approved = isApproved(item);
      return `<div class="requirement-row">
        <div class="requirement-main"><div class="requirement-room">${esc(item.room)}${item.comments?.length ? ` · ${item.comments.length}条讨论` : ''}</div><h3 class="requirement-title">${esc(item.title)}</h3><button class="requirement-detail-button" data-action="requirement-detail" data-id="${item.id}">查看依据与讨论 →</button></div>
        <select class="priority-select" data-requirement-priority="${item.id}" aria-label="调整需求优先级">${Object.entries(PRIORITIES).map(([key, label]) => `<option value="${key}" ${item.priority === key ? 'selected' : ''}>${label}</option>`).join('')}</select>
        <div class="decision-state ${bothApproved(item) ? 'confirmed' : ''}"><span class="status-dot ${bothApproved(item) ? 'done' : 'wait'}"></span>${bothApproved(item) ? '共同确认' : '等待共识'}</div>
        <div class="requirement-approval">${approvals(item)}<button class="approval-mini ${approved ? 'approved' : ''}" data-action="approve-requirement" data-id="${item.id}">${approved ? '已确认' : '我确认'}</button></div>
      </div>`;
    }).join('');
  }

  function renderActivity(limit = 6) {
    return `<section class="panel activity-panel"><div class="panel-header"><div><h2 class="section-title">最近的家庭动态</h2><p class="section-subtitle">新增、讨论、确认与优先级变化都会留下记录</p></div>${icon('clock')}</div><div class="activity-list">${state.activity.slice(0, limit).map(event => `<div class="activity-item">${avatar(event.user)}<div><p><strong>${USERS[event.user]?.name || '家庭成员'}</strong> ${esc(event.text)}</p><small>${formatDate(event.at)}</small></div></div>`).join('')}</div></section>`;
  }

  function renderRequirements() {
    const confirmed = state.requirements.filter(bothApproved).length;
    const must = state.requirements.filter(item => item.priority === 'must').length;
    return `<div class="page-enter">
      <div class="page-heading"><div><p class="eyebrow">PHASE 03 · SHARED REQUIREMENTS</p><h1 class="page-title">把想法，变成两人的共识</h1><p class="page-description">每条需求都有优先级、设计依据和讨论记录。调整优先级会重新进入确认流程，避免一个人改过、另一个人却不知道。</p></div><div class="page-heading-actions"><button class="button button-primary" data-action="add-requirement">${icon('plus')}新增需求</button></div></div>
      <div class="summary-strip"><div class="summary-item"><small>需求总数</small><strong>${state.requirements.length}</strong></div><div class="summary-divider"></div><div class="summary-item"><small>必须项</small><strong>${must}</strong></div><div class="summary-divider"></div><div class="summary-item"><small>共同确认</small><strong>${confirmed}</strong></div><div class="summary-message">施工依据只来自共同确认的内容。灵感池里的想法可以先讨论，再转化为待确认需求。</div></div>
      <div class="toolbar"><div class="filter-group">${[['all','全部'],['pending','待确认'],['confirmed','已共识']].map(([key,label]) => `<button class="filter-button ${requirementFilter === key ? 'active' : ''}" data-action="filter-requirements" data-filter="${key}">${label}</button>`).join('')}</div><div class="search-field"><input id="requirement-search" value="${esc(requirementQuery)}" placeholder="搜索空间或需求……" aria-label="搜索需求"></div></div>
      <section class="panel requirement-list" id="requirement-list">${requirementRows()}</section>${renderActivity()}
    </div>`;
  }

  function renderStyle() {
    const ratio = state.style.ratio;
    const approved = isApproved(state.style);
    const materials = [
      ['#d9ba88', '浅桦木与柔和曲木', '作为温暖底色，保留木材触感和自然变化'],
      ['#e8e4d7', '暖白与低饱和墙面', '让自然光停留，避免过冷、过白的 showroom 感'],
      ['#8e9d83', '森林绿与灰绿织物', '用于单椅、窗帘或软装，连接窗外与自然'],
      ['#39483f', '少量深色金属', '只收边和支撑，不让轻工业元素压过木色'],
      ['#b96f52', '陶土色小面积点缀', '在艺术品、花器或小物件里形成温暖停顿']
    ];
    return `<div class="page-enter">
      <div class="page-heading"><div><p class="eyebrow">PHASE 04 · ATMOSPHERE & SYSTEM</p><h1 class="page-title">森林里的暖木小屋</h1><p class="page-description">主方向是暖木阿尔托，吸收包豪斯的功能与几何秩序，再用极少量轻工业材质收边。风格帮助选品，不覆盖已经确认的生活需求。</p></div><div class="page-heading-actions"><button class="button ${approved ? 'button-soft' : 'button-primary'}" data-action="approve-style">${approved ? `${userName()}已确认` : '确认这个方向'}</button></div></div>
      <section class="style-hero"><div class="style-copy"><span class="tag dark">STYLE MANIFESTO · 风格提案</span><h2>让木头的温度、森林的安静，<br>和一点点几何一起住进来。</h2><p>家具首先让人感到舒服和放松。曲线不是装饰，而是柔和的身体接触；秩序不是约束，而是让每天都容易归位。</p><div class="style-directions"><span class="tag">暖木阿尔托 · 主方向</span><span class="tag">北欧包豪斯 · 秩序</span><span class="tag">轻工业 · 点缀</span></div><div class="approval-group">${approvals(state.style)}<span class="approval-label">${bothApproved(state.style) ? '两人已确认风格方向' : '风格仍是讨论稿，等待共同确认'}</span></div></div><div class="mood-visual" aria-label="暖木、森林绿与曲线家具组成的风格示意"><div class="mood-arch"></div><div class="mood-window"></div><div class="mood-sun"></div><div class="mood-table"></div><div class="mood-chair"></div></div></section>
      <div class="style-grid">
        <section class="panel"><div class="panel-header"><div><h2 class="section-title">631 配色草案</h2><p class="section-subtitle">用于比较方案的工作假设，后续随真实材料样板调整</p></div><button class="text-link" data-action="edit-ratio">调整比例 →</button></div><div class="panel-body"><div class="color-ratio"><span class="ratio-60" style="width:${ratio[0]}%">${ratio[0]}%</span><span class="ratio-30" style="width:${ratio[1]}%">${ratio[1]}%</span><span class="ratio-10" style="width:${ratio[2]}%">${ratio[2]}%</span></div><div class="ratio-labels"><div><strong>${ratio[0]}% 暖白与浅木底色</strong><p>墙、顶、大面积地板与织物</p></div><div><strong>${ratio[1]}% 森林绿与自然材质</strong><p>大家具、窗帘和木色变化</p></div><div><strong>${ratio[2]}% 深色与陶土点缀</strong><p>灯具、收边、小件与艺术</p></div></div><div class="palette">${[['#eee9dc','暖白'],['#d6b687','浅桦木'],['#94a189','森林绿'],['#38483f','深绿黑'],['#b96f52','陶土']].map(([color,name]) => `<div class="swatch"><div class="swatch-color" style="background:${color}"></div><small>${name}</small></div>`).join('')}</div></div></section>
        <section class="panel"><div class="panel-header"><div><h2 class="section-title">材料选择尺</h2><p class="section-subtitle">先看维护与触感，再看效果图</p></div>${icon('leaf')}</div><div class="panel-body"><div class="material-list">${materials.map(([color,name,desc]) => `<div class="material-item"><span class="material-chip" style="background:${color}"></span><div><strong>${name}</strong><p>${desc}</p></div></div>`).join('')}</div></div></section>
        <section class="panel"><div class="panel-header"><div><h2 class="section-title">灯光不是一盏主灯</h2><p class="section-subtitle">先确认场景，再深化照度、色温与电位</p></div><span class="tag neutral">待深化</span></div><div class="panel-body"><div class="lighting-list">${[['回家','玄关换鞋、挂衣与狗狗擦脚清晰可见'],['共同观影','柔和环境光，避免屏幕反光'],['一人观影＋一人阅读','阅读位独立局部照明，减少相互干扰'],['两人晚餐','桌面有重点光，背景保持放松'],['阳台家政','洗净、沥水与收纳操作有充足任务照明']].map(([name,desc]) => `<div class="lighting-item"><span class="lighting-icon">${icon('sun')}</span><div><strong>${name}</strong><p>${desc}</p></div><span class="tag neutral">场景</span></div>`).join('')}</div></div></section>
        <section class="focus-panel"><span class="focus-label">A RULE FOR EVERY CHOICE</span><h3>耐抓、耐磨、好清洁，<br>也属于快乐森林的美感。</h3><p>地板、沙发、墙角和小狗可接触的饰面，都要同时通过功能与审美两道检查。</p><button class="button" data-go="inspiration">去收集风格灵感${icon('arrow')}</button></section>
      </div>
    </div>`;
  }

  function spaceStatusProgress(status) {
    return ({ '需求梳理': 25, '方案讨论': 50, '共同确认': 75, '施工冻结': 100 })[status] || 25;
  }

  function renderSpaces() {
    return `<div class="page-enter"><div class="page-heading"><div><p class="eyebrow">PHASE 05 · ROOM BY ROOM</p><h1 class="page-title">一个空间，一个生活答案</h1><p class="page-description">从玄关开始，把每个空间的已确认需求、待核实条件和方案状态放在一起。家具能否放下只是第一步，还要检查动作、动线与维护。</p></div><div class="page-heading-actions"><span class="tag neutral">7 个空间 · 均未施工冻结</span></div></div><section class="space-grid">${baseSpaces.map((space,index) => {
      const meta = state.spaceMeta[space.id] || { status: '需求梳理', approvals: [] };
      return `<button class="space-card" style="--space-color:${SPACE_COLORS[index]}" data-go="spaces/${space.id}"><span class="space-number">SPACE ${String(index + 1).padStart(2,'0')}</span><h3>${space.name}</h3><p><strong>${space.subtitle}</strong><br>${space.description}</p><div class="space-card-footer"><span class="tag ${meta.status === '施工冻结' ? 'confirmed' : 'neutral'}">${meta.status}</span><span class="space-progress"><span style="width:${spaceStatusProgress(meta.status)}%"></span></span></div></button>`;
    }).join('')}</section><section class="inspiration-banner" style="margin-top:20px"><p><strong>方案深化的顺序：</strong>需求基线 → 现场实测 → 家具与动线 → 房屋系统 → 材料与风格 → 共同确认 → 施工冻结。</p><button class="button button-small button-ghost" data-go="house">查看现场清单</button></section></div>`;
  }

  function renderSpaceDetail(id) {
    const space = baseSpaces.find(item => item.id === id);
    if (!space) return renderSpaces();
    const meta = state.spaceMeta[id];
    const approved = isApproved(meta);
    return `<div class="page-enter"><button class="text-link" data-go="spaces" style="margin-bottom:20px">← 返回全部空间</button><section class="space-detail-hero"><div><span class="tag">SPACE · ${space.name}</span><h2>${space.subtitle}</h2><p>${space.description}</p></div><button class="button ${approved ? 'button-soft' : 'button-primary'}" data-action="approve-space" data-id="${id}">${approved ? `${userName()}已确认` : '我确认当前方案'}</button></section><div class="space-detail-grid"><section class="panel"><div class="panel-header"><div><h2 class="section-title">已经明确的需求</h2><p class="section-subtitle">方案调整不能悄悄牺牲这些生活目标</p></div>${icon('check')}</div><div class="panel-body"><ul class="bullet-list">${space.needs.map(item => `<li>${item}</li>`).join('')}</ul></div></section><section class="panel"><div class="panel-header"><div><h2 class="section-title">下一步深化</h2><p class="section-subtitle">尺寸、产品与施工做法需要现场验证</p></div>${icon('ruler')}</div><div class="panel-body"><ul class="bullet-list">${space.next.map(item => `<li>${item}</li>`).join('')}</ul></div></section><section class="panel"><div class="panel-header"><div><h2 class="section-title">方案状态</h2><p class="section-subtitle">施工冻结前，需要小熊猫和小螃蟹都确认</p></div><div class="approval-group">${approvals(meta)}</div></div><div class="panel-body"><div class="field"><label>当前阶段</label><select data-space-status="${id}">${['需求梳理','方案讨论','共同确认','施工冻结'].map(status => `<option ${meta.status === status ? 'selected' : ''}>${status}</option>`).join('')}</select></div><div class="progress-track" style="margin-top:16px"><span style="width:${spaceStatusProgress(meta.status)}%"></span></div></div></section><section class="panel"><div class="panel-header"><div><h2 class="section-title">方案备注</h2><p class="section-subtitle">记录讨论结论、限制条件与待办</p></div>${icon('note')}</div><div class="panel-body"><div class="field"><textarea style="min-height:110px" data-space-note="${id}" placeholder="这个空间还需要一起讨论什么？">${esc(meta.note || '')}</textarea></div></div></section></div></div>`;
  }

  function filteredInspirations() {
    if (inspirationFilter === 'all') return state.inspirations;
    if (inspirationFilter === 'pending') return state.inspirations.filter(item => !item.promoted);
    if (inspirationFilter === 'promoted') return state.inspirations.filter(item => item.promoted);
    return state.inspirations.filter(item => item.space === inspirationFilter);
  }

  function renderInspiration() {
    const filters = [['all','全部'],['pending','待讨论'],['promoted','已转需求'],['待归类','待系统整理'],['玄关','玄关'],['客厅','客厅'],['全屋','全屋']];
    return `<div class="page-enter"><div class="page-heading"><div><p class="eyebrow">ALWAYS OPEN · INSPIRATION GARDEN</p><h1 class="page-title">灵感先住进来，答案慢慢长</h1><p class="page-description">小红书笔记、装修节目、宜家与家具城的发现都可以放在这里。记录“为什么喜欢”，比只存一张图更重要。</p></div><div class="page-heading-actions"><button class="button button-primary" data-action="open-inspiration">${icon('plus')}记录新灵感</button></div></div><div class="inspiration-banner"><p><strong>生长规则：</strong>收藏不等于采纳。转化为需求后，仍需小熊猫和小螃蟹共同确认，才会进入方案。</p><span class="tag">${state.inspirations.filter(item => item.promoted).length} 颗已转为需求</span></div><div class="toolbar"><div class="filter-group">${filters.map(([key,label]) => `<button class="filter-button ${inspirationFilter === key ? 'active' : ''}" data-action="filter-inspiration" data-filter="${key}">${label}</button>`).join('')}</div><span class="tag neutral">${filteredInspirations().length} 条灵感</span></div><section class="inspiration-grid">${filteredInspirations().map(item => {
      const image = safeImage(item.image || '');
      const url = safeUrl(item.url || '');
      return `<article class="inspiration-card"><div class="inspiration-cover" style="--cover:${esc(item.cover || '#e4e8dc')}">${image ? `<img src="${image}" alt="${esc(item.title)}">` : icon(item.icon || 'leaf','cover-symbol')}<span class="inspiration-source">${esc(item.source)}</span></div><div class="inspiration-content"><h3>${esc(item.title)}</h3><p>${esc(item.note)}</p><div class="inspiration-meta"><span class="tag">${esc(item.space)}</span>${url ? `<a class="inspiration-link" href="${url}" target="_blank" rel="noopener noreferrer">${icon('link')}查看原始笔记</a>` : `<span class="approval-label">由${USERS[item.createdBy]?.name || '小熊猫'}记录</span>`}</div><div class="inspiration-actions"><button class="love-button" data-action="love-inspiration" data-id="${item.id}">♡ ${item.likedBy.length === 2 ? '两人都喜欢' : item.likedBy.length ? `${USERS[item.likedBy[0]].name}喜欢` : '标记喜欢'}</button><button class="button button-small ${item.promoted ? 'button-soft' : 'button-ghost'}" data-action="promote-inspiration" data-id="${item.id}" ${item.promoted ? 'disabled' : ''}>${item.promoted ? '已转为需求' : '转为需求 →'}</button></div></div></article>`;
    }).join('')}</section>${filteredInspirations().length ? '' : `<div class="empty-state">${icon('leaf')}<h3>这颗灵感种子还没种下</h3><p>换一个筛选条件，或记录今天的新发现。</p></div>`}</div>`;
  }

  function executionGates() {
    return [
      ['生活需求已由两人共同确认', state.scenes.every(bothApproved)],
      ['装修需求已形成共同基线', state.requirements.every(bothApproved)],
      ['现场尺寸与房屋条件已核实', state.verifications.every(item => item.done)],
      ['预算与期望工期已经填写', Boolean(state.house.budget && state.house.timeline)],
      ['风格方向已形成共识', bothApproved(state.style)],
      ['至少完成一次同口径报价比较', state.quotes.length >= 2]
    ];
  }

  function renderExecution() {
    const done = state.tasks.filter(item => item.done).length;
    const progress = state.tasks.length ? Math.round(done / state.tasks.length * 100) : 0;
    return `<div class="page-enter"><div class="page-heading"><div><p class="eyebrow">DELIVERY & LIFE AFTER MOVING IN</p><h1 class="page-title">把共识交付，再让生活在里面发生</h1><p class="page-description">执行阶段统一记录报价、任务、材料与验收；入住以后，用一周、一月和三月复盘检验真实体验。软装可以慢慢调整，隐蔽工程与高频功能先把关。</p></div><div class="page-heading-actions"><div class="segmented-tabs">${[['tasks','执行任务'],['quotes','多家比价'],['review','入住复盘']].map(([key,label]) => `<button class="${executionTab === key ? 'active' : ''}" data-action="execution-tab" data-tab="${key}">${label}</button>`).join('')}</div></div></div>${executionTab === 'tasks' ? renderTasks(progress, done) : executionTab === 'quotes' ? renderQuotes() : renderReviews()}</div>`;
  }

  function renderTasks(progress, done) {
    return `<div class="execution-grid"><section class="panel"><div class="panel-header"><div><h2 class="section-title">从设计到交付</h2><p class="section-subtitle">${done}/${state.tasks.length} 项完成 · ${progress}%</p></div><button class="button button-small button-ghost" data-action="add-task">${icon('plus')}添加任务</button></div><div class="panel-body" style="padding-bottom:0"><div class="progress-track"><span style="width:${progress}%"></span></div></div><div class="task-list">${state.tasks.map(task => `<div class="task-item ${task.done ? 'completed' : ''}"><button class="check-control ${task.done ? 'checked' : ''}" data-action="toggle-task" data-id="${task.id}">${icon('check')}</button><div class="task-copy"><strong>${esc(task.title)}</strong><small>${esc(task.group)}</small></div><span class="task-date">${task.date ? esc(formatDate(task.date)) : '未定日期'}</span></div>`).join('')}</div></section><div class="dashboard-side"><section class="panel"><div class="panel-header"><div><h2 class="section-title">开工前六道闸门</h2><p class="section-subtitle">条件不齐时，继续深化而非仓促开工</p></div>${icon('hammer')}</div><div class="panel-body"><div class="gate-list">${executionGates().map(([label,ready]) => `<div class="gate-item"><span class="check-control ${ready ? 'checked' : ''}" style="width:20px;height:20px;margin:0">${icon('check')}</span><span>${label}</span></div>`).join('')}</div></div></section><section class="focus-panel"><span class="focus-label">BUDGET & TIMELINE</span><h3>${state.house.budget ? esc(state.house.budget) : '预算尚未锁定'}<br>${state.house.timeline ? esc(state.house.timeline) : '工期等待一起商量'}</h3><p>先统一需求与报价口径，再比较全包、半包和局部改造服务。</p><button class="button" data-go="house">补充预算与工期${icon('arrow')}</button></section></div></div>`;
  }

  function renderQuotes() {
    return `<section class="panel"><div class="panel-header"><div><h2 class="section-title">同一需求口径，多家比较</h2><p class="section-subtitle">比较服务范围、材料、尺寸、工期和交付标准，而不只比较总价</p></div><button class="button button-primary" data-action="add-quote">${icon('plus')}记录报价</button></div><div class="panel-body table-scroll"><table class="quote-table"><thead><tr><th>服务方</th><th>方式</th><th>报价</th><th>服务范围</th><th>备注 / 排除项</th></tr></thead><tbody>${state.quotes.length ? state.quotes.map(quote => `<tr><td><strong>${esc(quote.vendor)}</strong></td><td>${esc(quote.mode)}</td><td>¥${Number(quote.amount).toLocaleString('zh-CN')}</td><td>${esc(quote.scope)}</td><td>${esc(quote.note || '—')}</td></tr>`).join('') : `<tr><td colspan="5" class="quote-empty">还没有报价。先把同一份需求摘要发给宜家、半包施工方或其他服务方。</td></tr>`}</tbody></table></div></section><div class="inspiration-banner" style="margin-top:18px"><p><strong>报价统一口径：</strong>94㎡两房、不拆户型、不做整屋定制；玄关、次卧、客厅、阳台和全屋材料按已确认需求逐项报价。</p><button class="button button-small button-ghost" data-go="requirements">查看需求基线</button></div>`;
  }

  function renderReviews() {
    return `<div class="inspiration-banner"><p><strong>入住不是项目的终点。</strong>记录真实使用中的顺手与别扭，优先修正功能问题，再逐渐调整软装。</p><span class="tag neutral">入住后开启</span></div><section class="review-cards">${state.reviews.map(review => `<article class="review-card"><span class="tag">居住复盘</span><h3>${review.title}</h3><p>${review.subtitle}</p><div class="score-row">${[1,2,3,4,5].map(score => `<button class="score-button ${review.score === score ? 'active' : ''}" data-action="review-score" data-id="${review.id}" data-score="${score}" aria-label="${score}分">${score}</button>`).join('')}</div><p>${review.note ? esc(review.note) : '还没有记录。入住后写下最满意和最想调整的地方。'}</p><button class="button button-small button-ghost" data-action="review-note" data-id="${review.id}">${icon('note')}记录复盘</button></article>`).join('')}</section>`;
  }

  function render() {
    const route = currentRoute();
    const baseRoute = route.split('/')[0];
    document.querySelectorAll('.route-link[data-route]').forEach(item => item.classList.toggle('active', item.dataset.route === baseRoute));
    document.getElementById('current-page-name').textContent = baseRoute === 'spaces' && route.includes('/') ? `${baseSpaces.find(item => item.id === route.split('/')[1])?.name || '空间'}方案` : ROUTES[baseRoute] || '森林总览';
    if (route.startsWith('spaces/')) app.innerHTML = renderSpaceDetail(route.split('/')[1]);
    else {
      const renderers = { overview: renderOverview, scenes: renderScenes, house: renderHouse, requirements: renderRequirements, style: renderStyle, spaces: renderSpaces, inspiration: renderInspiration, execution: renderExecution };
      app.innerHTML = (renderers[baseRoute] || renderOverview)();
    }
    updateShell();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function classifyInspiration(text) {
    const rules = [
      ['玄关', ['玄关', '换鞋', '鞋柜', '拖鞋', '外套', '擦脚']],
      ['主卧', ['主卧', '卧室', '次净衣', '袜子', '衣柜']],
      ['次卧', ['次卧', '办公', '书桌', 'L型桌', '书房']],
      ['客厅', ['客厅', '观影', '电视', '投影', '阅读', '沙发']],
      ['餐厨', ['厨房', '做饭', '备餐', '餐桌', '用餐', '餐具']],
      ['阳台', ['阳台', '晾晒', '晾衣', '湿物', '泳衣', '家政']],
      ['卫生间', ['卫生间', '浴室', '马桶', '淋浴']],
      ['全屋', ['全屋', '地板', '灯光', '小狗', '狗狗', '阿尔托', '包豪斯', '风格']]
    ];
    return rules.find(([, keywords]) => keywords.some(keyword => text.toLowerCase().includes(keyword.toLowerCase())))?.[0] || '待归类';
  }

  function openInspirationModal() {
    openModal(`${modalHeader('一句话，就能种下灵感','链接、想法或现场发现都可以。标题、分类和整理交给系统')}<form data-form="inspiration"><div class="modal-body"><div class="field inspiration-quick-field"><label for="inspiration-note">现在想到了什么？</label><textarea id="inspiration-note" class="inspiration-quick-input" name="note" required maxlength="1000" placeholder="例如：今天在宜家看到一个很薄的鞋柜，可能适合玄关，但要先量门后的宽度……"></textarea><span class="field-hint">只写这一句就可以保存。不用先想标题，也不用急着决定它有没有用。</span></div><div class="field" style="margin-top:13px"><label for="inspiration-url">原始链接（可选）</label><input id="inspiration-url" name="url" type="url" placeholder="粘贴小红书、商品或参考页面链接"></div><details class="optional-details"><summary>补充标题、来源、空间和图片（可选）</summary><div class="field-grid"><div class="field full"><label>灵感标题</label><input name="title" maxlength="60" placeholder="留空时，系统从正文自动生成"></div><div class="field"><label>来源</label><select name="source"><option>随手记</option><option>小红书</option><option>装修节目</option><option>宜家 / 家具城</option><option>设计参考</option><option>我们的生活</option><option>其他</option></select></div><div class="field"><label>关联空间</label><select name="space"><option value="auto">让系统初步判断</option>${SPACE_NAMES.map(name => `<option>${name}</option>`).join('')}</select></div><div class="field full"><label>图片链接</label><input name="image" type="url" placeholder="https://……（可选）"></div></div></details></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button type="submit" class="button button-primary">存入灵感池</button></div></form>`);
  }

  function openIdentityModal() {
    openModal(`${modalHeader('今天是谁在记录？','同一台设备上可以分别确认和讨论；备份文件可带到另一台设备')}<div class="modal-body"><div class="identity-options">${Object.entries(USERS).map(([key,user]) => `<button class="identity-option ${userKey() === key ? 'active' : ''}" data-action="switch-identity" data-user="${key}"><span class="avatar ${user.className}">${user.short}</span><strong>${user.name}</strong><small>${userKey() === key ? '当前身份' : `切换为${user.name}`}</small></button>`).join('')}</div><p class="sync-note">两人的确认会一起保留。若需要合并两台设备上的最新记录，请先各自导出备份，避免直接覆盖新内容。</p></div>`);
  }

  function buildAIBriefing() {
    const sceneThoughts = state.scenes.flatMap(scene => (scene.comments || []).map(comment => ({ scene, comment })));
    const pendingScenes = state.scenes.filter(scene => !bothApproved(scene));
    const pendingRequirements = state.requirements.filter(item => !bothApproved(item));
    const openInspirations = state.inspirations.filter(item => !item.promoted);
    const lines = [
      '# 快乐森林 · AI 家庭巡检包', '',
      `生成时间：${new Date().toLocaleString('zh-CN')}`,
      '项目：94㎡两房，小熊猫、小螃蟹与一只哈瓦那犬，不拆改户型，不做整屋定制。', '',
      '## 请 AI 完成的整理任务', '',
      '1. 用不超过200字总结本次记录里的重要变化，分别保留小熊猫和小螃蟹的意见。',
      '2. 整理灵感：建议空间、关联生活场景、重复项和可合并项；保留原始ID，不直接删除。',
      '3. 检查新想法与既有需求的冲突、缺失信息和需要现场核实的尺寸。',
      '4. 把可执行建议整理为“新增需求／调整需求／仅作灵感保留”，说明理由和建议优先级（必须／最好／可选）。',
      '5. 单独列出需要两人讨论的问题，以及下一步最小行动。', '',
      '约束：AI不能替任何一人确认；灵感不等于已采纳需求；最新共同确认优先；资料不足时不锁定产品型号、尺寸或施工做法。', '',
      '## 本次概览', '',
      `- 待共同确认生活场景：${pendingScenes.length}个`,
      `- 场景补充想法：${sceneThoughts.length}条`,
      `- 待整理灵感：${openInspirations.length}条`,
      `- 待共同确认装修需求：${pendingRequirements.length}条`,
      `- 现场核实完成：${state.verifications.filter(item => item.done).length}/${state.verifications.length}项`, '',
      '## 生活场景与两人想法', ''
    ];
    state.scenes.forEach(scene => {
      lines.push(`### [${scene.id}] ${scene.title}`, `- 优先级：${PRIORITIES[scene.priority]}；确认：${(scene.approvals || []).map(user => USERS[user]?.name).join('、') || '暂无'}`, `- 场景：${scene.summary}`, `- 动线：${scene.route}`);
      (scene.comments || []).forEach(comment => lines.push(`- ${USERS[comment.user]?.name || '家庭成员'}的想法：${comment.text}`));
      lines.push('');
    });
    lines.push('## 待整理灵感池', '');
    openInspirations.forEach(item => lines.push(`- [${item.id}] ${item.title}｜来源：${item.source}｜当前归类：${item.space}｜记录人：${USERS[item.createdBy]?.name || '小熊猫'}\n  正文：${item.note}${item.url ? `\n  链接：${item.url}` : ''}`));
    if (!openInspirations.length) lines.push('- 暂无');
    lines.push('', '## 装修需求快照', '');
    state.requirements.forEach(item => {
      lines.push(`- [${item.id}] ${item.room}｜${PRIORITIES[item.priority]}｜${bothApproved(item) ? '两人已确认' : '待共同确认'}｜${item.title}\n  依据：${item.detail}`);
      (item.comments || []).forEach(comment => lines.push(`  讨论-${USERS[comment.user]?.name || '家庭成员'}：${comment.text}`));
    });
    lines.push('', '## 现场与执行条件', '');
    state.verifications.forEach(item => lines.push(`- [${item.id}] ${item.done ? '已核实' : '待核实'}｜${item.title}：${item.description}`));
    lines.push(`- 预算：${state.house.budget || '未填写'}`, `- 工期：${state.house.timeline || '未填写'}`, '', '## 最近家庭动态', '');
    state.activity.slice(0, 30).forEach(event => lines.push(`- ${formatDate(event.at)}｜${USERS[event.user]?.name || '家庭成员'}｜${event.text}`));
    return lines.join('\n');
  }

  function openAIBriefingModal() {
    const thoughtCount = state.scenes.reduce((sum, scene) => sum + (scene.comments || []).length, 0);
    const openCount = state.inspirations.filter(item => !item.promoted).length;
    openModal(`${modalHeader('把复杂，交给整理系统','生成一份完整巡检包，交给我继续做汇总、查重、冲突检查与需求整理')}<div class="modal-body"><div class="ai-stats"><div><strong>${thoughtCount}</strong><span>条场景想法</span></div><div><strong>${openCount}</strong><span>条待整理灵感</span></div><div><strong>${state.activity.length}</strong><span>条家庭动态</span></div></div><div class="ai-workflow"><div><span>1</span><p><strong>随手记录</strong>一句话、一个链接或确认时的补充。</p></div><div><span>2</span><p><strong>生成巡检包</strong>系统连同上下文、原ID和两人确认状态一起打包。</p></div><div><span>3</span><p><strong>发给我整理</strong>我返回变化摘要、合并建议、冲突与下一步；共同确认权仍属于你们。</p></div></div><details class="optional-details"><summary>预览巡检包内容</summary><pre class="ai-preview">${esc(buildAIBriefing().slice(0, 5000))}</pre></details></div><div class="modal-footer"><button class="button button-ghost" data-action="download-ai-briefing">${icon('download')}下载巡检包</button><button class="button button-primary" data-action="copy-ai-briefing">复制完整巡检包</button></div>`);
  }

  async function copyAIBriefing() {
    const content = buildAIBriefing();
    try {
      await navigator.clipboard.writeText(content);
      toast('完整巡检包已复制，可以直接发给我');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content; document.body.appendChild(textarea); textarea.select();
      document.execCommand('copy'); textarea.remove(); toast('完整巡检包已复制');
    }
  }

  function downloadAIBriefing() {
    const blob = new Blob([buildAIBriefing()], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `快乐森林-AI巡检-${new Date().toISOString().slice(0, 10)}.md`;
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000); toast('AI巡检包已下载');
  }

  function openSyncModal() {
    openModal(`${modalHeader('备份与同步','把快乐森林的工作台完整带走')}<div class="modal-body"><div class="sync-options"><div class="sync-option">${icon('download')}<h3>导出家庭备份</h3><p>保存需求、确认状态、讨论、灵感、任务和房屋信息为JSON文件。</p><button class="button button-small button-primary" data-action="export-data">导出备份</button></div><div class="sync-option">${icon('upload')}<h3>导入家庭备份</h3><p>在另一台设备恢复记录。导入会替换当前浏览器里的工作台。</p><button class="button button-small button-ghost" data-action="import-data">选择备份文件</button></div></div><p class="sync-note">当前版本以本机保存和备份文件协作。跨设备实时共同编辑需要接入云端数据库；传输备份前请先确认没有遗漏对方的新记录。</p></div>`);
  }

  function openRequirementDetail(id) {
    const item = state.requirements.find(requirement => requirement.id === id);
    if (!item) return;
    openModal(`${modalHeader(esc(item.title),`${esc(item.room)} · ${PRIORITIES[item.priority]}需求 · ${bothApproved(item) ? '两人已共识' : '等待共同确认'}`)}<div class="modal-body"><p style="color:var(--muted);font-size:12px;line-height:1.9">${esc(item.detail)}</p><div class="approval-group">${approvals(item)}<span class="approval-label">小熊猫与小螃蟹的确认会一起保留</span></div><div class="discussion-box"><h3>家庭讨论 · ${item.comments?.length || 0} 条</h3>${(item.comments || []).map(comment => `<div class="comment">${avatar(comment.user)}<div class="comment-bubble"><strong>${USERS[comment.user]?.name || '家庭成员'}</strong><p>${esc(comment.text)}</p><small>${formatDate(comment.at)}</small></div></div>`).join('') || '<p style="color:var(--muted);font-size:10px">还没有讨论。把疑问、取舍或现场发现写在这里。</p>'}<form class="comment-form" data-form="requirement-comment" data-id="${id}"><input name="comment" required maxlength="300" placeholder="以${userName()}的身份补充讨论……"><button class="button button-small button-primary" type="submit">发送</button></form></div></div><div class="modal-footer"><button class="button button-ghost" data-action="close-modal">关闭</button><button class="button ${isApproved(item) ? 'button-soft' : 'button-primary'}" data-action="approve-requirement-modal" data-id="${id}">${isApproved(item) ? `${userName()}已确认` : '我确认这条需求'}</button></div>`);
  }

  function openSceneDetail(id) {
    const item = state.scenes.find(scene => scene.id === id);
    if (!item) return;
    const approved = isApproved(item);
    const comments = item.comments || [];
    openModal(`${modalHeader(esc(item.title),`${PRIORITIES[item.priority]}场景 · ${bothApproved(item) ? '两人已共识' : '等待共同确认'}`)}<div class="modal-body"><div class="scene-modal-summary"><p>${esc(item.summary)}</p><div class="scene-route">${esc(item.route)}</div><div class="approval-group">${approvals(item)}<span class="approval-label">确认与想法分别保留，任何想法都不会替对方做决定</span></div></div><div class="discussion-box"><h3>我们的想法 · ${comments.length} 条</h3>${comments.map(comment => `<div class="comment">${avatar(comment.user)}<div class="comment-bubble"><strong>${USERS[comment.user]?.name || '家庭成员'}</strong><p>${esc(comment.text)}</p><small>${formatDate(comment.at)}</small></div></div>`).join('') || '<p class="quiet-copy">还没有补充。可以只写一句“我希望……”或“我担心……”。</p>'}</div><form data-form="scene-confirmation" data-id="${id}"><div class="quick-thoughts"><span>快速开始</span><button type="button" data-action="scene-suggestion" data-text="我认同这个场景，这就是我们的日常。">认同这个场景</button><button type="button" data-action="scene-suggestion" data-text="我希望在这个场景里补充……">我想补充</button><button type="button" data-action="scene-suggestion" data-text="我有点担心……">我有顾虑</button></div><div class="field"><label for="scene-note">以${userName()}的身份记录想法（可选）</label><textarea id="scene-note" name="note" maxlength="500" placeholder="例如：换鞋凳最好能两个人轮流用，也不要挡住小狗擦脚……"></textarea></div>${approved ? `<button type="button" class="text-link revoke-link" data-action="revoke-scene" data-id="${id}">撤回我的确认</button>` : ''}<div class="modal-footer modal-footer-inset"><button type="submit" class="button button-ghost" data-mode="comment">仅记录想法</button><button type="submit" class="button button-primary" data-mode="confirm">${approved ? '保存想法' : '确认这个场景'}</button></div></form></div>`, true);
  }

  function openAddSceneModal() {
    openModal(`${modalHeader('补充一个生活场景','从真实动作开始，不从产品开始')}<form data-form="scene"><div class="modal-body"><div class="field-grid"><div class="field full"><label>场景名称 *</label><input name="title" required placeholder="例如：周末早晨，两个人慢慢吃早餐"></div><div class="field full"><label>我们具体会做什么？ *</label><textarea name="summary" required placeholder="谁在什么情况下，会完成哪些动作？"></textarea></div><div class="field full"><label>理想动线或体验</label><input name="route" placeholder="例如：厨房端出早餐 → 窗边用餐 → 餐具就近收拾"></div><div class="field"><label>优先级</label><select name="priority">${Object.entries(PRIORITIES).map(([key,label]) => `<option value="${key}">${label}</option>`).join('')}</select></div><div class="field"><label>场景标签</label><select name="tag"><option>高频</option><option>两人</option><option>狗狗</option><option>日常</option><option>低频</option></select></div></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">添加生活场景</button></div></form>`);
  }

  function openAddRequirementModal() {
    openModal(`${modalHeader('新增一条装修需求','保存后进入两人的共同确认流程')}<form data-form="requirement"><div class="modal-body"><div class="field-grid"><div class="field"><label>所属空间</label><select name="room">${SPACE_NAMES.map(name => `<option>${name}</option>`).join('')}</select></div><div class="field"><label>优先级</label><select name="priority">${Object.entries(PRIORITIES).map(([key,label]) => `<option value="${key}">${label}</option>`).join('')}</select></div><div class="field full"><label>需求内容 *</label><input name="title" required placeholder="具体、可验证地描述这条需求"></div><div class="field full"><label>设计依据 / 讨论备注</label><textarea name="detail" placeholder="它对应哪个生活场景？为什么值得做？"></textarea></div></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存并等待确认</button></div></form>`);
  }

  function openRatioModal() {
    openModal(`${modalHeader('调整配色工作假设','三项合计需要等于100%，调整后重新共同确认')}<form data-form="ratio"><div class="modal-body"><div class="field-grid"><div class="field"><label>暖白与浅木底色（%）</label><input name="base" type="number" min="0" max="100" required value="${state.style.ratio[0]}"></div><div class="field"><label>森林绿与自然材质（%）</label><input name="nature" type="number" min="0" max="100" required value="${state.style.ratio[1]}"></div><div class="field"><label>深色与陶土点缀（%）</label><input name="accent" type="number" min="0" max="100" required value="${state.style.ratio[2]}"></div></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存配色草案</button></div></form>`);
  }

  function openTaskModal() {
    openModal(`${modalHeader('添加执行任务','把设计、采购、施工和验收事项放在一起')}<form data-form="task"><div class="modal-body"><div class="field-grid"><div class="field full"><label>任务内容 *</label><input name="title" required placeholder="例如：比较三种地板的耐抓与清洁表现"></div><div class="field"><label>任务分组</label><select name="group"><option>设计准备</option><option>房屋摸底</option><option>执行准备</option><option>比价决策</option><option>采购选品</option><option>施工执行</option><option>交付验收</option></select></div><div class="field"><label>期望完成日期</label><input name="date" type="date"></div></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">添加任务</button></div></form>`);
  }

  function openQuoteModal() {
    openModal(`${modalHeader('记录一份报价','尽量使用相同的需求、材料和交付口径')}<form data-form="quote"><div class="modal-body"><div class="field-grid"><div class="field"><label>服务方 *</label><input name="vendor" required placeholder="例如：宜家 / 某施工团队"></div><div class="field"><label>服务方式</label><select name="mode"><option>全包</option><option>半包</option><option>局部改造</option><option>单项采购</option></select></div><div class="field"><label>总报价（元）*</label><input name="amount" type="number" min="0" step="100" required placeholder="0"></div><div class="field"><label>预计工期</label><input name="duration" placeholder="可写入备注"></div><div class="field full"><label>服务范围 *</label><textarea name="scope" required placeholder="包含哪些空间、材料、施工与服务？"></textarea></div><div class="field full"><label>备注 / 排除项</label><textarea name="note" placeholder="哪些没有包含？付款、质保和变更条件是什么？"></textarea></div></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存报价</button></div></form>`);
  }

  function openReviewModal(id) {
    const review = state.reviews.find(item => item.id === id);
    if (!review) return;
    openModal(`${modalHeader(`${review.title} · 居住复盘`,review.subtitle)}<form data-form="review" data-id="${id}"><div class="modal-body"><div class="field"><label>真实使用感受</label><textarea name="note" style="min-height:150px" placeholder="哪些动线很顺手？哪里开始堆积？清洁和材料表现如何？小狗喜欢待在哪里？">${esc(review.note)}</textarea></div></div><div class="modal-footer"><button type="button" class="button button-ghost" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存复盘</button></div></form>`);
  }

  function toggleApproval(item, successMessage = '确认状态已更新') {
    const approvalsList = item.approvals || (item.approvals = []);
    const index = approvalsList.indexOf(userKey());
    if (index >= 0) approvalsList.splice(index, 1);
    else approvalsList.push(userKey());
    save(successMessage);
  }

  document.addEventListener('click', event => {
    const go = event.target.closest('[data-go]');
    if (go) { navigate(go.dataset.go); return; }
    const route = event.target.closest('.route-link[data-route]');
    if (route) { navigate(route.dataset.route); return; }
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;
    if (action === 'close-modal') closeModal();
    else if (action === 'backdrop-close' && event.target === target) closeModal();
    else if (action === 'open-inspiration') openInspirationModal();
    else if (action === 'copy-ai-briefing') copyAIBriefing();
    else if (action === 'download-ai-briefing') downloadAIBriefing();
    else if (action === 'switch-identity') {
      state.currentUser = target.dataset.user;
      addActivity(`切换为${userName()}身份`);
      save(); closeModal(); render(); toast(`现在以${userName()}的身份记录`);
    }
    else if (action === 'export-data') {
      const blob = new Blob([JSON.stringify({ app: 'happy-forest', version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `快乐森林-家庭备份-${new Date().toISOString().slice(0,10)}.json`;
      link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000); toast('家庭备份已导出');
    }
    else if (action === 'import-data') document.getElementById('import-file').click();
    else if (action === 'add-scene') openAddSceneModal();
    else if (action === 'filter-scenes') { sceneFilter = target.dataset.filter; render(); }
    else if (action === 'scene-detail') openSceneDetail(id);
    else if (action === 'scene-suggestion') {
      const note = document.getElementById('scene-note');
      if (note) { note.value = target.dataset.text; note.focus(); }
    }
    else if (action === 'revoke-scene') {
      const item = state.scenes.find(scene => scene.id === id);
      if (item) {
        item.approvals = (item.approvals || []).filter(user => user !== userKey());
        addActivity(`撤回了生活场景「${item.title}」的确认`); save(); openSceneDetail(id);
      }
    }
    else if (action === 'upload-floorplan') document.getElementById('floorplan-file').click();
    else if (action === 'toggle-verification') {
      const item = state.verifications.find(verification => verification.id === id);
      if (item) { item.done = !item.done; addActivity(`${item.done ? '完成' : '重新打开'}现场核实「${item.title}」`); save(); render(); }
    }
    else if (action === 'filter-requirements') { requirementFilter = target.dataset.filter; render(); }
    else if (action === 'add-requirement') openAddRequirementModal();
    else if (action === 'requirement-detail') openRequirementDetail(id);
    else if (action === 'approve-requirement' || action === 'approve-requirement-modal') {
      const item = state.requirements.find(requirement => requirement.id === id);
      if (item) { toggleApproval(item); addActivity(`${isApproved(item) ? '确认' : '撤回确认'}了需求「${item.title}」`); save(); if (action.endsWith('-modal')) openRequirementDetail(id); else render(); }
    }
    else if (action === 'approve-style') { toggleApproval(state.style); addActivity(`${isApproved(state.style) ? '确认' : '撤回确认'}了风格方向`); save(); render(); }
    else if (action === 'edit-ratio') openRatioModal();
    else if (action === 'approve-space') {
      const meta = state.spaceMeta[id];
      if (meta) { toggleApproval(meta); addActivity(`${isApproved(meta) ? '确认' : '撤回确认'}了「${baseSpaces.find(space => space.id === id)?.name}」当前方案`); save(); render(); }
    }
    else if (action === 'filter-inspiration') { inspirationFilter = target.dataset.filter; render(); }
    else if (action === 'love-inspiration') {
      const item = state.inspirations.find(inspiration => inspiration.id === id);
      if (item) { const index = item.likedBy.indexOf(userKey()); if (index >= 0) item.likedBy.splice(index,1); else item.likedBy.push(userKey()); save(); render(); }
    }
    else if (action === 'promote-inspiration') {
      const item = state.inspirations.find(inspiration => inspiration.id === id);
      if (item && !item.promoted) {
        state.requirements.push({ id: uid('r'), room: item.space, title: item.title, detail: `${item.note}${item.url ? `\n灵感来源：${item.url}` : ''}`, priority: 'nice', approvals: [userKey()], comments: [] });
        item.promoted = true; item.status = '已转需求';
        addActivity(`把灵感「${item.title}」转为待确认需求`); save('已转为需求，等待两人共同确认'); render();
      }
    }
    else if (action === 'execution-tab') { executionTab = target.dataset.tab; render(); }
    else if (action === 'toggle-task') {
      const task = state.tasks.find(item => item.id === id);
      if (task) { task.done = !task.done; addActivity(`${task.done ? '完成' : '重新打开'}任务「${task.title}」`); save(); render(); }
    }
    else if (action === 'add-task') openTaskModal();
    else if (action === 'add-quote') openQuoteModal();
    else if (action === 'review-score') {
      const review = state.reviews.find(item => item.id === id);
      if (review) { review.score = Number(target.dataset.score); save(); render(); }
    }
    else if (action === 'review-note') openReviewModal(id);
  });

  document.addEventListener('change', event => {
    const target = event.target;
    if (target.matches('[data-requirement-priority]')) {
      const item = state.requirements.find(requirement => requirement.id === target.dataset.requirementPriority);
      if (item && item.priority !== target.value) {
        item.priority = target.value; item.approvals = [userKey()];
        addActivity(`把需求「${item.title}」调整为${PRIORITIES[item.priority]}，并重新发起确认`);
        save('优先级已调整，需要两人重新确认'); render();
      }
    }
    if (target.matches('[data-room-note]')) {
      state.house.roomNotes[target.dataset.roomNote] = target.value;
      addActivity(`更新了${target.dataset.roomNote}的房屋现状记录`); save('现状记录已保存');
    }
    if (target.matches('[data-space-status]')) {
      const id = target.dataset.spaceStatus;
      const meta = state.spaceMeta[id];
      if (target.value === '施工冻结' && !bothApproved(meta)) { toast('施工冻结前，需要小熊猫和小螃蟹都确认'); render(); return; }
      if (meta.status !== target.value) {
        meta.status = target.value;
        if (target.value !== '施工冻结') meta.approvals = [userKey()];
        addActivity(`把${baseSpaces.find(space => space.id === id)?.name}方案更新为「${target.value}」`); save(); render();
      }
    }
    if (target.matches('[data-space-note]')) {
      state.spaceMeta[target.dataset.spaceNote].note = target.value;
      addActivity(`更新了${baseSpaces.find(space => space.id === target.dataset.spaceNote)?.name}方案备注`); save('方案备注已保存');
    }
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'requirement-search') {
      requirementQuery = event.target.value;
      document.getElementById('requirement-list').innerHTML = requirementRows();
    }
  });

  document.addEventListener('submit', event => {
    const form = event.target;
    const type = form.dataset.form;
    if (!type) return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (type === 'inspiration') {
      const note = data.note.trim();
      const cleanTitle = note.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim() || '一条待整理灵感';
      const title = (data.title || '').trim() || `${cleanTitle.slice(0, 24)}${cleanTitle.length > 24 ? '…' : ''}`;
      const space = data.space === 'auto' ? classifyInspiration(`${note} ${data.url || ''}`) : data.space;
      state.inspirations.unshift({ id: uid('i'), title, source: data.source || '随手记', space, note, url: (data.url || '').trim(), image: (data.image || '').trim(), icon: ['全屋', '待归类'].includes(space) ? 'leaf' : 'home', cover: '#e1e7d9', likedBy: [userKey()], status: space === '待归类' ? '待整理' : '待讨论', promoted: false, createdBy: userKey(), createdAt: new Date().toISOString() });
      addActivity(`记录了新灵感「${title}」`); save(`灵感已保存，初步归入${space}`); closeModal(); navigate('inspiration');
    }
    else if (type === 'scene') {
      state.scenes.push({ id: uid('s'), title: data.title.trim(), summary: data.summary.trim(), route: data.route.trim() || '待两人一起梳理理想动线', priority: data.priority, tags: [data.tag], approvals: [userKey()], comments: [] });
      addActivity(`补充了生活场景「${data.title.trim()}」`); save('新场景已添加，等待共同确认'); closeModal(); render();
    }
    else if (type === 'scene-confirmation') {
      const item = state.scenes.find(scene => scene.id === form.dataset.id);
      if (!item) return;
      const mode = event.submitter?.dataset.mode || 'confirm';
      const note = (data.note || '').trim();
      if (mode === 'comment' && !note) { toast('先写一句想法，再保存讨论'); return; }
      item.comments = item.comments || [];
      if (note) item.comments.push({ id: uid('c'), user: userKey(), text: note, at: new Date().toISOString() });
      if (mode === 'confirm' && !item.approvals.includes(userKey())) item.approvals.push(userKey());
      if (mode === 'comment') addActivity(`在生活场景「${item.title}」中补充了想法`);
      else addActivity(`${note ? '确认并补充了' : '确认了'}生活场景「${item.title}」`);
      save(mode === 'comment' ? '想法已记录，确认状态不变' : note ? '已保存确认与想法' : '场景确认状态已更新');
      closeModal(); render();
    }
    else if (type === 'requirement') {
      state.requirements.push({ id: uid('r'), room: data.room, title: data.title.trim(), detail: data.detail.trim() || '由家庭讨论补充设计依据与验收方式。', priority: data.priority, approvals: [userKey()], comments: [] });
      addActivity(`新增了需求「${data.title.trim()}」`); save('需求已保存，等待共同确认'); closeModal(); render();
    }
    else if (type === 'requirement-comment') {
      const item = state.requirements.find(requirement => requirement.id === form.dataset.id);
      if (item) { item.comments = item.comments || []; item.comments.push({ id: uid('c'), user: userKey(), text: data.comment.trim(), at: new Date().toISOString() }); addActivity(`讨论了需求「${item.title}」`); save(); openRequirementDetail(item.id); }
    }
    else if (type === 'house-profile') {
      state.house.budget = data.budget.trim(); state.house.timeline = data.timeline.trim(); addActivity('更新了家庭预算与工期信息'); save('房屋信息已保存'); render();
    }
    else if (type === 'ratio') {
      const ratio = [Number(data.base), Number(data.nature), Number(data.accent)];
      if (ratio.reduce((sum,value) => sum + value, 0) !== 100) { toast('三项比例合计需要等于100%'); return; }
      state.style.ratio = ratio; state.style.approvals = [userKey()]; addActivity(`调整了配色草案为${ratio.join(' / ')}`); save('配色草案已更新，请重新共同确认'); closeModal(); render();
    }
    else if (type === 'task') {
      state.tasks.push({ id: uid('t'), title: data.title.trim(), group: data.group, date: data.date, done: false }); addActivity(`添加了执行任务「${data.title.trim()}」`); save('任务已添加'); closeModal(); render();
    }
    else if (type === 'quote') {
      state.quotes.push({ id: uid('q'), vendor: data.vendor.trim(), mode: data.mode, amount: Number(data.amount), scope: data.scope.trim(), note: `${data.duration ? `工期：${data.duration}。` : ''}${data.note.trim()}` }); addActivity(`记录了${data.vendor.trim()}的报价`); save('报价已保存'); closeModal(); render();
    }
    else if (type === 'review') {
      const review = state.reviews.find(item => item.id === form.dataset.id);
      if (review) { review.note = data.note.trim(); addActivity(`记录了${review.title}居住复盘`); save('居住复盘已保存'); closeModal(); render(); }
    }
  });

  document.getElementById('ai-briefing').addEventListener('click', openAIBriefingModal);
  document.getElementById('add-inspiration').addEventListener('click', openInspirationModal);
  document.getElementById('identity-button').addEventListener('click', openIdentityModal);
  document.getElementById('sync-button').addEventListener('click', openSyncModal);
  document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-scrim').classList.add('open');
  });
  document.getElementById('sidebar-scrim').addEventListener('click', closeSidebar);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeModal(); closeSidebar(); } });
  document.getElementById('import-file').addEventListener('change', event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported.app !== 'happy-forest' || !imported.data) throw new Error('invalid');
        if (!window.confirm('导入会替换当前浏览器中的工作台。请确认已经备份当前新记录，是否继续？')) return;
        state = normalizeState(imported.data); save(); closeModal(); render(); toast('快乐森林已恢复到这台设备');
      } catch { toast('无法读取：请选择快乐森林导出的JSON备份'); }
      finally { event.target.value = ''; }
    };
    reader.readAsText(file);
  });
  document.getElementById('floorplan-file').addEventListener('change', event => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast('图片请控制在2MB以内，以便保存在本机'); event.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { state.house.floorplan = reader.result; addActivity('上传了带尺寸户型图'); save('户型图已保存在本机'); render(); event.target.value = ''; };
    reader.readAsDataURL(file);
  });
  window.addEventListener('hashchange', render);
  save();
  render();
})();
