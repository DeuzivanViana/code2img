import type { LanguageDefinition } from "../core/types";
import { cFamily, rules, words } from "./common";

export const csharp: LanguageDefinition = {
  id: "csharp",
  name: "C#",
  extension: "cs",
  rules: cFamily({
    before: [
      { pattern: /#[ \t]*[a-z]+[^\n]*/, type: "preprocessor" },
      // Attributes: [Serializable], [HttpGet("x")]
      { pattern: /(\[)([A-Z]\w*)(?=[\](])/, groups: ["punctuation", "decorator"] },
    ],
    strings: [
      { pattern: /\$?@"(?:""|[^"])*"?|@\$"(?:""|[^"])*"?/, type: "string" },
      { pattern: /\$?"(?:\\.|[^"\\\n])*"?/, type: "string" },
      rules.singleQuoted,
    ],
  }),
  keywords: words(`
    abstract as async await base break case catch checked class const continue default
    delegate do else enum event explicit extern finally fixed for foreach get goto if
    implicit in init interface internal is lock namespace new operator out override
    params private protected public readonly record ref required return sealed set
    sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using
    var virtual void volatile when where while with yield
  `),
  constants: words("true false null value"),
  types: words("bool byte sbyte char decimal double float int uint long ulong short ushort object string dynamic nint nuint"),
  builtins: words("Console Math Task List Dictionary String DateTime Guid Enumerable"),
  capitalizedAsType: true,
  sample: `using System;
using System.Linq;

namespace Shop;

public record Order(int Id, decimal Total, bool Paid);

public static class Program
{
    public static async Task Main()
    {
        var orders = new[]
        {
            new Order(1, 99.90m, true),
            new Order(2, 15.00m, false),
        };

        var revenue = orders.Where(o => o.Paid).Sum(o => o.Total);
        Console.WriteLine($"Revenue: {revenue:C}");
        await Task.Delay(100);
    }
}`,
};
