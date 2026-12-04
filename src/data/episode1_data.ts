// Episode 1: Why the Fork Took 400 Years
// 60 seconds @ 30 FPS = 1800 frames

export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const DURATION_SECONDS = 60;

// Script data: each line has start frame, duration frames, character, text
export interface ScriptLine {
  startFrame: number;
  durationFrames: number;
  character: 'arty' | 'mira' | 'toby' | 'narrator';
  text: string;
  style?: 'normal' | 'emphasis' | 'whisper';
}

export const SCRIPT_DATA: ScriptLine[] = [
  // HOOK (0:00-0:01.5) - frames 0-45
  { startFrame: 0, durationFrames: 45, character: 'narrator', text: 'רוב האנשים לא יודעים — עד 1600, לאכול בידיים היה מנומס.' },
  { startFrame: 45, durationFrames: 15, character: 'narrator', text: 'למה למזלג לקח 400 שנה לכבוש את אירופה?' },

  // BUILD - Beat 1: History (0:02-0:15) - frames 60-450
  { startFrame: 60, durationFrames: 90, character: 'arty', text: 'הכל התחיל ב-1004. נסיכה ביזנטית מביאה לוונציה מזלג זהב — דו-שיניים, מוזר.' },
  { startFrame: 150, durationFrames: 90, character: 'arty', text: 'הכנסייה אסרה: "אצבעות הן מתנת אלוהים. מזלג — גאווה." כלי השטן, קראו לו.' },
  { startFrame: 240, durationFrames: 90, character: 'arty', text: 'קתרין דה מדיצ\'י הביאה אותם לצרפת ב-1533. האצולה חשבה שזה... נשי.' },
  { startFrame: 330, durationFrames: 90, character: 'arty', text: 'אפילו מלך השמש סירב. "מלך לא צריך כלי לאכול."' },
  { startFrame: 420, durationFrames: 90, character: 'arty', text: 'והשיניים? שתיים הפכו לשלוש — ואז לארבע. למה? כי שלוש נתקעו בשיניים.' },

  // BUILD - Beat 2: Mira corrects (0:17-0:25) - frames 510-750
  { startFrame: 510, durationFrames: 120, character: 'mira', text: 'למעשה — הסינים השתמשו במקלות אכילה 3,000 שנה לפני זה. ומזלגות ברונזה בקברי שאנג.' },
  { startFrame: 630, durationFrames: 120, character: 'mira', text: 'אירופה לא "המציאה" את המזלג. היא אימצה אותו באיחור אופנתי של אלפיים שנה.' },
  { startFrame: 750, durationFrames: 60, character: 'mira', text: 'ציטוט נדרש? כתבי חפירות שאנג. מוזיאון שנחאי. תבדוק.' },

  // BUILD - Beat 3: Toby demo (0:27-0:38) - frames 810-1140
  { startFrame: 810, durationFrames: 60, character: 'toby', text: 'בשביל המדע! בואו נבדוק למה שנאו את זה!' },
  { startFrame: 870, durationFrames: 90, character: 'toby', text: 'ווא— איך הם— אוף— זה בלתי אפשרי—' },
  { startFrame: 960, durationFrames: 90, character: 'toby', text: 'אהה! שלוש שיניים— נתקע— בשיניים—' },
  { startFrame: 1050, durationFrames: 90, character: 'toby', text: 'ארבע! ארבע זה הקסם! — אאוץ, שכחתי ללעוס.' },

  // BUILD - Beat 4: Modern context (0:38-0:45) - frames 1140-1350
  { startFrame: 1140, durationFrames: 120, character: 'arty', text: 'היום המזלג מובן מאליו. אבל ביפן עדיין שואלים: "למה לדקור את האוכל?"' },
  { startFrame: 1260, durationFrames: 90, character: 'mira', text: 'סטטיסטית: רוב האנושות עדיין לא משתמשת במזלג ככלי עיקרי.' },

  // CAT MOMENT (0:45) - frames 1350-1395 (visual only)
  { startFrame: 1350, durationFrames: 45, character: 'narrator', text: '' },

  // PAYOFF (0:46-0:58) - frames 1395-1740
  { startFrame: 1395, durationFrames: 135, character: 'arty', text: 'אז בפעם הבאה שאתם מסובבים ספגטי — תזכרו: הכנסייה חשבה שאתם עובדי השטן.' },
  { startFrame: 1530, durationFrames: 120, character: 'mira', text: 'יש כלים נכונים לכל דבר. אפילו למרק.' },
  { startFrame: 1650, durationFrames: 90, character: 'arty', text: 'הירשמו לעוד מוזרויות. ואולי... קנו מזלג נורמלי.' },

  // OUTRO (0:58-1:00) - frames 1740-1800
  { startFrame: 1740, durationFrames: 60, character: 'narrator', text: '' },
];

// Camera shots: each shot defines a camera position/lookAt for a frame range
export interface CameraShot {
  startFrame: number;
  endFrame: number;
  type: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
}

