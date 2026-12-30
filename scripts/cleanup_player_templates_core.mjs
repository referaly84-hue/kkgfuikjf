export const COMP_LABEL = {
  rpl: "РПЛ (игрок без статуса звезды)",
  fnl: "Первой лиги",
  "2la_gold": "Второй лиги А (Золото)",
  "2la_silver": "Второй лиги А (Серебро)",
  "2lb_1": "Второй лиги Б",
  "2lb_2": "Второй лиги Б",
  "2lb_3": "Второй лиги Б",
  "2lb_4": "Второй лиги Б",
  media: "Медиалиги",
  media_div2: "Медиалиги (Дивизион 2)",
  national: "сборной",
  FREE: "свободных агентов / резерва"
};

export const CLEANUP_REASON_LABELS = {
  "style:template": "Шаблонный / 10+ повторяющийся style",
  "style:star_comparison": "Сравнения со звёздами мира",
  "style:hype_mismatch": "Эпитеты «разрывает оборону» при 0–2 Г+П за 40+ матчей",
  "form:broken_object": "Битый form ([object Object])",
  "form:template": "Шаблонный / повторяющийся form",
  "form:national_template": "Шаблонный form (сборные)",
  "character:template": "Шаблонный / повторяющийся character",
  "stats2y:template": "Шаблонный / повторяющийся stats2y",
  "news:template": "Шумовой news",
  "style:trim": "Длинный style (>360)",
  "form:trim": "Длинный form (>240)",
  "stats2y:trim": "Длинный stats2y (>300)",
  "news:trim": "Длинный news (>260)"
};

export const BASE_CLEANUP_REASONS = [
  "style:template",
  "style:star_comparison",
  "style:hype_mismatch",
  "form:broken_object",
  "form:template",
  "form:national_template",
  "character:template",
  "stats2y:template",
  "news:template"
];

export const ALLOWED_CLEANUP_REASONS = new Set([
  ...BASE_CLEANUP_REASONS,
  "style:trim",
  "form:trim",
  "stats2y:trim",
  "news:trim"
]);

export const DEFAULT_REPEAT_THRESHOLD = 10;

export function leagueLabel(comp) {
  return COMP_LABEL[comp] || "нижних дивизионов / ротации";
}

export function isTopLeague(comp) {
  return comp === "rpl" || comp === "national";
}

export function normalizeTemplateKey(raw) {
  return String(raw || "").replace(/\s+/g, " ").trim().toLowerCase();
}

export const TEMPLATE_STYLES = new Set([
  "Диспетчер центра поля с идеальным видением игры и разрезающими передачами",
  "Жесткий опорник-разрушитель, выигрывает подборы и перекрывает зоны контратак",
  "Динамичный полузащитник box-to-box, пашет от штрафной до штрафной без устали",
  "Техничный плеймейкер с дриблингом на носовом платке и поставленным кручёным ударом",
  "Умный позиционный защитник с отличным таймингом перехватов и диагональной передачей",
  "Мощный центральный защитник, доминирует в верховых единоборствах и чистит штрафную",
  "Креативный мотор полузащиты, владеет культурой первого паса, видит свободные зоны и способен нанести плотный дальний удар.",
  "Скоростной латераль с неиссякаемой выносливостью и прицельными навесами в штрафную",
  "Цепкий защитник-волнорез, силён в персональной опеке и отборе в подкате",
  "Неуступчивый в единоборствах защитник, отлично читает траектории передач, силён на втором этаже и надёжен при подстраховке.",
  "Прыгучий голкипер с молниеносной реакцией на линии ворот и смелыми выходами",
  "Хладнокровный страж ворот, уверенно руководит обороной и командует на выходах",
  "Хитрый наконечник атак с голевым чутьём на добиваниях и рикошетах",
  "Классический таранный форвард, продавливает защитников и безупречно играет головой",
  "Юркий второй нападающий, стягивает на себя опекунов и создаёт свободные зоны",
  "Взрывной дрибблер на фланге, разрывает оборону на скорости и смещается под удар",
  "Вратарь современной школы с превосходным первым пасом обеими ногами",
  "Опытный голкипер, силён в отражении пенальти и чтении траекторий дальних ударов",
  "Мобильный центральный полузащитник, связывающий оборону и атаку через контроль мяча.",
  "Жёсткий и неуступчивый центральный защитник, уверенно играющий на втором этаже и при стандартах.",
  "Прыгучий и надёжный вратарь на ленточке, уверенно командует обороной, играет на выходах и точно начинает атаки длинным вводом мяча.",
  "Острый нападающий штрафной площади с голевым чутьём, хорошей дистанционной скоростью и поставленным ударом с обеих ног.",
  "Результативный центральный нападающий с хорошим голевым чутьём и умением открываться за спины защитникам.",
  "Цепкий опорный полузащитник с высоким объёмом черновой работы и качественным первым пасом.",
  "Динамичный правый защитник, цепкий в единоборствах и полезный при кроссах в штрафную.",
  "Быстрый и техничный левый вингер, нацеленный на обыгрыш 1-в-1 и смещения в центр под удар.",
  "Выносливый крайний защитник, надёжный в отборе и активно подключающийся к фланговым атакам.",
  "Острый правый вингер с резким дриблингом и опасными передачами в штрафную площадь.",
  "Творческий атакующий полузащитник с тонким последним пасом и поставленным ударом из-за штрафной.",
  "Уверенный голкипер с хорошей реакцией на линии ворот и грамотным выбором позиции.",
  "сбалансированный, дисциплинированный",
  "надёжный на линии и при выходах"
]);

