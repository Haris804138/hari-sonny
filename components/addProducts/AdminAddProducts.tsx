"use client";

import ProductForm from "./ProductForm";
import { useProductsStore } from "@/lib/productsStore";
import { useToast } from "@/components/ui/Toast";

type Props = {
  setOpenModal: (v: boolean) => void;
};

export default function AdminAddProduct({ setOpenModal }: Props) {
  const addProduct = useProductsStore((s) => s.addProduct);
  const toast = useToast();

  return (
    <ProductForm
      title="Add Product"
      submitLabel="Send for Approval"
      onClose={() => setOpenModal(false)}
      onSubmit={(input) => {
        const product = addProduct(input);
        setOpenModal(false);
        toast.success(`Product “${product.productName}” submitted for approval`);
      }}
    />
  );
}
