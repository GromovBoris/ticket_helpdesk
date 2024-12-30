// TODO: move to flat format
import { FlatCompat } from "@eslint/eslintrc";
import { fileURLToPath } from "url";

const compat = new FlatCompat({
  baseDirectory: fileURLToPath(new URL(".", import.meta.url)),
});

export default [
  ...compat.config({
    extends: [
      "next/core-web-vitals",
      "plugin:prettier/recommended",
      "plugin:tailwindcss/recommended",
      "plugin:perfectionist/recommended-natural-legacy",
    ],
    rules: {
      "perfectionist/sort-objects": "off",
      "perfectionist/sort-union-types": "off",
      "perfectionist/sort-enums": "off",
    },
  }),
];
