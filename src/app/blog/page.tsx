import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { PostList } from "@/components/PostList";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from TensAI on building reliable AI systems.",
};

export default async function BlogPage() {
  return (
    <Page>
      <section className="shell split pt-16 pb-[clamp(72px,9vw,128px)] md:pt-24">
        <div>
          <h1 className="title">Blog</h1>
          <p className="lead mt-4 max-w-[28ch]">Notes on building reliable AI systems.</p>
        </div>
        <PostList posts={await getPosts()} />
      </section>
    </Page>
  );
}
