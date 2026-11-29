import type { LanguageDefinition } from "../core/types";
import { annotation, cFamily, rules, tripleQuoted, words } from "./common";

export const kotlin: LanguageDefinition = {
  id: "kotlin",
  name: "Kotlin",
  extension: "kt",
  rules: cFamily({
    before: [annotation],
    strings: [tripleQuoted('"'), rules.doubleQuoted, rules.singleQuoted],
  }),
  keywords: words(`
    abstract as break by catch class companion const constructor continue crossinline
    data do else enum expect actual external final finally for fun get if import in
    infix init inline inner interface internal is lateinit noinline object open
    operator out override package private protected public reified return sealed set
    super suspend tailrec this throw try typealias val var vararg when where while
  `),
  constants: words("true false null it"),
  types: words("Int Long Short Byte Double Float Boolean Char String Unit Any Nothing List Map Set"),
  builtins: words("println print listOf mutableListOf mapOf setOf require check lazy also apply let run with"),
  capitalizedAsType: true,
  sample: `data class Task(val title: String, val done: Boolean = false)

sealed interface Event {
    data class Added(val task: Task) : Event
    data object Cleared : Event
}

class TodoList {
    private val tasks = mutableListOf<Task>()

    fun handle(event: Event) = when (event) {
        is Event.Added -> tasks += event.task
        Event.Cleared -> tasks.removeAll { it.done }
    }

    val pending: Int get() = tasks.count { !it.done }
}

fun main() {
    val list = TodoList()
    list.handle(Event.Added(Task("Write code")))
    list.handle(Event.Added(Task("Ship it", done = true)))
    println("Pending: \${list.pending}")
}`,
};
