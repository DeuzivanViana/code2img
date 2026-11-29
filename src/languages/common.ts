import type { LexRule } from "../core/types";

/** Reusable rules shared by several C-like languages. */
export const rules = {
  whitespace: { pattern: /\s+/, type: "plain" } as LexRule,
  lineComment: (prefix: string): LexRule => ({
    pattern: new RegExp(`${escape(prefix)}[^\\n]*`),
    type: "comment",
  }),
  blockComment: { pattern: /\/\*[\s\S]*?(?:\*\/|$)/, type: "comment" } as LexRule,
  doubleQuoted: { pattern: /"(?:\\.|[^"\\\n])*"?/, type: "string" } as LexRule,
  singleQuoted: { pattern: /'(?:\\.|[^'\\\n])*'?/, type: "string" } as LexRule,
  number: {
    pattern: /(?:0[xX][\da-fA-F_']+|0[bB][01_']+|(?:\d[\d_']*\.?[\d_']*|\.\d[\d_']*)(?:[eE][+-]?\d+)?)[a-zA-Z]*/,
    type: "number",
  } as LexRule,
  identifier: { pattern: /[A-Za-z_$][\w$]*/, type: "identifier" } as LexRule,
  operator: { pattern: /[+\-*/%=<>!&|^~?:]+/, type: "operator" } as LexRule,
  punctuation: { pattern: /[{}()[\];,.]/, type: "punctuation" } as LexRule,
};

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

export const words = (list: string): string[] => list.trim().split(/\s+/);
