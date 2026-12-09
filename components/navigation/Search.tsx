"use client";
import { SearchIcon, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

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
    <form
      onSubmit={onSubmit}
      className="relative flex w-full items-center lg:w-100"
    >
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for products..."
        className="rounded-r-none bg-transparent focus-visible:ring-0 focus-visible:ring-transparent focus-visible:ring-offset-0 dark:bg-transparent"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          type="button"
          className="absolute right-9"
          onClick={onClear}
        >
          <X className="text-muted-foreground cursor-pointer transition ease-in-out hover:opacity-75" />
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon"
        type="submit"
        className="rounded-l-none border border-stone-200 dark:border-stone-800"
      >
        <SearchIcon className="size-5" />
      </Button>
    </form>
  );
}
