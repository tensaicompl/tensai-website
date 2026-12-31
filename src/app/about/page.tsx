import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { TextRows } from "@/components/TextRows";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "About",
  description:
    "TensAI is a team of practitioners and builders. Our mission is to bring AI innovation to enterprises and make it part of how their people work.",
};

const VALUES = [
  {
    title: "Practice before advice",
    body: "We use AI ourselves, so our advice comes from experience, including the things that did not work.",
  },
  {
    title: "Builders at heart",
    body: "We like making things. Our ideas end up as working software, including products of our own.",
  },
  {
    title: "Outcomes first",
    body: "We start with what you want to achieve, agree what success looks like, and build towards it.",
  },
  {
    title: "Always at the frontier",
    body: "We keep trying new models and methods on real tasks, so you get the ones that work and can skip the rest.",
  },
  {
    title: "Open by choice",
    body: "We favour open standards over lock-in, so you stay free to change models or suppliers.",
  },
];

export default function AboutPage() {
  return (
    <Page>
      <section className="shell pt-16 pb-[clamp(64px,8vw,112px)] md:pt-24">
        <h1 className="title">We are practitioners and builders</h1>
        <p className="lead mt-4 max-w-[52ch]">
          TensAI helps enterprises unlock the value of AI. We push the frontier of
          how it is used and optimised, and put what we learn to work in the real
          world.
        </p>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Our mission</h2>
          <div className="max-w-[60ch]">
            <p className="statement">
              To bring AI innovation to enterprises and make it part of how their
              people work.
            </p>
            <p className="lead mt-6">
              AI creates value when people trust it and choose to use it. We help with
              both sides: systems that do the job well, and teams that feel confident
              using them.
            </p>
            <Placeholder className="mt-6">
              why we started TensAI, when and where, in two or three sentences
            </Placeholder>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">How we work</h2>
          <TextRows rows={VALUES} />
        </div>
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
