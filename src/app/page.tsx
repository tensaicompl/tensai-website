import Link from "next/link";
import { preload } from "react-dom";
import { Arrow } from "@/components/Arrow";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { PostList } from "@/components/PostList";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { getPosts } from "@/lib/blog";
import { PRODUCTS } from "@/lib/products";

const PRINCIPLES = [
  {
    title: "Whole before parts",
    body: "Building AI properly is an architecture problem. Architecture comes before implementation, and context comes before tooling.",
    href: "/blog/context-engineering",
    link: "On context engineering",
  },
  {
    title: "The simplest thing that works",
    body: "Start with a single model call. Add a workflow when the steps are known, and an agent only when they cannot be.",
    href: "/blog/agents-vs-workflows",
    link: "On agents and workflows",
  },
  {
    title: "The harness is the product",
    body: "Every team can use the same models. What makes a system reliable is the guides and checks built around them.",
    href: "/blog/harness-engineering",
    link: "On harness engineering",
  },
];

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default async function Home() {
  // Browsers fetch CSS mask images in CORS mode, so the preload has to match.
  preload("/brand/enso.webp", {
    as: "image",
    fetchPriority: "high",
    crossOrigin: "anonymous",
  });
  const posts = await getPosts();
  const [first, second, third] = PRODUCTS.map((product) => (
    <Link
      key={product.slug}
      href={`/products/${product.slug}`}
      className="link-underlined whitespace-nowrap"
    >
      {product.name}
    </Link>
  ));

  return (
    <Page>
      <section className="shell grid items-center gap-12 pt-16 pb-20 md:grid-cols-[8fr_4fr] md:pt-28 md:pb-32">
        <div>
          <h1 className="title rise">
            <span className="block">TensAI is an AI startup.</span>{" "}
            <span className="block max-w-[24ch]">
              We made {first}, {second} and {third}.
            </span>
          </h1>
          <p className="lead rise mt-6 max-w-[52ch]" style={delay(1)}>
            We build our own AI products, and we write about what it takes to make
            them reliable.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(2)}>
            <Link href="/products" className="btn btn-solid">
              See the products
            </Link>
            <Link href="/blog" className="btn btn-outline">
              Read the blog
            </Link>
          </div>
        </div>
        <div className="enso-draw order-first w-[104px] md:order-none md:w-full md:max-w-[300px] md:justify-self-end">
          <div className="enso" />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Products</h2>
          <ProductList products={PRODUCTS} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <h2 className="heading">How we think about building AI</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.title} index={i} className="flex flex-col items-start">
                <h3 className="text-lg">{principle.title}</h3>
                <p className="mt-2 mb-4 text-ink-2">{principle.body}</p>
                <Link href={principle.href} className="link-underlined mt-auto text-[15px]">
                  {principle.link}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <div>
            <h2 className="heading">From the blog</h2>
            <Link href="/blog" className="group mt-3 inline-flex items-center gap-2 text-ink-2">
              <span className="link">All posts</span>
              <Arrow />
            </Link>
          </div>
          <PostList posts={posts.slice(0, 3)} />
        </div>
      </section>

      <ContactBand />
    </Page>
  );
}
