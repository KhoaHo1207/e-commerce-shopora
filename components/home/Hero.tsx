import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    href: "/shop?category=mens' Shirts",
    src: "/images/men.jpg",
    kicker: "Shirts",
    title: "Men's shirts",
    imageClass: "object-[center_20%]",
    tileClass: "min-h-[22rem] lg:row-span-3 lg:min-h-0",
    preload: true,
  },
  {
    href: "/shop?category=Girls' Top",
    src: "/images/girls.jpg",
    kicker: "Tops",
    title: "Girls' fashion",
    imageClass: "object-[center_25%]",
    tileClass: "min-h-[22rem] lg:row-span-3 lg:min-h-0",
  },
  {
    href: "/shop?category=Women Collection",
    src: "/images/womencollection.jpg",
    kicker: "Women",
    title: "The edit",
    imageClass: "object-center",
    tileClass: "min-h-44 lg:min-h-0",
  },
  {
    href: "/shop?category=Men Collection",
    src: "/images/mencollection.jpg",
    kicker: "Men",
    title: "Tailoring",
    imageClass: "object-center",
    tileClass: "min-h-44 lg:min-h-0",
  },
  {
    href: "/shop?category=Kids",
    src: "/images/kids.jpg",
    kicker: "Kids",
    title: "Play clothes",
    imageClass: "object-center",
    tileClass: "col-span-2 min-h-40 lg:col-span-1 lg:min-h-0",
  },
] as const;

const Hero = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl space-y-2">
          <p className="text-muted-foreground text-xs font-medium tracking-[0.22em] uppercase">
            New season
          </p>
          <h1 className="font-serif text-3xl tracking-tight md:text-5xl">
            Clothing, considered.
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Quiet pieces for the week, and a few that are meant to be noticed.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/shop">
            Browse the shop
            <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:h-[40rem] lg:grid-cols-3 lg:grid-rows-3">
        {collections.map((collection) => (
          <Link
            key={collection.title}
            href={collection.href}
            className={cn(
              "group bg-muted relative block overflow-hidden rounded-2xl",
              collection.tileClass,
            )}
          >
            <Image
              src={collection.src}
              alt={collection.title}
              fill
              preload={"preload" in collection ? collection.preload : undefined}
              sizes="(max-width: 1024px) 50vw, 33vw"
              className={cn(
                "object-cover transition duration-700 ease-out group-hover:scale-105",
                collection.imageClass,
              )}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
                  {collection.kicker}
                </p>
                <p className="mt-1 font-serif text-xl md:text-2xl">
                  {collection.title}
                </p>
              </div>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-md transition group-hover:bg-white group-hover:text-black">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Hero;
