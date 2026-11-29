import type { LanguageDefinition } from "../core/types";
import { annotation, cFamily, tripleQuoted, words } from "./common";

export const java: LanguageDefinition = {
  id: "java",
  name: "Java",
  extension: "java",
  rules: cFamily({ before: [annotation, tripleQuoted('"')] }),
  keywords: words(`
    abstract assert break case catch class continue default do else enum extends final
    finally for if implements import instanceof interface native new package private
    protected public record return sealed permits static strictfp super switch
    synchronized this throw throws transient try var volatile while yield
  `),
  constants: words("true false null"),
  types: words("boolean byte char short int long float double void"),
  builtins: words("System String Object Math List Map Set ArrayList HashMap Optional"),
  capitalizedAsType: true,
  sample: `import java.util.List;
import java.util.stream.Collectors;

public record Product(String name, double price) {}

public class Store {
    private final List<Product> products;

    public Store(List<Product> products) {
        this.products = products;
    }

    @Override
    public String toString() {
        return products.stream()
            .filter(p -> p.price() > 10.0)
            .map(Product::name)
            .collect(Collectors.joining(", "));
    }

    public static void main(String[] args) {
        var store = new Store(List.of(new Product("Book", 24.9), new Product("Pen", 2.5)));
        System.out.println(store);
    }
}`,
};
