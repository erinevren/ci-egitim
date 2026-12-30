import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist/"]),
  js.configs.recommended,
  { languageOptions: { globals: { document: "readonly" } } },
]);
