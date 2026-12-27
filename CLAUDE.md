# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Use pnpm.

- `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`
- `pnpm typecheck`: use this script, not bare `tsc`. It runs `next typegen` first, which generates the global `LayoutProps<"/...">` type used by the layouts, and the compiler binary is `tsc6`.

There is no test runner. Lint, typecheck and build are the checks.

## Architecture

A fully static, one-page marketing site for an accounting firm in Sofia, in Bulgarian (`/`) and English (`/en`).

- **Two root layouts.** `app/(bg)` and `app/(en)/en` are separate route groups with no shared `app/layout.tsx`. Both wrap `components/shell.tsx`, which owns `<html lang>`, the font, the skip link and the stylesheet. This is why 404s go through `app/global-not-found.tsx` and `experimental.globalNotFound`.
- **One page component.** Both routes render `components/site.tsx` with a `locale` prop. All page copy lives in `lib/content.ts`; `en` is typed as `typeof bg`, so change both languages together. The 404 page has its own inline copy.
- **Chapter ids do three jobs.** The `chapters` array in `site.tsx` (`services`, `questions`, `meeting`) supplies content keys, section anchors and table of contents entries, so renaming one means changing all of them.
- **`lib/company.ts` gates indexing.** Any `null` field renders a highlighted placeholder and makes `isReady` false, which sets `noindex` and empties the sitemap. `robots.ts` still allows crawling on purpose, so crawlers can read the `noindex` tag. Never fill a `null` with an invented value.
- **Two locales are assumed** in the language link in `site.tsx`, the hreflang maps in `lib/metadata.ts` and `app/sitemap.ts`, and the per-locale fields in `lib/company.ts`.

## Design and copy

- `app/site.css` is the only stylesheet. The page is a bound ledger (spine, spreads, leaves, gilt gutter, colophon), with no motion by design. It collapses to one column at 900px.
- The firm's name is Вълеви (with ъ, never Валеви) in Bulgarian and Valevi in English.
- No em or en dashes in copy, in either language. Use a comma, full stop or plain hyphen.
- `demo/` holds early static HTML mockups. It is not part of the app and ESLint ignores it.
