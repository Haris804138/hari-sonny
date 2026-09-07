import { DUMMY_PRODUCTS } from "@/lib/dummyData";
import ProductDetailsPage from "./ClientPage";

export async function generateStaticParams() {
  return DUMMY_PRODUCTS.map((product) => ({ id: String(product.productId) }));
}

export default function Page() {
  return <ProductDetailsPage />;
}
