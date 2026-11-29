/** Anything that can be stored in a registry must have a unique id and a display name. */
export interface Registrable {
  readonly id: string;
  readonly name: string;
}

/**
 * A minimal, ordered, typed registry.
 * Languages, themes, frames and backgrounds all use it, so adding a new one
 * is a matter of writing a definition file and calling `register`.
 */
export class Registry<T extends Registrable> {
  private readonly items = new Map<string, T>();

  constructor(private readonly kind: string) {}

  register(item: T): this {
    if (this.items.has(item.id)) {
      throw new Error(`${this.kind} "${item.id}" is already registered`);
    }
    this.items.set(item.id, item);
    return this;
  }

  get(id: string): T {
    const item = this.items.get(id);
    if (!item) throw new Error(`Unknown ${this.kind}: "${id}"`);
    return item;
  }

  find(id: string): T | undefined {
    return this.items.get(id);
  }

  has(id: string): boolean {
    return this.items.has(id);
  }

  all(): T[] {
    return [...this.items.values()];
  }

  first(): T {
    const item = this.items.values().next().value;
    if (!item) throw new Error(`No ${this.kind} registered`);
    return item;
  }
}
