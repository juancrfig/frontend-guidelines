import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const catalogDir = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const registryDir = fileURLToPath(new URL("../registry", import.meta.url));

export default defineConfig({
  // Config lives here but is run from the repo root, where package.json and
  // node_modules are. Pin the app root so it does not follow the cwd.
  root: catalogDir,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Vendored components import "@/lib/utils" and "@/lib/ease" (the shadcn
      // convention). Aliasing "@" at registry/ is what lets those files stay
      // byte-identical to upstream instead of having their imports rewritten.
      "@": registryDir,
    },
  },
  server: {
    // registry/ sits outside the app root, so Vite must be allowed to read it.
    fs: { allow: [repoRoot] },
  },
});
