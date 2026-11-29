import { backgrounds } from "../backgrounds";
import { fonts } from "../fonts";
import { frames } from "../frames";
import { languages } from "../languages";
import { themes } from "../themes";

export interface AppState {
  code: string;
  languageId: string;
  themeId: string;
  fontId: string;
  frameId: string;
  /** A background preset id, or "custom" to use `customColor`. */
  backgroundId: string;
  customColor: string;
  title: string;
  /** False while the title still follows the language (e.g. "main.py"). */
  titleEdited: boolean;
  fontSize: number;
  padding: number;
  /** Fixed window width in px (long lines wrap), or 0 to fit the code. */
  windowWidth: number;
  lineNumbers: boolean;
  dropShadow: boolean;
  exportScale: number;
}

const STORAGE_KEY = "code2img:state:v2";

export function defaultTitle(languageId: string): string {
  return `main.${languages.get(languageId).extension}`;
}

export function createDefaultState(): AppState {
  const language = languages.first();
  return {
    code: language.sample,
    languageId: language.id,
    themeId: themes.first().id,
    fontId: fonts.first().id,
    frameId: frames.first().id,
    backgroundId: backgrounds.first().id,
    customColor: "#3f3f46",
    title: defaultTitle(language.id),
    titleEdited: false,
    fontSize: 14,
    padding: 56,
    windowWidth: 0,
    lineNumbers: true,
    dropShadow: true,
    exportScale: 2,
  };
}

/** Loads saved state, dropping any ids that are no longer registered. */
export function loadState(): AppState {
  const fallback = createDefaultState();
  try {
    const raw = readStorage();
    const saved: AppState = { ...fallback, ...(raw ? (JSON.parse(raw) as Partial<AppState>) : {}), ...readQuery() };
    if (saved.languageId !== fallback.languageId && saved.code === fallback.code) {
      saved.code = languages.find(saved.languageId)?.sample ?? saved.code;
      if (!saved.titleEdited) saved.title = defaultTitle(saved.languageId);
    }
    if (!languages.has(saved.languageId)) saved.languageId = fallback.languageId;
    if (!themes.has(saved.themeId)) saved.themeId = fallback.themeId;
    if (!fonts.has(saved.fontId)) saved.fontId = fallback.fontId;
    if (!frames.has(saved.frameId)) saved.frameId = fallback.frameId;
    if (saved.backgroundId !== "custom" && !backgrounds.has(saved.backgroundId)) {
      saved.backgroundId = fallback.backgroundId;
    }
    return saved;
  } catch {
    return fallback;
  }
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Allows links like `?language=lua&theme=paper&frame=linux` to preset the editor. */
function readQuery(): Partial<AppState> {
  const params = new URLSearchParams(location.search);
  const patch: Partial<AppState> = {};
  const language = params.get("language");
  const theme = params.get("theme");
  const frame = params.get("frame");
  const background = params.get("background");
  const font = params.get("font");
  const width = Number(params.get("width"));
  if (Number.isFinite(width) && width >= 0) patch.windowWidth = Math.round(width);
  if (font) patch.fontId = font;
  if (language && languages.has(language)) patch.languageId = language;
  if (theme) patch.themeId = theme;
  if (frame) patch.frameId = frame;
  if (background) patch.backgroundId = background;
  return patch;
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable (private mode, sandboxed iframe) */
  }
}
