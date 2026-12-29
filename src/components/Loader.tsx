"use client";

export default function Loader({ text = "Loading...", full = false }: any) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 text-gray-500 ${full ? "min-h-[60vh]" : "py-[80px]"}`}>
      <i className="fa-solid fa-spinner fa-spin text-[28px] text-brand"></i>
      <p className="text-sm">{text}</p>
    </div>
  );
}
