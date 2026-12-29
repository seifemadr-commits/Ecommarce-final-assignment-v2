"use client";

import { Link, useParams } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { brandApi } from "../api/api";
import { useProducts } from "../api/queries";
import PageBanner from "../components/PageBanner";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

export default function BrandDetails() {
  const { id } = useParams();
  const brand = useQuery({ queryKey: ["brand", id], queryFn: () => brandApi.one(id).then((r) => r.data.data) });
  const products = useProducts({ brand: id, limit: 40 });
  const name = brand.data?.name;

  return (
    <>
      <PageBanner
        purple
        icon="fa-tag"
        image={brand.data?.image}
        title={name || "Loading..."}
        subtitle={name ? `Shop ${name} products` : ""}
        crumbs={[{ label: "Brands", to: "/brands" }, { label: name || "Loading..." }]}
      />
      <section className="banana-frame py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500"><i className="fa-solid fa-filter mr-1"></i> Active Filters:</span>
            {name && <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-purple-50 text-purple-600"><i className="fa-solid fa-tag mr-1"></i> {name}</span>}
            <Link to="/products" className="text-xs text-gray-500 underline hover:text-red-500">Clear all</Link>
          </div>
          {products.data && <p className="text-sm text-gray-500">Showing <b className="text-gray-800">{products.data.data.length}</b> products</p>}
        </div>
        {products.isLoading ? (
          <Loader text="Loading products..." />
        ) : products.data?.data?.length ? (
          <ProductGrid products={products.data.data} />
        ) : (
          <Empty icon="fa-box-open" title="No Products Found" text="No products match your current filters." action="Browse Brands" to="/brands" />
        )}
      </section>
    </>
  );
}
