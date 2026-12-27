import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Page } from "./Page";

/** Renders content/<file>.mdx with its frontmatter title as the heading. */
export async function LegalPage({ file }: { file: "privacy" | "terms" }) {
  const source = await fs.readFile(
    path.join(process.cwd(), "content", `${file}.mdx`),
    "utf-8"
  );
  const { content, data } = matter(source);

  return (
    <Page>
      <article className="mx-auto w-full max-w-[728px] px-6 pt-16 pb-[clamp(72px,9vw,128px)] md:pt-24">
        <h1 className="title">{data.title}</h1>
        <div className="prose mt-10">
          <MDXRemote source={content} />
        </div>
      </article>
    </Page>
  );
}