const TEMPLATE_STYLE_KEYS = new Set(Array.from(TEMPLATE_STYLES, (s) => normalizeTemplateKey(s)));

export const TEMPLATE_FORMS = new Set([
  "В хорошей спортивной форме, тренируется с полной отдачей"
]);
const TEMPLATE_FORM_KEYS = new Set(Array.from(TEMPLATE_FORMS, (s) => normalizeTemplateKey(s)));

export const TEMPLATE_CHARACTERS = new Set([
  "Дисциплинированный командный игрок, мотивирован на победу"
]);
const TEMPLATE_CHARACTER_KEYS = new Set(Array.from(TEMPLATE_CHARACTERS, (s) => normalizeTemplateKey(s)));

const TEMPLATE_STATS2Y_RE = /(?:стабильно\s+выступает|регулярная\s+игровая\s+практика|высокая\s+стабильность|стабильный\s+игрок\s+основы|над[её]жно\s+выступает|пров[её]л\s+два\s+ровных\s+сезона|два\s+последних\s+сезона\s+проводит\s+на\s+хорошем\s+уровне|хорошая\s+статистика\s+за\s+два\s+сезона)/i;

const NEUTRAL_STYLE_RE = /^(?:базовый вратарь уровня|рабочий центральный защитник уровня|крайний защитник уровня|опорник черновой работы уровня|обычный центральный полузащитник уровня|атакующий полузащитник уровня|фланговый игрок уровня|форвард уровня|игрок ротации уровня)\s+/i;
const NEUTRAL_FORM_RE = /^(?:обычная готовность уровня|обычный рабочий тонус \(статус обновляется|в расположении сборной; готовность оценивается)/i;
const NEUTRAL_CHARACTER_RE = /^рабочий(?: игрок уровня [^,]+)?,\s+без ярко выраженного статуса лидера\.?$/i;
const NEUTRAL_STATS2Y_RE = /^статистика за два последних сезона соответствует уровню\s+/i;

export function neutralStyleByPos(pos, comp) {
  const lg = leagueLabel(comp);
  const weakTail = isTopLeague(comp)
    ? "без подтверждённого статуса лидера, нестабилен под плотным прессингом и в сложных решениях"
    : "медленнее принимает решения под давлением, чаще выбирает простой пас и допускает технический брак против соперников выше классом";

  switch (String(pos || "").toUpperCase()) {
    case "ВР":
      return `Базовый вратарь уровня ${lg}: справляется с рабочими ударами по позиции, но ${isTopLeague(comp) ? "уступает топам на выходах и в игре ногами под прессингом" : "ошибается на выходах, в дальнем вводе мяча и при серии плотных ударов"}.`;
    case "ЦЗ":
      return `Рабочий центральный защитник уровня ${lg}: старается играть просто и через ближнего; ${weakTail}.`;
    case "ЛЗ":
    case "ПЗ":
    case "ЛФЗ":
    case "ПФЗ":
      return `Крайний защитник уровня ${lg}: держит фланг по позиции и редко рискует в обыгрыше; ${weakTail}.`;
    case "ОП":
      return `Опорник черновой работы уровня ${lg}: страхует центр простым пасом; ${weakTail}.`;
    case "ЦП":
      return `Обычный центральный полузащитник уровня ${lg}: играет через короткий безопасный пас; ${weakTail}.`;
    case "АП":
      return `Атакующий полузащитник уровня ${lg}: ищет простые комбинации, но редко вскрывает плотную оборону в одиночку; ${weakTail}.`;
    case "ЛВ":
    case "ПВ":
    case "ЛП":
    case "ПП":
      return `Фланговый игрок уровня ${lg}: делает ставку на беговую работу и простые подачи; в дриблинге 1-в-1 и завершении нестабилен, ${weakTail}.`;
    case "ЦФ":
    case "ЛН":
    case "ПН":
      return `Форвард уровня ${lg}: борется за простые мячи и ждёт передач партнёров; реализация моментов и игра спиной к воротам ограничены, ${weakTail}.`;
    default:
      return `Игрок ротации уровня ${lg}: действует просто и старательно; ${weakTail}.`;
  }
}

export function neutralFormByComp(comp) {
  return `Обычная готовность уровня ${leagueLabel(comp)}, без подтверждённой серии результативных матчей.`;
}

export function neutralCharacterByComp(comp) {
  return `Рабочий игрок уровня ${leagueLabel(comp)}, без ярко выраженного статуса лидера.`;
}

export function neutralStats2yByComp(comp) {
  return `Статистика за два последних сезона соответствует уровню ${leagueLabel(comp)}; подтверждённых выдающихся серий нет.`;
}

export function smartTrim(text, maxLen) {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastDot = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (lastDot >= Math.floor(maxLen * 0.55)) return cut.slice(0, lastDot + 1).trim();
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}

export function cleanWorldStarComparisons(style) {
  const raw = String(style || "");
  const rx = /[^.!?\n]*(?<![а-яёa-z])(ориентир\s*[—–-]\s*|напоминает\s+|сравнивают\s+с\s+|второй\s+|новый\s+)(кевин|де\s+брюйн|месси|роналду|холанд|мбаппе|неймар|модрич|салах|беллингем|винисиус|левандовск|бензем|ван\s+дейк)[^.!?\n]*[.!?]?/gi;
  if (!rx.test(raw)) return raw;
  rx.lastIndex = 0;
  return raw.replace(rx, " ").replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

export function parsePlayerMatchesAndGA(stats2y, data = {}) {
  const text = String(stats2y || "").replace(/\s+/g, " ").trim();
  let matches = 0;
  let goals = 0;
  let assists = 0;
  let explicitGa = 0;
  let foundMatches = false;
  let foundScoring = false;

  if (text && !NEUTRAL_STATS2Y_RE.test(text)) {
    const matchRe = /(?<![а-яёa-z0-9])(\d{1,3})\s*\+?\s*(?:матч[а-яё]*|игр[а-яё]*|появлен[а-яё]*|м\.)/gi;
    let m;
    while ((m = matchRe.exec(text)) !== null) {
      const val = Number(m[1]);
      if (Number.isFinite(val) && val > 0 && val <= 400) {
        matches += val;
        foundMatches = true;
      }
    }

    const gaLabeledRe = /(?:г\+п|g\+a|гол\+пас|результативн[а-яё]*\s+действ[а-яё]*)[\s:=–-]*(\d{1,3})(?:\s*\+\s*(\d{1,3}))?/gi;
    while ((m = gaLabeledRe.exec(text)) !== null) {
      const a = Number(m[1]) || 0;
      const b = m[2] !== undefined ? Number(m[2]) || 0 : 0;
      explicitGa += a + b;
      foundScoring = true;
    }

    if (!foundScoring) {
      const goalRe = /(?<![а-яёa-z0-9])(\d{1,3})\s*(?:гол[а-яё]*|мяч[а-яё]*)(?!\s*пропущ)/gi;
      while ((m = goalRe.exec(text)) !== null) {
        const val = Number(m[1]);
        if (Number.isFinite(val) && val >= 0 && val <= 200) {
          goals += val;
          foundScoring = true;
        }
      }
      const assistRe = /(?<![а-яёa-z0-9])(\d{1,3})\s*(?:ассист[а-яё]*|голев[а-яё]*\s+передач[а-яё]*|передач[а-яё]*)/gi;
      while ((m = assistRe.exec(text)) !== null) {
        const val = Number(m[1]);
        if (Number.isFinite(val) && val >= 0 && val <= 200) {
          assists += val;
          foundScoring = true;
        }
      }
    }

    if (!foundScoring) {
      const pairRe = /(?<![\d/.-])(\d{1,2})\s*\+\s*(\d{1,2})(?![\d/.-])/g;
      while ((m = pairRe.exec(text)) !== null) {
        const g = Number(m[1]);
        const a = Number(m[2]);
        if (Number.isFinite(g) && Number.isFinite(a) && g <= 60 && a <= 60) {
          goals += g;
          assists += a;
          foundScoring = true;
        }
      }
    }
  }

  if (!foundMatches) {
    const structStats = data?.allTimeStats || data?.seasonStats || null;
    if (structStats && typeof structStats === "object") {
      const sm = Number(structStats.matches ?? structStats.apps ?? structStats.games ?? 0);
      if (Number.isFinite(sm) && sm > 0) {
        matches = sm;
        goals = Number(structStats.goals || 0) || 0;
        assists = Number(structStats.assists || 0) || 0;
        foundMatches = true;
        foundScoring = true;
      }
    }
  }

  if (!foundMatches || !foundScoring) return null;
  const goalContrib = explicitGa > 0 ? explicitGa : goals + assists;
  return { matches, goalContrib, lowOutput: matches >= 40 && goalContrib >= 0 && goalContrib <= 2 };
}

const HYPE_EPITHET_RX =
  /(?:,\s*|\s+[—–-]\s*|\s+и\s+)?(?:разрыва[а-яё]*\s+оборон[а-яё]*(?:\s+на\s+скорости)?|рв[её]т\s+оборон[а-яё]*(?:\s+на\s+скорости)?|терза[а-яё]*\s+оборон[а-яё]*|уничтожа[а-яё]*\s+оборон[а-яё]*|разрыва[а-яё]*\s+фланг[а-яё]*|неудержим[а-яё]*(?:\s+в\s+атаке|\s+на\s+фланге|\s+в\s+обыгрыше)?|голев[а-яё]*\s+машин[а-яё]*|машин[а-яё]*\s+по\s+голам|бомбардир[а-яё]*\s+от\s+бога|прирожд[её]нн[а-яё]*\s+бомбардир[а-яё]*|штампу[а-яё]*\s+гол[а-яё]*|кошмар\s+защитник[а-яё]*|феноменальн[а-яё]*\s+реализаци[а-яё]*|безупречн[а-яё]*\s+голев[а-яё]*\s+чуть[а-яё]*)(?:\s*,\s*)?/gi;

export function cleanHypeEpithets(style) {
  const raw = String(style || "").trim();
  if (!raw) return { text: raw, changed: false };
  HYPE_EPITHET_RX.lastIndex = 0;
  if (!HYPE_EPITHET_RX.test(raw)) return { text: raw, changed: false };
  HYPE_EPITHET_RX.lastIndex = 0;
  const cleaned = raw
    .replace(HYPE_EPITHET_RX, (match) => {
      const hasCommaBefore = /^\s*,/.test(match);
      const hasCommaAfter = /,\s*$/.test(match);
      return hasCommaBefore && hasCommaAfter ? ", " : " ";
    })
    .replace(/\s+([,.;!?])/g, "$1")
    .replace(/,\s*,+/g, ", ")
    .replace(/,\s*([.!?])/g, "$1")
    .replace(/^\s*[,;—–-]\s*/, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s*,\s*$/, ".")
    .trim();
  return { text: cleaned, changed: cleaned !== raw };
}

export function buildFieldRepeatIndex(rows, threshold = DEFAULT_REPEAT_THRESHOLD) {
  const minThreshold = Math.max(2, Number(threshold) || DEFAULT_REPEAT_THRESHOLD);
  const styleCounts = new Map();
  const formCounts = new Map();
  const charCounts = new Map();
  const statsCounts = new Map();

  const bump = (map, raw, minLen) => {
    const key = normalizeTemplateKey(raw);
    if (!key || key.length < minLen) return;
    map.set(key, (map.get(key) || 0) + 1);
  };

  for (const row of rows || []) {
    const d = row?.data || {};
    const st = String(d.style || "").trim();
    if (st && !NEUTRAL_STYLE_RE.test(st)) bump(styleCounts, st, 18);
    const fm = String(d.form || "").trim();
    if (fm && fm !== "[object Object]" && !NEUTRAL_FORM_RE.test(fm)) bump(formCounts, fm, 14);
    const ch = String(d.character || "").trim();
    if (ch && !NEUTRAL_CHARACTER_RE.test(ch)) bump(charCounts, ch, 14);
    const s2 = String(d.stats2y || "").trim();
    if (s2 && !NEUTRAL_STATS2Y_RE.test(s2)) bump(statsCounts, s2, 30);
  }

  const filterFrequent = (map, thresh = minThreshold) => {
    const out = new Map();
    for (const [k, count] of map.entries()) {
      if (count >= thresh) out.set(k, count);
    }
    return out;
  };

  return {
    threshold: minThreshold,
    styleCounts,
    formCounts,
    charCounts,
    statsCounts,
    repeatedStyles: filterFrequent(styleCounts),
    repeatedForms: filterFrequent(formCounts),
    repeatedChars: filterFrequent(charCounts),
    repeatedStats2y: filterFrequent(statsCounts)
  };
}

export function computePlayerTemplateUpdates(row, opts = {}) {
  const trimLong = Boolean(opts.trimLong);
  const reasonFilter = opts.reasons instanceof Set
    ? opts.reasons
    : (Array.isArray(opts.reasons) ? new Set(opts.reasons.filter((x) => ALLOWED_CLEANUP_REASONS.has(x))) : null);
  const allow = (key) => (!reasonFilter ? true : reasonFilter.has(key));
  const repeatIndex = opts.repeatIndex || null;

  const d = row?.data || {};
  const comp = row?.comp || "FREE";
  const next = { ...d };
  const changes = [];
  const meta = {};

  const curStyle = String(d.style || "").trim();
  const styleKey = normalizeTemplateKey(curStyle);
  const styleRepeatCount = repeatIndex?.repeatedStyles?.get(styleKey) || 0;
  const isKnownStyleTpl = curStyle && (TEMPLATE_STYLES.has(curStyle) || TEMPLATE_STYLE_KEYS.has(styleKey));
  const isRepeatedStyle = styleRepeatCount > 0;

  if (curStyle && !NEUTRAL_STYLE_RE.test(curStyle) && (isKnownStyleTpl || isRepeatedStyle)) {
    if (allow("style:template")) {
      next.style = neutralStyleByPos(d.pos, comp);
      changes.push("style:template");
      if (isRepeatedStyle) meta.styleRepeatCount = styleRepeatCount;
    }
  } else if (curStyle && !NEUTRAL_STYLE_RE.test(curStyle)) {
    if (allow("style:star_comparison")) {
      const cleaned = cleanWorldStarComparisons(curStyle);
      if (cleaned !== curStyle && cleaned.length >= 25) {
        next.style = cleaned;
        changes.push("style:star_comparison");
      }
    }
  }

  const parsedStats = parsePlayerMatchesAndGA(d.stats2y, d);
  const curStyleAfter = String(next.style || "").trim();
  if (parsedStats?.lowOutput && curStyleAfter && !NEUTRAL_STYLE_RE.test(curStyleAfter) && allow("style:hype_mismatch")) {
    const hypeRes = cleanHypeEpithets(curStyleAfter);
    if (hypeRes.changed) {
      next.style = hypeRes.text.length >= 18
        ? hypeRes.text
        : neutralStyleByPos(d.pos, comp);
      changes.push("style:hype_mismatch");
      meta.lowOutput = `${parsedStats.matches} игр, ${parsedStats.goalContrib} Г+П`;
    }
  }

  const curForm = String(d.form || "").trim();
  const formKey = normalizeTemplateKey(curForm);
  const formRepeatCount = repeatIndex?.repeatedForms?.get(formKey) || 0;
  if (curForm === "[object Object]") {
    if (allow("form:broken_object")) {
      next.form = "Обычный рабочий тонус (статус обновляется по матчам сезона).";
      changes.push("form:broken_object");
    }
  } else if (curForm === "готовится к матчу сборной в отличном тонусе") {
    if (allow("form:national_template")) {
      next.form = "В расположении сборной; готовность оценивается по клубной практике.";
      changes.push("form:national_template");
    }
  } else if (curForm && !NEUTRAL_FORM_RE.test(curForm) && (TEMPLATE_FORM_KEYS.has(formKey) || formRepeatCount > 0)) {
    if (allow("form:template")) {
      next.form = neutralFormByComp(comp);
      changes.push("form:template");
      if (formRepeatCount > 0) meta.formRepeatCount = formRepeatCount;
    }
  }

  const curChar = String(d.character || "").trim();
  const charKey = normalizeTemplateKey(curChar);
  const charRepeatCount = repeatIndex?.repeatedChars?.get(charKey) || 0;
  if (curChar && !NEUTRAL_CHARACTER_RE.test(curChar) && (TEMPLATE_CHARACTER_KEYS.has(charKey) || charRepeatCount > 0)) {
    if (allow("character:template")) {
      next.character = neutralCharacterByComp(comp);
      changes.push("character:template");
      if (charRepeatCount > 0) meta.charRepeatCount = charRepeatCount;
    }
  }

  const curStats2y = String(d.stats2y || "").trim();
  const statsKey = normalizeTemplateKey(curStats2y);
  const statsRepeatCount = repeatIndex?.repeatedStats2y?.get(statsKey) || 0;
  const isStatsTemplatePhrase = curStats2y && TEMPLATE_STATS2Y_RE.test(curStats2y);
  const isStatsRepeatedBoilerplate = statsRepeatCount > 0 && curStats2y.length >= 30;
  if (curStats2y && !NEUTRAL_STATS2Y_RE.test(curStats2y) && (isStatsTemplatePhrase || isStatsRepeatedBoilerplate)) {
    if (allow("stats2y:template")) {
      next.stats2y = neutralStats2yByComp(comp);
      changes.push("stats2y:template");
      if (statsRepeatCount > 0) meta.statsRepeatCount = statsRepeatCount;
    }
  }

  const curNews = String(d.news || "").trim();
  if (/^Готовится к предстоящему туру в составе/i.test(curNews) && allow("news:template")) {
    next.news = "";
    changes.push("news:template");
  }

  if (trimLong) {
    const limits = { style: 360, form: 240, stats2y: 300, news: 260 };
    for (const [k, maxLen] of Object.entries(limits)) {
      const reasonKey = `${k}:trim`;
      if (!allow(reasonKey)) continue;
      const val = String(next[k] || "").trim();
      if (val.length > maxLen) {
        next[k] = smartTrim(val, maxLen);
        changes.push(reasonKey);
      }
    }
  }

  return { next, changes, meta };
}

function buildFieldDiffs(prev, next) {
  const fields = ["style", "form", "character", "stats2y", "news"];
  const diffs = [];
  for (const field of fields) {
    const before = String(prev?.[field] ?? "");
    const after = String(next?.[field] ?? "");
    if (before === after) continue;
    diffs.push({
      field,
      beforeLen: before.length,
      afterLen: after.length,
      before: before.length > 420 ? before.slice(0, 420) + "…" : before,
      after: after.length > 420 ? after.slice(0, 420) + "…" : after
    });
  }
  return diffs;
}

export function buildCleanupPlan(rows, opts = {}) {
  const repeatThreshold = Math.max(2, Number(opts.repeatThreshold) || DEFAULT_REPEAT_THRESHOLD);
  const repeatIndex = buildFieldRepeatIndex(rows, repeatThreshold);
  const toUpdate = [];
  const reasonCounts = {};
  const byComp = {};
  const previewLimit = Number.isFinite(Number(opts.previewLimit)) ? Number(opts.previewLimit) : 4000;

  for (const row of rows || []) {
    const { next, changes, meta } = computePlayerTemplateUpdates(row, { ...opts, repeatIndex });
    if (!changes.length) continue;
    toUpdate.push({
      id: row.id,
      pos: Number.isInteger(row.pos) ? row.pos : 0,
      playerPos: String(row.data?.pos || ""),
      name: row.data?.name || row.id,
      team: row.team_name || "Без клуба",
      comp: row.comp || "FREE",
      prev: row.data || {},
      next,
      changes,
      meta
    });
    const compKey = row.comp || "FREE";
    byComp[compKey] = (byComp[compKey] || 0) + 1;
    for (const ch of changes) reasonCounts[ch] = (reasonCounts[ch] || 0) + 1;
  }

  const sampleRpl = toUpdate.filter((x) => x.comp === "rpl").slice(0, 4);
  const sampleOther = toUpdate.filter((x) => x.comp !== "rpl").slice(0, 4);
  const samples = [...sampleRpl, ...sampleOther].map((item) => ({
    id: item.id,
    name: item.name,
    team: item.team,
    comp: item.comp,
    changes: item.changes,
    meta: item.meta,
    styleBefore: item.prev.style !== item.next.style ? String(item.prev.style || "").slice(0, 160) : null,
    styleAfter: item.prev.style !== item.next.style ? String(item.next.style || "").slice(0, 160) : null,
    formBefore: item.prev.form !== item.next.form ? String(item.prev.form || "").slice(0, 140) : null,
    formAfter: item.prev.form !== item.next.form ? String(item.next.form || "").slice(0, 140) : null,
    characterBefore: item.prev.character !== item.next.character ? String(item.prev.character || "").slice(0, 140) : null,
    characterAfter: item.prev.character !== item.next.character ? String(item.next.character || "").slice(0, 140) : null,
    stats2yBefore: item.prev.stats2y !== item.next.stats2y ? String(item.prev.stats2y || "").slice(0, 140) : null,
    stats2yAfter: item.prev.stats2y !== item.next.stats2y ? String(item.next.stats2y || "").slice(0, 140) : null
  }));

  const items = opts.includeItems
    ? toUpdate.slice(0, previewLimit).map((item) => ({
        id: item.id,
        name: item.name,
        team: item.team,
        comp: item.comp,
        pos: item.playerPos,
        changes: item.changes,
        meta: item.meta,
        diffs: buildFieldDiffs(item.prev, item.next)
      }))
    : undefined;

  return {
    totalPlayers: Array.isArray(rows) ? rows.length : 0,
    toUpdate,
    updateCount: toUpdate.length,
    reasonCounts,
    byComp,
    repeatThreshold,
    repeatStats: {
      styleTemplates10Plus: repeatIndex.repeatedStyles.size,
      formTemplates10Plus: repeatIndex.repeatedForms.size,
      characterTemplates10Plus: repeatIndex.repeatedChars.size,
      stats2yTemplates10Plus: repeatIndex.repeatedStats2y.size
    },
    samples,
    ...(items ? { items, itemsTruncated: toUpdate.length > items.length } : {})
  };
}

export function buildCleanupBackupTableName(now = new Date()) {
  const stamp = now.toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
  return `players_backup_tpl_${stamp}`;
}
