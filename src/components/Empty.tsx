"use client";

import { Link } from "@/lib/router";

export default function Empty({ icon = "fa-box-open", title, text, action, to = "/products", onAction, small = false }: any) {
  return (
    <div className={`flex flex-col items-center text-center ${small ? "py-10" : "py-[70px]"}`}>
      <div className="w-[88px] h-[88px] rounded-full bg-gray-100 flex items-center justify-center mb-5">
        <i className={`fa-solid ${icon} text-[34px] text-gray-400`}></i>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {text && <p className="text-sm text-gray-500 max-w-md mb-6">{text}</p>}
      {action && onAction && (
        <button onClick={onAction} className="bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-6 py-3 rounded-lg transition cursor-pointer">
          {action}
        </button>
      )}
      {action && !onAction && (
        <Link to={to} className="bg-brand hover:bg-brand-dark text-white font-semibold text-sm px-6 py-3 rounded-lg transition inline-flex items-center gap-2">
          {action} <i className="fa-solid fa-arrow-right text-xs"></i>
        </Link>
      )}
    </div>
  );
}
