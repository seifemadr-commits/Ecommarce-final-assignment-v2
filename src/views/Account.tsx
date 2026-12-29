"use client";

import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "@/lib/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addressApi, authApi, errorText } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Input from "../components/Input";
import ConfirmModal from "../components/ConfirmModal";
import Empty from "../components/Empty";

const tabs = [
  ["profile", "fa-user", "Profile"],
  ["addresses", "fa-location-dot", "Addresses"],
  ["password", "fa-lock", "Change Password"],
];

function Button({ loading, children }: any) {
  return (
    <button type="submit" disabled={loading} className="h-[48px] px-8 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 w-fit">
      {loading ? <><i className="fa-solid fa-spinner fa-spin"></i> Saving...</> : children}
    </button>
  );
}

function Profile() {
  const { user, userName, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const form = useFormik({
    enableReinitialize: true,
    initialValues: { name: user?.name || userName || "", email: user?.email || "", phone: user?.phone || "" },
    validationSchema: Yup.object({
      name: Yup.string().trim().min(3, "Name must be at least 3 characters").required("Name is required"),
      email: Yup.string().email("Enter a valid email address").required("Email is required"),
      phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
    }),
    onSubmit: async (values) => {
      const changes: any = {};
      if (values.name !== (user?.name || userName)) changes.name = values.name;
      if (values.email !== user?.email) changes.email = values.email;
      if (values.phone && values.phone !== user?.phone) changes.phone = values.phone;
      if (!Object.keys(changes).length) return toast("Nothing to update", { icon: "ℹ️" });
      setLoading(true);
      try {
        const { data } = await authApi.updateMe(changes);
        updateUser({ ...changes, ...data.user });
        toast.success("Profile updated successfully");
      } catch (err) {
        toast.error(errorText(err));
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <form onSubmit={form.handleSubmit} className="flex flex-col gap-5 max-w-[560px]">
      <h2 className="text-xl font-bold text-gray-800">Profile Information</h2>
      <Input form={form} name="name" label="Full Name" icon="fa-user" placeholder="Your name" />
      <Input form={form} name="email" label="Email Address" icon="fa-envelope" type="email" placeholder="you@example.com" />
      <Input form={form} name="phone" label="Phone Number" icon="fa-phone" placeholder="01xxxxxxxxx" />
      <Button loading={loading}><i className="fa-solid fa-floppy-disk"></i> Save Changes</Button>
    </form>
  );
}

function Addresses() {
  const client = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [target, setTarget] = useState(null);
  const [removing, setRemoving] = useState(false);
  const { data = [], isLoading } = useQuery({ queryKey: ["addresses"], queryFn: () => addressApi.list().then((r) => r.data.data) });

  const form = useFormik({
    initialValues: { name: "", city: "", details: "", phone: "" },
    validationSchema: Yup.object({
      name: Yup.string().trim().required("Give this address a name"),
      city: Yup.string().trim().required("City is required"),
      details: Yup.string().trim().min(5, "Please write the full address").required("Details are required"),
      phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number").required("Phone is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      try {
        await addressApi.add(values);
        await client.invalidateQueries({ queryKey: ["addresses"] });
        toast.success("Address added");
        resetForm();
        setAdding(false);
      } catch (err) {
        toast.error(errorText(err));
      } finally {
        setLoading(false);
      }
    },
  });

  async function remove() {
    setRemoving(true);
    try {
      await addressApi.remove(target._id);
      await client.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Address removed");
      setTarget(null);
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setRemoving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">My Addresses</h2>
        <button onClick={() => setAdding(!adding)} className="h-[40px] px-4 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer">
          <i className={`fa-solid ${adding ? "fa-xmark" : "fa-plus"} mr-2`}></i>{adding ? "Cancel" : "Add Address"}
        </button>
      </div>
      {adding && (
        <form onSubmit={form.handleSubmit} className="grid sm:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-5 mb-6">
          <Input form={form} name="name" label="Address Name" icon="fa-tag" placeholder="Home, Work..." />
          <Input form={form} name="city" label="City" icon="fa-city" placeholder="Cairo" />
          <Input form={form} name="phone" label="Phone" icon="fa-phone" placeholder="01xxxxxxxxx" />
          <Input form={form} name="details" label="Details" icon="fa-location-dot" placeholder="Street, building, floor" />
          <div className="sm:col-span-2"><Button loading={loading}><i className="fa-solid fa-check"></i> Save Address</Button></div>
        </form>
      )}
      {isLoading ? (
        <p className="text-sm text-gray-400"><i className="fa-solid fa-spinner fa-spin mr-2"></i>Loading addresses...</p>
      ) : !data.length ? (
        <Empty small icon="fa-location-dot" title="No saved addresses" text="Add an address to make checkout faster." />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {data.map((a) => (
            <div key={a._id} className="rounded-xl border border-gray-100 p-5 flex justify-between gap-3">
              <div>
                <p className="font-bold text-gray-800"><i className="fa-solid fa-location-dot text-brand mr-2"></i>{a.name}</p>
                <p className="text-sm text-gray-500 mt-2">{a.details}</p>
                <p className="text-sm text-gray-500">{a.city}</p>
                <p className="text-xs text-gray-400 mt-1"><i className="fa-solid fa-phone mr-1"></i>{a.phone}</p>
              </div>
              <button onClick={() => setTarget(a)} className="w-[36px] h-[36px] rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white cursor-pointer shrink-0" title="Delete">
                <i className="fa-solid fa-trash-can text-sm"></i>
              </button>
            </div>
          ))}
        </div>
      )}
      <ConfirmModal open={Boolean(target)} title="Delete Address?" text={`Delete "${target?.name}" from your addresses?`} confirm="Delete" onClose={() => setTarget(null)} onConfirm={remove} loading={removing} />
    </div>
  );
}

function Password() {
  const { login, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const form = useFormik({
    initialValues: { currentPassword: "", password: "", rePassword: "" },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("Current password is required"),
      password: Yup.string().min(8, "At least 8 characters").matches(/[A-Z]/, "Add an uppercase letter").matches(/[0-9]/, "Add a number").notOneOf([Yup.ref("currentPassword")], "New password must be different").required("New password is required"),
      rePassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Please confirm your password"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      try {
        const { data } = await authApi.changePassword(values);
        if (data.token) login(data.token, data.user || user);
        toast.success("Password changed successfully");
        resetForm();
      } catch (err) {
        toast.error(errorText(err));
      } finally {
        setLoading(false);
      }
    },
  });
  return (
    <form onSubmit={form.handleSubmit} className="flex flex-col gap-5 max-w-[560px]">
      <h2 className="text-xl font-bold text-gray-800">Change Password</h2>
      <Input form={form} name="currentPassword" label="Current Password" icon="fa-lock" type="password" placeholder="Enter current password" />
      <Input form={form} name="password" label="New Password" icon="fa-key" type="password" placeholder="Enter new password" />
      <Input form={form} name="rePassword" label="Confirm New Password" icon="fa-key" type="password" placeholder="Confirm new password" />
      <Button loading={loading}><i className="fa-solid fa-shield-halved"></i> Update Password</Button>
    </form>
  );
}

export default function Account() {
  const [params, setParams] = useSearchParams();
  const { userName, user, logout } = useAuth();
  const { resetCart } = useCart();
  const navigate = useNavigate();
  const tab = params.get("tab") || "profile";

  function signOut() {
    logout();
    resetCart();
    navigate("/login");
  }

  return (
    <section className="banana-frame py-10">
      <nav className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-brand">Home</Link> / <span className="text-gray-800">My Account</span></nav>
      <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">
        <aside className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-br from-green-600 to-green-400 p-6 text-white text-center">
            <span className="w-[72px] h-[72px] rounded-full bg-white text-brand text-3xl font-bold flex items-center justify-center mx-auto uppercase">{userName.charAt(0) || "U"}</span>
            <p className="font-bold text-lg mt-3">{userName}</p>
            {user?.email && <p className="text-sm text-white/80">{user.email}</p>}
          </div>
          <nav className="p-3 flex flex-col gap-1">
            {tabs.map(([key, icon, label]) => (
              <button key={key} onClick={() => setParams({ tab: key })} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left cursor-pointer transition ${tab === key ? "bg-green-50 text-brand" : "text-gray-600 hover:bg-gray-50"}`}>
                <i className={`fa-solid ${icon} w-[18px]`}></i> {label}
              </button>
            ))}
            <Link to="/allorders" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"><i className="fa-solid fa-box w-[18px]"></i> My Orders</Link>
            <Link to="/wishlist" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"><i className="fa-solid fa-heart w-[18px]"></i> Wishlist</Link>
            <button onClick={signOut} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 text-left cursor-pointer"><i className="fa-solid fa-arrow-right-from-bracket w-[18px]"></i> Sign Out</button>
          </nav>
        </aside>
        <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          {tab === "profile" && <Profile />}
          {tab === "addresses" && <Addresses />}
          {tab === "password" && <Password />}
        </div>
      </div>
    </section>
  );
}
