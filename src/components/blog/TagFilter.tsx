import Link from "next/link";
import PaperSheet from "@/components/collage/PaperSheet";
import type { TagCount } from "@/utils/blog";

interface TagFilterProps {
  tags: TagCount[];
  totalPosts: number;
  activeTag?: string;
}

const chipClass =
  "inline-flex items-center gap-1.5 border-2 border-ink px-3 py-1.5 font-mono text-xs font-medium uppercase text-ink shadow-paper-sm transition-all duration-150 hover:-translate-y-0.5";

function Chip({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${chipClass} ${
        active ? "bg-highlight" : "bg-sheet hover:bg-butter"
      }`}
    >
      <span>{label}</span>
      <span className="text-ink-2">({count})</span>
    </Link>
  );
}

export default function TagFilter({
  tags,
  totalPosts,
  activeTag,
}: TagFilterProps) {
  const pinned = tags.filter((t) => t.count >= 2);
  const more = tags.filter((t) => t.count < 2);
  const activeKey = activeTag?.toLowerCase();
  const activeInMore =
    activeKey !== undefined &&
    more.some((t) => t.tag.toLowerCase() === activeKey);

  return (
    <PaperSheet tone="butter" className="mb-12 p-5">
      <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-ink">
        Filter by Tags
      </h2>

      <div className="flex flex-wrap gap-2">
        <Chip
          href="/blog"
          label="All"
          count={totalPosts}
          active={!activeKey}
        />
        {pinned.map(({ tag, count }) => (
          <Chip
            key={tag}
            href={`/blog/tag/${tag}`}
            label={`#${tag}`}
            count={count}
            active={activeKey === tag.toLowerCase()}
          />
        ))}
      </div>

      {more.length > 0 && (
        <details open={activeInMore} className="mt-3">
          <summary
            className={`${chipClass} cursor-pointer select-none list-none bg-sheet hover:bg-butter [&::-webkit-details-marker]:hidden`}
          >
            <span aria-hidden="true">+</span>
            <span>{more.length} more topics</span>
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {more.map(({ tag, count }) => (
              <Chip
                key={tag}
                href={`/blog/tag/${tag}`}
                label={`#${tag}`}
                count={count}
                active={activeKey === tag.toLowerCase()}
              />
            ))}
          </div>
        </details>
      )}
    </PaperSheet>
  );
}
