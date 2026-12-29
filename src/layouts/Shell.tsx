"use client";

import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollTop from "../components/ScrollTop";

const TOAST_FONT = "Exo, sans-serif";
const TOAST_FONT_SIZE = "14px";
const TOAST_SUCCESS_GREEN = "#16a34a";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollTop />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: TOAST_FONT, fontSize: TOAST_FONT_SIZE },
          success: { iconTheme: { primary: TOAST_SUCCESS_GREEN, secondary: "#fff" } },
        }}
      />
    </div>
  );
}
