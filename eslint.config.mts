import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        ignores: ["node_modules/**", "dist/**", "coverage/**"],
    },

    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

        extends: [js.configs.recommended],

        languageOptions: {
            globals: globals.node,
            ecmaVersion: "latest",
            sourceType: "module",
        },
    },

    ...tseslint.configs.recommended,

    {
        files: ["**/*.{ts,mts,cts}"],

        plugins: {
            prettier: prettierPlugin,
        },

        rules: {
            ...prettierConfig.rules,

            "@typescript-eslint/no-unused-vars": "warn",

            "no-console": "warn",

            semi: ["error", "always"],

            quotes: ["error", "double"],

            "prettier/prettier": "error",
        },
    },
]);
