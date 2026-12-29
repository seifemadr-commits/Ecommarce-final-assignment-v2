"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";

const ONE_MINUTE_MS = 1000 * 60;
const QUERY_RETRY_COUNT = 1;

const client = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: QUERY_RETRY_COUNT, staleTime: ONE_MINUTE_MS } },
});

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={client}>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>{children}</WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
