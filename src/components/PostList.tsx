import Link from "next/link";
import { formatDate, type Post } from "@/lib/blog";

/** Blog entries: date, title, summary. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link
            href={`/blog/${post.slug}`}
            className="group grid gap-x-6 gap-y-2 py-7 sm:grid-cols-[136px_1fr]"
          >
            <time dateTime={post.date} className="text-sm leading-7 text-ink-3">
              {formatDate(post.date)}
            </time>
            <div>
              <h3 className="text-xl leading-7">
                <span className="link">{post.title}</span>
              </h3>
              <p className="mt-2 max-w-[60ch] text-ink-2">{post.excerpt}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
