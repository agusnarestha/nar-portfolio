import { getAllPosts, getTagCounts } from "@/utils/blog";
import BlogCard from "@/components/blog/BlogCard";
import TagFilter from "@/components/blog/TagFilter";
import { Metadata } from "next";
import Tape from "@/components/collage/Tape";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read articles about web development, programming, and technology insights from Agus Narestha.",
  openGraph: {
    title: "Blog",
    description:
      "Read articles about web development, programming, and technology insights from Agus Narestha.",
    url: "https://agusnarestha.dev/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Agus Narestha",
    description:
      "Read articles about web development, programming, and technology insights from Agus Narestha.",
  },
  alternates: {
    canonical: "https://agusnarestha.dev/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getTagCounts();

  return (
    <div className="grid-paper min-h-screen w-full">
      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-24 max-[768px]:pt-32 sm:px-8">
        <div className="relative">
          <div className="relative mb-6 inline-block border-2 border-ink bg-sky px-5 py-2 shadow-paper-sm">
            <Tape
              tone="mint"
              rotate={-4}
              className="absolute -top-3 left-6 h-4 w-16"
            />
            <h1 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
              Blog
            </h1>
          </div>

          <p className="mb-8 font-body text-[15px] leading-relaxed text-ink-2 max-[375px]:text-[14px]">
            Explore my thoughts and insights on web development, programming,
            and technology.
          </p>

          <TagFilter tags={tags} totalPosts={posts.length} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
