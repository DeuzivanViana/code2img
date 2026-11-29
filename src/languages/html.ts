import type { LanguageDefinition } from "../core/types";

export const html: LanguageDefinition = {
  id: "html",
  name: "HTML",
  extension: "html",
  rules: [
    { pattern: /\s+/, type: "plain" },
    { pattern: /<!--[\s\S]*?(?:-->|$)/, type: "comment" },
    { pattern: /<![A-Za-z][^>]*>?/, type: "preprocessor" },
    { pattern: /(<\/?)([A-Za-z][\w:-]*)/, groups: ["punctuation", "keyword"] },
    { pattern: /\/?>/, type: "punctuation" },
    // Attributes are only recognised before `=`, or as bare words inside a tag
    // (approximated by "followed by more attributes or the end of the tag").
    { pattern: /[A-Za-z_:@][\w:.@-]*(?=\s*=)/, type: "property" },
    { pattern: /(=)(\s*)("[^"]*"?|'[^']*'?)/, groups: ["operator", "plain", "string"] },
    { pattern: /&(?:#\d+|#x[\da-fA-F]+|\w+);/, type: "constant" },
    // Text content: everything up to the next tag or entity stays plain.
    { pattern: /[^<&\s]+/, type: "plain" },
  ],
  sample: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Portfolio</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <!-- Hero section -->
    <header class="hero">
      <h1>Hi, I&apos;m Ada</h1>
      <p>I build fast, accessible websites.</p>
      <a href="#projects" class="button">See my work &rarr;</a>
    </header>

    <main id="projects">
      <article class="card" data-tag="web">
        <img src="shot.png" alt="Screenshot" loading="lazy" />
        <h2>Weather App</h2>
      </article>
    </main>

    <script type="module" src="main.js"></script>
  </body>
</html>`,
};
