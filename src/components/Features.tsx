"use client";

const list = [
  { icon: "fa-truck", title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: "fa-rotate-left", title: "Easy Returns", text: "14-day return policy" },
  { icon: "fa-shield-halved", title: "Secure Payment", text: "100% secure checkout" },
  { icon: "fa-headset", title: "24/7 Support", text: "Contact us anytime" },
];

export default function Features() {
  return (
    <section className="bg-green-50 border-t border-green-100">
      <div className="banana-frame py-7 grid grid-cols-2 lg:grid-cols-4 gap-5">
        {list.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <div className="w-[44px] h-[44px] rounded-xl bg-green-100 text-brand flex items-center justify-center shrink-0">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-800">{item.title}</h4>
              <p className="text-xs text-gray-500">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
