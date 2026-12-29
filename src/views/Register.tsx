"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { authApi, errorText } from "../api/api";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Social from "../components/Social";

const schema = Yup.object({
  name: Yup.string().trim().min(3, "Name must be at least 3 characters").max(30, "Name is too long").required("Name is required"),
  email: Yup.string().email("Enter a valid email address").required("Email is required"),
  password: Yup.string()
    .min(8, "At least 8 characters")
    .matches(/[A-Z]/, "Add at least one uppercase letter")
    .matches(/[a-z]/, "Add at least one lowercase letter")
    .matches(/[0-9]/, "Add at least one number")
    .required("Password is required"),
  rePassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Please confirm your password"),
  phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number").required("Phone number is required"),
  terms: Yup.boolean().oneOf([true], "You must accept the terms"),
});

function strength(value) {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score;
}

const levels = [
  ["", "bg-gray-200"],
  ["Weak", "bg-red-500"],
  ["Fair", "bg-orange-400"],
  ["Good", "bg-yellow-400"],
  ["Strong", "bg-green-500"],
];

export default function Register() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const form = useFormik({
    initialValues: { name: "", email: "", password: "", rePassword: "", phone: "", terms: false },
    validationSchema: schema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const { name, email, password, rePassword, phone } = values;
        const { data } = await authApi.signup({ name, email, password, rePassword, phone });
        login(data.token, data.user);
        toast.success("Account created successfully!");
      } catch (err) {
        toast.error(errorText(err));
      } finally {
        setLoading(false);
      }
    },
  });

  const score = strength(form.values.password);

  return (
    <section className="banana-frame py-12 grid lg:grid-cols-2 gap-12 items-start">
      <div className="hidden lg:block pt-6">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to <span className="text-brand">FreshCart</span></h1>
        <p className="text-gray-500 mt-3 text-lg">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
        <div className="flex flex-col gap-6 mt-10">
          {[
            ["fa-star", "Premium Quality", "Premium quality products sourced from trusted suppliers."],
            ["fa-truck-fast", "Fast Delivery", "Same-day delivery available in most areas"],
            ["fa-shield-halved", "Secure Shopping", "Your data and payments are completely secure"],
          ].map(([icon, title, text]) => (
            <div key={title} className="flex items-start gap-4">
              <span className="w-[48px] h-[48px] rounded-full bg-green-100 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${icon}`}></i></span>
              <div>
                <h3 className="font-bold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mt-10">
          <div className="flex items-center gap-3">
            <span className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white font-bold flex items-center justify-center">SJ</span>
            <div>
              <p className="font-bold text-gray-800">Sarah Johnson</p>
              <p className="text-amber-400 text-sm">★★★★★</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 italic mt-4">"FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[540px] w-full mx-auto">
        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-gray-800">Create Your Account</h2>
          <p className="text-sm text-gray-500 mt-1">Start your fresh journey with us today</p>
        </div>
        <Social row />
        <div className="flex items-center gap-3 my-6 text-xs text-gray-400"><span className="flex-1 h-px bg-gray-200"></span>or<span className="flex-1 h-px bg-gray-200"></span></div>
        <form onSubmit={form.handleSubmit} className="flex flex-col gap-5">
          <Input form={form} name="name" label="Name*" icon="fa-user" placeholder="Ali" />
          <Input form={form} name="email" label="Email*" icon="fa-envelope" type="email" placeholder="ali@example.com" />
          <div>
            <Input form={form} name="password" label="Password*" icon="fa-lock" type="password" placeholder="Create a strong password" />
            {form.values.password && (
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 grid grid-cols-4 gap-1">
                  {[1, 2, 3, 4].map((n) => <span key={n} className={`h-[5px] rounded-full ${n <= score ? levels[score][1] : "bg-gray-200"}`}></span>)}
                </div>
                <span className="text-xs font-semibold text-gray-500 w-[48px] text-right">{levels[score][0]}</span>
              </div>
            )}
            {!form.errors.password && <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters with numbers and symbols</p>}
          </div>
          <Input form={form} name="rePassword" label="Confirm Password*" icon="fa-lock" type="password" placeholder="Confirm your password" />
          <Input form={form} name="phone" label="Phone Number*" icon="fa-phone" type="tel" placeholder="01xxxxxxxxx" />
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" {...form.getFieldProps("terms")} checked={form.values.terms} className="accent-green-600 w-[16px] h-[16px]" />
              I agree to the <Link to="/contact" className="text-brand font-semibold">Terms of Service</Link> and <Link to="/contact" className="text-brand font-semibold">Privacy Policy</Link> *
            </label>
            {form.touched.terms && form.errors.terms && <p className="text-xs text-red-500 mt-1">{form.errors.terms}</p>}
          </div>
          <button type="submit" disabled={loading} className="h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
            {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Creating Account...</> : <><i className="fa-solid fa-user-plus"></i> Create My Account</>}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">Already have an account? <Link to="/login" className="text-brand font-semibold hover:text-brand-dark">Sign In</Link></p>
      </div>
    </section>
  );
}
