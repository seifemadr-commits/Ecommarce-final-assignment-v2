"use client";

export default function Illustration() {
  const items = [
    ["fa-apple-whole", "text-red-500", "top-[18%] left-[16%]", "text-[34px]"],
    ["fa-carrot", "text-orange-500", "top-[12%] right-[20%]", "text-[30px]"],
    ["fa-lemon", "text-yellow-400", "bottom-[24%] left-[12%]", "text-[30px]"],
    ["fa-pepper-hot", "text-red-600", "bottom-[30%] right-[14%]", "text-[28px]"],
    ["fa-leaf", "text-green-500", "top-[42%] left-[6%]", "text-[22px]"],
    ["fa-seedling", "text-green-600", "top-[40%] right-[6%]", "text-[24px]"],
  ];
  return (
    <div className="relative h-[300px] rounded-2xl bg-gradient-to-br from-green-50 via-white to-emerald-100 overflow-hidden">
      <div className="absolute w-[220px] h-[220px] rounded-full bg-green-200/50 -right-[60px] -bottom-[60px]"></div>
      <div className="absolute w-[140px] h-[140px] rounded-full bg-emerald-200/40 -left-[40px] -top-[40px]"></div>
      {items.map(([icon, color, pos, size]) => (
        <span key={icon} className={`absolute ${pos} w-[64px] h-[64px] rounded-2xl bg-white shadow-lg flex items-center justify-center`}>
          <i className={`fa-solid ${icon} ${color} ${size}`}></i>
        </span>
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[130px] h-[130px] rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-2xl flex items-center justify-center">
          <i className="fa-solid fa-basket-shopping text-white text-[56px]"></i>
        </div>
      </div>
    </div>
  );
}
