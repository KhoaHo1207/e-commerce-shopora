"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { Loader2, ShoppingCart } from "lucide-react";

const Actions = ({ isAdmin }: { isAdmin: boolean }) => {
  const router = useRouter();

  return (
    <div className="ml-2 flex items-center justify-end gap-x-1 lg:ml-0">
      <Button onClick={() => router.push("/login")}>Login</Button>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Cart"
        className="relative"
        onClick={() => router.push("/cart")}
      >
        <ShoppingCart className="size-5" />
        <span className="cart-number">{0}</span>
      </Button>

      <span className="inline-flex size-8 items-center justify-center">
        <Loader2 className="size-5 animate-spin" />
      </span>
      <div className="flex h-8 items-center px-1 text-sm">UserButton</div>
    </div>
  );
};

export default Actions;
