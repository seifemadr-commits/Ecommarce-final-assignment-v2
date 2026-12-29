"use client";

import { Link } from "@/lib/router";
import { useCategories } from "../api/queries";
import PageBanner from "../components/PageBanner";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

export default function Categories() {
  const { data = [], isLoading, isError } = useCategories();
  return (
    <>
      <PageBanner icon="fa-layer-group" title="All Categories" subtitle="Browse our wide range of product categories" crumbs={[{ label: "Categories" }]} />
      <section className="banana-frame py-10">
        {isLoading ? (
          <Loader text="Loading categories..." />
        ) : isError ? (
          <Empty icon="fa-triangle-exclamation" title="Could not load categories" action="Try Again" onAction={() => window.location.reload()} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {data.map((cat) => (
              <Link key={cat._id} to={`/categories/${cat._id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300">
                <div className="h-[180px] bg-gray-50 overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-gray-800 group-hover:text-brand transition">{cat.name}</h3>
                  <p className="text-xs text-brand font-semibold mt-1 opacity-0 group-hover:opacity-100 transition">View Subcategories <i className="fa-solid fa-arrow-right ml-1"></i></p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
