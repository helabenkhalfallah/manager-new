import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuration Vite : 2 environnements (prod="/" et dev="/dev/")
// NOTE: En dev, le serveur Express (port 3000) gère l'auth SSO et les proxies API
export default defineConfig(({ mode }) => ({
    plugins: [react()],
    base: mode === "development" ? "/" : "/",
    server: {
        host: "127.0.0.1",
        port: 5173,
        // Pas de proxy ici - géré par le serveur Express sur le port 3000
    },
    build: {
        outDir: "dist",
        sourcemap: true,
    },
    resolve: {
        alias: {
            "@": "/src",
        },
    },
}));
