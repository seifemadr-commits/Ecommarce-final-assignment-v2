"use client";

import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "@/lib/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addressApi, errorText, orderApi } from "../api/api";
import { useCart } from "../context/CartContext";
import { finalPrice, money } from "../api/helpers";
import Loader from "../components/Loader";

const schema = Yup.object({
  city: Yup.string().trim().min(2, "City is too short").required("City is required"),
  details: Yup.string().trim().min(5, "Please write the full address").required("Address details are required"),
  phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number").required("Phone is required"),
});

const methods = [
  { key: "cash", icon: "fa-money-bill-wave", title: "Cash on Delivery", text: "Pay when your order arrives" },
  { key: "online", icon: "fa-credit-card", title: "Pay Online", text: "Visa, Mastercard via Stripe" },
];

export default function Checkout() {
  const { items, total, count, cartId, loading, resetCart } = useCart();
  const navigate = useNavigate();
  const client = useQueryClient();
  const [method, setMethod] = useState("cash");
  const [saveIt, setSaveIt] = useState(false);
  const [picked, setPicked] = useState("");
  const [sending, setSending] = useState(false);
  const placed = useRef(false);
  const addresses = useQuery({ queryKey: ["addresses"], queryFn: () => addressApi.list().then((r) => r.data.data) });

  const form = useFormik({
    initialValues: { city: "", details: "", phone: "" },
    validationSchema: schema,
    onSubmit: async (values) => {
      if (!cartId) return toast.error("Your cart is empty");
      setSending(true);
      try {
        if (saveIt && !picked) {
          await addressApi.add({ name: `${values.city} address`, ...values });
          client.invalidateQueries({ queryKey: ["addresses"] });
        }
        if (method === "cash") {
          await orderApi.cash(cartId, values);
          placed.current = true;
          client.invalidateQueries({ queryKey: ["orders"] });
          toast.success("Order placed successfully!");
          navigate("/allorders");
          resetCart();
        } else {
          const { data } = await orderApi.online(cartId, values);
          toast.loading("Redirecting to secure payment...");
          window.location.href = data.session.url;
        }
      } catch (error) {
        toast.error(errorText(error));
      } finally {
        setSending(false);
      }
    },
  });

  if (loading && !items.length) return <Loader full text="Loading checkout..." />;
  if (!items.length && !placed.current) return <Navigate to="/cart" replace />;

  function choose(address) {
    setPicked(address._id);
    form.setValues({ city: address.city || "", details: address.details || "", phone: address.phone || "" });
  }

  const field = (name, label, icon, placeholder, textarea?: any) => (
    <div>
      <label className="text-sm font-semibold text-gray-700">{label} <span className="text-red-500">*</span></label>
      <div className="relative mt-2">
        <i className={`fa-solid ${icon} absolute left-4 ${textarea ? "top-[15px]" : "top-[15px]"} text-gray-400 text-sm`}></i>
        {textarea ? (
          <textarea rows={3} {...form.getFieldProps(name)} onFocus={() => setPicked("")} placeholder={placeholder} className={`w-full rounded-xl border bg-white pl-[42px] pr-4 py-3 text-sm outline-none resize-none transition ${form.touched[name] && form.errors[name] ? "border-red-400" : "border-gray-200 focus:border-brand"}`} />
        ) : (
          <input {...form.getFieldProps(name)} onFocus={() => setPicked("")} placeholder={placeholder} className={`w-full h-[48px] rounded-xl border bg-white pl-[42px] pr-4 text-sm outline-none transition ${form.touched[name] && form.errors[name] ? "border-red-400" : "border-gray-200 focus:border-brand"}`} />
        )}
      </div>
      {form.touched[name] && form.errors[name] && <p className="text-xs text-red-500 mt-1"><i className="fa-solid fa-circle-exclamation mr-1"></i>{form.errors[name]}</p>}
    </div>
  );

  return (
    <section className="banana-frame py-10">
      <nav className="text-sm text-gray-500 mb-4"><Link to="/" className="hover:text-brand">Home</Link> / <Link to="/cart" className="hover:text-brand">Cart</Link> / <span className="text-gray-800">Checkout</span></nav>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-receipt"></i></span>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
          <p className="text-sm text-gray-500">Complete your order in a few steps</p>
        </div>
      </div>

      <form onSubmit={form.handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2"><span className="w-[28px] h-[28px] rounded-full bg-brand text-white text-sm flex items-center justify-center">1</span> Shipping Address</h2>
            {addresses.isLoading ? (
              <p className="text-sm text-gray-400 mb-4"><i className="fa-solid fa-spinner fa-spin mr-2"></i>Loading saved addresses...</p>
            ) : addresses.data?.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">Saved Addresses</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {addresses.data.map((a) => (
                    <button type="button" key={a._id} onClick={() => choose(a)} className={`text-left rounded-xl border-2 p-4 transition cursor-pointer ${picked === a._id ? "border-brand bg-green-50" : "border-gray-100 hover:border-gray-300"}`}>
                      <p className="font-semibold text-sm text-gray-800 flex items-center gap-2"><i className="fa-solid fa-location-dot text-brand"></i>{a.name}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{a.details}, {a.city}</p>
                      <p className="text-xs text-gray-400 mt-1">{a.phone}</p>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3">Or enter a new address below</p>
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              {field("city", "City", "fa-city", "e.g. Cairo")}
              {field("phone", "Phone Number", "fa-phone", "01xxxxxxxxx")}
            </div>
            <div className="mt-4">{field("details", "Address Details", "fa-location-dot", "Street, building, floor, apartment...", true)}</div>
            {!picked && (
              <label className="flex items-center gap-2 text-sm text-gray-600 mt-4 cursor-pointer">
                <input type="checkbox" checked={saveIt} onChange={(e) => setSaveIt(e.target.checked)} className="accent-green-600 w-[16px] h-[16px]" /> Save this address for next time
              </label>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-800 text-lg mb-5 flex items-center gap-2"><span className="w-[28px] h-[28px] rounded-full bg-brand text-white text-sm flex items-center justify-center">2</span> Payment Method</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {methods.map((m) => (
                <button type="button" key={m.key} onClick={() => setMethod(m.key)} className={`relative text-left rounded-xl border-2 p-5 flex items-center gap-4 transition cursor-pointer ${method === m.key ? "border-brand bg-green-50" : "border-gray-100 hover:border-gray-300"}`}>
                  <span className={`w-[48px] h-[48px] rounded-xl flex items-center justify-center ${method === m.key ? "bg-brand text-white" : "bg-gray-100 text-gray-500"}`}><i className={`fa-solid ${m.icon} text-lg`}></i></span>
                  <span>
                    <span className="block font-bold text-gray-800">{m.title}</span>
                    <span className="block text-xs text-gray-500">{m.text}</span>
                  </span>
                  {method === m.key && <i className="fa-solid fa-circle-check text-brand absolute top-3 right-3"></i>}
                </button>
              ))}
            </div>
            {method === "online" && (
              <p className="text-xs text-gray-500 mt-4 flex items-center gap-2"><i className="fa-solid fa-lock text-brand"></i> You will be redirected to Stripe to complete your payment securely.</p>
            )}
          </div>
        </div>

        <aside className="bg-white rounded-2xl border border-gray-100 overflow-hidden lg:sticky lg:top-[100px]">
          <div className="bg-[#111827] text-white px-6 py-4 font-bold flex justify-between"><span>Order Summary</span><span className="text-sm font-normal text-gray-300">{count} items</span></div>
          <div className="p-6">
            <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto noodle-scroll pr-1 mb-5">
              {items.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <div className="relative w-[52px] h-[52px] shrink-0 rounded-lg bg-gray-50 p-1">
                    <img src={item.imageCover} alt="" className="w-full h-full object-contain" />
                    <span className="absolute -top-2 -right-2 w-[20px] h-[20px] rounded-full bg-gray-700 text-white text-[10px] font-bold flex items-center justify-center">{item.count}</span>
                  </div>
                  <p className="flex-1 text-sm text-gray-700 line-clamp-1">{item.title}</p>
                  <p className="text-sm font-semibold text-gray-800">{money(finalPrice(item) * item.count)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span className="font-semibold text-gray-800">{money(total)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="font-semibold text-brand">Free</span></div>
              <div className="flex justify-between text-gray-600"><span>Tax</span><span className="font-semibold text-gray-800">{money(0)}</span></div>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-4 mt-4 mb-6"><span className="font-bold text-gray-800">Total</span><span className="font-bold text-2xl text-brand">{money(total)}</span></div>
            <button type="submit" disabled={sending} className="w-full h-[52px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
              {sending ? <><i className="fa-solid fa-spinner fa-spin"></i> Processing...</> : method === "cash" ? <><i className="fa-solid fa-check"></i> Place Order</> : <><i className="fa-solid fa-lock"></i> Pay {money(total)}</>}
            </button>
            <Link to="/cart" className="block text-center text-sm text-gray-500 hover:text-brand mt-4"><i className="fa-solid fa-arrow-left mr-2"></i>Back to Cart</Link>
          </div>
        </aside>
      </form>
    </section>
  );
}
