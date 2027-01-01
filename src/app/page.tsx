import Link from "next/link";
import { preload } from "react-dom";
import { Arrow } from "@/components/Arrow";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { PostList } from "@/components/PostList";
import { ProductCards } from "@/components/ProductCards";
import { Reveal } from "@/components/Reveal";
import { TextRows } from "@/components/TextRows";
import { getPosts } from "@/lib/blog";
import { PRODUCTS } from "@/lib/products";

const STEPS = [
  {
    title: "Find the value",
    body: "Together we find where AI can help your teams most. We will also tell you where you don’t need it.",
  },
  {
    title: "Build it for real",
    body: "We design around your data, your systems and your people, and we test on real work from the start.",
  },
  {
    title: "Bring people with you",
    body: "Good technology still needs people who trust it. We work side by side with your teams to build their skills and confidence.",
  },
  {
    title: "Keep getting better",
    body: "AI moves fast. We keep tuning for quality, speed and cost, so your systems improve as the technology does.",
  },
];

const PRINCIPLES = [
  {
    title: "Start with the whole picture",
    body: "Good AI systems begin with good design. Work out what the model needs to know before you choose the tools.",
    href: "/blog/context-engineering",
    link: "Read about context engineering",
  },
  {
    title: "Keep it simple",
    body: "Start with a single model call. Add a workflow when you know the steps, and an agent only when you don’t.",
    href: "/blog/agents-vs-workflows",
    link: "Read about agents and workflows",
  },
  {
    title: "Build in trust",
    body: "Everyone has access to the same models. The guides and checks you put around them are what make a system dependable.",
    href: "/blog/harness-engineering",
    link: "Read about harness engineering",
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
      <section className="shell flex flex-col md:min-h-[min(calc(100svh-var(--nav-height)),780px)]">
        <div className="grid flex-1 items-center gap-10 py-16 md:grid-cols-[8fr_4fr] md:gap-12 md:py-20">
          <div>
            <h1 className="display rise">
              <span className="md:block">We help enterprises</span>{" "}
              <span className="md:block">unlock the value of AI</span>
            </h1>
            <p className="lead rise mt-6 max-w-[50ch]" style={delay(1)}>
              We are practitioners and builders, pushing the frontier of how AI is
              used and optimised in the real world.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={delay(2)}>
              <Link href="/contact" className="btn btn-solid">
                Talk to us
              </Link>
              <Link href="/products" className="btn btn-outline">
                Explore our products
              </Link>
            </div>
          </div>
          <div className="enso-draw order-first w-[88px] md:order-none md:w-full md:max-w-[320px] md:justify-self-end">
            <div className="enso" />
          </div>
        </div>
        <p className="rise border-t border-line py-5 text-sm text-ink-3" style={delay(3)}>
          Makers of {first}, {second} and {third}
        </p>
      </section>

      <section className="section">
        <div className="shell split">
          <h2 className="heading">Who we are</h2>
          <div className="max-w-[60ch]">
            <p className="statement">
              Our mission is to bring AI innovation to enterprises and make it part of
              how their people work.
            </p>
            <p className="lead mt-6">
              We work with AI ourselves and build our own products with it, so we know
              from experience where it shines and where it falls short.
            </p>
            <p className="lead mt-4">
              We care about outcomes. For us, a project has succeeded when your business
              can see the difference.
            </p>
            <Link href="/about" className="group mt-6 inline-flex items-center gap-2">
              <span className="link">More about TensAI</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading max-w-[14ch]">From first idea to everyday use</h2>
          <TextRows rows={STEPS} numbered />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <div className="mb-10 flex items-baseline justify-between gap-6">
            <h2 className="heading">What we have built</h2>
            <Link href="/products" className="group inline-flex shrink-0 items-center gap-2 text-ink-2">
              <span className="link">All products</span>
              <Arrow />
            </Link>
          </div>
          <ProductCards products={PRODUCTS} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Results</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <Placeholder className="border-t border-line pt-5">
              a customer result: who they are, what changed, and the number that
              shows it
            </Placeholder>
            <Placeholder className="border-t border-line pt-5">
              a quote from a customer, with their name and role
            </Placeholder>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <h2 className="heading">What we have learned along the way</h2>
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
