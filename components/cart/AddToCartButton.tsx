"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useCartStore, type CartItem } from "@/store/cart";
import { cn } from "@/lib/utils";

export default function AddToCartButton({
  product,
  large = false,
}: {
  product: Omit<CartItem, "quantity">;
  large?: boolean;
}) {
  const t = useTranslations("cart");
  const addItem = useCartStore((s) => s.addItem);

  return (
    <Button
      type="button"
      size={large ? "lg" : "sm"}
      className={cn(
        "cursor-pointer rounded-pill bg-primary text-primary-foreground shadow-none hover:bg-primary/85 active:scale-[0.99]",
        large ? "h-12 w-full px-6 text-base" : "h-8 px-3 text-[13px]"
      )}
      onClick={() => addItem(product)}
    >
      <Plus className={large ? "size-4" : "size-3.5"} />
      {large ? t("addToCart") : t("add")}
    </Button>
  );
}
