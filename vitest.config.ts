import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/app/**/*.test.{ts,tsx}"],
  },
});
