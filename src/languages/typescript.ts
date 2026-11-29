import type { LanguageDefinition } from "../core/types";
import { javascript } from "./javascript";
import { annotation, words } from "./common";

export const typescript: LanguageDefinition = {
  id: "typescript",
  name: "TypeScript",
  extension: "ts",
  rules: [annotation, ...javascript.rules],
  keywords: [
    ...javascript.keywords!,
    ...words(`
      abstract as asserts declare enum implements infer interface is keyof module
      namespace override private protected public readonly satisfies type unique
    `),
  ],
  constants: javascript.constants,
  types: words("string number boolean any unknown never void object bigint symbol Record Partial Readonly Pick Omit"),
  builtins: javascript.builtins,
  capitalizedAsType: true,
  sample: `interface User {
  id: number;
  name: string;
  email?: string;
}

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export async function fetchUser(id: number): Promise<Result<User>> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) return { ok: false, error: res.statusText };
  return { ok: true, value: (await res.json()) as User };
}

const users = new Map<number, User>();
fetchUser(42).then((r) => r.ok && users.set(r.value.id, r.value));`,
};
