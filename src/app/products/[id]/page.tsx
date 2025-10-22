import { products } from "@/data/products";
import ProductClient from "./client";

// This function generates all possible product IDs at build time
export function generateStaticParams() {
  return Object.keys(products).map((id) => ({
    id,
  }));
}

// Server component that renders the client component
export default function ProductPage({ params }: { params: { id: string } }) {

  // Return the client component with the params
  return <ProductClient params={params} />;
}
