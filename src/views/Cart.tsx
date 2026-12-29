"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { finalPrice, money } from "../api/helpers";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

export default function Cart() {
  const { items, total, count, loading, busy, updateCount, removeItem, clearCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [target, setTarget] = useState(null);
  const [clearing, setClearing] = useState(false);

  if (loading && !items.length) return <Loader full text="Loading your cart..." />;

  if (!items.length) {
    return (
      <div className="banana-frame">
        <Empty icon="fa-cart-shopping" title="Your cart is empty" text="Looks like you haven't added anything to your cart yet. Start exploring our products!" action="Start Shopping" />
      </div>
    );
  }

  const left = Math.max(0, 500 - total);

  return (
    <section className="banana-frame py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">Shopping Cart</span></nav>
      <div className="flex items-center gap-3 mb-2">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-cart-shopping"></i></span>
        <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
      </div>
      <p className="text-sm text-gray-500 mb-8">You have <b className="text-brand">{count} {count === 1 ? "item" : "items"}</b> in your cart</p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <p className="text-sm text-gray-600 mb-3">
              {left > 0 ? <>Add <b className="text-brand">{money(left)}</b> more to get <b>free shipping</b></> : <><i className="fa-solid fa-truck text-brand mr-2"></i>You qualify for <b className="text-brand">free shipping!</b></>}
            </p>
            <div className="h-[8px] bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (total / 500) * 100)}%` }}></div>
            </div>
          </div>

          {items.map((item) => (
            <div key={item._id} className={`bg-white rounded-xl border border-gray-100 p-4 flex gap-4 items-center transition ${busy[item._id] ? "opacity-60" : ""}`}>
              <Link to={`/products/${item._id}`} className="w-[96px] h-[96px] shrink-0 rounded-lg bg-gray-50 p-2">
                <img src={item.imageCover} alt={item.title} className="w-full h-full object-contain" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item._id}`} className="font-semibold text-gray-800 hover:text-brand line-clamp-1">{item.title}</Link>
                {item.category?.name && <span className="inline-block text-[11px] bg-green-50 text-brand font-semibold px-2 py-0.5 rounded-full mt-1">{item.category.name}</span>}
                <p className="text-sm font-bold text-brand mt-1">{money(finalPrice(item))}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateCount(item._id, item.count - 1)} disabled={busy[item._id] || item.count <= 1} className="w-[30px] h-[30px] rounded-lg border border-gray-200 text-gray-600 hover:border-brand hover:text-brand cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                    <i className="fa-solid fa-minus text-xs"></i>
                  </button>
                  <span className="w-[32px] text-center font-bold text-sm">{busy[item._id] ? <i className="fa-solid fa-spinner fa-spin text-brand"></i> : item.count}</span>
                  <button onClick={() => updateCount(item._id, item.count + 1)} disabled={busy[item._id]} className="w-[30px] h-[30px] rounded-lg bg-brand text-white hover:bg-brand-dark cursor-pointer disabled:opacity-40">
                    <i className="fa-solid fa-plus text-xs"></i>
                  </button>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-3">
                <div>
                  <p className="text-[11px] text-gray-400">Total</p>
                  <p className="font-bold text-gray-800">{money(finalPrice(item) * item.count)}</p>
                </div>
                <button onClick={() => setTarget(item)} className="w-[36px] h-[36px] rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition cursor-pointer" title="Remove">
                  <i className="fa-solid fa-trash-can text-sm"></i>
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between mt-2">
            <Link to="/products" className="text-sm font-semibold text-brand hover:text-brand-dark"><i className="fa-solid fa-arrow-left mr-2"></i>Continue Shopping</Link>
            <button onClick={() => setClearing(true)} className="text-sm text-gray-500 hover:text-red-500 cursor-pointer"><i className="fa-solid fa-trash-can mr-2"></i>Clear all items</button>
          </div>
        </div>

        <aside className="bg-white rounded-xl border border-gray-100 overflow-hidden lg:sticky lg:top-[100px]">
          <div className="bg-[#111827] text-white px-6 py-4 font-bold">Order Summary</div>
          <div className="p-6">
            <div className="flex justify-between text-sm text-gray-600 mb-3"><span>Subtotal ({count} items)</span><span className="font-semibold text-gray-800">{money(total)}</span></div>
            <div className="flex justify-between text-sm text-gray-600 mb-4"><span>Shipping</span><span className="font-semibold text-brand">{total >= 500 ? "Free" : "Calculated at checkout"}</span></div>
            <div className="flex justify-between border-t border-gray-100 pt-4 mb-6"><span className="font-bold text-gray-800">Estimated Total</span><span className="font-bold text-xl text-brand">{money(total)}</span></div>
            {isLoggedIn ? (
              <button onClick={() => navigate("/checkout")} className="w-full h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer">
                <i className="fa-solid fa-lock"></i> Proceed to Checkout
              </button>
            ) : (
              <>
                <button onClick={() => navigate("/login?redirect=/cart")} className="w-full h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer">
                  <i className="fa-solid fa-user"></i> Login to Checkout
                </button>
                <p className="text-xs text-center text-gray-500 mt-3">Don't have an account? <Link to="/register" className="text-brand font-semibold">Sign up</Link></p>
              </>
            )}
            <ul className="mt-5 space-y-2 text-xs text-gray-500">
              {(isLoggedIn ? ["Secure checkout with SSL", "Cash on delivery available", "Pay online with your card"] : ["Your cart items will be saved", "Track your orders easily", "Access exclusive member deals"]).map((t) => (
                <li key={t}><i className="fa-solid fa-check text-brand mr-2"></i>{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <ConfirmModal
        open={Boolean(target)}
        title="Remove Item?"
        text={`Remove ${target?.title || "this item"} from your cart?`}
        onClose={() => setTarget(null)}
        onConfirm={async () => { await removeItem(target._id); setTarget(null); }}
        loading={target && busy[target._id]}
      />
      <ConfirmModal
        open={clearing}
        title="Clear Cart?"
        text="All items will be removed from your cart. This cannot be undone."
        confirm="Clear All"
        onClose={() => setClearing(false)}
        onConfirm={async () => { await clearCart(); setClearing(false); }}
        loading={loading}
      />
    </section>
  );
}
