"use client";

import ProductForm from "./ProductForm";
import { useProductsStore } from "@/lib/productsStore";
import { useToast } from "@/components/ui/Toast";
import { getUser, productsApi } from "@/lib/api";

type Props = {
  setOpenModal: (v: boolean) => void;
};

export default function AdminAddProduct({ setOpenModal }: Props) {
  const hydrate = useProductsStore((s) => s.hydrate);
  const toast = useToast();

  return (
    <ProductForm
      title="Add Product"
      submitLabel="Send for Approval"
      onClose={() => setOpenModal(false)}
      onSubmit={async (input) => {
        const userName = getUser()?.userName;
        if (!userName) {
          toast.error("Your session has expired. Please sign in again.");
          return;
        }
        await productsApi.create({
          productName: input.productName,
          inventoryCount: input.inventoryCount,
          productDescription: input.productDescription ?? "",
          productSpecifications: input.productSpecifications ?? "",
          productPrice: input.productPrice,
          productImages: input.productImages ?? "",
          productKeyFeatures: input.productKeyFeatures ?? "",
        }, { categoryName: input.category ?? "Uncategorized", subCategoryName: input.category ?? "Uncategorized", userName });
        await hydrate();
        setOpenModal(false);
        toast.success(`Product “${input.productName}” submitted for approval`);
      }}
    />
  );
}
