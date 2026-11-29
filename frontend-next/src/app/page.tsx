import { getProducts } from "@/lib/api";
import type { MerkatoProduct } from "@/lib/types";
import { SpatialStorefront, sampleProducts } from "@/components/spatial/spatial-store";

export const metadata = {
  title: "MERKATO — Spatial Commerce",
  description: "Discover Ethiopia's marketplace in a new dimension.",
};

export default async function HomePage() {
  let products: MerkatoProduct[] = [];
  try {
    const response = await getProducts();
    products = response.items ?? [];
  } catch {
    // The storefront remains browsable in preview mode when the live API is unavailable.
  }
  const catalogue = products.length ? products : sampleProducts;
  return <SpatialStorefront products={catalogue} isPreview={!products.length} />;
}
