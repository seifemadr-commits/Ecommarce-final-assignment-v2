"use client";

import { Link } from "@/lib/router";

export default function PageBanner({ icon, image, title, subtitle, crumbs = [], purple = false }: any) {
  return (
    <section className={`${purple ? "bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500" : "bg-gradient-to-r from-green-600 via-green-500 to-green-400"} text-white`}>
      <div className="banana-frame py-10 md:py-12">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-white/80 mb-5">
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label} className="flex items-center gap-2">
              <span>/</span>
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white">{crumb.label}</Link>
              ) : (
                <span className="text-white font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <div className="w-[64px] h-[64px] md:w-[80px] md:h-[80px] rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg shrink-0 overflow-hidden">
            {image ? (
              <img src={image} alt={title} className="w-full h-full object-contain bg-white p-2" />
            ) : (
              <i className={`fa-solid ${icon} text-[28px] md:text-[34px]`}></i>
            )}
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
            {subtitle && <p className="text-white/85 mt-1">{subtitle}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
