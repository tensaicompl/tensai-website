import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const DIRECTORY = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 220;

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** YYYY-MM-DD */
  date: string;
  minutes: number;
  content: string;
}

/** Every post in content/blog, newest first. */
export async function getPosts(): Promise<Post[]> {
  const files = (await fs.readdir(DIRECTORY)).filter((file) => file.endsWith(".mdx"));
  const posts = await Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(await fs.readFile(path.join(DIRECTORY, file), "utf-8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        excerpt: data.excerpt,
        date: data.date,
        minutes: Math.ceil(content.split(/\s+/).length / WORDS_PER_MINUTE),
        content,
      };
    })
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
