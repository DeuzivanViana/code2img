import { backgrounds, customColorBackground } from "../backgrounds";
import { saveFile } from "../core/save";
import type { BackgroundDefinition } from "../core/types";
import { fonts, fontStack, loadFont } from "../fonts";
import { frames } from "../frames";
import { languages } from "../languages";
import {
  canvasToBlob,
  normalizeSource,
  render,
  TAB_WIDTH,
  type RenderLayout,
  type RenderOptions,
  type WrapMeasurer,
} from "../render/renderer";
import { themes } from "../themes";
import { field, range, segmented, select, toggle } from "./controls";
import { h, icon, icons } from "./dom";
import { createDefaultState, defaultTitle, loadState, saveState, type AppState } from "./state";
import { frameThumbnail, themeSwatch } from "./thumbnails";

const UI_FONT = 'Inter, "Segoe UI", system-ui, -apple-system, Roboto, sans-serif';
const LINE_HEIGHT = 1.6;
const STAGE_GUTTER = 80;

export function mountApp(root: HTMLElement): void {
  let state: AppState = loadState();

  /* ---------------------------------------------------------------- */
  /* Elements                                                          */
  /* ---------------------------------------------------------------- */

  const preview = h("canvas", { class: "preview-canvas", "aria-hidden": "true" });
  // Transparent textarea laid exactly over the code drawn on the canvas:
  // the user types "into the image" while the canvas paints the colors.
  const editor = h("textarea", {
    class: "code-overlay",
    spellcheck: "false",
    autocapitalize: "off",
    autocomplete: "off",
    autocorrect: "off",
    wrap: "off",
    placeholder: "Paste or type your code here",
    "aria-label": "Code",
  });
  const canvasWrap = h("div", { class: "canvas-wrap" }, preview, editor);
  const fitBox = h("div", { class: "fit-box" }, canvasWrap);
  const stage = h(
    "div",
    { class: "stage" },
    h("div", { class: "stage-inner" }, fitBox, h("p", { class: "hint" }, "Click the code to edit, or paste anything")),
  );
  // View-only zoom: changes how big the preview looks, never the exported image.
  let zoom: number | null = null; // null = fit to stage
  const zoomLabel = h("button", { type: "button", class: "zoom-label", title: "Fit to screen" }, "Fit");
  const zoomOut = h("button", { type: "button", class: "zoom-button", title: "Zoom out" }, "−");
  const zoomIn = h("button", { type: "button", class: "zoom-button", title: "Zoom in" }, "+");
  const zoomBar = h("div", { class: "zoom-bar" }, zoomOut, zoomLabel, zoomIn);
  const sidebar = h("aside", { class: "sidebar" });
  const wrapMirror = h("div", { class: "wrap-mirror", "aria-hidden": "true" });
  const resizer = h("div", {
    class: "sidebar-resizer",
    role: "separator",
    "aria-orientation": "vertical",
    "aria-label": "Resize sidebar",
    title: "Drag to resize, double-click to reset",
  });
  const sizeLabel = h("span", { class: "muted" });
  const toast = h("div", { class: "toast", role: "status" });

  /* ---------------------------------------------------------------- */
  /* Rendering                                                         */
  /* ---------------------------------------------------------------- */

  const currentBackground = (): BackgroundDefinition =>
    state.backgroundId === "custom" ? customColorBackground(state.customColor) : backgrounds.get(state.backgroundId);

  const codeFontCss = (lineHeight: number) =>
    `${state.fontSize}px/${lineHeight}px ${fontStack(fonts.get(state.fontId))}`;

  /**
   * Lets the browser wrap each long line in an off-screen element styled like
   * the editing textarea, and reads back where the rows start. The canvas then
   * breaks lines at exactly the same places the caret moves to.
   */
  let wrapCache = { key: "", value: [] as number[][] };
  const measureWraps: WrapMeasurer = (lines, textWidth, charWidth) => {
    const font = codeFontCss(Math.round(state.fontSize * LINE_HEIGHT));
    const key = `${font}|${textWidth}|${lines.join("\n")}`;
    if (key === wrapCache.key) return wrapCache.value;
    wrapMirror.style.font = font;
    wrapMirror.style.width = `${textWidth}px`;
    const range = document.createRange();
    const value = lines.map((line) => {
      if (line.length * charWidth <= textWidth) return [];
      const text = document.createTextNode(line);
      wrapMirror.replaceChildren(text);
      const breaks: number[] = [];
      let top = -Infinity;
      for (let i = 0; i < line.length; i++) {
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect) continue;
        if (i > 0 && rect.top > top + 1) breaks.push(i);
        top = Math.max(top, rect.top);
      }
      return breaks;
    });
    wrapMirror.replaceChildren();
    wrapCache = { key, value };
    return value;
  };

  const renderOptions = (scale: number): RenderOptions => {
    const frame = frames.get(state.frameId);
    return {
      code: state.code,
      language: languages.get(state.languageId),
      theme: themes.get(state.themeId),
      frame,
      background: currentBackground(),
      title: frame.hasTitle ? state.title : "",
      fontSize: state.fontSize,
      lineHeight: LINE_HEIGHT,
      padding: state.padding,
      lineNumbers: state.lineNumbers,
      dropShadow: state.dropShadow,
      scale,
      codeFont: fontStack(fonts.get(state.fontId)),
      uiFont: UI_FONT,
      windowWidth: state.windowWidth,
      measureWraps,
    };
  };

  const placeOverlay = (layout: RenderLayout) => {
    const theme = themes.get(state.themeId);
    const s = editor.style;
    s.left = `${layout.text.x}px`;
    s.top = `${layout.text.y}px`;
    s.width = `${layout.text.width}px`;
    s.height = `${layout.text.height}px`;
    s.font = codeFontCss(layout.lineHeight);
    editor.classList.toggle("wrapping", layout.wrapped);
    editor.wrap = layout.wrapped ? "soft" : "off";
    s.caretColor = theme.editor.foreground;
    s.setProperty("--placeholder", theme.editor.lineNumber);
    s.setProperty("--selection", theme.appearance === "dark" ? "#ffffff2e" : "#0000001f");
    editor.scrollTop = 0;
    editor.scrollLeft = 0;
  };

  /** Renders synchronously so the canvas and overlay never drift apart while typing. */
  const renderNow = () => {
    const ratio = Math.max(2, window.devicePixelRatio || 1);
    const layout = render(preview, renderOptions(ratio));
    const { width: w, height: hgt } = layout;
    preview.style.width = `${w}px`;
    preview.style.height = `${hgt}px`;
    canvasWrap.style.width = `${w}px`;
    canvasWrap.style.height = `${hgt}px`;
    placeOverlay(layout);

    // Scale the whole thing (canvas + overlay) to fit the stage.
    const fit = Math.min(1, (stage.clientWidth - STAGE_GUTTER) / w, (stage.clientHeight - STAGE_GUTTER - 30) / hgt);
    lastFit = Math.max(0.15, fit);
    const scale = zoom ?? lastFit;
    zoomLabel.textContent = zoom === null ? `Fit · ${Math.round(scale * 100)}%` : `${Math.round(scale * 100)}%`;
    canvasWrap.style.transform = `scale(${scale})`;
    fitBox.style.width = `${w * scale}px`;
    fitBox.style.height = `${hgt * scale}px`;

    sizeLabel.textContent = `${Math.round(w * state.exportScale)} × ${Math.round(hgt * state.exportScale)} px`;
    saveState(state);
  };

  let lastFit = 1;
  const ZOOM_STEPS = [0.25, 0.33, 0.5, 0.67, 0.75, 0.9, 1, 1.25, 1.5, 2, 3, 4];
  const setZoom = (direction: 1 | -1 | 0) => {
    if (direction === 0) zoom = null;
    else {
      const current = zoom ?? lastFit;
      const next =
        direction > 0
          ? ZOOM_STEPS.find((z) => z > current + 0.001)
          : [...ZOOM_STEPS].reverse().find((z) => z < current - 0.001);
      zoom = next ?? current;
    }
    renderNow();
  };
  zoomIn.addEventListener("click", () => setZoom(1));
  zoomOut.addEventListener("click", () => setZoom(-1));
  zoomLabel.addEventListener("click", () => setZoom(0));

  let frameRequest = 0;
  const scheduleRender = () => {
    cancelAnimationFrame(frameRequest);
    frameRequest = requestAnimationFrame(renderNow);
  };

  const update = (patch: Partial<AppState>, rebuildSidebar = false) => {
    state = { ...state, ...patch };
    if (rebuildSidebar) buildSidebar();
    scheduleRender();
  };

  /** A web font finished loading: glyph widths changed, so wraps must be re-measured. */
  const fontsChanged = () => {
    wrapCache = { key: "", value: [] };
    scheduleRender();
  };

  const useFont = (fontId: string) => {
    update({ fontId });
    void loadFont(fonts.get(fontId)).then(fontsChanged);
  };

  /* ---------------------------------------------------------------- */
  /* Export                                                            */
  /* ---------------------------------------------------------------- */

  let toastTimer = 0;
  const notify = (message: string) => {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
  };

  const exportBlob = async (): Promise<Blob> => {
    const canvas = document.createElement("canvas");
    render(canvas, renderOptions(state.exportScale));
    return canvasToBlob(canvas);
  };

  const download = async () => {
    try {
      const blob = await exportBlob();
      const base = state.title.trim().replace(/[^\w.-]+/g, "-") || "code";
      const result = await saveFile(`${base}.png`, blob);
      notify(result === "saved" ? "Image saved" : "Download cancelled");
    } catch (err) {
      console.error(err);
      notify("Could not export the image");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": exportBlob() })]);
      notify("Image copied to clipboard");
    } catch (err) {
      console.error(err);
      notify("Clipboard not available here, use Export instead");
    }
  };

  /* ---------------------------------------------------------------- */
  /* Sidebar                                                           */
  /* ---------------------------------------------------------------- */

  /** Auto (fit the code) or a fixed width in px, where long lines wrap. */
  function widthControl(): HTMLElement {
    const presets = [0, 480, 640, 800];
    const input = h("input", {
      type: "number",
      class: "text-input width-input",
      min: 240,
      max: 2400,
      step: 10,
      placeholder: "px",
      title: "Custom width in px",
      value: state.windowWidth > 0 ? String(state.windowWidth) : "",
    });
    const presetButtons = segmented(
      presets.map((w) => ({ value: String(w), label: w === 0 ? "Auto" : String(w) })),
      presets.includes(state.windowWidth) ? String(state.windowWidth) : "",
      (v) => {
        const windowWidth = Number(v);
        input.value = windowWidth > 0 ? v : "";
        update({ windowWidth });
      },
    );
    input.addEventListener("input", () => {
      const v = Math.round(Number(input.value));
      if (!input.value || !Number.isFinite(v) || v < 240) return;
      const windowWidth = Math.min(2400, v);
      presetButtons.querySelectorAll(".segment").forEach((b, i) => {
        b.setAttribute("aria-checked", String(presets[i] === windowWidth));
      });
      update({ windowWidth });
    });
    input.addEventListener("change", () => {
      if (!input.value) update({ windowWidth: 0 }, true);
      else if (Number(input.value) < 240) update({ windowWidth: 240 }, true);
    });
    return h("div", { class: "width-row" }, presetButtons, input);
  }

  function buildSidebar() {
    const theme = themes.get(state.themeId);
    const frame = frames.get(state.frameId);
    const scrollTop = sidebar.scrollTop;
    sidebar.replaceChildren();

    const section = (title: string, ...children: (Node | "")[]) =>
      h(
        "section",
        { class: "panel-section" },
        h("h2", { class: "section-title" }, title),
        ...children.filter((c): c is Node => c !== ""),
      );

    const languageSelect = select(
      languages.all().map((l) => ({ value: l.id, label: l.name })),
      state.languageId,
      (id) => {
        const previous = languages.get(state.languageId);
        const isUntouched = state.code.trim() === "" || state.code === previous.sample;
        update({
          languageId: id,
          code: isUntouched ? languages.get(id).sample : state.code,
          title: state.titleEdited ? state.title : defaultTitle(id),
        });
        syncEditor();
        buildSidebar();
      },
    );

    const fontSelect = select(
      fonts.all().map((f) => ({ value: f.id, label: f.name })),
      state.fontId,
      useFont,
    );

    const themeGrid = segmented(
      themes.all().map((t) => ({
        value: t.id,
        label: t.name,
        content: h("span", { class: "theme-option" }, themeSwatch(t), h("span", { class: "ellipsis" }, t.name)),
      })),
      state.themeId,
      (id) => update({ themeId: id }, true),
      "grid-2 theme-grid",
    );

    // Frame thumbnails are drawn by each frame itself.
    const frameGrid = segmented(
      frames.all().map((f) => ({
        value: f.id,
        label: f.name,
        content: h("span", { class: "frame-option" }, frameThumbnail(f, theme, currentBackground()), h("span", {}, f.name)),
      })),
      state.frameId,
      (id) => update({ frameId: id }, true),
      "grid-3",
    );

    const colorInput = h("input", { type: "color", class: "color-input", value: state.customColor, title: "Custom color" });
    colorInput.addEventListener("input", () => update({ backgroundId: "custom", customColor: colorInput.value }));
    colorInput.addEventListener("change", () => buildSidebar());
    const swatches = segmented(
      backgrounds.all().map((b) => {
        const dot = h("span", { class: "swatch" });
        dot.style.background = b.swatch;
        return { value: b.id, label: b.name, content: dot };
      }),
      state.backgroundId,
      (id) => update({ backgroundId: id }, true),
      "swatches",
    );
    swatches.append(
      h("label", { class: `swatch-custom ${state.backgroundId === "custom" ? "active" : ""}`, title: "Custom color" }, colorInput),
    );

    const titleInput = h("input", { type: "text", class: "text-input", value: state.title, placeholder: "Untitled" });
    titleInput.addEventListener("input", () => update({ title: titleInput.value, titleEdited: true }));

    const resetButton = h("button", { type: "button", class: "link-button" }, icon(icons.reset, 14), "Reset settings");
    resetButton.addEventListener("click", () => {
      state = { ...createDefaultState(), code: state.code, languageId: state.languageId };
      state.title = defaultTitle(state.languageId);
      buildSidebar();
      syncEditor();
      useFont(state.fontId);
    });

    sidebar.append(
      section("Language", languageSelect),
      section("Frame", frameGrid, frame.hasTitle ? field("Window title", titleInput) : ""),
      section(`Theme · ${themes.all().length}`, themeGrid),
      section("Background", swatches),
      section(
        "Typography",
        field("Font", fontSelect),
        field("Font size", range(10, 24, 1, state.fontSize, (v) => `${v}px`, (v) => update({ fontSize: v }))),
      ),
      section(
        "Layout",
        field(
          "Padding",
          segmented(
            [16, 32, 56, 96].map((p) => ({ value: String(p), label: String(p) })),
            String(state.padding),
            (v) => update({ padding: Number(v) }),
          ),
        ),
        field("Window width", widthControl()),
        toggle("Line numbers", state.lineNumbers, (v) => update({ lineNumbers: v })),
        toggle("Drop shadow", state.dropShadow, (v) => update({ dropShadow: v })),
      ),
      resetButton,
    );
    sidebar.scrollTop = scrollTop;
  }

  /* ---------------------------------------------------------------- */
  /* Editing inside the image                                          */
  /* ---------------------------------------------------------------- */

  function syncEditor() {
    if (editor.value !== state.code) editor.value = state.code;
  }

  editor.addEventListener("input", () => {
    // Tabs and CRLF are normalized in place so the overlay matches the canvas.
    if (/[\t\r]/.test(editor.value)) {
      const caret = normalizeSource(editor.value.slice(0, editor.selectionStart)).length;
      editor.value = normalizeSource(editor.value);
      editor.setSelectionRange(caret, caret);
    }
    state = { ...state, code: editor.value };
    renderNow();
  });

  editor.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      editor.blur();
      return;
    }
    if (e.key !== "Tab" || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    const indent = " ".repeat(TAB_WIDTH);
    const { selectionStart: start, selectionEnd: end, value } = editor;
    if (start === end && !e.shiftKey) {
      editor.setRangeText(indent, start, end, "end");
    } else {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const block = value.slice(lineStart, end);
      const changed = e.shiftKey
        ? block.replace(new RegExp(`^ {1,${TAB_WIDTH}}`, "gm"), "")
        : block.replace(/^/gm, indent);
      editor.setRangeText(changed, lineStart, end, "select");
    }
    editor.dispatchEvent(new Event("input"));
  });

  // Clicking anywhere on the image (outside the code) focuses the editor.
  canvasWrap.addEventListener("mousedown", (e) => {
    if (e.target !== editor) {
      e.preventDefault();
      editor.focus();
      editor.setSelectionRange(editor.value.length, editor.value.length);
    }
  });

  /* ---------------------------------------------------------------- */
  /* Layout                                                            */
  /* ---------------------------------------------------------------- */

  const scaleSelect = select(
    [1, 2, 3, 4].map((s) => ({ value: String(s), label: `${s}x` })),
    String(state.exportScale),
    (v) => update({ exportScale: Number(v) }),
  );
  scaleSelect.classList.add("select-compact");
  scaleSelect.title = "Export scale";

  const copyButton = h("button", { type: "button", class: "button ghost" }, icon(icons.copy), "Copy");
  copyButton.addEventListener("click", copy);
  const downloadButton = h("button", { type: "button", class: "button primary" }, icon(icons.download), "Export PNG");
  downloadButton.addEventListener("click", download);

  const header = h(
    "header",
    { class: "topbar" },
    h("div", { class: "brand" }, h("span", { class: "brand-mark" }, icon(icons.logo, 18)), h("span", {}, "code2img")),
    h("div", { class: "actions" }, sizeLabel, scaleSelect, copyButton, downloadButton),
  );

  root.replaceChildren(
    header,
    h("div", { class: "layout" }, sidebar, h("main", { class: "workspace" }, stage, zoomBar), resizer),
    toast,
    wrapMirror,
  );

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      void download();
    }
  });
  new ResizeObserver(scheduleRender).observe(stage);
  // Ctrl/Cmd + wheel zooms the preview; Ctrl/Cmd + 0 resets to fit.
  stage.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom(e.deltaY < 0 ? 1 : -1);
    },
    { passive: false },
  );
  window.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || document.activeElement instanceof HTMLInputElement) return;
    if (e.key === "=" || e.key === "+") { e.preventDefault(); setZoom(1); }
    else if (e.key === "-") { e.preventDefault(); setZoom(-1); }
    else if (e.key === "0") { e.preventDefault(); setZoom(0); }
  });

  setupSidebarResize(resizer);
  buildSidebar();
  syncEditor();
  renderNow();
  void loadFont(fonts.get(state.fontId)).then(fontsChanged);
}

