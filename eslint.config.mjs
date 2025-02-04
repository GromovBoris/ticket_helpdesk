// TODO: move to flat format
import { FlatCompat } from "@eslint/eslintrc";
import { fileURLToPath } from "url";

const compat = new FlatCompat({
  baseDirectory: fileURLToPath(new URL(".", import.meta.url)),
});

const config = [
  ...compat.config({
    extends: [
      "next/core-web-vitals",
      "plugin:@typescript-eslint/recommended",
      "plugin:prettier/recommended",
      "plugin:tailwindcss/recommended",
      "plugin:perfectionist/recommended-natural-legacy",
    ],
    rules: {
      "perfectionist/sort-objects": "off",
      "perfectionist/sort-union-types": "off",
      "perfectionist/sort-enums": "off",
      "no-console": ["error", { allow: ["warn", "error"] }],
      // "@typescript-eslint/no-unused-vars": [
      //   "error",
      //   { vars: "all", args: "after-used", ignoreRestSiblings: true },
      // ],
      "@typescript-eslint/no-var-requires": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "react/jsx-no-undef": "error",
      "react/prop-types": "off",
      "react/no-unused-prop-types": "warn",
    },
  }),
];

export default config;
