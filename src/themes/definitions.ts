import type { ThemeDefinition } from "../core/types";
import { createTheme } from "./factory";

/* ------------------------------------------------------------------ */
/* Nanquim — by Deuzivan Viana: github.com/DeuzivanViana/Nanquim-Theme */
/* Colors taken from the theme's source/palette.json.                  */
/* ------------------------------------------------------------------ */

const nanquimSyntax = {
  foreground: "#D9D9D9",
  comment: "#5C5D63",
  keyword: "#6EBAD7",
  operator: "#6EBAD7",
  punctuation: "#6EBAD7",
  function: "#6A90D0",
  builtin: "#6A90D0",
  type: "#D5B05F",
  property: "#C85E60",
  decorator: "#A178C4",
  preprocessor: "#A178C4",
  string: "#A3C679",
  number: "#CD775C",
  constant: "#D6808F",
  styles: { comment: "italic", decorator: "italic" },
} as const;

export const nanquim = createTheme({
  id: "nanquim",
  name: "Nanquim",
  background: "#0A0A0A",
  titleBar: "#111213",
  lineNumber: "#3A3D42",
  border: "#1C1E21",
  ...nanquimSyntax,
});

export const nanquimBlack = createTheme({
  id: "nanquim-black",
  name: "Nanquim Black",
  background: "#000000",
  titleBar: "#0A0A0A",
  lineNumber: "#34373C",
  border: "#1C1E21",
  ...nanquimSyntax,
});

/* ------------------------------------------------------------------ */
/* Original code2img themes                                            */
/* ------------------------------------------------------------------ */

export const graphite = createTheme({
  id: "graphite", name: "Graphite",
  background: "#18181b", foreground: "#d4d4d8", lineNumber: "#52525b", titleBar: "#1f1f23",
  keyword: "#c4a7e7", type: "#9ccfd8", builtin: "#ebbcba", constant: "#f6c177", function: "#8fb8f0",
  string: "#a3d9a5", number: "#f6c177", comment: "#6b6b74", operator: "#a1a1aa", punctuation: "#71717a",
  decorator: "#ebbcba",
});

export const obsidian = createTheme({
  id: "obsidian", name: "Obsidian",
  background: "#0d0d0f", foreground: "#e6e6e6", lineNumber: "#3f3f46", titleBar: "#141417",
  keyword: "#ff7b72", type: "#ffa657", builtin: "#79c0ff", constant: "#79c0ff", function: "#d2a8ff",
  string: "#a5d6ff", number: "#79c0ff", comment: "#5c636e", punctuation: "#8b949e", decorator: "#d2a8ff",
});

export const slate = createTheme({
  id: "slate", name: "Slate",
  background: "#1e2430", foreground: "#d8dee9", lineNumber: "#4c566a", titleBar: "#232a37",
  keyword: "#81a1c1", type: "#8fbcbb", builtin: "#88c0d0", constant: "#b48ead", function: "#88c0d0",
  string: "#a3be8c", number: "#b48ead", comment: "#616e88", punctuation: "#7b879c", decorator: "#d08770",
  preprocessor: "#5e81ac",
});

export const ember = createTheme({
  id: "ember", name: "Ember",
  background: "#1c1917", foreground: "#e7e5e4", lineNumber: "#57534e", titleBar: "#231f1d",
  keyword: "#f97316", type: "#facc15", builtin: "#fb7185", constant: "#fdba74", function: "#fde68a",
  string: "#bef264", number: "#fdba74", comment: "#78716c", operator: "#d6d3d1", punctuation: "#a8a29e",
  decorator: "#fb7185", preprocessor: "#fb7185",
});

export const moss = createTheme({
  id: "moss", name: "Moss",
  background: "#1a1f1b", foreground: "#dfe5dc", lineNumber: "#4a5a4c", titleBar: "#20261f",
  keyword: "#e0a96d", type: "#9fd3c7", builtin: "#c3a6e0", constant: "#e8c07d", function: "#a7d18b",
  string: "#d7c58c", number: "#e8c07d", comment: "#66766a", operator: "#b5c0b2", punctuation: "#7f8c7d",
  decorator: "#c3a6e0",
});

export const paper = createTheme({
  id: "paper", name: "Paper", appearance: "light",
  background: "#fafaf9", foreground: "#27272a", lineNumber: "#a8a29e", titleBar: "#f0efed",
  keyword: "#a626a4", type: "#c18401", builtin: "#0184bc", constant: "#986801", function: "#4078f2",
  string: "#50a14f", number: "#986801", comment: "#a0a1a7", operator: "#383a42", punctuation: "#696c77",
  decorator: "#e45649",
});

/* ------------------------------------------------------------------ */
/* Popular open-source palettes                                        */
/* ------------------------------------------------------------------ */

