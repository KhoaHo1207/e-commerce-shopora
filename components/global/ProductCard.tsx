"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/types";
import { ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

const swatches: Record<string, string> = {
  white: "#f4f4f5",
  black: "#171717",
  navy: "#1e3a5f",
  indigo: "#312e81",
  "sky blue": "#7dd3fc",
  sand: "#d6c6a8",
  olive: "#6b705c",
  charcoal: "#3f3f46",
  camel: "#c19a6b",
  khaki: "#b7a07a",
  burgundy: "#7f1d1d",
  ivory: "#fffff0",
  cream: "#f5f0e1",
  blush: "#f2c6c2",
  champagne: "#f3e5c4",
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const parseList = (value: string | null) => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === "string")
      : [];
  } catch {
    return [];
  }
};

const ProductCard = ({ product }: { product: Product }) => {
  const price =
    product.discount > 0 ? product.price - product.discount : product.price;
  const soldOut = product.available === 0;
  const colors = parseList(product.colors);
  const sizes = parseList(product.sizes);

  const addToCart = () => {
    if (soldOut) {
      toast.error("Product is out of stock");
      return;
    }
  };

  return (
    <article className="group flex flex-col">
      <div className="bg-muted relative aspect-3/4 overflow-hidden rounded-2xl">
        <Link href={`/details/${product.id}`} className="absolute inset-0">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {product.discount > 0 && (
          <span className="bg-background/90 text-foreground absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
            Sale
          </span>
        )}
        {soldOut && (
          <span className="bg-foreground text-background absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-medium">
            Sold out
          </span>
        )}

        <Button
          size="icon"
          aria-label={soldOut ? "Sold out" : `Add ${product.title} to cart`}
          disabled={soldOut}
          onClick={addToCart}
          className="absolute right-3 bottom-3 rounded-full shadow-sm"
        >
          <ShoppingBag />
        </Button>
      </div>

      <div className="mt-3 space-y-1.5">
        <p className="text-muted-foreground text-[11px] font-medium tracking-[0.16em] uppercase">
          {product.category}
        </p>
        <Link
          href={`/details/${product.id}`}
          className="hover:text-primary line-clamp-1 font-medium"
        >
          {product.title}
        </Link>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold">
            {currency.format(price)}
          </span>
          {product.discount > 0 && (
            <span className="text-muted-foreground text-xs line-through">
              {currency.format(product.price)}
            </span>
          )}
        </div>
        {colors.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {colors.map((color) => (
              <li
                key={color}
                title={color}
                className="ring-foreground/15 size-3.5 rounded-full ring-1"
                style={{
                  backgroundColor: swatches[color.toLowerCase()] ?? color,
                }}
              />
            ))}
          </ul>
        )}
        {sizes.length > 0 && (
          <p className="text-muted-foreground text-xs">{sizes.join(" · ")}</p>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
