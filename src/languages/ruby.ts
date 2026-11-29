import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const ruby: LanguageDefinition = {
  id: "ruby",
  name: "Ruby",
  extension: "rb",
  rules: [
    rules.whitespace,
    { pattern: /^=begin[\s\S]*?(?:^=end|$(?![\s\S]))/m, type: "comment" },
    rules.lineComment("#"),
    rules.doubleQuoted,
    rules.singleQuoted,
    { pattern: /:[A-Za-z_]\w*[?!]?|[A-Za-z_]\w*:(?!:)/, type: "constant" },
    { pattern: /@@?[A-Za-z_]\w*|\$[A-Za-z_]\w*/, type: "property" },
    rules.number,
    { pattern: /[A-Za-z_]\w*[?!]?/, type: "identifier" },
    { pattern: /=>|->|<=>|\.\.\.?|::|&\.|\*\*|[+\-*/%=<>!&|^~?]+/, type: "operator" },
    { pattern: /[{}()[\];,.:]/, type: "punctuation" },
  ],
  keywords: words(`
    alias and begin break case class def defined? do else elsif end ensure for if in
    module next not or redo rescue retry return super then undef unless until when
    while yield private protected public attr_reader attr_writer attr_accessor
    require require_relative include extend raise lambda proc
  `),
  constants: words("true false nil self __method__"),
  builtins: words("puts print p pp format loop"),
  capitalizedAsType: true,
  sample: `require "json"

class Library
  include Enumerable

  Book = Struct.new(:title, :author, :year)

  def initialize
    @books = []
  end

  def add(title:, author:, year:)
    @books << Book.new(title, author, year)
    self
  end

  def each(&block) = @books.each(&block)
end

library = Library.new
  .add(title: "Dune", author: "Frank Herbert", year: 1965)
  .add(title: "Neuromancer", author: "William Gibson", year: 1984)

classics = library.select { |b| b.year < 1980 }.map(&:title)
puts "Classics: #{classics.join(', ')}"
puts library.map(&:to_h).to_json`,
};
