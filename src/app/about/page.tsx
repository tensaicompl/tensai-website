import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "About",
  description:
    "TensAI is an AI startup. We made AgentVan, qAgent Platform and No-Merger.",
};

export default function AboutPage() {
  return (
    <Page>
      <section className="shell pt-16 pb-[clamp(64px,8vw,112px)] md:pt-24">
        <h1 className="title">TensAI is an AI startup</h1>
        <p className="lead mt-4 max-w-[52ch]">
          We build our own AI products. We prefer open standards to lock-in, and
          rigorous thinking to convenience.
        </p>
        <Placeholder className="mt-6 max-w-[60ch]">
          why we started TensAI, when and where, in two or three sentences
        </Placeholder>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">The name</h2>
          <Reveal>
            <p
              lang="ja"
              className="text-[clamp(72px,10vw,128px)] leading-none font-medium"
              style={{ fontFamily: '"Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif' }}
            >
              天才
            </p>
            <p className="lead mt-6 max-w-[52ch]">
              Tensai is Japanese for genius. We put the AI at the end of it. The
              mark is an enso, a circle drawn in a single brushstroke.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Products</h2>
          <ProductList products={PRODUCTS} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Team</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Reveal key={i} index={i}>
                <div className="aspect-square rounded-xl bg-surface" />
                <Placeholder className="mt-3">portrait, name and role</Placeholder>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </Page>
  );
}
