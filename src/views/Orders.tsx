"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { useQuery } from "@tanstack/react-query";
import { orderApi } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { formatDate, money } from "../api/helpers";
import Loader from "../components/Loader";
import Empty from "../components/Empty";

function Badge({ ok, yes, no, icon }: any) {
  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 ${ok ? "bg-green-50 text-brand" : "bg-amber-50 text-amber-600"}`}>
      <i className={`fa-solid ${ok ? "fa-circle-check" : icon}`}></i> {ok ? yes : no}
    </span>
  );
}

export default function Orders() {
  const { userId } = useAuth();
  const [open, setOpen] = useState("");
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["orders", userId],
    queryFn: () => orderApi.userOrders(userId).then((r) => r.data),
    enabled: Boolean(userId),
  });
  const orders: any[] = [...(data as any[])].sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <section className="banana-frame py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">My Orders</span></nav>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-box"></i></span>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
          <p className="text-sm text-gray-500">Track and manage your orders</p>
        </div>
      </div>

      {isLoading ? (
        <Loader text="Loading your orders..." />
      ) : isError ? (
        <Empty icon="fa-triangle-exclamation" title="Could not load orders" action="Try Again" onAction={() => window.location.reload()} />
      ) : !orders.length ? (
        <Empty icon="fa-box-open" title="No orders yet" text="When you place an order, it will appear here." action="Start Shopping" />
      ) : (
        <div className="flex flex-col gap-5">
          {orders.map((order) => {
            const isOpen = open === order._id;
            return (
              <div key={order._id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-5 md:p-6 flex flex-wrap items-center gap-5 justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {order.cartItems.slice(0, 3).map((item) => (
                        <img key={item._id} src={item.product?.imageCover} alt="" className="w-[52px] h-[52px] rounded-xl border-2 border-white bg-gray-50 object-contain" />
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Order #{order.id ?? order._id.slice(-6)}</p>
                      <p className="text-xs text-gray-500">{formatDate(order.createdAt)} · {order.cartItems.length} {order.cartItems.length === 1 ? "item" : "items"}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-600"><i className={`fa-solid ${order.paymentMethodType === "card" ? "fa-credit-card" : "fa-money-bill-wave"} mr-1`}></i>{order.paymentMethodType === "card" ? "Card" : "Cash"}</span>
                    <Badge ok={order.isPaid} yes="Paid" no="Not Paid" icon="fa-clock" />
                    <Badge ok={order.isDelivered} yes="Delivered" no="Processing" icon="fa-truck" />
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-xl font-bold text-brand">{money(order.totalOrderPrice)}</p>
                    <button onClick={() => setOpen(isOpen ? "" : order._id)} className="h-[38px] px-4 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:border-brand hover:text-brand cursor-pointer">
                      {isOpen ? "Hide" : "Details"} <i className={`fa-solid fa-chevron-${isOpen ? "up" : "down"} text-xs ml-1`}></i>
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div className="border-t border-gray-100 p-5 md:p-6 grid lg:grid-cols-[1fr_300px] gap-6 bg-gray-50/50">
                    <div className="flex flex-col gap-3">
                      {order.cartItems.map((item) => (
                        <div key={item._id} className="flex items-center gap-4 bg-white rounded-xl p-3 border border-gray-100">
                          <img src={item.product?.imageCover} alt="" className="w-[60px] h-[60px] rounded-lg object-contain bg-gray-50" />
                          <div className="flex-1 min-w-0">
                            <Link to={`/products/${item.product?._id || item.product?.id}`} className="text-sm font-semibold text-gray-800 hover:text-brand line-clamp-1">{item.product?.title}</Link>
                            <p className="text-xs text-gray-400">{item.product?.category?.name} · Qty: {item.count}</p>
                          </div>
                          <p className="font-semibold text-sm text-gray-800">{money(item.price * item.count)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 p-5 text-sm">
                      <h4 className="font-bold text-gray-800 mb-3"><i className="fa-solid fa-location-dot text-brand mr-2"></i>Shipping Address</h4>
                      <p className="text-gray-600">{order.shippingAddress?.details}</p>
                      <p className="text-gray-600">{order.shippingAddress?.city}</p>
                      <p className="text-gray-400 mb-4">{order.shippingAddress?.phone}</p>
                      <div className="border-t border-gray-100 pt-3 space-y-2">
                        <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{money(order.shippingPrice)}</span></div>
                        <div className="flex justify-between text-gray-500"><span>Tax</span><span>{money(order.taxPrice)}</span></div>
                        <div className="flex justify-between font-bold text-gray-800"><span>Total</span><span className="text-brand">{money(order.totalOrderPrice)}</span></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
