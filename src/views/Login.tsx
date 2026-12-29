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
import Illustration from "../components/Illustration";

const schema = Yup.object({
  email: Yup.string().email("Enter a valid email address").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function Login() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const form = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: schema,
    onSubmit: async (values) => {
      setLoading(true);
      setError("");
      try {
        const { data } = await authApi.signin(values);
        login(data.token, data.user);
        toast.success(`Welcome back, ${data.user?.name || ""}!`);
      } catch (err) {
        const message = errorText(err);
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <section className="banana-frame py-12 grid lg:grid-cols-2 gap-12 items-center">
      <div className="hidden lg:block text-center">
        <Illustration />
        <h2 className="text-3xl font-bold text-gray-800 mt-8">FreshCart - Your One-Stop Shop for Fresh Products</h2>
        <p className="text-gray-500 mt-3 max-w-md mx-auto">Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
        <div className="flex justify-center gap-6 mt-5 text-sm text-gray-500">
          <span><i className="fa-solid fa-truck text-brand mr-2"></i>Free Delivery</span>
          <span><i className="fa-solid fa-shield-halved text-brand mr-2"></i>Secure Payment</span>
          <span><i className="fa-solid fa-clock text-brand mr-2"></i>24/7 Support</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[520px] w-full mx-auto">
        <div className="text-center mb-7">
          <h1 className="text-3xl font-bold"><span className="text-brand">Fresh</span>Cart</h1>
          <h2 className="text-xl font-bold text-gray-800 mt-2">Welcome Back!</h2>
          <p className="text-sm text-gray-500 mt-1">Sign in to continue your fresh shopping experience</p>
        </div>
        <Social />
        <div className="flex items-center gap-3 my-6 text-xs text-gray-400"><span className="flex-1 h-px bg-gray-200"></span>OR CONTINUE WITH EMAIL<span className="flex-1 h-px bg-gray-200"></span></div>
        {error && <div className="mb-5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3"><i className="fa-solid fa-circle-exclamation mr-2"></i>{error}</div>}
        <form onSubmit={form.handleSubmit} className="flex flex-col gap-5">
          <Input form={form} name="email" label="Email Address" icon="fa-envelope" type="email" placeholder="Enter your email" />
          <Input
            form={form}
            name="password"
            label="Password"
            icon="fa-lock"
            type="password"
            placeholder="Enter your password"
            right={<Link to="/forgot-password" className="text-xs font-semibold text-brand hover:text-brand-dark">Forgot Password?</Link>}
          />
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" defaultChecked className="accent-green-600 w-[16px] h-[16px]" /> Keep me signed in
          </label>
          <button type="submit" disabled={loading} className="h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
            {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Signing In...</> : "Sign In"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">New to FreshCart? <Link to="/register" className="text-brand font-semibold hover:text-brand-dark">Create an account</Link></p>
        <div className="flex justify-center gap-5 mt-5 text-xs text-gray-400">
          <span><i className="fa-solid fa-lock mr-1"></i>SSL Secured</span>
          <span><i className="fa-solid fa-users mr-1"></i>50K+ Users</span>
          <span><i className="fa-solid fa-star mr-1"></i>4.9 Rating</span>
        </div>
      </div>
    </section>
  );
}
