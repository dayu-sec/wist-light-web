import { defineConfig, type ProxyOptions } from 'vite'
import react from '@vitejs/plugin-react'

// 开发态把管理面代理到 `wist-light-ctrl`；容器里由 nginx 做同样的反代（见 nginx.conf）。
const apiTarget = process.env.VITE_CONSOLE_API_TARGET ?? 'http://127.0.0.1:19500'
const port = Number(process.env.VITE_CONSOLE_DEV_PORT ?? 5177)

const proxy = (target: string): ProxyOptions => ({
  target,
  changeOrigin: true,
  secure: !target.startsWith('https://'),
})

export default defineConfig({
  plugins: [react()],
  // 版本号来自 Dockerfile 的 `ARG APP_VERSION`（`VITE_APP_VERSION`）；本地构建回落 dev。
  define: {
    __APP_VERSION__: JSON.stringify(process.env.VITE_APP_VERSION ?? 'dev'),
  },
  server: {
    port,
    proxy: {
      '/api': proxy(apiTarget),
      '/healthz': proxy(apiTarget),
    },
  },
})
