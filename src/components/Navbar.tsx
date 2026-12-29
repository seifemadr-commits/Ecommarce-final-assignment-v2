"use client";

import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "@/lib/router";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useCategories } from "../api/queries";
import Logo from "./Logo";

const wanted = ["Electronics", "Women's Fashion", "Men's Fashion", "Beauty & Health"];

export default function Navbar() {
  const { isLoggedIn, userName, logout } = useAuth();
  const { count, resetCart } = useCart();
  const { ids } = useWishlist();
  const { data: categories = [] } = useCategories();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [menu, setMenu] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef(null);

  const picked = wanted.map((name) => categories.find((c) => c.name === name)).filter(Boolean);
  const shown = picked.length ? picked : categories.slice(0, 4);

  useEffect(() => {
    const close = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function submit(e) {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    setMenu(false);
  }

  function signOut() {
    logout();
    resetCart();
    setUserOpen(false);
    navigate("/login");
  }

  const link = ({ isActive }: any) => `text-[15px] font-medium transition ${isActive ? "text-brand" : "text-gray-700 hover:text-brand"}`;

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="hidden md:block border-b border-gray-100 text-xs text-gray-600">
        <div className="banana-frame h-[38px] flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><i className="fa-solid fa-truck text-brand"></i> Free Shipping on Orders 500 EGP</span>
            <span className="flex items-center gap-2"><i className="fa-solid fa-gift text-brand"></i> New Arrivals Daily</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+18001234567" className="flex items-center gap-2 hover:text-brand"><i className="fa-solid fa-phone"></i> +1 (800) 123-4567</a>
            <a href="mailto:support@freshcart.com" className="flex items-center gap-2 hover:text-brand"><i className="fa-regular fa-envelope"></i> support@freshcart.com</a>
            {isLoggedIn ? (
              <>
                <Link to="/account" className="flex items-center gap-2 hover:text-brand"><i className="fa-regular fa-user"></i> {userName}</Link>
                <button onClick={signOut} className="flex items-center gap-2 hover:text-red-500 cursor-pointer"><i className="fa-solid fa-arrow-right-from-bracket"></i> Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 hover:text-brand"><i className="fa-regular fa-user"></i> Sign In</Link>
                <Link to="/register" className="flex items-center gap-2 hover:text-brand"><i className="fa-solid fa-user-plus"></i> Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-b border-gray-100 shadow-sm">
        <div className="banana-frame h-[76px] flex items-center gap-6">
          <Logo />
          <form onSubmit={submit} className="hidden lg:flex flex-1 max-w-[420px] relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="w-full h-[46px] rounded-full bg-gray-50 border border-gray-200 pl-5 pr-[56px] text-sm outline-none focus:border-brand focus:bg-white transition"
            />
            <button className="absolute right-[5px] top-[5px] w-[36px] h-[36px] rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center cursor-pointer">
              <i className="fa-solid fa-magnifying-glass text-sm"></i>
            </button>
          </form>

          <nav className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/products" className={link}>Shop</NavLink>
            <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <NavLink to="/categories" className={link}>
                Categories <i className="fa-solid fa-chevron-down text-[10px] ml-1"></i>
              </NavLink>
              {catOpen && (
                <div className="absolute top-full left-[-12px] pt-3 w-[220px]">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                    <Link to="/categories" onClick={() => setCatOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-brand">All Categories</Link>
                    {shown.map((cat) => (
                      <Link
                        key={cat._id}
                        to={`/products?category=${cat._id}`}
                        onClick={() => setCatOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-brand"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/brands" className={link}>Brands</NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-4">
            <Link to="/contact" className="hidden xl:flex items-center gap-2">
              <span className="w-[38px] h-[38px] rounded-full bg-green-50 text-brand flex items-center justify-center"><i className="fa-solid fa-headset"></i></span>
              <span className="leading-[14px]">
                <span className="block text-[11px] text-gray-400">Support</span>
                <span className="block text-xs font-bold text-gray-700">24/7 Help</span>
              </span>
            </Link>
            <Link to="/wishlist" className="relative text-gray-600 hover:text-brand text-xl" title="Wishlist">
              <i className="fa-regular fa-heart"></i>
              {ids.length > 0 && (
                <span className="absolute -top-2 -right-3 min-w-[20px] h-[20px] px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center">{ids.length}</span>
              )}
            </Link>
            <Link to="/cart" className="relative text-gray-600 hover:text-brand text-xl" title="Cart">
              <i className="fa-solid fa-cart-shopping"></i>
              {count > 0 && (
                <span className="absolute -top-2 -right-3 min-w-[20px] h-[20px] px-1 rounded-full bg-brand text-white text-[11px] font-bold flex items-center justify-center">{count}</span>
              )}
            </Link>
            {isLoggedIn ? (
              <div className="relative hidden md:block" ref={userRef}>
                <button onClick={() => setUserOpen(!userOpen)} className="flex items-center gap-2 bg-green-50 hover:bg-green-100 rounded-full pl-1 pr-3 py-1 cursor-pointer">
                  <span className="w-[34px] h-[34px] rounded-full bg-brand text-white font-bold flex items-center justify-center uppercase">{userName.charAt(0) || "U"}</span>
                  <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                </button>
                {userOpen && (
                  <div className="absolute right-0 top-full mt-3 w-[220px] bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                    <div className="px-4 py-2 border-b border-gray-100 mb-1">
                      <p className="text-sm font-bold text-gray-800 truncate">{userName}</p>
                      <p className="text-xs text-gray-400">Welcome back!</p>
                    </div>
                    {[
                      ["fa-user", "My Account", "/account"],
                      ["fa-box", "My Orders", "/allorders"],
                      ["fa-heart", "Wishlist", "/wishlist"],
                      ["fa-location-dot", "Addresses", "/account?tab=addresses"],
                      ["fa-lock", "Change Password", "/account?tab=password"],
                    ].map(([icon, label, to]) => (
                      <Link key={label} to={to} onClick={() => setUserOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-brand">
                        <i className={`fa-solid ${icon} w-[16px]`}></i> {label}
                      </Link>
                    ))}
                    <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 cursor-pointer">
                      <i className="fa-solid fa-arrow-right-from-bracket w-[16px]"></i> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">
                <i className="fa-regular fa-user"></i> Sign In
              </Link>
            )}
            <button onClick={() => setMenu(!menu)} className="lg:hidden w-[40px] h-[40px] rounded-lg border border-gray-200 text-gray-700 cursor-pointer">
              <i className={`fa-solid ${menu ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>
      </div>

      {menu && (
        <div className="lg:hidden border-b border-gray-100 bg-white shadow-md">
          <div className="banana-frame py-4 flex flex-col gap-3">
            <form onSubmit={submit} className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for products..."
                className="w-full h-[44px] rounded-full bg-gray-50 border border-gray-200 pl-5 pr-[52px] text-sm outline-none focus:border-brand"
              />
              <button className="absolute right-[4px] top-[4px] w-[36px] h-[36px] rounded-full bg-brand text-white cursor-pointer">
                <i className="fa-solid fa-magnifying-glass text-sm"></i>
              </button>
            </form>
            {[
              ["Home", "/"],
              ["Shop", "/products"],
              ["Categories", "/categories"],
              ["Brands", "/brands"],
              ["Wishlist", "/wishlist"],
              ["Cart", "/cart"],
              ...(isLoggedIn ? [["My Orders", "/allorders"], ["My Account", "/account"]] : [["Sign In", "/login"], ["Sign Up", "/register"]]),
            ].map(([label, to]) => (
              <NavLink key={label} to={to} end={to === "/"} onClick={() => setMenu(false)} className={({ isActive }) => `py-2 px-3 rounded-lg text-sm font-medium ${isActive ? "bg-green-50 text-brand" : "text-gray-700"}`}>
                {label}
              </NavLink>
            ))}
            {isLoggedIn && (
              <button onClick={signOut} className="text-left py-2 px-3 rounded-lg text-sm font-medium text-red-500 cursor-pointer">Sign Out</button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
