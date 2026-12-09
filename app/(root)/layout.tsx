import Header from "@/components/navigation/Header";
import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <div className="pt-8 screen px-4">{children}</div>
    </div>
  );
}
