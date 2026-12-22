import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

/**
 * Automatically syncs ./Ahmed_Ibrahim_Resume.pdf from the repository root
 * into ./public/Ahmed_Ibrahim_Resume.pdf on dev startup, file save, and build.
 * This lets you drop a new resume PDF directly into the project root folder.
 */
function syncRootResumePlugin(): Plugin {
  const rootPdf = path.resolve(__dirname, "Ahmed_Ibrahim_Resume.pdf");
  const publicDir = path.resolve(__dirname, "public");
  const publicPdf = path.resolve(publicDir, "Ahmed_Ibrahim_Resume.pdf");

  const syncResume = () => {
    try {
      if (!fs.existsSync(rootPdf)) return;
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }
      const rootStat = fs.statSync(rootPdf);
      const needsSync =
        !fs.existsSync(publicPdf) ||
        rootStat.size !== fs.statSync(publicPdf).size ||
        Math.abs(rootStat.mtimeMs - fs.statSync(publicPdf).mtimeMs) > 500;

      if (needsSync) {
        fs.copyFileSync(rootPdf, publicPdf);
        console.log("[sync-root-resume] Synced root Ahmed_Ibrahim_Resume.pdf -> public/Ahmed_Ibrahim_Resume.pdf");
      }
    } catch (err) {
      console.warn("[sync-root-resume] Could not sync root resume PDF:", err);
    }
  };

  return {
    name: "sync-root-resume",
    buildStart() {
      syncResume();
    },
    configureServer(server) {
      syncResume();
      server.watcher.add(rootPdf);
      server.watcher.on("add", (file) => {
        if (path.resolve(file) === rootPdf) syncResume();
      });
      server.watcher.on("change", (file) => {
        if (path.resolve(file) === rootPdf) syncResume();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), syncRootResumePlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
