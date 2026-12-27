import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ContactBand } from "@/components/ContactBand";
import { Page } from "@/components/Page";
import { Placeholder } from "@/components/Placeholder";
import { ProductFrame } from "@/components/ProductFrame";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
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
        title: null,
        body: <Placeholder>the {nth} thing {product.name} does</Placeholder>,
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

      <section className="shell pt-14 md:pt-20">
        <ProductFrame product={product} priority sizes="(min-width: 1248px) 984px, 82vw" />
      </section>

      <section className="shell section">
        <h2 className="heading">What it does</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
          {features.map((feature, i) => (
            <Reveal key={i} index={i} className="border-t border-line pt-5">
              {feature.title && <h3 className="text-lg">{feature.title}</h3>}
              <p className="mt-2 text-ink-2">{feature.body}</p>
            </Reveal>
          ))}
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
