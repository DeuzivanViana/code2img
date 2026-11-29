import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build:single` produces one self-contained dist-single/index.html.
// `base: "./"` makes every asset URL relative, so the build works on GitHub
// Pages under /<repo>/ (whatever the repo's casing) and from any other folder.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: mode === "single" ? [viteSingleFile()] : [],
  build: {
    outDir: mode === "single" ? "dist-single" : "dist",
  },
}));
