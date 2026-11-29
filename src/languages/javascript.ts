import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const javascript: LanguageDefinition = {
  id: "javascript",
  name: "JavaScript",
  extension: "js",
  rules: [
    rules.whitespace,
    rules.lineComment("//"),
    rules.blockComment,
    { pattern: /`(?:\\[\s\S]|[^`\\])*`?/, type: "string" },
    rules.doubleQuoted,
    rules.singleQuoted,
    { pattern: /0[xXoObB][\da-fA-F_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?/, type: "number" },
    // `.name` → property access
    { pattern: /(\??\.)([A-Za-z_$][\w$]*)(?![\w$]|\s*\()/, groups: ["punctuation", "property"] },
    rules.identifier,
    { pattern: /=>|\?\?=?|\?\.|\.\.\.|[+\-*/%=<>!&|^~?:]+/, type: "operator" },
    rules.punctuation,
  ],
  keywords: words(`
    async await break case catch class const continue debugger default delete do else
    export extends finally for from function get if import in instanceof let new of
    return set static super switch this throw try typeof var void while with yield
  `),
  constants: words("true false null undefined NaN Infinity"),
  builtins: words(`
    console window document globalThis Math JSON Promise Object Array String Number
    Boolean Symbol Map Set WeakMap Date RegExp Error fetch setTimeout require module
  `),
  capitalizedAsType: true,
  sample: `// Debounce: run \`fn\` only after \`wait\` ms of silence.
export function debounce(fn, wait = 200) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

class Store {
  #listeners = new Set();
  state = { count: 0 };

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  dispatch(action) {
    if (action.type === "increment") this.state.count += 1;
    this.#listeners.forEach((l) => l(this.state));
  }
}

const store = new Store();
store.subscribe(debounce((s) => console.log(\`count: \${s.count}\`)));`,
};
