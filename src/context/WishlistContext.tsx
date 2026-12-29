"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { errorText, wishlistApi } from "../api/api";
import { productId, readLocal, snapshot } from "../api/helpers";
import { useAuth } from "./AuthContext";
import { safeStorage } from "../lib/safeStorage";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }: any) {
  const { isLoggedIn } = useAuth();
  const [items, setItems] = useState(() => readLocal("guestWishlist", []));
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState({});
  const synced = useRef(false);

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await wishlistApi.get();
      setItems(data.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      synced.current = false;
      setItems(readLocal("guestWishlist", []));
      return;
    }
    if (synced.current) return;
    synced.current = true;
    const guest = readLocal("guestWishlist", []);
    async function sync() {
      for (const item of guest) {
        try {
          await wishlistApi.add(item._id);
        } catch {
          continue;
        }
      }
      safeStorage.removeItem("guestWishlist");
      await loadWishlist();
    }
    sync();
  }, [isLoggedIn, loadWishlist]);

  const ids = items.map((item) => item._id || item.id);
  const isSaved = (id) => ids.includes(id);

  async function toggle(product) {
    const id = productId(product);
    const saved = isSaved(id);
    if (!isLoggedIn) {
      const list = readLocal("guestWishlist", []);
      const next = saved ? list.filter((item) => item._id !== id) : [...list, snapshot(product)];
      safeStorage.setItem("guestWishlist", JSON.stringify(next));
      setItems(next);
      toast.success(saved ? "Removed from wishlist" : "Added to wishlist");
      return;
    }
    setBusy((prev) => ({ ...prev, [id]: true }));
    try {
      if (saved) {
        await wishlistApi.remove(id);
        setItems((prev) => prev.filter((item) => (item._id || item.id) !== id));
        toast.success("Removed from wishlist");
      } else {
        await wishlistApi.add(id);
        setItems((prev) => [...prev, snapshot(product)]);
        toast.success("Added to wishlist");
      }
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy((prev) => ({ ...prev, [id]: false }));
    }
  }

  return (
    <WishlistContext.Provider value={{ items, ids, loading, busy, isSaved, toggle, loadWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
