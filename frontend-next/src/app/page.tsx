import { getProducts } from "@/lib/api";
import type { MerkatoProduct } from "@/lib/types";
import { SpatialStorefront } from "@/components/spatial/spatial-store";

export const metadata = {
  title: "MERKATO — Ethiopia's trusted marketplace",
  description: "Discover products and trusted local merchants across Ethiopia.",
};

export default async function HomePage() {
  let products: MerkatoProduct[] = [];
  let catalogueUnavailable = false;

  try {
    const response = await getProducts();
    products = response.items ?? [];
  } catch {
    // Never present sample listings as real marketplace inventory.
    catalogueUnavailable = true;
  }

  return <SpatialStorefront products={products} isPreview={catalogueUnavailable} />;
}
