import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Emscripten-generated FFmpeg core — copied from @ffmpeg/core by
    // `npm run copy-ffmpeg`.  Not authored code; linting it produces
    // hundreds of false-positive warnings/errors.
    "public/ffmpeg/**",
  ]),
]);

export default eslintConfig;
