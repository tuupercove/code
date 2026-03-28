// apps/web/src/lib/api.ts
import { treaty } from "@elysiajs/eden";
import type { App } from "@repo/api/src/index";

export const api = treaty<App>("localhost:3001");

// Usage:
const { data } = await api.index.get();