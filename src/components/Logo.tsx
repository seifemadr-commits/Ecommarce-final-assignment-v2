"use client";

import { Link } from "@/lib/router";

export default function Logo({ light = false }: any) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <i className="fa-solid fa-cart-shopping text-[26px] text-brand"></i>
      <span className={`text-[26px] font-bold tracking-tight ${light ? "text-ink" : "text-gray-800"}`}>FreshCart</span>
    </Link>
  );
}
