import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const php: LanguageDefinition = {
  id: "php",
  name: "PHP",
  extension: "php",
  rules: [
    rules.whitespace,
    { pattern: /<\?(?:php|=)?|\?>/, type: "preprocessor" },
    rules.lineComment("//"),
    rules.lineComment("#"),
    rules.blockComment,
    rules.doubleQuoted,
    rules.singleQuoted,
    rules.number,
    { pattern: /\$[A-Za-z_]\w*/, type: "property" },
    { pattern: /(->|\?->)([A-Za-z_]\w*)(?!\w|\s*\()/, groups: ["operator", "property"] },
    { pattern: /#\[[^\]\n]*\]?/, type: "decorator" },
    { pattern: /[A-Za-z_\\][\w\\]*/, type: "identifier" },
    { pattern: /=>|->|\?->|::|\?\?=?|\.=?|[+\-*/%=<>!&|^~?:]+/, type: "operator" },
    rules.punctuation,
  ],
  keywords: words(`
    abstract and as break case catch class clone const continue declare default do echo
    else elseif empty enum extends final finally fn for foreach function global goto if
    implements include include_once instanceof insteadof interface isset list match
    namespace new or print private protected public readonly require require_once
    return static switch throw trait try unset use var while xor yield
  `),
  constants: words("true false null TRUE FALSE NULL self parent"),
  types: words("int float string bool array object mixed void never iterable callable"),
  builtins: words("count strlen array_map array_filter implode explode json_encode sprintf printf in_array"),
  capitalizedAsType: true,
  sample: `<?php

declare(strict_types=1);

namespace App\\Models;

final class Invoice
{
    public function __construct(
        private readonly string $customer,
        private array $items = [],
    ) {}

    public function add(string $name, float $price): static
    {
        $this->items[] = ['name' => $name, 'price' => $price];
        return $this;
    }

    public function total(): float
    {
        return array_sum(array_column($this->items, 'price'));
    }
}

$invoice = (new Invoice('ACME'))->add('Hosting', 49.0)->add('Domain', 12.5);
echo "Total: {$invoice->total()}\\n";`,
};
