import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ContactBand } from "@/components/ContactBand";
import { DemoPlaceholder } from "@/components/DemoPlaceholder";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { ProductFrame } from "@/components/ProductFrame";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { Walkthrough } from "@/components/Walkthrough";
import { Window } from "@/components/Window";
import { PRODUCTS } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline ?? `${product.name} is a product made by TensAI.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const features = product.features.length
    ? product.features
    : ["first", "second", "third"].map((nth) => ({
        title: <Placeholder>name of the {nth} feature</Placeholder>,
        body: <Placeholder>what it lets you do, in one or two sentences</Placeholder>,
      }));
  const steps = features.map((feature, i) => ({
    ...feature,
    demo: (
      <Window>
        <DemoPlaceholder scene={i}>animation {i + 1}</DemoPlaceholder>
      </Window>
    ),
  }));

  return (
    <Page key={slug}>
      <section className="shell pt-16 md:pt-24">
        <h1 className="title">
          <ViewTransition name={`product-${slug}`} share="product-name" default="none">
            <span className="inline-block">{product.name}</span>
          </ViewTransition>
        </h1>
        <p className="lead mt-4 max-w-[48ch]">
          {product.tagline ?? (
            <Placeholder>what {product.name} does and who it is for</Placeholder>
          )}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {product.url && (
            <a href={product.url} className="btn btn-solid">
              Visit {product.name}
            </a>
          )}
          <Link href="/contact" className={`btn ${product.url ? "btn-outline" : "btn-solid"}`}>
            Ask about {product.name}
          </Link>
        </div>
      </section>

      <section className="shell pt-14 pb-[clamp(56px,7vw,96px)] md:pt-20">
        <Reveal>
          <ProductFrame product={product} priority sizes="(min-width: 1248px) 984px, 82vw" />
        </Reveal>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <h2 className="heading mb-10">What it does</h2>
          <Walkthrough steps={steps} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell split">
          <h2 className="heading">Also from TensAI</h2>
          <ProductList products={PRODUCTS.filter((p) => p.slug !== slug)} />
        </div>
      </section>

      <ContactBand />
    </Page>
  );
}
