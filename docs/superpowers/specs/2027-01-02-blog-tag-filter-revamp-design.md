# Blog Tag Filter Revamp — Design (Short)

Date: 2027-01-02
Status: Approved and implemented

## Why

The `/blog` page shows a wall of 35 tag chips for 11 posts. Most tags are
single-use (`#9Router`, `#LiteLLM`, `#n8n`, …) and several overlap on the same
posts (`AI`, `Tools`, `Developer Tools`, `Open Source`, `Productivity`), so the
filter is visual noise and barely narrows anything. The same wall repeats on
every `/blog/tag/*` page. There is also a duplicate tag: `Next.js` and `nextjs`
(a data typo) appear as two separate chips.

## Goal

Make the tag filter a calm one-or-two-row strip that surfaces the tags that
actually group posts, while keeping every tag reachable and every existing
`/blog/tag/*` URL working.

## Non-goals

- No client-side search / instant filtering (option C — may come later).
- No editorial re-taxonomy of posts (option B).
- No removal of single-use tags from posts or tag pages.

## Approaches considered

- **A. Curated row + "More topics" disclosure (chosen)** — show tags with 2+
  posts in a pinned row with counts; one-off tags live behind a native
  `<details>` toggle. No JS, no new deps, preserves all tag URLs.
- **B. Topic groups** — hand-curate ~5 buckets; rejected: manual upkeep, orphans
  existing tag pages.
- **C. Instant search + filter bar** — client component filtering the grid;
  heavier and touches recent perf work.

## Design

1. **Tag data fix (my call):** merge the duplicate by changing the
   `spotify-now-playing-nextjs.mdx` tag `nextjs` → `Next.js`. No other tag
   data changes. (The old `/blog/tag/nextjs` URL stops resolving; acceptable for
   a small personal blog.)
2. **`src/utils/blog.ts`:** add `getTagCounts(): { tag: string; count: number }[]`
   — unique tags, case-insensitive as `getAllTags` does today, each with the
   number of posts that carry it, sorted by count descending then name.
   `getAllTags()` stays for anything that needs a flat list.
3. **New `src/components/blog/TagFilter.tsx`** (server component, no
   `"use client"`): renders the existing butter `PaperSheet` with heading
   "Filter by Tags" and receives `tags`, `totalPosts`, and optional `activeTag`.
   - Pinned row: `All (11)` + every tag with `count >= 2`, shown as
     `#AI (7)`. Active chip (`All` when no `activeTag`, otherwise the matching
     tag) keeps the `bg-highlight` style.
   - Below it: native `<details>` with summary `+ N more topics` listing the
     remaining tags (count 1) as the same chips, collapsed by default.
   - Keeps the existing collage styling: `border-2 border-ink`, `font-mono`,
     `shadow-paper-sm`, `hover:-translate-y-0.5`, `bg-sheet hover:bg-butter`.
4. **Update `src/app/blog/page.tsx`** to use `TagFilter` (replaces the inline
   chip wall).
5. **Update `src/app/blog/tag/[tag]/page.tsx`** to use the same `TagFilter`
   with `activeTag={canonicalTag}` (replaces the repeated "All Tags" wall),
   keeping the back link and heading.
