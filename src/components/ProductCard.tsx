"use client";

import { Link } from "@/lib/router";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { discountPercent, finalPrice, money, productId } from "../api/helpers";
import Stars from "./Stars";

export default function ProductCard({ product, list = false }: any) {
  const { addToCart, busy } = useCart();
  const { isSaved, toggle, busy: wishBusy } = useWishlist();
  const id = productId(product);
  const off = discountPercent(product);
  const saved = isSaved(id);

  return (
    <div className={`group bg-white rounded-xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 relative overflow-hidden ${list ? "flex gap-5 p-4" : "p-4"}`}>
      {off > 0 && (
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">-{off}%</span>
      )}
      <div className={`absolute top-3 right-3 z-10 flex flex-col gap-2 ${list ? "" : ""}`}>
        <button
          onClick={() => toggle(product)}
          disabled={wishBusy[id]}
          className={`w-[34px] h-[34px] rounded-full bg-white shadow-md flex items-center justify-center transition cursor-pointer hover:scale-110 ${saved ? "text-red-500" : "text-gray-500 hover:text-red-500"}`}
          title="Wishlist"
        >
          <i className={`${saved ? "fa-solid" : "fa-regular"} fa-heart text-sm`}></i>
        </button>
        <Link
          to={`/products/${id}`}
          className="w-[34px] h-[34px] rounded-full bg-white shadow-md flex items-center justify-center text-gray-500 hover:text-brand transition opacity-0 group-hover:opacity-100"
          title="Quick view"
        >
          <i className="fa-regular fa-eye text-sm"></i>
        </Link>
      </div>
      <Link to={`/products/${id}`} className={`block shrink-0 ${list ? "w-[160px]" : ""}`}>
        <img
          src={product.imageCover}
          alt={product.title}
          loading="lazy"
          className={`${list ? "h-[160px]" : "h-[200px]"} w-full object-contain group-hover:scale-105 transition duration-300`}
        />
      </Link>
      <div className={`${list ? "flex-1 flex flex-col justify-center" : "mt-4"}`}>
        <p className="text-xs text-brand font-medium">{product.category?.name}</p>
        <Link to={`/products/${id}`}>
          <h3 className="text-sm font-semibold text-gray-800 mt-1 line-clamp-2 min-h-[40px] hover:text-brand transition">{product.title}</h3>
        </Link>
        {list && <p className="text-sm text-gray-500 line-clamp-2 mt-1">{product.description}</p>}
        <div className="mt-2">
          <Stars value={product.ratingsAverage} count={product.ratingsQuantity} />
        </div>
        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-brand font-bold">{money(finalPrice(product))}</p>
            {product.priceAfterDiscount && <p className="text-xs text-gray-400 line-through">{money(product.price)}</p>}
          </div>
          <button
            onClick={() => addToCart(product)}
            disabled={busy[id]}
            className="w-[38px] h-[38px] rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center shadow-md transition cursor-pointer disabled:opacity-60"
            title="Add to cart"
          >
            <i className={`fa-solid ${busy[id] ? "fa-spinner fa-spin" : "fa-plus"}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}
