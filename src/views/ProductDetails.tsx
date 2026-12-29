"use client";

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "@/lib/router";
import toast from "react-hot-toast";
import { useProduct, useProducts } from "../api/queries";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { discountPercent, finalPrice, money } from "../api/helpers";
import Stars from "../components/Stars";
import ProductGrid from "../components/ProductGrid";
import Empty from "../components/Empty";

function Skeleton() {
  return (
    <div className="banana-frame py-10 grid md:grid-cols-2 gap-10 animate-pulse">
      <div>
        <div className="h-[420px] bg-gray-200 rounded-2xl"></div>
        <div className="flex gap-3 mt-4">{[1, 2, 3, 4].map((n) => <div key={n} className="w-[80px] h-[80px] bg-gray-200 rounded-xl"></div>)}</div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="h-[20px] w-1/3 bg-gray-200 rounded-sm"></div>
        <div className="h-[36px] w-2/3 bg-gray-200 rounded-sm"></div>
        <div className="h-[20px] w-1/2 bg-gray-200 rounded-sm"></div>
        <div className="h-[120px] bg-gray-200 rounded-xl"></div>
        <div className="flex gap-3"><div className="h-[50px] flex-1 bg-gray-200 rounded-xl"></div><div className="h-[50px] flex-1 bg-gray-200 rounded-xl"></div></div>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = useProduct(id);
  const { addToCart, busy } = useCart();
  const { isSaved, toggle } = useWishlist();
  const [image, setImage] = useState("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");
  const related = useProducts({ "category[in]": [product?.category?._id], limit: 10 }, Boolean(product?.category?._id));

  useEffect(() => {
    setImage("");
    setQty(1);
    setTab("details");
  }, [id]);

  if (isLoading) return <Skeleton />;
  if (isError || !product) return <Empty icon="fa-box-open" title="Product not found" text="The product you are looking for does not exist." action="Back to Shop" />;

  const images = product.images?.length ? product.images : [product.imageCover];
  const current = image || product.imageCover;
  const off = discountPercent(product);
  const stock = product.quantity ?? 0;
  const saved = isSaved(product._id);
  const others = (related.data?.data || []).filter((p) => p._id !== product._id).slice(0, 5);

  async function buyNow() {
    const ok = await addToCart(product, qty);
    if (ok) navigate("/cart");
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard");
      }
    } catch {
      return;
    }
  }

  const tabs = [
    ["details", "fa-circle-info", "Product Details"],
    ["reviews", "fa-star", `Reviews (${product.ratingsQuantity || 0})`],
    ["shipping", "fa-truck", "Shipping & Returns"],
  ];

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <nav className="banana-frame py-4 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-brand">Home</Link> /
          <Link to="/products" className="hover:text-brand">Products</Link> /
          {product.category && <><Link to={`/categories/${product.category._id}`} className="hover:text-brand">{product.category.name}</Link> /</>}
          <span className="text-gray-800 font-medium truncate max-w-[300px]">{product.title}</span>
        </nav>
      </div>

      <section className="banana-frame py-10 grid md:grid-cols-[1fr_1.15fr] gap-10">
        <div>
          <div className="relative bg-white rounded-2xl border border-gray-100 p-6 flex items-center justify-center h-[420px]">
            {off > 0 && <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">-{off}%</span>}
            <img src={current} alt={product.title} className="max-h-full max-w-full object-contain" />
          </div>
          <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
            {images.map((src) => (
              <button key={src} onClick={() => setImage(src)} className={`w-[80px] h-[80px] shrink-0 rounded-xl border-2 bg-white p-1 cursor-pointer transition ${current === src ? "border-brand" : "border-gray-100 hover:border-gray-300"}`}>
                <img src={src} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            {product.category && <Link to={`/categories/${product.category._id}`} className="text-xs font-semibold bg-green-50 text-brand px-3 py-1 rounded-full">{product.category.name}</Link>}
            {product.brand && <Link to={`/brands/${product.brand._id}`} className="text-xs font-semibold bg-purple-50 text-purple-600 px-3 py-1 rounded-full">{product.brand.name}</Link>}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{product.title}</h1>
          <div className="flex items-center gap-3 mt-3">
            <Stars value={product.ratingsAverage} size="text-sm" />
            <span className="text-sm text-gray-400">({product.ratingsQuantity} reviews)</span>
          </div>
          <div className="flex items-end gap-3 mt-5">
            <span className="text-3xl font-bold text-gray-800">{money(finalPrice(product))}</span>
            {product.priceAfterDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">{money(product.price)}</span>
                <span className="text-xs font-bold bg-red-50 text-red-500 px-2 py-1 rounded-md">Save {off}%</span>
              </>
            )}
          </div>
          <p className={`mt-3 text-sm font-semibold flex items-center gap-2 ${stock > 0 ? "text-brand" : "text-red-500"}`}>
            <i className={`fa-solid ${stock > 0 ? "fa-circle-check" : "fa-circle-xmark"}`}></i>
            {stock > 0 ? "In Stock" : "Out of Stock"}
          </p>
          <p className="text-gray-500 text-sm leading-[24px] mt-4 border-t border-gray-100 pt-4">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl bg-white">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-[44px] h-[44px] text-gray-600 hover:text-brand cursor-pointer"><i className="fa-solid fa-minus text-sm"></i></button>
                <span className="w-[44px] text-center font-bold">{qty}</span>
                <button onClick={() => setQty(Math.min(stock || 1, qty + 1))} className="w-[44px] h-[44px] text-gray-600 hover:text-brand cursor-pointer"><i className="fa-solid fa-plus text-sm"></i></button>
              </div>
              <span className="text-sm text-gray-400">{stock} available</span>
            </div>
          </div>

          <div className="flex items-center justify-between bg-green-50 rounded-xl px-5 py-4 mt-5">
            <span className="text-gray-600 font-medium">Total Price:</span>
            <span className="text-2xl font-bold text-brand">{money(finalPrice(product) * qty)}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-5">
            <button onClick={() => addToCart(product, qty)} disabled={busy[product._id] || !stock} className="h-[52px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
              <i className={`fa-solid ${busy[product._id] ? "fa-spinner fa-spin" : "fa-cart-shopping"}`}></i> Add to Cart
            </button>
            <button onClick={buyNow} disabled={busy[product._id] || !stock} className="h-[52px] rounded-xl bg-gray-900 hover:bg-black text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
              <i className="fa-solid fa-bolt"></i> Buy Now
            </button>
          </div>
          <div className="flex items-center justify-between mt-4">
            <button onClick={() => toggle(product)} className={`flex items-center gap-2 text-sm font-semibold cursor-pointer ${saved ? "text-red-500" : "text-gray-600 hover:text-red-500"}`}>
              <i className={`${saved ? "fa-solid" : "fa-regular"} fa-heart`}></i> {saved ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>
            <button onClick={share} className="w-[40px] h-[40px] rounded-full border border-gray-200 text-gray-600 hover:text-brand hover:border-brand cursor-pointer" title="Share">
              <i className="fa-solid fa-share-nodes"></i>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 border-t border-gray-100 pt-6">
            {[
              ["fa-truck", "Free Delivery", "Orders over 500 EGP"],
              ["fa-rotate-left", "30 Days Return", "Money back"],
              ["fa-shield-halved", "Secure Payment", "100% protected"],
            ].map(([icon, title, text]) => (
              <div key={title} className="flex items-center gap-2">
                <span className="w-[38px] h-[38px] rounded-full bg-green-50 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${icon} text-sm`}></i></span>
                <span><span className="block text-xs font-bold text-gray-700">{title}</span><span className="block text-[11px] text-gray-400">{text}</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="banana-frame pb-10">
        <div className="bg-white rounded-2xl border border-gray-100">
          <div className="flex overflow-x-auto border-b border-gray-100">
            {tabs.map(([key, icon, label]) => (
              <button key={key} onClick={() => setTab(key)} className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 cursor-pointer transition ${tab === key ? "border-brand text-brand" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
                <i className={`fa-solid ${icon} mr-2`}></i>{label}
              </button>
            ))}
          </div>
          <div className="p-6 md:p-8">
            {tab === "details" && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">About this Product</h3>
                  <p className="text-sm text-gray-500 leading-[24px]">{product.description}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Product Information</h3>
                  <dl className="text-sm divide-y divide-gray-100">
                    {[
                      ["Category", product.category?.name],
                      ["Subcategory", product.subcategory?.map((s) => s.name).join(", ")],
                      ["Brand", product.brand?.name],
                      ["Items Sold", product.sold ?? 0],
                      ["Available", stock],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-2"><dt className="text-gray-500">{k}</dt><dd className="font-semibold text-gray-800 text-right">{v || "-"}</dd></div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
            {tab === "reviews" && (
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center bg-green-50 rounded-2xl px-10 py-8">
                  <p className="text-5xl font-bold text-gray-800">{Number(product.ratingsAverage || 0).toFixed(1)}</p>
                  <div className="flex justify-center mt-2"><Stars value={product.ratingsAverage} size="text-base" /></div>
                  <p className="text-sm text-gray-500 mt-2">Based on {product.ratingsQuantity} reviews</p>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 mb-2">Customer Reviews</h3>
                  <p className="text-sm text-gray-500 leading-[24px]">
                    This product has an average rating of {Number(product.ratingsAverage || 0).toFixed(1)} out of 5 from {product.ratingsQuantity} verified customers. Bought it already? Your opinion helps other shoppers make better choices.
                  </p>
                </div>
              </div>
            )}
            {tab === "shipping" && (
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  ["fa-truck-fast", "Shipping Information", ["Free shipping on orders over 500 EGP", "Standard delivery: 3-5 business days", "Express delivery available in major cities", "Track your order from your account"]],
                  ["fa-rotate-left", "Returns & Refunds", ["30-day hassle-free returns", "Full refund to the original payment method", "Items must be unused and in original packaging", "Contact support to start a return"]],
                ].map(([icon, title, list]) => (
                  <div key={String(title)} className="rounded-xl border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><i className={`fa-solid ${icon} text-brand`}></i> {title}</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                      {(list as any).map((t: any) => <li key={t} className="flex gap-2"><i className="fa-solid fa-check text-brand mt-1"></i>{t}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="banana-frame pb-14">
          <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-brand pl-3 mb-7">You May Also <span className="text-brand">Like</span></h2>
          <ProductGrid products={others} />
        </section>
      )}
    </>
  );
}
