import CategoryClient from "./client";

// Define the valid categories
const validCategories = [
  "mac",
  "iphone",
  "ipad",
  "watch",
  "airpods",
  "accessories"
];

// This function generates all possible category paths at build time
export function generateStaticParams() {
  return validCategories.map((category) => ({
    category,
  }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {

  // Return the client component with the params
  return <CategoryClient params={params} />;
}
