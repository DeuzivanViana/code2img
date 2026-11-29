import type { LanguageDefinition, LexRule } from "../core/types";
import { rules, words } from "./common";

export const cPreprocessor: LexRule[] = [
  // `#include <header.h>` colors the header as a string.
  { pattern: /(#[ \t]*include)([ \t]*)(<[^>\n]*>)/, groups: ["preprocessor", "plain", "string"] },
  { pattern: /#[ \t]*[A-Za-z_]+/, type: "preprocessor" },
];

export const cKeywords = words(`
  auto break case const continue default do else enum extern for goto if inline
  register restrict return sizeof static struct switch typedef union volatile while
  _Alignas _Alignof _Atomic _Generic _Noreturn _Static_assert _Thread_local
`);

export const cTypes = words(`
  void char short int long float double signed unsigned bool _Bool _Complex
  size_t ssize_t ptrdiff_t intptr_t uintptr_t FILE
  int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t
`);

export const c: LanguageDefinition = {
  id: "c",
  name: "C",
  extension: "c",
  rules: [
    rules.whitespace,
    rules.lineComment("//"),
    rules.blockComment,
    ...cPreprocessor,
    rules.doubleQuoted,
    rules.singleQuoted,
    rules.number,
    rules.identifier,
    { pattern: /->/, type: "operator" },
    rules.operator,
    rules.punctuation,
  ],
  keywords: cKeywords,
  types: cTypes,
  constants: words("NULL true false EOF stdin stdout stderr"),
  builtins: words(`
    printf fprintf sprintf snprintf scanf malloc calloc realloc free memcpy memset
    strlen strcmp strcpy strncpy fopen fclose fread fwrite puts putchar getchar exit
  `),
  sample: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

/* Push a value to the front of the list. */
Node *push(Node *head, int value) {
    Node *node = malloc(sizeof(Node));
    node->value = value;
    node->next = head;
    return node;
}

int main(void) {
    Node *list = NULL;
    for (int i = 0; i < 5; i++) {
        list = push(list, i * 10);
    }
    for (Node *n = list; n != NULL; n = n->next) {
        printf("%d\\n", n->value);
    }
    return 0;
}`,
};
