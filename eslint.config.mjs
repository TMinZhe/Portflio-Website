import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // R3F scenes mutate three.js objects inside useFrame by design; the React
    // Compiler's immutability rule cannot model that. Scoped to the avatar lab.
    files: ["components/lab/**/*.tsx"],
    rules: { "react-hooks/immutability": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".agents/**",
    ".claude/**",
    // Vendored, minified third-party decoder (Basis Universal); not our code.
    "public/lab/basis/**",
  ]),
]);

export default eslintConfig;
