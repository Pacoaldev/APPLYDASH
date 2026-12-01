import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// Next 16 ships flat configs; FlatCompat + eslintrc presets break under ESLint 9.
const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "extension/**", "public/**"],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default eslintConfig;
