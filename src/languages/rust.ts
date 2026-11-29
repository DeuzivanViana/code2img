import type { LanguageDefinition } from "../core/types";
import { cFamily, words } from "./common";

export const rust: LanguageDefinition = {
  id: "rust",
  name: "Rust",
  extension: "rs",
  rules: cFamily({
    before: [
      { pattern: /#!?\[[^\]\n]*\]?/, type: "decorator" },
      // Macros: println!, vec!
      { pattern: /[a-z_]\w*!(?=\s*[([{])/, type: "function" },
    ],
    strings: [
      { pattern: /b?r(#*)"[\s\S]*?(?:"\1|$)/, type: "string" },
      { pattern: /b?"(?:\\[\s\S]|[^"\\])*"?/, type: "string" },
      { pattern: /b?'(?:\\.|[^'\\\n])'/, type: "string" },
      // Lifetimes: 'a, 'static
      { pattern: /'[A-Za-z_]\w*/, type: "keyword" },
    ],
  }),
  keywords: words(`
    as async await break const continue crate dyn else enum extern fn for if impl in
    let loop match mod move mut pub ref return static struct super trait type unsafe
    use where while
  `),
  constants: words("true false self Self None Some Ok Err"),
  types: words(`
    i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str
    String Vec Option Result Box Rc Arc HashMap HashSet
  `),
  capitalizedAsType: true,
  sample: `use std::collections::HashMap;

#[derive(Debug, Clone)]
struct Word<'a> {
    text: &'a str,
    count: usize,
}

fn word_counts(text: &str) -> Vec<Word<'_>> {
    let mut map: HashMap<&str, usize> = HashMap::new();
    for word in text.split_whitespace() {
        *map.entry(word).or_insert(0) += 1;
    }
    let mut words: Vec<_> = map
        .into_iter()
        .map(|(text, count)| Word { text, count })
        .collect();
    words.sort_by(|a, b| b.count.cmp(&a.count));
    words
}

fn main() {
    for w in word_counts("the cat and the hat").iter().take(3) {
        println!("{:>5} {}", w.count, w.text);
    }
}`,
};
