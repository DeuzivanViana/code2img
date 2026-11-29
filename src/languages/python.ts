import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

const prefix = "(?:[rRbBuUfF]{1,2})?";

export const python: LanguageDefinition = {
  id: "python",
  name: "Python",
  extension: "py",
  rules: [
    rules.whitespace,
    rules.lineComment("#"),
    { pattern: new RegExp(`${prefix}"""[\\s\\S]*?(?:"""|$)`), type: "string" },
    { pattern: new RegExp(`${prefix}'''[\\s\\S]*?(?:'''|$)`), type: "string" },
    { pattern: new RegExp(`${prefix}"(?:\\\\.|[^"\\\\\\n])*"?`), type: "string" },
    { pattern: new RegExp(`${prefix}'(?:\\\\.|[^'\\\\\\n])*'?`), type: "string" },
    { pattern: /@[A-Za-z_][\w.]*/, type: "decorator" },
    { pattern: /(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?j?|0[xXoObB][\da-fA-F_]+/, type: "number" },
    { pattern: /[A-Za-z_]\w*/, type: "identifier" },
    { pattern: /->|:=|\*\*=?|\/\/=?|[+\-*/%=<>!&|^~@]=?/, type: "operator" },
    { pattern: /[{}()[\];,.:]/, type: "punctuation" },
  ],
  keywords: words(`
    and as assert async await break class continue def del elif else except finally
    for from global if import in is lambda nonlocal not or pass raise return try while
    with yield match case
  `),
  constants: words("True False None self cls"),
  types: words("int float str bool list dict set tuple bytes object type complex frozenset"),
  builtins: words(`
    print len range enumerate zip map filter sorted reversed sum min max abs open
    isinstance issubclass super input iter next any all round repr hash id dir
  `),
  capitalizedAsType: true,
  sample: `from dataclasses import dataclass
from functools import lru_cache


@dataclass
class Point:
    x: float
    y: float

    def distance(self, other: "Point") -> float:
        """Euclidean distance between two points."""
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5


@lru_cache(maxsize=None)
def fibonacci(n: int) -> int:
    return n if n < 2 else fibonacci(n - 1) + fibonacci(n - 2)


if __name__ == "__main__":
    a, b = Point(0, 0), Point(3, 4)
    print(f"Distance: {a.distance(b)}")
    print([fibonacci(i) for i in range(10)])`,
};
