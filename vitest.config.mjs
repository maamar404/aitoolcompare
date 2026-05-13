import { defineConfig } from "vitest/config";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: "@/data", replacement: path.resolve(__dirname, "./data") },
      { find: "@/content", replacement: path.resolve(__dirname, "./content") },
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
  },
  test: {
    environment: "node",
    setupFiles: ["./vitest.setup.ts"],
  },
});