export const dracula = createTheme({
  id: "dracula", name: "Dracula",
  background: "#282a36", foreground: "#f8f8f2", lineNumber: "#6272a4", titleBar: "#21222c",
  comment: "#6272a4", keyword: "#ff79c6", string: "#f1fa8c", number: "#bd93f9", function: "#50fa7b",
  type: "#8be9fd", constant: "#bd93f9", builtin: "#8be9fd", decorator: "#50fa7b", punctuation: "#f8f8f2",
});

export const nord = createTheme({
  id: "nord", name: "Nord",
  background: "#2e3440", foreground: "#d8dee9", lineNumber: "#4c566a", titleBar: "#3b4252",
  comment: "#616e88", keyword: "#81a1c1", string: "#a3be8c", number: "#b48ead", function: "#88c0d0",
  type: "#8fbcbb", constant: "#81a1c1", builtin: "#88c0d0", punctuation: "#eceff4", decorator: "#d08770",
  preprocessor: "#5e81ac",
});

export const oneDark = createTheme({
  id: "one-dark", name: "One Dark",
  background: "#282c34", foreground: "#abb2bf", lineNumber: "#495162", titleBar: "#21252b",
  comment: "#5c6370", keyword: "#c678dd", string: "#98c379", number: "#d19a66", function: "#61afef",
  type: "#e5c07b", constant: "#d19a66", builtin: "#56b6c2", operator: "#56b6c2", property: "#e06c75",
  decorator: "#61afef",
});

export const monokai = createTheme({
  id: "monokai", name: "Monokai",
  background: "#272822", foreground: "#f8f8f2", lineNumber: "#75715e", titleBar: "#1e1f1c",
  comment: "#75715e", keyword: "#f92672", string: "#e6db74", number: "#ae81ff", function: "#a6e22e",
  type: "#66d9ef", constant: "#ae81ff", builtin: "#66d9ef", punctuation: "#f8f8f2", decorator: "#a6e22e",
});

export const solarizedDark = createTheme({
  id: "solarized-dark", name: "Solarized Dark",
  background: "#002b36", foreground: "#93a1a1", lineNumber: "#586e75", titleBar: "#073642",
  comment: "#586e75", keyword: "#859900", string: "#2aa198", number: "#d33682", function: "#268bd2",
  type: "#b58900", constant: "#cb4b16", builtin: "#268bd2", operator: "#859900", preprocessor: "#cb4b16",
});

export const solarizedLight = createTheme({
  id: "solarized-light", name: "Solarized Light", appearance: "light",
  background: "#fdf6e3", foreground: "#586e75", lineNumber: "#93a1a1", titleBar: "#eee8d5",
  comment: "#93a1a1", keyword: "#859900", string: "#2aa198", number: "#d33682", function: "#268bd2",
  type: "#b58900", constant: "#cb4b16", builtin: "#268bd2", operator: "#859900", preprocessor: "#cb4b16",
});

export const gruvbox = createTheme({
  id: "gruvbox", name: "Gruvbox Dark",
  background: "#282828", foreground: "#ebdbb2", lineNumber: "#665c54", titleBar: "#1d2021",
  comment: "#928374", keyword: "#fb4934", string: "#b8bb26", number: "#d3869b", function: "#fabd2f",
  type: "#83a598", constant: "#d3869b", builtin: "#fe8019", operator: "#8ec07c", preprocessor: "#8ec07c",
  decorator: "#fe8019",
});

export const tokyoNight = createTheme({
  id: "tokyo-night", name: "Tokyo Night",
  background: "#1a1b26", foreground: "#a9b1d6", lineNumber: "#3b4261", titleBar: "#16161e",
  comment: "#565f89", keyword: "#bb9af7", string: "#9ece6a", number: "#ff9e64", function: "#7aa2f7",
  type: "#2ac3de", constant: "#ff9e64", builtin: "#7dcfff", operator: "#89ddff", punctuation: "#89ddff",
  property: "#73daca",
});

export const catppuccinMocha = createTheme({
  id: "catppuccin-mocha", name: "Catppuccin Mocha",
  background: "#1e1e2e", foreground: "#cdd6f4", lineNumber: "#45475a", titleBar: "#181825",
  comment: "#6c7086", keyword: "#cba6f7", string: "#a6e3a1", number: "#fab387", function: "#89b4fa",
  type: "#f9e2af", constant: "#fab387", builtin: "#f38ba8", operator: "#89dceb", punctuation: "#9399b2",
  property: "#b4befe", decorator: "#f5c2e7",
});

export const catppuccinLatte = createTheme({
  id: "catppuccin-latte", name: "Catppuccin Latte", appearance: "light",
  background: "#eff1f5", foreground: "#4c4f69", lineNumber: "#9ca0b0", titleBar: "#e6e9ef",
  comment: "#9ca0b0", keyword: "#8839ef", string: "#40a02b", number: "#fe640b", function: "#1e66f5",
  type: "#df8e1d", constant: "#fe640b", builtin: "#d20f39", operator: "#04a5e5", punctuation: "#7c7f93",
  property: "#7287fd", decorator: "#ea76cb",
});

