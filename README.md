# wist-light-web

灯塔运维控制台（`wist-light` 套件）：只读展示 vantage 信息、控制面状态；不承载对外探测 API。

- 设计文档：`dayu-sec/wist-design` → `doc/design/center/exposure-reachability-lighthouse.md`
- 配套仓库：`wist-light-ctrl`（控制面）、`wist-light-stack`（部署栈）

## 构建 / 检查

```bash
npm install
npm run build
npm test
```

开发态 `npm run dev`：默认代理 `/api`、`/healthz` 到 `http://127.0.0.1:19500`（`VITE_CONSOLE_API_TARGET` 可改）。
