"use client";

import { Link } from "@/lib/router";
import Features from "./Features";

const columns = [
  {
    title: "Shop",
    links: [
      ["All Products", "/products"],
      ["Categories", "/categories"],
      ["Brands", "/brands"],
      ["Search", "/search"],
    ],
  },
  {
    title: "Account",
    links: [
      ["My Account", "/account"],
      ["Order History", "/allorders"],
      ["Wishlist", "/wishlist"],
      ["Shopping Cart", "/cart"],
      ["Sign In", "/login"],
      ["Create Account", "/register"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Contact Us", "/contact"],
      ["Help Center", "/contact"],
      ["Shipping Info", "/contact"],
      ["Returns & Refunds", "/contact"],
      ["Track Order", "/allorders"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "/contact"],
      ["Terms of Service", "/contact"],
      ["Cookie Policy", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      <Features />
      <div className="bg-[#0f172a] text-gray-400">
        <div className="banana-frame py-14 grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-2 mb-5">
              <i className="fa-solid fa-cart-shopping text-xl text-brand"></i>
              <span className="text-xl font-bold text-gray-800">FreshCart</span>
            </Link>
            <p className="text-sm leading-[24px] mb-5 max-w-md">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><i className="fa-solid fa-phone text-brand-light"></i> +1 (800) 123-4567</li>
              <li className="flex items-center gap-3"><i className="fa-solid fa-envelope text-brand-light"></i> support@freshcart.com</li>
              <li className="flex items-center gap-3"><i className="fa-solid fa-location-dot text-brand-light"></i> 123 Commerce Street, New York, NY 10001</li>
            </ul>
            <div className="flex gap-3 mt-6">
              {["fa-facebook-f", "fa-x-twitter", "fa-instagram", "fa-youtube"].map((icon) => (
                <a key={icon} href="#" className="w-[38px] h-[38px] rounded-full bg-white/10 hover:bg-brand hover:text-white flex items-center justify-center transition">
                  <i className={`fa-brands ${icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-bold mb-4">{col.title}</h4>
                <ul className="space-y-3 text-sm">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="hover:text-brand-light transition">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="banana-frame py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
            <p>© {new Date().getFullYear()} FreshCart. All rights reserved.</p>
            <div className="flex items-center gap-4 text-[22px]">
              <i className="fa-brands fa-cc-visa"></i>
              <i className="fa-brands fa-cc-mastercard"></i>
              <i className="fa-brands fa-cc-paypal"></i>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
