import type { LanguageDefinition } from "../core/types";
import { cKeywords, cPreprocessor, cTypes } from "./c";
import { rules, words } from "./common";

export const cpp: LanguageDefinition = {
  id: "cpp",
  name: "C++",
  extension: "cpp",
  rules: [
    rules.whitespace,
    rules.lineComment("//"),
    rules.blockComment,
    ...cPreprocessor,
    // Raw string literal: R"delim(...)delim"
    { pattern: /(?:u8|[uUL])?R"([^(\s]*)\([\s\S]*?\)\1"/, type: "string" },
    { pattern: /(?:u8|[uUL])?"(?:\\.|[^"\\\n])*"?/, type: "string" },
    rules.singleQuoted,
    rules.number,
    rules.identifier,
    { pattern: /::|->\*?|\.\*/, type: "operator" },
    rules.operator,
    rules.punctuation,
  ],
  keywords: [
    ...cKeywords,
    ...words(`
      alignas alignof and asm catch class concept consteval constexpr constinit
      const_cast co_await co_return co_yield decltype delete dynamic_cast explicit
      export friend mutable namespace new noexcept not operator or private protected
      public reinterpret_cast requires static_assert static_cast template this
      thread_local throw try typeid typename using virtual override final import module
    `),
  ],
  types: [...cTypes, ...words("wchar_t char8_t char16_t char32_t auto string vector map")],
  constants: words("nullptr true false NULL"),
  builtins: words("std cout cin cerr endl move forward make_unique make_shared size_t"),
  capitalizedAsType: true,
  sample: `#include <iostream>
#include <vector>
#include <algorithm>

template <typename T>
class Stack {
public:
    void push(T value) { items_.push_back(std::move(value)); }

    T pop() {
        T top = items_.back();
        items_.pop_back();
        return top;
    }

    [[nodiscard]] bool empty() const noexcept { return items_.empty(); }

private:
    std::vector<T> items_;
};

int main() {
    Stack<int> stack;
    for (auto n : {3, 1, 4, 1, 5}) stack.push(n);

    while (!stack.empty()) {
        std::cout << stack.pop() << ' ';
    }
    std::cout << std::endl;
    return 0;
}`,
};
