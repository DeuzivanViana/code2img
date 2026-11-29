import type { LanguageDefinition } from "../core/types";
import { annotation, cFamily, rules, tripleQuoted, words } from "./common";

export const scala: LanguageDefinition = {
  id: "scala",
  name: "Scala",
  extension: "scala",
  rules: cFamily({
    before: [annotation],
    strings: [
      { pattern: /[a-z]*"""[\s\S]*?(?:"""|$)/, type: "string" },
      { pattern: /[sfr]"(?:\\.|[^"\\\n])*"?/, type: "string" },
      tripleQuoted('"'),
      rules.doubleQuoted,
      { pattern: /'(?:\\.|[^'\\\n])'/, type: "string" },
    ],
    operator: /=>|<-|->|::|[+\-*/%=<>!&|^~?:#@]+/,
  }),
  keywords: words(`
    abstract case catch class def do else enum export extends extension final finally
    for forSome given if implicit import lazy match new object override package private
    protected return sealed super then this throw trait try type using val var while
    with yield
  `),
  constants: words("true false null None Nil"),
  types: words("Int Long Double Float Boolean Char String Unit Any Nothing Option List Map Seq Vector"),
  builtins: words("println print Some require"),
  capitalizedAsType: true,
  sample: `sealed trait Shape
case class Circle(radius: Double) extends Shape
case class Rect(width: Double, height: Double) extends Shape

object Geometry:
  def area(shape: Shape): Double = shape match
    case Circle(r)  => math.Pi * r * r
    case Rect(w, h) => w * h

  @main def run(): Unit =
    val shapes = List(Circle(1.5), Rect(2, 3))
    for shape <- shapes do
      println(f"\${shape.toString}%-20s \${area(shape)}%.2f")`,
};
