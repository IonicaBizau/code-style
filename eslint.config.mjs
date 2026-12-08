import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import jsdoc from "eslint-plugin-jsdoc";
import globals from "globals";

export default [
    js.configs.recommended,
    jsdoc.configs["flat/recommended"],
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node,
                ...globals.browser,
                ...globals.commonjs,
                Bloggify: "readonly"
            }
        },
        plugins: {
            "@stylistic": stylistic,
            jsdoc: jsdoc
        },
        rules: {
            // JSDoc rules
            "no-case-declarations": "off",
            "jsdoc/check-alignment": "error",
            "jsdoc/check-indentation": "off",
            "jsdoc/multiline-blocks": ["error", { "noZeroLineText": true }],
            "jsdoc/no-undefined-types": "off",
            "jsdoc/reject-function-type": "off",

            // Layout rules
            "@stylistic/semi": ["error", "always"],
            "one-var": ["error", "never"],
            "@stylistic/indent": ["error", 4, { "SwitchCase": 1 }],
            "@stylistic/comma-spacing": ["error", { "before": false, "after": true }],
            "@stylistic/comma-style": ["error", "last"],
            "@stylistic/object-curly-spacing": ["error", "always"],
            "@stylistic/key-spacing": ["error", { "beforeColon": false, "afterColon": true }],
            "no-console": "off",
            "no-useless-assignment": "off"
        }
    }
];
