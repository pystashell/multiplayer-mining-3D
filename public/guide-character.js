export const GUIDE_CHARACTER = Object.freeze({
  id: 'parallax',
  name: Object.freeze({
    zh: '陆霁',
    en: 'Lu Ji',
  }),
  codename: Object.freeze({
    zh: '视差',
    en: 'PARALLAX',
  }),
  role: Object.freeze({
    zh: '零域测绘师 · 战术导航员',
    en: 'Zero-Domain Cartographer · Tactical Navigator',
  }),
});

export const GUIDE_ART = Object.freeze({
  story: Object.freeze({
    easy: 'assets/guide/s09.webp',
    medium: 'assets/guide/s11.webp',
    hard: 'assets/guide/s18.webp',
    ultimate: 'assets/guide/s23.webp',
    squad: 'assets/guide/story-squad.webp',
  }),
  dialogue: Object.freeze({
    easy: Object.freeze({
      main: 'assets/guide-zero-domain-cartographer.png',
      neighbors: 'assets/parallax-easy-neighbors.webp',
      scan: 'assets/parallax-easy-scan.webp',
      finish: 'assets/parallax-easy-finish.webp',
    }),
    medium: Object.freeze({
      main: 'assets/parallax-neighbor-perspective.png',
      tip: 'assets/parallax-medium-tip.webp',
      scan: 'assets/parallax-medium-scan.webp',
      inspect: 'assets/parallax-medium-inspect.webp',
      ready: 'assets/parallax-medium-ready.webp',
    }),
    hard: Object.freeze({
      main: 'assets/parallax-final-protocol.png',
    }),
    ultimate: Object.freeze({
      main: 'assets/parallax-final-protocol.png',
    }),
  }),
  // Per-page dialogue art, keyed by `${mission}|${messageKey}`. Pages without an entry fall back to dialogue[mission][artKey].
  pages: Object.freeze({
    'easy|tutorial.intro': 'assets/guide/s01.webp',
    'easy|tutorial.neighbors': 'assets/guide/s02.webp',
    'easy|tutorial.guided': 'assets/guide/s03.webp',
    'easy|tutorial.beginnerInspect': 'assets/guide/s04.webp',
    'easy|tutorial.beginnerReasoning': 'assets/guide/s05.webp',
    'easy|tutorial.flagMode': 'assets/guide/s06.webp',
    'easy|tutorial.guided.reseedMessage': 'assets/guide/s05.webp',
    'easy|task.easy.complete.1': 'assets/guide/s08.webp',
    'easy|task.easy.complete.2': 'assets/guide/s09.webp',
    'medium|task.medium.brief.1': 'assets/guide/s10.webp',
    'medium|purge.tutorialMessage': 'assets/guide/s11.webp',
    'medium|task.medium.upgrade.1': 'assets/guide/s12.webp',
    'medium|task.medium.brief.2': 'assets/guide/s13.webp',
    'medium|task.medium.chordTip': 'assets/guide/s14.webp',
    'medium|task.medium.complete.1': 'assets/guide/s15.webp',
    'medium|task.medium.complete.2': 'assets/guide/s16.webp',
    'hard|task.hard.brief.1': 'assets/guide/s17.webp',
    'hard|reduction.tutorialMessage': 'assets/guide/s18.webp',
    'hard|task.hard.brief.2': 'assets/guide/s19.webp',
    'hard|task.hard.complete.1': 'assets/guide/s20.webp',
    'hard|task.hard.complete.2': 'assets/guide/s21.webp',
    'hard|task.hard.complete.3': 'assets/guide/s22.webp',
    'ultimate|task.ultimate.brief.1': 'assets/guide/s23.webp',
    'ultimate|task.ultimate.brief.2': 'assets/guide/s24.webp',
    'ultimate|task.ultimate.installMessage': 'assets/guide/s25.webp',
    'ultimate|task.ultimate.complete.1': 'assets/guide/s26.webp',
    'ultimate|task.ultimate.complete.2': 'assets/guide/s27.webp',
    'easy|freeplay.completeMessage': 'assets/guide/s28.webp',
    'medium|freeplay.completeMessage': 'assets/guide/s29.webp',
    'hard|freeplay.completeMessage': 'assets/guide/s30.webp',
    'hard|reduction.lessonMessage': 'assets/guide/s68.webp',
    'hard|reduction.lessonDone': 'assets/guide/s69.webp',
  }),
  comms: Object.freeze({
    'squadWon': 'assets/guide/squad-won.webp',
  }),
});

function languageFor(value) {
  return String(value || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

function titleCaseCodename(value) {
  const normalized = String(value || '').trim().toLowerCase();
  return normalized ? normalized.charAt(0).toUpperCase() + normalized.slice(1) : '';
}

export function guideCharacterText(language, character = GUIDE_CHARACTER) {
  const normalized = languageFor(language);
  const name = character.name[normalized];
  const codename = character.codename.en;
  const codenameLocal = character.codename[normalized];
  const codenameTitle = titleCaseCodename(codename);
  return Object.freeze({
    name,
    nameUpper: normalized === 'en' ? name.toUpperCase() : name,
    codename,
    codenameLocal,
    codenameTitle,
    display: normalized === 'zh'
      ? `${name}｜${codename}`
      : `${name.toUpperCase()} | ${codename}`,
    role: character.role[normalized],
    squad: normalized === 'zh'
      ? `${codenameLocal}测绘小队`
      : `${codenameTitle} Survey Squad`,
    computation: normalized === 'zh'
      ? `${codenameLocal}演算`
      : `${codenameTitle} Computation`,
  });
}

export function renderGuideTemplate(language, value, character = GUIDE_CHARACTER) {
  const text = guideCharacterText(language, character);
  return Object.entries(text).reduce(
    (result, [key, replacement]) => result.replaceAll(`{{guide.${key}}}`, replacement),
    String(value),
  );
}
