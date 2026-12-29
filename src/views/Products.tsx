"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "@/lib/router";
import { useBrands, useCategories, useProducts } from "../api/queries";
import PageBanner from "../components/PageBanner";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import Empty from "../components/Empty";
import Filters from "../components/Filters";

const sorts = [
  ["", "Relevance"],
  ["price", "Price: Low to High"],
  ["-price", "Price: High to Low"],
  ["-ratingsAverage", "Top Rated"],
  ["-sold", "Best Selling"],
  ["-createdAt", "Newest"],
  ["title", "Name: A to Z"],
];

const split = (value) => (value ? value.split(",").filter(Boolean) : []);

export default function Products() {
  const { pathname } = useLocation();
  const isSearch = pathname === "/search";
  const [params, setParams] = useSearchParams();
  const { data: categories = [] } = useCategories();
  const { data: brands = [] } = useBrands();
  const [view, setView] = useState("grid");
  const [text, setText] = useState(params.get("q") || "");
  const [showFilters, setShowFilters] = useState(false);

  const q = params.get("q") || "";
  const page = Number(params.get("page") || 1);
  const sort = params.get("sort") || "";
  const cats = split(params.get("category"));
  const brandIds = split(params.get("brand"));
  const sub = params.get("subcategory") || "";
  const min = params.get("min") || "";
  const max = params.get("max") || "";

  useEffect(() => setText(q), [q]);

  const query = useMemo(() => {
    const result: Record<string, any> = { page, limit: isSearch ? 20 : 40 };
    if (q) result.keyword = q;
    if (sort) result.sort = sort;
    if (cats.length) result["category[in]"] = cats;
    if (brandIds.length === 1) result.brand = brandIds[0];
    if (brandIds.length > 1) result["brand[in]"] = brandIds;
    if (sub) result.subcategory = sub;
    if (min) result["price[gte]"] = min;
    if (max) result["price[lte]"] = max;
    return result;
  }, [page, q, sort, cats.join(), brandIds.join(), sub, min, max, isSearch]);

  const { data, isLoading, isFetching, isError } = useProducts(query);
  const products = data?.data || [];
  const pages = data?.metadata?.numberOfPages || 1;

  function update(changes) {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined || (Array.isArray(value) && !value.length)) next.delete(key);
      else next.set(key, Array.isArray(value) ? value.join(",") : (value as string));
    });
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  }

  const toggle = (list, id, key) => update({ [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] });

  const catName = (id) => categories.find((c) => c._id === id)?.name || "Category";
  const brandName = (id) => brands.find((b) => b._id === id)?.name || "Brand";

  const active = [
    ...(q ? [{ label: `"${q}"`, icon: "fa-magnifying-glass", clear: () => update({ q: "" }) }] : []),
    ...cats.map((id) => ({ label: catName(id), icon: "fa-folder", clear: () => toggle(cats, id, "category") })),
    ...brandIds.map((id) => ({ label: brandName(id), icon: "fa-tag", purple: true, clear: () => toggle(brandIds, id, "brand") })),
    ...(sub ? [{ label: "Subcategory", icon: "fa-layer-group", clear: () => update({ subcategory: "" }) }] : []),
    ...(min || max ? [{ label: `${min || 0} - ${max || "∞"} EGP`, icon: "fa-money-bill", clear: () => update({ min: "", max: "" }) }] : []),
  ];

  let banner: any = { icon: "fa-box-open", title: "All Products", subtitle: "Explore our complete product collection", crumbs: [{ label: "All Products" }] };
  if (isSearch) banner = { icon: "fa-magnifying-glass", title: q ? `Search Results for "${q}"` : "Search Products", subtitle: `We found ${data?.results ?? 0} products for you`, crumbs: [{ label: "Search Results" }] };
  else if (cats.length === 1 && !brandIds.length) banner = { icon: "fa-layer-group", image: categories.find((c) => c._id === cats[0])?.image, title: catName(cats[0]), subtitle: `Browse products in ${catName(cats[0])}`, crumbs: [{ label: "Categories", to: "/categories" } as any, { label: catName(cats[0]) } as any] };

  const pageChange = (n) => {
    update({ page: n });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageBanner {...banner} />
      <section className="banana-frame py-10">
        {isSearch && (
          <form
            onSubmit={(e) => { e.preventDefault(); update({ q: text.trim() }); }}
            className="relative mb-8 max-w-[640px]"
          >
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-[17px] text-gray-400"></i>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search for products..." className="w-full h-[52px] rounded-xl bg-white border border-gray-200 pl-[48px] pr-[120px] outline-none focus:border-brand" />
            <button className="absolute right-[6px] top-[6px] h-[40px] px-5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">Search</button>
          </form>
        )}

        <div className={isSearch ? "grid lg:grid-cols-[260px_1fr] gap-8" : ""}>
          {isSearch && (
            <>
              <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden h-[44px] rounded-lg border border-gray-200 bg-white font-semibold text-sm cursor-pointer">
                <i className="fa-solid fa-sliders mr-2"></i> {showFilters ? "Hide" : "Show"} Filters
              </button>
              <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
                <Filters
                  key={`${min}-${max}`}
                  categories={categories}
                  brands={brands}
                  selectedCats={cats}
                  selectedBrands={brandIds}
                  min={min}
                  max={max}
                  onToggleCat={(id) => toggle(cats, id, "category")}
                  onToggleBrand={(id) => toggle(brandIds, id, "brand")}
                  onPrice={(a, b) => update({ min: a, max: b })}
                  onClearCats={() => update({ category: "" })}
                  onClearBrands={() => update({ brand: "" })}
                />
              </div>
            </>
          )}

          <div>
            {active.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-sm text-gray-500 flex items-center gap-2 mr-1"><i className="fa-solid fa-filter"></i> Active Filters:</span>
                {active.map((item) => (
                  <span key={item.label} className={`text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2 ${item.purple ? "bg-purple-50 text-purple-600" : "bg-green-50 text-brand"}`}>
                    <i className={`fa-solid ${item.icon}`}></i> {item.label}
                    <button onClick={item.clear} className="cursor-pointer hover:opacity-70"><i className="fa-solid fa-xmark"></i></button>
                  </span>
                ))}
                <button onClick={() => setParams(isSearch && q ? { q } : {})} className="text-xs text-gray-500 underline cursor-pointer hover:text-red-500">Clear all</button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm text-gray-500">
                Showing <b className="text-gray-800">{products.length}</b> of <b className="text-gray-800">{data?.results ?? 0}</b> products
                {isFetching && !isLoading && <i className="fa-solid fa-spinner fa-spin ml-2 text-brand"></i>}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex bg-white border border-gray-200 rounded-lg p-1">
                  {["grid", "list"].map((v) => (
                    <button key={v} onClick={() => setView(v)} className={`w-[34px] h-[30px] rounded-md cursor-pointer ${view === v ? "bg-brand text-white" : "text-gray-500"}`}>
                      <i className={`fa-solid ${v === "grid" ? "fa-table-cells-large" : "fa-list"} text-sm`}></i>
                    </button>
                  ))}
                </div>
                <label className="text-sm text-gray-500">Sort by:</label>
                <select value={sort} onChange={(e) => update({ sort: e.target.value })} className="h-[40px] rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-brand cursor-pointer">
                  {sorts.map(([value, label]) => <option key={label} value={value}>{label}</option>)}
                </select>
              </div>
            </div>

            {isLoading ? (
              <Loader text={isSearch ? "Searching products..." : "Loading products..."} />
            ) : isError ? (
              <Empty icon="fa-triangle-exclamation" title="Could not load products" text="Please check your connection and try again." action="Try Again" onAction={() => window.location.reload()} />
            ) : products.length === 0 ? (
              <Empty icon="fa-box-open" title="No Products Found" text="Try adjusting your search or filters to find what you're looking for." action="Clear Filters" onAction={() => setParams({})} />
            ) : (
              <>
                <div className={isSearch && view === "grid" ? "[&>div]:xl:grid-cols-4" : ""}>
                  <ProductGrid products={products} list={view === "list"} />
                </div>
                <Pagination page={page} pages={pages} onChange={pageChange} />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
