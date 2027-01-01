import Link from "next/link";
import { formatDate, type Post } from "@/lib/blog";

/** Blog entries: date, title, summary. */
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group row"
          >
            <time dateTime={post.date} className="text-sm text-ink-3">
              {formatDate(post.date)}
            </time>
            <div>
              <h3 className="text-xl leading-7">
                <span className="link">{post.title}</span>
              </h3>
              <p className="mt-1 max-w-[60ch] text-ink-2">{post.excerpt}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
