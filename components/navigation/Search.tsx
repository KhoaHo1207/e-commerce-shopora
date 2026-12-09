"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchIcon, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Search() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const router = useRouter();
  const params = new URLSearchParams(searchParams);
  const query = searchParams.get("q");

  const [value, setValue] = useState(query || "");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!value) return;

    const isShop = pathname.includes("/shop");

    if (isShop) {
      params.set("q", value);
      replace(`${pathname}?${params.toString()}`);
    } else {
      router.push(`/shop?q=${value}`);
    }
  };

  const onClear = () => {
    if (query) {
      params.delete("q");
      replace(`${pathname}?${params.toString()}`);
    }
    setValue("");
  };

  return (
    <form onSubmit={onSubmit} className="relative min-w-0 flex-1">
      <Button
        type="submit"
        variant="ghost"
        size="icon-sm"
        aria-label="Search"
        className="absolute top-1/2 left-1 -translate-y-1/2 rounded-full"
      >
        <SearchIcon />
      </Button>
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search"
        aria-label="Search for products"
        className="bg-muted/70 focus-visible:border-ring focus-visible:ring-ring/30 dark:bg-muted/40 h-10 rounded-full border-transparent pr-10 pl-10"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon-sm"
          type="button"
          aria-label="Clear search"
          className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full"
          onClick={onClear}
        >
          <X />
        </Button>
      )}
    </form>
  );
}
