import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Actions from "./Actions";
import Search from "./Search";

export default function Header() {
  return (
    <div className="header">
      <div className="screen flex justify-between">
        <Link href={"/"}>
          <div className="flex items-center gap-x-4 transition ease-in-out hover:opacity-75">
            <div className="header-img">
              <Image
                src={"/favicon.ico"}
                alt="Logo"
                width={35}
                height={35}
                className="size-8 rounded-full"
              />
            </div>
            <div className="hidden lg:block">
              <p className="font-serif font-semibold">Shopora</p>
            </div>
          </div>
        </Link>
        <Suspense>
          <Search />
        </Suspense>
        <Actions />
      </div>
    </div>
  );
}
