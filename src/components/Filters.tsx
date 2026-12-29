"use client";

import { useState } from "react";

const chips = [
  ["Under 500", "", "500"],
  ["Under 1K", "", "1000"],
  ["Under 5K", "", "5000"],
  ["Under 10K", "", "10000"],
];

function Box({ title, children, onClear, showClear }: any) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-gray-800">{title}</h4>
        {showClear && (
          <button onClick={onClear} className="text-xs text-brand font-semibold cursor-pointer">Clear</button>
        )}
      </div>
      {children}
    </div>
  );
}

export default function Filters({ categories, brands, selectedCats, selectedBrands, min, max, onToggleCat, onToggleBrand, onPrice, onClearCats, onClearBrands }: any) {
  const [from, setFrom] = useState(min);
  const [to, setTo] = useState(max);

  return (
    <aside className="flex flex-col gap-5">
      <Box title="Categories" showClear={selectedCats.length > 0} onClear={onClearCats}>
        <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto noodle-scroll pr-1">
          {categories.map((cat) => (
            <label key={cat._id} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer hover:text-brand">
              <input type="checkbox" checked={selectedCats.includes(cat._id)} onChange={() => onToggleCat(cat._id)} className="w-[16px] h-[16px] accent-green-600" />
              {cat.name}
            </label>
          ))}
        </div>
      </Box>

      <Box title="Price Range" showClear={Boolean(min || max)} onClear={() => { setFrom(""); setTo(""); onPrice("", ""); }}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400">Min (EGP)</label>
            <input type="number" min="0" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="0" className="w-full h-[40px] mt-1 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label className="text-xs text-gray-400">Max (EGP)</label>
            <input type="number" min="0" value={to} onChange={(e) => setTo(e.target.value)} placeholder="No limit" className="w-full h-[40px] mt-1 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-brand" />
          </div>
        </div>
        <button onClick={() => onPrice(from, to)} className="w-full mt-3 h-[38px] rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">Apply</button>
        <div className="flex flex-wrap gap-2 mt-3">
          {chips.map(([label, a, b]) => (
            <button
              key={label}
              onClick={() => { setFrom(a); setTo(b); onPrice(a, b); }}
              className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition ${max === b && !min ? "bg-brand text-white border-brand" : "border-gray-200 text-gray-600 hover:border-brand hover:text-brand"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </Box>

      <Box title="Brands" showClear={selectedBrands.length > 0} onClear={onClearBrands}>
        <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto noodle-scroll pr-1">
          {brands.map((brand) => (
            <label key={brand._id} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer hover:text-brand">
              <input type="checkbox" checked={selectedBrands.includes(brand._id)} onChange={() => onToggleBrand(brand._id)} className="w-[16px] h-[16px] accent-green-600" />
              {brand.name}
            </label>
          ))}
        </div>
      </Box>
    </aside>
  );
}
