import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const r: LanguageDefinition = {
  id: "r",
  name: "R",
  extension: "R",
  rules: [
    rules.whitespace,
    rules.lineComment("#"),
    rules.doubleQuoted,
    rules.singleQuoted,
    { pattern: /`[^`\n]*`?/, type: "property" },
    { pattern: /0[xX][\da-fA-F]+L?|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[Li]?/, type: "number" },
    { pattern: /[A-Za-z.][\w.]*/, type: "identifier" },
    { pattern: /<<-|->>|<-|->|%>%|\|>|%[^%\n]*%|==|!=|<=|>=|&&|\|\||[+\-*/^=<>!&|~$@:?]/, type: "operator" },
    { pattern: /[{}()[\];,]/, type: "punctuation" },
  ],
  keywords: words("if else for while repeat break next return function in"),
  constants: words("TRUE FALSE NULL NA NA_integer_ NA_real_ NA_character_ Inf NaN T F"),
  builtins: words(`
    c list vector library require print cat paste paste0 length data.frame matrix
    mean median sd sum nrow ncol head tail apply sapply lapply seq rep summary
  `),
  sample: `library(dplyr)
library(ggplot2)

# Average fuel efficiency by number of cylinders
summary_tbl <- mtcars |>
  group_by(cyl) |>
  summarise(
    mpg_mean = mean(mpg),
    mpg_sd   = sd(mpg),
    n        = n()
  ) |>
  arrange(desc(mpg_mean))

print(summary_tbl)

ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  geom_smooth(method = "lm", se = FALSE) +
  labs(title = "Weight vs. MPG", colour = "Cylinders")`,
};
