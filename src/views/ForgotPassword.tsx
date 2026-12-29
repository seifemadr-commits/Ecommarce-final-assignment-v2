"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { authApi, errorText } from "../api/api";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";

const steps = ["Email", "Verify Code", "New Password"];

export default function ForgotPassword() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async (job) => {
    setLoading(true);
    try {
      await job();
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  const emailForm = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({ email: Yup.string().email("Enter a valid email address").required("Email is required") }),
    onSubmit: (values) =>
      run(async () => {
        const { data } = await authApi.forgotPassword(values.email);
        setEmail(values.email);
        toast.success(data.message || "Reset code sent to your email");
        setStep(1);
      }),
  });

  const codeForm = useFormik({
    initialValues: { resetCode: "" },
    validationSchema: Yup.object({ resetCode: Yup.string().matches(/^[0-9]{4,6}$/, "Enter the code from your email").required("Code is required") }),
    onSubmit: (values) =>
      run(async () => {
        await authApi.verifyCode(values.resetCode);
        toast.success("Code verified");
        setStep(2);
      }),
  });

  const passForm = useFormik({
    initialValues: { newPassword: "", confirm: "" },
    validationSchema: Yup.object({
      newPassword: Yup.string().min(8, "At least 8 characters").matches(/[A-Z]/, "Add an uppercase letter").matches(/[0-9]/, "Add a number").required("Password is required"),
      confirm: Yup.string().oneOf([Yup.ref("newPassword")], "Passwords do not match").required("Please confirm your password"),
    }),
    onSubmit: (values) =>
      run(async () => {
        const { data } = await authApi.resetPassword({ email, newPassword: values.newPassword });
        if (data.token) login(data.token, { email });
        toast.success("Password reset successfully!");
        if (!data.token) navigate("/login", { replace: true });
      }),
  });

  const button = (text, icon) => (
    <button type="submit" disabled={loading} className="h-[50px] rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
      {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Please wait...</> : <><i className={`fa-solid ${icon}`}></i> {text}</>}
    </button>
  );

  return (
    <section className="banana-frame py-14">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-[520px] mx-auto">
        <div className="text-center mb-8">
          <span className="w-[64px] h-[64px] rounded-2xl bg-green-50 text-brand flex items-center justify-center mx-auto mb-4">
            <i className={`fa-solid ${["fa-envelope-open-text", "fa-shield-halved", "fa-key"][step]} text-2xl`}></i>
          </span>
          <h1 className="text-2xl font-bold text-gray-800">{["Forgot Password?", "Check Your Email", "Set New Password"][step]}</h1>
          <p className="text-sm text-gray-500 mt-2">
            {step === 0 && "No worries! Enter your email and we'll send you a reset code."}
            {step === 1 && <>We sent a verification code to <b className="text-gray-800">{email}</b></>}
            {step === 2 && "Your new password must be different from previous passwords."}
          </p>
        </div>

        <div className="grid grid-cols-3 mb-8 relative">
          <span className="absolute top-[16px] left-[16.66%] right-[16.66%] h-[2px] bg-gray-200"></span>
          <span className="absolute top-[16px] left-[16.66%] h-[2px] bg-brand transition-all duration-500" style={{ width: `${step * 33.33}%` }}></span>
          {steps.map((label, i) => (
            <div key={label} className="relative flex flex-col items-center gap-1">
              <span className={`w-[32px] h-[32px] rounded-full text-sm font-bold flex items-center justify-center transition ${i <= step ? "bg-brand text-white" : "bg-gray-100 text-gray-400"} ${i === step ? "ring-4 ring-green-100" : ""}`}>
                {i < step ? <i className="fa-solid fa-check"></i> : i + 1}
              </span>
              <span className={`text-[11px] font-semibold ${i <= step ? "text-brand" : "text-gray-400"}`}>{label}</span>
            </div>
          ))}
        </div>

        {step === 0 && (
          <form onSubmit={emailForm.handleSubmit} className="flex flex-col gap-5">
            <Input form={emailForm} name="email" label="Email Address" icon="fa-envelope" type="email" placeholder="Enter your email" />
            {button("Send Reset Code", "fa-paper-plane")}
          </form>
        )}
        {step === 1 && (
          <form onSubmit={codeForm.handleSubmit} className="flex flex-col gap-5">
            <Input form={codeForm} name="resetCode" label="Verification Code" icon="fa-hashtag" placeholder="Enter the 6-digit code" />
            {button("Verify Code", "fa-check")}
            <button type="button" onClick={() => run(async () => { await authApi.forgotPassword(email); toast.success("A new code was sent"); })} className="text-sm text-gray-500 hover:text-brand cursor-pointer">
              Didn't receive the code? <span className="font-semibold text-brand">Resend</span>
            </button>
          </form>
        )}
        {step === 2 && (
          <form onSubmit={passForm.handleSubmit} className="flex flex-col gap-5">
            <Input form={passForm} name="newPassword" label="New Password" icon="fa-lock" type="password" placeholder="Enter new password" />
            <Input form={passForm} name="confirm" label="Confirm Password" icon="fa-lock" type="password" placeholder="Confirm new password" />
            {button("Reset Password", "fa-key")}
          </form>
        )}

        <Link to="/login" className="block text-center text-sm text-gray-500 hover:text-brand mt-6"><i className="fa-solid fa-arrow-left mr-2"></i>Back to Sign In</Link>
      </div>
    </section>
  );
}
