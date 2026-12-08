import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// One site, five pages: the main room at "/" and one folder per room.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        food: resolve(__dirname, "food/index.html"),
        games: resolve(__dirname, "games/index.html"),
        futbol: resolve(__dirname, "futbol/index.html"),
        holidays: resolve(__dirname, "holidays/index.html"),
      },
    },
  },
});
