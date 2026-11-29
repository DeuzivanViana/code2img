import type { LanguageDefinition } from "../core/types";
import { annotation, cFamily, rules, tripleQuoted, words } from "./common";

export const dart: LanguageDefinition = {
  id: "dart",
  name: "Dart",
  extension: "dart",
  rules: cFamily({
    before: [annotation],
    strings: [
      tripleQuoted('"'),
      tripleQuoted("'"),
      { pattern: /r"[^"\n]*"?|r'[^'\n]*'?/, type: "string" },
      rules.doubleQuoted,
      rules.singleQuoted,
    ],
  }),
  keywords: words(`
    abstract as assert async await base break case catch class const continue covariant
    default deferred do dynamic else enum export extends extension external factory
    final finally for get hide if implements import in interface is late library mixin
    new on operator part required rethrow return sealed set show static super switch
    sync this throw try typedef var void when while with yield
  `),
  constants: words("true false null"),
  types: words("int double num bool String List Map Set Future Stream Object dynamic Never"),
  builtins: words("print identical"),
  capitalizedAsType: true,
  sample: `import 'package:flutter/material.dart';

class Counter extends StatefulWidget {
  const Counter({super.key, this.step = 1});
  final int step;

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => _count += widget.step),
      child: Text('Clicked $_count times'),
    );
  }
}`,
};
