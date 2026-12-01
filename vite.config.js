import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isProd = mode === "production";

  // Base path comes from VITE_APP_URL so the same code can be served from a
  // sub-path (e.g. GitHub Pages /repo-name/). Defaults to "/".
  const getBasePath = () => {
    if (!env.VITE_APP_URL) return "/";
    try {
      const { pathname } = new URL(env.VITE_APP_URL);
      return pathname.endsWith("/") ? pathname : `${pathname}/`;
    } catch {
      return "/";
    }
  };

  return {
    base: getBasePath(),
    plugins: [react()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@data": path.resolve(__dirname, "./src/data"),
        "@styles": path.resolve(__dirname, "./src/styles"),
        "@utils": path.resolve(__dirname, "./src/utils"),
      },
    },

    server: { port: 5173 },
    preview: { port: 4173 },

    build: {
      target: "es2020",
      sourcemap: !isProd,
      rollupOptions: {
        output: {
          // Keep rarely-changing vendor code in its own long-cached chunks.
          manualChunks(id) {
            if (!id.includes("node_modules")) return undefined;
            if (id.includes("/react-icons/")) return "vendor-icons";
            if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("/scheduler/")) {
              return "vendor-react";
            }
            return "vendor-misc";
          },
        },
      },
    },
  };
});
