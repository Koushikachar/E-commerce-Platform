"use client";
import { VariantsWithImagesTags } from "@/lib/infer-type";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
function ProductType({ variants }: { variants: VariantsWithImagesTags[] }) {
  const searchParams = useSearchParams();
  const selectedTYpe = searchParams.get("type") || variants[0].productType;

  return variants.map((variant) => {
    if (variant.productType === selectedTYpe) {
      return (
        <motion.div
          key={variant.id}
          animate={{ y: 0, opacity: 1 }}
          initial={{ opacity: 0, y: 6 }}
          className="text-secondary-foreground font-medium"
        >
          {selectedTYpe}
        </motion.div>
      );
    }
  });
}

export default ProductType;
