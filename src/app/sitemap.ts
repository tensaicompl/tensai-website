import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/products", "/blog", "/about", "/contact"];
  const posts = await getPosts();
  return [
    ...[...pages, ...PRODUCTS.map((p) => `/products/${p.slug}`)].map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    ...posts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
