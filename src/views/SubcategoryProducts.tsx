"use client";

import { Link, useParams } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { categoryApi } from "../api/api";
import { useProducts } from "../api/queries";
import PageBanner from "../components/PageBanner";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

export default function SubcategoryProducts() {
  const { id } = useParams();
  const sub = useQuery({ queryKey: ["subcategory", id], queryFn: () => categoryApi.subcategory(id).then((r) => r.data.data) });
  const products = useProducts({ subcategory: id, limit: 40 });
  const name = sub.data?.name;
  const parent = typeof sub.data?.category === "object" ? sub.data.category._id : sub.data?.category;
  const parentCat = useQuery({ queryKey: ["category", parent], queryFn: () => categoryApi.one(parent).then((r) => r.data.data), enabled: Boolean(parent) });

  return (
    <>
      <PageBanner
        icon="fa-folder-open"
        title={name || "Loading..."}
        subtitle={name ? `Browse ${name} products` : ""}
        crumbs={[{ label: "Categories", to: "/categories" }, ...(parent ? [{ label: parentCat.data?.name || "Category", to: `/categories/${parent}` }] : []), { label: name || "Loading..." }]}
      />
      <section className="banana-frame py-10">
        {parent && (
          <Link to={`/categories/${parent}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand mb-6">
            <i className="fa-solid fa-arrow-left"></i> Back to Subcategories
          </Link>
        )}
        {products.isLoading ? (
          <Loader text="Loading products..." />
        ) : products.data?.data?.length ? (
          <>
            <p className="text-sm text-gray-500 mb-6">Showing <b className="text-gray-800">{products.data.data.length}</b> products</p>
            <ProductGrid products={products.data.data} />
          </>
        ) : (
          <Empty icon="fa-box-open" title="No Products Found" text="No products match your current filters." action="View All Products" />
        )}
      </section>
    </>
  );
}