export const CAMERA_SHOTS: CameraShot[] = [
  // HOOK
  { startFrame: 0, endFrame: 60, type: 'close_arty_hands', position: [-1.5, -0.5, 3], lookAt: [-2, -1.3, -0.5] },
  // BUILD - History
  { startFrame: 60, endFrame: 150, type: 'map_venice', position: [0, 1, 5], lookAt: [0, 0, 0] },
  { startFrame: 150, endFrame: 240, type: 'priest_ban', position: [-2, 0, 3], lookAt: [-2, 0, 0] },
  { startFrame: 240, endFrame: 330, type: 'catherine_france', position: [2, 0, 3], lookAt: [2, 0, 0] },
  { startFrame: 330, endFrame: 420, type: 'louis_xiv', position: [0, 0.5, 4], lookAt: [0, 0, 0] },
  { startFrame: 420, endFrame: 510, type: 'fork_evolution', position: [0, 0.5, 3], lookAt: [0, 0.5, 0] },
  // BUILD - Mira
  { startFrame: 510, endFrame: 630, type: 'mira_tablet', position: [1.5, 0, 2.5], lookAt: [2, -1.5, 0] },
  { startFrame: 630, endFrame: 750, type: 'timeline_graphic', position: [0, 1, 4], lookAt: [0, 0, 0] },
  { startFrame: 750, endFrame: 810, type: 'mira_smile', position: [2, 0, 2], lookAt: [2, -1.5, 0] },
  // BUILD - Toby
  { startFrame: 810, endFrame: 960, type: 'toby_2tine_fail', position: [0, -0.5, 3], lookAt: [0, -1.5, -2] },
  { startFrame: 960, endFrame: 1050, type: 'toby_3tine_stuck', position: [0, -0.5, 2.5], lookAt: [0, -1.5, -2] },
  { startFrame: 1050, endFrame: 1140, type: 'toby_4tine_win', position: [0, -0.5, 3], lookAt: [0, -1.5, -2] },
  // BUILD - Modern
  { startFrame: 1140, endFrame: 1260, type: 'modern_restaurant', position: [-1, 0, 4], lookAt: [-1, 0, 0] },
  { startFrame: 1260, endFrame: 1350, type: 'pie_chart', position: [0, 1.5, 4], lookAt: [0, 0, 0] },
  // CAT MOMENT
  { startFrame: 1350, endFrame: 1395, type: 'cat_knock_fork', position: [1, -0.5, 2.5], lookAt: [1.5, -1.2, 1] },
  // PAYOFF
  { startFrame: 1395, endFrame: 1530, type: 'arty_close_notebook', position: [-1.5, 0, 2.5], lookAt: [-2, -1.5, 0] },
  { startFrame: 1530, endFrame: 1650, type: 'toby_soup_fail', position: [0, -0.5, 3], lookAt: [0, -1.5, -2] },
  // OUTRO
  { startFrame: 1650, endFrame: 1800, type: 'outro_logo', position: [0, 1, 5], lookAt: [0, 0, 0] },
];

// Character positions in world space
export const CHARACTER_POSITIONS = {
  arty: [-2, -1.5, 0] as [number, number, number],
  mira: [2, -1.5, 0] as [number, number, number],
  toby: [0, -1.5, -2] as [number, number, number],
  cat: [1.5, -1.2, 1] as [number, number, number],
};

// Color palette
export const COLORS = {
  arty: {
    skin: 0xebdabc,
    tweed: 0x004d40,
    gold: 0xd4a843,
    cream: 0xfdf6e3,
    outline: 0x000000,
  },
  mira: {
    skin: 0xe0d1c7,
    sweater: 0x8c80b3,
    indigo: 0x3f51b5,
    screen: 0x4d80d9,
    outline: 0x000000,
  },
  toby: {
    skin: 0xfad9bf,
    hair: 0xc45a2a,
    stripe: 0x338cd9,
    coral: 0xff6b6b,
    lime: 0xa8e04d,
    outline: 0x000000,
  },
  cat: {
    black: 0x0d0d14,
    white: 0xfafaf2,
    greenEye: 0x2e7d32,
    blueEye: 0x1565c0,
    gold: 0xd4a843,
    outline: 0x000000,
  },
  bg: {
    cream: 0xfdf6e3,
    teal: 0x009688,
    gold: 0xd4a843,
    void: 0x1a1a2e,
  },
  props: {
    wood: 0x5d4037,
    silver: 0xbfc9d1,
    spaghetti: 0xe6a860,
    sauce: 0xc62828,
  },
};

// Helper functions
export const framesToSeconds = (frames: number) => frames / FPS;
export const secondsToFrames = (seconds: number) => Math.round(seconds * FPS);

export const isActive = (frame: number, start: number, end: number) => frame >= start && frame < end;
export const progress = (frame: number, start: number, end: number) => Math.max(0, Math.min(1, (frame - start) / (end - start)));