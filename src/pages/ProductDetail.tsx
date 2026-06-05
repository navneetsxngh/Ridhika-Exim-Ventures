import { useParams } from "react-router-dom";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import ProductPageContent from "@/components/products/ProductPageContent";
import NotFound from "@/pages/NotFound";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return <NotFound />;
  }

  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <ProductPageContent product={product} relatedProducts={relatedProducts} />
  );
}