export const githubDark = createTheme({
  id: "github-dark", name: "GitHub Dark",
  background: "#0d1117", foreground: "#e6edf3", lineNumber: "#6e7681", titleBar: "#161b22",
  comment: "#8b949e", keyword: "#ff7b72", string: "#a5d6ff", number: "#79c0ff", function: "#d2a8ff",
  type: "#ffa657", constant: "#79c0ff", builtin: "#79c0ff", property: "#79c0ff",
  styles: {},
});

export const githubLight = createTheme({
  id: "github-light", name: "GitHub Light", appearance: "light",
  background: "#ffffff", foreground: "#1f2328", lineNumber: "#8c959f", titleBar: "#f6f8fa",
  comment: "#6e7781", keyword: "#cf222e", string: "#0a3069", number: "#0550ae", function: "#8250df",
  type: "#953800", constant: "#0550ae", builtin: "#0550ae", property: "#0550ae",
  styles: {},
});

export const rosePine = createTheme({
  id: "rose-pine", name: "Rosé Pine",
  background: "#191724", foreground: "#e0def4", lineNumber: "#524f67", titleBar: "#1f1d2e",
  comment: "#6e6a86", keyword: "#31748f", string: "#f6c177", number: "#ebbcba", function: "#ebbcba",
  type: "#9ccfd8", constant: "#ebbcba", builtin: "#eb6f92", operator: "#908caa", punctuation: "#908caa",
  property: "#c4a7e7", decorator: "#c4a7e7",
});

export const nightOwl = createTheme({
  id: "night-owl", name: "Night Owl",
  background: "#011627", foreground: "#d6deeb", lineNumber: "#4b6479", titleBar: "#01111d",
  comment: "#637777", keyword: "#c792ea", string: "#ecc48d", number: "#f78c6c", function: "#82aaff",
  type: "#ffcb8b", constant: "#ff5874", builtin: "#addb67", operator: "#7fdbca", punctuation: "#7fdbca",
  property: "#80cbc4",
});

export const ayuMirage = createTheme({
  id: "ayu-mirage", name: "Ayu Mirage",
  background: "#1f2430", foreground: "#cccac2", lineNumber: "#8a919966", titleBar: "#1a1f29",
  comment: "#6c7a8b", keyword: "#ffad66", string: "#d5ff80", number: "#dfbfff", function: "#ffd173",
  type: "#73d0ff", constant: "#dfbfff", builtin: "#5ccfe6", operator: "#f29e74", punctuation: "#cccac2b3",
  property: "#f28779",
});

export const everforest = createTheme({
  id: "everforest", name: "Everforest",
  background: "#2d353b", foreground: "#d3c6aa", lineNumber: "#56635f", titleBar: "#272e33",
  comment: "#859289", keyword: "#e67e80", string: "#a7c080", number: "#d699b6", function: "#a7c080",
  type: "#dbbc7f", constant: "#d699b6", builtin: "#7fbbb3", operator: "#e69875", punctuation: "#9da9a0",
  property: "#83c092", decorator: "#e69875",
});

export const kanagawa = createTheme({
  id: "kanagawa", name: "Kanagawa",
  background: "#1f1f28", foreground: "#dcd7ba", lineNumber: "#54546d", titleBar: "#16161d",
  comment: "#727169", keyword: "#957fb8", string: "#98bb6c", number: "#d27e99", function: "#7e9cd8",
  type: "#7aa89f", constant: "#ffa066", builtin: "#7fb4ca", operator: "#c0a36e", punctuation: "#9cabca",
  property: "#e6c384", decorator: "#e6c384",
});

export const materialOcean = createTheme({
  id: "material-ocean", name: "Material Ocean",
  background: "#0f111a", foreground: "#a6accd", lineNumber: "#3b3f51", titleBar: "#090b10",
  comment: "#464b5d", keyword: "#c792ea", string: "#c3e88d", number: "#f78c6c", function: "#82aaff",
  type: "#ffcb6b", constant: "#f78c6c", builtin: "#89ddff", operator: "#89ddff", punctuation: "#89ddff",
  property: "#f07178",
});

export const all: ThemeDefinition[] = [
  nanquim, nanquimBlack, graphite, obsidian, slate, ember, moss, paper,
  dracula, nord, oneDark, monokai, tokyoNight, catppuccinMocha, catppuccinLatte,
  githubDark, githubLight, gruvbox, solarizedDark, solarizedLight, rosePine,
  nightOwl, ayuMirage, everforest, kanagawa, materialOcean,
];
