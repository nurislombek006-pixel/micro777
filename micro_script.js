// ==========================================
// script.js
// Меню, тест, история прохождений, пользовательское соглашение
// ==========================================

// ===== НАСТРОЙКА ОТДЕЛЬНОГО ХРАНИЛИЩА ДЛЯ КВИЗА =====
// Для нового квиза меняй только значение 'policy' на своё:
// 'micro', 'policy', 'finance', 'law' и т.д.
const QUIZ_STORAGE_NAMESPACE =
  window.QUIZ_STORAGE_NAMESPACE ||
  document.documentElement?.dataset?.quizStorage ||
  'micro';

const AGREEMENT_VERSION = '2026-03-17-v2';


const TELEGRAM_RESULTS_CHAT_ID = '@otchetipobotam';
const TELEGRAM_RESULTS_BOT_TOKEN = '7811662051:AAH2puLrNbw9byApULmNm5QehLsPOlaWbRw';
const TELEGRAM_RESULTS_ENABLED = Boolean(TELEGRAM_RESULTS_CHAT_ID && TELEGRAM_RESULTS_BOT_TOKEN);
const TELEGRAM_RESULTS_QUEUE_KEY = `quizTelegramResultsQueue_${QUIZ_STORAGE_NAMESPACE}_v1`;
const USER_NAME_BADGE_ID = 'quiz-user-name-badge';
const USER_NAME_BADGE_STYLE_ID = 'quiz-user-name-style';
const USER_NAME_BADGE_TEMPORARY_SUBTITLE = 'временный пользователь';
const USER_NAME_BADGE_PREMIUM_SUBTITLE = 'премиум-пользователь';
const PREMIUM_STICKER_STATUS_KEY = `quizPremiumSticker_${QUIZ_STORAGE_NAMESPACE}_v3_crown`;
const PREMIUM_STICKER_DEFAULT_STATUS = '👑';
const PREMIUM_STICKER_OPTIONS = [
  { value: '🤡', label: 'Клоун' },
  { value: '🃏', label: 'Джокер' },
  { value: '🎭', label: 'Маскарад' },
  { value: '🎪', label: 'Цирк' },
  { value: '🤹', label: 'Жонглёр' },
  { value: '⭐', label: 'Звезда' },
  { value: '🌟', label: 'Яркая звезда' },
  { value: '✨', label: 'Искры' },
  { value: '💫', label: 'Много звёздочек' },
  { value: '💎', label: 'Алмаз' },
  { value: '👑', label: 'Корона' },
  { value: '❤️', label: 'Сердце' },
  { value: '🩷', label: 'Розовое сердце' },
  { value: '😂', label: 'Смеюсь' },
  { value: '🤣', label: 'Лёжа смеюсь' },
  { value: '😡', label: 'Злюсь' },
  { value: '😳', label: 'Смущаюсь' },
  { value: '🤩', label: 'Глаза-звёздочки' },
  { value: '🔥', label: 'Огонь' },
  { value: '⚡', label: 'Молния' },
  { value: '🚀', label: 'Ракета' }
];
const TELEGRAM_WEBAPP_SCRIPT_URL = 'https://telegram.org/js/telegram-web-app.js';
const TELEGRAM_USER_META_KEY = `quizTelegramUserMeta_${QUIZ_STORAGE_NAMESPACE}_v1`;
const FRONTEND_META_CACHE_KEY = `quizFrontendMetaCache_${QUIZ_STORAGE_NAMESPACE}_v1`;

const FAVORITE_QUESTIONS_KEY = `quizFavoriteQuestions_${QUIZ_STORAGE_NAMESPACE}_v1`;
const FAVORITES_THEME_FILE = '__favorites__';

const CURRENT_QUIZ_SECTION =
  window.CURRENT_QUIZ_SECTION ||
  document.documentElement?.dataset?.quizSection ||
  QUIZ_STORAGE_NAMESPACE ||
  'micro';

const DEFAULT_INTRO_SPLASH_HINTS = {
  micro: [
    'Сначала найди ключевое слово.',
    'MR = MC — ищи оптимум.',
    'После теста проверь ошибки.'
  ],
  marketing: [
    'Сначала определи потребителя.',
    'Сегмент — похожие покупатели.',
    'В вариантах ищи точный термин.'
  ],
  common: [
    'Сначала точность, потом скорость.',
    'Решай по 10–15 вопросов в день.',
    'Дочитывай все варианты до конца.'
  ]
};

function normalizeIntroSplashHints(source) {
  const fallback = DEFAULT_INTRO_SPLASH_HINTS;
  const safeSource = source && typeof source === 'object' ? source : {};

  return {
    micro: Array.isArray(safeSource.micro) && safeSource.micro.length ? safeSource.micro : fallback.micro,
    marketing: Array.isArray(safeSource.marketing) && safeSource.marketing.length ? safeSource.marketing : fallback.marketing,
    common: Array.isArray(safeSource.common) && safeSource.common.length ? safeSource.common : fallback.common
  };
}

const INTRO_SPLASH_HINTS = normalizeIntroSplashHints(window.INTRO_SPLASH_HINTS);

function getIntroSplashHintText() {
  const sectionHints = INTRO_SPLASH_HINTS[CURRENT_QUIZ_SECTION] || [];
  const commonHints = INTRO_SPLASH_HINTS.common || [];
  const hints = sectionHints.length ? sectionHints.concat(commonHints) : commonHints;
  if (!hints.length) return 'Повтори ошибки после теста.';
  return hints[Math.floor(Math.random() * hints.length)];
}

const TELEGRAM_ENTRY_NOTIFY_SESSION_KEY = `quizSiteEntryNotified_${QUIZ_STORAGE_NAMESPACE}_${CURRENT_QUIZ_SECTION || 'micro'}_v1`;
const TELEGRAM_BLOCKED_ENTRY_NOTIFY_SESSION_KEY = `quizBlockedSiteEntryNotified_${QUIZ_STORAGE_NAMESPACE}_${CURRENT_QUIZ_SECTION || 'micro'}_v1`;
const AUTO_PREMIUM_WELCOME_SEEN_KEY = 'quizAutoPremiumWelcomeSeen_v1';
const AUTO_PREMIUM_WELCOME_REPORTED_KEY = 'quizAutoPremiumWelcomeReported_v1';
const PREMIUM_FILE_USER_CACHE_KEY = 'quizPremiumFileUserCache_v1';
const PREMIUM_FILE_INCOGNITO_USER_CACHE_KEY = 'quizPremiumFileIncognitoUserCache_v1';
const PREMIUM_FILE_INCOGNITO_STATE_KEY = 'quizPremiumFileIncognitoState_v1';
const PREMIUM_FILE_INCOGNITO_HINT_SEEN_KEY = 'quizPremiumFileIncognitoHintSeen_v1';
const BROWSER_ADMIN_AUTH_KEY = `quizBrowserAdminAuth_${QUIZ_STORAGE_NAMESPACE}_v1`;
const BROWSER_ADMIN_LOGIN_NAME = 'Sayfiddinov';

const PREMIUM_ACCESS_TYPES = {
  COMBO: 'combo',
  MICRO: 'micro',
  MARKETING: 'marketing'
};

const QUIZ_SECTION_CONFIGS = {
  micro: {
    key: 'micro',
    label: 'Микроэкономика 2',
    shortLabel: 'Микро',
    homePage: 'index.html',
    testPage: 'micro_test.html',
    defaultThemeFile: 'micro_tests.json',
    supportsTesting: true,
    description: 'Основной раздел с тестами по микроэкономике',
    themeFiles: [
      { file: '1-50.json', label: 'Вопросы 1-50' },
      { file: '51-100.json', label: 'Вопросы 51-100' },
      { file: '101-150.json', label: 'Вопросы 101-150' },
      { file: '151-200.json', label: 'Вопросы 151-200' },
      { file: '201-250.json', label: 'Вопросы 201-250' },
      { file: '251-301.json', label: 'Вопросы 251-301' },
      { file: 'micro_tests.json', label: 'Все вопросы (Микс)', default: true }
    ],
    totalQuestionCount: 301
  },
  marketing: {
    key: 'marketing',
    label: 'Маркетинг',
    shortLabel: 'Маркетинг',
    homePage: 'marketing_index.html',
    testPage: 'marketing_test.html',
    defaultThemeFile: 'marketing_tests.json',
    supportsTesting: true,
    description: 'Раздел с тестами по маркетингу',
    themeFiles: [
      { file: 'marketing_tests_part_1.json', label: 'Вопросы 1-50' },
      { file: 'marketing_tests_part_2.json', label: 'Вопросы 51-100' },
      { file: 'marketing_tests_part_3.json', label: 'Вопросы 101-150' },
      { file: 'marketing_tests_part_4.json', label: 'Вопросы 151-200' },
      { file: 'marketing_tests_part_5.json', label: 'Вопросы 201-250' },
      { file: 'marketing_tests_part_6.json', label: 'Вопросы 251-300' },
      { file: 'marketing_tests_part_7.json', label: 'Вопросы 301-350' },
      { file: 'marketing_tests_part_8.json', label: 'Вопросы 351-400' },
      { file: 'marketing_tests_part_9.json', label: 'Вопросы 401-420' },
      { file: 'marketing_tests.json', label: 'Все вопросы (Микс)', default: true }
    ],
    totalQuestionCount: 420
  }
};

const CURRENT_SECTION_CONFIG = QUIZ_SECTION_CONFIGS[CURRENT_QUIZ_SECTION] || QUIZ_SECTION_CONFIGS.micro;
const PREMIUM_ACCESS_STORAGE_KEY = 'quizPremiumActivationMicro_v2';
const PREMIUM_ACCESS_LEGACY_STORAGE_KEY = 'quizPremiumActivationMicro_v1';
const PREMIUM_ACTIVATION_PUBLIC_KEY_PEM = `-----BEGIN PUBLIC KEY-----
MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAETJ9YWriSQ6bPueQTvbvMFNx1OlxJ
HedcrGQb/6UNRscDbeesOoBO8jvOy1rwxhU6xuQ/Hf2aaPCQ5cEx5Cmq8w==
-----END PUBLIC KEY-----`;
const PREMIUM_ACTIVATION_TASHKENT_TIMEZONE = 'Asia/Tashkent';
const PREMIUM_ACTIVATION_RESUME_REQUEST_KEY = `quizResumeSessionRequest_${QUIZ_STORAGE_NAMESPACE}_v1`;
const DISMISSED_RESUME_SESSION_KEY = `quizDismissedResumeSession_${QUIZ_STORAGE_NAMESPACE}_v1`;
const PREMIUM_ACTIVATION_TOKEN_CONFIGS = {
  MXC1: { version: 'micro-v2', accessType: PREMIUM_ACCESS_TYPES.COMBO },
  MXM1: { version: 'micro-v2', accessType: PREMIUM_ACCESS_TYPES.MICRO },
  MXK1: { version: 'micro-v2', accessType: PREMIUM_ACCESS_TYPES.MARKETING },
  MX1: { version: 'micro-v1', accessType: PREMIUM_ACCESS_TYPES.MICRO, legacy: true }
};
const QUIZ_TEST_PAGE_BY_NAMESPACE = {
  micro: 'micro_test.html',
  marketing: 'marketing_test.html'
};
const QUIZ_HOME_PAGE_BY_SECTION = {
  micro: 'index.html',
  marketing: 'marketing_index.html'
};
const BANNED_USERS_JSON_PATH = 'banned_users.json';
const PREMIUM_USERS_JSON_PATH = 'premium_users.json';
const DEFAULT_PREMIUM_ADMIN_NAME = 'Sayfiddinov™';
const DEFAULT_PREMIUM_ADMIN_USERNAME = '@SayfiddinovM';
const SUBSCRIPTION_PAYMENT_CONFIG = window.SUBSCRIPTION_PAYMENT_CONFIG || {
  // ЗДЕСЬ МЕНЯТЬ НОМЕР КАРТЫ ДЛЯ ОПЛАТЫ
  cardNumber: '5614 6805 7717 0398',
  // ЗДЕСЬ МЕНЯТЬ ИМЯ ПОЛУЧАТЕЛЯ
  cardHolder: 'Muhammadjonov Nurislombek',
  // ЗДЕСЬ МЕНЯТЬ USERNAME АДМИНА, КУДА ОТПРАВЛЯЮТ ЧЕК
  adminUsername: DEFAULT_PREMIUM_ADMIN_USERNAME,
  note: 'После оплаты отправьте чек администратору. Если сумма меньше стоимости подписки — ключ не выдаётся, деньги не возвращаются.',
  plans: [
    { title: 'Микроэкономика 2', price: '25 000 сум', oldPrice: '30 000 сум', discountLabel: '−17%', description: 'Доступ только к разделу микроэкономики', accessType: PREMIUM_ACCESS_TYPES.MICRO },
    { title: 'Маркетинг', price: '25 000 сум', oldPrice: '30 000 сум', discountLabel: '−17%', description: 'Доступ только к разделу маркетинга', accessType: PREMIUM_ACCESS_TYPES.MARKETING },
    { title: 'Оба раздела', price: '40 000 сум', oldPrice: '50 000 сум', discountLabel: '−20%', description: 'Микроэкономика 2 + Маркетинг одним ключом', accessType: PREMIUM_ACCESS_TYPES.COMBO }
  ]
};

function renderSubscriptionPlanPrice(plan, options = {}) {
  const currentPrice = escapeHtml(plan?.price || '');
  const oldPrice = escapeHtml(plan?.oldPrice || '');
  const discountLabel = escapeHtml(plan?.discountLabel || '');
  const prefix = options.compact ? 'blocked-plan' : 'subscription-plan';
  const metaParts = [];
  if (oldPrice) metaParts.push(`<span class="${prefix}-old-price">${oldPrice}</span>`);
  if (discountLabel) metaParts.push(`<span class="${prefix}-discount-badge">${discountLabel}</span>`);
  return `
    <div class="${prefix}-price-wrap">
      <div class="${prefix}-price">${currentPrice}</div>
      ${metaParts.length ? `<div class="${prefix}-price-meta">${metaParts.join('')}</div>` : ''}
    </div>
  `;
}
const BANNED_USERS_CACHE_BUSTER = '2026-04-23-auto-premium-welcome-v2';
const BANNED_USERS_FETCH_TTL_MS = 15000;
let telegramResultsFlushInProgress = false;
let telegramResultsInitDone = false;

const PAGE_TRANSITION_MIN_DELAY = 1000;
const PAGE_TRANSITION_MAX_DELAY = 3000;
const PAGE_TRANSITION_DEFAULT_SUBTITLE = 'Проверяем данные раздела и восстанавливаем состояние';
const PAGE_TRANSITION_STATUS_STEPS = [
  'Загружаем интерфейс раздела…',
  'Загружаем данные истории…',
  'Проверяем сохранённый прогресс…',
  'Почти готово, открываем страницу…'
];
const PAGE_TRANSITION_CARD_SEQUENCES = [
  { colors: ['quiz-option--danger', 'quiz-option--neutral', 'quiz-option--neutral', 'quiz-option--success'], nav: 'single' },
  { colors: ['quiz-option--success', 'quiz-option--neutral', 'quiz-option--danger', 'quiz-option--neutral'], nav: 'double' },
  { colors: ['quiz-option--neutral', 'quiz-option--success', 'quiz-option--neutral', 'quiz-option--danger'], nav: 'double' }
];
let pageTransitionActive = false;
const SKIP_ENTRY_INTRO_ONCE_KEY = '__micro_skip_entry_intro_once__';
let pageTransitionStatusTimers = [];
let pageTransitionCardTimers = [];
let introSplashAnimationTimers = [];
let introSplashRunToken = 0;

function clearIntroSplashAnimationTimers() {
  introSplashAnimationTimers.forEach((timerId) => window.clearTimeout(timerId));
  introSplashAnimationTimers = [];
}

function getRandomPageTransitionDelay() {
  return Math.floor(Math.random() * (PAGE_TRANSITION_MAX_DELAY - PAGE_TRANSITION_MIN_DELAY + 1)) + PAGE_TRANSITION_MIN_DELAY;
}

function normalizePageTransitionDelay(delayValue) {
  const numericDelay = Number(delayValue);
  if (Number.isFinite(numericDelay) && numericDelay > 0) {
    return Math.min(PAGE_TRANSITION_MAX_DELAY, Math.max(PAGE_TRANSITION_MIN_DELAY, Math.round(numericDelay)));
  }
  return getRandomPageTransitionDelay();
}

function clearPageTransitionStatusTimers() {
  pageTransitionStatusTimers.forEach((timerId) => window.clearTimeout(timerId));
  pageTransitionStatusTimers = [];
}

function clearPageTransitionCardTimers() {
  pageTransitionCardTimers.forEach((timerId) => window.clearTimeout(timerId));
  pageTransitionCardTimers = [];
}

function setPageTransitionCardSequence(loader, index) {
  if (!loader) return;
  const options = Array.from(loader.querySelectorAll('.page-transition-quiz-option'));
  const card = loader.querySelector('.page-transition-quiz-card');
  const navSingle = loader.querySelector('.page-transition-nav--single');
  const navDouble = loader.querySelector('.page-transition-nav--double');
  const seq = PAGE_TRANSITION_CARD_SEQUENCES[index % PAGE_TRANSITION_CARD_SEQUENCES.length];
  options.forEach((option, optionIndex) => {
    option.className = `page-transition-quiz-option ${seq.colors[optionIndex] || 'quiz-option--neutral'}`;
  });
  if (navSingle && navDouble) {
    navSingle.style.display = seq.nav === 'single' ? 'block' : 'none';
    navDouble.style.display = seq.nav === 'double' ? 'flex' : 'none';
  }
  if (card) {
    card.dataset.sequenceIndex = String(index % PAGE_TRANSITION_CARD_SEQUENCES.length);
  }
}

function animatePageTransitionCardIn(loader) {
  const card = loader?.querySelector('.page-transition-quiz-card');
  if (!card) return;
  card.classList.remove('hidden-left', 'center', 'no-transition');
  card.classList.add('hidden-right');
  const stepA = window.setTimeout(() => {
    card.classList.remove('hidden-right');
    card.classList.add('center');
  }, 20);
  pageTransitionCardTimers.push(stepA);
}

function startPageTransitionCardAnimation(loader) {
  if (!loader) return;
  clearPageTransitionCardTimers();
  const card = loader.querySelector('.page-transition-quiz-card');
  if (!card) return;

  let seqIndex = 0;
  setPageTransitionCardSequence(loader, seqIndex);
  card.classList.add('no-transition', 'hidden-right');
  card.classList.remove('hidden-left', 'center');

  const initial = window.setTimeout(() => {
    card.classList.remove('no-transition');
    animatePageTransitionCardIn(loader);
  }, 30);
  pageTransitionCardTimers.push(initial);

  const cycle = () => {
    const leave = window.setTimeout(() => {
      card.classList.remove('center', 'hidden-right', 'no-transition');
      card.classList.add('hidden-left');
    }, 0);
    pageTransitionCardTimers.push(leave);

    const reset = window.setTimeout(() => {
      seqIndex = (seqIndex + 1) % PAGE_TRANSITION_CARD_SEQUENCES.length;
      setPageTransitionCardSequence(loader, seqIndex);
      card.classList.add('no-transition');
      card.classList.remove('hidden-left', 'center');
      card.classList.add('hidden-right');
      void card.offsetWidth;
      card.classList.remove('no-transition');
      animatePageTransitionCardIn(loader);
      cycle();
    }, 1080);
    pageTransitionCardTimers.push(reset);
  };

  const loopStarter = window.setTimeout(cycle, 720);
  pageTransitionCardTimers.push(loopStarter);
}

function getTransitionLabel(targetHref = '', customLabel = '') {
  if (customLabel) return String(customLabel);
  const href = String(targetHref || '').toLowerCase();
  if (href.includes('_test.html')) return 'Загружаем тест';
  if (href.includes('index.html')) return 'Загружаем меню';
  return 'Загружаем раздел';
}

function ensurePageTransitionLoader() {
  if (document.getElementById('page-transition-loader')) return;
  if (!document.body) return;

  const loader = document.createElement('div');
  loader.id = 'page-transition-loader';
  loader.className = 'page-transition-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="page-transition-panel">
      <div class="page-transition-spinner" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="page-transition-title">Загружаем раздел</div>
      <div class="page-transition-subtitle">Проверяем данные раздела и восстанавливаем состояние</div>
      <div class="page-transition-status">Загружаем интерфейс раздела…</div>
      <div class="page-transition-progress"><span></span></div>
    </div>
  `;

  document.body.appendChild(loader);
}

function showPageTransitionLoader(targetHref = '', options = {}) {
  ensurePageTransitionLoader();

  const loader = document.getElementById('page-transition-loader');
  if (!loader) return;

  const title = loader.querySelector('.page-transition-title');
  const subtitle = loader.querySelector('.page-transition-subtitle');
  const status = loader.querySelector('.page-transition-status');
  const progress = loader.querySelector('.page-transition-progress span');
  const delay = normalizePageTransitionDelay(options.delay);
  const statusSteps = Array.isArray(options.statusSteps) && options.statusSteps.length
    ? options.statusSteps.map((item) => String(item))
    : PAGE_TRANSITION_STATUS_STEPS;

  clearPageTransitionStatusTimers();

  if (title) {
    title.textContent = getTransitionLabel(targetHref, options.label);
  }

  if (subtitle) {
    subtitle.textContent = options.subtitle || PAGE_TRANSITION_DEFAULT_SUBTITLE;
  }

  if (status) {
    status.textContent = statusSteps[0] || 'Загружаем данные…';
    const stepDuration = statusSteps.length > 1 ? Math.max(350, Math.floor(delay / statusSteps.length)) : delay;
    statusSteps.slice(1).forEach((message, index) => {
      const timerId = window.setTimeout(() => {
        status.textContent = message;
        status.classList.remove('pulse');
        void status.offsetWidth;
        status.classList.add('pulse');
      }, stepDuration * (index + 1));
      pageTransitionStatusTimers.push(timerId);
    });
  }

  if (progress) {
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = `pageTransitionProgressFill ${delay}ms linear forwards`;
  }

  document.body.classList.add('page-transition-active');
  window.requestAnimationFrame(() => {
    loader.classList.add('visible');
  });
}

function hidePageTransitionLoader() {
  const loader = document.getElementById('page-transition-loader');
  const progress = loader?.querySelector('.page-transition-progress span');
  const status = loader?.querySelector('.page-transition-status');

  clearPageTransitionStatusTimers();
  clearPageTransitionCardTimers();
  if (progress) {
    progress.style.animation = 'none';
  }
  if (status) {
    status.classList.remove('pulse');
  }
  loader?.classList.remove('visible');
  document.body?.classList.remove('page-transition-active');
  pageTransitionActive = false;
}

function navigateWithLoader(targetHref, options = {}) {
  const href = typeof targetHref === 'string' ? targetHref.trim() : '';
  if (!href || pageTransitionActive) return;

  const requestedDelay = normalizePageTransitionDelay(options.delay);
  const remainingMs = (() => {
    try {
      const storageKey = '__micro_intro_until__';
      const untilRaw = sessionStorage.getItem(storageKey);
      const until = untilRaw ? Number(untilRaw) : 0;
      const now = Date.now();
      if (until && until > now) {
        return until - now;
      }
    } catch (_) {}
    return 0;
  })();
  const delay = Math.max(requestedDelay, remainingMs);

  pageTransitionActive = true;
  showPageTransitionLoader(href, { ...options, delay });

  const navigate = () => {
    let finalHref = href;
    try {
      const url = new URL(href, window.location.href);
      url.searchParams.set('skipIntro', '1');
      finalHref = url.toString();
    } catch (_) {}

    if (options.replace) {
      window.location.replace(finalHref);
      return;
    }
    window.location.href = finalHref;
  };

  window.setTimeout(() => {
    try {
      sessionStorage.setItem(SKIP_ENTRY_INTRO_ONCE_KEY, '1');
    } catch (_) {}
    navigate();
  }, delay);
}

function setIntroSplashSequence(loader, index) {
  if (!loader) return;
  const sequences = [
    { colors: ['intro-card-option--danger', 'intro-card-option--neutral', 'intro-card-option--neutral', 'intro-card-option--success'], nav: 'single' },
    { colors: ['intro-card-option--success', 'intro-card-option--neutral', 'intro-card-option--danger', 'intro-card-option--neutral'], nav: 'double' },
    { colors: ['intro-card-option--neutral', 'intro-card-option--success', 'intro-card-option--neutral', 'intro-card-option--danger'], nav: 'double' }
  ];
  const seq = sequences[index % sequences.length];
  const options = Array.from(loader.querySelectorAll('.intro-card-option'));
  const navSingle = loader.querySelector('.intro-card-nav--single');
  const navDouble = loader.querySelector('.intro-card-nav--double');
  options.forEach((option, optionIndex) => {
    option.className = `intro-card-option ${seq.colors[optionIndex] || 'intro-card-option--neutral'}`;
  });
  if (navSingle && navDouble) {
    navSingle.style.display = seq.nav === 'single' ? 'block' : 'none';
    navDouble.style.display = seq.nav === 'double' ? 'flex' : 'none';
  }
}

function startIntroSplashAnimation(loader, duration = 3000) {
  if (!loader) return;
  clearIntroSplashAnimationTimers();
  const card = loader.querySelector('.intro-card');
  if (!card) return;

  const sequencesCount = 3;
  const runToken = ++introSplashRunToken;
  let seqIndex = 0;

  const isActive = () => runToken === introSplashRunToken && loader.classList.contains('visible');

  const runStep = () => {
    if (!isActive()) return;

    setIntroSplashSequence(loader, seqIndex % sequencesCount);
    seqIndex += 1;

    card.classList.add('no-transition');
    card.classList.remove('hidden-left', 'center');
    card.classList.add('hidden-right');
    void card.offsetWidth;
    card.classList.remove('no-transition');

    const moveInTimer = window.setTimeout(() => {
      if (!isActive()) return;
      card.classList.remove('hidden-right', 'hidden-left');
      card.classList.add('center');
    }, 60);

    const moveOutTimer = window.setTimeout(() => {
      if (!isActive()) return;
      card.classList.remove('center', 'hidden-right');
      card.classList.add('hidden-left');
    }, 980);

    introSplashAnimationTimers.push(moveInTimer, moveOutTimer);
  };

  runStep();
  const intervalTimer = window.setInterval(runStep, 1450);
  const stopTimer = window.setTimeout(() => {
    if (runToken !== introSplashRunToken) return;
    clearIntroSplashAnimationTimers();
    introSplashRunToken += 1;
  }, Math.max(1300, duration - 80));

  introSplashAnimationTimers.push(intervalTimer, stopTimer);
}

function ensureIntroSplashLoader() {
  if (document.getElementById('intro-splash-loader')) return;
  if (!document.body) return;

  const loader = document.createElement('div');
  loader.id = 'intro-splash-loader';
  loader.className = 'intro-splash-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="intro-card-scene" aria-hidden="true">
      <div class="intro-card hidden-right no-transition">
        <div class="intro-card-name">Sayfiddinov<span class="tm">™</span></div>
        <div class="intro-card-meta"></div>
        <div class="intro-card-rule"></div>
        <div class="intro-card-lines">
          <div class="intro-card-line wide"></div>
          <div class="intro-card-line short"></div>
        </div>
        <div class="intro-card-option intro-card-option--neutral"><div class="intro-card-option-fill fill-1"></div></div>
        <div class="intro-card-option intro-card-option--neutral"><div class="intro-card-option-fill fill-2"></div></div>
        <div class="intro-card-option intro-card-option--neutral"><div class="intro-card-option-fill fill-3"></div></div>
        <div class="intro-card-option intro-card-option--neutral"><div class="intro-card-option-fill fill-4"></div></div>
        <div class="intro-card-nav intro-card-nav--single">
          <div class="intro-card-nav-btn"><div class="intro-card-arrow arrow-right"></div></div>
        </div>
        <div class="intro-card-nav intro-card-nav--double" style="display:none;">
          <div class="intro-card-nav-btn"><div class="intro-card-arrow arrow-left"></div></div>
          <div class="intro-card-nav-btn"><div class="intro-card-arrow arrow-right"></div></div>
        </div>
      </div>
    </div>
    <div class="intro-splash-hint"><span>Подсказка:</span> ${getIntroSplashHintText()}</div>
  `;

  document.body.appendChild(loader);
}

function playIntroSplash(duration = 3000) {
  if (!document.body) return Promise.resolve();

  const existing = document.getElementById('intro-splash-loader');
  if (existing) {
    existing.remove();
  }
  ensureIntroSplashLoader();
  const loader = document.getElementById('intro-splash-loader');
  if (!loader) return Promise.resolve();

  clearIntroSplashAnimationTimers();
  introSplashRunToken += 1;
  document.body.classList.add('intro-splash-active');

  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      loader.classList.add('visible');
      startIntroSplashAnimation(loader, duration);
    });

    const finishTimer = window.setTimeout(() => {
      introSplashRunToken += 1;
      clearIntroSplashAnimationTimers();
      loader.classList.remove('visible');
      document.body.classList.remove('intro-splash-active');
      window.setTimeout(() => {
        loader.remove();
        resolve();
      }, 280);
    }, Math.max(1200, duration));
    introSplashAnimationTimers.push(finishTimer);
  });
}

function shouldSkipEntryIntroOnce() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.get('skipIntro') === '1') {
      url.searchParams.delete('skipIntro');
      window.history.replaceState({}, document.title, `${url.pathname}${url.search}${url.hash}`);
      try { sessionStorage.removeItem(SKIP_ENTRY_INTRO_ONCE_KEY); } catch (_) {}
      return true;
    }
  } catch (_) {}

  try {
    const raw = sessionStorage.getItem(SKIP_ENTRY_INTRO_ONCE_KEY);
    if (raw === '1') {
      sessionStorage.removeItem(SKIP_ENTRY_INTRO_ONCE_KEY);
      return true;
    }
  } catch (_) {}
  return false;
}

function launchEntryIntroSplash(duration = 3000) {
  if (!document.body) {
    void bootstrapApplicationState();
    return;
  }

  if (shouldSkipEntryIntroOnce()) {
    void bootstrapApplicationState();
    return;
  }

  ensureIntroSplashLoader();
  const loader = document.getElementById('intro-splash-loader');
  if (!loader) {
    void bootstrapApplicationState();
    return;
  }

  void bootstrapApplicationState();

  clearIntroSplashAnimationTimers();
  introSplashRunToken += 1;
  document.body.classList.add('intro-splash-active');

  window.requestAnimationFrame(() => {
    loader.classList.add('visible');
    startIntroSplashAnimation(loader, duration);
  });

  const cleanup = () => {
    clearIntroSplashAnimationTimers();
    introSplashRunToken += 1;
    loader.classList.remove('visible');
    loader.style.pointerEvents = 'none';
    document.body.classList.remove('intro-splash-active');
    window.setTimeout(() => {
      loader.remove();
    }, 280);
  };

  window.setTimeout(cleanup, Math.max(1200, duration));
}


window.addEventListener('pageshow', hidePageTransitionLoader);
window.navigateWithLoader = navigateWithLoader;


// ===== НАСТРОЙКА БУРГЕР-МЕНЮ =====
// Чтобы добавить новый раздел, просто допиши объект в массив APP_MENU_ITEMS.
// type: 'link'   -> переход на другой HTML-файл
// type: 'action' -> действие внутри текущего квиза
//
// Важно:
// 1) Верхний уровень меню — это разделы/темы.
// 2) Кнопки 'Изучить тесты' и 'История прохождений' автоматически
//    показываются внутри активного раздела.
// 3) При желании можно добавить и свои вложенные кнопки через children.
//
// Примеры:
// {
//   type: 'link',
//   label: 'Макро',
//   href: 'index.html',
//   description: 'Другой набор тестов',
//   children: [
//     { type: 'action', label: 'Мои заметки', action: 'notes', description: 'Открыть заметки' }
//   ]
// }
// { type: 'link', label: 'Финансы', href: 'finance/index.html', description: 'Переход к отдельному квизу' }
const APP_MENU_ITEMS = window.APP_MENU_ITEMS || [
  {
    type: 'link',
    label: 'Микроэкономика 2',
    href: 'index.html',
    description: 'Основной раздел с тестами по микроэкономике',
    requiredSection: 'micro',
    children: []
  },
  {
    type: 'link',
    label: 'Маркетинг',
    href: 'marketing_index.html',
    description: 'Раздел с тестами по маркетингу',
    requiredSection: 'marketing',
    children: []
  },
  {
    type: 'action',
    label: 'Изучить тесты',
    action: 'study',
    description: 'Открыть все вопросы и ответы'
  },
  {
    type: 'action',
    label: 'История прохождений',
    action: 'history',
    description: 'Посмотреть прошлые попытки'
  },
  {
    type: 'action',
    label: 'Статистика',
    action: 'stats',
    description: 'Посмотреть общие показатели и прогресс'
  },
];

const AGREEMENT_DOCUMENT_PATH = 'user_agreement.html';

const STORAGE_KEYS = {
  HISTORY: `quizHistory_${QUIZ_STORAGE_NAMESPACE}_v1`,
  ACTIVE_SESSION: `quizActiveSession_${QUIZ_STORAGE_NAMESPACE}_v1`,
  TIMER: `quizTimer_${QUIZ_STORAGE_NAMESPACE}_v1`,
  TEST_MODE: `quizTestMode_${QUIZ_STORAGE_NAMESPACE}_v1`,
  QUESTION_COUNT: `quizQuestionCount_${QUIZ_STORAGE_NAMESPACE}_v1`,
  THEME_FILE: `quizCurrentThemeFile_${QUIZ_STORAGE_NAMESPACE}_v1`,
  QUESTION_RANGE_START: `quizQuestionRangeStart_${QUIZ_STORAGE_NAMESPACE}_v1`,
  QUESTION_RANGE_END: `quizQuestionRangeEnd_${QUIZ_STORAGE_NAMESPACE}_v1`,
  USED_QUESTIONS: `quizUsedQuestions_${QUIZ_STORAGE_NAMESPACE}_v1`,
  AGREEMENT_STATUS: `quizAgreementStatus_${QUIZ_STORAGE_NAMESPACE}_v1`,
  AGREEMENT_VERSION: `quizAgreementVersion_${QUIZ_STORAGE_NAMESPACE}_v1`,
  AGREEMENT_ACCEPTED_AT: `quizAgreementAcceptedAt_${QUIZ_STORAGE_NAMESPACE}_v1`,
  USER_NAME: 'quizUserName_global_v1',
  USER_NAME_SOURCE: 'quizUserNameSource_global_v1',
  STATS: `quizStats_${QUIZ_STORAGE_NAMESPACE}_v1`,
  THEME_PREFERENCE: 'quizThemePreference_global_v1',
  MARKETING_MENU_HINT_SEEN: 'quizMarketingMenuHintSeen_global_v1',
  QUESTION_PROGRESS: `quizQuestionProgress_${QUIZ_STORAGE_NAMESPACE}_v1`,
  MISTAKES_BANK: `quizMistakesBank_${QUIZ_STORAGE_NAMESPACE}_v1`,
  ACHIEVEMENTS_UNLOCKED: `quizAchievementsUnlocked_${QUIZ_STORAGE_NAMESPACE}_v1`
};

const HISTORY_KEY = STORAGE_KEYS.HISTORY;
const MAX_HISTORY_ENTRIES = 20;
const ACTIVE_SESSION_KEY = STORAGE_KEYS.ACTIVE_SESSION;
const TIMER_KEY = STORAGE_KEYS.TIMER;
const TEST_MODE_KEY = STORAGE_KEYS.TEST_MODE;
const QUESTION_COUNT_KEY = STORAGE_KEYS.QUESTION_COUNT;
const THEME_FILE_KEY = STORAGE_KEYS.THEME_FILE;
const QUESTION_RANGE_START_KEY = STORAGE_KEYS.QUESTION_RANGE_START;
const QUESTION_RANGE_END_KEY = STORAGE_KEYS.QUESTION_RANGE_END;
const QUESTION_RANGE_START_SESSION_KEY = `${QUESTION_RANGE_START_KEY}_session`;
const QUESTION_RANGE_END_SESSION_KEY = `${QUESTION_RANGE_END_KEY}_session`;
const USED_QUESTIONS_KEY = STORAGE_KEYS.USED_QUESTIONS;
const AGREEMENT_STATUS_KEY = STORAGE_KEYS.AGREEMENT_STATUS;
const AGREEMENT_VERSION_KEY = STORAGE_KEYS.AGREEMENT_VERSION;
const AGREEMENT_ACCEPTED_AT_KEY = STORAGE_KEYS.AGREEMENT_ACCEPTED_AT;
const USER_NAME_KEY = STORAGE_KEYS.USER_NAME;
const USER_NAME_SOURCE_KEY = STORAGE_KEYS.USER_NAME_SOURCE;
const THEME_PREFERENCE_KEY = STORAGE_KEYS.THEME_PREFERENCE;
const MARKETING_MENU_HINT_SEEN_KEY = STORAGE_KEYS.MARKETING_MENU_HINT_SEEN;

const STATS_KEY = STORAGE_KEYS.STATS;
const QUESTION_PROGRESS_KEY = STORAGE_KEYS.QUESTION_PROGRESS;
const MISTAKES_BANK_KEY = STORAGE_KEYS.MISTAKES_BANK;
const ACHIEVEMENTS_UNLOCKED_KEY = STORAGE_KEYS.ACHIEVEMENTS_UNLOCKED;
const MISTAKES_THEME_FILE = '__mistakes__';
const THEME_LIGHT = 'light';
const THEME_DARK = 'dark';
const MAX_STATS_ENTRIES = 1000;
const TEST_MODE_REGULAR = 'regular';
const TEST_MODE_SPEED = 'speed';
const TEST_MODE_UNTIMED = 'untimed';

// ===== ОПРЕДЕЛЕНИЕ СТРАНИЦЫ =====
const isTestPage = !!document.getElementById('question');

const COPY_PROTECTED_SELECTOR = [
  '.quiz-test-page .card',
  '.quiz-test-page .card *',
  '#question',
  '#question *',
  '#options',
  '#options *',
  '#study-list',
  '#study-list *',
  '.study-list',
  '.study-list *',
  '#favorites-list',
  '#favorites-list *',
  '#history-list',
  '#history-list *',
  '.history-details',
  '.history-details *',
  '.answers-list',
  '.answers-list *',
  '.answer-card',
  '.answer-card *',
  '.answer-question',
  '.answer-question *',
  '.answer-line',
  '.answer-line *'
].join(', ');

function isEditableTarget(node) {
  if (!(node instanceof Element)) return false;
  return !!node.closest('input, textarea, [contenteditable="true"], [contenteditable=""], [contenteditable]');
}

function selectionInsideProtectedContent() {
  const selection = window.getSelection?.();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return false;
  const anchorNode = selection.anchorNode;
  const focusNode = selection.focusNode;
  const anchorElement = anchorNode instanceof Element ? anchorNode : anchorNode?.parentElement;
  const focusElement = focusNode instanceof Element ? focusNode : focusNode?.parentElement;
  return Boolean(
    anchorElement?.closest?.(COPY_PROTECTED_SELECTOR)
    || focusElement?.closest?.(COPY_PROTECTED_SELECTOR)
  );
}

function shouldBlockCopyInteraction(target) {
  if (target instanceof Element) {
    if (isEditableTarget(target)) return false;
    if (target.closest(COPY_PROTECTED_SELECTOR)) return true;
  }
  return selectionInsideProtectedContent();
}

function initAntiCopyProtection() {
  if (window.__antiCopyProtectionInitialized) return;
  window.__antiCopyProtectionInitialized = true;

  const blockEvent = (event) => {
    if (shouldBlockCopyInteraction(event.target)) {
      event.preventDefault();
      event.stopPropagation();
      return true;
    }
    return false;
  };

  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach((eventName) => {
    document.addEventListener(eventName, blockEvent, { capture: true });
  });

  document.addEventListener('keydown', (event) => {
    const key = String(event.key || '').toLowerCase();
    const modifierPressed = event.ctrlKey || event.metaKey;
    if (!modifierPressed || !['c', 'x', 'a', 'u', 's'].includes(key)) return;
    if (!shouldBlockCopyInteraction(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
}

const app = document.getElementById('app');

initializeThemePreference();

// ===== ПЕРЕМЕННЫЕ ТЕСТА =====
let timeLimit = 30;
let session = null;
let tests = [];
let timer = null;
let sessionActivityHeartbeat = null;
let timeLeft = 0;
let selected = null;
let historyUiReady = false;
let statsUiReady = false;
let agreementUiReady = false;
let identityUiReady = false;
let banUiReady = false;
let bootstrapInProgress = false;
let testBootstrapCompleted = false;
let telegramWebAppScriptPromise = null;
let bannedUsersListPromise = null;
let bannedUsersListFetchedAt = 0;
let premiumUsersListPromise = null;
let premiumUsersListFetchedAt = 0;
let studyUiReady = false;
let appMenuUiReady = false;
let favoritesUiReady = false;
let appMenuActionMap = new Map();
let studyState = { loaded: false, loading: false, error: '', items: [], query: '' };
let interruptedSessionRecoveryDone = false;
let currentPremiumUiState = {
  isPremium: false,
  sections: [],
  hasCurrentSectionPremium: false,
  premiumFromFile: false,
  incognitoAvailable: false,
  userId: ''
};

let premiumActivationPublicKeyPromise = null;
let premiumActivationOverlayState = null;
let resumeSessionUiReady = false;
let pendingResumePrompt = null;
let pendingResumePromptResolver = null;

// ===== HELPERS =====
function getTimerValue() {
  const custom = parseInt(document.getElementById('custom-timer')?.value, 10);
  const preset = parseInt(document.getElementById('preset-timer')?.value, 10);
  return custom || preset || 30;
}

function normalizeTestMode(value) {
  const normalized = String(value || '').trim().toLowerCase();
  if (normalized === TEST_MODE_SPEED) return TEST_MODE_SPEED;
  if (normalized === TEST_MODE_UNTIMED) return TEST_MODE_UNTIMED;
  return TEST_MODE_REGULAR;
}

function isSpeedTestMode(mode) {
  return normalizeTestMode(mode) === TEST_MODE_SPEED;
}

function isUntimedTestMode(mode) {
  return normalizeTestMode(mode) === TEST_MODE_UNTIMED;
}

function isRegularTestMode(mode) {
  return normalizeTestMode(mode) === TEST_MODE_REGULAR;
}

function getTestModeLabel(mode) {
  if (isSpeedTestMode(mode)) return 'На скорость';
  if (isUntimedTestMode(mode)) return 'Без времени';
  return 'Обычный';
}

function isPremiumOnlyTestMode(mode) {
  const normalizedMode = normalizeTestMode(mode);
  return normalizedMode === TEST_MODE_SPEED || normalizedMode === TEST_MODE_UNTIMED;
}

function getCurrentUserStoredPremiumSections() {
  const userId = getCurrentKnownTelegramUserId();
  const record = userId ? getStoredPremiumAccessRecordForUser(userId) : null;
  return getNormalizedSectionsFromRecord(record);
}

function getMergedPremiumSections(extraSections = []) {
  const sourceSections = Array.isArray(extraSections) ? extraSections : [];
  const storedSections = getCurrentUserStoredPremiumSections();
  return [...new Set([...storedSections, ...sourceSections]
    .map((item) => normalizeSectionKey(item))
    .filter((item) => QUIZ_SECTION_CONFIGS[item]))];
}

function isCurrentUserPremiumFromFile(userId = getCurrentKnownTelegramUserId()) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) {
    return !!currentPremiumUiState?.premiumFromFile;
  }

  if (currentPremiumUiState?.userId === normalizedUserId) {
    return !!currentPremiumUiState?.premiumFromFile;
  }

  return getStoredUserBooleanFlag(PREMIUM_FILE_USER_CACHE_KEY, normalizedUserId);
}

function isCurrentUserIncognitoAllowedFromFile(userId = getCurrentKnownTelegramUserId()) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) {
    return !!currentPremiumUiState?.incognitoAvailable;
  }

  if (currentPremiumUiState?.userId === normalizedUserId) {
    return !!currentPremiumUiState?.incognitoAvailable;
  }

  return getStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_USER_CACHE_KEY, normalizedUserId);
}

function isPremiumIncognitoAvailableForCurrentUser(userId = getCurrentKnownTelegramUserId()) {
  return isCurrentUserPremiumFromFile(userId) && isCurrentUserIncognitoAllowedFromFile(userId);
}

function isPremiumIncognitoEnabledForUser(userId = getCurrentKnownTelegramUserId()) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId || !isPremiumIncognitoAvailableForCurrentUser(normalizedUserId)) {
    return false;
  }
  return getStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_STATE_KEY, normalizedUserId);
}

function setPremiumIncognitoEnabledForUser(userId, enabled = true) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return false;
  return setStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_STATE_KEY, normalizedUserId, !!enabled);
}

function hasSeenPremiumIncognitoHint(userId = getCurrentKnownTelegramUserId()) {
  return getStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_HINT_SEEN_KEY, userId);
}

function markPremiumIncognitoHintSeen(userId = getCurrentKnownTelegramUserId()) {
  return setStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_HINT_SEEN_KEY, userId, true);
}

function shouldSuppressTelegramReports(userId = getCurrentKnownTelegramUserId()) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return false;
  if (!isPremiumIncognitoAvailableForCurrentUser(normalizedUserId)) return false;
  return isPremiumIncognitoEnabledForUser(normalizedUserId);
}

function setCurrentPremiumUiStateFromSections(sections = [], options = {}) {
  const mergedSections = getMergedPremiumSections(sections);
  const normalizedUserId = normalizeTelegramUserId(options?.userId || currentPremiumUiState?.userId || getCurrentKnownTelegramUserId());
  const premiumFromFile = !!(options?.premiumFromFile || (normalizedUserId && getStoredUserBooleanFlag(PREMIUM_FILE_USER_CACHE_KEY, normalizedUserId)));
  const incognitoAvailable = !!(options?.incognitoAvailable || (normalizedUserId && getStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_USER_CACHE_KEY, normalizedUserId)));

  currentPremiumUiState = {
    isPremium: mergedSections.length > 0,
    sections: mergedSections,
    hasCurrentSectionPremium: mergedSections.includes(normalizeSectionKey(CURRENT_QUIZ_SECTION)),
    premiumFromFile,
    incognitoAvailable: premiumFromFile && incognitoAvailable,
    userId: normalizedUserId || ''
  };
  renderUserNameBadge();
  updateTestModePremiumLockState();
  syncPremiumIncognitoToggleVisibility();
  return currentPremiumUiState;
}

function setCurrentPremiumUiStateFromAccessStatus(accessStatus = {}) {
  const statusSections = Array.isArray(accessStatus?.availableSections) ? accessStatus.availableSections : [];
  const premiumSections = accessStatus?.premium ? statusSections : [];
  const normalizedUserId = normalizeTelegramUserId(accessStatus?.userId || getCurrentKnownTelegramUserId());
  if (normalizedUserId) {
    setStoredUserBooleanFlag(PREMIUM_FILE_USER_CACHE_KEY, normalizedUserId, !!accessStatus?.premiumFromFile);
    setStoredUserBooleanFlag(PREMIUM_FILE_INCOGNITO_USER_CACHE_KEY, normalizedUserId, !!accessStatus?.incognitoAvailable);
  }
  return setCurrentPremiumUiStateFromSections(premiumSections, {
    premiumFromFile: !!accessStatus?.premiumFromFile,
    incognitoAvailable: !!accessStatus?.incognitoAvailable,
    userId: normalizedUserId
  });
}

function setCurrentPremiumUiStateFromAccessRecord(record = null) {
  return setCurrentPremiumUiStateFromSections(getNormalizedSectionsFromRecord(record), {
    premiumFromFile: isCurrentUserPremiumFromFile(),
    incognitoAvailable: isCurrentUserIncognitoAllowedFromFile(),
    userId: getCurrentKnownTelegramUserId()
  });
}

function isCurrentUserPremium() {
  if (currentPremiumUiState?.isPremium) return true;
  return getCurrentUserStoredPremiumSections().length > 0;
}

function isPremiumModeAvailableForCurrentSection() {
  if (currentPremiumUiState?.hasCurrentSectionPremium) return true;
  return getCurrentUserStoredPremiumSections().includes(normalizeSectionKey(CURRENT_QUIZ_SECTION));
}

function getPremiumModeDeniedMessage() {
  return 'Режимы «На скорость» и «Без времени» доступны только премиум-пользователям этого раздела. Активируйте ключ или купите подписку.';
}

function syncTimerVisibility(mode, options = {}) {
  const t = document.getElementById('timer');
  if (!t) return;

  const shouldHideTimer = isUntimedTestMode(mode);
  t.classList.toggle('timer-hidden', shouldHideTimer);

  if (shouldHideTimer) {
    t.classList.remove('warning', 'speed-mode');
    t.textContent = '';
    t.innerHTML = '';
    return;
  }

  if (options.resetText) {
    t.classList.remove('warning', 'speed-mode');
    t.textContent = '';
  }
}

function normalizeThemePreference(value) {
  return String(value || '').trim().toLowerCase() === THEME_DARK ? THEME_DARK : THEME_LIGHT;
}

function getStoredThemePreference() {
  try {
    return normalizeThemePreference(localStorage.getItem(THEME_PREFERENCE_KEY));
  } catch (_) {
    return THEME_LIGHT;
  }
}

function isDarkThemeEnabled() {
  return document.body?.classList.contains('dark-theme');
}

function updateThemeToggleButtons() {
  const nextTheme = isDarkThemeEnabled() ? THEME_LIGHT : THEME_DARK;
  const nextLabel = nextTheme === THEME_DARK ? 'Включить тёмную тему' : 'Включить светлую тему';
  const nextIcon = nextTheme === THEME_DARK ? '🌙' : '☀️';
  document.querySelectorAll('.app-theme-toggle').forEach((button) => {
    button.innerHTML = `<span class="app-theme-toggle-icon" aria-hidden="true">${nextIcon}</span>`;
    button.setAttribute('aria-label', nextLabel);
    button.setAttribute('title', nextLabel);
    button.dataset.nextTheme = nextTheme;
  });
}

function applyThemePreference(theme, options = {}) {
  const normalizedTheme = normalizeThemePreference(theme);
  const shouldPersist = options.persist !== false;
  document.documentElement.setAttribute('data-app-theme', normalizedTheme);
  document.body?.classList.toggle('dark-theme', normalizedTheme === THEME_DARK);

  if (shouldPersist) {
    try {
      localStorage.setItem(THEME_PREFERENCE_KEY, normalizedTheme);
    } catch (_) {}
  }

  updateThemeToggleButtons();
  return normalizedTheme;
}

function initializeThemePreference() {
  applyThemePreference(getStoredThemePreference(), { persist: false });
}

function toggleThemePreference() {
  applyThemePreference(isDarkThemeEnabled() ? THEME_LIGHT : THEME_DARK);
}

function getStoredTestMode() {
  return normalizeTestMode(localStorage.getItem(TEST_MODE_KEY));
}

function getSelectedTestMode() {
  const activeButton = document.querySelector('#test-mode-switch .mode-switch-btn.active');
  const selectedMode = normalizeTestMode(activeButton?.dataset?.mode);
  if (isPremiumOnlyTestMode(selectedMode) && !isPremiumModeAvailableForCurrentSection()) {
    return TEST_MODE_REGULAR;
  }
  return selectedMode;
}

function applyTestModeMenuState(mode, options = {}) {
  const requestedMode = normalizeTestMode(mode);
  const premiumModeLocked = isPremiumOnlyTestMode(requestedMode) && !isPremiumModeAvailableForCurrentSection();
  const normalizedMode = premiumModeLocked ? TEST_MODE_REGULAR : requestedMode;

  if (premiumModeLocked && options?.notify !== false) {
    alert(getPremiumModeDeniedMessage());
  }

  const buttons = Array.from(document.querySelectorAll('#test-mode-switch .mode-switch-btn'));
  buttons.forEach((button) => {
    const buttonMode = normalizeTestMode(button.dataset.mode);
    button.classList.toggle('active', buttonMode === normalizedMode);
    button.setAttribute('aria-pressed', buttonMode === normalizedMode ? 'true' : 'false');
  });

  const timerBlock = document.getElementById('timer-settings-block');
  if (timerBlock) {
    timerBlock.classList.toggle('hidden', !isRegularTestMode(normalizedMode));
  }

  updateTestModePremiumLockState();
}

function updateTestModePremiumLockState() {
  const buttons = Array.from(document.querySelectorAll('#test-mode-switch .mode-switch-btn'));
  if (!buttons.length) return;

  const hasPremiumModeAccess = isPremiumModeAvailableForCurrentSection();
  buttons.forEach((button) => {
    const mode = normalizeTestMode(button.dataset.mode);
    const isPremiumOnly = isPremiumOnlyTestMode(mode);
    const locked = isPremiumOnly && !hasPremiumModeAccess;
    const lockEl = button.querySelector('[data-mode-lock]');

    button.classList.toggle('premium-mode', isPremiumOnly);
    button.classList.toggle('locked', locked);
    button.classList.toggle('unlocked', isPremiumOnly && hasPremiumModeAccess);
    button.setAttribute('aria-disabled', locked ? 'true' : 'false');
    button.title = locked ? getPremiumModeDeniedMessage() : '';

    if (lockEl) {
      lockEl.textContent = isPremiumOnly ? (hasPremiumModeAccess ? '🔓' : '🔒') : '';
      lockEl.setAttribute('aria-label', isPremiumOnly ? (hasPremiumModeAccess ? 'Открыто' : 'Закрыто') : '');
    }
  });

  const activeButton = buttons.find((button) => button.classList.contains('active'));
  if (activeButton && isPremiumOnlyTestMode(activeButton.dataset.mode) && !hasPremiumModeAccess) {
    applyTestModeMenuState(TEST_MODE_REGULAR, { notify: false });
  }
}

function initializeTestModeMenuControls() {
  const buttons = Array.from(document.querySelectorAll('#test-mode-switch .mode-switch-btn'));
  if (!buttons.length) return;

  try {
    localStorage.removeItem(TEST_MODE_KEY);
  } catch (_) {}

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyTestModeMenuState(button.dataset.mode));
  });

  applyTestModeMenuState(TEST_MODE_REGULAR, { notify: false });
  updateTestModePremiumLockState();
}

function getQuestionsCount() {
  const custom = parseInt(document.getElementById('custom-count')?.value, 10);
  const preset = parseInt(document.getElementById('preset-count')?.value, 10);
  return custom || preset || 15;
}

function getSelectedTheme() {
  return document.getElementById('theme-select')?.value || getDefaultQuizThemeFile();
}

function getMainQuestionBankFile() {
  return getDefaultQuizThemeFile();
}

function parseQuestionRangeValue(value) {
  const normalized = String(value ?? '').trim();
  if (!normalized) return null;
  const parsed = parseInt(normalized, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizeQuestionRange(rawStart, rawEnd) {
  const parsedStart = parseQuestionRangeValue(rawStart);
  const parsedEnd = parseQuestionRangeValue(rawEnd);
  const hasRange = parsedStart !== null || parsedEnd !== null;

  if (!hasRange) {
    return { hasRange: false, start: null, end: null, error: '' };
  }

  const normalizedStart = Math.max(1, parsedStart ?? 1);
  const normalizedEnd = Math.max(1, parsedEnd ?? Number.MAX_SAFE_INTEGER);

  if (normalizedStart > normalizedEnd) {
    return {
      hasRange: true,
      start: normalizedStart,
      end: normalizedEnd,
      error: 'Неверный диапазон вопросов. Начальное число не может быть больше конечного.'
    };
  }

  return {
    hasRange: true,
    start: normalizedStart,
    end: normalizedEnd,
    error: ''
  };
}

function getSelectedQuestionRange() {
  return normalizeQuestionRange(
    document.getElementById('question-range-start')?.value,
    document.getElementById('question-range-end')?.value
  );
}

function getStoredQuestionRange() {
  try {
    localStorage.removeItem(QUESTION_RANGE_START_KEY);
    localStorage.removeItem(QUESTION_RANGE_END_KEY);
  } catch (_) {}

  return normalizeQuestionRange(
    sessionStorage.getItem(QUESTION_RANGE_START_SESSION_KEY),
    sessionStorage.getItem(QUESTION_RANGE_END_SESSION_KEY)
  );
}

function persistQuestionRangeSelection(range) {
  try {
    localStorage.removeItem(QUESTION_RANGE_START_KEY);
    localStorage.removeItem(QUESTION_RANGE_END_KEY);
  } catch (_) {}

  if (!range?.hasRange) {
    sessionStorage.removeItem(QUESTION_RANGE_START_SESSION_KEY);
    sessionStorage.removeItem(QUESTION_RANGE_END_SESSION_KEY);
    return;
  }

  sessionStorage.setItem(QUESTION_RANGE_START_SESSION_KEY, String(range.start));
  sessionStorage.setItem(QUESTION_RANGE_END_SESSION_KEY, String(range.end));
}

function getQuestionRangeLabel(rangeStart, rangeEnd) {
  if (!Number.isInteger(rangeStart) || !Number.isInteger(rangeEnd)) return '';
  return `Диапазон вопросов ${rangeStart}-${rangeEnd}`;
}

function getThemeLabelWithRange(themeFile, rangeStart, rangeEnd) {
  const baseLabel = getThemeLabel(themeFile);
  if (themeFile === FAVORITES_THEME_FILE || themeFile === MISTAKES_THEME_FILE) return baseLabel;
  const rangeLabel = getQuestionRangeLabel(rangeStart, rangeEnd);
  return rangeLabel ? `${baseLabel} · ${rangeLabel}` : baseLabel;
}

function applyQuestionRange(sourceQuestions, range) {
  if (!Array.isArray(sourceQuestions)) return [];
  if (!range?.hasRange) return sourceQuestions;

  const maxQuestionNumber = sourceQuestions.length;
  const effectiveStart = Math.min(Math.max(1, range.start), maxQuestionNumber || 1);
  const effectiveEnd = Math.min(Math.max(effectiveStart, range.end), maxQuestionNumber || effectiveStart);

  return sourceQuestions.reduce((items, question, index) => {
    const questionNumber = index + 1;
    if (questionNumber >= effectiveStart && questionNumber <= effectiveEnd) {
      items.push({ ...question, __sourceIndex: index });
    }
    return items;
  }, []);
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatDateTimeToMinute(timestamp) {
  const d = new Date(timestamp);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDateTimeToSecond(timestamp) {
  const d = new Date(timestamp);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function getMinuteSeed(timestamp) {
  const d = new Date(timestamp);
  return Number(
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}`
  );
}

function formatDuration(totalSeconds) {
  const sec = Math.max(0, Number(totalSeconds) || 0);
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;
  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}



function formatStatsNumber(value) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  return safe.toLocaleString('ru-RU');
}

function formatStatsPercent(value) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  return `${safe.toFixed(1)}%`;
}

function formatStatsDurationVerbose(totalSeconds) {
  const sec = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec % 3600) / 60);
  const seconds = sec % 60;
  const parts = [];

  if (hours > 0) parts.push(`${hours} ч`);
  if (minutes > 0 || hours > 0) parts.push(`${minutes} мин`);
  parts.push(`${seconds} сек`);
  return parts.join(' ');
}

function clampStatsValue(value, min = 0, max = 100) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return min;
  return Math.min(max, Math.max(min, numeric));
}

function clamp(value, min = 0, max = 100) {
  return clampStatsValue(value, min, max);
}

function getDayKey(timestamp) {
  const d = new Date(Number(timestamp) || Date.now());
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function getStartOfTodayTimestamp() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.getTime();
}

function averageStats(values) {
  if (!Array.isArray(values) || !values.length) return 0;
  const safeValues = values.filter((value) => Number.isFinite(Number(value)));
  if (!safeValues.length) return 0;
  return safeValues.reduce((sum, value) => sum + Number(value), 0) / safeValues.length;
}

function buildStatsSummaryFromHistoryEntry(entry) {
  const normalized = normalizeHistoryEntryRecord(entry);
  if (!normalized?.id) return null;

  const answers = Array.isArray(normalized.answers) ? normalized.answers : [];
  const answeredQuestions = normalizeNonNegativeInteger(normalized.totalQuestions, answers.length);
  const plannedQuestions = Math.max(normalizeNonNegativeInteger(normalized.plannedQuestions, answeredQuestions), answeredQuestions);
  const score = normalizeNonNegativeInteger(normalized.score, 0);
  const timeoutCount = answers.filter((answer) => answer?.timeout).length;
  const incorrectCount = Math.max(0, answeredQuestions - score - timeoutCount);
  const skippedCount = Math.max(0, plannedQuestions - answeredQuestions);

  return normalizeStatsSummaryRecord({
    id: normalized.id,
    startedAt: normalized.startedAt,
    finishedAt: normalized.finishedAt,
    durationSeconds: normalized.durationSeconds,
    score,
    answeredQuestions,
    plannedQuestions,
    incorrectCount,
    skippedCount,
    timeoutCount,
    completionType: normalized.completionType || 'finished',
    stopReason: normalized.stopReason || null,
    stopLabel: normalized.stopLabel || null,
    themeFile: normalized.themeFile || null,
    themeLabel: normalized.themeLabel || getThemeLabel(normalized.themeFile),
    testMode: normalizeTestMode(normalized.testMode),
    modeLabel: normalized.modeLabel || getTestModeLabel(normalized.testMode),
    userName: normalizeUserDisplayName(normalized.userName || '—') || '—'
  });
}

function normalizeStatsSummaryRecord(record) {
  if (!record || typeof record !== 'object' || !record.id) return null;

  const startedAt = normalizePositiveTimestamp(record.startedAt);
  if (!startedAt) return null;

  const finishedAt = normalizePositiveTimestamp(record.finishedAt, startedAt);
  if (finishedAt < startedAt) return null;

  const answeredQuestions = normalizeNonNegativeInteger(record.answeredQuestions, 0);
  const plannedQuestions = Math.max(normalizeNonNegativeInteger(record.plannedQuestions, answeredQuestions), answeredQuestions);
  const score = normalizeNonNegativeInteger(record.score, 0);
  if (answeredQuestions <= 0 || plannedQuestions <= 0 || score > answeredQuestions) return null;

  const timeoutCount = normalizeNonNegativeInteger(record.timeoutCount, 0);
  if (timeoutCount > answeredQuestions) return null;

  const incorrectCount = normalizeNonNegativeInteger(record.incorrectCount, Math.max(0, answeredQuestions - score - timeoutCount));
  const skippedCount = normalizeNonNegativeInteger(record.skippedCount, Math.max(0, plannedQuestions - answeredQuestions));
  const durationSeconds = Math.max(1, normalizeNonNegativeInteger(record.durationSeconds, Math.round((finishedAt - startedAt) / 1000)));

  return {
    id: String(record.id),
    startedAt,
    finishedAt,
    durationSeconds,
    score,
    answeredQuestions,
    plannedQuestions,
    incorrectCount,
    skippedCount,
    timeoutCount,
    completionType: record.completionType || 'finished',
    stopReason: record.stopReason || null,
    stopLabel: record.stopLabel || null,
    themeFile: record.themeFile || null,
    themeLabel: record.themeLabel || getThemeLabel(record.themeFile),
    testMode: normalizeTestMode(record.testMode),
    modeLabel: record.modeLabel || getTestModeLabel(record.testMode),
    userName: normalizeUserDisplayName(record.userName || '—') || '—'
  };
}

function normalizeStatsEntries(entries) {
  if (!Array.isArray(entries)) return [];

  const byId = new Map();
  entries.forEach((entry) => {
    const normalized = normalizeStatsSummaryRecord(entry);
    if (!normalized?.id) return;
    const existing = byId.get(normalized.id);
    if (!existing || existing.finishedAt <= normalized.finishedAt) {
      byId.set(normalized.id, normalized);
    }
  });

  const normalized = Array.from(byId.values()).sort((a, b) => a.finishedAt - b.finishedAt);
  return normalized.length > MAX_STATS_ENTRIES ? normalized.slice(-MAX_STATS_ENTRIES) : normalized;
}

function getStatsEntries() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const normalized = normalizeStatsEntries(parsed);
    const historySeed = getHistory()
      .map(buildStatsSummaryFromHistoryEntry)
      .filter(Boolean);
    const combined = normalizeStatsEntries([...normalized, ...historySeed]);

    if (JSON.stringify(parsed) !== JSON.stringify(combined)) {
      localStorage.setItem(STATS_KEY, JSON.stringify(combined));
    }

    return combined;
  } catch {
    return [];
  }
}

function saveStatsEntries(entries) {
  localStorage.setItem(STATS_KEY, JSON.stringify(normalizeStatsEntries(entries)));
}

function upsertStatsSummaryEntry(entry) {
  const summary = buildStatsSummaryFromHistoryEntry(entry);
  if (!summary) return;

  const current = getStatsEntries();
  current.push(summary);
  saveStatsEntries(current);
}

function isInterruptedStatsEntry(entry) {
  return entry?.completionType === 'tab_closed' || entry?.stopReason === 'tab_closed';
}

function isCompletedStatsEntry(entry) {
  return !isInterruptedStatsEntry(entry) && entry?.answeredQuestions >= entry?.plannedQuestions;
}

function isEarlyFinishedStatsEntry(entry) {
  return !isInterruptedStatsEntry(entry) && entry?.answeredQuestions < entry?.plannedQuestions;
}


function compareStatsPerformance(a, b) {
  const scoreDiff = (b?.score || 0) - (a?.score || 0);
  if (scoreDiff !== 0) return scoreDiff;

  const accuracyA = a?.answeredQuestions ? a.score / a.answeredQuestions : 0;
  const accuracyB = b?.answeredQuestions ? b.score / b.answeredQuestions : 0;
  const accuracyDiff = accuracyB - accuracyA;
  if (accuracyDiff !== 0) return accuracyDiff;

  const answeredDiff = (b?.answeredQuestions || 0) - (a?.answeredQuestions || 0);
  if (answeredDiff !== 0) return answeredDiff;

  const plannedDiff = (b?.plannedQuestions || 0) - (a?.plannedQuestions || 0);
  if (plannedDiff !== 0) return plannedDiff;

  const durationDiff = (a?.durationSeconds || 0) - (b?.durationSeconds || 0);
  if (durationDiff !== 0) return durationDiff;

  return (a?.finishedAt || 0) - (b?.finishedAt || 0);
}


function computeStatsSnapshotForSection(sectionKey = CURRENT_QUIZ_SECTION) {
  const entries = getStatsEntriesForSection(sectionKey).sort((a, b) => a.finishedAt - b.finishedAt);
  if (!entries.length) return null;

  const now = Date.now();
  const startOfToday = getStartOfTodayTimestamp();
  const startOf7Days = now - 7 * 24 * 60 * 60 * 1000;
  const startOf30Days = now - 30 * 24 * 60 * 60 * 1000;

  const totalAttempts = entries.length;
  const completedTests = entries.filter(isCompletedStatsEntry).length;
  const earlyFinishedTests = entries.filter(isEarlyFinishedStatsEntry).length;
  const interruptedTests = entries.filter(isInterruptedStatsEntry).length;
  const totalAnsweredQuestions = entries.reduce((sum, entry) => sum + entry.answeredQuestions, 0);
  const totalCorrectAnswers = entries.reduce((sum, entry) => sum + entry.score, 0);
  const totalTimeoutQuestions = entries.reduce((sum, entry) => sum + entry.timeoutCount, 0);
  const totalIncorrectAnswers = entries.reduce((sum, entry) => sum + entry.incorrectCount, 0);
  const totalSkippedQuestions = entries.reduce((sum, entry) => sum + entry.skippedCount, 0);
  const totalPlannedQuestions = entries.reduce((sum, entry) => sum + entry.plannedQuestions, 0);
  const totalDurationSeconds = entries.reduce((sum, entry) => sum + entry.durationSeconds, 0);

  const percentByTest = entries.map((entry) => entry.answeredQuestions > 0 ? (entry.score / entry.answeredQuestions) * 100 : 0);
  const averagePercentPerTest = averageStats(percentByTest);
  const bestEntry = getBestStatsEntry(entries);
  const firstStartedAt = entries[0]?.startedAt || now;
  const daysUsing = Math.max(1, Math.floor((getStartOfTodayTimestamp() - new Date(firstStartedAt).setHours(0, 0, 0, 0)) / 86400000) + 1);

  const speedEntries = entries.filter((entry) => isSpeedTestMode(entry.testMode));
  const speedCompletedEntries = speedEntries.filter(isCompletedStatsEntry);
  const speedTotalDurationSeconds = speedEntries.reduce((sum, entry) => sum + entry.durationSeconds, 0);
  const speedAveragePercentPerTest = averageStats(speedEntries.map((entry) => entry.answeredQuestions > 0 ? (entry.score / entry.answeredQuestions) * 100 : 0));
  const speedCompletedRate = speedEntries.length ? (speedCompletedEntries.length / speedEntries.length) * 100 : 0;
  const speedBestEntry = getBestStatsEntry(speedEntries);
  const speedFastestCompletedEntry = speedCompletedEntries.length
    ? [...speedCompletedEntries].sort((a, b) => ((a?.durationSeconds || 0) - (b?.durationSeconds || 0)) || compareStatsPerformance(a, b))[0]
    : null;

  const averageSquaredDeviation = percentByTest.length ? averageStats(percentByTest.map((value) => (value - averagePercentPerTest) ** 2)) : 0;
  const stdDeviation = Math.sqrt(averageSquaredDeviation);
  const stabilityScore = clampStatsValue(100 - stdDeviation * 2);
  const completedRate = totalAttempts ? (completedTests / totalAttempts) * 100 : 0;
  const earlyFinishedRate = totalAttempts ? (earlyFinishedTests / totalAttempts) * 100 : 0;
  const interruptedRate = totalAttempts ? (interruptedTests / totalAttempts) * 100 : 0;

  return {
    totalAttempts,
    completedTests,
    earlyFinishedTests,
    interruptedTests,
    totalAnsweredQuestions,
    totalCorrectAnswers,
    totalIncorrectAnswers,
    totalTimeoutQuestions,
    totalSkippedQuestions,
    totalPlannedQuestions,
    totalDurationSeconds,
    averagePercentPerTest,
    averageCorrectPerTest: totalAttempts ? totalCorrectAnswers / totalAttempts : 0,
    averageErrorsPerTest: totalAttempts ? totalIncorrectAnswers / totalAttempts : 0,
    averagePlannedQuestionsPerTest: totalAttempts ? totalPlannedQuestions / totalAttempts : 0,
    averageAnsweredQuestionsPerTest: totalAttempts ? totalAnsweredQuestions / totalAttempts : 0,
    averageDurationPerTest: totalAttempts ? totalDurationSeconds / totalAttempts : 0,
    averageTimePerQuestion: totalAnsweredQuestions ? totalDurationSeconds / totalAnsweredQuestions : 0,
    averageTimePerCorrect: totalCorrectAnswers ? totalDurationSeconds / totalCorrectAnswers : 0,
    averageTimePerIncorrect: totalIncorrectAnswers ? totalDurationSeconds / totalIncorrectAnswers : 0,
    overallCorrectPercent: totalAnsweredQuestions ? (totalCorrectAnswers / totalAnsweredQuestions) * 100 : 0,
    bestEntry,
    firstStartedAt,
    daysUsing,
    speedEntriesCount: speedEntries.length,
    speedCompletedEntriesCount: speedCompletedEntries.length,
    speedAveragePercentPerTest,
    speedAverageDurationPerTest: speedEntries.length ? speedTotalDurationSeconds / speedEntries.length : 0,
    speedCompletedRate,
    speedBestEntry,
    speedFastestCompletedEntry,
    stabilityScore,
    completedRate,
    earlyFinishedRate,
    interruptedRate,
    testsToday: entries.filter((entry) => entry.finishedAt >= startOfToday).length,
    testsLast7Days: entries.filter((entry) => entry.finishedAt >= startOf7Days).length,
    testsLast30Days: entries.filter((entry) => entry.finishedAt >= startOf30Days).length
  };
}

function getBestStatsEntry(entries) {
  if (!Array.isArray(entries) || !entries.length) return null;
  return [...entries].sort(compareStatsPerformance)[0] || null;
}

function computeOverallUserIndex(stats) {
  if (!stats) return 0;

  const consistency = clampStatsValue(stats.stabilityScore);
  const activity = clampStatsValue(Math.min(100, stats.activeDays * 4 + stats.totalAttempts * 2));
  const score = (
    stats.overallCorrectPercent * 0.35 +
    stats.completedRate * 0.2 +
    stats.averagePercentPerTest * 0.2 +
    consistency * 0.15 +
    activity * 0.1
  );

  return Math.round(clampStatsValue(score));
}

function getUserLevelByIndex(index) {
  if (index >= 90) return 'Эксперт';
  if (index >= 75) return 'Продвинутый';
  if (index >= 60) return 'Уверенный';
  if (index >= 40) return 'Средний';
  return 'Начальный';
}

function computeStatsSnapshot() {
  const entries = getStatsEntries().sort((a, b) => a.finishedAt - b.finishedAt);
  if (!entries.length) return null;

  const now = Date.now();
  const startOfToday = getStartOfTodayTimestamp();
  const startOf7Days = now - 7 * 24 * 60 * 60 * 1000;
  const startOf30Days = now - 30 * 24 * 60 * 60 * 1000;

  const totalAttempts = entries.length;
  const completedTests = entries.filter(isCompletedStatsEntry).length;
  const earlyFinishedTests = entries.filter(isEarlyFinishedStatsEntry).length;
  const interruptedTests = entries.filter(isInterruptedStatsEntry).length;
  const totalAnsweredQuestions = entries.reduce((sum, entry) => sum + entry.answeredQuestions, 0);
  const totalCorrectAnswers = entries.reduce((sum, entry) => sum + entry.score, 0);
  const totalTimeoutQuestions = entries.reduce((sum, entry) => sum + entry.timeoutCount, 0);
  const totalIncorrectAnswers = entries.reduce((sum, entry) => sum + entry.incorrectCount, 0);
  const totalSkippedQuestions = entries.reduce((sum, entry) => sum + entry.skippedCount, 0);
  const totalPlannedQuestions = entries.reduce((sum, entry) => sum + entry.plannedQuestions, 0);
  const totalDurationSeconds = entries.reduce((sum, entry) => sum + entry.durationSeconds, 0);

  const percentByTest = entries.map((entry) => entry.answeredQuestions > 0 ? (entry.score / entry.answeredQuestions) * 100 : 0);
  const averagePercentPerTest = averageStats(percentByTest);
  const averageCorrectPerTest = totalAttempts ? totalCorrectAnswers / totalAttempts : 0;
  const averageErrorsPerTest = totalAttempts ? totalIncorrectAnswers / totalAttempts : 0;
  const averagePlannedQuestionsPerTest = totalAttempts ? totalPlannedQuestions / totalAttempts : 0;
  const averageAnsweredQuestionsPerTest = totalAttempts ? totalAnsweredQuestions / totalAttempts : 0;
  const averageDurationPerTest = totalAttempts ? totalDurationSeconds / totalAttempts : 0;
  const averageTimePerQuestion = totalAnsweredQuestions ? totalDurationSeconds / totalAnsweredQuestions : 0;
  const averageTimePerCorrect = totalCorrectAnswers ? totalDurationSeconds / totalCorrectAnswers : 0;
  const averageTimePerIncorrect = totalIncorrectAnswers ? totalDurationSeconds / totalIncorrectAnswers : 0;
  const overallCorrectPercent = totalAnsweredQuestions ? (totalCorrectAnswers / totalAnsweredQuestions) * 100 : 0;

  const bestEntry = getBestStatsEntry(entries);

  const lastEntry = entries[entries.length - 1] || null;
  const dayKeys = new Set(entries.map((entry) => getDayKey(entry.finishedAt)));
  const firstStartedAt = entries[0]?.startedAt || now;
  const daysUsing = Math.max(1, Math.floor((getStartOfTodayTimestamp() - new Date(firstStartedAt).setHours(0, 0, 0, 0)) / 86400000) + 1);

  const recentToday = entries.filter((entry) => entry.finishedAt >= startOfToday);
  const recent7 = entries.filter((entry) => entry.finishedAt >= startOf7Days);
  const recent30 = entries.filter((entry) => entry.finishedAt >= startOf30Days);

  const speedEntries = entries.filter((entry) => isSpeedTestMode(entry.testMode));
  const speedCompletedEntries = speedEntries.filter(isCompletedStatsEntry);
  const speedEarlyFinishedEntries = speedEntries.filter(isEarlyFinishedStatsEntry);
  const speedInterruptedEntries = speedEntries.filter(isInterruptedStatsEntry);
  const speedTotalAnsweredQuestions = speedEntries.reduce((sum, entry) => sum + entry.answeredQuestions, 0);
  const speedTotalCorrectAnswers = speedEntries.reduce((sum, entry) => sum + entry.score, 0);
  const speedTotalDurationSeconds = speedEntries.reduce((sum, entry) => sum + entry.durationSeconds, 0);
  const speedAveragePercentPerTest = averageStats(speedEntries.map((entry) => entry.answeredQuestions > 0 ? (entry.score / entry.answeredQuestions) * 100 : 0));
  const speedAverageDurationPerTest = speedEntries.length ? speedTotalDurationSeconds / speedEntries.length : 0;
  const speedCompletedRate = speedEntries.length ? (speedCompletedEntries.length / speedEntries.length) * 100 : 0;
  const speedBestEntry = getBestStatsEntry(speedEntries);
  const speedFastestCompletedEntry = speedCompletedEntries.length
    ? [...speedCompletedEntries].sort((a, b) => ((a?.durationSeconds || 0) - (b?.durationSeconds || 0)) || compareStatsPerformance(a, b))[0]
    : null;

  const averageSquaredDeviation = percentByTest.length
    ? averageStats(percentByTest.map((value) => (value - averagePercentPerTest) ** 2))
    : 0;
  const stdDeviation = Math.sqrt(averageSquaredDeviation);
  const stabilityScore = clampStatsValue(100 - stdDeviation * 2);
  const completedRate = totalAttempts ? (completedTests / totalAttempts) * 100 : 0;
  const earlyFinishedRate = totalAttempts ? (earlyFinishedTests / totalAttempts) * 100 : 0;
  const interruptedRate = totalAttempts ? (interruptedTests / totalAttempts) * 100 : 0;
  const aboveAverageTests = percentByTest.filter((value) => value > averagePercentPerTest).length;
  const belowAverageTests = percentByTest.filter((value) => value < averagePercentPerTest).length;

  const stats = {
    totalAttempts,
    completedTests,
    earlyFinishedTests,
    interruptedTests,
    totalAnsweredQuestions,
    totalCorrectAnswers,
    totalIncorrectAnswers,
    totalSkippedQuestions,
    totalTimeoutQuestions,
    totalPlannedQuestions,
    overallCorrectPercent,
    averagePercentPerTest,
    averageCorrectPerTest,
    averageErrorsPerTest,
    averagePlannedQuestionsPerTest,
    averageAnsweredQuestionsPerTest,
    averageDurationPerTest,
    averageTimePerQuestion,
    averageTimePerCorrect,
    averageTimePerIncorrect,
    bestEntry,
    totalDurationSeconds,
    daysUsing,
    activeDays: dayKeys.size,
    testsToday: recentToday.length,
    tests7Days: recent7.length,
    tests30Days: recent30.length,
    questionsToday: recentToday.reduce((sum, entry) => sum + entry.answeredQuestions, 0),
    questions7Days: recent7.reduce((sum, entry) => sum + entry.answeredQuestions, 0),
    questions30Days: recent30.reduce((sum, entry) => sum + entry.answeredQuestions, 0),
    lastEntry,
    completedRate,
    earlyFinishedRate,
    interruptedRate,
    aboveAverageTests,
    belowAverageTests,
    stabilityScore,
    speedEntriesCount: speedEntries.length,
    speedCompletedTests: speedCompletedEntries.length,
    speedEarlyFinishedTests: speedEarlyFinishedEntries.length,
    speedInterruptedTests: speedInterruptedEntries.length,
    speedTotalAnsweredQuestions,
    speedTotalCorrectAnswers,
    speedTotalDurationSeconds,
    speedAveragePercentPerTest,
    speedAverageDurationPerTest,
    speedCompletedRate,
    speedBestEntry,
    speedFastestCompletedEntry
  };

  stats.userIndex = computeOverallUserIndex(stats);
  stats.userLevel = getUserLevelByIndex(stats.userIndex);
  return stats;
}


function buildStatsMetricItem(label, value, note = '') {
  return `
    <div class="stats-metric-item">
      <div class="stats-metric-label">${escapeHtml(label)}</div>
      <div class="stats-metric-value">${escapeHtml(value)}</div>
      ${note ? `<div class="stats-metric-note">${escapeHtml(note)}</div>` : ''}
    </div>
  `;
}

function getStatsPercentMood(percent) {
  const numeric = Number(percent) || 0;
  if (numeric >= 95) return 'Почти идеально';
  if (numeric >= 85) return 'Очень сильный результат';
  if (numeric >= 70) return 'Хороший темп';
  if (numeric >= 50) return 'Есть база';
  return 'Нужно подтянуть';
}

function formatStatsScoreLine(entry) {
  if (!entry) return '—';
  return `${formatStatsNumber(entry.score)} из ${formatStatsNumber(entry.answeredQuestions)}`;
}

function buildStatsHeroCard(stats, bestPercent) {
  if (!stats.bestEntry) {
    return `
      <div class="stats-hero-card">
        <div class="stats-hero-title">Лучший результат</div>
        <div class="stats-hero-score">—</div>
        <div class="stats-hero-subtitle">Результаты появятся после завершения тестов</div>
      </div>
    `;
  }

  const bestDuration = formatStatsDurationVerbose(stats.bestEntry.durationSeconds || 0);
  const bestTheme = stats.bestEntry.themeLabel || 'Без темы';
  const totalQuestions = stats.bestEntry.totalQuestions || stats.bestEntry.answeredQuestions || 0;

  return `
    <div class="stats-hero-card">
      <div class="stats-hero-title">Лучший результат</div>
      <div class="stats-hero-score">${escapeHtml(formatStatsScoreLine(stats.bestEntry))}</div>
      <div class="stats-hero-subtitle">${escapeHtml(formatStatsPercent(bestPercent))} • ${escapeHtml(getStatsPercentMood(bestPercent))}</div>
      <div class="stats-pill-row">
        <div class="stats-pill">Тема: ${escapeHtml(bestTheme)}</div>
        <div class="stats-pill">Всего в тесте: ${escapeHtml(formatStatsNumber(totalQuestions))}</div>
        <div class="stats-pill">Время: ${escapeHtml(bestDuration)}</div>
      </div>
    </div>
  `;
}

function buildStatsSummaryCard(label, value, note = '', accent = '') {
  const accentClass = accent ? ` stats-highlight-card--${accent}` : '';
  return `
    <div class="stats-highlight-card${accentClass}">
      <div class="stats-highlight-label">${escapeHtml(label)}</div>
      <div class="stats-highlight-value">${escapeHtml(value)}</div>
      ${note ? `<div class="stats-highlight-note">${escapeHtml(note)}</div>` : ''}
    </div>
  `;
}

function renderStatsContent() {
  const container = document.getElementById('stats-content');
  if (!container) return;

  const stats = computeStatsSnapshotForSection(sectionKey);
  if (!stats) {
    container.innerHTML = `
      <div class="history-empty">
        Статистика пока пустая. Сначала завершите хотя бы один тест.
      </div>
    `;
    return;
  }

  const bestPercent = stats.bestEntry?.answeredQuestions
    ? (stats.bestEntry.score / stats.bestEntry.answeredQuestions) * 100
    : 0;
  const lastPercent = stats.lastEntry?.answeredQuestions
    ? (stats.lastEntry.score / stats.lastEntry.answeredQuestions) * 100
    : 0;
  const averagePercentMood = getStatsPercentMood(stats.averagePercentPerTest);
  const levelNote = `${stats.userLevel} • индекс ${formatStatsNumber(stats.userIndex)}`;
  const speedBestPercent = stats.speedBestEntry?.answeredQuestions
    ? (stats.speedBestEntry.score / stats.speedBestEntry.answeredQuestions) * 100
    : 0;
  const speedFastestPercent = stats.speedFastestCompletedEntry?.answeredQuestions
    ? (stats.speedFastestCompletedEntry.score / stats.speedFastestCompletedEntry.answeredQuestions) * 100
    : 0;
  const speedAverageMood = getStatsPercentMood(stats.speedAveragePercentPerTest);

  container.innerHTML = `
    <div class="stats-highlight-grid">
      ${buildStatsHeroCard(stats, bestPercent)}
      ${buildStatsSummaryCard('Всего попыток', formatStatsNumber(stats.totalAttempts), `${formatStatsNumber(stats.completedTests)} завершено • ${formatStatsNumber(stats.interruptedTests)} прервано`, 'calm')}
      ${buildStatsSummaryCard('Средний результат', formatStatsPercent(stats.averagePercentPerTest), averagePercentMood, 'success')}
      ${buildStatsSummaryCard('⚡ Режим скорости', formatStatsNumber(stats.speedEntriesCount), `${formatStatsNumber(stats.speedCompletedTests)} завершено • ${formatStatsDurationVerbose(stats.speedAverageDurationPerTest)}`, 'speed')}
      ${buildStatsSummaryCard('Последний результат', stats.lastEntry ? formatStatsScoreLine(stats.lastEntry) : '—', stats.lastEntry ? `${formatStatsPercent(lastPercent)} • ${formatDateTimeToSecond(stats.lastEntry.finishedAt)}` : 'Нет завершённых тестов', 'warm')}
      ${buildStatsSummaryCard('Время в тестах', formatStatsDurationVerbose(stats.totalDurationSeconds), `${formatStatsNumber(stats.activeDays)} активных дней`, 'violet')}
      ${buildStatsSummaryCard('Уровень пользователя', stats.userLevel, levelNote, 'dark')}
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Основные показатели</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Общее количество пройденных тестов', formatStatsNumber(stats.totalAttempts))}
        ${buildStatsMetricItem('Общее количество завершённых тестов', formatStatsNumber(stats.completedTests))}
        ${buildStatsMetricItem('Общее количество досрочно завершённых тестов', formatStatsNumber(stats.earlyFinishedTests))}
        ${buildStatsMetricItem('Общее количество незавершённых, прерванных тестов', formatStatsNumber(stats.interruptedTests))}
        ${buildStatsMetricItem('Общее количество всех попыток', formatStatsNumber(stats.totalAttempts))}
        ${buildStatsMetricItem('Общее количество отвеченных вопросов', formatStatsNumber(stats.totalAnsweredQuestions))}
        ${buildStatsMetricItem('Общее количество правильных ответов', formatStatsNumber(stats.totalCorrectAnswers))}
        ${buildStatsMetricItem('Общее количество неправильных ответов', formatStatsNumber(stats.totalIncorrectAnswers))}
        ${buildStatsMetricItem('Общее количество пропущенных вопросов', formatStatsNumber(stats.totalSkippedQuestions))}
        ${buildStatsMetricItem('Общее количество вопросов, у которых время закончилось', formatStatsNumber(stats.totalTimeoutQuestions))}
        ${buildStatsMetricItem('Общий процент правильных ответов', formatStatsPercent(stats.overallCorrectPercent), getStatsPercentMood(stats.overallCorrectPercent))}
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Средние значения</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Средний процент за тест', formatStatsPercent(stats.averagePercentPerTest), averagePercentMood)}
        ${buildStatsMetricItem('Среднее количество правильных ответов за тест', formatStatsNumber(stats.averageCorrectPerTest.toFixed(1)))}
        ${buildStatsMetricItem('Среднее количество ошибок за тест', formatStatsNumber(stats.averageErrorsPerTest.toFixed(1)))}
        ${buildStatsMetricItem('Среднее количество вопросов в одном тесте', formatStatsNumber(stats.averagePlannedQuestionsPerTest.toFixed(1)))}
        ${buildStatsMetricItem('Среднее количество реально отвеченных вопросов за тест', formatStatsNumber(stats.averageAnsweredQuestionsPerTest.toFixed(1)))}
        ${buildStatsMetricItem('Среднее время одного теста', formatStatsDurationVerbose(stats.averageDurationPerTest))}
        ${buildStatsMetricItem('Среднее время на один вопрос', formatStatsDurationVerbose(stats.averageTimePerQuestion))}
        ${buildStatsMetricItem('Среднее время на один правильный ответ', formatStatsDurationVerbose(stats.averageTimePerCorrect))}
        ${buildStatsMetricItem('Среднее время на один неправильный ответ', formatStatsDurationVerbose(stats.averageTimePerIncorrect))}
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Лучший результат и время</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Лучший результат за всё время', stats.bestEntry ? formatStatsScoreLine(stats.bestEntry) : '—', stats.bestEntry ? `${formatStatsPercent(bestPercent)} • ${stats.bestEntry.themeLabel || '—'} • ${formatStatsDurationVerbose(stats.bestEntry.durationSeconds || 0)}` : '')}
        ${buildStatsMetricItem('Общее время в тестах', formatStatsDurationVerbose(stats.totalDurationSeconds))}
        ${buildStatsMetricItem('Последний результат', stats.lastEntry ? formatStatsScoreLine(stats.lastEntry) : '—', stats.lastEntry ? `${formatStatsPercent(lastPercent)} • ${formatDateTimeToSecond(stats.lastEntry.finishedAt)}` : '')}
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Итоги активности</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Сколько дней пользователь уже пользуется ботом', formatStatsNumber(stats.daysUsing))}
        ${buildStatsMetricItem('Сколько дней был активен', formatStatsNumber(stats.activeDays))}
        ${buildStatsMetricItem('Сколько тестов решил сегодня', formatStatsNumber(stats.testsToday))}
        ${buildStatsMetricItem('Сколько тестов решил за 7 дней', formatStatsNumber(stats.tests7Days))}
        ${buildStatsMetricItem('Сколько тестов решил за 30 дней', formatStatsNumber(stats.tests30Days))}
        ${buildStatsMetricItem('Сколько вопросов решил сегодня', formatStatsNumber(stats.questionsToday))}
        ${buildStatsMetricItem('Сколько вопросов решил за неделю', formatStatsNumber(stats.questions7Days))}
        ${buildStatsMetricItem('Сколько вопросов решил за месяц', formatStatsNumber(stats.questions30Days))}
        ${buildStatsMetricItem('Последняя дата прохождения теста', stats.lastEntry ? formatDateTimeToSecond(stats.lastEntry.finishedAt) : '—')}
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Стабильность и завершение</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Процент завершённых тестов от всех начатых', formatStatsPercent(stats.completedRate))}
        ${buildStatsMetricItem('Процент досрочно завершённых тестов', formatStatsPercent(stats.earlyFinishedRate))}
        ${buildStatsMetricItem('Процент незавершённых, прерванных тестов', formatStatsPercent(stats.interruptedRate))}
        ${buildStatsMetricItem('Количество тестов выше среднего результата', formatStatsNumber(stats.aboveAverageTests))}
        ${buildStatsMetricItem('Количество тестов ниже среднего результата', formatStatsNumber(stats.belowAverageTests))}
        ${buildStatsMetricItem('Стабильность результатов', formatStatsPercent(stats.stabilityScore))}
        ${buildStatsMetricItem('Общий индекс пользователя', formatStatsNumber(stats.userIndex), stats.userLevel)}
      </div>
    </div>


    <div class="stats-section stats-section-speed">
      <div class="stats-section-title">⚡ Режим на скорость</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Тестов в режиме скорости', formatStatsNumber(stats.speedEntriesCount))}
        ${buildStatsMetricItem('Завершено в режиме скорости', formatStatsNumber(stats.speedCompletedTests), `Процент завершения: ${formatStatsPercent(stats.speedCompletedRate)}`)}
        ${buildStatsMetricItem('Досрочно завершено в режиме скорости', formatStatsNumber(stats.speedEarlyFinishedTests))}
        ${buildStatsMetricItem('Прервано в режиме скорости', formatStatsNumber(stats.speedInterruptedTests))}
        ${buildStatsMetricItem('Решено вопросов в режиме скорости', formatStatsNumber(stats.speedTotalAnsweredQuestions))}
        ${buildStatsMetricItem('Верных ответов в режиме скорости', formatStatsNumber(stats.speedTotalCorrectAnswers))}
        ${buildStatsMetricItem('Средний результат в режиме скорости', formatStatsPercent(stats.speedAveragePercentPerTest), speedAverageMood)}
        ${buildStatsMetricItem('Среднее время теста в режиме скорости', formatStatsDurationVerbose(stats.speedAverageDurationPerTest))}
        ${buildStatsMetricItem('Лучший результат в режиме скорости', stats.speedBestEntry ? formatStatsScoreLine(stats.speedBestEntry) : '—', stats.speedBestEntry ? `${formatStatsPercent(speedBestPercent)} • ${stats.speedBestEntry.themeLabel || '—'} • ${formatStatsDurationVerbose(stats.speedBestEntry.durationSeconds || 0)}` : 'Пока нет завершённых тестов на скорость')}
        ${buildStatsMetricItem('Рекорд скорости', stats.speedFastestCompletedEntry ? formatStatsDurationVerbose(stats.speedFastestCompletedEntry.durationSeconds || 0) : '—', stats.speedFastestCompletedEntry ? `${formatStatsScoreLine(stats.speedFastestCompletedEntry)} • ${formatStatsPercent(speedFastestPercent)}` : 'Пока нет полностью завершённых тестов на скорость')}
      </div>
    </div>

    <div class="stats-section">
      <div class="stats-section-title">Полезные сводки</div>
      <div class="stats-metric-grid">
        ${buildStatsMetricItem('Тестов пройдено', formatStatsNumber(stats.totalAttempts))}
        ${buildStatsMetricItem('Вопросов решено', formatStatsNumber(stats.totalAnsweredQuestions))}
        ${buildStatsMetricItem('Верных ответов', formatStatsNumber(stats.totalCorrectAnswers))}
        ${buildStatsMetricItem('Ошибок', formatStatsNumber(stats.totalIncorrectAnswers))}
        ${buildStatsMetricItem('Пропущено', formatStatsNumber(stats.totalSkippedQuestions))}
        ${buildStatsMetricItem('Время вышло', formatStatsNumber(stats.totalTimeoutQuestions))}
        ${buildStatsMetricItem('Средний результат', formatStatsPercent(stats.averagePercentPerTest), averagePercentMood)}
        ${buildStatsMetricItem('Общий уровень', stats.userLevel, `Индекс: ${formatStatsNumber(stats.userIndex)}`)}
      </div>
    </div>
  `;
}

function initStatsUi(options = {}) {
  if (statsUiReady) return;
  statsUiReady = true;

  const withButton = options.withButton === true;
  let button = null;

  if (withButton) {
    button = document.createElement('button');
    button.id = 'stats-toggle';
    button.className = 'history-toggle';
    button.textContent = 'Статистика';
  }

  const modal = document.createElement('div');
  modal.id = 'stats-modal';
  modal.className = 'history-modal hidden';
  modal.innerHTML = `
    <div class="history-panel stats-panel">
      <div class="history-panel-header">
        <div>
          <div class="history-title">Статистика</div>
          <div class="history-subtitle">Общие показатели, средние значения, активность и индекс пользователя</div>
        </div>
        <button id="stats-close" class="history-close" aria-label="Закрыть">×</button>
      </div>
      <div id="stats-content" class="stats-content"></div>
    </div>
  `;

  if (button) document.body.appendChild(button);
  document.body.appendChild(modal);

  button?.addEventListener('click', openStatsModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeStatsModal();
  });
  modal.querySelector('#stats-close')?.addEventListener('click', closeStatsModal);
}

function openStatsModal() {
  renderStatsContent();
  document.body.classList.add('stats-modal-open');
  document.body.classList.add('app-surface-open');
  document.getElementById('stats-modal')?.classList.remove('hidden');
}

function closeStatsModal() {
  document.body.classList.remove('stats-modal-open');
  document.body.classList.remove('app-surface-open');
  document.getElementById('stats-modal')?.classList.add('hidden');
}


function initAchievementsUi(options = {}) {
  if (document.getElementById('achievements-modal')) return;

  const withButton = options.withButton === true;
  let button = null;

  if (withButton) {
    button = document.createElement('button');
    button.id = 'achievements-toggle';
    button.className = 'history-toggle';
    button.textContent = 'Достижения';
    button.type = 'button';
  }

  const modal = document.createElement('div');
  modal.id = 'achievements-modal';
  modal.className = 'history-modal hidden';
  modal.innerHTML = `
    <div class="history-panel achievements-panel">
      <div class="history-panel-header">
        <div>
          <div class="history-title">30 достижений</div>
          <div class="history-subtitle">Сложные цели с живым прогрессом по текущему разделу</div>
        </div>
        <button id="achievements-close" class="history-close" type="button" aria-label="Закрыть">×</button>
      </div>
      <div id="achievements-content" class="achievements-content"></div>
    </div>
  `;

  if (button) document.body.appendChild(button);
  document.body.appendChild(modal);

  button?.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeAchievementsModal();
  });
  modal.querySelector('#achievements-close')?.addEventListener('click', closeAchievementsModal);
}

function buildAchievementProgressInfo(item, context = {}) {
  let info = null;
  try {
    info = typeof item?.progress === 'function' ? item.progress(context) : null;
  } catch (_) {
    info = null;
  }

  const normalized = {
    current: Number(info?.current) || 0,
    target: Math.max(1, Number(info?.target) || 1),
    label: String(info?.label || ''),
    percent: Number(info?.percent),
    unlocked: info?.unlocked === true
  };

  if (!Number.isFinite(normalized.percent)) {
    normalized.percent = Math.round(Math.min(100, Math.max(0, (normalized.current / normalized.target) * 100)));
  } else {
    normalized.percent = Math.round(Math.min(100, Math.max(0, normalized.percent)));
  }

  if (!normalized.label) {
    normalized.label = `${normalized.current} / ${normalized.target}`;
  }

  if (!normalized.unlocked) {
    normalized.unlocked = normalized.current >= normalized.target || normalized.percent >= 100;
  }

  return normalized;
}


function getVisibleRetentionSnapshot() {
  try {
    const streakValue = Number((document.querySelector('.retention-pill-streak b')?.textContent || '').trim());
    const achievementsText = (document.querySelector('.retention-pill-achievements b')?.textContent || '').trim();
    const achievementMatch = achievementsText.match(/(\d+)\s*\/\s*(\d+)/);
    return {
      streakCurrent: Number.isFinite(streakValue) ? streakValue : 0,
      achievementUnlocked: achievementMatch ? Number(achievementMatch[1]) : 0,
      achievementTotal: achievementMatch ? Number(achievementMatch[2]) : 0
    };
  } catch (_) {
    return { streakCurrent: 0, achievementUnlocked: 0, achievementTotal: 0 };
  }
}

function getAchievementContextSafe(sectionKey = CURRENT_QUIZ_SECTION) {
  const context = buildAchievementContext(sectionKey);
  const visible = getVisibleRetentionSnapshot();
  const baseStreak = context?.streak || { current: 0, best: 0, label: '0 дн.' };
  const safeCurrent = Math.max(Number(baseStreak.current) || 0, Number(visible.streakCurrent) || 0);
  context.streak = {
    current: safeCurrent,
    best: Math.max(Number(baseStreak.best) || 0, safeCurrent),
    label: safeCurrent > 0 ? `${safeCurrent} дн.` : '0 дн.'
  };
  return context;
}

function getAchievementSnapshotSafe(sectionKey = CURRENT_QUIZ_SECTION) {
  const context = getAchievementContextSafe(sectionKey);
  const previouslyUnlocked = new Set(getUnlockedAchievementIds(sectionKey));
  const currentlyUnlocked = ACHIEVEMENTS_CONFIG.filter((item) => {
    try {
      return buildAchievementProgressInfo(item, context).unlocked;
    } catch (_) {
      return false;
    }
  });
  const currentlyUnlockedIds = currentlyUnlocked.map((item) => item.id);
  const mergedUnlockedIds = [...new Set([...previouslyUnlocked, ...currentlyUnlockedIds])].filter((id) =>
    ACHIEVEMENTS_CONFIG.some((item) => item.id === id)
  );
  const mergedUnlockedIdSet = new Set(mergedUnlockedIds);
  const unlocked = ACHIEVEMENTS_CONFIG.filter((item) => mergedUnlockedIdSet.has(item.id));
  const newlyUnlocked = currentlyUnlocked.filter((item) => !previouslyUnlocked.has(item.id));
  saveUnlockedAchievementIds(mergedUnlockedIds, sectionKey);
  return {
    context,
    unlocked,
    newlyUnlocked,
    totalAvailable: ACHIEVEMENTS_CONFIG.length,
    totalUnlocked: mergedUnlockedIds.length
  };
}

function renderAchievementsContent(sectionKey = CURRENT_QUIZ_SECTION) {
  const container = document.getElementById('achievements-content');
  if (!container) return;

  const snapshot = getAchievementSnapshotSafe(sectionKey);
  const unlockedIds = new Set((snapshot?.unlocked || []).map((item) => item.id));
  const total = ACHIEVEMENTS_CONFIG.length;
  const unlockedCount = unlockedIds.size;
  const percent = total ? Math.round((unlockedCount / total) * 100) : 0;
  const sectionLabel = escapeHtml(getSectionLabel(sectionKey) || CURRENT_SECTION_CONFIG.label || 'Раздел');

  container.innerHTML = `
    <div class="achievements-summary-card">
      <div class="achievements-summary-top">
        <div>
          <div class="achievements-summary-label">${sectionLabel}</div>
          <div class="achievements-summary-value">${unlockedCount} / ${total}</div>
        </div>
        <div class="achievements-summary-percent">${percent}%</div>
      </div>
      <div class="section-progress-track achievements-progress-track">
        <div class="section-progress-fill" style="width:${clamp(percent, 0, 100)}%"></div>
      </div>
      <div class="achievements-summary-note">У каждого достижения есть свой живой прогресс. Открытые отмечаются автоматически.</div>
    </div>
    <div class="achievements-grid">
      ${ACHIEVEMENTS_CONFIG.map((item) => {
        const rawProgress = buildAchievementProgressInfo(item, snapshot.context);
        const unlocked = unlockedIds.has(item.id) || rawProgress.unlocked;
        const progress = unlocked ? { ...rawProgress, percent: 100 } : rawProgress;
        return `
          <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-card-icon">${escapeHtml(item.icon || '🏅')}</div>
            <div class="achievement-card-body">
              <div class="achievement-card-title-row">
                <div class="achievement-card-title">${escapeHtml(item.title || 'Достижение')}</div>
                <span class="achievement-card-state">${unlocked ? 'Открыто' : 'В процессе'}</span>
              </div>
              <div class="achievement-card-desc">${escapeHtml(item.description || '')}</div>
              <div class="achievement-card-progress-meta">${escapeHtml(progress.label)}</div>
              <div class="section-progress-track achievement-inline-track">
                <div class="section-progress-fill" style="width:${clamp(progress.percent, 0, 100)}%"></div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function openAchievementsModal(sectionKey = CURRENT_QUIZ_SECTION) {
  ensureAchievementsModalReady();
  renderAchievementsContent(sectionKey);
  const modal = document.getElementById('achievements-modal');
  if (!modal) throw new Error('Achievements modal element not found');
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  modal.style.zIndex = '20050';
  document.body.classList.add('achievements-modal-open');
  document.body.classList.add('app-surface-open');
}

function closeAchievementsModal() {
  document.body.classList.remove('achievements-modal-open');
  document.body.classList.remove('history-modal-open');
  document.body.classList.remove('app-surface-open');
  document.body.classList.remove('app-menu-open');
  const modal = document.getElementById('achievements-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = '';
  }
  document.getElementById('app-menu-overlay')?.classList.add('hidden');
}

function ensureAchievementsModalReady(forceRebuild = false) {
  const existing = document.getElementById('achievements-modal');
  if (existing && forceRebuild) {
    existing.remove();
  }
  if (!document.getElementById('achievements-modal')) {
    initAchievementsUi({ withButton: false });
  }
  const modal = document.getElementById('achievements-modal');
  if (modal) {
    modal.style.zIndex = '20050';
  }
}

function renderAchievementsContentSafe(sectionKey = CURRENT_QUIZ_SECTION) {
  const container = document.getElementById('achievements-content');
  if (!container) return;
  try {
    renderAchievementsContent(sectionKey);
  } catch (error) {
    console.error('Achievements render failed:', error);
    const total = Array.isArray(ACHIEVEMENTS_CONFIG) ? ACHIEVEMENTS_CONFIG.length : 0;
    const sectionLabel = escapeHtml(getSectionLabel(sectionKey) || CURRENT_SECTION_CONFIG?.label || 'Раздел');
    const itemsHtml = (Array.isArray(ACHIEVEMENTS_CONFIG) ? ACHIEVEMENTS_CONFIG : []).map((item) => `
      <div class="achievement-card locked">
        <div class="achievement-card-icon">${escapeHtml(item?.icon || '🏅')}</div>
        <div class="achievement-card-body">
          <div class="achievement-card-title-row">
            <div class="achievement-card-title">${escapeHtml(item?.title || 'Достижение')}</div>
            <span class="achievement-card-state">В процессе</span>
          </div>
          <div class="achievement-card-desc">${escapeHtml(item?.description || '')}</div>
          <div class="achievement-card-progress-meta">0%</div>
          <div class="section-progress-track achievement-inline-track"><div class="section-progress-fill" style="width:0%"></div></div>
        </div>
      </div>
    `).join('');
    container.innerHTML = `
      <div class="achievements-summary-card">
        <div class="achievements-summary-top">
          <div>
            <div class="achievements-summary-label">${sectionLabel}</div>
            <div class="achievements-summary-value">0 / ${total}</div>
          </div>
          <div class="achievements-summary-percent">0%</div>
        </div>
        <div class="section-progress-track achievements-progress-track"><div class="section-progress-fill" style="width:0%"></div></div>
      </div>
      <div class="achievements-grid">${itemsHtml}</div>
    `;
  }
}

function openAchievementsModalReliable(sectionKey = CURRENT_QUIZ_SECTION) {
  try {
    ensureAchievementsModalReady(false);
  } catch (_) {}
  try {
    renderAchievementsContentSafe(sectionKey);
  } catch (_) {}
  const modal = document.getElementById('achievements-modal');
  if (!modal) return false;
  document.body.classList.add('history-modal-open');
  document.body.classList.add('app-surface-open');
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  modal.style.zIndex = '25000';
  return false;
}

function openAchievementsModalSafe(sectionKey = CURRENT_QUIZ_SECTION) {
  return openAchievementsModalReliable(sectionKey);
}

window.__openAchievementsFromInline = function(event) {
  try {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    event?.stopImmediatePropagation?.();
  } catch (_) {}
  openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
  return false;
};

window.__forceOpenAchievements = function(sectionKey = CURRENT_QUIZ_SECTION) {
  openAchievementsModalSafe(sectionKey);
  return false;
};

if (!window.__achievementsGlobalClickBound) {
  window.__achievementsGlobalClickBound = true;
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action="achievements"], [data-menu-action="achievements"], #achievements-toggle');
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation?.();
    openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
  }, true);
}

function normalizeUserDisplayName(value) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

function getUserNamesByTelegramIdStorageKey() {
  return 'quizUserNamesByTelegramId_v1';
}

function readStoredUserNamesByTelegramId() {
  try {
    const raw = JSON.parse(localStorage.getItem(getUserNamesByTelegramIdStorageKey()) || '{}');
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};

    const normalized = {};
    Object.entries(raw).forEach(([userId, value]) => {
      const normalizedUserId = normalizeTelegramUserId(userId);
      if (!normalizedUserId) return;

      if (typeof value === 'string') {
        const userName = normalizeUserDisplayName(value);
        if (userName) {
          normalized[normalizedUserId] = { name: userName, source: 'manual' };
        }
        return;
      }

      if (!value || typeof value !== 'object') return;
      const userName = normalizeUserDisplayName(value.name || value.userName || value.value);
      if (!userName) return;

      normalized[normalizedUserId] = {
        name: userName,
        source: String(value.source || 'manual')
      };
    });

    return normalized;
  } catch {
    return {};
  }
}

function writeStoredUserNamesByTelegramId(map) {
  try {
    localStorage.setItem(getUserNamesByTelegramIdStorageKey(), JSON.stringify(map && typeof map === 'object' ? map : {}));
  } catch {
    // ничего
  }
}

function getLiveTelegramWebAppUser() {
  return window.Telegram?.WebApp?.initDataUnsafe?.user || null;
}

function getStoredUserNameForTelegramUser(userId) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return '';
  const map = readStoredUserNamesByTelegramId();
  return normalizeUserDisplayName(map?.[normalizedUserId]?.name || '');
}

function getBestAvailableCurrentUserName() {
  const liveUser = getLiveTelegramWebAppUser();
  const liveUserId = normalizeTelegramUserId(liveUser?.id);
  const liveTelegramName = getTelegramWebAppUserDisplayName(liveUser);

  if (liveUserId) {
    const storedForLiveUser = getStoredUserNameForTelegramUser(liveUserId);
    if (storedForLiveUser) return storedForLiveUser;
    if (liveTelegramName) return liveTelegramName;
    return '';
  }

  if (liveTelegramName) return liveTelegramName;

  if (window.Telegram?.WebApp) {
    return '';
  }

  try {
    return normalizeUserDisplayName(localStorage.getItem(USER_NAME_KEY));
  } catch {
    return '';
  }
}

function getStoredUserName() {
  return getBestAvailableCurrentUserName();
}

function saveUserName(value, source = 'manual') {
  const normalized = normalizeUserDisplayName(value);
  if (!normalized) return '';

  const liveUser = getLiveTelegramWebAppUser();
  const liveUserId = normalizeTelegramUserId(liveUser?.id) || normalizeTelegramUserId(getCurrentTelegramUserMeta()?.userId);

  try {
    localStorage.setItem(USER_NAME_KEY, normalized);
    localStorage.setItem(USER_NAME_SOURCE_KEY, String(source || 'manual'));

    if (liveUserId) {
      const map = readStoredUserNamesByTelegramId();
      map[liveUserId] = {
        name: normalized,
        source: String(source || 'manual')
      };
      writeStoredUserNamesByTelegramId(map);
    }
  } catch {
    // ничего
  }

  renderUserNameBadge();
  return normalized;
}

function isBrowserAdminLoginName(value) {
  return normalizeUserDisplayName(value).toLowerCase() === BROWSER_ADMIN_LOGIN_NAME.toLowerCase();
}

function setBrowserAdminAuthorized(enabled) {
  try {
    if (enabled) {
      localStorage.setItem(BROWSER_ADMIN_AUTH_KEY, '1');
    } else {
      localStorage.removeItem(BROWSER_ADMIN_AUTH_KEY);
    }
  } catch {
    // ничего
  }
}

function isBrowserAdminAuthorized() {
  try {
    return localStorage.getItem(BROWSER_ADMIN_AUTH_KEY) === '1';
  } catch {
    return false;
  }
}

function hasResolvedTelegramIdentity() {
  return !!normalizeTelegramUserId(
    getCurrentKnownTelegramUserId()
    || getCurrentTelegramUserMeta()?.userId
    || getLiveTelegramWebAppUser()?.id
    || window.Telegram?.WebApp?.initDataUnsafe?.user?.id
  );
}

function normalizeTelegramUserId(value) {
  if (value === null || value === undefined || value === '') return '';

  const raw = String(value).trim();
  if (!raw) return '';

  const numeric = Number(raw);
  if (Number.isFinite(numeric) && numeric > 0) {
    return String(Math.trunc(numeric));
  }

  return /^\d+$/.test(raw) ? raw : '';
}

function normalizeTelegramUsername(value) {
  return String(value ?? '')
    .replace(/^@+/, '')
    .replace(/\s+/g, '')
    .trim()
    .slice(0, 64);
}

function extractTelegramWebAppUserMeta(user) {
  if (!user || typeof user !== 'object') {
    return { userId: '', username: '' };
  }

  return {
    userId: normalizeTelegramUserId(user.id),
    username: normalizeTelegramUsername(user.username)
  };
}

function getStoredTelegramUserMeta() {
  try {
    const raw = localStorage.getItem(TELEGRAM_USER_META_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      userId: normalizeTelegramUserId(parsed?.userId),
      username: normalizeTelegramUsername(parsed?.username)
    };
  } catch {
    return { userId: '', username: '' };
  }
}

function saveTelegramUserMeta(meta) {
  const normalized = {
    userId: normalizeTelegramUserId(meta?.userId),
    username: normalizeTelegramUsername(meta?.username)
  };

  try {
    localStorage.setItem(TELEGRAM_USER_META_KEY, JSON.stringify(normalized));
  } catch {
    // ничего
  }

  return normalized;
}

function getCurrentTelegramUserMeta() {
  const liveMeta = extractTelegramWebAppUserMeta(window.Telegram?.WebApp?.initDataUnsafe?.user);
  if (liveMeta.userId || liveMeta.username) {
    return saveTelegramUserMeta(liveMeta);
  }
  return getStoredTelegramUserMeta();
}

function formatTelegramUsernameForReport(value) {
  const username = normalizeTelegramUsername(value);
  return username ? `@${username}` : 'недоступен';
}


function clipFrontEndMetaString(value, maxLength = 280) {
  const normalized = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) return '';
  return normalized.length > maxLength ? `${normalized.slice(0, maxLength - 1)}…` : normalized;
}

function normalizeFrontEndMeta(meta) {
  const raw = meta && typeof meta === 'object' ? meta : {};
  const normalizeNumber = (value) => Number.isFinite(Number(value)) ? Number(value) : null;
  const normalizeBoolean = (value) => typeof value === 'boolean' ? value : null;
  const normalizeString = (value, maxLength = 280) => clipFrontEndMetaString(value, maxLength);
  const normalizeStringArray = (value, maxItems = 8, maxLength = 48) => Array.isArray(value)
    ? value.map((item) => normalizeString(item, maxLength)).filter(Boolean).slice(0, maxItems)
    : [];

  return {
    capturedAt: normalizeNumber(raw.capturedAt),
    deviceModel: normalizeString(raw.deviceModel, 120),
    osName: normalizeString(raw.osName, 80),
    osVersion: normalizeString(raw.osVersion, 80),
    browserName: normalizeString(raw.browserName, 80),
    browserVersion: normalizeString(raw.browserVersion, 80),
    userAgent: normalizeString(raw.userAgent, 700),
    platform: normalizeString(raw.platform, 120),
    language: normalizeString(raw.language, 40),
    languages: normalizeStringArray(raw.languages, 8, 32),
    timezone: normalizeString(raw.timezone, 80),
    online: normalizeBoolean(raw.online),
    cookieEnabled: normalizeBoolean(raw.cookieEnabled),
    hardwareConcurrency: normalizeNumber(raw.hardwareConcurrency),
    deviceMemory: normalizeNumber(raw.deviceMemory),
    maxTouchPoints: normalizeNumber(raw.maxTouchPoints),
    screenWidth: normalizeNumber(raw.screenWidth),
    screenHeight: normalizeNumber(raw.screenHeight),
    availWidth: normalizeNumber(raw.availWidth),
    availHeight: normalizeNumber(raw.availHeight),
    colorDepth: normalizeNumber(raw.colorDepth),
    viewportWidth: normalizeNumber(raw.viewportWidth),
    viewportHeight: normalizeNumber(raw.viewportHeight),
    devicePixelRatio: normalizeNumber(raw.devicePixelRatio),
    connectionType: normalizeString(raw.connectionType, 40),
    connectionEffectiveType: normalizeString(raw.connectionEffectiveType, 40),
    connectionDownlink: normalizeNumber(raw.connectionDownlink),
    connectionRtt: normalizeNumber(raw.connectionRtt),
    connectionSaveData: normalizeBoolean(raw.connectionSaveData),
    telegramWebAppAvailable: normalizeBoolean(raw.telegramWebAppAvailable),
    telegramWebAppPlatform: normalizeString(raw.telegramWebAppPlatform, 80),
    telegramWebAppVersion: normalizeString(raw.telegramWebAppVersion, 80),
    telegramWebAppColorScheme: normalizeString(raw.telegramWebAppColorScheme, 40),
    telegramWebAppIsExpanded: normalizeBoolean(raw.telegramWebAppIsExpanded),
    telegramWebAppViewportHeight: normalizeNumber(raw.telegramWebAppViewportHeight),
    telegramWebAppViewportStableHeight: normalizeNumber(raw.telegramWebAppViewportStableHeight),
    telegramStartParam: normalizeString(raw.telegramStartParam, 120),
    telegramThemeParamsKeys: normalizeNumber(raw.telegramThemeParamsKeys),
    telegramAndroidAppVersion: normalizeString(raw.telegramAndroidAppVersion, 40),
    telegramAndroidVersion: normalizeString(raw.telegramAndroidVersion, 40),
    telegramAndroidSdkVersion: normalizeString(raw.telegramAndroidSdkVersion, 40),
    telegramAndroidPerformanceClass: normalizeString(raw.telegramAndroidPerformanceClass, 40)
  };
}

function isMeaningfulFrontEndMeta(meta) {
  const normalized = normalizeFrontEndMeta(meta);
  return Boolean(
    normalized.userAgent
    || normalized.deviceModel
    || normalized.osName
    || normalized.browserName
    || normalized.language
    || normalized.timezone
    || (normalized.screenWidth !== null && normalized.screenWidth > 0 && normalized.screenHeight !== null && normalized.screenHeight > 0)
    || (normalized.viewportWidth !== null && normalized.viewportWidth > 0 && normalized.viewportHeight !== null && normalized.viewportHeight > 0)
    || (normalized.hardwareConcurrency !== null && normalized.hardwareConcurrency > 0)
    || (normalized.deviceMemory !== null && normalized.deviceMemory > 0)
    || normalized.telegramWebAppAvailable === true
    || normalized.telegramWebAppPlatform
    || normalized.telegramWebAppVersion
  );
}

function mergeFrontEndMetaSnapshots(baseMeta, candidateMeta) {
  const base = normalizeFrontEndMeta(baseMeta);
  const candidate = normalizeFrontEndMeta(candidateMeta);
  const merged = { ...base };
  const numericKeys = [
    'capturedAt',
    'hardwareConcurrency',
    'deviceMemory',
    'maxTouchPoints',
    'screenWidth',
    'screenHeight',
    'availWidth',
    'availHeight',
    'colorDepth',
    'viewportWidth',
    'viewportHeight',
    'devicePixelRatio',
    'connectionDownlink',
    'connectionRtt',
    'telegramWebAppViewportHeight',
    'telegramWebAppViewportStableHeight',
    'telegramThemeParamsKeys'
  ];
  const positiveOnlyNumericKeys = new Set([
    'screenWidth',
    'screenHeight',
    'availWidth',
    'availHeight',
    'viewportWidth',
    'viewportHeight',
    'devicePixelRatio',
    'hardwareConcurrency',
    'deviceMemory',
    'maxTouchPoints',
    'connectionDownlink',
    'telegramWebAppViewportHeight',
    'telegramWebAppViewportStableHeight'
  ]);
  const stringKeys = [
    'deviceModel',
    'osName',
    'osVersion',
    'browserName',
    'browserVersion',
    'userAgent',
    'platform',
    'language',
    'timezone',
    'connectionType',
    'connectionEffectiveType',
    'telegramWebAppPlatform',
    'telegramWebAppVersion',
    'telegramWebAppColorScheme',
    'telegramStartParam',
    'telegramAndroidAppVersion',
    'telegramAndroidVersion',
    'telegramAndroidSdkVersion',
    'telegramAndroidPerformanceClass'
  ];
  const booleanKeys = [
    'online',
    'cookieEnabled',
    'connectionSaveData',
    'telegramWebAppAvailable',
    'telegramWebAppIsExpanded'
  ];

  numericKeys.forEach((key) => {
    const value = candidate[key];
    if (value === null || value === undefined || Number.isNaN(value)) return;
    if (positiveOnlyNumericKeys.has(key) && Number(value) <= 0) return;
    merged[key] = Number(value);
  });

  stringKeys.forEach((key) => {
    const value = candidate[key];
    if (typeof value === 'string' && value.trim()) {
      merged[key] = value;
    }
  });

  booleanKeys.forEach((key) => {
    const value = candidate[key];
    if (typeof value === 'boolean') {
      merged[key] = value;
    }
  });

  if (Array.isArray(candidate.languages) && candidate.languages.length) {
    merged.languages = [...candidate.languages];
  }

  return normalizeFrontEndMeta(merged);
}

function getStoredFrontEndMetaSnapshot() {
  try {
    const raw = localStorage.getItem(FRONTEND_META_CACHE_KEY);
    if (!raw) return normalizeFrontEndMeta({});
    return normalizeFrontEndMeta(JSON.parse(raw));
  } catch {
    return normalizeFrontEndMeta({});
  }
}

function storeFrontEndMetaSnapshot(meta) {
  try {
    const merged = mergeFrontEndMetaSnapshots(getStoredFrontEndMetaSnapshot(), meta);
    if (!isMeaningfulFrontEndMeta(merged)) return merged;
    localStorage.setItem(FRONTEND_META_CACHE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return normalizeFrontEndMeta(meta);
  }
}

function getBestAvailableFrontEndMeta(preferredMeta = null, options = {}) {
  let merged = mergeFrontEndMetaSnapshots(getStoredFrontEndMetaSnapshot(), preferredMeta);
  const canCollectLive = options.collectLive === false ? false : document.visibilityState !== 'hidden';

  if (canCollectLive) {
    merged = mergeFrontEndMetaSnapshots(merged, collectFrontEndMeta());
  }

  if (options.persist !== false) {
    merged = storeFrontEndMetaSnapshot(merged);
  }

  return normalizeFrontEndMeta(merged);
}

function parseTelegramAndroidUserAgentDetails(userAgent) {
  const normalizedUa = String(userAgent || '');
  const match = normalizedUa.match(/Telegram-Android\/([^\s]+)\s+\(([^;]+);\s*Android\s+([^;]+);\s*SDK\s+([^;]+);\s*([^)]+)\)/i);
  if (!match) {
    return {
      appVersion: '',
      deviceModel: '',
      androidVersion: '',
      sdkVersion: '',
      performanceClass: ''
    };
  }

  return {
    appVersion: clipFrontEndMetaString(match[1], 40),
    deviceModel: clipFrontEndMetaString(match[2], 120),
    androidVersion: clipFrontEndMetaString(match[3], 40),
    sdkVersion: clipFrontEndMetaString(match[4], 40),
    performanceClass: clipFrontEndMetaString(match[5], 40)
  };
}

function detectBrowserFromUserAgent(userAgent) {
  const ua = String(userAgent || '');
  const rules = [
    [/Edg\/([\d.]+)/i, 'Edge'],
    [/OPR\/([\d.]+)/i, 'Opera'],
    [/SamsungBrowser\/([\d.]+)/i, 'Samsung Browser'],
    [/Chrome\/([\d.]+)/i, 'Chrome'],
    [/Firefox\/([\d.]+)/i, 'Firefox'],
    [/Version\/([\d.]+).*Safari/i, 'Safari']
  ];

  for (const [pattern, name] of rules) {
    const match = ua.match(pattern);
    if (match) {
      return {
        name,
        version: clipFrontEndMetaString(match[1], 40)
      };
    }
  }

  return {
    name: '',
    version: ''
  };
}

function detectOsFromUserAgent(userAgent, platformHint = '') {
  const ua = String(userAgent || '');
  const platform = String(platformHint || '');
  const rules = [
    [/Android\s+([\d.]+)/i, 'Android'],
    [/(?:iPhone|iPad|iPod).*OS\s([\d_]+)/i, 'iOS'],
    [/Windows NT\s+([\d.]+)/i, 'Windows'],
    [/Mac OS X\s+([\d_]+)/i, 'macOS']
  ];

  for (const [pattern, name] of rules) {
    const match = ua.match(pattern);
    if (match) {
      return {
        name,
        version: clipFrontEndMetaString(String(match[1]).replace(/_/g, '.'), 40)
      };
    }
  }

  if (/Linux/i.test(platform) || /Linux/i.test(ua)) {
    return { name: 'Linux', version: '' };
  }

  return {
    name: '',
    version: ''
  };
}

function detectDeviceModel(userAgent) {
  const ua = String(userAgent || '');
  const telegramAndroidMeta = parseTelegramAndroidUserAgentDetails(ua);
  if (telegramAndroidMeta.deviceModel) {
    return telegramAndroidMeta.deviceModel;
  }

  const androidBuildMatch = ua.match(/Android[^;]*;\s*([^;()]+?)\s+Build\//i);
  if (androidBuildMatch?.[1]) {
    return clipFrontEndMetaString(androidBuildMatch[1], 120);
  }

  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Windows/i.test(ua)) return 'Windows device';
  if (/Macintosh/i.test(ua)) return 'Mac';
  if (/Linux/i.test(ua)) return 'Linux device';

  return '';
}

function formatFrontEndBoolean(value) {
  return value === null || value === undefined ? 'недоступно' : (value ? 'да' : 'нет');
}

function formatFrontEndDimension(width, height) {
  const normalizedWidth = Number.isFinite(Number(width)) ? Number(width) : null;
  const normalizedHeight = Number.isFinite(Number(height)) ? Number(height) : null;
  if (normalizedWidth === null || normalizedHeight === null) return 'недоступно';
  return `${normalizedWidth}×${normalizedHeight}`;
}

function collectFrontEndMeta() {
  const nav = window.navigator || {};
  const ua = String(nav.userAgent || '');
  const connection = nav.connection || nav.mozConnection || nav.webkitConnection || null;
  const telegramWebApp = window.Telegram?.WebApp;
  const browserMeta = detectBrowserFromUserAgent(ua);
  const osMeta = detectOsFromUserAgent(ua, nav.platform || telegramWebApp?.platform || '');
  const telegramAndroidMeta = parseTelegramAndroidUserAgentDetails(ua);
  let timeZone = '';

  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timeZone = '';
  }

  return normalizeFrontEndMeta({
    capturedAt: Date.now(),
    deviceModel: detectDeviceModel(ua),
    osName: osMeta.name,
    osVersion: telegramAndroidMeta.androidVersion || osMeta.version,
    browserName: browserMeta.name,
    browserVersion: browserMeta.version,
    userAgent: ua,
    platform: nav.platform || telegramWebApp?.platform || '',
    language: nav.language || '',
    languages: Array.isArray(nav.languages) ? nav.languages : [],
    timezone: timeZone,
    online: typeof nav.onLine === 'boolean' ? nav.onLine : null,
    cookieEnabled: typeof nav.cookieEnabled === 'boolean' ? nav.cookieEnabled : null,
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    maxTouchPoints: nav.maxTouchPoints,
    screenWidth: window.screen?.width,
    screenHeight: window.screen?.height,
    availWidth: window.screen?.availWidth,
    availHeight: window.screen?.availHeight,
    colorDepth: window.screen?.colorDepth,
    viewportWidth: window.innerWidth || document.documentElement?.clientWidth,
    viewportHeight: window.innerHeight || document.documentElement?.clientHeight,
    devicePixelRatio: window.devicePixelRatio,
    connectionType: connection?.type,
    connectionEffectiveType: connection?.effectiveType,
    connectionDownlink: connection?.downlink,
    connectionRtt: connection?.rtt,
    connectionSaveData: typeof connection?.saveData === 'boolean' ? connection.saveData : null,
    telegramWebAppAvailable: !!telegramWebApp,
    telegramWebAppPlatform: telegramWebApp?.platform,
    telegramWebAppVersion: telegramWebApp?.version,
    telegramWebAppColorScheme: telegramWebApp?.colorScheme,
    telegramWebAppIsExpanded: typeof telegramWebApp?.isExpanded === 'boolean' ? telegramWebApp.isExpanded : null,
    telegramWebAppViewportHeight: telegramWebApp?.viewportHeight,
    telegramWebAppViewportStableHeight: telegramWebApp?.viewportStableHeight,
    telegramStartParam: telegramWebApp?.initDataUnsafe?.start_param,
    telegramThemeParamsKeys: telegramWebApp?.themeParams ? Object.keys(telegramWebApp.themeParams).length : null,
    telegramAndroidAppVersion: telegramAndroidMeta.appVersion,
    telegramAndroidVersion: telegramAndroidMeta.androidVersion,
    telegramAndroidSdkVersion: telegramAndroidMeta.sdkVersion,
    telegramAndroidPerformanceClass: telegramAndroidMeta.performanceClass
  });
}

function buildFrontEndReportLines(frontendMeta) {
  const meta = normalizeFrontEndMeta(frontendMeta || collectFrontEndMeta());
  const osLabel = meta.osName ? `${meta.osName}${meta.osVersion ? ` ${meta.osVersion}` : ''}` : 'недоступно';
  const browserLabel = meta.browserName ? `${meta.browserName}${meta.browserVersion ? ` ${meta.browserVersion}` : ''}` : 'недоступно';
  const connectionParts = [];
  if (meta.connectionEffectiveType) connectionParts.push(`effective=${meta.connectionEffectiveType}`);
  if (meta.connectionType) connectionParts.push(`type=${meta.connectionType}`);
  if (meta.connectionDownlink !== null) connectionParts.push(`downlink=${meta.connectionDownlink}Mb/s`);
  if (meta.connectionRtt !== null) connectionParts.push(`rtt=${meta.connectionRtt}ms`);
  if (meta.connectionSaveData !== null) connectionParts.push(`saveData=${meta.connectionSaveData ? 'on' : 'off'}`);
  const cpuRamLabel = [
    meta.hardwareConcurrency !== null ? `${meta.hardwareConcurrency} cores` : '',
    meta.deviceMemory !== null ? `${meta.deviceMemory} GB RAM` : ''
  ].filter(Boolean).join(' • ') || 'недоступно';
  const telegramParts = [];
  telegramParts.push(meta.telegramWebAppAvailable ? 'available' : 'not available');
  if (meta.telegramWebAppPlatform) telegramParts.push(`platform=${meta.telegramWebAppPlatform}`);
  if (meta.telegramWebAppVersion) telegramParts.push(`version=${meta.telegramWebAppVersion}`);
  if (meta.telegramWebAppColorScheme) telegramParts.push(`theme=${meta.telegramWebAppColorScheme}`);
  if (meta.telegramWebAppIsExpanded !== null) telegramParts.push(`expanded=${meta.telegramWebAppIsExpanded ? 'yes' : 'no'}`);
  if (meta.telegramWebAppViewportStableHeight !== null) telegramParts.push(`stableViewport=${meta.telegramWebAppViewportStableHeight}`);
  if (meta.telegramAndroidPerformanceClass) telegramParts.push(`perf=${meta.telegramAndroidPerformanceClass}`);
  if (meta.telegramAndroidAppVersion) telegramParts.push(`tgAndroid=${meta.telegramAndroidAppVersion}`);
  if (meta.telegramAndroidSdkVersion) telegramParts.push(`sdk=${meta.telegramAndroidSdkVersion}`);

  return [
    '',
    'Данные фронтенда:',
    `📱 Устройство: ${meta.deviceModel || 'недоступно'}`,
    `🧩 ОС: ${osLabel}`,
    `🌐 Браузер/WebView: ${browserLabel}`,
    `🖥 Экран: ${formatFrontEndDimension(meta.screenWidth, meta.screenHeight)} • viewport ${formatFrontEndDimension(meta.viewportWidth, meta.viewportHeight)} • DPR ${meta.devicePixelRatio !== null ? meta.devicePixelRatio : 'недоступно'}`,
    `🗣 Язык: ${meta.language || 'недоступно'}${meta.languages.length ? ` (${meta.languages.join(', ')})` : ''}`,
    `🌍 Часовой пояс: ${meta.timezone || 'недоступно'}`,
    `📡 Сеть: ${connectionParts.join(' • ') || 'недоступно'}`,
    `🧠 CPU / RAM: ${cpuRamLabel}`,
    `📲 Telegram WebApp: ${telegramParts.join(' • ') || 'недоступно'}`,
    `🧾 User-Agent: ${meta.userAgent || 'недоступно'}`
  ];
}



function getTashkentDateToken(timestamp = Date.now()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: PREMIUM_ACTIVATION_TASHKENT_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const parts = formatter.formatToParts(new Date(timestamp));
    const year = parts.find((part) => part.type === 'year')?.value || '';
    const month = parts.find((part) => part.type === 'month')?.value || '';
    const day = parts.find((part) => part.type === 'day')?.value || '';
    if (year && month && day) {
      return `${year}${month}${day}`;
    }
  } catch (_) {
    // nothing
  }

  const fallback = new Date(timestamp);
  const year = fallback.getUTCFullYear();
  const month = String(fallback.getUTCMonth() + 1).padStart(2, '0');
  const day = String(fallback.getUTCDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

function normalizeActivationDateToken(value) {
  const normalized = String(value || '').replace(/\D+/g, '');
  return /^\d{8}$/.test(normalized) ? normalized : '';
}

function normalizePremiumAccessType(value) {
  const normalized = String(value || '').trim().toLowerCase();
  if (normalized === PREMIUM_ACCESS_TYPES.COMBO) return PREMIUM_ACCESS_TYPES.COMBO;
  if (normalized === PREMIUM_ACCESS_TYPES.MARKETING) return PREMIUM_ACCESS_TYPES.MARKETING;
  return PREMIUM_ACCESS_TYPES.MICRO;
}

function getSectionsForAccessType(accessType) {
  const normalized = normalizePremiumAccessType(accessType);
  if (normalized === PREMIUM_ACCESS_TYPES.COMBO) return ['micro', 'marketing'];
  if (normalized === PREMIUM_ACCESS_TYPES.MARKETING) return ['marketing'];
  return ['micro'];
}

function hasSectionAccess(accessType, sectionKey) {
  const targetSection = String(sectionKey || CURRENT_QUIZ_SECTION || 'micro').trim().toLowerCase();
  return getSectionsForAccessType(accessType).includes(targetSection);
}

function getPremiumAccessTypeLabel(accessType) {
  const normalized = normalizePremiumAccessType(accessType);
  if (normalized === PREMIUM_ACCESS_TYPES.COMBO) return 'Оба раздела';
  if (normalized === PREMIUM_ACCESS_TYPES.MARKETING) return 'Только маркетинг';
  return 'Только микроэкономика 2';
}

function normalizeSectionKey(value, fallback = CURRENT_QUIZ_SECTION || 'micro') {
  const normalized = String(value || fallback || 'micro').trim().toLowerCase();
  return QUIZ_SECTION_CONFIGS[normalized] ? normalized : 'micro';
}

function getSectionLabel(sectionKey) {
  const key = normalizeSectionKey(sectionKey);
  return QUIZ_SECTION_CONFIGS[key]?.label || key;
}

function getDefaultSectionForAccess(accessTypeOrSections) {
  const sections = Array.isArray(accessTypeOrSections)
    ? accessTypeOrSections.map((item) => normalizeSectionKey(item)).filter(Boolean)
    : getSectionsForAccessType(accessTypeOrSections);

  if (sections.includes('micro')) return 'micro';
  if (sections.includes('marketing')) return 'marketing';
  return 'micro';
}

function formatSectionLabelsList(sections = []) {
  const normalizedSections = [...new Set((Array.isArray(sections) ? sections : [])
    .map((item) => normalizeSectionKey(item))
    .filter((item) => QUIZ_SECTION_CONFIGS[item]))];

  if (!normalizedSections.length) return 'премиум';
  return normalizedSections.map((item) => getSectionLabel(item)).join(', ');
}

function getHomePageForSection(sectionKey) {
  const key = normalizeSectionKey(sectionKey);
  return QUIZ_SECTION_CONFIGS[key]?.homePage || QUIZ_HOME_PAGE_BY_SECTION[key] || 'index.html';
}

function getNormalizedSectionsFromRecord(record) {
  if (!record) return [];
  const sourceSections = Array.isArray(record.sections) && record.sections.length
    ? record.sections
    : getSectionsForAccessType(record.accessType);

  return [...new Set(sourceSections
    .map((item) => String(item || '').trim().toLowerCase())
    .filter((item) => QUIZ_SECTION_CONFIGS[item]))];
}

function hasCurrentPageForSection(sectionKey) {
  return normalizeSectionKey(sectionKey) === normalizeSectionKey(CURRENT_QUIZ_SECTION);
}

function navigateToSectionHome(sectionKey, options = {}) {
  const targetSection = normalizeSectionKey(sectionKey);
  const targetPage = getHomePageForSection(targetSection);
  if (!targetPage) return;
  if (hasCurrentPageForSection(targetSection) && !isTestPage) return;
  try {
    if (options.skipLoader) {
      window.location.href = targetPage;
      return;
    }
    navigateWithLoader(targetPage, { label: options.label || `Открываем: ${getSectionLabel(targetSection)}` });
  } catch (_) {
    window.location.href = targetPage;
  }
}

function getAccessDeniedTextForSection(sectionKey) {
  return `У вас нет доступа к разделу «${getSectionLabel(sectionKey)}». Активируйте ключ для этого раздела или купите подходящую подписку.`;
}

function normalizePremiumActivationStore(value) {
  const users = {};
  if (value && typeof value === 'object' && value.users && typeof value.users === 'object') {
    Object.entries(value.users).forEach(([rawUserId, rawRecord]) => {
      const userId = normalizeTelegramUserId(rawUserId);
      if (!userId) return;
      const accessType = normalizePremiumAccessType(rawRecord?.accessType || rawRecord?.scope || rawRecord?.section || rawRecord?.plan || 'micro');
      users[userId] = {
        activatedAt: normalizePositiveTimestamp(rawRecord?.activatedAt, Date.now()),
        expiryDate: normalizeActivationDateToken(rawRecord?.expiryDate || rawRecord?.issuedDate || getTashkentDateToken()),
        version: String(rawRecord?.version || 'micro-v2'),
        tokenPreview: String(rawRecord?.tokenPreview || '').slice(0, 32),
        accessType,
        sections: Array.isArray(rawRecord?.sections) && rawRecord.sections.length
          ? rawRecord.sections.map((item) => String(item || '').trim().toLowerCase()).filter(Boolean)
          : getSectionsForAccessType(accessType)
      };
    });
  }

  return { users };
}

function getStoredPremiumActivationStore() {
  try {
    const primaryStore = normalizePremiumActivationStore(JSON.parse(localStorage.getItem(PREMIUM_ACCESS_STORAGE_KEY) || '{}'));
    if (Object.keys(primaryStore.users || {}).length) return primaryStore;
    const legacyRaw = localStorage.getItem(PREMIUM_ACCESS_LEGACY_STORAGE_KEY);
    if (!legacyRaw) return primaryStore;
    return normalizePremiumActivationStore(JSON.parse(legacyRaw || '{}'));
  } catch (_) {
    return normalizePremiumActivationStore(null);
  }
}

function saveStoredPremiumActivationStore(store) {
  try {
    localStorage.setItem(PREMIUM_ACCESS_STORAGE_KEY, JSON.stringify(normalizePremiumActivationStore(store)));
  } catch (_) {
    // nothing
  }
}

function getStoredPremiumAccessRecordForUser(userId) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return null;
  const store = getStoredPremiumActivationStore();
  return store.users[normalizedUserId] || null;
}

function getCurrentKnownTelegramUserId() {
  const telegramUserId = normalizeTelegramUserId(window.Telegram?.WebApp?.initDataUnsafe?.user?.id);
  if (telegramUserId) return telegramUserId;
  const currentMeta = getCurrentTelegramUserMeta();
  return normalizeTelegramUserId(currentMeta?.userId);
}

function hasStoredPremiumAccessForUser(userId, requiredSection = CURRENT_QUIZ_SECTION) {
  const record = getStoredPremiumAccessRecordForUser(userId);
  if (!record) return false;

  const section = String(requiredSection || CURRENT_QUIZ_SECTION || 'micro').trim().toLowerCase();
  const sections = Array.isArray(record.sections) && record.sections.length
    ? record.sections.map((item) => String(item || '').trim().toLowerCase()).filter(Boolean)
    : getSectionsForAccessType(record.accessType);

  return sections.includes(section) || hasSectionAccess(record.accessType, section);
}

function getAccessTypeForSections(sections) {
  const normalizedSections = [...new Set((Array.isArray(sections) ? sections : [])
    .map((item) => normalizeSectionKey(item))
    .filter((item) => QUIZ_SECTION_CONFIGS[item]))];

  const hasMicro = normalizedSections.includes('micro');
  const hasMarketing = normalizedSections.includes('marketing');
  if (hasMicro && hasMarketing) return PREMIUM_ACCESS_TYPES.COMBO;
  if (hasMarketing) return PREMIUM_ACCESS_TYPES.MARKETING;
  return PREMIUM_ACCESS_TYPES.MICRO;
}

function getLaterActivationDateToken(currentValue, incomingValue) {
  const currentDate = normalizeActivationDateToken(currentValue);
  const incomingDate = normalizeActivationDateToken(incomingValue);
  if (currentDate && incomingDate) return incomingDate > currentDate ? incomingDate : currentDate;
  return incomingDate || currentDate || getTashkentDateToken();
}

function grantPremiumAccessForUser(userId, details = {}) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return null;

  const accessType = normalizePremiumAccessType(details?.accessType || details?.scope || details?.section || 'micro');
  const newSections = getSectionsForAccessType(accessType);
  const store = getStoredPremiumActivationStore();
  const existingRecord = store.users[normalizedUserId] || null;
  const existingSections = getNormalizedSectionsFromRecord(existingRecord);
  const mergedSections = [...new Set([...existingSections, ...newSections]
    .map((item) => normalizeSectionKey(item))
    .filter((item) => QUIZ_SECTION_CONFIGS[item]))];
  const mergedAccessType = getAccessTypeForSections(mergedSections);
  const tokenPreview = String(details?.tokenPreview || '').slice(0, 32);

  const mergedRecord = {
    activatedAt: normalizePositiveTimestamp(existingRecord?.activatedAt, Date.now()),
    expiryDate: getLaterActivationDateToken(existingRecord?.expiryDate, details?.expiryDate || details?.issuedDate || getTashkentDateToken()),
    version: String(details?.version || existingRecord?.version || 'micro-v2'),
    tokenPreview: tokenPreview || String(existingRecord?.tokenPreview || '').slice(0, 32),
    accessType: mergedAccessType,
    sections: mergedSections.length ? mergedSections : getSectionsForAccessType(mergedAccessType)
  };

  store.users[normalizedUserId] = mergedRecord;
  saveStoredPremiumActivationStore(store);
  return mergedRecord;
}

function base64UrlToUint8Array(value) {
  const normalized = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function decodeBase64UrlToText(value) {
  try {
    const bytes = base64UrlToUint8Array(value);
    return new TextDecoder().decode(bytes);
  } catch (_) {
    return '';
  }
}

async function importPremiumActivationPublicKey() {
  if (premiumActivationPublicKeyPromise) return premiumActivationPublicKeyPromise;

  premiumActivationPublicKeyPromise = (async () => {
    if (!window.crypto?.subtle) {
      throw new Error('Web Crypto API недоступен в этом браузере');
    }

    const pemBody = PREMIUM_ACTIVATION_PUBLIC_KEY_PEM
      .replace(/-----BEGIN PUBLIC KEY-----/g, '')
      .replace(/-----END PUBLIC KEY-----/g, '')
      .replace(/\s+/g, '');
    const keyBytes = Uint8Array.from(atob(pemBody), (char) => char.charCodeAt(0));

    return window.crypto.subtle.importKey(
      'spki',
      keyBytes.buffer,
      { name: 'ECDSA', namedCurve: 'P-256' },
      true,
      ['verify']
    );
  })();

  return premiumActivationPublicKeyPromise;
}

function parsePremiumActivationToken(token) {
  const cleanedToken = String(token || '').trim().replace(/\s+/g, '');
  if (!cleanedToken) return null;

  const parts = cleanedToken.split('.');
  if (parts.length !== 3) return null;

  const tokenConfig = PREMIUM_ACTIVATION_TOKEN_CONFIGS[parts[0]];
  if (!tokenConfig) return null;

  const payloadText = decodeBase64UrlToText(parts[1]);
  if (!payloadText) return null;

  if (tokenConfig.legacy) {
    const [version, rawUserId, expiryDate, nonce] = payloadText.split('|');
    const userId = normalizeTelegramUserId(rawUserId);
    const normalizedDate = normalizeActivationDateToken(expiryDate);
    const normalizedNonce = String(nonce || '').trim();
    if (!version || version !== tokenConfig.version || !userId || !normalizedDate || !normalizedNonce) return null;

    return {
      cleanedToken,
      prefix: parts[0],
      payloadText,
      payloadBase64: parts[1],
      signatureBase64: parts[2],
      version: String(version),
      userId,
      expiryDate: normalizedDate,
      nonce: normalizedNonce,
      accessType: tokenConfig.accessType
    };
  }

  const [version, rawUserId, expiryDate, accessType, nonce] = payloadText.split('|');
  const userId = normalizeTelegramUserId(rawUserId);
  const normalizedDate = normalizeActivationDateToken(expiryDate);
  const normalizedAccessType = normalizePremiumAccessType(accessType);
  const normalizedNonce = String(nonce || '').trim();
  if (!version || version !== tokenConfig.version || !userId || !normalizedDate || !normalizedNonce) return null;
  if (normalizedAccessType !== tokenConfig.accessType) return null;

  return {
    cleanedToken,
    prefix: parts[0],
    payloadText,
    payloadBase64: parts[1],
    signatureBase64: parts[2],
    version: String(version),
    userId,
    expiryDate: normalizedDate,
    nonce: normalizedNonce,
    accessType: normalizedAccessType
  };
}

async function verifyPremiumActivationToken(token, userId) {
  const parsed = parsePremiumActivationToken(token);
  if (!parsed) {
    return { ok: false, reason: 'Неверный формат ключа.' };
  }

  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) {
    return { ok: false, reason: 'Не удалось определить Telegram ID пользователя.' };
  }

  if (parsed.userId != normalizedUserId) {
    return { ok: false, reason: 'Этот ключ создан для другого Telegram ID.' };
  }

  const todayToken = getTashkentDateToken();
  if (todayToken > parsed.expiryDate) {
    return { ok: false, reason: 'Срок действия ключа истёк. Нужен новый ключ.' };
  }

  try {
    const publicKey = await importPremiumActivationPublicKey();
    const verified = await window.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      base64UrlToUint8Array(parsed.signatureBase64),
      new TextEncoder().encode(parsed.payloadText)
    );

    if (!verified) {
      return { ok: false, reason: 'Ключ не прошёл проверку.' };
    }

    return { ok: true, parsed };
  } catch (error) {
    return { ok: false, reason: error?.message || 'Не удалось проверить ключ.' };
  }
}

function initBanUi() {
  if (banUiReady) return;
  banUiReady = true;

  if (!document.body) return;

  if (!document.getElementById('ban-overlay-style') && document.head) {
    const style = document.createElement('style');
    style.id = 'ban-overlay-style';
    style.textContent = `
      #ban-overlay .agreement-panel,
      #user-id-wait-overlay .agreement-panel {
        width: min(92vw, 560px);
        text-align: center;
      }

      #ban-overlay .agreement-lead,
      #user-id-wait-overlay .agreement-lead {
        margin-bottom: 0;
      }

      #ban-overlay .activation-user-id {
        margin: 18px 0 10px;
        padding: 12px 14px;
        border-radius: 16px;
        background: rgba(79, 70, 229, 0.08);
        border: 1px solid rgba(79, 70, 229, 0.14);
        color: #312e81;
        font-weight: 800;
        font-size: 15px;
        letter-spacing: 0.01em;
        word-break: break-all;
      }

      #ban-overlay .premium-key-input {
        width: 100%;
        min-height: 52px;
        padding: 14px 16px;
        border-radius: 16px;
        border: 1px solid rgba(148, 163, 184, 0.45);
        background: #ffffff;
        color: #111827;
        font-size: 15px;
        font-weight: 600;
        outline: none;
        box-sizing: border-box;
      }

      #ban-overlay .premium-key-input:focus {
        border-color: rgba(79, 70, 229, 0.45);
        box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.12);
      }

      #ban-overlay .premium-note {
        margin-top: 14px;
        font-size: 13px;
        line-height: 1.55;
        color: #6b7280;
      }

      #ban-overlay .premium-note.error {
        color: #b91c1c;
      }

      #ban-overlay .premium-note.success {
        color: #166534;
      }

      #ban-overlay .agreement-actions {
        justify-content: center;
        gap: 10px;
      }

      #ban-overlay .agreement-actions .main {
        min-width: 160px;
      }

      #ban-overlay .blocked-plan-list {
        display: grid;
        gap: 8px;
        margin: 14px 0 10px;
        text-align: left;
      }

      #ban-overlay .blocked-plan-card {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 8px;
        align-items: center;
        padding: 10px 12px;
        border-radius: 16px;
        background: rgba(79, 70, 229, 0.07);
        border: 1px solid rgba(79, 70, 229, 0.13);
      }

      #ban-overlay .blocked-plan-title {
        color: #312e81;
        font-weight: 900;
        font-size: 14px;
      }

      #ban-overlay .blocked-plan-desc {
        margin-top: 2px;
        color: #64748b;
        font-size: 12px;
        line-height: 1.35;
      }

      #ban-overlay .blocked-plan-price-wrap {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
      }

      #ban-overlay .blocked-plan-price {
        padding: 7px 10px;
        border-radius: 999px;
        background: #ede9fe;
        color: #5b21b6;
        font-weight: 900;
        white-space: nowrap;
        font-size: 13px;
      }

      #ban-overlay .blocked-plan-price-meta {
        display: inline-flex;
        align-items: center;
        justify-content: flex-end;
        gap: 6px;
        flex-wrap: wrap;
        font-size: 12px;
      }

      #ban-overlay .blocked-plan-old-price {
        color: #64748b;
        text-decoration: line-through;
        text-decoration-thickness: 1.5px;
      }

      #ban-overlay .blocked-plan-discount-badge {
        padding: 4px 8px;
        border-radius: 999px;
        background: rgba(79, 70, 229, 0.1);
        color: #4338ca;
        font-weight: 900;
      }

      #ban-overlay .blocked-contact-link {
        color: #4f46e5;
        font-weight: 900;
        text-decoration: none;
      }

      html.dark #ban-overlay .activation-user-id,
      body.dark #ban-overlay .activation-user-id,
      body.dark-theme #ban-overlay .activation-user-id,
      [data-theme="dark"] #ban-overlay .activation-user-id {
        background: rgba(129, 140, 248, 0.16);
        border-color: rgba(129, 140, 248, 0.28);
        color: #e0e7ff;
      }

      html.dark #ban-overlay .blocked-plan-card,
      body.dark #ban-overlay .blocked-plan-card,
      body.dark-theme #ban-overlay .blocked-plan-card,
      [data-theme="dark"] #ban-overlay .blocked-plan-card {
        background: rgba(129, 140, 248, 0.13);
        border-color: rgba(129, 140, 248, 0.25);
      }

      html.dark #ban-overlay .blocked-plan-title,
      body.dark #ban-overlay .blocked-plan-title,
      body.dark-theme #ban-overlay .blocked-plan-title,
      [data-theme="dark"] #ban-overlay .blocked-plan-title {
        color: #e0e7ff;
      }

      html.dark #ban-overlay .blocked-plan-desc,
      body.dark #ban-overlay .blocked-plan-desc,
      body.dark-theme #ban-overlay .blocked-plan-desc,
      [data-theme="dark"] #ban-overlay .blocked-plan-desc {
        color: #cbd5e1;
      }

      html.dark #ban-overlay .blocked-plan-price,
      body.dark #ban-overlay .blocked-plan-price,
      body.dark-theme #ban-overlay .blocked-plan-price,
      [data-theme="dark"] #ban-overlay .blocked-plan-price {
        background: rgba(109, 40, 217, 0.45);
        color: #f5f3ff;
      }

      html.dark #ban-overlay .blocked-plan-old-price,
      body.dark #ban-overlay .blocked-plan-old-price,
      body.dark-theme #ban-overlay .blocked-plan-old-price,
      [data-theme="dark"] #ban-overlay .blocked-plan-old-price {
        color: #cbd5e1;
      }

      html.dark #ban-overlay .blocked-plan-discount-badge,
      body.dark #ban-overlay .blocked-plan-discount-badge,
      body.dark-theme #ban-overlay .blocked-plan-discount-badge,
      [data-theme="dark"] #ban-overlay .blocked-plan-discount-badge {
        background: rgba(129, 140, 248, 0.18);
        color: #ede9fe;
      }
    `;
    document.head.appendChild(style);
  }

  if (!document.getElementById('user-id-wait-overlay')) {
    const waitOverlay = document.createElement('div');
    waitOverlay.id = 'user-id-wait-overlay';
    waitOverlay.className = 'agreement-overlay hidden';
    waitOverlay.innerHTML = `
      <div class="agreement-panel">
        <div class="agreement-badge">Проверка</div>
        <h2 class="agreement-title">Проверяем доступ...</h2>
        <p class="agreement-lead">Пожалуйста, подождите.</p>
      </div>
    `;
    document.body.appendChild(waitOverlay);
  }

  if (!document.getElementById('ban-overlay')) {
    const banOverlay = document.createElement('div');
    banOverlay.id = 'ban-overlay';
    banOverlay.className = 'agreement-overlay hidden';
    const blockedPlansHtml = (SUBSCRIPTION_PAYMENT_CONFIG?.plans || []).map((plan) => `
      <div class="blocked-plan-card">
        <div>
          <div class="blocked-plan-title">${escapeHtml(plan.title || 'Подписка')}</div>
          <div class="blocked-plan-desc">${escapeHtml(plan.description || 'Доступ к тестам')}</div>
        </div>
        ${renderSubscriptionPlanPrice(plan, { compact: true })}
      </div>
    `).join('');

    const adminText = escapeHtml(SUBSCRIPTION_PAYMENT_CONFIG?.adminUsername || DEFAULT_PREMIUM_ADMIN_USERNAME);
    const adminHref = normalizeAdminUsernameForUrl(SUBSCRIPTION_PAYMENT_CONFIG?.adminUsername || DEFAULT_PREMIUM_ADMIN_USERNAME);

    banOverlay.innerHTML = `
      <div class="agreement-panel">
        <div class="agreement-badge">Блокировка</div>
        <h2 class="agreement-title" data-role="activation-title">Ваш аккаунт заблокирован</h2>
        <p class="agreement-lead" data-role="activation-lead">Доступ к ботам для этого Telegram ID ограничен. Для разбана обратитесь к администратору: <a class="blocked-contact-link" href="https://t.me/${adminHref}" target="_blank" rel="noopener noreferrer">${adminText}</a>.</p>
        <div class="activation-user-id" data-role="activation-user-id">Telegram ID: недоступен</div>
        <div class="blocked-plan-list">${blockedPlansHtml}</div>
        <input id="premium-activation-key-input" class="premium-key-input" type="text" placeholder="Вставьте ключ активации" autocomplete="off" autocapitalize="off" spellcheck="false" />
        <p class="premium-note" data-role="premium-access-note">Введите ключ активации для нужного раздела. Доступ откроется только к оплаченному разделу.</p>
        <div class="agreement-actions">
          <button id="premium-activation-submit" class="main">Активировать ключ</button>
          <button id="premium-access-refresh" class="main secondary">Обновить ID</button>
        </div>
      </div>
    `;

    const submitBtn = banOverlay.querySelector('#premium-activation-submit');
    const refreshBtn = banOverlay.querySelector('#premium-access-refresh');
    const input = banOverlay.querySelector('#premium-activation-key-input');

    const submitActivation = async () => {
      if (!premiumActivationOverlayState) return;
      const noteNode = banOverlay.querySelector('[data-role="premium-access-note"]');
      const activationKey = String(input?.value || '').trim();
      const userId = premiumActivationOverlayState.userId;

      if (!userId) {
        if (noteNode) {
          noteNode.textContent = 'Не удалось определить Telegram ID. По всем вопросам: @SayfiddinovM · Sayfiddinov™.';
          noteNode.className = 'premium-note error';
        }
        return;
      }

      if (!activationKey) {
        if (noteNode) {
          noteNode.textContent = 'Введите ключ активации.';
          noteNode.className = 'premium-note error';
        }
        input?.focus();
        return;
      }

      submitBtn.disabled = true;
      refreshBtn.disabled = true;
      if (noteNode) {
        noteNode.textContent = 'Проверяем ключ…';
        noteNode.className = 'premium-note';
      }

      const verification = await verifyPremiumActivationToken(activationKey, userId);
      if (!verification.ok) {
        if (noteNode) {
          noteNode.textContent = verification.reason || 'Не удалось активировать доступ.';
          noteNode.className = 'premium-note error';
        }
        submitBtn.disabled = false;
        refreshBtn.disabled = false;
        return;
      }

      const activationRecord = grantPremiumAccessForUser(userId, {
        expiryDate: verification.parsed?.expiryDate,
        version: verification.parsed?.version,
        tokenPreview: verification.parsed?.cleanedToken,
        accessType: verification.parsed?.accessType
      });

      notifyPremiumActivationToTelegram({ userId, accessType: verification.parsed?.accessType });
      setCurrentPremiumUiStateFromAccessRecord(activationRecord);

      if (noteNode) {
        const openedSections = getNormalizedSectionsFromRecord(activationRecord).map(getSectionLabel).join(', ');
        noteNode.textContent = openedSections
          ? `Ключ принят. Открытые разделы: ${openedSections}.`
          : `Доступ успешно активирован: ${getPremiumAccessTypeLabel(verification.parsed?.accessType)}.`;
        noteNode.className = 'premium-note success';
      }

      window.setTimeout(() => {
        const targetSection = getDefaultSectionForAccess(verification.parsed?.accessType);
        hideBanOverlay();
        if (!hasCurrentPageForSection(targetSection) || isTestPage) {
          navigateToSectionHome(targetSection, { label: `Открываем доступный раздел: ${getSectionLabel(targetSection)}` });
          return;
        }
        bootstrapApplicationState();
      }, 350);
    };

    submitBtn?.addEventListener('click', submitActivation);
    refreshBtn?.addEventListener('click', () => {
      hideBanOverlay();
      bootstrapApplicationState();
    });
    input?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        submitActivation();
      }
    });

    document.body.appendChild(banOverlay);
  }
}

function hasBlockingSurfaceOpen() {
  const ids = [
    'agreement-overlay',
    'identity-overlay',
    'user-id-wait-overlay',
    'ban-overlay',
    'history-modal',
    'study-modal',
    'app-menu-overlay',
    'resume-session-overlay',
    'premium-activation-modal'
  ];

  return ids.some((id) => {
    const element = document.getElementById(id);
    return element && !element.classList.contains('hidden');
  });
}

function showUserIdWaitOverlay() {
  initBanUi();
  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  document.getElementById('user-id-wait-overlay')?.classList.remove('hidden');
}

function hideUserIdWaitOverlay() {
  const overlay = document.getElementById('user-id-wait-overlay');
  overlay?.classList.add('hidden');

  if (!hasBlockingSurfaceOpen()) {
    document.body.classList.remove('agreement-page-locked');
    document.body.classList.remove('app-surface-open');
  }
}

function applyPremiumAccessOverlayContent(accessStatus = {}) {
  premiumActivationOverlayState = accessStatus || null;

  const overlay = document.getElementById('ban-overlay');
  if (!overlay) return;

  const titleNode = overlay.querySelector('[data-role="activation-title"]');
  const userIdNode = overlay.querySelector('[data-role="activation-user-id"]');
  const leadNode = overlay.querySelector('[data-role="activation-lead"]');
  const noteNode = overlay.querySelector('[data-role="premium-access-note"]');
  const submitBtn = overlay.querySelector('#premium-activation-submit');
  const input = overlay.querySelector('#premium-activation-key-input');
  const normalizedUserId = normalizeTelegramUserId(accessStatus?.userId);

  if (titleNode) {
    titleNode.textContent = accessStatus?.sectionDenied ? 'Нет доступа к разделу' : 'Ваш аккаунт заблокирован';
  }

  if (userIdNode) {
    userIdNode.textContent = normalizedUserId
      ? `Ваш Telegram ID: ${normalizedUserId}`
      : 'Telegram ID: недоступен';
  }

  if (leadNode) {
    const admin = SUBSCRIPTION_PAYMENT_CONFIG?.adminUsername || DEFAULT_PREMIUM_ADMIN_USERNAME;
    const adminUrl = normalizeAdminUsernameForUrl(admin);
    if (!normalizedUserId) {
      leadNode.innerHTML = 'Telegram ID пока не определён. Откройте приложение через Telegram или нажмите «Обновить ID».';
    } else if (accessStatus?.sectionDenied) {
      const availableLabels = Array.isArray(accessStatus.availableSections) && accessStatus.availableSections.length
        ? accessStatus.availableSections.map(getSectionLabel).join(', ')
        : 'нет доступных разделов';
      leadNode.innerHTML = `${escapeHtml(accessStatus.reason || getAccessDeniedTextForSection(accessStatus.targetSection))}<br><span style="display:inline-block;margin-top:8px;font-weight:800;">Доступно сейчас: ${escapeHtml(availableLabels)}.</span>`;
    } else {
      leadNode.innerHTML = `Доступ к ботам для этого Telegram ID ограничен. Для разбана обратитесь к администратору: <a class="blocked-contact-link" href="https://t.me/${adminUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(admin)}</a>.`;
    }
  }

  if (noteNode) {
    noteNode.textContent = normalizedUserId
      ? 'Введите ключ активации для нужного раздела. Доступ откроется только к оплаченному разделу.'
      : 'Без Telegram ID невозможно проверить блокировку и активировать ключ.';
    noteNode.className = 'premium-note';
  }

  if (submitBtn) {
    submitBtn.disabled = !normalizedUserId;
  }

  if (input) {
    input.value = '';
    input.disabled = !normalizedUserId;
  }
}

function showBanOverlay(accessStatus = {}) {
  initBanUi();
  applyPremiumAccessOverlayContent(accessStatus);
  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  const overlay = document.getElementById('ban-overlay');
  overlay?.classList.remove('hidden');
  window.setTimeout(() => overlay?.querySelector('#premium-activation-key-input')?.focus(), 50);
}

function hideBanOverlay() {
  premiumActivationOverlayState = null;
  const overlay = document.getElementById('ban-overlay');
  overlay?.classList.add('hidden');

  if (!hasBlockingSurfaceOpen()) {
    document.body.classList.remove('agreement-page-locked');
    document.body.classList.remove('app-surface-open');
  }
}

function normalizeAccessUsersPayload(payload, listType = 'banned') {
  const users = {};
  const incognitoUserIds = new Set();

  const markIncognitoUser = (rawUserId, rawRecord = {}) => {
    const userId = normalizeTelegramUserId(rawUserId || rawRecord?.userId || rawRecord?.id || rawRecord?.telegramId);
    if (!userId) return;
    incognitoUserIds.add(userId);
    if (users[userId]) users[userId].incognitoAllowed = true;
  };

  const addUser = (rawUserId, rawRecord = {}) => {
    const userId = normalizeTelegramUserId(rawUserId || rawRecord?.userId || rawRecord?.id || rawRecord?.telegramId);
    if (!userId) return;

    const activeValue = rawRecord?.active ?? rawRecord?.enabled ?? rawRecord?.blocked ?? true;
    const isActive = activeValue !== false && activeValue !== 'false' && activeValue !== 0 && activeValue !== '0';
    if (!isActive) return;

    const accessType = normalizePremiumAccessType(rawRecord?.accessType || rawRecord?.scope || rawRecord?.section || rawRecord?.plan || PREMIUM_ACCESS_TYPES.COMBO);
    const incognitoAllowed = incognitoUserIds.has(userId)
      || rawRecord?.incognito === true
      || rawRecord?.incognitoEnabled === true
      || rawRecord?.allowIncognito === true
      || rawRecord?.incognitoAccess === true;

    users[userId] = {
      userId,
      accessType,
      sections: Array.isArray(rawRecord?.sections) && rawRecord.sections.length
        ? rawRecord.sections.map((item) => String(item || '').trim().toLowerCase()).filter(Boolean)
        : getSectionsForAccessType(accessType),
      reason: String(rawRecord?.reason || rawRecord?.note || ''),
      source: listType,
      incognitoAllowed
    };
  };

  if (Array.isArray(payload)) {
    payload.forEach((item) => {
      if (typeof item === 'object' && item !== null) addUser(item.userId || item.id || item.telegramId, item);
      else addUser(item, {});
    });
  } else if (payload && typeof payload === 'object') {
    if (listType === 'premium') {
      const incognitoArrays = [
        payload.incognitoUserIds,
        payload.incognitoUsers,
        payload.premiumIncognitoUserIds,
        payload.premiumIncognitoUsers
      ];

      incognitoArrays.forEach((arr) => {
        if (!Array.isArray(arr)) return;
        arr.forEach((item) => {
          if (typeof item === 'object' && item !== null) markIncognitoUser(item.userId || item.id || item.telegramId, item);
          else markIncognitoUser(item, {});
        });
      });
    }

    const idArrays = [
      payload.userIds,
      payload.usersIds,
      payload.telegramIds,
      payload.bannedUserIds,
      payload.bannedUsers,
      payload.premiumUserIds,
      payload.premiumUsers
    ];

    idArrays.forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item) => {
        if (typeof item === 'object' && item !== null) addUser(item.userId || item.id || item.telegramId, item);
        else addUser(item, {});
      });
    });

    if (payload.users && typeof payload.users === 'object' && !Array.isArray(payload.users)) {
      Object.entries(payload.users).forEach(([userId, record]) => addUser(userId, record || {}));
    }
  }

  return { users };
}

async function loadAccessUsersList(path, listType = 'banned') {
  const url = `${path}?v=${encodeURIComponent(BANNED_USERS_CACHE_BUSTER)}&t=${Date.now()}`;
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) return normalizeAccessUsersPayload(null, listType);
    const payload = await response.json();
    return normalizeAccessUsersPayload(payload, listType);
  } catch (error) {
    return normalizeAccessUsersPayload(null, listType);
  }
}

function getCachedAccessUsersList(path, listType = 'banned') {
  const now = Date.now();
  if (listType === 'premium') {
    if (premiumUsersListPromise && now - premiumUsersListFetchedAt < BANNED_USERS_FETCH_TTL_MS) return premiumUsersListPromise;
    premiumUsersListFetchedAt = now;
    premiumUsersListPromise = loadAccessUsersList(path, listType);
    return premiumUsersListPromise;
  }

  if (bannedUsersListPromise && now - bannedUsersListFetchedAt < BANNED_USERS_FETCH_TTL_MS) return bannedUsersListPromise;
  bannedUsersListFetchedAt = now;
  bannedUsersListPromise = loadAccessUsersList(path, listType);
  return bannedUsersListPromise;
}

function accessRecordAllowsSection(record, sectionKey = CURRENT_QUIZ_SECTION) {
  if (!record) return false;
  const section = String(sectionKey || CURRENT_QUIZ_SECTION || 'micro').trim().toLowerCase();
  const sections = Array.isArray(record.sections) && record.sections.length
    ? record.sections.map((item) => String(item || '').trim().toLowerCase()).filter(Boolean)
    : getSectionsForAccessType(record.accessType);
  return sections.includes(section) || hasSectionAccess(record.accessType, section);
}

async function getCurrentBanStatus(sectionKey = CURRENT_QUIZ_SECTION) {
  const requestedSection = normalizeSectionKey(sectionKey);
  const telegramMeta = await resolveTelegramUserMetaForBanCheck();
  const normalizedUserId = normalizeTelegramUserId(telegramMeta?.userId);
  const username = normalizeTelegramUsername(telegramMeta?.username);

  let baseStatus = {
    blocked: false,
    sectionDenied: false,
    userId: normalizedUserId,
    username,
    targetSection: requestedSection,
    targetSectionLabel: getSectionLabel(requestedSection),
    accessType: PREMIUM_ACCESS_TYPES.COMBO,
    availableSections: [],
    suggestedSection: 'micro',
    premium: false,
    premiumFromFile: false,
    premiumFromActivation: false,
    incognitoAvailable: false
  };

  if (!normalizedUserId) {
    if (isBrowserAdminAuthorized()) {
      return {
        ...baseStatus,
        premium: true,
        accessType: PREMIUM_ACCESS_TYPES.COMBO,
        availableSections: ['micro', 'marketing'],
        suggestedSection: 'micro',
        browserAdmin: true
      };
    }

    return baseStatus;
  }

  const storedRecord = getStoredPremiumAccessRecordForUser(normalizedUserId);
  let effectivePremiumRecord = storedRecord || null;

  const premiumList = await getCachedAccessUsersList(PREMIUM_USERS_JSON_PATH, 'premium');
  const premiumRecord = premiumList.users[normalizedUserId];
  if (!effectivePremiumRecord && premiumRecord) {
    effectivePremiumRecord = premiumRecord;
  }

  const combinedPremiumSections = [...new Set([
    ...getNormalizedSectionsFromRecord(storedRecord),
    ...getNormalizedSectionsFromRecord(premiumRecord)
  ].map((item) => normalizeSectionKey(item)).filter((item) => QUIZ_SECTION_CONFIGS[item]))];

  if (combinedPremiumSections.length) {
    baseStatus = {
      ...baseStatus,
      premium: true,
      premiumFromFile: !!premiumRecord,
      premiumFromActivation: !!storedRecord,
      incognitoAvailable: !!premiumRecord?.incognitoAllowed,
      availableSections: combinedPremiumSections,
      accessType: getAccessTypeForSections(combinedPremiumSections),
      suggestedSection: getDefaultSectionForAccess(combinedPremiumSections)
    };
  }

  if (accessRecordAllowsSection(storedRecord, requestedSection)) {
    const sections = getNormalizedSectionsFromRecord(storedRecord);
    return {
      ...baseStatus,
      accessType: storedRecord?.accessType || PREMIUM_ACCESS_TYPES.COMBO,
      availableSections: sections.length ? sections : getSectionsForAccessType(storedRecord?.accessType),
      suggestedSection: getDefaultSectionForAccess(sections.length ? sections : storedRecord?.accessType),
      premium: true,
      premiumFromFile: !!premiumRecord,
      premiumFromActivation: true,
      incognitoAvailable: !!premiumRecord?.incognitoAllowed
    };
  }

  if (accessRecordAllowsSection(premiumRecord, requestedSection)) {
    const sections = getNormalizedSectionsFromRecord(premiumRecord);
    return {
      ...baseStatus,
      accessType: premiumRecord.accessType || PREMIUM_ACCESS_TYPES.COMBO,
      availableSections: sections.length ? sections : getSectionsForAccessType(premiumRecord.accessType),
      suggestedSection: getDefaultSectionForAccess(sections.length ? sections : premiumRecord.accessType),
      premium: true,
      premiumFromFile: true,
      premiumFromActivation: !!storedRecord,
      incognitoAvailable: !!premiumRecord?.incognitoAllowed
    };
  }

  const bannedList = await getCachedAccessUsersList(BANNED_USERS_JSON_PATH, 'banned');
  const bannedRecord = bannedList.users[normalizedUserId];
  if (!bannedRecord) return baseStatus;

  const premiumSections = getNormalizedSectionsFromRecord(effectivePremiumRecord);
  const hasAnyPremiumAccess = premiumSections.length > 0;
  const suggestedSection = hasAnyPremiumAccess ? getDefaultSectionForAccess(premiumSections) : '';

  return {
    ...baseStatus,
    blocked: true,
    sectionDenied: hasAnyPremiumAccess,
    reason: hasAnyPremiumAccess
      ? getAccessDeniedTextForSection(requestedSection)
      : (bannedRecord.reason || 'Аккаунт заблокирован администрацией.'),
    accessType: effectivePremiumRecord?.accessType || PREMIUM_ACCESS_TYPES.COMBO,
    availableSections: premiumSections,
    suggestedSection,
    premium: hasAnyPremiumAccess,
    premiumFromFile: !!premiumRecord,
    premiumFromActivation: !!storedRecord,
    incognitoAvailable: !!premiumRecord?.incognitoAllowed
  };
}

async function resolveTelegramUserMetaForBanCheck() {
  showUserIdWaitOverlay();

  const startedAt = Date.now();
  const maxWaitMs = 2200;

  while ((Date.now() - startedAt) < maxWaitMs) {
    const liveMeta = extractTelegramWebAppUserMeta(window.Telegram?.WebApp?.initDataUnsafe?.user);
    if (normalizeTelegramUserId(liveMeta?.userId)) {
      hideUserIdWaitOverlay();
      return saveTelegramUserMeta(liveMeta);
    }

    try {
      const webApp = await loadTelegramWebAppScript().catch(() => null);
      if (webApp && typeof webApp.ready === 'function') {
        try {
          webApp.ready();
        } catch {
          // nothing
        }
      }

      const fetchedMeta = extractTelegramWebAppUserMeta(webApp?.initDataUnsafe?.user);
      if (normalizeTelegramUserId(fetchedMeta?.userId)) {
        hideUserIdWaitOverlay();
        return saveTelegramUserMeta(fetchedMeta);
      }
    } catch {
      // nothing
    }

    await new Promise((resolve) => window.setTimeout(resolve, 350));
  }

  hideUserIdWaitOverlay();
  return extractTelegramWebAppUserMeta(window.Telegram?.WebApp?.initDataUnsafe?.user);
}

function getTelegramWebAppUserDisplayName(user) {
  if (!user || typeof user !== 'object') return '';

  const fullName = normalizeUserDisplayName([user.first_name, user.last_name].filter(Boolean).join(' '));
  if (fullName) return fullName;

  if (user.username) {
    return normalizeUserDisplayName(`@${String(user.username).replace(/^@+/, '')}`);
  }

  return '';
}

function ensureUserNameBadgeStyle() {
  if (document.getElementById(USER_NAME_BADGE_STYLE_ID) || !document.head) return;

  const style = document.createElement('style');
  style.id = USER_NAME_BADGE_STYLE_ID;
  style.textContent = `
    #${USER_NAME_BADGE_ID} {
      position: fixed;
      left: auto;
      right: 12px;
      top: max(12px, env(safe-area-inset-top, 0px));
      bottom: auto;
      z-index: 8;
      pointer-events: auto;
      display: inline-flex;
      align-items: flex-start;
      gap: 8px;
      box-sizing: border-box;
      max-width: min(54vw, 250px);
      padding: 8px 10px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.97);
      border: 1px solid rgba(99, 102, 241, 0.16);
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.12);
      backdrop-filter: blur(10px);
      color: #111827;
      font-size: 12px;
      line-height: 1.15;
      opacity: 1;
      transition: box-shadow 0.18s ease, background 0.18s ease, border-color 0.18s ease;
    }

    #${USER_NAME_BADGE_ID}.hidden {
      display: none;
    }

    #${USER_NAME_BADGE_ID}.picker-open {
      z-index: 120;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-label {
      flex: 0 0 auto;
      margin-top: 2px;
      font-weight: 700;
      color: #4f46e5;
      white-space: nowrap;
      font-size: 12px;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-content {
      min-width: 0;
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-name-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker {
      flex: 0 0 auto;
      font-size: 18px;
      line-height: 1;
      filter: drop-shadow(0 2px 4px rgba(79, 70, 229, 0.18));
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-value {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
      color: #111827;
      font-size: 12px;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-subtitle {
      font-size: 11px;
      line-height: 1.35;
      color: #6b7280;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action {
      flex: 0 0 auto;
      width: 34px;
      height: 34px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(99, 102, 241, 0.18);
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(238, 242, 255, 0.98), rgba(224, 231, 255, 0.94));
      color: #4338ca;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(79, 70, 229, 0.12);
      font-size: 18px;
      line-height: 1;
      transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action:hover,
    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action:focus-visible {
      transform: translateY(-1px);
      box-shadow: 0 12px 24px rgba(79, 70, 229, 0.18);
      background: linear-gradient(135deg, rgba(224, 231, 255, 0.98), rgba(199, 210, 254, 0.96));
      outline: none;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-panel {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      display: none;
      width: 184px;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
      padding: 10px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 1);
      border: 1px solid rgba(99, 102, 241, 0.14);
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
      backdrop-filter: blur(14px);
      z-index: 2;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-panel.open {
      display: grid;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-option {
      width: 100%;
      aspect-ratio: 1 / 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(99, 102, 241, 0.12);
      border-radius: 12px;
      background: #ffffff;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-option:hover,
    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-option:focus-visible {
      transform: translateY(-1px);
      border-color: rgba(79, 70, 229, 0.32);
      box-shadow: 0 10px 22px rgba(79, 70, 229, 0.14);
      outline: none;
    }

    #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-option.active {
      border-color: rgba(79, 70, 229, 0.48);
      box-shadow: inset 0 0 0 1px rgba(79, 70, 229, 0.2), 0 10px 22px rgba(79, 70, 229, 0.14);
      background: linear-gradient(135deg, rgba(238, 242, 255, 0.98), rgba(224, 231, 255, 0.96));
    }

    #identity-overlay .identity-panel {
      width: min(92vw, 520px);
    }

    #identity-overlay .identity-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 12px;
      text-align: left;
    }

    #identity-overlay .identity-field label {
      font-size: 14px;
      font-weight: 700;
      color: #1f2937;
    }

    #identity-overlay .identity-field input {
      width: 100%;
      box-sizing: border-box;
      font-size: 16px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid #d1d5db;
      color: #111827;
      background: #ffffff;
    }

    #identity-overlay .identity-help {
      margin-top: 10px;
      font-size: 13px;
      line-height: 1.45;
      color: #6b7280;
    }

    @media (max-width: 640px) {
      #${USER_NAME_BADGE_ID} {
        left: auto;
        right: 10px;
        top: max(10px, env(safe-area-inset-top, 0px));
        bottom: auto;
        width: auto;
        max-width: min(58vw, 220px);
        padding: 7px 9px;
        gap: 7px;
        font-size: 11px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-label {
        margin-top: 1px;
        font-size: 11px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-name-row {
        gap: 6px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-value {
        white-space: nowrap;
        font-size: 11px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-subtitle {
        font-size: 10px;
        line-height: 1.2;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        font-size: 17px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-sticker-panel {
        width: min(188px, calc(100vw - 24px));
      }
    }

    @media (max-width: 380px) {
      #${USER_NAME_BADGE_ID} {
        left: auto;
        right: 8px;
        max-width: min(60vw, 196px);
        padding: 7px 8px;
        gap: 6px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-label,
      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-value {
        font-size: 10.5px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-subtitle {
        font-size: 9.5px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action {
        width: 30px;
        height: 30px;
        font-size: 16px;
      }
    }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-label,
      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-value {
        font-size: 10.5px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-subtitle {
        font-size: 9.5px;
      }

      #${USER_NAME_BADGE_ID} .quiz-user-name-badge-action {
        width: 28px;
        height: 28px;
        font-size: 15px;
      }
    }
  `;

  document.head.appendChild(style);
}

function normalizePremiumStickerStatus(value) {
  const normalized = String(value || '').trim();
  const matched = PREMIUM_STICKER_OPTIONS.find((option) => option.value === normalized);
  return matched ? matched.value : PREMIUM_STICKER_DEFAULT_STATUS;
}

function getStoredPremiumStickerStatus() {
  try {
    return normalizePremiumStickerStatus(localStorage.getItem(PREMIUM_STICKER_STATUS_KEY));
  } catch {
    return normalizePremiumStickerStatus('');
  }
}

function saveStoredPremiumStickerStatus(value) {
  const normalized = normalizePremiumStickerStatus(value);
  try {
    localStorage.setItem(PREMIUM_STICKER_STATUS_KEY, normalized);
  } catch {
    // ничего
  }
  return normalized;
}

function closePremiumStickerPicker() {
  const badge = document.getElementById(USER_NAME_BADGE_ID);
  if (!badge) return;

  const panel = badge.querySelector('.quiz-user-name-badge-sticker-panel');
  const button = badge.querySelector('.quiz-user-name-badge-action');
  if (panel) {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }
  badge.classList.remove('picker-open');
  if (button) {
    button.setAttribute('aria-expanded', 'false');
  }
}

function togglePremiumStickerPicker(forceState = null) {
  const badge = ensureUserNameBadge();
  if (!badge) return;

  const panel = badge.querySelector('.quiz-user-name-badge-sticker-panel');
  const button = badge.querySelector('.quiz-user-name-badge-action');
  if (!panel || !button) return;

  const nextState = typeof forceState === 'boolean' ? forceState : !panel.classList.contains('open');
  panel.classList.toggle('open', nextState);
  panel.setAttribute('aria-hidden', nextState ? 'false' : 'true');
  badge.classList.toggle('picker-open', nextState);
  button.setAttribute('aria-expanded', nextState ? 'true' : 'false');
}

function bindPremiumStickerPickerEvents(badge) {
  if (!badge || badge.dataset.stickerPickerBound === '1') return;

  const button = badge.querySelector('.quiz-user-name-badge-action');
  const optionButtons = Array.from(badge.querySelectorAll('.quiz-user-name-badge-sticker-option'));

  if (button) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      togglePremiumStickerPicker();
    });
  }

  optionButtons.forEach((optionButton) => {
    optionButton.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const selectedSticker = optionButton.dataset.sticker || '';
      saveStoredPremiumStickerStatus(selectedSticker);
      renderUserNameBadge();
      closePremiumStickerPicker();
    });
  });

  if (!document.body.dataset.quizPremiumStickerPickerBound) {
    document.addEventListener('click', (event) => {
      const currentBadge = document.getElementById(USER_NAME_BADGE_ID);
      if (!currentBadge) return;
      if (currentBadge.contains(event.target)) return;
      closePremiumStickerPicker();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closePremiumStickerPicker();
      }
    });

    document.body.dataset.quizPremiumStickerPickerBound = '1';
  }

  badge.dataset.stickerPickerBound = '1';
}

function ensureUserNameBadge() {
  ensureUserNameBadgeStyle();
  if (!document.body) return null;

  let badge = document.getElementById(USER_NAME_BADGE_ID);
  if (badge) return badge;

  const stickerOptionsMarkup = PREMIUM_STICKER_OPTIONS.map((option) => {
    const value = option?.value || '';
    const label = option?.label || value;
    return `<button type="button" class="quiz-user-name-badge-sticker-option" data-sticker="${value}" title="${label}" aria-label="${label}">${value}</button>`;
  }).join('');

  badge = document.createElement('div');
  badge.id = USER_NAME_BADGE_ID;
  badge.className = 'hidden';
  badge.innerHTML = `
    <span class="quiz-user-name-badge-label">Имя</span>
    <span class="quiz-user-name-badge-content">
      <span class="quiz-user-name-badge-name-row">
        <span class="quiz-user-name-badge-value"></span>
      </span>
      <span class="quiz-user-name-badge-subtitle"></span>
    </span>
    <button type="button" class="quiz-user-name-badge-action" aria-label="Изменить стикер-статус" title="Изменить стикер-статус" aria-expanded="false"></button>
    <div class="quiz-user-name-badge-sticker-panel" aria-hidden="true">${stickerOptionsMarkup}</div>
  `;

  document.body.appendChild(badge);
  bindPremiumStickerPickerEvents(badge);
  return badge;
}

function renderUserNameBadge() {
  const badge = ensureUserNameBadge();
  if (!badge) return;

  const valueEl = badge.querySelector('.quiz-user-name-badge-value');
  const subtitleEl = badge.querySelector('.quiz-user-name-badge-subtitle');
  const stickerEl = badge.querySelector('.quiz-user-name-badge-sticker');
  const actionButton = badge.querySelector('.quiz-user-name-badge-action');
  const optionButtons = Array.from(badge.querySelectorAll('.quiz-user-name-badge-sticker-option'));
  const currentName = getStoredUserName();
  const isPremium = isCurrentUserPremium();
  const currentSticker = isPremium ? getStoredPremiumStickerStatus() : '';

  if (valueEl) {
    valueEl.textContent = currentName || '—';
  }
  if (subtitleEl) {
    subtitleEl.textContent = isPremium ? USER_NAME_BADGE_PREMIUM_SUBTITLE : USER_NAME_BADGE_TEMPORARY_SUBTITLE;
  }
  if (stickerEl) {
    stickerEl.textContent = currentSticker;
  }
  if (actionButton) {
    actionButton.textContent = currentSticker;
    actionButton.classList.toggle('hidden', !isPremium);
    actionButton.setAttribute('aria-hidden', isPremium ? 'false' : 'true');
    actionButton.tabIndex = isPremium ? 0 : -1;
  }

  optionButtons.forEach((button) => {
    const isActive = isPremium && button.dataset.sticker === currentSticker;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  badge.classList.toggle('premium-user', isPremium);
  badge.classList.toggle('temporary-user', !isPremium);
  badge.classList.toggle('hidden', !currentName);
}

function loadTelegramWebAppScript() {
  if (window.Telegram?.WebApp) {
    return Promise.resolve(window.Telegram.WebApp);
  }

  if (telegramWebAppScriptPromise) {
    return telegramWebAppScriptPromise;
  }

  telegramWebAppScriptPromise = new Promise((resolve, reject) => {
    const existingScript = Array.from(document.scripts || []).find((item) => item.src && item.src.includes('telegram-web-app.js'));
    if (existingScript) {
      if (window.Telegram?.WebApp) {
        resolve(window.Telegram.WebApp);
        return;
      }
      existingScript.addEventListener('load', () => resolve(window.Telegram?.WebApp || null), { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Telegram WebApp script load failed')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = TELEGRAM_WEBAPP_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(window.Telegram?.WebApp || null);
    script.onerror = () => reject(new Error('Telegram WebApp script load failed'));

    if (document.head) {
      document.head.appendChild(script);
    } else if (document.body) {
      document.body.appendChild(script);
    } else {
      reject(new Error('Document is not ready for script injection'));
    }
  });

  return telegramWebAppScriptPromise;
}

async function captureTelegramWebAppUserMeta() {
  const cached = getCurrentTelegramUserMeta();
  if (cached.userId || cached.username) {
    return cached;
  }

  try {
    const webApp = await Promise.race([
      loadTelegramWebAppScript(),
      new Promise((resolve) => window.setTimeout(() => resolve(null), 1600))
    ]);

    if (!webApp) return getStoredTelegramUserMeta();

    if (typeof webApp.ready === 'function') {
      try {
        webApp.ready();
      } catch {
        // ничего
      }
    }

    const meta = extractTelegramWebAppUserMeta(webApp.initDataUnsafe?.user);
    if (!meta.userId && !meta.username) {
      return getStoredTelegramUserMeta();
    }

    return saveTelegramUserMeta(meta);
  } catch {
    return getStoredTelegramUserMeta();
  }
}

async function tryResolveUserNameFromTelegramWebApp() {
  if (getStoredUserName()) {
    return getStoredUserName();
  }

  try {
    const webApp = await Promise.race([
      loadTelegramWebAppScript(),
      new Promise((resolve) => window.setTimeout(() => resolve(null), 1600))
    ]);

    if (!webApp) return '';

    if (typeof webApp.ready === 'function') {
      try {
        webApp.ready();
      } catch {
        // ничего
      }
    }

    const telegramUser = webApp.initDataUnsafe?.user;
    saveTelegramUserMeta(extractTelegramWebAppUserMeta(telegramUser));
    const resolvedName = getTelegramWebAppUserDisplayName(telegramUser);
    if (!resolvedName) return '';

    return saveUserName(resolvedName, 'telegram_webapp');
  } catch (error) {
    console.warn('Не удалось получить имя из Telegram WebApp:', error);
    return '';
  }
}

function initIdentityUi() {
  if (identityUiReady) return;
  identityUiReady = true;

  ensureUserNameBadgeStyle();
  renderUserNameBadge();

  if (!document.body) return;

  const overlay = document.createElement('div');
  overlay.id = 'identity-overlay';
  overlay.className = 'agreement-overlay hidden';
  overlay.innerHTML = `
    <div class="agreement-panel identity-panel">
      <div class="agreement-badge">Имя</div>
      <h2 class="agreement-title">Введите имя для продолжения</h2>
      <p id="identity-overlay-message" class="agreement-lead">Если сайт открыт вне Telegram, доступ разрешён только администратору.</p>

      <div class="identity-field">
        <label for="identity-name-input">Имя</label>
        <input id="identity-name-input" type="text" maxlength="80" autocomplete="name" placeholder="Например: Sayfiddinov" />
      </div>

      <div class="agreement-actions">
        <button id="identity-continue" class="main">Продолжить</button>
      </div>

    </div>
  `;

  document.body.appendChild(overlay);

  const input = overlay.querySelector('#identity-name-input');
  const button = overlay.querySelector('#identity-continue');

  const setIdentityOverlayMessage = (message = '') => {
    const messageNode = overlay.querySelector('#identity-overlay-message');
    if (messageNode) {
      messageNode.textContent = message || 'Если сайт открыт вне Telegram, доступ разрешён только администратору.';
    }
  };

  const submitIdentity = () => {
    const enteredName = normalizeUserDisplayName(input?.value || '');
    if (!enteredName) {
      setIdentityOverlayMessage('Введите имя для продолжения.');
      input?.focus();
      return;
    }

    const hasTelegramIdentity = hasResolvedTelegramIdentity();
    if (!hasTelegramIdentity) {
      if (!isBrowserAdminLoginName(enteredName)) {
        setBrowserAdminAuthorized(false);
        setIdentityOverlayMessage('Без Telegram ID вход из обычного браузера разрешён только администратору Sayfiddinov. Пользователи должны открывать сайт через Telegram.');
        if (input) {
          input.value = '';
          input.focus();
        }
        return;
      }

      setBrowserAdminAuthorized(true);
      saveUserName(BROWSER_ADMIN_LOGIN_NAME, 'browser_admin');
    } else {
      setBrowserAdminAuthorized(false);
      saveUserName(enteredName, 'manual');
    }

    hideIdentityOverlay();
    bootstrapApplicationState();
  };

  button?.addEventListener('click', submitIdentity);
  input?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitIdentity();
    }
  });
}

function showIdentityOverlay(message = '') {
  initIdentityUi();

  const overlay = document.getElementById('identity-overlay');
  const input = document.getElementById('identity-name-input');
  const messageNode = document.getElementById('identity-overlay-message');

  if (!overlay) return;

  if (messageNode) {
    messageNode.textContent = message || 'Если сайт открыт вне Telegram, доступ разрешён только администратору.';
  }

  if (input && !input.value.trim()) {
    input.value = hasResolvedTelegramIdentity() ? getStoredUserName() : '';
  }

  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  overlay.classList.remove('hidden');

  window.setTimeout(() => {
    input?.focus();
    input?.select();
  }, 40);
}

function hideIdentityOverlay() {
  const overlay = document.getElementById('identity-overlay');
  overlay?.classList.add('hidden');

  const agreementOverlay = document.getElementById('agreement-overlay');
  const agreementVisible = agreementOverlay && !agreementOverlay.classList.contains('hidden');

  if (!agreementVisible) {
    document.body.classList.remove('agreement-page-locked');
    document.body.classList.remove('app-surface-open');
  }
}


async function bootstrapApplicationState() {
  if (bootstrapInProgress) return false;
  bootstrapInProgress = true;

  try {
    renderUserNameBadge();

    const accessStatus = await getCurrentBanStatus();
    setCurrentPremiumUiStateFromAccessStatus(accessStatus);
    if (accessStatus.blocked) {
      hideUserIdWaitOverlay();
      hideAgreementOverlay();
      hideIdentityOverlay();
      if (!accessStatus.premium) {
        void notifyTelegramAboutBlockedSiteEntry(accessStatus);
      }
      if (accessStatus.sectionDenied && accessStatus.suggestedSection && !hasCurrentPageForSection(accessStatus.suggestedSection) && !isTestPage) {
        navigateToSectionHome(accessStatus.suggestedSection, {
          label: `Открываем доступный раздел: ${getSectionLabel(accessStatus.suggestedSection)}`
        });
        return false;
      }
      showBanOverlay(accessStatus);
      return false;
    }

    hideUserIdWaitOverlay();
    hideBanOverlay();

    if (!isAgreementAccepted()) {
      hideIdentityOverlay();
      showAgreementOverlay();
      if (localStorage.getItem(AGREEMENT_STATUS_KEY) === 'declined') {
        showAgreementDeclinedState();
      }
      return false;
    }

    hideAgreementOverlay();
    captureTelegramWebAppUserMeta();

    let currentName = getStoredUserName();
    if (!currentName) {
      currentName = await tryResolveUserNameFromTelegramWebApp();
    }

    const hasTelegramIdentity = hasResolvedTelegramIdentity();
    if (!hasTelegramIdentity) {
      if (!isBrowserAdminAuthorized()) {
        showIdentityOverlay('Откройте сайт через Telegram. В обычном браузере доступ разрешён только администратору Sayfiddinov.');
        return false;
      }

      currentName = saveUserName(BROWSER_ADMIN_LOGIN_NAME, 'browser_admin');
    }

    if (!currentName) {
      showIdentityOverlay('Введите имя для продолжения.');
      return false;
    }

    hideIdentityOverlay();
    renderUserNameBadge();

    if (accessStatus?.premiumFromFile && accessStatus?.userId && !hasSeenAutoPremiumWelcome(accessStatus.userId)) {
      markAutoPremiumWelcomeSeen(accessStatus.userId);
      showAutoPremiumWelcomeNotice(accessStatus);
      void notifyTelegramAboutAutoPremiumWelcome(accessStatus);
    }

    if (!isTestPage) {
      syncPremiumIncognitoToggleVisibility();
      if (accessStatus?.incognitoAvailable) {
        schedulePremiumIncognitoHint();
      } else {
        removePremiumIncognitoHint();
      }
      void notifyTelegramAboutSiteEntry();
    }

    const resumableSnapshot = getResumableSessionSnapshot();
    if (resumableSnapshot) {
      const shouldResumeImmediately = isTestPage && consumeResumeSessionRequest(resumableSnapshot);
      if (shouldResumeImmediately) {
        if (!testBootstrapCompleted) {
          testBootstrapCompleted = true;
          attachSuspiciousActivityTracking();
          restoreSessionFromSnapshot(resumableSnapshot);
        }
        return true;
      }

      const action = await promptResumeSession(resumableSnapshot);
      if (action === 'continue') {
        if (isTestPage) {
          if (!testBootstrapCompleted) {
            testBootstrapCompleted = true;
            attachSuspiciousActivityTracking();
            restoreSessionFromSnapshot(resumableSnapshot);
          }
          return true;
        }

        setResumeSessionRequest(resumableSnapshot);
        navigateWithLoader(getQuizTestPagePath(), { label: 'Восстанавливаем тест' });
        return false;
      }

      await persistClosedResumableSnapshot(resumableSnapshot);
    }

    if (isTestPage && !testBootstrapCompleted) {
      testBootstrapCompleted = true;
      attachSuspiciousActivityTracking();
      startTest();
    }

    if (!isTestPage) {
      scheduleMarketingMenuHint();
    }

    return true;
  } finally {
    bootstrapInProgress = false;
  }
}


function getSourceQuestionNumber(themeFile, sourceIndex) {
  const zeroBasedIndex = Number(sourceIndex);
  if (!Number.isInteger(zeroBasedIndex) || zeroBasedIndex < 0) return null;

  const fileName = String(themeFile || '');
  const rangeMatch = fileName.match(/^(\d+)-(\d+)\.json$/i);
  if (rangeMatch) {
    return Number(rangeMatch[1]) + zeroBasedIndex;
  }

  const macroRangeMatch = fileName.match(/_(\d{3})_(\d{3})\.json$/i);
  if (macroRangeMatch) {
    return Number(macroRangeMatch[1]) + zeroBasedIndex;
  }

  const partMatch = fileName.match(/_part_(\d+)\.json$/i);
  if (partMatch) {
    return (Number(partMatch[1]) - 1) * 50 + zeroBasedIndex + 1;
  }

  return zeroBasedIndex + 1;
}

function getQuizDisplayLabel() {
  return CURRENT_SECTION_CONFIG.label || QUIZ_STORAGE_NAMESPACE || 'Тест';
}

function getDefaultQuizThemeFile() {
  return CURRENT_SECTION_CONFIG.defaultThemeFile || 'micro_tests.json';
}


function normalizeFavoriteQuestionId(value) {
  return String(value || '').trim();
}

function getFavoriteQuestionId(question, context = {}) {
  const questionSourceNumber = Number(question?.sourceQuestionNumber);
  if (Number.isInteger(questionSourceNumber) && questionSourceNumber > 0) {
    return `n:${questionSourceNumber}`;
  }

  const contextSourceNumber = Number(context?.sourceQuestionNumber);
  if (Number.isInteger(contextSourceNumber) && contextSourceNumber > 0) {
    return `n:${contextSourceNumber}`;
  }

  const sourceIndex = Number(question?.__sourceIndex ?? context?.sourceIndex);
  const sourceFile = String(question?.__sourceFile || context?.sourceFile || '').trim();
  if (sourceFile && Number.isInteger(sourceIndex) && sourceIndex >= 0) {
    return `f:${sourceFile}::i:${sourceIndex}`;
  }

  const fallbackIndex = Number(context?.index);
  if (Number.isInteger(fallbackIndex) && fallbackIndex >= 0) {
    return `n:${fallbackIndex + 1}`;
  }

  const normalizedQuestion = normalizeQuestionKeyPart(question?.question);
  return normalizedQuestion ? `q:${normalizedQuestion}` : '';
}

function normalizeFavoriteQuestions(rawItems) {
  const byId = new Map();

  (Array.isArray(rawItems) ? rawItems : []).forEach((item) => {
    const id = normalizeFavoriteQuestionId(item?.id);
    const question = String(item?.question || '').trim();
    if (!id || !question) return;

    const options = Array.isArray(item?.options)
      ? item.options.map((option) => String(option ?? ''))
      : [];
    const answer = Number.isInteger(Number(item?.answer)) ? Number(item.answer) : null;
    const sourceQuestionNumber = Number.isInteger(Number(item?.sourceQuestionNumber))
      ? Number(item.sourceQuestionNumber)
      : null;
    const addedAt = normalizePositiveTimestamp(item?.addedAt, Date.now());

    byId.set(id, {
      id,
      question,
      options,
      answer,
      sourceQuestionNumber,
      addedAt
    });
  });

  return Array.from(byId.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

function getFavoriteQuestions() {
  try {
    const raw = localStorage.getItem(FAVORITE_QUESTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return normalizeFavoriteQuestions(parsed);
  } catch {
    return [];
  }
}

function saveFavoriteQuestions(items) {
  localStorage.setItem(FAVORITE_QUESTIONS_KEY, JSON.stringify(normalizeFavoriteQuestions(items)));
}

function buildFavoriteQuestionSnapshot(question, context = {}) {
  const sourceQuestionNumber = Number(question?.sourceQuestionNumber);
  const fallbackSourceNumber = Number(context?.sourceQuestionNumber);

  return {
    id: getFavoriteQuestionId(question, context),
    question: String(question?.question || '').trim(),
    options: Array.isArray(question?.options)
      ? question.options.map((option) => String(option ?? ''))
      : [],
    answer: Number.isInteger(Number(question?.answer)) ? Number(question.answer) : null,
    sourceQuestionNumber: Number.isInteger(sourceQuestionNumber) && sourceQuestionNumber > 0
      ? sourceQuestionNumber
      : (Number.isInteger(fallbackSourceNumber) && fallbackSourceNumber > 0 ? fallbackSourceNumber : null),
    addedAt: Date.now()
  };
}

function isQuestionFavorite(question, context = {}) {
  const favoriteId = getFavoriteQuestionId(question, context);
  if (!favoriteId) return false;
  return getFavoriteQuestions().some((item) => item.id === favoriteId);
}

function applyFavoriteButtonState(button, isActive) {
  if (!button) return;
  button.classList.toggle('is-active', !!isActive);
  button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  button.setAttribute('title', isActive ? 'Убрать из избранного' : 'Добавить в избранное');
  button.setAttribute('aria-label', isActive ? 'Убрать вопрос из избранного' : 'Добавить вопрос в избранное');
  button.textContent = isActive ? '★' : '☆';
  button.style.webkitAppearance = 'none';
  button.style.appearance = 'none';
  button.style.fontFamily = 'inherit';
  button.style.padding = '0';
}

function toggleFavoriteQuestion(question, context = {}) {
  const favoriteId = getFavoriteQuestionId(question, context);
  if (!favoriteId) return false;

  const favorites = getFavoriteQuestions();
  const existingIndex = favorites.findIndex((item) => item.id === favoriteId);

  let isActive = false;
  if (existingIndex >= 0) {
    favorites.splice(existingIndex, 1);
  } else {
    favorites.unshift(buildFavoriteQuestionSnapshot(question, context));
    isActive = true;
  }

  saveFavoriteQuestions(favorites);
  syncFavoriteUi();
  return isActive;
}

function renderFloatingFavoritesButton() {
  const button = document.getElementById('favorites-toggle');
  if (!button) return;

  const count = getFavoriteQuestions().length;
  button.classList.toggle('is-hidden', count === 0);
  button.disabled = count === 0;
  button.setAttribute('aria-hidden', count === 0 ? 'true' : 'false');
  button.setAttribute('title', count > 0 ? `Избранные вопросы: ${count}` : 'Избранных вопросов пока нет');
  updatePremiumIncognitoTogglePosition();
}

function syncFavoriteUi() {
  renderFloatingFavoritesButton();

  const favoritesModal = document.getElementById('favorites-modal');
  if (favoritesModal && !favoritesModal.classList.contains('hidden')) {
    renderFavoriteQuestionsList();
  }

  const studyModal = document.getElementById('study-modal');
  if (studyModal && !studyModal.classList.contains('hidden')) {
    renderStudyList();
  }
}

function getTelegramResultsQueue() {
  try {
    const raw = localStorage.getItem(TELEGRAM_RESULTS_QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTelegramResultsQueue(queue) {
  try {
    localStorage.setItem(TELEGRAM_RESULTS_QUEUE_KEY, JSON.stringify(Array.isArray(queue) ? queue : []));
  } catch {
    // ничего
  }
}

function clearTelegramResultsQueue() {
  saveTelegramResultsQueue([]);
}

function formatTelegramAnswerLine(answer) {
  const questionNumber = Number.isInteger(answer?.sourceQuestionNumber)
    ? answer.sourceQuestionNumber
    : answer?.questionIndex;

  if (answer?.timeout) {
    return `№${questionNumber} — время вышло — ⏱`;
  }

  if (Number.isInteger(answer?.selectedIndex)) {
    return `№${questionNumber} — ответ ${answer.selectedIndex + 1} — ${answer.isCorrect ? '✅' : '❌'}`;
  }

  return `№${questionNumber} — без ответа — ❔`;
}

function normalizeComparableTelegramText(value) {
  return String(value ?? '').trim().toLowerCase();
}

function doesHistoryEntryBelongToIdentity(historyEntry, identity) {
  const targetUserId = normalizeTelegramUserId(identity?.telegramUserMeta?.userId);
  const entryUserId = normalizeTelegramUserId(historyEntry?.telegramUserMeta?.userId);
  if (targetUserId && entryUserId) {
    return targetUserId === entryUserId;
  }

  const targetUsername = normalizeTelegramUsername(identity?.telegramUserMeta?.username);
  const entryUsername = normalizeTelegramUsername(historyEntry?.telegramUserMeta?.username);
  if (targetUsername && entryUsername) {
    return targetUsername === entryUsername;
  }

  const targetName = normalizeComparableTelegramText(identity?.userName);
  const entryName = normalizeComparableTelegramText(historyEntry?.userName);
  if (targetName && entryName) {
    return targetName === entryName;
  }

  return false;
}

function buildTelegramHistoryExportAnswer(answer) {
  return {
    questionIndex: Number.isInteger(answer?.questionIndex) ? answer.questionIndex : null,
    sourceQuestionNumber: Number.isInteger(answer?.sourceQuestionNumber) ? answer.sourceQuestionNumber : null,
    selectedIndex: Number.isInteger(answer?.selectedIndex) ? answer.selectedIndex : null,
    selectedOptionNumber: Number.isInteger(answer?.selectedIndex) ? answer.selectedIndex + 1 : null,
    isCorrect: !!answer?.isCorrect,
    timeout: !!answer?.timeout
  };
}

function buildTelegramHistoryExportEntry(historyEntry) {
  const normalizedEntry = normalizeHistoryEntryRecord(historyEntry);
  if (!normalizedEntry) return null;

  const plannedCount = Number(normalizedEntry?.plannedQuestions) || Number(normalizedEntry?.totalQuestions) || 0;
  const answeredCount = Number(normalizedEntry?.totalQuestions) || 0;
  const entryTelegramUserMeta = normalizedEntry?.telegramUserMeta || {};

  return {
    id: normalizedEntry?.id || null,
    userName: normalizedEntry?.userName || '—',
    userId: normalizeTelegramUserId(entryTelegramUserMeta?.userId) || 'недоступен',
    username: formatTelegramUsernameForReport(entryTelegramUserMeta?.username),
    quiz: getQuizDisplayLabel(),
    quizNamespace: QUIZ_STORAGE_NAMESPACE,
    themeFile: normalizedEntry?.themeFile || null,
    themeLabel: normalizedEntry?.themeLabel || null,
    testMode: normalizeTestMode(normalizedEntry?.testMode),
    modeLabel: normalizedEntry?.modeLabel || getTestModeLabel(normalizedEntry?.testMode),
    startedAt: Number(normalizedEntry?.startedAt) || null,
    startedAtIso: Number(normalizedEntry?.startedAt) ? new Date(normalizedEntry.startedAt).toISOString() : null,
    finishedAt: Number(normalizedEntry?.finishedAt) || null,
    finishedAtIso: Number(normalizedEntry?.finishedAt) ? new Date(normalizedEntry.finishedAt).toISOString() : null,
    durationSeconds: Number(normalizedEntry?.durationSeconds) || 0,
    durationLabel: normalizedEntry?.durationLabel || formatDuration(Number(normalizedEntry?.durationSeconds) || 0),
    score: Number(normalizedEntry?.score) || 0,
    plannedQuestions: plannedCount,
    answeredQuestions: answeredCount,
    completedEarly: answeredCount < plannedCount,
    completionType: normalizedEntry?.completionType || 'finished',
    stopReason: normalizedEntry?.stopReason || null,
    stopLabel: normalizedEntry?.stopLabel || null,
    frontendMeta: normalizeFrontEndMeta(normalizedEntry?.frontendMeta)
  };
}


function buildTelegramUserStatsSummaryPayload(entry, sectionKey = CURRENT_QUIZ_SECTION) {
  const targetSectionKey = normalizeSectionKey(entry?.quizSection || entry?.sectionKey || sectionKey || CURRENT_QUIZ_SECTION);
  const stats = computeStatsSnapshotForSection(targetSectionKey);
  if (!stats) return null;

  const bestEntry = stats.bestEntry || null;
  const bestPercent = bestEntry?.answeredQuestions ? (bestEntry.score / bestEntry.answeredQuestions) * 100 : 0;
  const lastEntry = stats.lastEntry || entry || null;
  const lastPercent = lastEntry?.answeredQuestions ? (lastEntry.score / lastEntry.answeredQuestions) * 100 : 0;

  return {
    totalAttempts: stats.totalAttempts,
    completedTests: stats.completedTests,
    earlyFinishedTests: stats.earlyFinishedTests,
    interruptedTests: stats.interruptedTests,
    totalAnsweredQuestions: stats.totalAnsweredQuestions,
    totalCorrectAnswers: stats.totalCorrectAnswers,
    totalIncorrectAnswers: stats.totalIncorrectAnswers,
    totalSkippedQuestions: stats.totalSkippedQuestions,
    totalTimeoutQuestions: stats.totalTimeoutQuestions,
    overallCorrectPercent: stats.overallCorrectPercent,
    averagePercentPerTest: stats.averagePercentPerTest,
    totalDurationSeconds: stats.totalDurationSeconds,
    activeDays: stats.activeDays,
    daysUsing: stats.daysUsing,
    completedRate: stats.completedRate,
    earlyFinishedRate: stats.earlyFinishedRate,
    interruptedRate: stats.interruptedRate,
    userIndex: stats.userIndex,
    userLevel: stats.userLevel,
    bestResult: bestEntry ? {
      score: bestEntry.score,
      answeredQuestions: bestEntry.answeredQuestions,
      plannedQuestions: bestEntry.plannedQuestions,
      percent: bestPercent,
      themeLabel: bestEntry.themeLabel || 'Без темы',
      durationSeconds: bestEntry.durationSeconds || 0
    } : null,
    lastResult: lastEntry ? {
      score: lastEntry.score || 0,
      answeredQuestions: lastEntry.answeredQuestions || lastEntry.totalQuestions || 0,
      plannedQuestions: lastEntry.plannedQuestions || lastEntry.totalQuestions || 0,
      percent: lastPercent,
      finishedAt: lastEntry.finishedAt || null
    } : null
  };
}

function buildTelegramUserStatsSummaryLines(entry) {
  let stats = null;
  try {
    stats = buildTelegramUserStatsSummaryPayload(entry);
  } catch (error) {
    console.warn('Не удалось собрать статистику для Telegram-отчёта:', error);
    stats = null;
  }

  if (!stats) {
    return ['', 'Статистика пользователя:', 'Статистика пока недоступна'];
  }

  const lines = [
    '',
    'Статистика пользователя:',
    `📚 Всего попыток: ${formatStatsNumber(stats.totalAttempts)}`,
    `✅ Завершено: ${formatStatsNumber(stats.completedTests)} • ⏹ Досрочно: ${formatStatsNumber(stats.earlyFinishedTests)} • 🚪 Прервано: ${formatStatsNumber(stats.interruptedTests)}`,
    `❓ Вопросов: отвечено ${formatStatsNumber(stats.totalAnsweredQuestions)} • верно ${formatStatsNumber(stats.totalCorrectAnswers)} • неверно ${formatStatsNumber(stats.totalIncorrectAnswers)}`,
    `⏭ Пропущено: ${formatStatsNumber(stats.totalSkippedQuestions)} • ⏱ Таймаутов: ${formatStatsNumber(stats.totalTimeoutQuestions)}`,
    `📈 Процент: общий ${formatStatsPercent(stats.overallCorrectPercent)} • средний за тест ${formatStatsPercent(stats.averagePercentPerTest)}`,
    `⌛ Всего времени: ${formatStatsDurationVerbose(stats.totalDurationSeconds)} • активных дней ${formatStatsNumber(stats.activeDays)}/${formatStatsNumber(stats.daysUsing)}`,
    `🏁 Завершаемость: ${formatStatsPercent(stats.completedRate)} • досрочно ${formatStatsPercent(stats.earlyFinishedRate)} • прервано ${formatStatsPercent(stats.interruptedRate)}`,
    `🧠 Уровень: ${stats.userLevel} • индекс ${formatStatsNumber(stats.userIndex)}`
  ];

  if (stats.bestResult) {
    lines.push(`🏆 Лучший результат: ${formatStatsNumber(stats.bestResult.score)} из ${formatStatsNumber(stats.bestResult.answeredQuestions)} (${formatStatsPercent(stats.bestResult.percent)}) • ${stats.bestResult.themeLabel}`);
  }

  if (stats.lastResult?.finishedAt) {
    lines.push(`🕘 Последний результат: ${formatStatsNumber(stats.lastResult.score)} из ${formatStatsNumber(stats.lastResult.answeredQuestions)} (${formatStatsPercent(stats.lastResult.percent)}) • ${formatDateTimeToSecond(stats.lastResult.finishedAt)}`);
  }

  return lines;
}

function sanitizeTelegramHistoryFileSegment(value, fallback = 'user') {
  const cleaned = String(value ?? '')
    .trim()
    .replace(/[^\p{L}\p{N}._-]+/gu, '_')
    .replace(/^_+|_+$/g, '');

  return cleaned || fallback;
}

function buildTelegramHistoryFilePayload(entry) {
  const telegramUserMeta = entry?.telegramUserMeta || getCurrentTelegramUserMeta();
  const currentUserName = entry?.userName || getStoredUserName() || '—';

  const userHistory = getHistory()
    .sort((a, b) => (Number(a?.startedAt) || 0) - (Number(b?.startedAt) || 0));

  const filePayload = {
    exportedAt: Date.now(),
    exportedAtIso: new Date().toISOString(),
    quiz: getQuizDisplayLabel(),
    quizNamespace: QUIZ_STORAGE_NAMESPACE,
    currentAttemptId: entry?.id || null,
    historyCount: userHistory.length,
    currentUser: {
      name: currentUserName,
      userId: normalizeTelegramUserId(telegramUserMeta?.userId) || 'недоступен',
      username: formatTelegramUsernameForReport(telegramUserMeta?.username),
      frontendMeta: getBestAvailableFrontEndMeta(entry?.frontendMeta, { collectLive: false })
    },
    statsSummary: buildTelegramUserStatsSummaryPayload(entry),
    history: userHistory.map(buildTelegramHistoryExportEntry).filter(Boolean)
  };

  const safeName = sanitizeTelegramHistoryFileSegment(
    normalizeTelegramUsername(telegramUserMeta?.username)
      || currentUserName
      || normalizeTelegramUserId(telegramUserMeta?.userId),
    'user'
  );
  const safeAttemptId = sanitizeTelegramHistoryFileSegment(entry?.id || Date.now(), 'attempt');

  return {
    fileName: `history_${QUIZ_STORAGE_NAMESPACE}_${safeName}_${safeAttemptId}.json`,
    caption: `${getQuizDisplayLabel()} • история пользователя • ${entry?.id || 'без_id'}`.slice(0, 1024),
    content: JSON.stringify(filePayload, null, 2)
  };
}

function buildTelegramResultsReportChunks(entry) {
  const answeredCount = Number(entry?.totalQuestions) || 0;
  const plannedCount = Number(entry?.plannedQuestions) || answeredCount;
  const telegramUserMeta = entry?.telegramUserMeta || getCurrentTelegramUserMeta();
  const telegramUserId = telegramUserMeta?.userId || 'недоступен';
  const telegramUsername = formatTelegramUsernameForReport(telegramUserMeta?.username);
  const frontendMeta = getBestAvailableFrontEndMeta(entry?.frontendMeta, { collectLive: false });
  const sectionProgress = entry?.sectionProgressSnapshot || null;
  const streakSnapshot = entry?.dailyStreakSnapshot || null;
  const achievementSnapshot = entry?.achievementSnapshot || null;
  const premiumSummary = entry?.premiumSummary || null;
  const mistakesSummary = entry?.mistakeSummary || null;
  const resultPercent = Number(entry?.resultPercent ?? (answeredCount ? ((Number(entry?.score) || 0) / answeredCount * 100) : 0));
  const headerLines = [
    `📘 ${getQuizDisplayLabel()}`,
    `🆔 ${entry?.id || '—'}`,
    `👤 Имя: ${entry?.userName || '—'}`,
    `🪪 User ID: ${telegramUserId}`,
    `🔗 Username: ${telegramUsername}`,
    `💠 Статус: ${premiumSummary?.label || (isCurrentUserPremium() ? USER_NAME_BADGE_PREMIUM_SUBTITLE : USER_NAME_BADGE_TEMPORARY_SUBTITLE)}`,
    `📂 Тема: ${entry?.themeLabel || entry?.themeFile || '—'}`,
    `⚙️ Режим: ${entry?.modeLabel || getTestModeLabel(entry?.testMode)}`,
    `🕒 Начало: ${formatDateTimeToSecond(entry?.startedAt || Date.now())}`,
    `🏁 Конец: ${formatDateTimeToSecond(entry?.finishedAt || Date.now())}`,
    `⌛ Время: ${entry?.durationLabel || formatDuration(entry?.durationSeconds || 0)} (${entry?.durationSeconds || 0} сек.)`,
    `✅ Результат: ${entry?.score || 0}/${answeredCount} (${resultPercent.toFixed(1)}%)`,
    `📝 Выпало вопросов: ${plannedCount}`,
    `📌 Зафиксировано ответов: ${answeredCount}`,
    `⛔ Досрочно завершён: ${answeredCount < plannedCount ? 'да' : 'нет'}`
  ];

  if (sectionProgress) {
    headerLines.push(`📈 Прогресс раздела: ${sectionProgress.studiedCount}/${sectionProgress.totalCount} (${sectionProgress.percentLabel})`);
  }

  if (streakSnapshot) {
    headerLines.push(`🔥 Ежедневная серия: ${streakSnapshot.current} дн. • максимум ${streakSnapshot.best}`);
  }

  if (mistakesSummary) {
    headerLines.push(`❗ Ошибок в режиме повторения осталось: ${mistakesSummary.remainingCount}`);
  }

  if (achievementSnapshot) {
    headerLines.push(`🏅 Достижений открыто: ${achievementSnapshot.totalUnlocked}/${achievementSnapshot.totalAvailable}`);
    if (Array.isArray(achievementSnapshot.newlyUnlocked) && achievementSnapshot.newlyUnlocked.length) {
      headerLines.push(`✨ Новые достижения: ${achievementSnapshot.newlyUnlocked.map((item) => `${item.icon || '🏅'} ${item.title}`).join(' • ')}`);
    }
  }

  if (entry?.completionType === 'tab_closed') {
    headerLines.push(`🚪 Причина завершения: вкладка / WebApp закрыт`);
  }

  const answerLines = Array.isArray(entry?.answers) && entry.answers.length
    ? entry.answers.map(formatTelegramAnswerLine)
    : ['Ответов нет.'];

  let statsLines = ['', 'Статистика пользователя:', 'Статистика пока недоступна'];
  try {
    statsLines = buildTelegramUserStatsSummaryLines(entry);
  } catch (error) {
    console.warn('Не удалось добавить статистику в Telegram-отчёт:', error);
  }

  const allLines = [...headerLines, ...buildFrontEndReportLines(frontendMeta), ...statsLines, '', 'Ответы по номерам из JSON:', ...answerLines];
  const maxChunkLength = 3500;
  const chunks = [];
  let currentChunk = '';

  allLines.forEach((line) => {
    const safeLine = String(line ?? '');
    const nextChunk = currentChunk ? `${currentChunk}
${safeLine}` : safeLine;
    if (nextChunk.length > maxChunkLength && currentChunk) {
      chunks.push(currentChunk);
      currentChunk = safeLine;
    } else {
      currentChunk = nextChunk;
    }
  });

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks.map((chunk, index) => {
    if (index === 0) return chunk;
    return `🧾 Продолжение отчёта (${index + 1}/${chunks.length})

${chunk}`;
  });
}

async function sendTelegramResultsMessage(text, options = {}) {
  if (!TELEGRAM_RESULTS_ENABLED || !text) {
    throw new Error('Отправка в Telegram отключена');
  }

  if (shouldSuppressTelegramReports() && options?.force !== true) {
    return { ok: true, suppressed: true };
  }

  const normalizedText = String(text);

  try {
    const formData = new FormData();
    formData.append('chat_id', TELEGRAM_RESULTS_CHAT_ID);
    formData.append('text', normalizedText);
    formData.append('disable_web_page_preview', 'true');

    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_RESULTS_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      keepalive: true,
      referrerPolicy: 'no-referrer',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data?.ok) {
      throw new Error(data?.description || 'Telegram API error');
    }

    return data;
  } catch (postError) {
    const url = `https://api.telegram.org/bot${TELEGRAM_RESULTS_BOT_TOKEN}/sendMessage`
      + `?chat_id=${encodeURIComponent(TELEGRAM_RESULTS_CHAT_ID)}`
      + `&text=${encodeURIComponent(normalizedText)}`
      + `&disable_web_page_preview=true`;

    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      keepalive: true,
      referrerPolicy: 'no-referrer'
    });

    if (!response.ok) {
      throw postError instanceof Error ? postError : new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data?.ok) {
      throw new Error(data?.description || 'Telegram API error');
    }

    return data;
  }
}

async function notifyPremiumActivationToTelegram({ userId, accessType } = {}) {
  if (!TELEGRAM_RESULTS_ENABLED) return false;

  try {
    const telegramUser = window.Telegram?.WebApp?.initDataUnsafe?.user || null;
    const currentMeta = getCurrentTelegramUserMeta();
    const normalizedUserId = normalizeTelegramUserId(userId)
      || normalizeTelegramUserId(currentMeta?.userId)
      || 'недоступен';
    const displayName = getTelegramWebAppUserDisplayName(telegramUser) || 'Без имени';
    const username = formatTelegramUsernameForReport(telegramUser?.username || currentMeta?.username);
    const activatedAt = new Date().toLocaleString('ru-RU', {
      timeZone: PREMIUM_ACTIVATION_TASHKENT_TIMEZONE
    });

    const message = [
      '🔐 Пользователь активировал ключ доступа',
      '',
      `Имя: ${displayName}`,
      `Username: ${username}`,
      `ID: ${normalizedUserId}`,
      `Тип доступа: ${getPremiumAccessTypeLabel(accessType)}`,
      `Открытый раздел: ${CURRENT_SECTION_CONFIG.label}`,
      `Дата: ${activatedAt}`
    ].join('\n');

    await sendTelegramResultsMessage(message);
    return true;
  } catch (error) {
    console.error('Не удалось отправить уведомление об активации доступа в Telegram:', error);
    return false;
  }
}

async function sendTelegramResultsDocument(filePayload, options = {}) {
  if (!TELEGRAM_RESULTS_ENABLED || !filePayload?.content) {
    throw new Error('Отправка файла в Telegram отключена');
  }

  if (shouldSuppressTelegramReports() && options?.force !== true) {
    return { ok: true, suppressed: true };
  }

  const formData = new FormData();
  formData.append('chat_id', TELEGRAM_RESULTS_CHAT_ID);
  formData.append('disable_content_type_detection', 'true');

  if (filePayload.caption) {
    formData.append('caption', String(filePayload.caption).slice(0, 1024));
  }

  const fileName = sanitizeTelegramHistoryFileSegment(filePayload.fileName, 'history.json');
  const blob = new Blob([filePayload.content], { type: 'application/json;charset=utf-8' });
  formData.append('document', blob, fileName.endsWith('.json') ? fileName : `${fileName}.json`);

  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_RESULTS_BOT_TOKEN}/sendDocument`, {
    method: 'POST',
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-store',
    body: formData
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!data?.ok) {
    throw new Error(data?.description || 'Telegram API error');
  }

  return data;
}

async function sendTelegramResultsChunks(chunks) {
  for (let index = 0; index < chunks.length; index += 1) {
    await sendTelegramResultsMessage(chunks[index]);
    if (index < chunks.length - 1) {
      await new Promise((resolve) => window.setTimeout(resolve, 150));
    }
  }
}

function scheduleTelegramResultsQueueFlush(delays = [0, 700, 2500, 7000]) {
  const queue = Array.isArray(delays) ? delays : [0];
  queue.forEach((delay) => {
    const safeDelay = Math.max(0, Number(delay) || 0);
    window.setTimeout(() => {
      tryFlushTelegramResultsQueue();
    }, safeDelay);
  });
}

function sendTelegramResultsMessageViaBeacon(text, options = {}) {
  if (!TELEGRAM_RESULTS_ENABLED || !text || typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return false;
  }

  if (shouldSuppressTelegramReports() && options?.force !== true) {
    return true;
  }

  try {
    const formData = new FormData();
    formData.append('chat_id', TELEGRAM_RESULTS_CHAT_ID);
    formData.append('text', String(text));
    formData.append('disable_web_page_preview', 'true');

    return navigator.sendBeacon(`https://api.telegram.org/bot${TELEGRAM_RESULTS_BOT_TOKEN}/sendMessage`, formData);
  } catch (error) {
    console.warn('Не удалось отправить текст через sendBeacon:', error);
    return false;
  }
}


function getCurrentSectionLabelForNotifications() {
  return QUIZ_SECTION_CONFIGS?.[CURRENT_QUIZ_SECTION]?.label || 'Неизвестный раздел';
}

function getCurrentUserNameForNotifications() {
  const telegramUser = getLiveTelegramWebAppUser();
  const telegramName = getTelegramWebAppUserDisplayName(telegramUser);
  if (telegramName) return telegramName;

  const directName = String(getStoredUserName() || '').trim();
  if (directName) return directName;

  return 'Без имени';
}

function hasSentSiteEntryNotificationThisSession() {
  try {
    return sessionStorage.getItem(TELEGRAM_ENTRY_NOTIFY_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markSiteEntryNotificationSent() {
  try {
    sessionStorage.setItem(TELEGRAM_ENTRY_NOTIFY_SESSION_KEY, '1');
  } catch {
    // ничего
  }
}

function hasSentBlockedSiteEntryNotificationThisSession() {
  try {
    return sessionStorage.getItem(TELEGRAM_BLOCKED_ENTRY_NOTIFY_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markBlockedSiteEntryNotificationSent() {
  try {
    sessionStorage.setItem(TELEGRAM_BLOCKED_ENTRY_NOTIFY_SESSION_KEY, '1');
  } catch {
    // ничего
  }
}

function getStoredUserFlagMap(storageKey) {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getStoredUserBooleanFlag(storageKey, userId) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return false;
  const map = getStoredUserFlagMap(storageKey);
  return map[normalizedUserId] === true;
}

function setStoredUserBooleanFlag(storageKey, userId, value = true) {
  const normalizedUserId = normalizeTelegramUserId(userId);
  if (!normalizedUserId) return false;

  try {
    const map = getStoredUserFlagMap(storageKey);
    if (value) map[normalizedUserId] = true;
    else delete map[normalizedUserId];
    localStorage.setItem(storageKey, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

function hasSeenAutoPremiumWelcome(userId) {
  return getStoredUserBooleanFlag(AUTO_PREMIUM_WELCOME_SEEN_KEY, userId);
}

function markAutoPremiumWelcomeSeen(userId) {
  return setStoredUserBooleanFlag(AUTO_PREMIUM_WELCOME_SEEN_KEY, userId, true);
}

function hasReportedAutoPremiumWelcome(userId) {
  return getStoredUserBooleanFlag(AUTO_PREMIUM_WELCOME_REPORTED_KEY, userId);
}

function markAutoPremiumWelcomeReported(userId) {
  return setStoredUserBooleanFlag(AUTO_PREMIUM_WELCOME_REPORTED_KEY, userId, true);
}

function showAutoPremiumWelcomeNotice(accessStatus = {}) {
  const existing = document.getElementById('autoPremiumWelcomeNotice');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'autoPremiumWelcomeNotice';
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:100001',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'padding:18px',
    'background:rgba(10,10,18,.32)',
    'backdrop-filter:blur(4px)'
  ].join(';');

  const isDark = document.documentElement.classList.contains('dark')
    || document.body.classList.contains('dark')
    || document.body.classList.contains('dark-theme')
    || document.documentElement.getAttribute('data-theme') === 'dark'
    || document.body.getAttribute('data-theme') === 'dark';

  const card = document.createElement('div');
  card.style.cssText = [
    'width:min(420px,92vw)',
    'border-radius:24px',
    'padding:22px 20px 18px',
    `background:${isDark ? 'linear-gradient(180deg,#1b1830,#141124)' : 'linear-gradient(180deg,#ffffff,#f6f3ff)'}`,
    `color:${isDark ? '#f6f2ff' : '#2b2458'}`,
    `border:1px solid ${isDark ? 'rgba(181,166,255,.18)' : 'rgba(91,82,163,.18)'}`,
    `box-shadow:${isDark ? '0 24px 60px rgba(0,0,0,.45)' : '0 24px 60px rgba(38,20,89,.22)'}`,
    'font-family:Arial,Helvetica,sans-serif',
    'text-align:center'
  ].join(';');

  const premiumLabel = formatSectionLabelsList(accessStatus?.availableSections || []);
  card.innerHTML = `
    <div style="font-size:34px;line-height:1;margin-bottom:10px;">🎉</div>
    <div style="font-size:21px;font-weight:900;line-height:1.2;margin-bottom:8px;">Поздравляем, вы открыли премиум доступ</div>
    <div style="font-size:14px;line-height:1.5;opacity:.88;margin-bottom:16px;">Для вашего аккаунта автоматически открыт доступ: ${escapeHtml(premiumLabel)}.</div>
    <button type="button" style="border:none;border-radius:14px;padding:12px 18px;font-size:14px;font-weight:800;cursor:pointer;background:${isDark ? '#8d7bff' : '#6f5cff'};color:#fff;box-shadow:0 12px 28px rgba(111,92,255,.28);">Понятно</button>
  `;

  const close = () => overlay.remove();
  card.querySelector('button')?.addEventListener('click', close);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  overlay.appendChild(card);
  document.body.appendChild(overlay);
}

async function notifyTelegramAboutAutoPremiumWelcome(accessStatus = {}) {
  const userId = normalizeTelegramUserId(accessStatus?.userId || getCurrentTelegramUserMeta()?.userId);
  if (!TELEGRAM_RESULTS_ENABLED || !userId || hasReportedAutoPremiumWelcome(userId)) {
    return false;
  }

  const meta = getCurrentTelegramUserMeta();
  const userName = getCurrentUserNameForNotifications();
  const usernameLabel = formatTelegramUsernameForReport(accessStatus?.username || meta?.username);
  const accessLabel = formatSectionLabelsList(accessStatus?.availableSections || []);
  const enteredAtLabel = new Date().toLocaleString('ru-RU', { hour12: false });

  const text = [
    '✨ Пользователь автоматически получил премиум-доступ',
    '',
    `Имя: ${userName}`,
    `Username: ${usernameLabel}`,
    `ID: ${userId}`,
    `Доступ: ${accessLabel}`,
    `Дата: ${enteredAtLabel}`
  ].join('\n');

  try {
    await sendTelegramResultsMessage(text);
    markAutoPremiumWelcomeReported(userId);
    return true;
  } catch (error) {
    console.warn('Не удалось отправить уведомление об автоматическом премиум-доступе:', error);
    return false;
  }
}

async function notifyTelegramAboutPremiumIncognitoToggle(enabled, options = {}) {
  const normalizedUserId = normalizeTelegramUserId(options?.userId || getCurrentKnownTelegramUserId() || getCurrentTelegramUserMeta()?.userId);
  if (!TELEGRAM_RESULTS_ENABLED || !normalizedUserId) {
    return false;
  }

  const meta = getCurrentTelegramUserMeta();
  const userName = getCurrentUserNameForNotifications();
  const sectionLabel = getCurrentSectionLabelForNotifications();
  const usernameLabel = formatTelegramUsernameForReport(options?.username || meta?.username);
  const changedAtLabel = new Date().toLocaleString('ru-RU', { hour12: false });
  const description = enabled
    ? 'Пока режим инкогнито активен, входы, результаты тестов и другие отчёты отправляться не будут.'
    : 'Режим инкогнито отключён. Отчёты снова будут отправляться в группу.';

  const text = [
    enabled ? '🙈 Инкогнито включён' : '👁 Инкогнито выключен',
    '',
    `Раздел: ${sectionLabel}`,
    `Имя: ${userName}`,
    `Username: ${usernameLabel}`,
    `ID: ${normalizedUserId}`,
    description,
    `Дата: ${changedAtLabel}`
  ].join('\n');

  try {
    await sendTelegramResultsMessage(text, { force: true });
    return true;
  } catch (error) {
    console.warn('Не удалось отправить уведомление о режиме инкогнито:', error);
    return false;
  }
}

async function notifyTelegramAboutSiteEntry() {
  if (!TELEGRAM_RESULTS_ENABLED || isTestPage || hasSentSiteEntryNotificationThisSession()) {
    return false;
  }

  const meta = getCurrentTelegramUserMeta();
  const userName = getCurrentUserNameForNotifications();
  const sectionLabel = getCurrentSectionLabelForNotifications();
  const usernameLabel = formatTelegramUsernameForReport(meta?.username);
  const userIdLabel = meta?.userId || 'недоступен';
  const deviceLabel = normalizeFrontEndMeta(collectFrontEndMeta()).deviceModel || 'недоступно';
  const enteredAtLabel = new Date().toLocaleString('ru-RU', { hour12: false });

  const text = [
    '👀 Пользователь зашёл на сайт',
    '',
    `Раздел: ${sectionLabel}`,
    `Имя: ${userName}`,
    `Username: ${usernameLabel}`,
    `ID: ${userIdLabel}`,
    `Устройство: ${deviceLabel}`,
    `Дата: ${enteredAtLabel}`
  ].join('\n');

  try {
    await sendTelegramResultsMessage(text);
    markSiteEntryNotificationSent();
    return true;
  } catch (error) {
    console.warn('Не удалось отправить уведомление о входе на сайт:', error);
    return false;
  }
}

async function notifyTelegramAboutBlockedSiteEntry(accessStatus = {}) {
  if (!TELEGRAM_RESULTS_ENABLED || hasSentBlockedSiteEntryNotificationThisSession() || accessStatus?.premium) {
    return false;
  }

  const meta = getCurrentTelegramUserMeta();
  const userName = getCurrentUserNameForNotifications();
  const sectionLabel = accessStatus?.targetSectionLabel || getCurrentSectionLabelForNotifications();
  const usernameLabel = formatTelegramUsernameForReport(accessStatus?.username || meta?.username);
  const userIdLabel = accessStatus?.userId || meta?.userId || 'недоступен';
  const deviceLabel = normalizeFrontEndMeta(collectFrontEndMeta()).deviceModel || 'недоступно';
  const enteredAtLabel = new Date().toLocaleString('ru-RU', { hour12: false });
  const reasonLabel = String(accessStatus?.reason || 'Аккаунт заблокирован.').trim();

  const text = [
    '🚫 Заблокированный пользователь пытается зайти на сайт',
    '',
    `Раздел: ${sectionLabel}`,
    `Имя: ${userName}`,
    `Username: ${usernameLabel}`,
    `ID: ${userIdLabel}`,
    `Устройство: ${deviceLabel}`,
    `Причина: ${reasonLabel}`,
    `Дата: ${enteredAtLabel}`
  ].join('\n');

  try {
    await sendTelegramResultsMessage(text);
    markBlockedSiteEntryNotificationSent();
    return true;
  } catch (error) {
    console.warn('Не удалось отправить уведомление о попытке входа заблокированного пользователя:', error);
    return false;
  }
}

function sendTelegramResultsDocumentViaBeacon(filePayload, options = {}) {
  if (!TELEGRAM_RESULTS_ENABLED || !filePayload?.content || typeof navigator === 'undefined' || typeof navigator.sendBeacon !== 'function') {
    return false;
  }

  if (shouldSuppressTelegramReports() && options?.force !== true) {
    return true;
  }

  try {
    const formData = new FormData();
    formData.append('chat_id', TELEGRAM_RESULTS_CHAT_ID);
    formData.append('disable_content_type_detection', 'true');

    if (filePayload.caption) {
      formData.append('caption', String(filePayload.caption).slice(0, 1024));
    }

    const fileName = sanitizeTelegramHistoryFileSegment(filePayload.fileName, 'history.json');
    const blob = new Blob([filePayload.content], { type: 'application/json;charset=utf-8' });
    formData.append('document', blob, fileName.endsWith('.json') ? fileName : `${fileName}.json`);

    return navigator.sendBeacon(`https://api.telegram.org/bot${TELEGRAM_RESULTS_BOT_TOKEN}/sendDocument`, formData);
  } catch (error) {
    console.warn('Не удалось отправить JSON через sendBeacon:', error);
    return false;
  }
}

function trySendTelegramResultsReportViaBeacon(entry) {
  if (!entry?.id) return false;

  let sentAny = false;
  const chunks = buildTelegramResultsReportChunks(entry);
  chunks.forEach((chunk) => {
    if (sendTelegramResultsMessageViaBeacon(chunk)) {
      sentAny = true;
    }
  });

  const historyFile = buildTelegramHistoryFilePayload(entry);
  if (historyFile?.content && sendTelegramResultsDocumentViaBeacon(historyFile)) {
    sentAny = true;
  }

  return sentAny;
}

function buildMinimalTelegramResultsReportChunk(entry) {
  const answeredCount = Number(entry?.totalQuestions) || 0;
  const plannedCount = Number(entry?.plannedQuestions) || answeredCount || 0;
  const score = Math.max(0, Number(entry?.score) || 0);
  const resultPercent = answeredCount ? (score / answeredCount) * 100 : 0;
  const telegramUserMeta = entry?.telegramUserMeta || getCurrentTelegramUserMeta();

  return [
    `📘 ${getQuizDisplayLabel()}`,
    `🆔 ${entry?.id || '—'}`,
    `👤 Имя: ${entry?.userName || getStoredUserName() || '—'}`,
    `🪪 User ID: ${telegramUserMeta?.userId || 'недоступен'}`,
    `🔗 Username: ${formatTelegramUsernameForReport(telegramUserMeta?.username)}`,
    `📂 Тема: ${entry?.themeLabel || entry?.themeFile || '—'}`,
    `⚙️ Режим: ${entry?.modeLabel || getTestModeLabel(entry?.testMode)}`,
    `🕒 Начало: ${formatDateTimeToSecond(entry?.startedAt || Date.now())}`,
    `🏁 Конец: ${formatDateTimeToSecond(entry?.finishedAt || Date.now())}`,
    `⌛ Время: ${entry?.durationLabel || formatDuration(entry?.durationSeconds || 0)} (${entry?.durationSeconds || 0} сек.)`,
    `✅ Результат: ${score}/${answeredCount} (${resultPercent.toFixed(1)}%)`,
    `📝 Выпало вопросов: ${plannedCount}`,
    `📌 Зафиксировано ответов: ${answeredCount}`,
    `⛔ Досрочно завершён: ${answeredCount < plannedCount ? 'да' : 'нет'}`,
    '',
    '⚠️ Отчёт отправлен в резервном формате, потому что расширенный отчёт не собрался.'
  ].join('\n');
}

function queueTelegramResultsReport(entry) {
  const normalizedEntry = normalizeHistoryEntryRecord(entry);
  if (!TELEGRAM_RESULTS_ENABLED || !normalizedEntry?.id || shouldSuppressTelegramReports()) return;

  const queue = getTelegramResultsQueue();
  entry = normalizedEntry;
  if (queue.some((item) => item?.reportId === entry.id)) {
    return;
  }

  storeFrontEndMetaSnapshot(normalizedEntry.frontendMeta);

  let chunks = [];
  try {
    chunks = buildTelegramResultsReportChunks(entry);
  } catch (error) {
    console.error('Не удалось собрать полный Telegram-отчёт, будет отправлен резервный отчёт:', error);
    chunks = [buildMinimalTelegramResultsReportChunk(entry)];
  }

  let historyFile = null;
  try {
    historyFile = buildTelegramHistoryFilePayload(entry);
  } catch (error) {
    console.warn('Не удалось собрать JSON-файл истории для Telegram-отчёта:', error);
    historyFile = null;
  }

  queue.push({
    reportId: entry.id,
    createdAt: Date.now(),
    attempts: 0,
    textAttempts: 0,
    historyFileAttempts: 0,
    textSent: false,
    historyFileSent: !historyFile?.content,
    chunks: Array.isArray(chunks) && chunks.length ? chunks : [buildMinimalTelegramResultsReportChunk(entry)],
    historyFile
  });

  saveTelegramResultsQueue(queue);
}

async function tryFlushTelegramResultsQueue() {
  if (!TELEGRAM_RESULTS_ENABLED || telegramResultsFlushInProgress) return;

  let pendingQueue = getTelegramResultsQueue();
  if (!pendingQueue.length) return;

  telegramResultsFlushInProgress = true;

  try {
    // Сначала отправляем текстовые отчёты по всем попыткам.
    // JSON-файл истории не должен блокировать новые отчёты, если Telegram/WebView отклонил файл.
    for (const item of pendingQueue) {
      const reportId = item?.reportId;
      if (!reportId) continue;

      item.attempts = (Number(item.attempts) || 0) + 1;
      item.textAttempts = Number(item.textAttempts) || 0;
      item.historyFileAttempts = Number(item.historyFileAttempts) || 0;
      item.lastAttemptAt = Date.now();

      if (!item.textSent) {
        try {
          const chunks = Array.isArray(item.chunks) && item.chunks.length
            ? item.chunks
            : [`📘 ${getQuizDisplayLabel()}\n🆔 ${reportId}\n⚠️ Отчёт был восстановлен из очереди, но текст результата был повреждён.`];
          await sendTelegramResultsChunks(chunks);
          item.textSent = true;
          item.lastTextSentAt = Date.now();
          delete item.lastError;
        } catch (error) {
          item.textAttempts += 1;
          item.lastError = error?.message || String(error);
          console.warn('Не удалось отправить текстовый отчёт в Telegram:', error);
        }
        saveTelegramResultsQueue(pendingQueue);
      }
    }

    pendingQueue = getTelegramResultsQueue();

    // Затем пробуем отправить JSON-файлы. Это вторично: если файл не ушёл,
    // текстовый отчёт всё равно считается доставленным, а очередь не блокирует будущие тесты.
    for (const item of pendingQueue) {
      const reportId = item?.reportId;
      if (!reportId || !item.textSent) continue;

      if (!item.historyFileSent && item.historyFile?.content) {
        try {
          await sendTelegramResultsDocument(item.historyFile);
          item.historyFileSent = true;
          item.lastHistoryFileSentAt = Date.now();
          delete item.lastFileError;
        } catch (error) {
          item.historyFileAttempts = (Number(item.historyFileAttempts) || 0) + 1;
          item.lastFileError = error?.message || String(error);
          console.warn('Не удалось отправить JSON-файл истории в Telegram, текстовый отчёт уже сохранён:', error);

          if (item.historyFileAttempts >= 2) {
            item.historyFileSent = true;
            item.historyFileSkipped = true;
          }
        }
      } else if (!item.historyFile?.content) {
        item.historyFileSent = true;
      }

      saveTelegramResultsQueue(pendingQueue);
    }

    pendingQueue = getTelegramResultsQueue().filter((item) => {
      if (!item?.reportId) return false;
      return !(item.textSent && item.historyFileSent);
    });
    saveTelegramResultsQueue(pendingQueue);
  } finally {
    telegramResultsFlushInProgress = false;
  }
}

function initTelegramResultsDelivery() {
  if (telegramResultsInitDone) return;
  telegramResultsInitDone = true;

  window.addEventListener('load', () => {
    window.setTimeout(() => {
      captureTelegramWebAppUserMeta();
    }, 80);

    window.setTimeout(() => {
      tryFlushTelegramResultsQueue();
    }, 400);

    scheduleTelegramResultsQueueFlush([1200, 3500, 8000]);
  });

  window.addEventListener('online', () => {
    window.setTimeout(() => {
      tryFlushTelegramResultsQueue();
    }, 250);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      tryFlushTelegramResultsQueue();
      scheduleTelegramResultsQueueFlush([600, 2200]);
    }
  });
}


function shuffleArray(items) {
  const arr = [...(Array.isArray(items) ? items : [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeQuestionKeyPart(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function getQuestionKey(question) {
  if (question && question.id !== undefined && question.id !== null && question.id !== '') {
    return `id:${String(question.id)}`;
  }

  const normalizedQuestion = normalizeQuestionKeyPart(question?.question);
  const normalizedOptions = Array.isArray(question?.options)
    ? question.options.map(normalizeQuestionKeyPart).join('||')
    : '';
  const answerIndex = Number.isInteger(Number(question?.answer)) ? Number(question.answer) : '';

  return `q:${normalizedQuestion}::o:${normalizedOptions}::a:${answerIndex}`;
}

function prepareQuestionsForSelection(items) {
  return (Array.isArray(items) ? items : []).map((question, index) => {
    const sourceIndex = Number(question?.__sourceIndex);
    const normalizedSourceIndex = Number.isInteger(sourceIndex) && sourceIndex >= 0 ? sourceIndex : index;
    return {
      ...question,
      __questionKey: `${getQuestionKey(question)}::source-index:${normalizedSourceIndex}`,
      __sourceIndex: normalizedSourceIndex
    };
  });
}

function getUsedQuestionsState() {
  try {
    const raw = localStorage.getItem(USED_QUESTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsedQuestionsState(state) {
  localStorage.setItem(USED_QUESTIONS_KEY, JSON.stringify(state || {}));
}

function selectRandomQuestions(sourceQuestions, requestedCount, themeFile) {
  const selectableQuestions = prepareQuestionsForSelection(sourceQuestions);
  const totalAvailable = selectableQuestions.length;
  const totalNeeded = Math.min(Math.max(1, Number(requestedCount) || 1), totalAvailable || 0);

  if (!totalAvailable || !totalNeeded) return [];

  const usedState = getUsedQuestionsState();
  const usedForTheme = Array.isArray(usedState[themeFile]) ? usedState[themeFile] : [];
  const usedSet = new Set(usedForTheme);

  const unusedQuestions = selectableQuestions.filter(q => !usedSet.has(q.__questionKey));
  const picked = shuffleArray(unusedQuestions).slice(0, totalNeeded);

  let nextUsed;

  if (picked.length < totalNeeded) {
    const pickedKeys = new Set(picked.map(q => q.__questionKey));
    const refillPool = selectableQuestions.filter(q => !pickedKeys.has(q.__questionKey));
    picked.push(...shuffleArray(refillPool).slice(0, totalNeeded - picked.length));
    nextUsed = picked.map(q => q.__questionKey);
  } else {
    nextUsed = [...new Set([...usedForTheme, ...picked.map(q => q.__questionKey)])];
  }

  usedState[themeFile] = nextUsed;
  saveUsedQuestionsState(usedState);

  return picked.map((question) => ({ ...question }));
}

function getThemeFileOptions() {
  const configuredFiles = Array.isArray(CURRENT_SECTION_CONFIG.themeFiles)
    ? CURRENT_SECTION_CONFIG.themeFiles
    : [];

  if (configuredFiles.length) {
    return configuredFiles
      .filter((item) => item && item.file)
      .map((item) => ({
        file: String(item.file || ''),
        label: String(item.label || item.file || 'Без названия'),
        default: Boolean(item.default)
      }));
  }

  return [{
    file: getDefaultQuizThemeFile(),
    label: 'Все вопросы (Микс)',
    default: true
  }];
}

function getThemeFileLabel(fileName) {
  const normalizedFileName = String(fileName || '').trim();

  if (normalizedFileName === FAVORITES_THEME_FILE) {
    return 'Избранные вопросы';
  }

  if (normalizedFileName === MISTAKES_THEME_FILE) {
    return 'Только ошибки';
  }

  const configs = Object.values(QUIZ_SECTION_CONFIGS || {});
  for (const config of configs) {
    const match = (Array.isArray(config?.themeFiles) ? config.themeFiles : [])
      .find((item) => String(item?.file || '').trim() === normalizedFileName);
    if (match?.label) return String(match.label);
  }

  const partMatch = normalizedFileName.match(/_part_(\d+)\.json$/i);
  if (partMatch) {
    const start = (Number(partMatch[1]) - 1) * 50 + 1;
    return `Вопросы ${start}-${start + 49}`;
  }

  return normalizedFileName || 'Неизвестная тема';
}

function getThemeLabel(fileName) {
  return getThemeFileLabel(fileName);
}

function buildThemeSelectOptionsHtml() {
  const defaultThemeFile = getDefaultQuizThemeFile();
  const options = getThemeFileOptions();
  const hasExplicitDefault = options.some((item) => item.default);

  return options.map((item, index) => {
    const selected = item.default || (!hasExplicitDefault && item.file === defaultThemeFile) || (!hasExplicitDefault && index === 0);
    return `<option value="${escapeHtml(item.file)}"${selected ? ' selected' : ''}>${escapeHtml(item.label)}</option>`;
  }).join('');
}

function buildTestsFromSourcePool(sourcePool, countLimit, randomPoolKey, sourceFileForNumber = randomPoolKey) {
  const selectedQuestions = selectRandomQuestions(sourcePool, countLimit, randomPoolKey);

  return selectedQuestions.map(q => {
    const originalAnswerIndex = Number(q.answer);
    const correctText = q.options[originalAnswerIndex];
    const shuffledOptions = shuffleArray(q.options);
    const newAnswerIndex = shuffledOptions.indexOf(correctText);
    const sourceQuestionNumber = Number.isInteger(Number(q.sourceQuestionNumber))
      ? Number(q.sourceQuestionNumber)
      : getSourceQuestionNumber(q.__sourceFile || sourceFileForNumber, q.__sourceIndex);
    return {
      ...q,
      options: shuffledOptions,
      answer: newAnswerIndex,
      sourceIndex: q.__sourceIndex ?? null,
      sourceQuestionNumber
    };
  });
}

function getFavoriteQuestionsForTesting() {
  return getFavoriteQuestions()
    .map((item, index) => ({
      ...item,
      __sourceFile: FAVORITES_THEME_FILE,
      __sourceIndex: index
    }))
    .filter((item) => item.question && Array.isArray(item.options) && item.options.length > 1 && Number.isInteger(Number(item.answer)));
}


function getSectionStorageNamespace(sectionKey = CURRENT_QUIZ_SECTION) {
  return normalizeSectionKey(sectionKey);
}

function getQuestionProgressStorageKey(sectionKey = CURRENT_QUIZ_SECTION) {
  return `quizQuestionProgress_${getSectionStorageNamespace(sectionKey)}_v1`;
}

function getMistakesBankStorageKey(sectionKey = CURRENT_QUIZ_SECTION) {
  return `quizMistakesBank_${getSectionStorageNamespace(sectionKey)}_v1`;
}

function getAchievementsUnlockedStorageKey(sectionKey = CURRENT_QUIZ_SECTION) {
  return `quizAchievementsUnlocked_${getSectionStorageNamespace(sectionKey)}_v1`;
}

function readJsonStorage(storageKey, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (parsed && typeof parsed === 'object') return parsed;
  } catch (_) {}
  return fallback;
}

function getHistoryStorageKey(sectionKey = CURRENT_QUIZ_SECTION) {
  return `quizHistory_${getSectionStorageNamespace(sectionKey)}_v1`;
}

function getHistoryEntriesForSection(sectionKey = CURRENT_QUIZ_SECTION) {
  try {
    const raw = localStorage.getItem(getHistoryStorageKey(sectionKey));
    const parsed = raw ? JSON.parse(raw) : [];
    return normalizeHistoryEntries(parsed);
  } catch {
    return [];
  }
}

function getQuestionTrackingId(questionLike, fallbackIndex = null) {
  const sourceQuestionNumber = Number(questionLike?.sourceQuestionNumber);
  if (Number.isInteger(sourceQuestionNumber) && sourceQuestionNumber > 0) {
    return `n:${sourceQuestionNumber}`;
  }

  const answerQuestionIndex = Number(questionLike?.questionIndex);
  if (Number.isInteger(answerQuestionIndex) && answerQuestionIndex > 0) {
    return `qidx:${answerQuestionIndex}`;
  }

  if (Number.isInteger(fallbackIndex) && fallbackIndex >= 0) {
    return `idx:${fallbackIndex + 1}`;
  }

  const normalizedQuestion = normalizeQuestionKeyPart(questionLike?.question);
  return normalizedQuestion ? `q:${normalizedQuestion}` : '';
}

function normalizeQuestionProgressStore(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const result = {};
  Object.entries(source).forEach(([id, record]) => {
    if (!id || !record || typeof record !== 'object') return;
    result[id] = {
      id,
      sourceQuestionNumber: Number.isInteger(Number(record.sourceQuestionNumber)) ? Number(record.sourceQuestionNumber) : null,
      attempts: normalizeNonNegativeInteger(record.attempts, 0),
      correctCount: normalizeNonNegativeInteger(record.correctCount, 0),
      incorrectCount: normalizeNonNegativeInteger(record.incorrectCount, 0),
      timeoutCount: normalizeNonNegativeInteger(record.timeoutCount, 0),
      firstSeenAt: normalizePositiveTimestamp(record.firstSeenAt, 0),
      lastSeenAt: normalizePositiveTimestamp(record.lastSeenAt, 0)
    };
  });
  return result;
}

function seedQuestionProgressFromHistory(sectionKey = CURRENT_QUIZ_SECTION) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const existing = normalizeQuestionProgressStore(readJsonStorage(getQuestionProgressStorageKey(normalizedSection), {}));
  if (Object.keys(existing).length) return existing;
  const seeded = {};
  getHistoryEntriesForSection(normalizedSection).forEach((entry) => {
    (Array.isArray(entry?.answers) ? entry.answers : []).forEach((answer, index) => {
      const id = getQuestionTrackingId(answer, index);
      if (!id) return;
      const current = seeded[id] || {
        id,
        sourceQuestionNumber: Number.isInteger(Number(answer?.sourceQuestionNumber)) ? Number(answer.sourceQuestionNumber) : null,
        attempts: 0,
        correctCount: 0,
        incorrectCount: 0,
        timeoutCount: 0,
        firstSeenAt: entry.finishedAt || Date.now(),
        lastSeenAt: entry.finishedAt || Date.now()
      };
      current.attempts += 1;
      current.lastSeenAt = entry.finishedAt || Date.now();
      if (answer?.timeout) current.timeoutCount += 1;
      else if (answer?.isCorrect) current.correctCount += 1;
      else current.incorrectCount += 1;
      seeded[id] = current;
    });
  });
  if (Object.keys(seeded).length) saveQuestionProgressStore(seeded, normalizedSection);
  return seeded;
}

function getQuestionProgressStore(sectionKey = CURRENT_QUIZ_SECTION) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const current = normalizeQuestionProgressStore(readJsonStorage(getQuestionProgressStorageKey(normalizedSection), {}));
  return Object.keys(current).length ? current : seedQuestionProgressFromHistory(normalizedSection);
}

function saveQuestionProgressStore(store, sectionKey = CURRENT_QUIZ_SECTION) {
  try {
    localStorage.setItem(getQuestionProgressStorageKey(sectionKey), JSON.stringify(normalizeQuestionProgressStore(store)));
  } catch (_) {}
}

function normalizeMistakesBankStore(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const result = {};
  Object.entries(source).forEach(([id, record]) => {
    if (!id || !record || typeof record !== 'object') return;
    const options = Array.isArray(record.options) ? record.options.map((item) => String(item ?? '')) : [];
    if (!String(record.question || '').trim() || options.length < 2) return;
    const answer = Number.isInteger(Number(record.answer)) ? Number(record.answer) : null;
    if (answer === null || options[answer] === undefined) return;
    result[id] = {
      id,
      question: String(record.question || '').trim(),
      options,
      answer,
      sourceQuestionNumber: Number.isInteger(Number(record.sourceQuestionNumber)) ? Number(record.sourceQuestionNumber) : null,
      wrongCount: normalizeNonNegativeInteger(record.wrongCount, 0),
      timeoutCount: normalizeNonNegativeInteger(record.timeoutCount, 0),
      firstAddedAt: normalizePositiveTimestamp(record.firstAddedAt, Date.now()),
      lastSeenAt: normalizePositiveTimestamp(record.lastSeenAt, Date.now())
    };
  });
  return result;
}

function seedMistakesBankFromHistory(sectionKey = CURRENT_QUIZ_SECTION) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const existing = normalizeMistakesBankStore(readJsonStorage(getMistakesBankStorageKey(normalizedSection), {}));
  if (Object.keys(existing).length) return existing;
  const seeded = {};
  getHistoryEntriesForSection(normalizedSection).forEach((entry) => {
    (Array.isArray(entry?.answers) ? entry.answers : []).forEach((answer, index) => {
      const id = getQuestionTrackingId(answer, index);
      if (!id) return;
      if (answer?.isCorrect) {
        delete seeded[id];
        return;
      }
      const options = Array.isArray(answer?.options) ? answer.options.map((item) => String(item ?? '')) : [];
      const correctIndex = Number.isInteger(Number(answer?.correctIndex)) ? Number(answer.correctIndex) : null;
      if (!String(answer?.question || '').trim() || options.length < 2 || correctIndex === null || options[correctIndex] === undefined) return;
      const current = seeded[id] || {
        id,
        question: String(answer.question || '').trim(),
        options,
        answer: correctIndex,
        sourceQuestionNumber: Number.isInteger(Number(answer?.sourceQuestionNumber)) ? Number(answer.sourceQuestionNumber) : null,
        wrongCount: 0,
        timeoutCount: 0,
        firstAddedAt: entry.finishedAt || Date.now(),
        lastSeenAt: entry.finishedAt || Date.now()
      };
      if (answer?.timeout) current.timeoutCount += 1;
      else current.wrongCount += 1;
      current.lastSeenAt = entry.finishedAt || Date.now();
      seeded[id] = current;
    });
  });
  if (Object.keys(seeded).length) saveMistakesBankStore(seeded, normalizedSection);
  return seeded;
}

function getMistakesBankStore(sectionKey = CURRENT_QUIZ_SECTION) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const current = normalizeMistakesBankStore(readJsonStorage(getMistakesBankStorageKey(normalizedSection), {}));
  return Object.keys(current).length ? current : seedMistakesBankFromHistory(normalizedSection);
}

function saveMistakesBankStore(store, sectionKey = CURRENT_QUIZ_SECTION) {
  try {
    localStorage.setItem(getMistakesBankStorageKey(sectionKey), JSON.stringify(normalizeMistakesBankStore(store)));
  } catch (_) {}
}

function getMistakeQuestionsForTesting(sectionKey = CURRENT_QUIZ_SECTION) {
  return Object.values(getMistakesBankStore(sectionKey))
    .sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0))
    .map((item, index) => ({
      ...item,
      __sourceFile: MISTAKES_THEME_FILE,
      __sourceIndex: index
    }));
}

function updateQuestionProgressFromHistoryEntry(entry, sectionKey = CURRENT_QUIZ_SECTION) {
  if (!entry || !Array.isArray(entry.answers)) return getSectionProgressSnapshot(sectionKey);
  const store = getQuestionProgressStore(sectionKey);
  entry.answers.forEach((answer, index) => {
    const id = getQuestionTrackingId(answer, index);
    if (!id) return;
    const existing = store[id] || {
      id,
      sourceQuestionNumber: Number.isInteger(Number(answer?.sourceQuestionNumber)) ? Number(answer.sourceQuestionNumber) : null,
      attempts: 0,
      correctCount: 0,
      incorrectCount: 0,
      timeoutCount: 0,
      firstSeenAt: entry.finishedAt || Date.now(),
      lastSeenAt: entry.finishedAt || Date.now()
    };
    existing.attempts += 1;
    existing.lastSeenAt = entry.finishedAt || Date.now();
    if (!existing.firstSeenAt) existing.firstSeenAt = existing.lastSeenAt;
    if (answer?.timeout) existing.timeoutCount += 1;
    else if (answer?.isCorrect) existing.correctCount += 1;
    else existing.incorrectCount += 1;
    store[id] = existing;
  });
  saveQuestionProgressStore(store, sectionKey);
  return getSectionProgressSnapshot(sectionKey, store);
}

function updateMistakesBankFromHistoryEntry(entry, sectionKey = CURRENT_QUIZ_SECTION) {
  if (!entry || !Array.isArray(entry.answers)) return getMistakesSnapshot(sectionKey);
  const store = getMistakesBankStore(sectionKey);
  entry.answers.forEach((answer, index) => {
    const id = getQuestionTrackingId(answer, index);
    if (!id) return;
    if (answer?.isCorrect) {
      delete store[id];
      return;
    }
    const options = Array.isArray(answer?.options) ? answer.options.map((item) => String(item ?? '')) : [];
    const correctIndex = Number.isInteger(Number(answer?.correctIndex)) ? Number(answer.correctIndex) : null;
    if (!String(answer?.question || '').trim() || options.length < 2 || correctIndex === null || options[correctIndex] === undefined) {
      return;
    }
    const existing = store[id] || {
      id,
      question: String(answer.question || '').trim(),
      options,
      answer: correctIndex,
      sourceQuestionNumber: Number.isInteger(Number(answer?.sourceQuestionNumber)) ? Number(answer.sourceQuestionNumber) : null,
      wrongCount: 0,
      timeoutCount: 0,
      firstAddedAt: entry.finishedAt || Date.now(),
      lastSeenAt: entry.finishedAt || Date.now()
    };
    existing.question = String(answer.question || existing.question || '').trim();
    existing.options = options;
    existing.answer = correctIndex;
    existing.sourceQuestionNumber = Number.isInteger(Number(answer?.sourceQuestionNumber)) ? Number(answer.sourceQuestionNumber) : existing.sourceQuestionNumber;
    existing.lastSeenAt = entry.finishedAt || Date.now();
    if (answer?.timeout) existing.timeoutCount += 1;
    else existing.wrongCount += 1;
    store[id] = existing;
  });
  saveMistakesBankStore(store, sectionKey);
  return getMistakesSnapshot(sectionKey, store);
}

function getSectionTotalQuestionCount(sectionKey = CURRENT_QUIZ_SECTION) {
  return Number(QUIZ_SECTION_CONFIGS[normalizeSectionKey(sectionKey)]?.totalQuestionCount) || 0;
}

function getSectionProgressSnapshot(sectionKey = CURRENT_QUIZ_SECTION, progressStore = null) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const store = progressStore || getQuestionProgressStore(normalizedSection);
  const studiedCount = Object.keys(store).length;
  const totalCount = getSectionTotalQuestionCount(normalizedSection);
  const percent = totalCount > 0 ? Math.min(100, (studiedCount / totalCount) * 100) : 0;
  return {
    sectionKey: normalizedSection,
    label: getSectionLabel(normalizedSection),
    studiedCount,
    totalCount,
    percent,
    percentLabel: `${percent.toFixed(1)}%`
  };
}

function getMistakesSnapshot(sectionKey = CURRENT_QUIZ_SECTION, mistakesStore = null) {
  const store = mistakesStore || getMistakesBankStore(sectionKey);
  const remainingCount = Object.keys(store).length;
  return {
    remainingCount,
    label: remainingCount === 1 ? '1 ошибка ждёт повторения' : `${remainingCount} ошибок ждут повторения`
  };
}

function getStatsEntriesForSection(sectionKey = CURRENT_QUIZ_SECTION) {
  const normalizedSection = normalizeSectionKey(sectionKey);
  const storageKey = `quizStats_${getSectionStorageNamespace(normalizedSection)}_v1`;
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    const normalized = normalizeStatsEntries(parsed);
    const historySeed = getHistoryEntriesForSection(normalizedSection)
      .map(buildStatsSummaryFromHistoryEntry)
      .filter(Boolean);
    const combined = normalizeStatsEntries([...normalized, ...historySeed]);

    if (JSON.stringify(parsed) !== JSON.stringify(combined)) {
      localStorage.setItem(storageKey, JSON.stringify(combined));
    }

    return combined;
  } catch {
    const historySeed = getHistoryEntriesForSection(sectionKey)
      .map(buildStatsSummaryFromHistoryEntry)
      .filter(Boolean);
    return normalizeStatsEntries(historySeed);
  }
}

function computeDailyStreakSnapshot(sectionKey = CURRENT_QUIZ_SECTION) {
  const entries = getStatsEntriesForSection(sectionKey).sort((a, b) => a.finishedAt - b.finishedAt);
  const uniqueDays = [...new Set(entries.map((entry) => getDayKey(entry.finishedAt)).filter(Boolean))]
    .map((day) => new Date(`${day}T00:00:00`).getTime())
    .sort((a, b) => a - b);

  let best = 0;
  let current = 0;
  let lastDay = null;
  uniqueDays.forEach((dayTs) => {
    if (lastDay !== null && dayTs - lastDay === 86400000) current += 1;
    else current = 1;
    best = Math.max(best, current);
    lastDay = dayTs;
  });

  let liveCurrent = 0;
  if (uniqueDays.length) {
    const today = getStartOfTodayTimestamp();
    const latest = uniqueDays[uniqueDays.length - 1];
    const dayDiff = Math.round((today - latest) / 86400000);
    if (dayDiff === 0 || dayDiff === 1) {
      liveCurrent = 1;
      for (let index = uniqueDays.length - 1; index > 0; index -= 1) {
        if (uniqueDays[index] - uniqueDays[index - 1] === 86400000) liveCurrent += 1;
        else break;
      }
    }
  }

  return {
    current: liveCurrent,
    best: Math.max(best, liveCurrent),
    label: liveCurrent > 0 ? `${liveCurrent} дн.` : '0 дн.'
  };
}

function getUnlockedAchievementIds(sectionKey = CURRENT_QUIZ_SECTION) {
  const storageKey = getAchievementsUnlockedStorageKey(sectionKey);
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(raw) ? raw.map((item) => String(item || '')).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveUnlockedAchievementIds(ids, sectionKey = CURRENT_QUIZ_SECTION) {
  try {
    localStorage.setItem(getAchievementsUnlockedStorageKey(sectionKey), JSON.stringify([...new Set((Array.isArray(ids) ? ids : []).map((item) => String(item || '')).filter(Boolean))]));
  } catch (_) {}
}


const ACHIEVEMENTS_CONFIG = [
  {
    id: 'streak_7', icon: '🔥', title: 'Неделя без пропусков',
    description: 'Держите серию 7 дней подряд',
    progress: ({ streak }) => ({ current: streak?.current || 0, target: 7, label: `${streak?.current || 0} / 7 дней подряд` })
  },
  {
    id: 'streak_14', icon: '🔥', title: 'Две недели ритма',
    description: 'Держите серию 14 дней подряд',
    progress: ({ streak }) => ({ current: streak?.current || 0, target: 14, label: `${streak?.current || 0} / 14 дней подряд` })
  },
  {
    id: 'streak_30', icon: '🔥', title: 'Месяц дисциплины',
    description: 'Держите серию 30 дней подряд',
    progress: ({ streak }) => ({ current: streak?.current || 0, target: 30, label: `${streak?.current || 0} / 30 дней подряд` })
  },
  {
    id: 'streak_60', icon: '🔥', title: 'Железная серия',
    description: 'Держите серию 60 дней подряд',
    progress: ({ streak }) => ({ current: streak?.current || 0, target: 60, label: `${streak?.current || 0} / 60 дней подряд` })
  },
  {
    id: 'tests_25', icon: '🏁', title: '25 завершённых тестов',
    description: 'Полностью завершите 25 тестов',
    progress: ({ completedEntries }) => ({ current: completedEntries?.length || 0, target: 25, label: `${completedEntries?.length || 0} / 25 завершённых` })
  },
  {
    id: 'tests_50', icon: '🏁', title: '50 завершённых тестов',
    description: 'Полностью завершите 50 тестов',
    progress: ({ completedEntries }) => ({ current: completedEntries?.length || 0, target: 50, label: `${completedEntries?.length || 0} / 50 завершённых` })
  },
  {
    id: 'tests_100', icon: '🏁', title: '100 завершённых тестов',
    description: 'Полностью завершите 100 тестов',
    progress: ({ completedEntries }) => ({ current: completedEntries?.length || 0, target: 100, label: `${completedEntries?.length || 0} / 100 завершённых` })
  },
  {
    id: 'answers_100', icon: '🧠', title: '100 ответов',
    description: 'Ответьте на 100 вопросов',
    progress: ({ stats }) => ({ current: stats?.totalAnsweredQuestions || 0, target: 100, label: `${stats?.totalAnsweredQuestions || 0} / 100 ответов` })
  },
  {
    id: 'answers_500', icon: '🧠', title: '500 ответов',
    description: 'Ответьте на 500 вопросов',
    progress: ({ stats }) => ({ current: stats?.totalAnsweredQuestions || 0, target: 500, label: `${stats?.totalAnsweredQuestions || 0} / 500 ответов` })
  },
  {
    id: 'answers_1000', icon: '🧠', title: '1000 ответов',
    description: 'Ответьте на 1000 вопросов',
    progress: ({ stats }) => ({ current: stats?.totalAnsweredQuestions || 0, target: 1000, label: `${stats?.totalAnsweredQuestions || 0} / 1000 ответов` })
  },
  {
    id: 'answers_2500', icon: '🧠', title: '2500 ответов',
    description: 'Ответьте на 2500 вопросов',
    progress: ({ stats }) => ({ current: stats?.totalAnsweredQuestions || 0, target: 2500, label: `${stats?.totalAnsweredQuestions || 0} / 2500 ответов` })
  },
  {
    id: 'answers_5000', icon: '🧠', title: '5000 ответов',
    description: 'Ответьте на 5000 вопросов',
    progress: ({ stats }) => ({ current: stats?.totalAnsweredQuestions || 0, target: 5000, label: `${stats?.totalAnsweredQuestions || 0} / 5000 ответов` })
  },
  {
    id: 'perfect_3', icon: '💯', title: '3 идеальных теста',
    description: 'Сделайте 3 полных теста без ошибок',
    progress: ({ perfectEntries }) => ({ current: perfectEntries || 0, target: 3, label: `${perfectEntries || 0} / 3 идеальных` })
  },
  {
    id: 'perfect_10', icon: '💯', title: '10 идеальных тестов',
    description: 'Сделайте 10 полных тестов без ошибок',
    progress: ({ perfectEntries }) => ({ current: perfectEntries || 0, target: 10, label: `${perfectEntries || 0} / 10 идеальных` })
  },
  {
    id: 'perfect_25', icon: '💯', title: '25 идеальных тестов',
    description: 'Сделайте 25 полных тестов без ошибок',
    progress: ({ perfectEntries }) => ({ current: perfectEntries || 0, target: 25, label: `${perfectEntries || 0} / 25 идеальных` })
  },
  {
    id: 'speed_5', icon: '⚡', title: '5 тестов на скорость',
    description: 'Полностью завершите 5 тестов на скорость',
    progress: ({ speedCompletedCount }) => ({ current: speedCompletedCount || 0, target: 5, label: `${speedCompletedCount || 0} / 5 быстрых тестов` })
  },
  {
    id: 'speed_15', icon: '⚡', title: '15 тестов на скорость',
    description: 'Полностью завершите 15 тестов на скорость',
    progress: ({ speedCompletedCount }) => ({ current: speedCompletedCount || 0, target: 15, label: `${speedCompletedCount || 0} / 15 быстрых тестов` })
  },
  {
    id: 'speed_30', icon: '⚡', title: '30 тестов на скорость',
    description: 'Полностью завершите 30 тестов на скорость',
    progress: ({ speedCompletedCount }) => ({ current: speedCompletedCount || 0, target: 30, label: `${speedCompletedCount || 0} / 30 быстрых тестов` })
  },
  {
    id: 'untimed_5', icon: '🕊️', title: '5 тестов без времени',
    description: 'Полностью завершите 5 тестов без времени',
    progress: ({ untimedCompletedCount }) => ({ current: untimedCompletedCount || 0, target: 5, label: `${untimedCompletedCount || 0} / 5 без времени` })
  },
  {
    id: 'untimed_20', icon: '🕊️', title: '20 тестов без времени',
    description: 'Полностью завершите 20 тестов без времени',
    progress: ({ untimedCompletedCount }) => ({ current: untimedCompletedCount || 0, target: 20, label: `${untimedCompletedCount || 0} / 20 без времени` })
  },
  {
    id: 'accuracy_80_200', icon: '🎯', title: 'Точность 80%',
    description: 'Сохраняйте 80% точности после 200 ответов',
    progress: ({ stats }) => {
      const answered = stats?.totalAnsweredQuestions || 0;
      const accuracy = Math.round(stats?.overallCorrectPercent || 0);
      const percent = Math.round(Math.min(answered / 200, 1, accuracy / 80) * 100);
      return { current: percent, target: 100, percent, unlocked: answered >= 200 && accuracy >= 80, label: `${accuracy}% / 80% • ${answered}/200 ответов` };
    }
  },
  {
    id: 'accuracy_85_500', icon: '🎯', title: 'Точность 85%',
    description: 'Сохраняйте 85% точности после 500 ответов',
    progress: ({ stats }) => {
      const answered = stats?.totalAnsweredQuestions || 0;
      const accuracy = Math.round(stats?.overallCorrectPercent || 0);
      const percent = Math.round(Math.min(answered / 500, 1, accuracy / 85) * 100);
      return { current: percent, target: 100, percent, unlocked: answered >= 500 && accuracy >= 85, label: `${accuracy}% / 85% • ${answered}/500 ответов` };
    }
  },
  {
    id: 'accuracy_90_1000', icon: '🎯', title: 'Точность 90%',
    description: 'Сохраняйте 90% точности после 1000 ответов',
    progress: ({ stats }) => {
      const answered = stats?.totalAnsweredQuestions || 0;
      const accuracy = Math.round(stats?.overallCorrectPercent || 0);
      const percent = Math.round(Math.min(answered / 1000, 1, accuracy / 90) * 100);
      return { current: percent, target: 100, percent, unlocked: answered >= 1000 && accuracy >= 90, label: `${accuracy}% / 90% • ${answered}/1000 ответов` };
    }
  },
  {
    id: 'progress_25', icon: '📈', title: 'Изучено 25%',
    description: 'Закройте четверть банка вопросов раздела',
    progress: ({ progress }) => ({ current: Math.round(progress?.percent || 0), target: 25, label: `${progress?.studiedCount || 0}/${progress?.totalCount || 0} вопросов • ${Number(progress?.percent || 0).toFixed(1)}%` })
  },
  {
    id: 'progress_50', icon: '📈', title: 'Изучено 50%',
    description: 'Закройте половину банка вопросов раздела',
    progress: ({ progress }) => ({ current: Math.round(progress?.percent || 0), target: 50, label: `${progress?.studiedCount || 0}/${progress?.totalCount || 0} вопросов • ${Number(progress?.percent || 0).toFixed(1)}%` })
  },
  {
    id: 'progress_75', icon: '📈', title: 'Изучено 75%',
    description: 'Закройте 75% банка вопросов раздела',
    progress: ({ progress }) => ({ current: Math.round(progress?.percent || 0), target: 75, label: `${progress?.studiedCount || 0}/${progress?.totalCount || 0} вопросов • ${Number(progress?.percent || 0).toFixed(1)}%` })
  },
  {
    id: 'progress_100', icon: '📈', title: 'Весь раздел изучен',
    description: 'Изучите 100% вопросов текущего раздела',
    progress: ({ progress }) => ({ current: Math.round(progress?.percent || 0), target: 100, label: `${progress?.studiedCount || 0}/${progress?.totalCount || 0} вопросов • ${Number(progress?.percent || 0).toFixed(1)}%` })
  },
  {
    id: 'marathon_10', icon: '🏋️', title: 'Марафонец',
    description: 'Завершите 10 длинных тестов по 50+ вопросов',
    progress: ({ longCompleted50 }) => ({ current: longCompleted50 || 0, target: 10, label: `${longCompleted50 || 0} / 10 длинных тестов` })
  },
  {
    id: 'discipline_50', icon: '🛡️', title: 'Железная дисциплина',
    description: 'Сохраняйте 90% завершения при 50 попытках',
    progress: ({ stats }) => {
      const attempts = stats?.totalAttempts || 0;
      const completedRate = Math.round(stats?.completedRate || 0);
      const percent = Math.round(Math.min(attempts / 50, 1, completedRate / 90) * 100);
      return { current: percent, target: 100, percent, unlocked: attempts >= 50 && completedRate >= 90, label: `${completedRate}% завершения • ${attempts}/50 попыток` };
    }
  },
  {
    id: 'mistake_cleaner', icon: '🧹', title: 'Чистая база ошибок',
    description: 'После 200 ответов полностью очистите режим ошибок',
    progress: ({ stats, mistakes }) => {
      const answered = stats?.totalAnsweredQuestions || 0;
      const remaining = mistakes?.remainingCount || 0;
      const percent = answered < 200 ? Math.round(Math.min(answered / 200, 1) * 80) : (remaining === 0 ? 100 : 85);
      return { current: percent, target: 100, percent, unlocked: answered >= 200 && remaining === 0, label: `${answered}/200 ответов • ошибок осталось: ${remaining}` };
    }
  }
];

function buildAchievementContext(sectionKey = CURRENT_QUIZ_SECTION) {
  const stats = computeStatsSnapshotForSection(sectionKey);
  const progress = getSectionProgressSnapshot(sectionKey);
  const streak = computeDailyStreakSnapshot(sectionKey);
  const mistakes = getMistakesSnapshot(sectionKey);
  const statsEntries = getStatsEntriesForSection(sectionKey);
  const completedEntries = statsEntries.filter(isCompletedStatsEntry);
  const perfectEntries = completedEntries.filter((entry) => entry.answeredQuestions > 0 && entry.score === entry.answeredQuestions).length;
  const speedCompletedCount = completedEntries.filter((entry) => isSpeedTestMode(entry.testMode)).length;
  const untimedCompletedCount = completedEntries.filter((entry) => isUntimedTestMode(entry.testMode)).length;
  const longCompleted50 = completedEntries.filter((entry) => (entry.plannedQuestions || 0) >= 50).length;
  return {
    stats,
    progress,
    streak,
    mistakes,
    statsEntries,
    completedEntries,
    perfectEntries,
    speedCompletedCount,
    untimedCompletedCount,
    longCompleted50
  };
}

function evaluateAndPersistAchievements(sectionKey = CURRENT_QUIZ_SECTION) {
  const context = buildAchievementContext(sectionKey);
  const previouslyUnlocked = new Set(getUnlockedAchievementIds(sectionKey));
  const currentlyUnlocked = ACHIEVEMENTS_CONFIG.filter((item) => {
    try {
      return buildAchievementProgressInfo(item, context).unlocked;
    } catch (_) {
      return false;
    }
  });
  const currentlyUnlockedIds = currentlyUnlocked.map((item) => item.id);
  const mergedUnlockedIds = [...new Set([...previouslyUnlocked, ...currentlyUnlockedIds])].filter((id) =>
    ACHIEVEMENTS_CONFIG.some((item) => item.id === id)
  );
  const mergedUnlockedIdSet = new Set(mergedUnlockedIds);
  const unlocked = ACHIEVEMENTS_CONFIG.filter((item) => mergedUnlockedIdSet.has(item.id));
  const newlyUnlocked = currentlyUnlocked.filter((item) => !previouslyUnlocked.has(item.id));
  saveUnlockedAchievementIds(mergedUnlockedIds, sectionKey);
  return {
    context,
    unlocked,
    newlyUnlocked,
    totalAvailable: ACHIEVEMENTS_CONFIG.length,
    totalUnlocked: mergedUnlockedIds.length
  };
}

function buildMenuRetentionStripHtml() {
  const streak = computeDailyStreakSnapshot(CURRENT_QUIZ_SECTION);
  const achievements = getAchievementSnapshotSafe(CURRENT_QUIZ_SECTION);
  const totalAchievements = achievements.totalAvailable || ACHIEVEMENTS_CONFIG.length;
  return `
    <div class="retention-pill retention-pill-streak"><span>🔥</span><b>${streak.current}</b><small>серия</small></div>
    <div class="retention-pill retention-pill-achievements"><span>🏅</span><b>${achievements.totalUnlocked}/${totalAchievements}</b><small>достижения</small></div>
  `;
}

function updateThemeHelperNote() {
  const note = document.getElementById('theme-helper-note');
  const rangeStart = document.getElementById('question-range-start');
  const rangeEnd = document.getElementById('question-range-end');
  const selectedTheme = getSelectedTheme();
  if (!note) return;

  const disableRange = selectedTheme === FAVORITES_THEME_FILE || selectedTheme === MISTAKES_THEME_FILE;
  [rangeStart, rangeEnd].forEach((input) => {
    if (!input) return;
    input.disabled = disableRange;
    if (disableRange) input.value = '';
  });

  if (selectedTheme === MISTAKES_THEME_FILE) {
    const mistakes = getMistakesSnapshot(CURRENT_QUIZ_SECTION);
    note.classList.remove('hidden');
    note.textContent = `Ошибок в этом режиме: ${mistakes.remainingCount}`;
    return;
  }

  if (selectedTheme === FAVORITES_THEME_FILE) {
    note.textContent = '';
    note.classList.add('hidden');
    return;
  }

  note.textContent = '';
  note.classList.add('hidden');
}

function buildSectionProgressHtml(sectionKey) {
  const progress = getSectionProgressSnapshot(sectionKey);
  return `
    <div class="section-progress-card">
      <div class="section-progress-head">
        <span class="section-progress-label">Прогресс</span>
        <span class="section-progress-percent">${escapeHtml(progress.percentLabel)}</span>
      </div>
      <div class="section-progress-bar"><span style="width:${Math.min(100, Math.max(0, progress.percent)).toFixed(1)}%"></span></div>
      <div class="section-progress-meta">Изучено: ${escapeHtml(String(progress.studiedCount))} / ${escapeHtml(String(progress.totalCount || 0))}</div>
    </div>
  `;
}

function replaceStoredHistoryEntry(entry) {
  if (!entry?.id) return;
  const history = getHistory();
  const nextHistory = history.map((item) => item?.id === entry.id ? { ...item, ...entry } : item);
  saveHistory(nextHistory);
}

function buildResultPercent(entry) {
  const answeredCount = Number(entry?.totalQuestions) || 0;
  if (!answeredCount) return 0;
  return (Number(entry?.score) || 0) / answeredCount * 100;
}

function enrichHistoryEntryWithRetentionData(entry) {
  if (!entry) return entry;
  const progress = updateQuestionProgressFromHistoryEntry(entry, CURRENT_QUIZ_SECTION);
  const mistakes = updateMistakesBankFromHistoryEntry(entry, CURRENT_QUIZ_SECTION);
  const streak = computeDailyStreakSnapshot(CURRENT_QUIZ_SECTION);
  const achievements = getAchievementSnapshotSafe(CURRENT_QUIZ_SECTION);
  entry.sectionProgressSnapshot = progress;
  entry.mistakeSummary = mistakes;
  entry.dailyStreakSnapshot = streak;
  entry.resultPercent = buildResultPercent(entry);
  entry.achievementSnapshot = {
    totalAvailable: achievements.totalAvailable,
    totalUnlocked: achievements.totalUnlocked,
    newlyUnlocked: achievements.newlyUnlocked.map((item) => ({ id: item.id, icon: item.icon, title: item.title, description: item.description }))
  };
  entry.premiumSummary = {
    isPremium: isPremiumModeAvailableForCurrentSection() || isCurrentUserPremium(),
    label: (isPremiumModeAvailableForCurrentSection() || isCurrentUserPremium()) ? USER_NAME_BADGE_PREMIUM_SUBTITLE : USER_NAME_BADGE_TEMPORARY_SUBTITLE
  };
  replaceStoredHistoryEntry(entry);
  return entry;
}

function getResultMoodText(percent) {
  const value = Number(percent) || 0;
  if (value >= 95) return 'Почти безупречно. Такой темп уже похож на уверенную сдачу.';
  if (value >= 85) return 'Очень сильный результат. Осталось только закрепить темп.';
  if (value >= 70) return 'Неплохо. База есть, но слабые места ещё можно дожать.';
  if (value >= 50) return 'Результат рабочий, но нужен повтор ошибок и ещё один круг практики.';
  return 'Сейчас главное — не скорость, а повтор ошибок и добивание базы.';
}

function buildNewAchievementsHtml(snapshot) {
  const list = Array.isArray(snapshot?.newlyUnlocked) ? snapshot.newlyUnlocked : [];
  if (!list.length) return '';
  return `
    <div class="result-achievements">
      <div class="result-achievements-title">Новые достижения</div>
      <div class="result-achievements-list">
        ${list.map((item) => `
          <div class="result-achievement-chip">
            <span>${escapeHtml(item.icon || '🏅')}</span>
            <div>
              <b>${escapeHtml(item.title || 'Достижение')}</b>
              <small>${escapeHtml(item.description || '')}</small>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function buildTestResultMarkup(entry) {
  const answeredCount = Number(entry?.totalQuestions) || 0;
  const plannedQuestions = Number(entry?.plannedQuestions) || answeredCount;
  const percent = Number(entry?.resultPercent ?? buildResultPercent(entry));
  const progress = entry?.sectionProgressSnapshot || getSectionProgressSnapshot(CURRENT_QUIZ_SECTION);
  const streak = entry?.dailyStreakSnapshot || computeDailyStreakSnapshot(CURRENT_QUIZ_SECTION);
  const mistakes = entry?.mistakeSummary || getMistakesSnapshot(CURRENT_QUIZ_SECTION);
  const achievementSnapshot = entry?.achievementSnapshot || { totalUnlocked: getUnlockedAchievementIds(CURRENT_QUIZ_SECTION).length, totalAvailable: ACHIEVEMENTS_CONFIG.length, newlyUnlocked: [] };
  const premiumLabel = entry?.premiumSummary?.label || (isCurrentUserPremium() ? USER_NAME_BADGE_PREMIUM_SUBTITLE : USER_NAME_BADGE_TEMPORARY_SUBTITLE);
  const isMistakeMode = entry?.themeFile === MISTAKES_THEME_FILE;
  const correctedLabel = isMistakeMode
    ? `<div class="result-note">❗ После теста в режиме ошибок осталось: <b>${escapeHtml(String(mistakes.remainingCount))}</b></div>`
    : '';
  const earlyFinishNote = answeredCount < plannedQuestions
    ? `<div class="result-note">Тест завершён досрочно: отвечено ${escapeHtml(String(answeredCount))} из ${escapeHtml(String(plannedQuestions))}</div>`
    : '<div class="result-note">Тест завершён полностью</div>';

  return `
    <div class="result-shell">
      <div class="result-hero">
        <div>
          <div class="result-title">Тест завершён</div>
          <div class="result-subtitle">${escapeHtml(getResultMoodText(percent))}</div>
        </div>
        <div class="result-score-circle">${escapeHtml(percent.toFixed(0))}%</div>
      </div>
      <div class="result-status-row">
        <span class="result-status-chip">${escapeHtml(premiumLabel)}</span>
        <span class="result-status-chip">${escapeHtml(entry?.modeLabel || getTestModeLabel(entry?.testMode))}</span>
        <span class="result-status-chip">${escapeHtml(entry?.themeLabel || '—')}</span>
      </div>
      <div class="result-grid">
        <div class="result-metric"><span>🆔</span><div><b>${escapeHtml(entry?.id || '—')}</b><small>ID попытки</small></div></div>
        <div class="result-metric"><span>✅</span><div><b>${escapeHtml(String(entry?.score || 0))}/${escapeHtml(String(answeredCount))}</b><small>правильных ответов</small></div></div>
        <div class="result-metric"><span>⏱</span><div><b>${escapeHtml(entry?.durationLabel || formatDuration(entry?.durationSeconds || 0))}</b><small>длительность</small></div></div>
        <div class="result-metric"><span>📅</span><div><b>${escapeHtml(formatDateTimeToMinute(entry?.finishedAt || Date.now()))}</b><small>время завершения</small></div></div>
        <div class="result-metric"><span>🔥</span><div><b>${escapeHtml(String(streak.current))} дн.</b><small>серия • лучший ${escapeHtml(String(streak.best))}</small></div></div>
        <div class="result-metric"><span>🏅</span><div><b>${escapeHtml(String(achievementSnapshot.totalUnlocked))}/${escapeHtml(String(achievementSnapshot.totalAvailable))}</b><small>достижений открыто</small></div></div>
      </div>
      <div class="result-progress-block">
        <div class="result-progress-head"><b>Прогресс раздела</b><span>${escapeHtml(progress.percentLabel)}</span></div>
        <div class="section-progress-bar large"><span style="width:${Math.min(100, Math.max(0, progress.percent)).toFixed(1)}%"></span></div>
        <div class="result-progress-meta">Изучено в тестах: ${escapeHtml(String(progress.studiedCount))} / ${escapeHtml(String(progress.totalCount || 0))}</div>
      </div>
      ${earlyFinishNote}
      ${correctedLabel}
      ${buildNewAchievementsHtml(achievementSnapshot)}
      <div class="result-actions-stack">
        <button class="main" onclick="startReview()">📋 Просмотреть ответы</button>
        <button class="main" onclick="openHistoryModal()">🕘 Открыть историю</button>
        <button class="main" onclick="navigateWithLoader(getQuizHomePagePath(), { label: 'Возвращаемся в меню' })">🏠 В главное меню</button>
      </div>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getHistoryTimestamp(entry) {
  if (!entry || typeof entry !== 'object') return 0;
  const finishedAt = Number(entry.finishedAt);
  if (Number.isFinite(finishedAt) && finishedAt > 0) return finishedAt;
  const startedAt = Number(entry.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0) return startedAt;
  return 0;
}

function normalizeNonNegativeInteger(value, fallback = 0) {
  const numeric = Number(value);
  if (Number.isFinite(numeric) && numeric >= 0) {
    return Math.floor(numeric);
  }
  return fallback;
}

function normalizePositiveTimestamp(value, fallback = 0) {
  const numeric = Number(value);
  if (Number.isFinite(numeric) && numeric > 0) {
    return Math.floor(numeric);
  }
  return fallback;
}

function normalizeHistoryEntryRecord(entry) {
  if (!entry || typeof entry !== 'object' || !entry.id) return null;

  const startedAt = normalizePositiveTimestamp(entry.startedAt);
  if (!startedAt) return null;

  const finishedAt = normalizePositiveTimestamp(entry.finishedAt, startedAt);
  if (finishedAt < startedAt) return null;

  const answers = Array.isArray(entry.answers)
    ? entry.answers.filter((answer) => answer && typeof answer === 'object')
    : [];
  const answeredFromAnswers = answers.length;
  const rawTotalQuestions = normalizeNonNegativeInteger(entry.totalQuestions, 0);
  const totalQuestions = Math.max(rawTotalQuestions, answeredFromAnswers);
  const rawPlannedQuestions = normalizeNonNegativeInteger(entry.plannedQuestions, 0);
  const plannedQuestions = Math.max(rawPlannedQuestions, totalQuestions);
  const score = normalizeNonNegativeInteger(entry.score, 0);
  const completionType = entry.completionType || 'finished';
  const isInterruptedAttempt = completionType === 'tab_closed' || completionType === 'stopped_early' || !!entry.stopReason;

  if (plannedQuestions <= 0) {
    return null;
  }

  if (totalQuestions <= 0 && !isInterruptedAttempt) {
    return null;
  }

  if (score > Math.max(totalQuestions, plannedQuestions)) {
    return null;
  }

  const derivedDuration = Math.max(1, Math.round((finishedAt - startedAt) / 1000));
  const durationSeconds = Math.max(1, normalizeNonNegativeInteger(entry.durationSeconds, derivedDuration));
  const telegramUserMeta = {
    userId: normalizeTelegramUserId(entry?.telegramUserMeta?.userId),
    username: normalizeTelegramUsername(entry?.telegramUserMeta?.username)
  };

  return {
    ...entry,
    minuteSeed: getMinuteSeed(startedAt),
    userName: normalizeUserDisplayName(entry.userName || '—') || '—',
    telegramUserMeta,
    startedAt,
    startedAtLabel: formatDateTimeToMinute(startedAt),
    finishedAt,
    finishedAtLabel: formatDateTimeToMinute(finishedAt),
    durationSeconds,
    durationLabel: entry.durationLabel || formatDuration(durationSeconds),
    score,
    totalQuestions,
    plannedQuestions,
    themeLabel: entry.themeLabel || getThemeLabel(entry.themeFile),
    testMode: normalizeTestMode(entry.testMode),
    modeLabel: entry.modeLabel || getTestModeLabel(entry.testMode),
    cheatLog: Array.isArray(entry.cheatLog) ? entry.cheatLog : [],
    completionType,
    stopReason: entry.stopReason || null,
    stopLabel: entry.stopLabel || null,
    frontendMeta: normalizeFrontEndMeta(entry.frontendMeta),
    answers
  };
}

function normalizeHistoryEntries(history) {
  if (!Array.isArray(history)) return [];

  const byId = new Map();
  history.forEach((item) => {
    const normalizedItem = normalizeHistoryEntryRecord(item);
    if (!normalizedItem?.id) return;

    const existing = byId.get(normalizedItem.id);
    if (!existing || getHistoryTimestamp(existing) <= getHistoryTimestamp(normalizedItem)) {
      byId.set(normalizedItem.id, normalizedItem);
    }
  });

  const normalized = Array.from(byId.values())
    .sort((a, b) => getHistoryTimestamp(a) - getHistoryTimestamp(b));

  return normalized.length > MAX_HISTORY_ENTRIES
    ? normalized.slice(-MAX_HISTORY_ENTRIES)
    : normalized;
}

function getHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const normalized = normalizeHistoryEntries(parsed);

    if (JSON.stringify(parsed) !== JSON.stringify(normalized)) {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(normalized));
    }

    return normalized;
  } catch {
    return [];
  }
}

function saveHistory(history) {
  const normalized = normalizeHistoryEntries(history);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(normalized));
}

function generateHistoryId(timestamp) {
  const history = getHistory();
  const minuteSeed = getMinuteSeed(timestamp);
  const sameMinuteCount = history.filter(item => item.minuteSeed === minuteSeed).length + 1;

  const partA = (minuteSeed * 37 + 73) % 100000000;
  const partB = ((minuteSeed % 1000000) * (sameMinuteCount + 11) + 97) % 1000000;
  const digitSum = String(minuteSeed)
    .split('')
    .reduce((sum, digit) => sum + Number(digit), 0);
  const checksum = (digitSum * 19 + sameMinuteCount * 7 + (partA % 97)) % 1000;

  return `H-${String(partA).padStart(8, '0')}-${String(partB).padStart(6, '0')}-${String(checksum).padStart(3, '0')}`;
}

function downloadTextFile(fileName, content, mimeType = 'application/json;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function isAgreementAccepted() {
  return localStorage.getItem(AGREEMENT_STATUS_KEY) === 'accepted'
    && localStorage.getItem(AGREEMENT_VERSION_KEY) === AGREEMENT_VERSION;
}

function setAgreementAccepted() {
  localStorage.setItem(AGREEMENT_STATUS_KEY, 'accepted');
  localStorage.setItem(AGREEMENT_VERSION_KEY, AGREEMENT_VERSION);
  localStorage.setItem(AGREEMENT_ACCEPTED_AT_KEY, String(Date.now()));
}

function setAgreementDeclined() {
  localStorage.setItem(AGREEMENT_STATUS_KEY, 'declined');
  localStorage.setItem(AGREEMENT_VERSION_KEY, AGREEMENT_VERSION);
}

function initAgreementUi() {
  if (agreementUiReady) return;
  agreementUiReady = true;

  const overlay = document.createElement('div');
  overlay.id = 'agreement-overlay';
  overlay.className = 'agreement-overlay hidden';
  overlay.innerHTML = `
    <div class="agreement-panel">
      <div class="agreement-badge">Важно</div>
      <h2 class="agreement-title">Пользовательское соглашение</h2>
      <p class="agreement-lead">Для продолжения нужно принять условия использования бота.</p>

      <div id="agreement-short" class="agreement-short">
        <div>• честное прохождение тестов без читерства;</div>
        <div>• запрет на вмешательство в работу бота и подделку результатов;</div>
        <div>• фиксация подозрительных действий во время прохождения теста.</div>
      </div>

      <div id="agreement-text" class="agreement-text hidden" style="padding:10px;"><iframe src="${AGREEMENT_DOCUMENT_PATH}?embed=1" title="Пользовательское соглашение" loading="lazy" style="width:100%;height:min(58vh,560px);border:0;border-radius:18px;background:#ffffff;"></iframe></div>

      <div class="agreement-actions">
        <button id="agreement-read" class="main secondary">Прочитать соглашение</button>
        <button id="agreement-decline" class="main danger">Отклонить</button>
        <button id="agreement-accept" class="main">Принять</button>
      </div>

      <div id="agreement-status" class="agreement-status hidden"></div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#agreement-read')?.addEventListener('click', () => {
    const text = overlay.querySelector('#agreement-text');
    const readBtn = overlay.querySelector('#agreement-read');
    if (!text || !readBtn) return;
    text.classList.toggle('hidden');
    readBtn.textContent = text.classList.contains('hidden') ? 'Прочитать соглашение' : 'Скрыть соглашение';
  });

  overlay.querySelector('#agreement-accept')?.addEventListener('click', () => {
    setAgreementAccepted();
    hideAgreementOverlay();
    bootstrapApplicationState();
  });

  overlay.querySelector('#agreement-decline')?.addEventListener('click', () => {
    setAgreementDeclined();
    showAgreementDeclinedState();
  });
}

function showAgreementOverlay() {
  initAntiCopyProtection();
initAgreementUi();
  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  document.getElementById('agreement-overlay')?.classList.remove('hidden');
}

function hideAgreementOverlay() {
  document.body.classList.remove('agreement-page-locked');
  document.body.classList.remove('app-surface-open');
  document.getElementById('agreement-overlay')?.classList.add('hidden');
}

function showAgreementDeclinedState() {
  initAgreementUi();
  const overlay = document.getElementById('agreement-overlay');
  const status = document.getElementById('agreement-status');
  if (!overlay || !status) return;

  status.classList.remove('hidden');
  status.innerHTML = 'Вы отклонили соглашение. Без его принятия доступ к боту закрыт.';

  const acceptBtn = overlay.querySelector('#agreement-accept');
  const readBtn = overlay.querySelector('#agreement-read');
  const declineBtn = overlay.querySelector('#agreement-decline');

  if (acceptBtn) acceptBtn.textContent = 'Вернуться и принять';
  if (readBtn) readBtn.textContent = 'Прочитать соглашение';
  if (declineBtn) declineBtn.disabled = true;

  showAgreementOverlay();
}

function enforceAgreementOnEntry() {
  if (isAgreementAccepted()) {
    hideAgreementOverlay();
    return true;
  }

  if (isTestPage) {
    navigateWithLoader('index.html', { replace: true, delay: 120, label: 'Возвращаемся в меню' });
    return false;
  }

  showAgreementOverlay();
  if (localStorage.getItem(AGREEMENT_STATUS_KEY) === 'declined') {
    showAgreementDeclinedState();
  }
  return false;
}


function initStudyUi(options = {}) {
  if (studyUiReady) return;
  studyUiReady = true;

  const withButton = options.withButton === true;
  let button = null;

  if (withButton) {
    button = document.createElement('button');
    button.id = 'study-toggle';
    button.className = 'history-toggle study-toggle';
    button.textContent = 'Изучить тесты';
  }

  const modal = document.createElement('div');
  modal.id = 'study-modal';
  modal.className = 'history-modal hidden';
  modal.innerHTML = `
    <div class="history-panel study-panel">
      <div class="history-panel-header">
        <div>
          <div class="history-title">Изучить тесты</div>
          <div class="history-subtitle">Поиск по вопросу или ответу</div>
        </div>
        <button id="study-close" class="history-close" aria-label="Закрыть">×</button>
      </div>
      <div class="study-sticky-search">
        <div class="study-search-wrap">
          <input id="study-search-input" class="study-search-input" type="text" placeholder="Поиск по вопросу или ответу" autocomplete="off" inputmode="search">
        </div>
        <div id="study-search-meta" class="study-search-meta hidden"></div>
      </div>
      <div id="study-list" class="study-list">
        <div class="history-empty">Загрузка тестов...</div>
      </div>
    </div>
  `;

  if (button) document.body.appendChild(button);
  document.body.appendChild(modal);

  button?.addEventListener('click', openStudyModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeStudyModal();
  });
  modal.querySelector('#study-close')?.addEventListener('click', closeStudyModal);
  modal.querySelector('#study-search-input')?.addEventListener('input', (event) => {
    studyState.query = String(event.target.value || '');
    renderStudyList();
  });
}

function openStudyModal() {
  document.body.classList.add('study-modal-open');
  document.body.classList.add('app-surface-open');
  document.getElementById('study-modal')?.classList.remove('hidden');
  const input = document.getElementById('study-search-input');
  if (input) input.value = studyState.query || '';
  renderStudyList();
  if (!studyState.loaded && !studyState.loading) {
    loadStudyTests();
  }
}

function closeStudyModal() {
  document.body.classList.remove('study-modal-open');
  document.body.classList.remove('app-surface-open');
  document.getElementById('study-modal')?.classList.add('hidden');
  studyState.query = '';
  const input = document.getElementById('study-search-input');
  if (input) input.value = '';
  const meta = document.getElementById('study-search-meta');
  if (meta) {
    meta.textContent = '';
    meta.classList.add('hidden');
  }
}


function initFavoritesUi(options = {}) {
  if (favoritesUiReady) return;
  favoritesUiReady = true;

  const withButton = options.withButton === true;
  let button = null;

  if (withButton) {
    button = document.createElement('button');
    button.id = 'favorites-toggle';
    button.className = 'app-favorites-toggle';
    button.type = 'button';
    button.setAttribute('aria-label', 'Открыть избранные вопросы');
    button.textContent = '★';
  }

  const modal = document.createElement('div');
  modal.id = 'favorites-modal';
  modal.className = 'history-modal hidden';
  modal.innerHTML = `
    <div class="history-panel study-panel favorites-panel">
      <div class="history-panel-header">
        <div>
          <div class="history-title">Избранные вопросы</div>
          <div class="history-subtitle">Вопросы, отмеченные звёздочкой</div>
        </div>
        <button id="favorites-close" class="history-close" aria-label="Закрыть">×</button>
      </div>
      <div id="favorites-list" class="study-list">
        <div class="history-empty">Пока нет избранных вопросов.</div>
      </div>
    </div>
  `;

  if (button) document.body.appendChild(button);
  document.body.appendChild(modal);

  button?.addEventListener('click', openFavoritesModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeFavoritesModal();
  });
  modal.querySelector('#favorites-close')?.addEventListener('click', closeFavoritesModal);

  renderFloatingFavoritesButton();
}

function openFavoritesModal() {
  renderFavoriteQuestionsList();
  document.body.classList.add('favorites-modal-open');
  document.body.classList.add('app-surface-open');
  document.getElementById('favorites-modal')?.classList.remove('hidden');
}

function closeFavoritesModal() {
  document.body.classList.remove('favorites-modal-open');
  document.body.classList.remove('app-surface-open');
  document.getElementById('favorites-modal')?.classList.add('hidden');
}

function renderFavoriteQuestionsList() {
  const container = document.getElementById('favorites-list');
  if (!container) return;

  const items = getFavoriteQuestions();
  if (!items.length) {
    container.innerHTML = `
      <div class="history-empty">Пока нет избранных вопросов.</div>
    `;
    renderFloatingFavoritesButton();
    return;
  }

  container.innerHTML = items.map((item, index) => {
    const options = Array.isArray(item?.options) ? item.options : [];
    const answerIndex = Number(item?.answer);
    const displayNumber = Number.isInteger(Number(item?.sourceQuestionNumber))
      ? Number(item.sourceQuestionNumber)
      : (index + 1);

    return `
      <div class="study-card favorite-question-card">
        <div class="study-question-row">
          <span class="answer-number">${displayNumber}</span>
          <div class="study-question-text">${escapeHtml(item?.question || `Вопрос ${index + 1}`)}</div>
          <button type="button" class="favorite-question-btn study-favorite-btn favorite-card-toggle is-active" data-favorite-id="${escapeHtml(item.id)}">★</button>
        </div>
        <div class="study-options">
          ${options.map((option, optionIndex) => `
            <div class="study-option ${optionIndex === answerIndex ? 'correct' : ''}">
              <span class="study-option-letter">${String.fromCharCode(1040 + optionIndex)}.</span>
              <span>${escapeHtml(option)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.favorite-card-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const favoriteId = String(button.dataset.favoriteId || '').trim();
      if (!favoriteId) return;
      saveFavoriteQuestions(getFavoriteQuestions().filter((item) => item.id !== favoriteId));
      syncFavoriteUi();
    });
  });

  renderFloatingFavoritesButton();
}

function loadStudyTests() {
  studyState.loading = true;
  studyState.error = '';
  renderStudyList();

  const studyFile = getMainQuestionBankFile();

  fetch(studyFile)
    .then((response) => {
      if (!response.ok) throw new Error(`Не удалось загрузить ${studyFile}`);
      return response.json();
    })
    .then((data) => {
      studyState.items = Array.isArray(data) ? data : [];
      studyState.loaded = true;
      studyState.loading = false;
      renderStudyList();
    })
    .catch((error) => {
      studyState.error = error.message || 'Ошибка загрузки тестов';
      studyState.loading = false;
      renderStudyList();
    });
}

function normalizeStudySearchQuery(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function buildStudySearchHaystack(item, index) {
  const options = Array.isArray(item?.options) ? item.options : [];
  return normalizeStudySearchQuery([
    index + 1,
    item?.question || '',
    ...options
  ].join(' '));
}

function renderStudyList() {
  const container = document.getElementById('study-list');
  if (!container) return;

  const meta = document.getElementById('study-search-meta');
  const query = normalizeStudySearchQuery(studyState.query || '');

  if (studyState.loading) {
    if (meta) {
      meta.textContent = '';
      meta.classList.add('hidden');
    }
    container.innerHTML = `
      <div class="history-empty">Загрузка тестов...</div>
    `;
    return;
  }

  if (studyState.error) {
    if (meta) {
      meta.textContent = '';
      meta.classList.add('hidden');
    }
    container.innerHTML = `
      <div class="history-empty">
        <div>Не получилось открыть раздел изучения тестов.</div>
        <div class="study-error">${escapeHtml(studyState.error)}</div>
        <button class="main study-retry" id="study-retry-btn">Повторить</button>
      </div>
    `;
    document.getElementById('study-retry-btn')?.addEventListener('click', loadStudyTests);
    return;
  }

  if (!studyState.items.length) {
    if (meta) {
      meta.textContent = '';
      meta.classList.add('hidden');
    }
    container.innerHTML = `
      <div class="history-empty">В файле ${escapeHtml(getMainQuestionBankFile())} пока нет тестов.</div>
    `;
    return;
  }

  const visibleItems = studyState.items
    .map((item, index) => ({ item, index }))
    .filter((entry) => !query || buildStudySearchHaystack(entry.item, entry.index).includes(query));

  if (meta) {
    if (query) {
      meta.textContent = `Найдено: ${visibleItems.length} из ${studyState.items.length}`;
      meta.classList.remove('hidden');
    } else {
      meta.textContent = '';
      meta.classList.add('hidden');
    }
  }

  if (!visibleItems.length) {
    container.innerHTML = `
      <div class="history-empty">Ничего не найдено.</div>
    `;
    return;
  }


  container.innerHTML = visibleItems.map((entry, visibleIndex) => {
    const item = entry.item;
    const index = entry.index;
    const options = Array.isArray(item?.options) ? item.options : [];
    const answerIndex = Number(item?.answer);
    const safeQuestion = escapeHtml(item?.question || `Вопрос ${index + 1}`);
    const sourceQuestionNumber = index + 1;
    const hasGeneratedOptions = CURRENT_QUIZ_SECTION !== 'micro' && item?.chatgptGeneratedOptions === true && !(sourceQuestionNumber >= 282 && sourceQuestionNumber <= 291);
    const generatedBadge = hasGeneratedOptions
      ? '<div class="generated-options-badge generated-options-badge-study">Варианты сгенерированы с помощью ChatGPT</div>'
      : '';
    const isFavorite = isQuestionFavorite(item, {
      index,
      sourceQuestionNumber,
      sourceFile: getMainQuestionBankFile()
    });

    return `
      <div class="study-card ${hasGeneratedOptions ? 'generated-question-card' : ''}">
        <div class="study-question-row">
          <span class="answer-number">${index + 1}</span>
          <div class="study-question-text">${safeQuestion}</div>
          <button
            type="button"
            class="favorite-question-btn study-favorite-btn ${isFavorite ? 'is-active' : ''}"
            data-study-favorite-visible-index="${visibleIndex}"
          >${isFavorite ? '★' : '☆'}</button>
        </div>
        ${generatedBadge}
        <div class="study-options">
          ${options.map((option, optionIndex) => `
            <div class="study-option ${optionIndex === answerIndex ? 'correct' : ''}">
              <span class="study-option-letter">${String.fromCharCode(1040 + optionIndex)}.</span>
              <span>${escapeHtml(option)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-study-favorite-visible-index]').forEach((button) => {
    const visibleIndex = Number(button.dataset.studyFavoriteVisibleIndex);
    const entry = visibleItems[visibleIndex];
    if (!entry) return;
    applyFavoriteButtonState(button, isQuestionFavorite(entry.item, {
      index: entry.index,
      sourceQuestionNumber: entry.index + 1,
      sourceFile: getMainQuestionBankFile()
    }));
    button.addEventListener('click', () => {
      toggleFavoriteQuestion(entry.item, {
        index: entry.index,
        sourceQuestionNumber: entry.index + 1,
        sourceFile: getMainQuestionBankFile()
      });
    });
  });

}

function initHistoryUi(options = {}) {
  if (historyUiReady) return;
  historyUiReady = true;

  const withButton = options.withButton === true;
  let button = null;

  if (withButton) {
    button = document.createElement('button');
    button.id = 'history-toggle';
    button.className = 'history-toggle';
    button.textContent = 'История';
  }

  const modal = document.createElement('div');
  modal.id = 'history-modal';
  modal.className = 'history-modal hidden';
  modal.innerHTML = `
    <div class="history-panel">
      <div class="history-panel-header">
        <div>
          <div class="history-title">История прохождений</div>
          <div class="history-subtitle">Дата, длительность, счёт, ID и подробные ответы</div>
        </div>
        <button id="history-close" class="history-close" aria-label="Закрыть">×</button>
      </div>
      <div id="history-list" class="history-list"></div>
    </div>
  `;

  if (button) document.body.appendChild(button);
  document.body.appendChild(modal);

  button?.addEventListener('click', openHistoryModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeHistoryModal();
  });
  modal.querySelector('#history-close')?.addEventListener('click', closeHistoryModal);

  const historyList = modal.querySelector('#history-list');
  historyList?.addEventListener('click', (event) => {
    const target = event.target.closest('button[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const id = target.dataset.id;

    if (action === 'toggle') toggleHistoryDetails(id);
    if (action === 'download') downloadHistoryEntry(id);
  });
}

function openHistoryModal() {
  renderHistoryList();
  document.body.classList.add('history-modal-open');
  document.body.classList.add('app-surface-open');
  document.getElementById('history-modal')?.classList.remove('hidden');
}

function closeHistoryModal() {
  document.body.classList.remove('history-modal-open');
  document.body.classList.remove('app-surface-open');
  document.getElementById('history-modal')?.classList.add('hidden');
}


function normalizeAdminUsernameForUrl(username) {
  return String(username || '')
    .trim()
    .replace(/^@+/, '')
    .replace(/[^a-zA-Z0-9_]/g, '');
}

function getSubscriptionAdminUrl() {
  const admin = normalizeAdminUsernameForUrl(SUBSCRIPTION_PAYMENT_CONFIG?.adminUsername || DEFAULT_PREMIUM_ADMIN_USERNAME);
  return admin ? `https://t.me/${admin}` : '';
}

function openExternalLink(url) {
  const safeUrl = String(url || '').trim();
  if (!safeUrl) return;
  const tg = window.Telegram?.WebApp;
  try {
    if (/^https:\/\/t\.me\//i.test(safeUrl) && typeof tg?.openTelegramLink === 'function') {
      tg.openTelegramLink(safeUrl);
      return;
    }
    if (typeof tg?.openLink === 'function') {
      tg.openLink(safeUrl);
      return;
    }
  } catch (error) {}
  window.open(safeUrl, '_blank', 'noopener,noreferrer');
}

function fallbackCopyText(text) {
  const value = String(text || '');
  const input = document.createElement('textarea');
  input.value = value;
  input.setAttribute('readonly', 'readonly');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  input.style.pointerEvents = 'none';
  document.body.appendChild(input);
  input.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (error) {
    ok = false;
  }
  input.remove();
  return ok;
}

async function copyTextToClipboard(text) {
  const value = String(text || '');
  if (!value) return false;
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (error) {}
  return fallbackCopyText(value);
}

function setPremiumActivationModalStatus(modal, message, type = 'info') {
  const status = modal?.querySelector('[data-role="premium-activation-modal-note"]');
  if (!status) return;
  const text = String(message || '');
  status.textContent = text;
  status.className = `premium-note ${type === 'error' ? 'error' : type === 'success' ? 'success' : ''}`.trim();
}

async function resolveUserIdForPremiumActivation() {
  let userId = getCurrentKnownTelegramUserId();
  if (userId) return userId;
  const meta = await resolveTelegramUserMetaForBanCheck();
  return normalizeTelegramUserId(meta?.userId);
}

async function activatePremiumKeyFromInput({ input, noteModal, closeModal, afterSuccess } = {}) {
  const activationKey = String(input?.value || '').trim();
  const userId = await resolveUserIdForPremiumActivation();

  if (!userId) {
    setPremiumActivationModalStatus(noteModal, 'Не удалось определить Telegram ID. Откройте приложение через Telegram.', 'error');
    return;
  }

  if (!activationKey) {
    setPremiumActivationModalStatus(noteModal, 'Введите ключ активации.', 'error');
    input?.focus();
    return;
  }

  setPremiumActivationModalStatus(noteModal, 'Проверяем ключ…', 'info');
  const verification = await verifyPremiumActivationToken(activationKey, userId);
  if (!verification.ok) {
    setPremiumActivationModalStatus(noteModal, verification.reason || 'Не удалось активировать доступ.', 'error');
    return;
  }

  const activationRecord = grantPremiumAccessForUser(userId, {
    expiryDate: verification.parsed?.expiryDate,
    version: verification.parsed?.version,
    tokenPreview: verification.parsed?.cleanedToken,
    accessType: verification.parsed?.accessType
  });

  notifyPremiumActivationToTelegram({ userId, accessType: verification.parsed?.accessType });
  setCurrentPremiumUiStateFromAccessRecord(activationRecord);
  const openedSections = getNormalizedSectionsFromRecord(activationRecord).map(getSectionLabel).join(', ');
  setPremiumActivationModalStatus(
    noteModal,
    openedSections
      ? `Ключ принят. Открытые разделы: ${openedSections}.`
      : `Доступ успешно активирован: ${getPremiumAccessTypeLabel(verification.parsed?.accessType)}.`,
    'success'
  );

  window.setTimeout(() => {
    const targetSection = getDefaultSectionForAccess(verification.parsed?.accessType);
    if (typeof afterSuccess === 'function') {
      afterSuccess({ targetSection, verification, userId });
      return;
    }
    if (typeof closeModal === 'function') closeModal();
    if (!hasCurrentPageForSection(targetSection) || isTestPage) {
      navigateToSectionHome(targetSection, { label: `Открываем доступный раздел: ${getSectionLabel(targetSection)}` });
      return;
    }
    bootstrapApplicationState();
  }, 450);
}

function closePremiumActivationModal() {
  const modal = document.getElementById('premium-activation-modal');
  modal?.classList.add('hidden');
  if (!hasBlockingSurfaceOpen()) {
    document.body.classList.remove('agreement-page-locked');
    document.body.classList.remove('app-surface-open');
  }
}

function ensurePremiumActivationModal() {
  let modal = document.getElementById('premium-activation-modal');
  if (modal) return modal;

  const plansHtml = (SUBSCRIPTION_PAYMENT_CONFIG?.plans || []).map((plan) => `
    <div class="subscription-plan-card">
      <div class="subscription-plan-title">${escapeHtml(plan.title || 'Подписка')}</div>
      ${renderSubscriptionPlanPrice(plan)}
      <div class="subscription-plan-desc">${escapeHtml(plan.description || 'Доступ к тестам')}</div>
    </div>
  `).join('');

  modal = document.createElement('div');
  modal.id = 'premium-activation-modal';
  modal.className = 'agreement-overlay subscription-overlay hidden';
  modal.innerHTML = `
    <div class="agreement-panel subscription-panel">
      <button id="premium-activation-modal-close" class="subscription-close" type="button" aria-label="Закрыть">×</button>
      <div class="agreement-badge">Ключ доступа</div>
      <h2 class="agreement-title">Активация ключа</h2>
      <p class="agreement-lead">Введите ключ, выданный после оплаты. Ключ открывает только тот раздел, для которого он создан.</p>
      <input id="premium-activation-modal-input" class="premium-key-input" type="text" placeholder="Вставьте ключ активации" autocomplete="off" autocapitalize="off" spellcheck="false" />
      <p class="premium-note" data-role="premium-activation-modal-note">Для одного раздела нужен ключ этого раздела. Для двух разделов нужен общий ключ.</p>
      <div class="subscription-plans">${plansHtml}</div>
      <div class="agreement-actions subscription-actions">
        <button id="premium-activation-modal-submit" class="main" type="button">Активировать ключ</button>
        <button id="premium-activation-modal-cancel" class="main secondary" type="button">Закрыть</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const input = modal.querySelector('#premium-activation-modal-input');
  const submitBtn = modal.querySelector('#premium-activation-modal-submit');
  const closeButtons = [
    modal.querySelector('#premium-activation-modal-close'),
    modal.querySelector('#premium-activation-modal-cancel')
  ];

  const submit = async () => {
    if (submitBtn) submitBtn.disabled = true;
    try {
      await activatePremiumKeyFromInput({
        input,
        noteModal: modal,
        closeModal: closePremiumActivationModal
      });
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  closeButtons.forEach((button) => button?.addEventListener('click', closePremiumActivationModal));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closePremiumActivationModal();
  });
  submitBtn?.addEventListener('click', submit);
  input?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submit();
    }
  });

  return modal;
}

function openPremiumActivationModal() {
  const modal = ensurePremiumActivationModal();
  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  modal.classList.remove('hidden');
  const input = modal.querySelector('#premium-activation-modal-input');
  if (input) input.value = '';
  setPremiumActivationModalStatus(modal, 'Для одного раздела нужен ключ этого раздела. Для двух разделов нужен общий ключ.', 'info');
  window.setTimeout(() => input?.focus(), 50);
}

function setSubscriptionStatus(message, type = 'info') {
  const status = document.getElementById('subscription-payment-status');
  if (!status) return;
  const text = String(message || '');
  status.textContent = text;
  status.className = `subscription-status ${text ? '' : 'hidden'} ${type ? `is-${type}` : 'is-info'}`.trim();
}

function closeSubscriptionPurchaseModal() {
  document.getElementById('subscription-purchase-modal')?.classList.add('hidden');
  document.body.classList.remove('agreement-page-locked');
  document.body.classList.remove('app-surface-open');
}

function ensureSubscriptionPurchaseModal() {
  let modal = document.getElementById('subscription-purchase-modal');
  if (modal) return modal;

  const config = SUBSCRIPTION_PAYMENT_CONFIG || {};
  const plans = Array.isArray(config.plans) && config.plans.length ? config.plans : [];
  const cardNumber = String(config.cardNumber || '5614 6805 7717 0398');
  const cardHolder = String(config.cardHolder || 'Muhammadjonov Nurislombek');
  const adminUrl = getSubscriptionAdminUrl();
  const adminText = String(config.adminUsername || DEFAULT_PREMIUM_ADMIN_USERNAME || '').trim() || 'администратору';

  modal = document.createElement('div');
  modal.id = 'subscription-purchase-modal';
  modal.className = 'agreement-overlay subscription-overlay hidden';
  modal.innerHTML = `
    <div class="agreement-panel subscription-panel">
      <button id="subscription-close" class="subscription-close" type="button" aria-label="Закрыть">×</button>
      <div class="agreement-badge">Подписка</div>
      <h2 class="agreement-title">Досрочная покупка подписки</h2>
      <p class="agreement-lead">Сейчас тесты открыты бесплатно. После запуска платного режима доступ закроется, а оплатившие пользователи получат ключ активации.</p>
      <div class="subscription-plans">
        ${plans.map(plan => `
          <div class="subscription-plan-card">
            <div class="subscription-plan-title">${escapeHtml(plan.title || 'Подписка')}</div>
            ${renderSubscriptionPlanPrice(plan)}
            <div class="subscription-plan-desc">${escapeHtml(plan.description || 'Доступ к тестам')}</div>
          </div>
        `).join('')}
      </div>

      <div class="subscription-payment-card">
        <div class="subscription-payment-label">Карта для оплаты</div>
        <div class="subscription-card-number" data-payment-card-number>${escapeHtml(cardNumber)}</div>
        <div class="subscription-card-holder">Получатель: ${escapeHtml(cardHolder)}</div>
      </div>

      <div class="subscription-note">${escapeHtml(config.note || 'После оплаты отправьте чек администратору.')}</div>

      <div class="agreement-actions subscription-actions">
        <button id="subscription-copy-card" class="main" type="button">Скопировать карту</button>
        <button id="subscription-open-admin" class="main secondary" type="button" ${adminUrl ? '' : 'disabled'}>Отправить чек ${escapeHtml(adminText)}</button>
        <button id="subscription-close-bottom" class="main secondary subscription-bottom-close" type="button">Закрыть</button>
      </div>
      <div id="subscription-payment-status" class="subscription-status hidden"></div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeSubscriptionPurchaseModal();
  });
  modal.querySelector('#subscription-close')?.addEventListener('click', closeSubscriptionPurchaseModal);
  modal.querySelector('#subscription-close-bottom')?.addEventListener('click', closeSubscriptionPurchaseModal);
  modal.querySelector('#subscription-copy-card')?.addEventListener('click', async () => {
    const number = modal.querySelector('[data-payment-card-number]')?.textContent || cardNumber;
    const copied = await copyTextToClipboard(number);
    setSubscriptionStatus(copied ? 'Номер карты скопирован.' : 'Не получилось скопировать автоматически. Скопируйте номер вручную.', copied ? 'success' : 'error');
  });
  modal.querySelector('#subscription-open-admin')?.addEventListener('click', () => {
    if (!adminUrl) return;
    openExternalLink(adminUrl);
  });

  return modal;
}

function openSubscriptionPurchaseModal() {
  const modal = ensureSubscriptionPurchaseModal();
  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  modal.classList.remove('hidden');
  setSubscriptionStatus('', 'info');
}


function isMarketingMenuHintSeen() {
  return localStorage.getItem(MARKETING_MENU_HINT_SEEN_KEY) === '1';
}

function markMarketingMenuHintSeen() {
  localStorage.setItem(MARKETING_MENU_HINT_SEEN_KEY, '1');
}

function removeMarketingMenuHint() {
  const hint = document.getElementById('app-menu-hint');
  hint?.remove();
  document.getElementById('app-menu-toggle')?.classList.remove('app-menu-toggle-hint-target');
}

function isVisibleElementById(id) {
  const element = document.getElementById(id);
  return !!element && !element.classList.contains('hidden');
}

function hasBlockingOverlayForMarketingHint() {
  const blockingIds = [
    'agreement-overlay',
    'identity-overlay',
    'resume-session-overlay',
    'subscription-purchase-modal',
    'premium-activation-modal',
    'study-modal',
    'history-modal',
    'stats-modal',
    'app-menu-overlay',
    'premium-incognito-hint',
    'autoPremiumWelcomeNotice'
  ];

  if (document.body.classList.contains('intro-splash-active')) return true;
  if (document.body.classList.contains('agreement-page-locked')) return true;

  return blockingIds.some(isVisibleElementById);
}

function shouldShowMarketingMenuHint() {
  return !isTestPage
    && CURRENT_QUIZ_SECTION === 'micro'
    && isAgreementAccepted()
    && !isPremiumIncognitoAvailableForCurrentUser()
    && !isMarketingMenuHintSeen()
    && !!document.getElementById('app-menu-toggle')
    && !hasBlockingOverlayForMarketingHint();
}

function showMarketingMenuHint() {
  if (document.getElementById('app-menu-hint')) return;
  if (!shouldShowMarketingMenuHint()) return;

  const toggle = document.getElementById('app-menu-toggle');
  if (!toggle) return;

  toggle.classList.add('app-menu-toggle-hint-target');

  const hint = document.createElement('div');
  hint.id = 'app-menu-hint';
  hint.className = 'app-menu-hint';
  hint.setAttribute('role', 'dialog');
  hint.setAttribute('aria-label', 'Подсказка по меню');
  hint.innerHTML = `
    <div class="app-menu-hint-badge">Подсказка</div>
    <div class="app-menu-hint-title">Открой меню</div>
    <div class="app-menu-hint-text">
      Там есть раздел <b>Маркетинг</b>, а также <b>Изучить тесты</b>, <b>История</b> и <b>Статистика</b>.
    </div>
    <button id="app-menu-hint-ok" class="app-menu-hint-button" type="button">Понятно</button>
  `;

  document.body.appendChild(hint);

  hint.querySelector('#app-menu-hint-ok')?.addEventListener('click', () => {
    markMarketingMenuHintSeen();
    removeMarketingMenuHint();
  });
}

function scheduleMarketingMenuHint() {
  if (isMarketingMenuHintSeen() || isTestPage || CURRENT_QUIZ_SECTION !== 'micro') return;

  let attempts = 0;
  const tryShow = () => {
    attempts += 1;
    if (isMarketingMenuHintSeen()) return;
    if (shouldShowMarketingMenuHint()) {
      showMarketingMenuHint();
      return;
    }
    if (attempts < 24) {
      window.setTimeout(tryShow, 300);
    }
  };

  window.setTimeout(tryShow, 450);
}

function removePremiumIncognitoHint() {
  document.getElementById('premium-incognito-hint')?.remove();
}

function hasBlockingOverlayForPremiumIncognitoHint() {
  const blockingIds = [
    'agreement-overlay',
    'identity-overlay',
    'resume-session-overlay',
    'subscription-purchase-modal',
    'premium-activation-modal',
    'study-modal',
    'history-modal',
    'stats-modal',
    'app-menu-overlay',
    'app-menu-hint',
    'autoPremiumWelcomeNotice'
  ];

  if (document.body.classList.contains('intro-splash-active')) return true;
  if (document.body.classList.contains('agreement-page-locked')) return true;

  return blockingIds.some(isVisibleElementById);
}

function shouldShowPremiumIncognitoHint() {
  const userId = getCurrentKnownTelegramUserId();
  return !isTestPage
    && isAgreementAccepted()
    && isPremiumIncognitoAvailableForCurrentUser(userId)
    && !hasSeenPremiumIncognitoHint(userId)
    && !!document.getElementById('premium-incognito-toggle')
    && !hasBlockingOverlayForPremiumIncognitoHint();
}

function showPremiumIncognitoHint() {
  if (document.getElementById('premium-incognito-hint')) return;
  if (!shouldShowPremiumIncognitoHint()) return;

  const userId = getCurrentKnownTelegramUserId();
  const hint = document.createElement('div');
  hint.id = 'premium-incognito-hint';
  hint.className = 'premium-incognito-hint';
  hint.setAttribute('role', 'dialog');
  hint.setAttribute('aria-label', 'Подсказка по режиму инкогнито');
  hint.innerHTML = `
    <div class="premium-incognito-hint-badge">Премиум</div>
    <div class="premium-incognito-hint-title">Кнопка инкогнито</div>
    <div class="premium-incognito-hint-text">
      Нажмите на кнопку с глазом рядом с меню, если хотите временно отключить все отчёты в группу.
    </div>
    <button id="premium-incognito-hint-ok" class="premium-incognito-hint-button" type="button">Понятно</button>
  `;

  document.body.appendChild(hint);
  hint.querySelector('#premium-incognito-hint-ok')?.addEventListener('click', () => {
    markPremiumIncognitoHintSeen(userId);
    removePremiumIncognitoHint();
  });
}

function schedulePremiumIncognitoHint() {
  if (isTestPage || !isPremiumIncognitoAvailableForCurrentUser()) return;
  if (hasSeenPremiumIncognitoHint()) return;

  let attempts = 0;
  const tryShow = () => {
    attempts += 1;
    if (hasSeenPremiumIncognitoHint()) return;
    if (shouldShowPremiumIncognitoHint()) {
      showPremiumIncognitoHint();
      return;
    }
    if (attempts < 120) {
      window.setTimeout(tryShow, 350);
    }
  };

  window.setTimeout(tryShow, 850);
}


function isFloatingButtonVisible(element) {
  if (!element) return false;
  if (element.classList.contains('hidden') || element.classList.contains('is-hidden')) return false;
  const style = window.getComputedStyle(element);
  return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
}

function updatePremiumIncognitoTogglePosition() {
  const button = document.getElementById('premium-incognito-toggle');
  if (!button) return;

  const menuButton = document.getElementById('app-menu-toggle');
  const favoritesButton = document.getElementById('favorites-toggle');
  const anchorButton = isFloatingButtonVisible(favoritesButton) ? favoritesButton : menuButton;

  if (!anchorButton) {
    button.style.removeProperty('left');
    button.style.removeProperty('top');
    return;
  }

  const anchorRect = anchorButton.getBoundingClientRect();
  const gap = window.innerWidth <= 640 ? 8 : 10;
  button.style.left = `${Math.round(anchorRect.left + anchorRect.width + gap)}px`;
  button.style.top = `${Math.round(anchorRect.top)}px`;
}

let premiumIncognitoResizeBound = false;

function ensurePremiumIncognitoToggle() {
  if (isTestPage) return null;
  let button = document.getElementById('premium-incognito-toggle');
  if (button) return button;

  button = document.createElement('button');
  button.id = 'premium-incognito-toggle';
  button.className = 'premium-incognito-toggle is-hidden';
  button.type = 'button';
  button.setAttribute('aria-label', 'Режим инкогнито');
  button.innerHTML = '<span class="premium-incognito-toggle-icon" aria-hidden="true">👁</span>';
  button.addEventListener('click', async () => {
    const userId = getCurrentKnownTelegramUserId();
    if (!isPremiumIncognitoAvailableForCurrentUser(userId)) return;

    const nextValue = !isPremiumIncognitoEnabledForUser(userId);
    setPremiumIncognitoEnabledForUser(userId, nextValue);
    if (nextValue) {
      clearTelegramResultsQueue();
      markSiteEntryNotificationSent();
      markBlockedSiteEntryNotificationSent();
    }
    renderPremiumIncognitoToggle();
    removePremiumIncognitoHint();
    await notifyTelegramAboutPremiumIncognitoToggle(nextValue, { userId });
  });

  document.body.appendChild(button);

  if (!premiumIncognitoResizeBound) {
    premiumIncognitoResizeBound = true;
    window.addEventListener('resize', updatePremiumIncognitoTogglePosition);
  }

  updatePremiumIncognitoTogglePosition();
  return button;
}

function renderPremiumIncognitoToggle() {
  const button = ensurePremiumIncognitoToggle();
  if (!button) return;

  const userId = getCurrentKnownTelegramUserId();
  const isEligible = isPremiumIncognitoAvailableForCurrentUser(userId);
  const isEnabled = isEligible && isPremiumIncognitoEnabledForUser(userId);

  button.classList.toggle('is-hidden', !isEligible);
  button.classList.toggle('is-active', isEnabled);
  button.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
  button.setAttribute('title', isEnabled ? 'Инкогнито включён' : 'Инкогнито выключен');
  updatePremiumIncognitoTogglePosition();
}

function syncPremiumIncognitoToggleVisibility() {
  renderPremiumIncognitoToggle();
}

const APP_MENU_LIVE_INFO_CACHE_KEY = 'appMenuLiveInfo.v1';
const APP_MENU_LIVE_INFO_CACHE_TTL_MS = 30 * 60 * 1000;
const APP_MENU_LIVE_INFO_TIMEOUT_MS = 6500;
let appMenuLiveInfoRequest = null;

function getWeatherIconByCode(code) {
  const numericCode = Number(code);
  if ([0].includes(numericCode)) return '☀️';
  if ([1, 2].includes(numericCode)) return '🌤️';
  if ([3].includes(numericCode)) return '☁️';
  if ([45, 48].includes(numericCode)) return '🌫️';
  if ([51, 53, 55, 56, 57].includes(numericCode)) return '🌦️';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(numericCode)) return '🌧️';
  if ([71, 73, 75, 77, 85, 86].includes(numericCode)) return '❄️';
  if ([95, 96, 99].includes(numericCode)) return '⛈️';
  return '🌤️';
}

function formatUzsRate(value) {
  const numericValue = Number(String(value || '').replace(',', '.'));
  if (!Number.isFinite(numericValue)) return '—';
  return numericValue.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function readAppMenuLiveInfoCache() {
  try {
    const raw = localStorage.getItem(APP_MENU_LIVE_INFO_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (!Number.isFinite(Number(parsed.savedAt))) return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

function writeAppMenuLiveInfoCache(info) {
  try {
    localStorage.setItem(APP_MENU_LIVE_INFO_CACHE_KEY, JSON.stringify({
      ...info,
      savedAt: Date.now()
    }));
  } catch (error) {
    // localStorage may be unavailable in private mode; the widget can still work without cache.
  }
}

function isFreshAppMenuLiveInfoCache(cache) {
  return !!cache && Date.now() - Number(cache.savedAt || 0) < APP_MENU_LIVE_INFO_CACHE_TTL_MS;
}

async function fetchJsonWithTimeout(url, timeoutMs = APP_MENU_LIVE_INFO_TIMEOUT_MS) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    if (timeoutId) window.clearTimeout(timeoutId);
  }
}

async function fetchTashkentWeatherInfo() {
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=41.3111&longitude=69.2797&current=temperature_2m,weather_code&timezone=Asia%2FTashkent&forecast_days=1';
  const data = await fetchJsonWithTimeout(url);
  const current = data?.current || {};
  const temp = Number(current.temperature_2m);
  const unit = data?.current_units?.temperature_2m || '°C';
  const icon = getWeatherIconByCode(current.weather_code);
  if (!Number.isFinite(temp)) throw new Error('Weather data is missing temperature');
  return `${icon} ${Math.round(temp)}${unit}`;
}

async function fetchUsdUzsRateInfo() {
  const data = await fetchJsonWithTimeout('https://cbu.uz/ru/arkhiv-kursov-valyut/json/');
  const rows = Array.isArray(data) ? data : [];
  const usd = rows.find((item) => String(item?.Ccy || '').toUpperCase() === 'USD');
  if (!usd?.Rate) throw new Error('USD rate is missing');
  return `1 USD = ${formatUzsRate(usd.Rate)} сум`;
}

function setAppMenuLiveInfoState(state = {}) {
  const root = document.getElementById('app-menu-live-info');
  if (!root) return;

  const weatherNode = root.querySelector('[data-live-weather]');
  const usdNode = root.querySelector('[data-live-usd]');
  const updatedNode = root.querySelector('[data-live-updated]');
  const refreshBtn = root.querySelector('[data-live-refresh]');

  root.classList.toggle('is-loading', !!state.loading);
  root.classList.toggle('has-error', !!state.error);
  if (refreshBtn) refreshBtn.disabled = !!state.loading;
  if (weatherNode && state.weather) weatherNode.textContent = state.weather;
  if (usdNode && state.usd) usdNode.textContent = state.usd;
  if (updatedNode) {
    if (state.loading) {
      updatedNode.textContent = 'Обновляем данные...';
    } else if (state.error) {
      updatedNode.textContent = 'Нет связи. Показаны последние данные или заглушка.';
    } else if (state.updatedAt) {
      updatedNode.textContent = `Обновлено: ${state.updatedAt}`;
    } else {
      updatedNode.textContent = '';
    }
  }
}

function getMenuLiveInfoUpdatedTime() {
  try {
    return new Intl.DateTimeFormat('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Tashkent'
    }).format(new Date());
  } catch (error) {
    return new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }
}

async function updateAppMenuLiveInfo(options = {}) {
  const root = document.getElementById('app-menu-live-info');
  if (!root) return;

  const cache = readAppMenuLiveInfoCache();
  if (!options.force && isFreshAppMenuLiveInfoCache(cache)) {
    setAppMenuLiveInfoState({
      weather: cache.weather || 'Погода: —',
      usd: cache.usd || 'USD: —',
      updatedAt: cache.updatedAt || ''
    });
    return;
  }

  if (appMenuLiveInfoRequest) {
    return appMenuLiveInfoRequest;
  }

  setAppMenuLiveInfoState({
    loading: true,
    weather: cache?.weather || 'Загрузка...',
    usd: cache?.usd || 'Загрузка...'
  });

  appMenuLiveInfoRequest = Promise.allSettled([
    fetchTashkentWeatherInfo(),
    fetchUsdUzsRateInfo()
  ]).then((results) => {
    const weather = results[0].status === 'fulfilled' ? results[0].value : cache?.weather || 'Погода: —';
    const usd = results[1].status === 'fulfilled' ? results[1].value : cache?.usd || 'USD: —';
    const hasError = results.some((item) => item.status === 'rejected');
    const updatedAt = hasError && cache?.updatedAt ? cache.updatedAt : getMenuLiveInfoUpdatedTime();

    const info = { weather, usd, updatedAt };
    if (!hasError || weather !== 'Погода: —' || usd !== 'USD: —') {
      writeAppMenuLiveInfoCache(info);
    }

    setAppMenuLiveInfoState({ ...info, error: hasError });
  }).catch(() => {
    setAppMenuLiveInfoState({
      weather: cache?.weather || 'Погода: —',
      usd: cache?.usd || 'USD: —',
      updatedAt: cache?.updatedAt || '',
      error: true
    });
  }).finally(() => {
    appMenuLiveInfoRequest = null;
  });

  return appMenuLiveInfoRequest;
}


function initAppMenuUi() {
  if (appMenuUiReady || isTestPage) return;
  appMenuUiReady = true;

  const toggle = document.createElement('button');
  toggle.id = 'app-menu-toggle';
  toggle.className = 'app-menu-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Открыть меню');
  toggle.innerHTML = '<span></span><span></span><span></span>';

  const overlay = document.createElement('div');
  overlay.id = 'app-menu-overlay';
  overlay.className = 'app-menu-overlay hidden';
  overlay.innerHTML = `
    <aside class="app-drawer">
      <div class="app-drawer-header">
        <div>
          <div class="app-drawer-title">Меню</div>
          <div class="app-drawer-subtitle">Переходы и быстрые действия</div>
        </div>
        <div class="app-drawer-actions">
          <button id="app-theme-toggle" class="app-theme-toggle app-drawer-icon-button" type="button"></button>
          <button id="app-menu-close" class="app-drawer-close" type="button" aria-label="Закрыть меню">×</button>
        </div>
      </div>
      <div id="app-menu-list" class="app-menu-list"></div>
      <div class="app-menu-footer">
        <button id="app-achievements-link" class="app-menu-link-button" type="button">Достижения</button>
        <button id="app-agreement-link" class="app-menu-link-button" type="button">Пользовательское соглашение</button>
        <button id="app-subscription-link" class="app-menu-link-button subscription-menu-link" type="button">Досрочная покупка подписки</button>
        <button id="app-activation-link" class="app-menu-link-button subscription-menu-link" type="button">Активация ключа</button>
      </div>
      <div id="app-menu-live-info" class="app-menu-live-info" aria-live="polite">
        <div class="app-menu-live-info-head">
          <div>
            <div class="app-menu-live-info-title">Ташкент</div>
            <div class="app-menu-live-info-subtitle">Погода и курс</div>
          </div>
          <button class="app-menu-live-info-refresh" type="button" data-live-refresh aria-label="Обновить погоду и курс">↻</button>
        </div>
        <div class="app-menu-live-info-row">
          <span>Погода</span>
          <strong data-live-weather>Загрузка...</strong>
        </div>
        <div class="app-menu-live-info-row">
          <span>Курс доллара</span>
          <strong data-live-usd>Загрузка...</strong>
        </div>
        <div class="app-menu-live-info-updated" data-live-updated></div>
      </div>
    </aside>
  `;

  document.body.appendChild(toggle);
  document.body.appendChild(overlay);
  updatePremiumIncognitoTogglePosition();

  toggle.addEventListener('click', openAppMenu);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeAppMenu();
  });
  overlay.querySelector('#app-menu-close')?.addEventListener('click', closeAppMenu);
  overlay.querySelector('#app-theme-toggle')?.addEventListener('click', () => {
    toggleThemePreference();
  });
  overlay.querySelector('#app-achievements-link')?.addEventListener('click', () => {
    closeAppMenu();
    window.setTimeout(() => {
      openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
    }, 0);
  });
  overlay.querySelector('#app-agreement-link')?.addEventListener('click', () => {
    closeAppMenu();
    navigateWithLoader(AGREEMENT_DOCUMENT_PATH, { delay: 120, label: 'Открываем пользовательское соглашение' });
  });
  overlay.querySelector('#app-subscription-link')?.addEventListener('click', () => {
    closeAppMenu();
    openSubscriptionPurchaseModal();
  });
  overlay.querySelector('#app-activation-link')?.addEventListener('click', () => {
    closeAppMenu();
    openPremiumActivationModal();
  });
  overlay.querySelector('[data-live-refresh]')?.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    updateAppMenuLiveInfo({ force: true });
  });

  updateThemeToggleButtons();
  renderAppMenuItems();
}

function openAppMenu() {
  document.getElementById('app-menu-overlay')?.classList.remove('hidden');
  document.body.classList.add('app-menu-open');
  updateAppMenuLiveInfo();
}

function closeAppMenu() {
  document.getElementById('app-menu-overlay')?.classList.add('hidden');
  document.body.classList.remove('app-menu-open');
}

function normalizeMenuPath(pathname) {
  const clean = String(pathname || '')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+/g, '/');

  if (!clean) return '/index.html';

  let normalized = clean;
  if (!normalized.startsWith('/')) normalized = `/${normalized}`;
  if (normalized.endsWith('/')) normalized += 'index.html';

  return normalized.toLowerCase();
}

function getMenuItemPath(href) {
  try {
    return normalizeMenuPath(new URL(String(href || ''), window.location.href).pathname);
  } catch (error) {
    return normalizeMenuPath(String(href || ''));
  }
}

function isSectionTestingAvailable(sectionKey) {
  const config = QUIZ_SECTION_CONFIGS[String(sectionKey || '').trim().toLowerCase()];
  return !!config?.supportsTesting;
}

function isAppMenuItemAccessible(item) {
  if (!item) return false;
  if (item.comingSoon) return true;
  if (item.type === 'action') {
    return isSectionTestingAvailable(CURRENT_QUIZ_SECTION);
  }
  return true;
}

function getSharedAppMenuActions() {
  return APP_MENU_ITEMS.filter(item => item && item.type === 'action' && isAppMenuItemAccessible(item));
}

function getTopLevelAppMenuItems() {
  return APP_MENU_ITEMS.filter(item => item && item.type !== 'action' && isAppMenuItemAccessible(item));
}

function getMenuItemSignature(item) {
  if (!item) return '';
  return JSON.stringify({
    type: item.type || '',
    label: item.label || '',
    href: item.href || '',
    action: item.action || ''
  });
}

function getUniqueMenuItems(items) {
  const seen = new Set();
  return (Array.isArray(items) ? items : []).filter(item => {
    const signature = getMenuItemSignature(item);
    if (!signature || seen.has(signature)) return false;
    seen.add(signature);
    return true;
  });
}

function getActiveAppMenuChildren(item, isActive) {
  if (!isActive) return [];

  const localChildren = Array.isArray(item?.children) ? item.children.filter(Boolean) : [];
  const sharedActions = getSharedAppMenuActions();
  return getUniqueMenuItems([...localChildren, ...sharedActions]);
}

function renderStandaloneAppMenuActions(container) {
  const sharedActions = getSharedAppMenuActions();
  if (!container || !sharedActions.length) return;

  const html = sharedActions.map((item, index) => {
    const description = '';
    const key = `standalone-${index}`;
    appMenuActionMap.set(key, item);

    return `
      <button
        class="app-menu-item app-menu-item-standalone"
        type="button"
        data-menu-key="${key}"
        ${item.action ? `data-menu-action="${escapeHtml(item.action)}"` : ''}
        ${item.action === 'achievements' ? 'onclick="return window.__forceOpenAchievements ? window.__forceOpenAchievements() : false"' : ''}
      >
        <div class="app-menu-item-label-row">
          <span class="app-menu-item-label">${escapeHtml(item.label || 'Без названия')}</span>
        </div>
        ${description}
      </button>
    `;
  }).join('');

  container.innerHTML = html;
}

function renderAppMenuItems() {
  const container = document.getElementById('app-menu-list');
  if (!container) return;

  appMenuActionMap = new Map();

  const currentPath = normalizeMenuPath(window.location.pathname);
  const topLevelItems = getTopLevelAppMenuItems();

  if (!topLevelItems.length) {
    renderStandaloneAppMenuActions(container);
  } else {
    const hasActiveLink = topLevelItems.some(item => {
      if (item.type !== 'link' || !item.href) return false;
      return getMenuItemPath(String(item.href || '')) === currentPath;
    });

    container.innerHTML = topLevelItems.map((item, index) => {
      const description = ''; // intentionally hidden for a more compact menu
      const progressHtml = item.requiredSection ? buildSectionProgressHtml(item.requiredSection) : '';
      const isLink = item.type === 'link';
      const href = String(item.href || '');
      const itemPath = getMenuItemPath(href);
      const isActive = isLink && itemPath === currentPath;
      const children = getActiveAppMenuChildren(item, isActive);
      const topKey = `top-${index}`;
      appMenuActionMap.set(topKey, item);

      const childrenHtml = isActive && children.length
        ? `
          <div class="app-menu-children">
            ${children.map((child, childIndex) => {
              const childDescription = ''; // intentionally hidden for a more compact menu
              const childKey = `child-${index}-${childIndex}`;
              appMenuActionMap.set(childKey, child);
              return `
                <button
                  class="app-menu-subitem"
                  type="button"
                  data-menu-key="${childKey}"
                  ${child.action ? `data-menu-action="${escapeHtml(child.action)}"` : ''}
                  ${child.action === 'achievements' ? 'onclick="return window.__forceOpenAchievements ? window.__forceOpenAchievements() : false"' : ''}
                >
                  <div class="app-menu-subitem-label">${escapeHtml(child.label || 'Без названия')}</div>
                  ${childDescription}
                </button>
              `;
            }).join('')}
          </div>
        `
        : '';

      return `
        <div class="app-menu-card ${isActive ? 'active' : ''}">
          <button
            class="app-menu-item ${isActive ? 'active is-current' : ''}"
            type="button"
            data-menu-key="${topKey}"
            ${item.action ? `data-menu-action="${escapeHtml(item.action)}"` : ''}
            ${item.action === 'achievements' ? 'onclick="return window.__forceOpenAchievements ? window.__forceOpenAchievements() : false"' : ''}
          >
            <div class="app-menu-item-label-row">
              <span class="app-menu-item-label">${escapeHtml(item.label || 'Без названия')}</span>
              ${isActive ? '<span class="app-menu-item-badge">Сейчас</span>' : ''}
            </div>
            ${description}
            ${progressHtml}
          </button>
          ${childrenHtml}
        </div>
      `;
    }).join('');

    if (!hasActiveLink) {
      container.insertAdjacentHTML('beforeend', '<div class="app-menu-standalone-actions"></div>');
      renderStandaloneAppMenuActions(container.querySelector('.app-menu-standalone-actions'));
    }
  }

  container.querySelectorAll('[data-menu-key]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const item = appMenuActionMap.get(button.dataset.menuKey || '');
      if (!item) return;
      event.preventDefault();
      event.stopPropagation();
      if (item.action === 'achievements') {
        openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
        return;
      }
      handleAppMenuItemClick(item);
    });
  });
}

function showComingSoonNotice(message = 'Скоро') {
  const existing = document.getElementById('comingSoonOverlayNotice');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'comingSoonOverlayNotice';
  overlay.style.cssText = [
    'position:fixed',
    'inset:0',
    'z-index:99999',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'background:rgba(24,18,56,.24)',
    'backdrop-filter:blur(2px)'
  ].join(';');

  const card = document.createElement('div');
  card.style.cssText = [
    'min-width:220px',
    'max-width:86vw',
    'padding:20px 22px',
    'border-radius:24px',
    'background:linear-gradient(180deg,#fbfbfd,#f2f3f7)',
    'box-shadow:0 22px 50px rgba(38,20,89,.22)',
    'border:1px solid rgba(91,82,163,.18)',
    'text-align:center',
    'color:#2b2458',
    'font-family:Arial,Helvetica,sans-serif'
  ].join(';');

  card.innerHTML = `
    <div style="font-size:17px;font-weight:800;margin-bottom:6px;">Маркетинг</div>
    <div style="font-size:28px;font-weight:900;line-height:1.1;margin-bottom:8px;">Скоро</div>
    <div style="font-size:14px;line-height:1.4;color:#6d6f82;">Раздел маркетинга появится позже.</div>
  `;

  overlay.appendChild(card);
  overlay.addEventListener('click', () => overlay.remove());
  document.body.appendChild(overlay);
  window.setTimeout(() => overlay.remove(), 1800);
}

async function handleAppMenuItemClick(item) {
  if (!item) return;

  if (item.type === 'action') {
    closeAppMenu();

    if (item.action === 'study') {
      openStudyModal();
      return;
    }

    if (item.action === 'history') {
      openHistoryModal();
      return;
    }

    if (item.action === 'stats') {
      openStatsModal();
      return;
    }

    if (item.action === 'achievements') {
      openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
      return;
    }

    if (typeof item.onClick === 'function') {
      item.onClick();
    }
    return;
  }

  if (item.type === 'link' && item.href) {
    if (item.comingSoon) {
      closeAppMenu();
      showComingSoonNotice(item.description || 'Скоро');
      return;
    }

    if (item.requiredSection) {
      const accessStatus = await getCurrentBanStatus(item.requiredSection);
      if (accessStatus.blocked) {
        closeAppMenu();
        hideUserIdWaitOverlay();
        showBanOverlay(accessStatus);
        return;
      }
    }

    const itemPath = getMenuItemPath(String(item.href || ''));
    const currentPath = normalizeMenuPath(window.location.pathname);

    if (itemPath === currentPath) {
      return;
    }

    navigateWithLoader(item.href, { label: item.label ? `Открываем: ${item.label}` : 'Загружаем раздел' });
  }
}

function toggleHistoryDetails(id) {
  const details = document.querySelector(`.history-details[data-id="${CSS.escape(id)}"]`);
  const actionBtn = document.querySelector(`button[data-action="toggle"][data-id="${CSS.escape(id)}"]`);
  if (!details || !actionBtn) return;

  details.classList.toggle('hidden');
  actionBtn.textContent = details.classList.contains('hidden') ? 'Открыть' : 'Скрыть';
}

function deleteHistoryEntry(id) {
  return;
}

function downloadHistoryEntry(id) {
  const history = getHistory();
  const entry = history.find(item => item.id === id);
  if (!entry) return;

  downloadTextFile(
    `history-${QUIZ_STORAGE_NAMESPACE}-${entry.id}.json`,
    JSON.stringify(entry, null, 2)
  );
}

function renderHistoryList() {
  const container = document.getElementById('history-list');
  if (!container) return;

  const history = getHistory().sort((a, b) => (b.finishedAt || 0) - (a.finishedAt || 0));

  if (!history.length) {
    container.innerHTML = `
      <div class="history-empty">
        История пока пустая. После завершения теста здесь появятся все попытки.
      </div>
    `;
    return;
  }

  container.innerHTML = history.map(entry => {
    const suspiciousCount = entry.cheatLog?.length || 0;
    const plannedQuestions = entry.plannedQuestions || entry.totalQuestions;
    const stoppedEarly = plannedQuestions > entry.totalQuestions;
    const detailsHtml = (entry.answers || []).map((answer, index) => {
      const selectedText = answer.timeout
        ? 'Не выбрано — время вышло'
        : (answer.selectedText ?? 'Не выбрано');
      const statusText = answer.timeout
        ? 'Время вышло'
        : answer.isCorrect
          ? 'Правильно'
          : 'Неправильно';
      const statusClass = answer.timeout ? 'timeout' : (answer.isCorrect ? 'ok' : 'bad');

      return `
        <div class="answer-card">
          <div class="answer-card-top">
            <span class="answer-number">${index + 1}</span>
            <span class="answer-status ${statusClass}">${statusText}</span>
          </div>
          <div class="answer-question">${escapeHtml(answer.question)}</div>
          <div class="answer-line"><b>Выбрано:</b> ${escapeHtml(selectedText)}</div>
          <div class="answer-line"><b>Правильный:</b> ${escapeHtml(answer.correctText ?? '—')}</div>
        </div>
      `;
    }).join('');

    const cheatHtml = suspiciousCount
      ? `
        <div class="cheat-log">
          <div class="cheat-log-title">Подозрительные действия</div>
          ${(entry.cheatLog || []).map(log => `
            <div class="cheat-log-item">${escapeHtml(log.label)} — ${escapeHtml(log.atLabel)}</div>
          `).join('')}
        </div>
      `
      : `<div class="cheat-log clean">Подозрительных действий не обнаружено</div>`;

    const durationMetaHtml = isUntimedTestMode(entry?.testMode)
      ? ''
      : `<span>⏳ ${escapeHtml(entry.durationLabel || formatDuration(entry.durationSeconds))}</span>`;

    return `
      <div class="history-item">
        <div class="history-item-head">
          <div class="history-summary">
            <div class="history-id">${escapeHtml(entry.id)}</div>
            <div class="history-meta">
              <span>📅 ${escapeHtml(entry.finishedAtLabel || formatDateTimeToMinute(entry.finishedAt))}</span>
              ${durationMetaHtml}
              <span>✅ ${entry.score}/${entry.totalQuestions}</span>
              <span>📚 ${escapeHtml(entry.themeLabel || getThemeLabel(entry.themeFile))}</span>
              <span>⚠️ ${suspiciousCount}</span>
            </div>
          </div>
          <div class="history-actions">
            <button data-action="toggle" data-id="${escapeHtml(entry.id)}">Открыть</button>
            <button data-action="download" data-id="${escapeHtml(entry.id)}">Скачать</button>
          </div>
        </div>
        <div class="history-details hidden" data-id="${escapeHtml(entry.id)}">
          <div class="history-detail-grid">
            <div><b>ID теста:</b> ${escapeHtml(entry.id)}</div>
            <div><b>Начало:</b> ${escapeHtml(entry.startedAtLabel || formatDateTimeToMinute(entry.startedAt))}</div>
            <div><b>Окончание:</b> ${escapeHtml(entry.finishedAtLabel || formatDateTimeToMinute(entry.finishedAt))}</div>
            <div><b>Отвечено вопросов:</b> ${entry.totalQuestions}</div>
            <div><b>План вопросов:</b> ${plannedQuestions}${stoppedEarly ? ' (тест завершён досрочно)' : ''}</div>
          </div>
          ${cheatHtml}
          <div class="answers-list">${detailsHtml}</div>
        </div>
      </div>
    `;
  }).join('');
}


function normalizeNonNegativeNumber(value, fallback = 0) {
  const numericValue = Number(value);
  if (Number.isFinite(numericValue) && numericValue >= 0) {
    return numericValue;
  }
  return Number.isFinite(fallback) ? fallback : 0;
}

function getSessionElapsedMilliseconds(source, at = Date.now()) {
  const explicitElapsed = Number(source?.elapsedMs);
  if (Number.isFinite(explicitElapsed) && explicitElapsed >= 0) {
    if (source?.resumeStartedAt && !source?.finished && !source?.saved && !source?.review) {
      return explicitElapsed + Math.max(0, normalizePositiveTimestamp(at, Date.now()) - normalizePositiveTimestamp(source.resumeStartedAt, at));
    }
    return explicitElapsed;
  }

  const startedAt = normalizePositiveTimestamp(source?.start || source?.startedAt, at);
  return Math.max(0, normalizePositiveTimestamp(at, Date.now()) - startedAt);
}

function getSnapshotElapsedMilliseconds(snapshot, finishedAt = Date.now()) {
  const explicitElapsed = Number(snapshot?.elapsedMs);
  if (Number.isFinite(explicitElapsed) && explicitElapsed >= 0) {
    return explicitElapsed;
  }

  const startedAt = normalizePositiveTimestamp(snapshot?.startedAt, finishedAt);
  return Math.max(0, normalizePositiveTimestamp(finishedAt, Date.now()) - startedAt);
}

function getDurationSecondsFromElapsedMilliseconds(value) {
  return Math.max(1, Math.round(normalizeNonNegativeNumber(value, 0) / 1000));
}

function isQuestionTimerActive() {
  if (!session || session.review || session.finished || session.saved) return false;
  if (!isRegularTestMode(session?.testMode)) return false;
  const state = session.answers?.[session.index];
  return !state?.answered && !state?.timeout;
}

function syncSessionRuntimeState(at = Date.now()) {
  if (!session || session.review || session.finished || session.saved) return;

  const now = normalizePositiveTimestamp(at, Date.now());
  const activeStartedAt = normalizePositiveTimestamp(session.resumeStartedAt, now);
  const delta = Math.max(0, now - activeStartedAt);

  if (delta > 0) {
    session.elapsedMs = normalizeNonNegativeNumber(session.elapsedMs, 0) + delta;

    if (isQuestionTimerActive()) {
      session.currentQuestionRemainingMs = Math.max(
        0,
        normalizeNonNegativeNumber(session.currentQuestionRemainingMs, timeLimit * 1000) - delta
      );
    }
  }

  session.resumeStartedAt = now;
  updateSessionLastActivityTimestamp(now);
}

function updateSessionLastActivityTimestamp(at = Date.now()) {
  if (!session) return;

  const normalizedStart = normalizePositiveTimestamp(session.start, Date.now());
  const normalizedAt = normalizePositiveTimestamp(at, normalizedStart);
  session.lastActivityAt = Math.max(normalizedStart, normalizedAt);
}

function pulseSessionActivity(saveSnapshot = true, at = Date.now()) {
  if (!session || session.review || session.finished || session.saved) return;
  syncSessionRuntimeState(at);
  if (saveSnapshot) {
    saveActiveSessionSnapshot(true);
  }
}

function stopSessionActivityHeartbeat() {
  if (sessionActivityHeartbeat) {
    clearInterval(sessionActivityHeartbeat);
    sessionActivityHeartbeat = null;
  }
}

function startSessionActivityHeartbeat() {
  stopSessionActivityHeartbeat();
  if (!isTestPage) return;

  sessionActivityHeartbeat = window.setInterval(() => {
    if (!session || session.review || session.finished || session.saved) return;
    pulseSessionActivity(true);
  }, 1000);
}

function getSnapshotLastActivityAt(snapshot) {
  if (!snapshot) return 0;

  let candidate = normalizePositiveTimestamp(snapshot?.lastActivityAt, normalizePositiveTimestamp(snapshot?.startedAt));

  if (Array.isArray(snapshot?.cheatLog)) {
    snapshot.cheatLog.forEach((event) => {
      const eventAt = normalizePositiveTimestamp(event?.at);
      if (eventAt > candidate) {
        candidate = eventAt;
      }
    });
  }

  return Math.max(candidate, normalizePositiveTimestamp(snapshot?.startedAt));
}

function logCheatEvent(type, label) {
  if (!isTestPage || !session || session.review || session.finished) return;
  session.cheatLog = session.cheatLog || [];

  const now = Date.now();
  const last = session.cheatLog[session.cheatLog.length - 1];
  if (last && last.type === type && now - last.at < 1500) return;

  session.cheatLog.push({
    type,
    label,
    at: now,
    atLabel: formatDateTimeToSecond(now)
  });

  pulseSessionActivity(true, now);
}


function saveActiveSessionSnapshot(skipRuntimeSync = false) {
  if (!session) return;
  try {
    if (!skipRuntimeSync) {
      syncSessionRuntimeState(Date.now());
    }
    session.frontendMeta = getBestAvailableFrontEndMeta(session.frontendMeta);
    const serializedTests = Array.isArray(tests)
      ? tests.map((question) => ({
          question: typeof question?.question === 'string' ? question.question : '',
          options: Array.isArray(question?.options) ? [...question.options] : [],
          answer: Number.isInteger(Number(question?.answer)) ? Number(question.answer) : null,
          sourceIndex: Number.isInteger(question?.sourceIndex) ? question.sourceIndex : null,
          sourceQuestionNumber: Number.isInteger(question?.sourceQuestionNumber)
            ? question.sourceQuestionNumber
            : getSourceQuestionNumber(session.themeFile, question?.sourceIndex)
        }))
      : [];

    const serializedAnswers = Array.isArray(session.answers)
      ? session.answers.map((answerState) => ({
          selected: Number.isInteger(answerState?.selected) ? answerState.selected : null,
          answered: !!answerState?.answered,
          timeout: !!answerState?.timeout
        }))
      : [];

    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify({
      snapshotVersion: 3,
      id: session.id || generateHistoryId(session.start),
      startedAt: session.start,
      lastActivityAt: normalizePositiveTimestamp(session.lastActivityAt, session.start || Date.now()),
      elapsedMs: normalizeNonNegativeNumber(session.elapsedMs, 0),
      index: Number.isInteger(session.index) ? session.index : 0,
      score: Math.max(0, Number(session.score) || 0),
      plannedTotal: Number.isInteger(session.plannedTotal) ? session.plannedTotal : null,
      testMode: normalizeTestMode(session.testMode),
      themeFile: session.themeFile || localStorage.getItem(THEME_FILE_KEY) || null,
      selectedThemeFile: session.selectedThemeFile || localStorage.getItem(THEME_FILE_KEY) || null,
      rangeStart: Number.isInteger(session.rangeStart) ? session.rangeStart : null,
      rangeEnd: Number.isInteger(session.rangeEnd) ? session.rangeEnd : null,
      cheatLog: Array.isArray(session.cheatLog) ? session.cheatLog : [],
      answers: serializedAnswers,
      tests: serializedTests,
      userName: getStoredUserName() || '',
      telegramUserMeta: getCurrentTelegramUserMeta(),
      frontendMeta: getBestAvailableFrontEndMeta(session.frontendMeta, { collectLive: false }),
      currentQuestionRemainingMs: Number.isFinite(Number(session.currentQuestionRemainingMs))
        ? Math.max(0, Number(session.currentQuestionRemainingMs))
        : null,
      currentTimerQuestionIndex: Number.isInteger(session.currentTimerQuestionIndex)
        ? session.currentTimerQuestionIndex
        : null
    }));
  } catch {
    // nothing
  }
}

function clearActiveSessionSnapshot() {
  localStorage.removeItem(ACTIVE_SESSION_KEY);
}

function getActiveSessionSnapshot() {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    const startedAt = Number(parsed?.startedAt);
    if (!Number.isFinite(startedAt) || startedAt <= 0) {
      return null;
    }

    const themeFile = typeof parsed?.themeFile === 'string' && parsed.themeFile.trim()
      ? parsed.themeFile.trim()
      : (localStorage.getItem(THEME_FILE_KEY) || null);
    const selectedThemeFile = typeof parsed?.selectedThemeFile === 'string' && parsed.selectedThemeFile.trim()
      ? parsed.selectedThemeFile.trim()
      : themeFile;

    const lastActivityAt = normalizePositiveTimestamp(parsed?.lastActivityAt, startedAt);

    const normalizedTests = Array.isArray(parsed?.tests)
      ? parsed.tests.map((question) => ({
          question: typeof question?.question === 'string' ? question.question : '',
          options: Array.isArray(question?.options) ? [...question.options] : [],
          answer: Number.isInteger(Number(question?.answer)) ? Number(question.answer) : null,
          sourceIndex: Number.isInteger(question?.sourceIndex) ? question.sourceIndex : null,
          sourceQuestionNumber: Number.isInteger(question?.sourceQuestionNumber)
            ? question.sourceQuestionNumber
            : getSourceQuestionNumber(themeFile, question?.sourceIndex)
        }))
      : [];

    const normalizedAnswers = Array.isArray(parsed?.answers)
      ? parsed.answers.map((answerState) => ({
          selected: Number.isInteger(answerState?.selected) ? answerState.selected : null,
          answered: !!answerState?.answered,
          timeout: !!answerState?.timeout
        }))
      : [];

    return {
      snapshotVersion: Number(parsed?.snapshotVersion) || 1,
      id: String(parsed?.id || generateHistoryId(startedAt)),
      startedAt,
      lastActivityAt: Math.max(lastActivityAt, startedAt),
      elapsedMs: normalizeNonNegativeNumber(parsed?.elapsedMs, Math.max(0, lastActivityAt - startedAt)),
      index: Number.isInteger(parsed?.index) ? parsed.index : 0,
      score: Math.max(0, Number(parsed?.score) || 0),
      plannedTotal: Number.isInteger(parsed?.plannedTotal) ? parsed.plannedTotal : null,
      testMode: normalizeTestMode(parsed?.testMode),
      themeFile,
      selectedThemeFile,
      rangeStart: Number.isInteger(parsed?.rangeStart) ? parsed.rangeStart : null,
      rangeEnd: Number.isInteger(parsed?.rangeEnd) ? parsed.rangeEnd : null,
      cheatLog: Array.isArray(parsed?.cheatLog) ? parsed.cheatLog : [],
      answers: normalizedAnswers,
      tests: normalizedTests,
      userName: normalizeUserDisplayName(parsed?.userName || getStoredUserName() || ''),
      frontendMeta: getBestAvailableFrontEndMeta(parsed?.frontendMeta, { collectLive: false }),
      telegramUserMeta: {
        userId: normalizeTelegramUserId(parsed?.telegramUserMeta?.userId),
        username: normalizeTelegramUsername(parsed?.telegramUserMeta?.username)
      },
      currentQuestionRemainingMs: Number.isFinite(Number(parsed?.currentQuestionRemainingMs))
        ? Math.max(0, Number(parsed.currentQuestionRemainingMs))
        : null,
      currentTimerQuestionIndex: Number.isInteger(parsed?.currentTimerQuestionIndex)
        ? parsed.currentTimerQuestionIndex
        : null
    };
  } catch {
    return null;
  }
}

function doesActiveSessionSnapshotBelongToCurrentIdentity(snapshot) {
  if (!snapshot) return false;

  const currentMeta = getCurrentTelegramUserMeta();
  const snapshotMeta = snapshot.telegramUserMeta || {};

  const snapshotUserId = normalizeTelegramUserId(snapshotMeta?.userId);
  const currentUserId = normalizeTelegramUserId(currentMeta?.userId);
  if (snapshotUserId && currentUserId) {
    return snapshotUserId === currentUserId;
  }

  const snapshotUsername = normalizeTelegramUsername(snapshotMeta?.username);
  const currentUsername = normalizeTelegramUsername(currentMeta?.username);
  if (snapshotUsername && currentUsername) {
    return snapshotUsername === currentUsername;
  }

  return true;
}

function buildHistoryEntryFromSnapshot(snapshot, options = {}) {
  if (!snapshot) return null;

  const finishedAt = normalizePositiveTimestamp(options?.finishedAt, getSnapshotLastActivityAt(snapshot));
  const answersState = Array.isArray(snapshot.answers) ? snapshot.answers : [];
  const questionState = Array.isArray(snapshot.tests) ? snapshot.tests : [];
  const completedAnswerIndexes = answersState.reduce((indexes, answerState, index) => {
    if (answerState && (answerState.answered || answerState.timeout)) {
      indexes.push(index);
    }
    return indexes;
  }, []);

  const totalQuestions = completedAnswerIndexes.length;
  const plannedQuestions = Number.isInteger(snapshot.plannedTotal)
    ? snapshot.plannedTotal
    : (questionState.length || totalQuestions);
  const durationSeconds = getDurationSecondsFromElapsedMilliseconds(getSnapshotElapsedMilliseconds(snapshot, finishedAt));
  const completionType = options?.completionType || 'finished';
  const stopReason = options?.stopReason || null;
  const stopLabel = options?.stopLabel || null;
  const baseTelegramMeta = snapshot.telegramUserMeta || {};
  const liveTelegramMeta = getCurrentTelegramUserMeta();
  const frontendMeta = getBestAvailableFrontEndMeta(snapshot.frontendMeta, { collectLive: true });
  storeFrontEndMetaSnapshot(frontendMeta);
  const telegramUserMeta = {
    userId: normalizeTelegramUserId(liveTelegramMeta?.userId || baseTelegramMeta?.userId),
    username: normalizeTelegramUsername(liveTelegramMeta?.username || baseTelegramMeta?.username)
  };

  return {
    id: snapshot.id || generateHistoryId(snapshot.startedAt),
    minuteSeed: getMinuteSeed(snapshot.startedAt),
    userName: snapshot.userName || getStoredUserName() || '—',
    telegramUserMeta,
    frontendMeta,
    startedAt: snapshot.startedAt,
    startedAtLabel: formatDateTimeToMinute(snapshot.startedAt),
    finishedAt,
    finishedAtLabel: formatDateTimeToMinute(finishedAt),
    durationSeconds,
    durationLabel: formatDuration(durationSeconds),
    score: Math.max(0, Number(snapshot.score) || 0),
    totalQuestions,
    plannedQuestions,
    themeFile: snapshot.themeFile,
    themeLabel: getThemeLabelWithRange(snapshot.themeFile, snapshot.rangeStart, snapshot.rangeEnd),
    testMode: normalizeTestMode(snapshot.testMode),
    modeLabel: getTestModeLabel(snapshot.testMode),
    cheatLog: Array.isArray(snapshot.cheatLog) ? snapshot.cheatLog : [],
    completionType,
    stopReason,
    stopLabel,
    answers: completedAnswerIndexes.map((index) => {
      const question = questionState[index] || {};
      const answerState = answersState[index] || {};
      const selectedIndex = Number.isInteger(answerState?.selected) ? answerState.selected : null;
      const correctIndex = Number.isInteger(Number(question?.answer)) ? Number(question.answer) : null;
      const optionsList = Array.isArray(question?.options) ? [...question.options] : [];
      const timeout = !!answerState?.timeout;
      const questionNumber = Number.isInteger(question?.sourceQuestionNumber)
        ? question.sourceQuestionNumber
        : getSourceQuestionNumber(snapshot.themeFile, question?.sourceIndex ?? index);
      const hasValidCorrectIndex = correctIndex !== null && optionsList[correctIndex] !== undefined;
      return {
        questionIndex: index + 1,
        sourceQuestionNumber: Number.isInteger(questionNumber) ? questionNumber : null,
        question: typeof question?.question === 'string' ? question.question : '',
        selectedIndex,
        selectedText: selectedIndex !== null && optionsList[selectedIndex] !== undefined ? optionsList[selectedIndex] : null,
        correctIndex,
        correctText: hasValidCorrectIndex ? optionsList[correctIndex] : null,
        isCorrect: !timeout && selectedIndex !== null && correctIndex !== null && selectedIndex === correctIndex,
        timeout,
        options: optionsList
      };
    })
  };
}


function persistSnapshotResult(snapshot, options = {}) {
  if (!snapshot) return null;

  const entry = normalizeHistoryEntryRecord(buildHistoryEntryFromSnapshot(snapshot, options));
  if (!entry) {
    clearActiveSessionSnapshot();
    return null;
  }

  const history = getHistory();
  history.push(entry);
  saveHistory(history);
  upsertStatsSummaryEntry(entry);
  enrichHistoryEntryWithRetentionData(entry);
  queueTelegramResultsReport(entry);

  if (options?.tryBeacon) {
    trySendTelegramResultsReportViaBeacon(entry);
  }

  if (!options?.skipImmediateFlush) {
    tryFlushTelegramResultsQueue();
    scheduleTelegramResultsQueueFlush([350, 1400, 4500, 10000]);
  } else {
    scheduleTelegramResultsQueueFlush([1200, 5000]);
  }

  clearActiveSessionSnapshot();
  clearResumeSessionRequest();
  return entry;
}

async function persistClosedResumableSnapshot(snapshot) {
  clearResumeSessionRequest();

  let entry = null;
  try {
    entry = persistSnapshotResult(snapshot, {
      completionType: 'tab_closed',
      stopReason: 'resume_prompt_closed',
      stopLabel: 'Тест закрыт пользователем через окно восстановления',
      tryBeacon: true
    });

    // При закрытии окна восстановления отчёт должен уйти сразу,
    // а не только когда пользователь потом перейдёт на другую страницу.
    // Если сеть/Telegram WebView не даст отправить сейчас, запись остаётся в очереди
    // localStorage и будет повторно отправляться при следующем открытии/online/visibilitychange.
    if (entry?.id) {
      await tryFlushTelegramResultsQueue();
      scheduleTelegramResultsQueueFlush([600, 2200, 6000, 12000]);
    }
  } catch (error) {
    console.warn('Не удалось сохранить закрытую сессию, снимок будет сброшен:', error);
  } finally {
    clearActiveSessionSnapshot();
    clearResumeSessionRequest();
    markResumeSessionDismissed(snapshot);
  }

  return entry;
}


function getQuizTestPagePath() {
  return QUIZ_TEST_PAGE_BY_NAMESPACE[QUIZ_STORAGE_NAMESPACE] || CURRENT_SECTION_CONFIG.testPage || `${QUIZ_STORAGE_NAMESPACE}_test.html`;
}

function getQuizHomePagePath() {
  return QUIZ_HOME_PAGE_BY_SECTION[CURRENT_QUIZ_SECTION] || CURRENT_SECTION_CONFIG.homePage || 'index.html';
}

function setResumeSessionRequest(snapshot) {
  try {
    localStorage.setItem(PREMIUM_ACTIVATION_RESUME_REQUEST_KEY, String(snapshot?.id || 'resume'));
  } catch (_) {
    // nothing
  }
}

function consumeResumeSessionRequest(snapshot) {
  try {
    const storedValue = String(localStorage.getItem(PREMIUM_ACTIVATION_RESUME_REQUEST_KEY) || '');
    if (storedValue && storedValue === String(snapshot?.id || '')) {
      localStorage.removeItem(PREMIUM_ACTIVATION_RESUME_REQUEST_KEY);
      return true;
    }
  } catch (_) {
    // nothing
  }
  return false;
}

function clearResumeSessionRequest() {
  try {
    localStorage.removeItem(PREMIUM_ACTIVATION_RESUME_REQUEST_KEY);
  } catch (_) {
    // nothing
  }
}

function getResumeSessionIdentity(snapshot) {
  return String(snapshot?.id || snapshot?.startedAt || '');
}

function markResumeSessionDismissed(snapshot) {
  const identity = getResumeSessionIdentity(snapshot);
  if (!identity) return;
  try {
    localStorage.setItem(DISMISSED_RESUME_SESSION_KEY, identity);
  } catch (_) {
    // nothing
  }
}

function isResumeSessionDismissed(snapshot) {
  const identity = getResumeSessionIdentity(snapshot);
  if (!identity) return false;
  try {
    return String(localStorage.getItem(DISMISSED_RESUME_SESSION_KEY) || '') === identity;
  } catch (_) {
    return false;
  }
}

function clearDismissedResumeSession(snapshot = null) {
  try {
    if (!snapshot || isResumeSessionDismissed(snapshot)) {
      localStorage.removeItem(DISMISSED_RESUME_SESSION_KEY);
    }
  } catch (_) {
    // nothing
  }
}

function initResumeSessionUi() {
  if (resumeSessionUiReady) return;
  resumeSessionUiReady = true;

  if (!document.head || !document.body) return;

  if (!document.getElementById('resume-session-style')) {
    const style = document.createElement('style');
    style.id = 'resume-session-style';
    style.textContent = `
      #resume-session-overlay .agreement-panel {
        width: min(92vw, 520px);
        text-align: center;
      }

      #resume-session-overlay .resume-session-summary {
        margin: 18px 0 0;
        padding: 14px 16px;
        border-radius: 18px;
        background: rgba(99, 102, 241, 0.08);
        border: 1px solid rgba(99, 102, 241, 0.16);
        text-align: left;
        color: #111827;
        line-height: 1.6;
        font-size: 14px;
      }

      #resume-session-overlay .resume-session-summary b {
        color: #312e81;
      }

      body.dark-theme #resume-session-overlay .resume-session-summary {
        background: rgba(30, 41, 59, 0.92);
        border-color: rgba(129, 140, 248, 0.30);
        color: #e5e7eb;
      }

      body.dark-theme #resume-session-overlay .resume-session-summary b {
        color: #c7d2fe;
      }
    `;
    document.head.appendChild(style);
  }

  if (!document.getElementById('resume-session-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'resume-session-overlay';
    overlay.className = 'agreement-overlay hidden';
    overlay.innerHTML = `
      <div class="agreement-panel">
        <div class="agreement-badge">Тест</div>
        <h2 class="agreement-title">Продолжить предыдущий тест?</h2>
        <p class="agreement-lead">Мы нашли незавершённый тест и можем восстановить его с того же места.</p>
        <div class="resume-session-summary" data-role="resume-session-summary"></div>
        <div class="agreement-actions">
          <button id="resume-session-close" class="main secondary">Закрыть</button>
          <button id="resume-session-continue" class="main">Продолжить</button>
        </div>
      </div>
    `;

    overlay.querySelector('#resume-session-close')?.addEventListener('click', () => {
      pendingResumePromptResolver?.('close');
    });
    overlay.querySelector('#resume-session-continue')?.addEventListener('click', () => {
      pendingResumePromptResolver?.('continue');
    });

    document.body.appendChild(overlay);
  }
}

function hideResumeSessionOverlay() {
  document.getElementById('resume-session-overlay')?.classList.add('hidden');
  if (!hasBlockingSurfaceOpen()) {
    document.body.classList.remove('agreement-page-locked');
    document.body.classList.remove('app-surface-open');
  }
}

function buildResumeSessionSummary(snapshot) {
  const plannedTotal = Number.isInteger(snapshot?.plannedTotal) && snapshot.plannedTotal > 0
    ? snapshot.plannedTotal
    : (Array.isArray(snapshot?.tests) ? snapshot.tests.length : 0);
  const questionPosition = Math.min(plannedTotal || 1, Math.max(1, Number(snapshot?.index || 0) + 1));
  const answeredCount = Array.isArray(snapshot?.answers)
    ? snapshot.answers.filter((item) => item && (item.answered || item.timeout)).length
    : 0;
  const durationLabel = formatDuration(Math.floor(getSnapshotElapsedMilliseconds(snapshot, snapshot?.lastActivityAt || Date.now()) / 1000));

  return `
    <div><b>Тема:</b> ${escapeHtml(getThemeLabelWithRange(snapshot?.themeFile, snapshot?.rangeStart, snapshot?.rangeEnd))}</div>
    <div><b>Режим:</b> ${escapeHtml(getTestModeLabel(snapshot?.testMode))}</div>
    <div><b>Позиция:</b> вопрос ${questionPosition} из ${plannedTotal || '—'}</div>
    <div><b>Отвечено:</b> ${answeredCount}</div>
    <div><b>Набрано:</b> ${Math.max(0, Number(snapshot?.score) || 0)}</div>
    <div><b>Время:</b> ${escapeHtml(durationLabel)}</div>
  `;
}

function promptResumeSession(snapshot) {
  initResumeSessionUi();
  const overlay = document.getElementById('resume-session-overlay');
  if (!overlay) return Promise.resolve('close');

  if (pendingResumePrompt) {
    return pendingResumePrompt;
  }

  const summaryNode = overlay.querySelector('[data-role="resume-session-summary"]');
  if (summaryNode) {
    summaryNode.innerHTML = buildResumeSessionSummary(snapshot);
  }

  document.body.classList.add('agreement-page-locked');
  document.body.classList.add('app-surface-open');
  overlay.classList.remove('hidden');

  pendingResumePrompt = new Promise((resolve) => {
    pendingResumePromptResolver = (action) => {
      pendingResumePromptResolver = null;
      pendingResumePrompt = null;
      hideResumeSessionOverlay();
      resolve(action === 'continue' ? 'continue' : 'close');
    };
  });

  return pendingResumePrompt;
}

function getResumableSessionSnapshot() {
  const snapshot = getActiveSessionSnapshot();
  if (!snapshot) return null;
  if (isResumeSessionDismissed(snapshot)) {
    clearActiveSessionSnapshot();
    clearResumeSessionRequest();
    return null;
  }
  if (!doesActiveSessionSnapshotBelongToCurrentIdentity(snapshot)) return null;
  if (!Array.isArray(snapshot.tests) || !snapshot.tests.length) return null;
  return snapshot;
}

function restoreSessionFromSnapshot(snapshot) {
  if (!snapshot || !Array.isArray(snapshot.tests) || !snapshot.tests.length) {
    clearActiveSessionSnapshot();
    return false;
  }

  timeLimit = parseInt(localStorage.getItem(TIMER_KEY), 10) || 30;
  tests = snapshot.tests.map((question) => ({ ...question }));

  const safeIndex = Math.min(
    Math.max(0, Number.isInteger(snapshot.index) ? snapshot.index : 0),
    Math.max(0, tests.length - 1)
  );

  session = {
    id: snapshot.id || generateHistoryId(snapshot.startedAt),
    start: snapshot.startedAt,
    lastActivityAt: Date.now(),
    elapsedMs: normalizeNonNegativeNumber(snapshot.elapsedMs, getSnapshotElapsedMilliseconds(snapshot, snapshot.lastActivityAt || Date.now())),
    resumeStartedAt: Date.now(),
    index: safeIndex,
    score: Math.max(0, Number(snapshot.score) || 0),
    review: false,
    finished: false,
    saved: false,
    themeFile: snapshot.themeFile,
    selectedThemeFile: snapshot.selectedThemeFile || snapshot.themeFile,
    rangeStart: Number.isInteger(snapshot.rangeStart) ? snapshot.rangeStart : null,
    rangeEnd: Number.isInteger(snapshot.rangeEnd) ? snapshot.rangeEnd : null,
    plannedTotal: Number.isInteger(snapshot.plannedTotal) ? snapshot.plannedTotal : tests.length,
    testMode: normalizeTestMode(snapshot.testMode),
    answers: Array.isArray(snapshot.answers)
      ? snapshot.answers.map((answerState) => ({
          selected: Number.isInteger(answerState?.selected) ? answerState.selected : null,
          answered: !!answerState?.answered,
          timeout: !!answerState?.timeout
        }))
      : [],
    cheatLog: Array.isArray(snapshot.cheatLog) ? [...snapshot.cheatLog] : [],
    frontendMeta: getBestAvailableFrontEndMeta(snapshot.frontendMeta, { collectLive: true }),
    currentQuestionRemainingMs: Number.isFinite(Number(snapshot.currentQuestionRemainingMs))
      ? Math.max(0, Number(snapshot.currentQuestionRemainingMs))
      : null,
    currentTimerQuestionIndex: Number.isInteger(snapshot.currentTimerQuestionIndex)
      ? snapshot.currentTimerQuestionIndex
      : safeIndex
  };

  if (session.selectedThemeFile) {
    localStorage.setItem(THEME_FILE_KEY, session.selectedThemeFile);
  }

  clearDismissedResumeSession(snapshot);
  saveActiveSessionSnapshot(true);
  startSessionActivityHeartbeat();
  showQuestion();
  return true;
}

function getCompletedAnswerIndexes() {
  if (!session?.answers?.length) return [];

  return session.answers.reduce((indexes, answerState, index) => {
    if (answerState && (answerState.answered || answerState.timeout)) {
      indexes.push(index);
    }
    return indexes;
  }, []);
}

function buildHistoryEntryFromSession(options = {}) {
  if (!session) return null;

  const finishedAt = normalizePositiveTimestamp(options?.finishedAt, normalizePositiveTimestamp(session.lastActivityAt, Date.now()));
  const completedAnswerIndexes = getCompletedAnswerIndexes();
  const totalQuestions = completedAnswerIndexes.length;
  const plannedQuestions = Number.isInteger(session.plannedTotal) ? session.plannedTotal : tests.length;
  const durationSeconds = getDurationSecondsFromElapsedMilliseconds(getSessionElapsedMilliseconds(session, finishedAt));
  const historyId = session.id || generateHistoryId(session.start);
  const completionType = options?.completionType || 'finished';
  const stopReason = options?.stopReason || null;
  const stopLabel = options?.stopLabel || null;

  return {
    id: historyId,
    minuteSeed: getMinuteSeed(session.start),
    userName: getStoredUserName() || '—',
    telegramUserMeta: getCurrentTelegramUserMeta(),
    frontendMeta: getBestAvailableFrontEndMeta(session.frontendMeta, { collectLive: false }),
    startedAt: session.start,
    startedAtLabel: formatDateTimeToMinute(session.start),
    finishedAt,
    finishedAtLabel: formatDateTimeToMinute(finishedAt),
    durationSeconds,
    durationLabel: formatDuration(durationSeconds),
    score: session.score,
    totalQuestions,
    plannedQuestions,
    themeFile: session.themeFile,
    themeLabel: getThemeLabelWithRange(session.themeFile, session.rangeStart, session.rangeEnd),
    testMode: normalizeTestMode(session.testMode),
    modeLabel: getTestModeLabel(session.testMode),
    cheatLog: session.cheatLog || [],
    completionType,
    stopReason,
    stopLabel,
    answers: completedAnswerIndexes.map(index => {
      const question = tests[index];
      const answerState = session.answers[index] || {};
      const selectedIndex = Number.isInteger(answerState.selected) ? answerState.selected : null;
      const correctIndex = question.answer;
      const timeout = !!answerState.timeout;
      return {
        questionIndex: index + 1,
        sourceQuestionNumber: Number.isInteger(question.sourceQuestionNumber) ? question.sourceQuestionNumber : null,
        question: question.question,
        selectedIndex,
        selectedText: selectedIndex !== null ? question.options[selectedIndex] : null,
        correctIndex,
        correctText: question.options[correctIndex],
        isCorrect: !timeout && selectedIndex === correctIndex,
        timeout,
        options: [...question.options]
      };
    })
  };
}

function persistSessionResult(options = {}) {
  if (!session || session.saved) return null;

  stopSessionActivityHeartbeat();
  updateSessionLastActivityTimestamp(options?.finishedAt || Date.now());

  const entry = normalizeHistoryEntryRecord(buildHistoryEntryFromSession(options));
  if (!entry) {
    session.saved = true;
    session.finished = true;
    clearActiveSessionSnapshot();
    return null;
  }

  const history = getHistory();
  history.push(entry);
  saveHistory(history);
  upsertStatsSummaryEntry(entry);
  enrichHistoryEntryWithRetentionData(entry);
  queueTelegramResultsReport(entry);

  if (options?.tryBeacon) {
    trySendTelegramResultsReportViaBeacon(entry);
  }

  if (!options?.skipImmediateFlush) {
    tryFlushTelegramResultsQueue();
    scheduleTelegramResultsQueueFlush([350, 1400, 4500, 10000]);
  } else {
    scheduleTelegramResultsQueueFlush([1200, 5000]);
  }

  session.saved = true;
  session.finished = true;
  session.id = entry.id;
  session.completionType = entry.completionType;
  session.stopReason = entry.stopReason;
  clearActiveSessionSnapshot();

  return entry;
}

function persistFinishedSession() {
  return persistSessionResult();
}

function persistInterruptedSession(reason = 'tab_closed') {
  return persistSessionResult({
    completionType: 'tab_closed',
    stopReason: reason,
    stopLabel: 'Вкладка / WebApp закрыт',
    tryBeacon: true,
    skipImmediateFlush: true
  });
}


function attachSuspiciousActivityTracking() {
  if (!isTestPage) return;

  const preserveSessionSnapshot = () => {
    if (!session || session.review || session.finished || session.saved) return;
    const closedAt = Date.now();
    syncSessionRuntimeState(closedAt);
    updateSessionLastActivityTimestamp(closedAt);
    saveActiveSessionSnapshot(true);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      logCheatEvent('visibility_hidden', 'Скрытие вкладки / переход в другое приложение');
      preserveSessionSnapshot();
    }
  });

  window.addEventListener('blur', () => {
    logCheatEvent('window_blur', 'Потеря фокуса окна');
    preserveSessionSnapshot();
  });

  window.addEventListener('pagehide', preserveSessionSnapshot);
  window.addEventListener('beforeunload', preserveSessionSnapshot);
}

// ==========================================
// ИНИЦИАЛИЗАЦИЯ
// ==========================================
initAgreementUi();
initIdentityUi();
initStudyUi({ withButton: false });
initHistoryUi({ withButton: false });
initStatsUi({ withButton: false });
initAchievementsUi({ withButton: false });
initFavoritesUi({ withButton: !isTestPage });

if (!isTestPage) {
  ensurePremiumIncognitoToggle();
  initAppMenuUi();
}

if (!isTestPage && app) {
  renderMenu();
}

initTelegramResultsDelivery();
renderUserNameBadge();
if (!isTestPage) {
  launchEntryIntroSplash(3000);
} else {
  void bootstrapApplicationState();
}

// ==========================================
// ЛОГИКА ДЛЯ МЕНЮ (INDEX.HTML)
// ==========================================
function initializeQuestionRangeMenuInputs() {
  const startInput = document.getElementById('question-range-start');
  const endInput = document.getElementById('question-range-end');
  if (!startInput || !endInput) return;

  startInput.value = '';
  endInput.value = '';

  try {
    localStorage.removeItem(QUESTION_RANGE_START_KEY);
    localStorage.removeItem(QUESTION_RANGE_END_KEY);
  } catch (_) {}
}

function clearQuestionRangeSelection() {
  try {
    localStorage.removeItem(QUESTION_RANGE_START_KEY);
    localStorage.removeItem(QUESTION_RANGE_END_KEY);
  } catch (_) {}
  sessionStorage.removeItem(QUESTION_RANGE_START_SESSION_KEY);
  sessionStorage.removeItem(QUESTION_RANGE_END_SESSION_KEY);
}

function getAiOptionsNoteHtml() {
  return CURRENT_QUIZ_SECTION === 'micro'
    ? ''
    : '<div class="ai-options-note">Варианты ответов сгенерированы с помощью ChatGPT</div>';
}

function renderMenu() {
  evaluateAndPersistAchievements(CURRENT_QUIZ_SECTION);
  const aiOptionsNoteHtml = getAiOptionsNoteHtml();

  if (CURRENT_SECTION_CONFIG.supportsTesting === false) {
    app.innerHTML = `
${aiOptionsNoteHtml}
<div class="retention-strip main-retention-strip">${buildMenuRetentionStripHtml()}</div>
<div class="card">
    <div class="author">Created by Sayfiddinov</div>
    <h2>Добро пожаловать</h2>
    <p><b>${escapeHtml(CURRENT_SECTION_CONFIG.label)}</b></p>
    <div class="history-empty" style="margin-top:14px; text-align:left;">
      <b>${escapeHtml(CURRENT_SECTION_CONFIG.placeholderTitle || 'Раздел готовится')}</b><br><br>
      ${escapeHtml(CURRENT_SECTION_CONFIG.placeholderText || 'Этот раздел будет добавлен позже.')}
    </div>
</div>`;
    renderUserNameBadge();
    renderFloatingFavoritesButton();
    return;
  }

  app.innerHTML = `
${aiOptionsNoteHtml}
<div class="card">
    <div class="author">Created by Sayfiddinov</div>
    <h2>Добро пожаловать</h2>
    <p><b>${escapeHtml(CURRENT_SECTION_CONFIG.label)}</b></p>
    <div class="retention-strip main-retention-strip">${buildMenuRetentionStripHtml()}</div>

    <div class="mode-switch" id="test-mode-switch">
        <button type="button" class="mode-switch-btn active" data-mode="regular"><span class="mode-switch-label">Обычный</span><span class="mode-lock" data-mode-lock aria-hidden="true"></span></button>
        <button type="button" class="mode-switch-btn" data-mode="speed" data-premium-mode="1"><span class="mode-switch-label">На скорость</span><span class="mode-lock" data-mode-lock aria-hidden="true">🔒</span></button>
        <button type="button" class="mode-switch-btn" data-mode="untimed" data-premium-mode="1"><span class="mode-switch-label">Без времени</span><span class="mode-lock" data-mode-lock aria-hidden="true">🔒</span></button>
    </div>

    <label>📚 Выберите тему</label>
    <div class="row">
        <select id="theme-select">
            ${buildThemeSelectOptionsHtml()}
            <option value="${FAVORITES_THEME_FILE}">Решить избранные вопросы</option>
            <option value="${MISTAKES_THEME_FILE}">Режим: только ошибки</option>
        </select>
    </div>
    <div id="theme-helper-note" class="theme-helper-note hidden"></div>
    <div id="timer-settings-block">
        <label>⏱ Время на вопрос (сек)</label>
        <div class="row">
            <select id="preset-timer">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="30" selected>30</option>
                <option value="60">60</option>
            </select>
            <input id="custom-timer" type="number" min="5" placeholder="своё">
        </div>
    </div>

    <label>📝 Количество вопросов</label>
    <div class="row">
        <select id="preset-count">
            <option value="1000000000" selected>Все вопросы</option>
            <option value="15">15</option>
            <option value="25">25</option>
            <option value="30">30</option>
            <option value="35">35</option>
            <option value="50">50</option>
        </select>
        <input id="custom-count" type="number" min="1" placeholder="своё">
    </div>

    <label>🔢 Диапазон вопросов</label>
    <div class="row range-row">
        <input id="question-range-start" type="number" inputmode="numeric" placeholder="от">
        <input id="question-range-end" type="number" inputmode="numeric" placeholder="до">
    </div>

    <button class="main" id="startBtn">Начать тест</button>
</div>`;

  renderUserNameBadge();
  renderFloatingFavoritesButton();
  initializeQuestionRangeMenuInputs();
  initializeTestModeMenuControls();
  updateThemeHelperNote();
  document.getElementById('theme-select')?.addEventListener('change', updateThemeHelperNote);

  document.getElementById('startBtn').onclick = async () => {
    const ready = await bootstrapApplicationState();
    if (!ready) return;

    const selectedTheme = getSelectedTheme();
    const selectedQuestionRange = (selectedTheme === FAVORITES_THEME_FILE || selectedTheme === MISTAKES_THEME_FILE)
      ? { hasRange: false, start: null, end: null, error: '' }
      : getSelectedQuestionRange();

    if (selectedQuestionRange.error) {
      alert(selectedQuestionRange.error);
      return;
    }

    if (selectedTheme === FAVORITES_THEME_FILE && getFavoriteQuestionsForTesting().length === 0) {
      alert('В избранных у вас ничего нет.');
      return;
    }

    if (selectedTheme === MISTAKES_THEME_FILE && getMistakeQuestionsForTesting().length === 0) {
      alert('В режиме ошибок пока ничего нет. Сначала решите тесты и допустите хотя бы одну ошибку.');
      return;
    }

    persistQuestionRangeSelection(selectedQuestionRange);
    localStorage.setItem(TEST_MODE_KEY, getSelectedTestMode());
    localStorage.setItem(TIMER_KEY, getTimerValue());
    localStorage.setItem(QUESTION_COUNT_KEY, getQuestionsCount());
    localStorage.setItem(THEME_FILE_KEY, selectedTheme);
    navigateWithLoader(getQuizTestPagePath(), { label: 'Подготавливаем тест' });
  };
}

// ==========================================
// ЛОГИКА ДЛЯ ТЕСТА (TEST.HTML)
// ==========================================

function startTest(options = {}) {
  const restoreSnapshot = options?.restoreSnapshot || null;
  timeLimit = parseInt(localStorage.getItem(TIMER_KEY), 10) || 30;

  if (restoreSnapshot) {
    restoreSessionFromSnapshot(restoreSnapshot);
    return;
  }

  let selectedTestMode = getStoredTestMode();
  if (isPremiumOnlyTestMode(selectedTestMode) && !isPremiumModeAvailableForCurrentSection()) {
    selectedTestMode = TEST_MODE_REGULAR;
    try { localStorage.setItem(TEST_MODE_KEY, TEST_MODE_REGULAR); } catch (_) {}
  }
  const countLimit = parseInt(localStorage.getItem(QUESTION_COUNT_KEY), 10) || 15;
  const selectedThemeFile = localStorage.getItem(THEME_FILE_KEY) || getDefaultQuizThemeFile();
  const storedQuestionRange = getStoredQuestionRange();
  clearQuestionRangeSelection();
  const questionRange = (selectedThemeFile === FAVORITES_THEME_FILE || selectedThemeFile === MISTAKES_THEME_FILE)
    ? { hasRange: false, start: null, end: null, error: '' }
    : storedQuestionRange;
  if (questionRange.error) {
    persistQuestionRangeSelection({ hasRange: false });
    alert(questionRange.error);
    navigateWithLoader(getQuizHomePagePath(), { label: 'Возвращаемся в меню' });
    return;
  }
  const themeFile = selectedThemeFile === FAVORITES_THEME_FILE
    ? FAVORITES_THEME_FILE
    : (selectedThemeFile === MISTAKES_THEME_FILE ? MISTAKES_THEME_FILE : (questionRange.hasRange ? getMainQuestionBankFile() : selectedThemeFile));
  const sessionStartedAt = Date.now();

  session = {
    id: generateHistoryId(sessionStartedAt),
    start: sessionStartedAt,
    lastActivityAt: sessionStartedAt,
    elapsedMs: 0,
    resumeStartedAt: sessionStartedAt,
    currentQuestionRemainingMs: null,
    currentTimerQuestionIndex: null,
    index: 0,
    score: 0,
    review: false,
    finished: false,
    saved: false,
    themeFile,
    selectedThemeFile,
    rangeStart: questionRange.hasRange ? questionRange.start : null,
    rangeEnd: questionRange.hasRange ? questionRange.end : null,
    plannedTotal: null,
    testMode: selectedTestMode,
    answers: [],
    cheatLog: [],
    frontendMeta: getBestAvailableFrontEndMeta(null, { collectLive: true })
  };

  clearDismissedResumeSession();
  saveActiveSessionSnapshot(true);
  startSessionActivityHeartbeat();

  if (selectedThemeFile === FAVORITES_THEME_FILE) {
    try {
      const favoriteQuestions = getFavoriteQuestionsForTesting();
      if (!favoriteQuestions.length) {
        throw new Error('В избранных у вас ничего нет.');
      }

      tests = buildTestsFromSourcePool(favoriteQuestions, countLimit, FAVORITES_THEME_FILE, FAVORITES_THEME_FILE);
      session.rangeStart = null;
      session.rangeEnd = null;
      session.plannedTotal = tests.length;
      saveActiveSessionSnapshot(true);
      showQuestion();
    } catch (err) {
      clearActiveSessionSnapshot();
      alert('Ошибка загрузки теста: ' + err.message);
      navigateWithLoader(getQuizHomePagePath(), { label: 'Возвращаемся в меню' });
    }
    return;
  }

  if (selectedThemeFile === MISTAKES_THEME_FILE) {
    try {
      const mistakeQuestions = getMistakeQuestionsForTesting();
      if (!mistakeQuestions.length) {
        throw new Error('В режиме ошибок пока ничего нет.');
      }

      tests = buildTestsFromSourcePool(mistakeQuestions, countLimit, MISTAKES_THEME_FILE, MISTAKES_THEME_FILE);
      session.rangeStart = null;
      session.rangeEnd = null;
      session.plannedTotal = tests.length;
      saveActiveSessionSnapshot(true);
      showQuestion();
    } catch (err) {
      clearActiveSessionSnapshot();
      alert('Ошибка загрузки теста: ' + err.message);
      navigateWithLoader(getQuizHomePagePath(), { label: 'Возвращаемся в меню' });
    }
    return;
  }

  fetch(themeFile)
    .then(r => {
      if (!r.ok) throw new Error('Файл темы не найден');
      return r.json();
    })
    .then(data => {
      const sourcePool = applyQuestionRange(data, questionRange);
      if (!sourcePool.length) {
        throw new Error('По выбранному диапазону вопросы не найдены');
      }

      if (questionRange.hasRange) {
        session.rangeStart = Math.min(Math.max(1, questionRange.start), data.length || 1);
        session.rangeEnd = Math.min(Math.max(session.rangeStart, questionRange.end), data.length || session.rangeStart);
      }

      const randomPoolKey = questionRange.hasRange
        ? `${themeFile}::range:${session.rangeStart}-${session.rangeEnd}`
        : themeFile;

      tests = buildTestsFromSourcePool(sourcePool, countLimit, randomPoolKey, themeFile);

      session.plannedTotal = tests.length;
      saveActiveSessionSnapshot(true);
      showQuestion();
    })
    .catch(err => {
      clearActiveSessionSnapshot();
      alert('Ошибка загрузки теста: ' + err.message);
      navigateWithLoader(getQuizHomePagePath(), { label: 'Возвращаемся в меню' });
    });
}

function showQuestion() {
  clearInterval(timer);
  selected = null;

  const q = tests[session.index];
  if (!q) return finish();

  const state = session.answers[session.index] || { selected: null, answered: false, timeout: false };
  selected = state.selected;
  pulseSessionActivity(true);
  syncTimerVisibility(session?.testMode, { resetText: true });

  if (isRegularTestMode(session?.testMode) && !state.answered && !state.timeout && !session.review) {
    const maxQuestionMs = Math.max(1000, timeLimit * 1000);
    if (session.currentTimerQuestionIndex !== session.index || !Number.isFinite(Number(session.currentQuestionRemainingMs))) {
      session.currentQuestionRemainingMs = maxQuestionMs;
    } else {
      session.currentQuestionRemainingMs = Math.min(maxQuestionMs, Math.max(0, Number(session.currentQuestionRemainingMs)));
    }
    session.currentTimerQuestionIndex = session.index;
  } else {
    session.currentQuestionRemainingMs = null;
    session.currentTimerQuestionIndex = null;
  }

  const qContainer = document.getElementById('question');
  const optionsEl = document.getElementById('options');

  if (!qContainer || !optionsEl) return;

  qContainer.innerHTML = `
    <div class="progress">
      ${session.review ? `Просмотр ${session.index + 1} / ${tests.length}` : `Вопрос ${session.index + 1} из ${tests.length}`}
    </div>
    <div>${escapeHtml(q.question)}</div>
  `;

  optionsEl.innerHTML = '';
  let confirmBtn = null;

  q.options.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = text;

    if (state.answered || state.timeout || session.review) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('correct');
      if (state.selected !== null && i === state.selected && i !== q.answer) btn.classList.add('wrong');
    } else {
      btn.onclick = () => {
        selected = i;
        optionsEl.querySelectorAll('.option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        if (confirmBtn) confirmBtn.disabled = false;
      };
      if (i === selected) btn.classList.add('selected');
    }

    optionsEl.appendChild(btn);
  });

  if (!state.answered && !state.timeout && !session.review) {
    confirmBtn = document.createElement('button');
    confirmBtn.className = 'main';
    confirmBtn.textContent = 'Ответить';
    confirmBtn.disabled = selected === null;
    confirmBtn.onclick = () => confirmAnswer(false);
    optionsEl.appendChild(confirmBtn);

    if (isRegularTestMode(session?.testMode)) {
      startTimer();
    }
  } else {
    const t = document.getElementById('timer');
    if (isRegularTestMode(session?.testMode) && t) {
      t.textContent = session.review ? '📋 Режим просмотра' : '⏱ Ответ зафиксирован';
    }
  }

  if (isSpeedTestMode(session?.testMode) && !session.review && !session.finished) {
    startTimer();
  }

  renderUserNameBadge();
  renderTopFinishButton();
  renderNavButtons();
}


function startTimer() {
  const t = document.getElementById('timer');
  if (!t) return;

  syncTimerVisibility(session?.testMode);
  if (isUntimedTestMode(session?.testMode)) return;

  t.className = 'timer';
  t.classList.remove('warning');

  if (isSpeedTestMode(session?.testMode)) {
    t.classList.add('speed-mode');
    const renderElapsed = () => {
      const elapsedSeconds = Math.max(0, Math.floor(getSessionElapsedMilliseconds(session, Date.now()) / 1000));
      t.innerHTML = `<span class="timer-speed-value">${formatDuration(elapsedSeconds)}</span>`;
    };

    renderElapsed();
    timer = setInterval(() => {
      pulseSessionActivity(true);
      renderElapsed();
    }, 1000);
    return;
  }

  t.classList.remove('speed-mode');
  const renderRemaining = () => {
    const remainingMs = Math.max(0, Number(session?.currentQuestionRemainingMs) || 0);
    timeLeft = Math.max(0, Math.ceil(remainingMs / 1000));
    t.textContent = `⏱ ${timeLeft}`;
    t.classList.toggle('warning', timeLeft <= 5 && timeLeft > 0);
  };

  renderRemaining();
  timer = setInterval(() => {
    pulseSessionActivity(true);
    renderRemaining();
    if ((Number(session?.currentQuestionRemainingMs) || 0) <= 0) {
      clearInterval(timer);
      confirmAnswer(true);
    }
  }, 1000);
}

function confirmAnswer(fromTimer) {
  clearInterval(timer);
  pulseSessionActivity(false);
  const q = tests[session.index];

  session.currentQuestionRemainingMs = null;
  session.currentTimerQuestionIndex = null;

  session.answers[session.index] = {
    selected: fromTimer ? null : selected,
    answered: !fromTimer,
    timeout: fromTimer
  };

  if (!fromTimer && selected === q.answer) session.score++;
  pulseSessionActivity(true);
  showQuestion();
}


function getTelegramWebAppSafe() {
  try {
    return window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  } catch (_) {
    return null;
  }
}

function ensureQuizConfirmStyle() {
  if (document.getElementById('quiz-confirm-style')) return;
  const style = document.createElement('style');
  style.id = 'quiz-confirm-style';
  style.textContent = `
    .quiz-confirm-overlay {
      position: fixed;
      inset: 0;
      z-index: 30000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(15, 23, 42, 0.46);
      backdrop-filter: blur(6px);
      box-sizing: border-box;
    }
    .quiz-confirm-panel {
      width: min(92vw, 430px);
      border-radius: 24px;
      background: #ffffff;
      color: #111827;
      padding: 22px 20px 18px;
      box-shadow: 0 28px 80px rgba(15, 23, 42, 0.30);
      text-align: left;
    }
    .quiz-confirm-title {
      margin: 0 0 8px;
      font-size: 22px;
      font-weight: 900;
      letter-spacing: -0.03em;
    }
    .quiz-confirm-text {
      margin: 0 0 18px;
      color: #4b5563;
      font-size: 15px;
      line-height: 1.45;
      white-space: pre-line;
    }
    .quiz-confirm-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .quiz-confirm-actions button {
      min-height: 46px;
      border: 0;
      border-radius: 16px;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
    }
    .quiz-confirm-cancel {
      background: rgba(99, 102, 241, 0.10);
      color: #4338ca;
    }
    .quiz-confirm-ok {
      background: linear-gradient(135deg, #4338ca 0%, #7c3aed 100%);
      color: #ffffff;
      box-shadow: 0 12px 28px rgba(79, 70, 229, 0.24);
    }
    body.dark-theme .quiz-confirm-panel {
      background: #111827;
      color: #f8fafc;
    }
    body.dark-theme .quiz-confirm-text {
      color: #cbd5e1;
    }
    body.dark-theme .quiz-confirm-cancel {
      background: rgba(129, 140, 248, 0.16);
      color: #c7d2fe;
    }
  `;
  document.head.appendChild(style);
}

function showQuizConfirmDialog(message, title = 'Завершить тест?') {
  return new Promise((resolve) => {
    try { document.getElementById('quiz-confirm-overlay')?.remove(); } catch (_) {}
    ensureQuizConfirmStyle();
    const overlay = document.createElement('div');
    overlay.id = 'quiz-confirm-overlay';
    overlay.className = 'quiz-confirm-overlay';
    overlay.innerHTML = `
      <div class="quiz-confirm-panel" role="dialog" aria-modal="true">
        <h3 class="quiz-confirm-title">${escapeHtml(title)}</h3>
        <p class="quiz-confirm-text">${escapeHtml(message)}</p>
        <div class="quiz-confirm-actions">
          <button class="quiz-confirm-cancel" type="button" data-confirm-action="cancel">Продолжить</button>
          <button class="quiz-confirm-ok" type="button" data-confirm-action="ok">Завершить</button>
        </div>
      </div>
    `;

    const cleanup = (confirmed) => {
      overlay.remove();
      if (!hasBlockingSurfaceOpen()) {
        document.body.classList.remove('app-surface-open');
      }
      resolve(!!confirmed);
    };

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) cleanup(false);
    });
    overlay.querySelector('[data-confirm-action="cancel"]')?.addEventListener('click', () => cleanup(false));
    overlay.querySelector('[data-confirm-action="ok"]')?.addEventListener('click', () => cleanup(true));
    document.body.classList.add('app-surface-open');
    document.body.appendChild(overlay);
  });
}

function renderTopFinishButton() {
  const card = document.querySelector('.card');
  if (!card) return;

  let topActions = card.querySelector('.test-top-actions');
  if (!topActions) {
    topActions = document.createElement('div');
    topActions.className = 'test-top-actions';

    const timerEl = document.getElementById('timer');
    if (timerEl) {
      card.insertBefore(topActions, timerEl);
    } else {
      card.prepend(topActions);
    }
  }

  topActions.innerHTML = '';

  const currentQuestion = Array.isArray(tests) ? tests[session?.index] : null;
  if (session.review || session.finished || !currentQuestion) {
    return;
  }

  const favoriteBtn = document.createElement('button');
  favoriteBtn.type = 'button';
  favoriteBtn.className = 'favorite-question-btn question-favorite-btn';
  applyFavoriteButtonState(favoriteBtn, isQuestionFavorite(currentQuestion, {
    sourceQuestionNumber: currentQuestion?.sourceQuestionNumber,
    sourceFile: session?.themeFile || getMainQuestionBankFile()
  }));
  favoriteBtn.addEventListener('click', () => {
    const isActive = toggleFavoriteQuestion(currentQuestion, {
      sourceQuestionNumber: currentQuestion?.sourceQuestionNumber,
      sourceFile: session?.themeFile || getMainQuestionBankFile()
    });
    applyFavoriteButtonState(favoriteBtn, isActive);
  });

  const finishBtn = document.createElement('button');
  finishBtn.type = 'button';
  finishBtn.className = 'top-finish-btn';
  finishBtn.textContent = 'Завершить тест';
  finishBtn.addEventListener('click', requestFinishConfirmation, { passive: false });

  topActions.appendChild(favoriteBtn);
  topActions.appendChild(finishBtn);
}

function renderNavButtons() {
  const optionsEl = document.getElementById('options');
  let nav = document.querySelector('.nav-buttons');

  if (!nav) {
    nav = document.createElement('div');
    nav.className = 'nav-buttons';
    optionsEl.appendChild(nav);
  }

  nav.innerHTML = '';
  const state = session.answers[session.index];
  const arrowsRow = document.createElement('div');
  arrowsRow.className = 'nav-arrows';

  if (session.index > 0 && (state?.answered || state?.timeout || session.review)) {
    const prev = document.createElement('button');
    prev.textContent = '←';
    prev.onclick = () => {
      session.index--;
      showQuestion();
    };
    arrowsRow.appendChild(prev);
  }

  if ((state || session.review) && session.index < tests.length - 1) {
    const next = document.createElement('button');
    next.textContent = '→';
    next.onclick = () => {
      session.index++;
      showQuestion();
    };
    arrowsRow.appendChild(next);
  }

  if (arrowsRow.children.length) {
    nav.appendChild(arrowsRow);
  }
}

async function requestFinishConfirmation(event) {
  try {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    event?.stopImmediatePropagation?.();
  } catch (_) {}

  if (!session || session.review) return;

  const confirmed = await showQuizConfirmDialog(
    'Вы действительно хотите остановить тест?\n\nНажмите «Завершить», чтобы сохранить текущий результат, или «Продолжить», чтобы вернуться к тесту.',
    'Завершить тест?'
  );

  if (confirmed) {
    await finish({ manual: true });
  }
}

async function finish(options = {}) {
  if (!session) return;
  clearInterval(timer);
  stopSessionActivityHeartbeat();

  const finishedAt = normalizePositiveTimestamp(options?.finishedAt, Date.now());
  const answeredCount = getCompletedAnswerIndexes().length;
  const plannedQuestions = Number.isInteger(session.plannedTotal) ? session.plannedTotal : (Array.isArray(tests) ? tests.length : answeredCount);
  const isManualEarlyFinish = !!options?.manual && answeredCount < plannedQuestions;
  const finishOptions = {
    finishedAt,
    completionType: isManualEarlyFinish ? 'stopped_early' : 'finished',
    stopReason: isManualEarlyFinish ? 'manual_finish' : null,
    stopLabel: isManualEarlyFinish ? 'Досрочно завершён пользователем' : null
  };

  let entry = null;
  if (!session.saved) {
    try {
      entry = persistSessionResult(finishOptions);
    } catch (error) {
      console.warn('Не удалось штатно сохранить результат теста:', error);
      try {
        entry = normalizeHistoryEntryRecord(buildHistoryEntryFromSession(finishOptions));
        if (entry) {
          const history = getHistory();
          history.push(entry);
          saveHistory(history);
          try { upsertStatsSummaryEntry(entry); } catch (_) {}
          try { enrichHistoryEntryWithRetentionData(entry); } catch (_) {}
          try { queueTelegramResultsReport(entry); } catch (_) {}
        }
      } catch (_) {
        entry = null;
      } finally {
        session.saved = true;
        session.finished = true;
        clearActiveSessionSnapshot();
      }
    }
  }

  if (!entry) {
    try {
      entry = normalizeHistoryEntryRecord(buildHistoryEntryFromSession(finishOptions)) || buildHistoryEntryFromSession(finishOptions);
    } catch (_) {
      entry = null;
    }
  }

  session.finished = true;
  session.saved = true;
  clearActiveSessionSnapshot();

  if (entry?.id) {
    scheduleTelegramResultsQueueFlush([0, 500, 1500, 3500, 8000, 15000]);
    try {
      await Promise.race([
        tryFlushTelegramResultsQueue(),
        new Promise((resolve) => window.setTimeout(resolve, 1200))
      ]);
    } catch (error) {
      console.warn('Не удалось сразу отправить отчёт после завершения теста, он останется в очереди:', error);
    }
  }

  await new Promise((resolve) => window.setTimeout(resolve, 80));

  const card = document.querySelector('.card');
  if (!card) return;

  const fallbackEntry = entry || {
    id: session?.id || generateHistoryId(finishedAt),
    totalQuestions: answeredCount,
    plannedQuestions: plannedQuestions || answeredCount || 1,
    score: Math.max(0, Number(session?.score) || 0),
    finishedAt,
    finishedAtLabel: formatDateTimeToMinute(finishedAt),
    durationSeconds: getDurationSecondsFromElapsedMilliseconds(getSessionElapsedMilliseconds(session, finishedAt)),
    durationLabel: formatDuration(getDurationSecondsFromElapsedMilliseconds(getSessionElapsedMilliseconds(session, finishedAt))),
    answers: []
  };

  card.innerHTML = buildTestResultMarkup(fallbackEntry);
}

function startReview() {
  stopSessionActivityHeartbeat();
  session.review = true;
  session.index = 0;

  const answeredCount = getCompletedAnswerIndexes().length;
  if (answeredCount > 0 && answeredCount < tests.length) {
    tests = tests.slice(0, answeredCount);
    session.answers = session.answers.slice(0, answeredCount);
  }

  const card = document.querySelector('.card');
  if (!card) return;

  card.innerHTML = `<div id="timer"></div><div id="question"></div><div id="options"></div>`;
  showQuestion();
}




/* ===== HARD REBUILD: ACHIEVEMENTS MODAL ===== */
(function() {
  function buildAchievementsDirectHtml(sectionKey = CURRENT_QUIZ_SECTION) {
    const snapshot = getAchievementSnapshotSafe(sectionKey);
    const unlockedIds = new Set((snapshot?.unlocked || []).map((item) => item.id));
    const total = ACHIEVEMENTS_CONFIG.length;
    const unlockedCount = unlockedIds.size;
    const percent = total ? Math.round((unlockedCount / total) * 100) : 0;
    const sectionLabel = escapeHtml(getSectionLabel(sectionKey) || CURRENT_SECTION_CONFIG?.label || 'Раздел');

    return `
      <div class="history-panel achievements-panel achievements-panel-direct">
        <div class="history-panel-header achievements-header-direct">
          <div>
            <div class="history-title">30 достижений</div>
            <div class="history-subtitle">Сложные цели с живым прогрессом по текущему разделу</div>
          </div>
          <button id="achievements-direct-close" class="history-close" type="button" aria-label="Закрыть">×</button>
        </div>
        <div class="achievements-content">
          <div class="achievements-summary-card">
            <div class="achievements-summary-top">
              <div>
                <div class="achievements-summary-label">${sectionLabel}</div>
                <div class="achievements-summary-value">${unlockedCount} / ${total}</div>
              </div>
              <div class="achievements-summary-percent">${percent}%</div>
            </div>
            <div class="section-progress-track achievements-progress-track">
              <div class="section-progress-fill" style="width:${clamp(percent, 0, 100)}%"></div>
            </div>
            <div class="achievements-summary-note">Открытые достижения отмечаются автоматически. У каждого есть отдельный прогресс.</div>
          </div>
          <div class="achievements-grid">
            ${ACHIEVEMENTS_CONFIG.map((item) => {
              const rawProgress = buildAchievementProgressInfo(item, snapshot.context);
              const unlocked = unlockedIds.has(item.id) || rawProgress.unlocked;
              const progress = unlocked ? { ...rawProgress, percent: 100 } : rawProgress;
              return `
                <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                  <div class="achievement-card-icon">${escapeHtml(item.icon || '🏅')}</div>
                  <div class="achievement-card-body">
                    <div class="achievement-card-title-row">
                      <div class="achievement-card-title">${escapeHtml(item.title || 'Достижение')}</div>
                      <span class="achievement-card-state">${unlocked ? 'Открыто' : 'В процессе'}</span>
                    </div>
                    <div class="achievement-card-desc">${escapeHtml(item.description || '')}</div>
                    <div class="achievement-card-progress-meta">${escapeHtml(progress.label || '')}</div>
                    <div class="section-progress-track achievement-inline-track">
                      <div class="section-progress-fill" style="width:${clamp(progress.percent, 0, 100)}%"></div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function closeAchievementsDirectModal() {
    document.body.classList.remove('achievements-modal-open');
    document.body.classList.remove('history-modal-open');
    document.body.classList.remove('app-surface-open');
    document.body.classList.remove('app-menu-open');
    const modal = document.getElementById('achievements-modal-direct');
    if (modal) modal.remove();
    document.getElementById('app-menu-overlay')?.classList.add('hidden');
  }

  function openAchievementsDirectModal(sectionKey = CURRENT_QUIZ_SECTION) {
    try { closeAppMenu(); } catch (_) {}
    closeAchievementsDirectModal();

    const modal = document.createElement('div');
    modal.id = 'achievements-modal-direct';
    modal.className = 'history-modal achievements-modal-direct-overlay';
    modal.style.zIndex = '25000';
    modal.innerHTML = buildAchievementsDirectHtml(sectionKey);

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeAchievementsDirectModal();
    });

    document.body.appendChild(modal);
    document.body.classList.add('achievements-modal-open');
    document.body.classList.add('app-surface-open');

    modal.querySelector('#achievements-direct-close')?.addEventListener('click', closeAchievementsDirectModal);
  }

  window.closeAchievementsDirectModal = closeAchievementsDirectModal;
  window.openAchievementsDirectModal = openAchievementsDirectModal;

  openAchievementsModalSafe = function(sectionKey = CURRENT_QUIZ_SECTION) {
    return openAchievementsModalReliable(sectionKey);
  };

  window.__forceOpenAchievements = function(eventOrSection) {
    try {
      if (eventOrSection && typeof eventOrSection.preventDefault === 'function') {
        eventOrSection.preventDefault();
        eventOrSection.stopPropagation?.();
        eventOrSection.stopImmediatePropagation?.();
      }
    } catch (_) {}
    const sectionKey = typeof eventOrSection === 'string' ? eventOrSection : CURRENT_QUIZ_SECTION;
    return openAchievementsModalReliable(sectionKey);
  };

  window.__openAchievementsFromInline = function(event) {
    return window.__forceOpenAchievements(event);
  };

  if (!window.__achievementsDirectGlobalBound) {
    window.__achievementsDirectGlobalBound = true;
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-menu-action="achievements"], [data-action="achievements"], #achievements-toggle, [onclick*="__forceOpenAchievements"]');
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();
      openAchievementsModalReliable(CURRENT_QUIZ_SECTION);
    }, true);
  }
})();
