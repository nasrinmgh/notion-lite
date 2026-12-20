import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["vite.svg"],
      manifest: {
        id: "/",
        name: "Notion Lite",
        short_name: "Notion Lite",
        description: "Simple notes, checklists and deadlines.",
        theme_color: "#4f46e5",
        background_color: "#f8f7f4",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "pwa-maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
        screenshots: [
          {
            src: "screenshot-wide.png",
            sizes: "2560x1440",
            type: "image/png",
            form_factor: "wide",
            label: "Notes board on desktop",
          },
          {
            src: "screenshot-mobile.png",
            sizes: "1080x1792",
            type: "image/png",
            label: "Notes on mobile",
          },
        ],
      },
    }),
  ],
});
