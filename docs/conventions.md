# Conventions

- TypeScript strict mode is mandatory.
- Business/domain logic belongs in reusable server modules, not UI components.
- Use `@/` imports for `src` paths.
- Validate external input at the boundary with Zod.
- Keep database access behind server-side modules.
- Never trust client-calculated inventory, payment success, tenant IDs, or permissions.
- Prefer small focused modules over large files.
