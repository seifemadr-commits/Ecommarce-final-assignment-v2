"use client";

import { Link } from "@/lib/router";
import { useBrands } from "../api/queries";
import PageBanner from "../components/PageBanner";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

export default function Brands() {
  const { data = [], isLoading, isError } = useBrands();
  return (
    <>
      <PageBanner purple icon="fa-tags" title="Top Brands" subtitle="Shop from your favorite brands" crumbs={[{ label: "Brands" }]} />
      <section className="banana-frame py-10">
        {isLoading ? (
          <Loader text="Loading brands..." />
        ) : isError ? (
          <Empty icon="fa-triangle-exclamation" title="Could not load brands" action="Try Again" onAction={() => window.location.reload()} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {data.map((brand) => (
              <Link key={brand._id} to={`/brands/${brand._id}`} className="group bg-white rounded-2xl border border-gray-100 p-4 text-center hover:shadow-xl hover:-translate-y-1 hover:border-purple-200 transition duration-300">
                <div className="h-[100px] rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
                  <img src={brand.image} alt={brand.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-semibold text-sm text-gray-800 mt-3 group-hover:text-purple-600">{brand.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
