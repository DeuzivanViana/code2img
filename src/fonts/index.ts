import { Registry } from "../core/registry";
import type { FontDefinition } from "../core/types";

const google = (italic: boolean, weights = [400, 600]) => ({ italic, weights });

/** To add a font: register a `FontDefinition`. Google fonts load on demand. */
export const fonts = new Registry<FontDefinition>("font")
  .register({ id: "jetbrains-mono", name: "JetBrains Mono", family: "JetBrains Mono", google: google(true) })
  .register({ id: "fira-code", name: "Fira Code", family: "Fira Code", google: google(false) })
  .register({ id: "source-code-pro", name: "Source Code Pro", family: "Source Code Pro", google: google(true) })
  .register({ id: "ibm-plex-mono", name: "IBM Plex Mono", family: "IBM Plex Mono", google: google(true) })
  .register({ id: "roboto-mono", name: "Roboto Mono", family: "Roboto Mono", google: google(true) })
  .register({ id: "geist-mono", name: "Geist Mono", family: "Geist Mono", google: google(false) })
  .register({ id: "victor-mono", name: "Victor Mono", family: "Victor Mono", google: google(true) })
  .register({ id: "red-hat-mono", name: "Red Hat Mono", family: "Red Hat Mono", google: google(true) })
  .register({ id: "dm-mono", name: "DM Mono", family: "DM Mono", google: google(true, [400, 500]) })
  .register({ id: "space-mono", name: "Space Mono", family: "Space Mono", google: google(true, [400, 700]) })
  .register({ id: "ubuntu-mono", name: "Ubuntu Mono", family: "Ubuntu Mono", google: google(true, [400, 700]) })
  .register({ id: "inconsolata", name: "Inconsolata", family: "Inconsolata", google: google(false) })
  .register({ id: "anonymous-pro", name: "Anonymous Pro", family: "Anonymous Pro", google: google(true, [400, 700]) })
  .register({ id: "courier-prime", name: "Courier Prime", family: "Courier Prime", google: google(true, [400, 700]) })
  .register({ id: "system", name: "System monospace", family: "ui-monospace" });

const FALLBACK = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

export function fontStack(font: FontDefinition): string {
  return font.google ? `"${font.family}", ${FALLBACK}` : FALLBACK;
}

const loaded = new Map<string, Promise<void>>();

/** Injects the Google Fonts stylesheet once and resolves when the faces are usable. */
export function loadFont(font: FontDefinition): Promise<void> {
  if (!font.google) return Promise.resolve();
  let promise = loaded.get(font.id);
  if (promise) return promise;

  const { italic, weights } = font.google;
  const axes = italic
    ? `ital,wght@${[0, 1].flatMap((i) => weights.map((w) => `${i},${w}`)).join(";")}`
    : `wght@${weights.join(";")}`;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(font.family).replace(/%20/g, "+")}:${axes}&display=swap`;

  promise = new Promise<void>((resolve) => {
    link.onload = () => {
      const faces = [`400 16px "${font.family}"`, ...(italic ? [`italic 400 16px "${font.family}"`] : [])];
      Promise.all(faces.map((f) => document.fonts.load(f)))
        .then(() => resolve())
        .catch(() => resolve());
    };
    link.onerror = () => resolve(); // offline: fall back silently
  });
  document.head.append(link);
  loaded.set(font.id, promise);
  return promise;
}
