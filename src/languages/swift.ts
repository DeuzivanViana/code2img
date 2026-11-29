import type { LanguageDefinition } from "../core/types";
import { cFamily, rules, tripleQuoted, words } from "./common";

export const swift: LanguageDefinition = {
  id: "swift",
  name: "Swift",
  extension: "swift",
  rules: cFamily({
    before: [
      { pattern: /@[A-Za-z_]\w*/, type: "decorator" },
      { pattern: /#[A-Za-z_]\w*/, type: "preprocessor" },
    ],
    strings: [tripleQuoted('"'), rules.doubleQuoted],
  }),
  keywords: words(`
    actor associatedtype async await break case catch class continue default defer do
    else enum extension fallthrough fileprivate final for func guard if import in init
    inout internal is let mutating nonisolated open operator override private protocol
    public repeat rethrows return some any static struct subscript super switch throw
    throws try typealias var where while
  `),
  constants: words("true false nil self Self"),
  types: words("Int Double Float Bool String Character Array Dictionary Set Optional Void Any"),
  builtins: words("print debugPrint min max abs zip stride"),
  capitalizedAsType: true,
  sample: `import SwiftUI

struct Item: Identifiable {
    let id = UUID()
    var name: String
    var isDone = false
}

struct ContentView: View {
    @State private var items = [Item(name: "Milk"), Item(name: "Bread")]

    var body: some View {
        List($items) { $item in
            Toggle(item.name, isOn: $item.isDone)
        }
        .navigationTitle("Groceries (\\(items.count))")
    }
}

func average(_ values: [Double]) -> Double? {
    guard !values.isEmpty else { return nil }
    return values.reduce(0, +) / Double(values.count)
}`,
};
