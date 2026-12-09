import ProductCard from "@/components/global/ProductCard";
import { products } from "@/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Latest = () => {
  const latestProducts = [...products]
    .filter((product) => product.available > 0 && product.isArchived !== "true")
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, 8);

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-muted-foreground text-xs font-medium tracking-[0.22em] uppercase">
            Just in
          </p>
          <h2 className="font-serif text-2xl tracking-tight md:text-4xl">
            Latest additions
          </h2>
        </div>
        <Link
          href="/shop"
          className="text-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-medium"
        >
          View all
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-muted-foreground rounded-2xl border border-dashed px-6 py-16 text-center">
          <p className="text-foreground font-medium">Nothing new just yet</p>
          <p className="mt-1 text-sm">New pieces will show up here.</p>
        </div>
      )}
    </section>
  );
};

export default Latest;
