"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid({ products, list = false }: any) {
  return (
    <div className={list ? "flex flex-col gap-4" : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5"}>
      {products.map((product) => (
        <ProductCard key={product._id || product.id} product={product} list={list} />
      ))}
    </div>
  );
}
