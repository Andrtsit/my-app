import Image from "next/image";
import { Link } from "@/i18n/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { localize } from "@/lib/helpers/localize";
import { formatPrice } from "@/lib/price";
import type { Product } from "@/generated/prisma/client";

export default function ProductCard({
  product,
  locale,
  index,
}: {
  product: Product;
  locale: string;
  index?: number;
}) {
  const title = localize(product.title_ml, locale);
  const description = localize(product.description_ml, locale);
  const href = `/product/${product.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-card shadow-ds-2 transition-shadow duration-300 hover:shadow-ds-4">
      <Link
        href={href}
        className="relative block aspect-4/3 overflow-hidden bg-canvas-soft-2"
      >
        <Image
          src={product.imgSrc}
          alt={title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {typeof index === "number" && (
          <span className="absolute top-3 left-3 rounded-full bg-canvas/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-body uppercase backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-3">
          <Link href={href} className="min-w-0">
            <h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-ink/80">
              {title}
            </h3>
          </Link>
          <span className="shrink-0 font-mono text-[13px] text-ink tabular-nums">
            {formatPrice(product.price, locale)}
          </span>
        </div>

        {description && (
          <p className="line-clamp-2 text-sm leading-5 text-body">
            {description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline pt-3.5">
          <span className="font-mono text-[10px] tracking-[0.08em] text-mute uppercase">
            In stock
          </span>
          <AddToCartButton
            product={{
              id: product.id,
              title,
              price: product.price,
              imgSrc: product.imgSrc,
            }}
          />
        </div>
      </div>
    </article>
  );
}
