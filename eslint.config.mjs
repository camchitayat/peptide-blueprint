import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      ".tools/**",
      "node_modules/**",
      "next-env.d.ts",
      "pnpm-lock.yaml",
    ],
  },
  ...nextVitals,
  ...nextTypescript,
];

export default eslintConfig;
