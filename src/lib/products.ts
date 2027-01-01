/**
 * The products TensAI has made. This file is the only place product content
 * lives. Any field left null (or empty) shows a labelled placeholder on the
 * site until it is filled in.
 */
export interface Product {
  slug: string;
  name: string;
  /** One sentence: what it does and who it is for. */
  tagline: string | null;
  /** Public website. Turns the main button into "Visit <name>". */
  url: string | null;
  /** Path under /public, ideally 1600 x 1000. */
  screenshot: string | null;
  /** Three work best. */
  features: { title: string; body: string }[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "agentvan",
    name: "AgentVan",
    tagline: null,
    url: null,
    screenshot: null,
    features: [],
  },
  {
    slug: "qagent-platform",
    name: "qAgent Platform",
    tagline: null,
    url: null,
    screenshot: null,
    features: [],
  },
  {
    slug: "no-merger",
    name: "No-Merger",
    tagline: null,
    url: null,
    screenshot: null,
    features: [],
  },
];
