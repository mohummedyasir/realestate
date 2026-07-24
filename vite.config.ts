import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base is set for GitHub Pages project site: https://<user>.github.io/realestate/
export default defineConfig({
  base: process.env.GITHUB_PAGES === "true" ? "/realestate/" : "/",
  plugins: [react()],
});
