"use client";

import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/theme-toggle";
import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

const Actions = ({ isAdmin: _isAdmin = false }: { isAdmin?: boolean }) => {
  const router = useRouter();

  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
      <ModeToggle />
      <Button
        variant="ghost"
        size="icon"
        aria-label="Cart"
        className="relative rounded-full"
        onClick={() => router.push("/cart")}
      >
        <ShoppingBag className="size-5" />
        <span className="cart-number">{0}</span>
      </Button>
      <Button
        variant="outline"
        className="ml-1 hidden h-9 rounded-full px-4 sm:inline-flex"
        onClick={() => router.push("/login")}
      >
        Sign in
      </Button>
      <button
        type="button"
        aria-label="Account"
        onClick={() => router.push("/login")}
        className="bg-muted text-foreground ml-1 grid size-8 place-items-center rounded-full text-xs font-medium sm:hidden"
      >
        U
      </button>
    </div>
  );
};

export default Actions;
