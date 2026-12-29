"use client";

import toast from "react-hot-toast";

export default function Social({ row = false }: any) {
  const soon = (name) => toast(`${name} sign in is coming soon`, { icon: "🔒" });
  const btn = "h-[46px] rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center justify-center gap-3 cursor-pointer transition";
  return (
    <div className={row ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3"}>
      <button type="button" onClick={() => soon("Google")} className={btn}>
        <i className="fa-brands fa-google text-red-500"></i> {row ? "Google" : "Continue with Google"}
      </button>
      <button type="button" onClick={() => soon("Facebook")} className={btn}>
        <i className="fa-brands fa-facebook text-blue-600"></i> {row ? "Facebook" : "Continue with Facebook"}
      </button>
    </div>
  );
}
