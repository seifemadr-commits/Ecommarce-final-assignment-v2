import type { Metadata } from "next";
import { Suspense } from "react";
import "@fontsource/exo/400.css";
import "@fontsource/exo/500.css";
import "@fontsource/exo/600.css";
import "@fontsource/exo/700.css";
import "@fontsource/exo/400-italic.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "@/index.css";
import AppProviders from "@/providers/AppProviders";
import Shell from "@/layouts/Shell";

export const metadata: Metadata = {
  title: "FreshCart",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <AppProviders>
            <Shell>{children}</Shell>
          </AppProviders>
        </Suspense>
      </body>
    </html>
  );
}
