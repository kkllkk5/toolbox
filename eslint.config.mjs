import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const relativeModuleImport = {
  regex: "^\\.{1,2}/(?:[^/]+/)*modules(?:/|$)",
  message:
    "モジュール境界を越える場合は @/modules の公開入口を使ってください。",
};

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ["src/{app,modules}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            relativeModuleImport,
            {
              regex: "^@/modules/(?![^/]+/[^/]+(?:/server)?$)",
              message:
                "モジュールの機能ディレクトリ、または server 公開入口を参照してください。",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/{components,shared}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            relativeModuleImport,
            {
              regex: "^@/modules(?:/|$)",
              message: "汎用 UI と共通処理から機能モジュールを参照できません。",
            },
          ],
        },
      ],
    },
  },
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
