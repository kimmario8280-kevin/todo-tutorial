import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { configDefaults, defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    // Claude Code worktree(다른 브랜치 사본)의 테스트까지 돌지 않도록 제외
    exclude: [...configDefaults.exclude, ".claude/worktrees/**"],
  },
})
