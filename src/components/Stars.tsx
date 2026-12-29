"use client";

export default function Stars({ value = 0, count, size = "text-xs" }: any) {
  return (
    <div className={`flex items-center gap-1 ${size}`}>
      <div className="flex text-amber-400">
        {[1, 2, 3, 4, 5].map((n) => (
          <i
            key={n}
            className={value >= n ? "fa-solid fa-star" : value >= n - 0.5 ? "fa-solid fa-star-half-stroke" : "fa-regular fa-star"}
          ></i>
        ))}
      </div>
      <span className="text-gray-500">
        {Number(value || 0).toFixed(1)}
        {count !== undefined && ` (${count})`}
      </span>
    </div>
  );
}
