import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativa: funciona em domínio próprio e também em usuario.github.io/repositorio
export default defineConfig({ base: "./", plugins: [react()] });
