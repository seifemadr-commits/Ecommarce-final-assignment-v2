"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import PageBanner from "../components/PageBanner";

export default function Contact() {
  const form = useFormik({
    initialValues: { name: "", email: "", subject: "", message: "" },
    validationSchema: Yup.object({
      name: Yup.string().trim().min(3, "Name is too short").required("Name is required"),
      email: Yup.string().email("Enter a valid email").required("Email is required"),
      subject: Yup.string().required("Choose a subject"),
      message: Yup.string().trim().min(10, "Message is too short").required("Message is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      toast.success("Message sent! We'll get back to you soon.");
      resetForm();
    },
  });

  const box = (name) => `w-full rounded-xl border bg-white px-4 text-sm outline-none transition ${form.touched[name] && form.errors[name] ? "border-red-400" : "border-gray-200 focus:border-brand"}`;
  const err = (name) => form.touched[name] && form.errors[name] && <p className="text-xs text-red-500 mt-1">{form.errors[name]}</p>;

  return (
    <>
      <PageBanner icon="fa-headset" title="Contact Us" subtitle="We'd love to hear from you. Get in touch with our team." crumbs={[{ label: "Contact Us" }]} />
      <section className="banana-frame py-10 grid lg:grid-cols-[340px_1fr] gap-8 items-start">
        <div className="flex flex-col gap-4">
          {[
            ["fa-phone", "Phone", "Mon-Fri from 8am to 6pm", "+1 (800) 123-4567"],
            ["fa-envelope", "Email", "We'll respond within 24 hours", "support@freshcart.com"],
            ["fa-location-dot", "Office", "123 Commerce Street", "New York, NY 10001"],
            ["fa-clock", "Business Hours", "Monday - Friday: 8am - 6pm", "Saturday: 9am - 4pm"],
          ].map(([icon, title, a, b]) => (
            <div key={title} className="bg-white rounded-xl border border-gray-100 p-5 flex gap-4">
              <span className="w-[44px] h-[44px] rounded-xl bg-green-50 text-brand flex items-center justify-center shrink-0"><i className={`fa-solid ${icon}`}></i></span>
              <div>
                <h3 className="font-bold text-gray-800">{title}</h3>
                <p className="text-xs text-gray-500">{a}</p>
                <p className="text-sm text-brand font-semibold mt-1">{b}</p>
              </div>
            </div>
          ))}
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-3">Follow Us</h3>
            <div className="flex gap-2">
              {["fa-facebook-f", "fa-x-twitter", "fa-instagram", "fa-linkedin-in"].map((i) => (
                <a key={i} href="#" className="w-[38px] h-[38px] rounded-full bg-gray-100 text-gray-600 hover:bg-brand hover:text-white flex items-center justify-center transition"><i className={`fa-brands ${i} text-sm`}></i></a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <form onSubmit={form.handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-[44px] h-[44px] rounded-xl bg-brand text-white flex items-center justify-center"><i className="fa-solid fa-paper-plane"></i></span>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Send us a Message</h2>
                <p className="text-sm text-gray-500">Fill out the form and we'll get back to you</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="text-sm font-semibold text-gray-700">Full Name</label><input {...form.getFieldProps("name")} placeholder="John Doe" className={`${box("name")} h-[46px] mt-2`} />{err("name")}</div>
              <div><label className="text-sm font-semibold text-gray-700">Email Address</label><input {...form.getFieldProps("email")} placeholder="john@example.com" className={`${box("email")} h-[46px] mt-2`} />{err("email")}</div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-semibold text-gray-700">Subject</label>
              <select {...form.getFieldProps("subject")} className={`${box("subject")} h-[46px] mt-2 cursor-pointer`}>
                <option value="">Select a subject</option>
                <option>Order Inquiry</option>
                <option>Shipping & Delivery</option>
                <option>Returns & Refunds</option>
                <option>Payment Issue</option>
                <option>Other</option>
              </select>
              {err("subject")}
            </div>
            <div className="mt-4">
              <label className="text-sm font-semibold text-gray-700">Message</label>
              <textarea rows={5} {...form.getFieldProps("message")} placeholder="How can we help you?" className={`${box("message")} py-3 mt-2 resize-none`}></textarea>
              {err("message")}
            </div>
            <button type="submit" className="mt-5 h-[48px] px-8 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center gap-2 cursor-pointer"><i className="fa-solid fa-paper-plane"></i> Send Message</button>
          </form>
          <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex gap-4">
            <span className="w-[44px] h-[44px] rounded-xl bg-white text-brand flex items-center justify-center shrink-0"><i className="fa-solid fa-circle-question"></i></span>
            <div>
              <h3 className="font-bold text-gray-800">Looking for quick answers?</h3>
              <p className="text-sm text-gray-500">Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
