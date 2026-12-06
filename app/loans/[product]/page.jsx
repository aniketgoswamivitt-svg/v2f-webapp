import { notFound } from "next/navigation";
import ProductPage from "../../../components/ProductPage";
import { productBySlug, products } from "../../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ product: product.slug }));
}

export async function generateMetadata({ params }) {
  const { product: slug } = await params;
  const product = productBySlug[slug];
  if (!product) return {};
  return {
    title: `${product.name} | V2F Future Finance`,
    description: `${product.short} What lenders check, how the amount is worked out, documents, and which lenders offer it.`
  };
}

export default async function LoanProductPage({ params }) {
  const { product: slug } = await params;
  const product = productBySlug[slug];
  if (!product) notFound();
  return <ProductPage product={product} />;
}
