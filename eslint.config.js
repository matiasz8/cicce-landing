import next from "eslint-config-next";
import tailwindcss from "eslint-plugin-tailwindcss";

export default [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "dist/**",
      "*.config.js",
      "*.config.mjs",
      ".husky/**",
      "public/**",
      "pnpm-lock.yaml",
    ],
  },
  ...next,
  {
    plugins: {
      tailwindcss,
    },
    rules: {
      "tailwindcss/no-custom-classname": "off",
      "@next/next/no-img-element": "off",
    },
  },
];
