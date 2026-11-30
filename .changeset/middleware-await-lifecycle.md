---
"@gasket/plugin-middleware": patch
---

Wait for the `middleware` lifecycle in the `express` and `fastify` hooks, so plugins timed after this one register routes behind lifecycle middleware
