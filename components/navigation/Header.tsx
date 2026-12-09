import Link from "next/link";
import { Suspense } from "react";
import Actions from "./Actions";
import Search from "./Search";

export default function Header() {
  return (
    <header className="header">
      <div className="screen flex h-16 items-center gap-3 px-4 md:gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="bg-foreground text-background grid size-8 place-items-center rounded-full font-serif text-sm leading-none">
            S
          </span>
          <span className="font-serif text-lg tracking-tight max-sm:hidden">
            Shopora
          </span>
        </Link>
        <Suspense
          fallback={
            <div className="bg-muted/70 h-10 min-w-0 flex-1 rounded-full" />
          }
        >
          <Search />
        </Suspense>
        <Actions />
      </div>
    </header>
  );
}