/* ------------------------------------------------------------------ */
/* Resizable sidebar                                                   */
/* ------------------------------------------------------------------ */

const SIDEBAR_KEY = "code2img:sidebar-width";
const SIDEBAR_DEFAULT = 300;
const SIDEBAR_MIN = 240;
const SIDEBAR_MAX = 560;

/** Drag the sidebar's right edge to resize it (like a code editor); the width is remembered. */
function setupSidebarResize(handle: HTMLElement): void {
  const rootStyle = document.documentElement.style;
  const apply = (width: number) => {
    const clamped = Math.round(Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, width)));
    rootStyle.setProperty("--sidebar", `${clamped}px`);
    return clamped;
  };
  let saved = NaN;
  try {
    saved = Number(localStorage.getItem(SIDEBAR_KEY));
  } catch {
    /* storage unavailable */
  }
  let width = apply(saved > 0 ? saved : SIDEBAR_DEFAULT);
  const persist = () => {
    try {
      localStorage.setItem(SIDEBAR_KEY, String(width));
    } catch {
      /* storage unavailable */
    }
  };

  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startWidth = width;
    document.body.classList.add("resizing");
    const move = (ev: PointerEvent) => {
      width = apply(startWidth + ev.clientX - startX);
    };
    const end = () => {
      document.body.classList.remove("resizing");
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
      persist();
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  });
  handle.addEventListener("dblclick", () => {
    width = apply(SIDEBAR_DEFAULT);
    persist();
  });
}
