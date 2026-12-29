"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import toast from "react-hot-toast";
import { useCategories, useProducts } from "../api/queries";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";

const slides = [
  { title: "Fresh Products Delivered to your Door", text: "Get 20% off your first order", pick: "SuperMarket" },
  { title: "Premium Quality Guaranteed", text: "Fresh from the source to your table", pick: "Electronics" },
  { title: "Fast & Free Delivery", text: "Same day delivery available on all orders", pick: "Women's Fashion" },
];

const perks = [
  { icon: "fa-truck", title: "Free Shipping", text: "On orders over 500 EGP", color: "bg-blue-50 text-blue-500" },
  { icon: "fa-shield-halved", title: "Secure Payment", text: "100% secure transactions", color: "bg-green-50 text-green-600" },
  { icon: "fa-rotate-left", title: "Easy Returns", text: "14-day return policy", color: "bg-orange-50 text-orange-500" },
  { icon: "fa-headset", title: "24/7 Support", text: "Dedicated support team", color: "bg-purple-50 text-purple-500" },
];

function Title({ first, second, to, label }: any) {
  return (
    <div className="flex items-center justify-between mb-7">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-brand pl-3">
        {first} <span className="text-brand">{second}</span>
      </h2>
      {to && (
        <Link to={to} className="text-sm font-semibold text-brand hover:text-brand-dark flex items-center gap-2">
          {label} <i className="fa-solid fa-arrow-right text-xs"></i>
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const { data, isLoading } = useProducts({ limit: 40 });
  const [email, setEmail] = useState("");

  const imageFor = (name, i) => categories.find((c) => c.name === name)?.image || categories[i]?.image;

  function subscribe(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Please enter a valid email");
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <>
      <section className="relative">
        <Swiper modules={[Autoplay, Navigation, Pagination]} navigation pagination={{ clickable: true }} autoplay={{ delay: 5000 }} loop className="pancake-stage">
          {slides.map((slide, i) => (
            <SwiperSlide key={slide.title}>
              <div className="relative h-[340px] md:h-[420px] overflow-hidden bg-green-600">
                {imageFor(slide.pick, i) && (
                  <img src={imageFor(slide.pick, i)} alt="" className="absolute inset-0 w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/95 via-green-500/80 to-green-400/50"></div>
                <div className="relative banana-frame h-full flex flex-col justify-center text-white md:pl-[80px] min-[1440px]:pl-4">
                  <h1 className="text-3xl md:text-5xl font-bold max-w-[560px]">{slide.title}</h1>
                  <p className="mt-4 text-lg text-white/90">{slide.text}</p>
                  <div className="flex gap-3 mt-7">
                    <Link to="/products" className="bg-white text-brand font-semibold px-6 py-3 rounded-lg hover:scale-105 transition">Shop Now</Link>
                    <Link to="/products?sort=-priceAfterDiscount" className="border-2 border-white/80 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-brand transition">View Deals</Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="banana-frame py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {perks.map((perk) => (
          <div key={perk.title} className="bg-white rounded-xl p-5 flex items-center gap-4 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className={`w-[50px] h-[50px] rounded-full flex items-center justify-center ${perk.color}`}>
              <i className={`fa-solid ${perk.icon} text-lg`}></i>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">{perk.title}</h3>
              <p className="text-xs text-gray-500">{perk.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="banana-frame py-8">
        <Title first="Shop By" second="Category" to="/categories" label="View All Categories" />
        {catLoading ? (
          <Loader text="Loading categories..." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
            {categories.map((cat) => (
              <Link key={cat._id} to={`/categories/${cat._id}`} className="group bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition">
                <div className="w-[88px] h-[88px] mx-auto rounded-full overflow-hidden bg-gray-50 mb-3">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-semibold text-sm text-gray-800 group-hover:text-brand">{cat.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="banana-frame py-8 grid md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-br from-emerald-500 to-green-700">
          <div className="absolute -right-[40px] -top-[40px] w-[180px] h-[180px] rounded-full bg-white/10"></div>
          <div className="absolute right-[40px] bottom-[-60px] w-[140px] h-[140px] rounded-full bg-white/10"></div>
          <span className="inline-flex items-center gap-2 bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-4"><i className="fa-solid fa-fire"></i> Deal of the Day</span>
          <h3 className="text-2xl md:text-3xl font-bold">Fresh Organic Fruits</h3>
          <p className="text-white/85 mt-2">Get up to 40% off on selected organic fruits</p>
          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold">40% OFF</span>
            <span className="text-xs text-white/80">Use code: <b>ORGANIC40</b></span>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 bg-white text-green-700 font-semibold text-sm px-5 py-2.5 rounded-lg mt-6 hover:gap-3 transition-all">
            Shop Now <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-br from-orange-400 to-rose-500">
          <div className="absolute -right-[40px] -top-[40px] w-[180px] h-[180px] rounded-full bg-white/10"></div>
          <div className="absolute right-[40px] bottom-[-60px] w-[140px] h-[140px] rounded-full bg-white/10"></div>
          <span className="inline-flex items-center gap-2 bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-4"><i className="fa-solid fa-wand-magic-sparkles"></i> New Arrivals</span>
          <h3 className="text-2xl md:text-3xl font-bold">Exotic Vegetables</h3>
          <p className="text-white/85 mt-2">Discover our latest collection of premium vegetables</p>
          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold">25% OFF</span>
            <span className="text-xs text-white/80">Use code: <b>FRESH25</b></span>
          </div>
          <Link to="/products?sort=-createdAt" className="inline-flex items-center gap-2 bg-white text-rose-500 font-semibold text-sm px-5 py-2.5 rounded-lg mt-6 hover:gap-3 transition-all">
            Explore Now <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
      </section>

      <section className="banana-frame py-8">
        <Title first="Featured" second="Products" to="/products" label="View All Products" />
        {isLoading ? <Loader text="Loading products..." /> : <ProductGrid products={data?.data || []} />}
      </section>

      <section className="banana-frame py-12">
        <div className="rounded-3xl bg-gradient-to-br from-green-50 via-white to-emerald-50 border border-green-100 p-8 md:p-12 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-[48px] h-[48px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-envelope"></i></span>
              <div>
                <p className="text-xs font-bold text-brand tracking-widest">NEWSLETTER</p>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Get the Freshest Updates <span className="block text-brand">Delivered Free</span></h2>
            <p className="text-gray-500 mt-3">Weekly recipes, seasonal offers & exclusive member perks.</p>
            <div className="flex flex-wrap gap-3 mt-5">
              {["Fresh Picks Weekly", "Free Delivery Codes", "Members-Only Deals"].map((t) => (
                <span key={t} className="text-xs bg-white border border-green-100 rounded-full px-3 py-2 text-gray-600 flex items-center gap-2">
                  <i className="fa-solid fa-circle-check text-brand"></i> {t}
                </span>
              ))}
            </div>
            <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-3 mt-6 max-w-[520px]">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="flex-1 h-[50px] rounded-xl border border-gray-200 bg-white px-5 text-sm outline-none focus:border-brand" />
              <button className="h-[50px] px-6 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer">
                Subscribe <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-3"><i className="fa-solid fa-lock text-brand mr-1"></i> Unsubscribe anytime. No spam, ever.</p>
          </div>
          <div className="bg-[#111827] rounded-2xl p-7 text-white">
            <span className="inline-flex items-center gap-2 text-xs bg-brand/20 text-green-300 px-3 py-1 rounded-full"><i className="fa-solid fa-mobile-screen"></i> MOBILE APP</span>
            <h3 className="text-2xl font-bold mt-4">Shop Faster on Our App</h3>
            <p className="text-sm text-gray-400 mt-2">Get app-exclusive deals & 15% off your first order.</p>
            <div className="flex flex-col gap-3 mt-6">
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-xl px-4 py-3 transition">
                <i className="fa-brands fa-apple text-2xl"></i>
                <span><span className="block text-[11px] text-gray-400">Download on the</span><span className="block text-sm font-semibold">App Store</span></span>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-xl px-4 py-3 transition">
                <i className="fa-brands fa-google-play text-xl"></i>
                <span><span className="block text-[11px] text-gray-400">Get it on</span><span className="block text-sm font-semibold">Google Play</span></span>
              </a>
            </div>
            <p className="text-xs text-gray-400 mt-5"><span className="text-amber-400">★★★★★</span> 4.9 · 100K+ downloads</p>
          </div>
        </div>
      </section>
    </>
  );
}
