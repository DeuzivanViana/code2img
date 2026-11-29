import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const lua: LanguageDefinition = {
  id: "lua",
  name: "Lua",
  extension: "lua",
  rules: [
    rules.whitespace,
    // Long comments/strings: --[==[ ... ]==] and [==[ ... ]==]
    { pattern: /--\[(=*)\[[\s\S]*?(?:\]\1\]|$)/, type: "comment" },
    rules.lineComment("--"),
    { pattern: /\[(=*)\[[\s\S]*?(?:\]\1\]|$)/, type: "string" },
    rules.doubleQuoted,
    rules.singleQuoted,
    { pattern: /0[xX][\da-fA-F]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/, type: "number" },
    { pattern: /[A-Za-z_]\w*/, type: "identifier" },
    { pattern: /\.\.\.?|==|~=|<=|>=|\/\/|::|[+\-*/%^#<>=&|~]/, type: "operator" },
    { pattern: /[{}()[\];,.:]/, type: "punctuation" },
  ],
  keywords: words(`
    and break do else elseif end for function goto if in local not or repeat return
    then until while
  `),
  constants: words("true false nil self"),
  builtins: words(`
    print pairs ipairs type tostring tonumber require setmetatable getmetatable
    pcall error assert select next rawget rawset unpack table string math io os coroutine
  `),
  sample: `-- A tiny class with metatables
local Vector = {}
Vector.__index = Vector

function Vector.new(x, y)
  return setmetatable({ x = x or 0, y = y or 0 }, Vector)
end

function Vector.__add(a, b)
  return Vector.new(a.x + b.x, a.y + b.y)
end

function Vector:length()
  return math.sqrt(self.x ^ 2 + self.y ^ 2)
end

local v = Vector.new(3, 4) + Vector.new(1, 1)
print(("length = %.2f"):format(v:length()))

for i, name in ipairs({ "alpha", "beta", "gamma" }) do
  print(i, name)
end`,
};
