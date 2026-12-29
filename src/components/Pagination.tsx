"use client";

export default function Pagination({ page, pages, onChange }: any) {
  if (!pages || pages < 2) return null;
  const list = Array.from({ length: pages }, (_, i) => i + 1);
  const btn = "w-[40px] h-[40px] rounded-lg flex items-center justify-center text-sm font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button disabled={page === 1} onClick={() => onChange(page - 1)} className={`${btn} border border-gray-200 bg-white hover:border-brand`}>
        <i className="fa-solid fa-chevron-left text-xs"></i>
      </button>
      {list.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`${btn} ${n === page ? "bg-brand text-white shadow-md" : "bg-white border border-gray-200 text-gray-700 hover:border-brand hover:text-brand"}`}
        >
          {n}
        </button>
      ))}
      <button disabled={page === pages} onClick={() => onChange(page + 1)} className={`${btn} border border-gray-200 bg-white hover:border-brand`}>
        <i className="fa-solid fa-chevron-right text-xs"></i>
      </button>
    </div>
  );
}
