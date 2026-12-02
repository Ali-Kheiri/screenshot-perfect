<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The app is a design board: `/` shows every screen inside `Phone` frames and `/style-guide` documents the look. Why: the deliverable is reviewable screens, not a navigable app.
- Shared pieces live in `src/components/board/kit.tsx`; screens live in `src/components/board/screens-*.tsx` and are composed from the kit. Why: the style guide and the screens must render the same components.
- What a class type offers (entry cards, leaderboard groups, activity kinds, submission subtypes) comes only from `src/lib/class-rules.ts`, covered by `src/test/class-rules.test.ts`. Why: one place decides Hifz vs other behaviour.
- All UI is Persian and RTL (`<html lang="fa" dir="rtl">`); show numbers through `fa()` from the kit. Why: digits must be Persian everywhere.
- Colours, gradients and shadows are tokens in `src/styles.css`; components never use raw colour utilities. Why: the palette is documented from the same tokens.
