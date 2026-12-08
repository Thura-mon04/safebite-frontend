import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // devtools: {
  //   // Remove this `apply` property to enable devtools for build as well
  //   apply: 'serve',
  // },
  plugins: [
    // TanStack Router (file-based routing, decision D7) must run before
    // @vitejs/plugin-react — official TanStack Router setup.
    tanstackRouter({
      target: "react",
    }),
    tailwindcss(),
    react(),
  ],
});
