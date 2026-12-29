"use client";

import { useState } from "react";

export default function Input({ form, name, label, icon, type = "text", placeholder, right, hint }: any) {
  const [show, setShow] = useState(false);
  const error = form.touched[name] && form.errors[name];
  const isPassword = type === "password";
  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={name} className="text-sm font-semibold text-gray-700">{label}</label>
        {right}
      </div>
      <div className="relative mt-2">
        <i className={`fa-solid ${icon} absolute left-4 top-[16px] text-gray-400 text-sm`}></i>
        <input
          id={name}
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
          {...form.getFieldProps(name)}
          className={`w-full h-[48px] rounded-xl border bg-white pl-[42px] ${isPassword ? "pr-[44px]" : "pr-4"} text-sm outline-none transition ${error ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-brand focus:ring-4 focus:ring-green-50"}`}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-[14px] text-gray-400 hover:text-gray-600 cursor-pointer">
            <i className={`fa-regular ${show ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        )}
      </div>
      {error ? (
        <p className="text-xs text-red-500 mt-1"><i className="fa-solid fa-circle-exclamation mr-1"></i>{form.errors[name]}</p>
      ) : (
        hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>
      )}
    </div>
  );
}
