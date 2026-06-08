import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/6-react-ecommerce-product-page/",
  plugins: [react()],
});
