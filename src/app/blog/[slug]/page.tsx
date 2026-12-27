import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Page } from "@/components/Page";
import { PostList } from "@/components/PostList";
import { formatDate, getPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      siteName: "TensAI",
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: "/opengraph-image.png",
    },
  };
}

const components = {
  Callout: ({ title, children }: { title: string; children: React.ReactNode }) => (
    <aside className="callout">
      <p className="font-medium text-ink">{title}</p>
      {children}
    </aside>
  ),
  table: (props: React.ComponentProps<"table">) => (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  ),
  pre: (props: React.ComponentProps<"pre">) => <pre tabIndex={0} {...props} />,
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const post = posts[index];
  const more = [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 2);

  return (
    <Page key={slug}>
      <article className="mx-auto w-full max-w-[728px] px-6 pt-16 pb-[clamp(72px,9vw,128px)] md:pt-24">
        <p className="text-sm text-ink-3">
          <Link href="/blog" className="link-underlined">
            Blog
          </Link>
          <span className="mx-3">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span>{post.minutes} min read</span>
        </p>
        <h1 className="title mt-5">{post.title}</h1>
        <p className="lead mt-5">{post.excerpt}</p>
        <div className="prose mt-12 border-t border-line pt-12">
          <MDXRemote
            source={post.content}
            components={components}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
      </article>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Keep reading</h2>
          <PostList posts={more} />
        </div>
      </section>
    </Page>
  );
}
