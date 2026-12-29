"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { cartApi, errorText } from "../api/api";
import { finalPrice, productId, readLocal, snapshot } from "../api/helpers";
import { useAuth } from "./AuthContext";
import { safeStorage } from "../lib/safeStorage";

const CartContext = createContext(null);

function fromServer(data) {
  if (!data?.data) return { cartId: null, items: [], total: 0 };
  return {
    cartId: data.cartId || data.data._id,
    total: data.data.totalCartPrice || 0,
    items: data.data.products
      .filter((item) => typeof item.product === "object" && item.product)
      .map((item) => ({ ...item.product, _id: item.product._id || item.product.id, count: item.count, price: item.price })),
  };
}

function fromLocal(items) {
  return {
    cartId: null,
    items,
    total: items.reduce((sum, item) => sum + finalPrice(item) * item.count, 0),
  };
}

export function CartProvider({ children }: any) {
  const { isLoggedIn } = useAuth();
  const [cart, setCart] = useState(() => fromLocal(readLocal("guestCart", [])));
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState({});
  const synced = useRef(false);

  const saveLocal = (items) => {
    safeStorage.setItem("guestCart", JSON.stringify(items));
    setCart(fromLocal(items));
  };

  const loadCart = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await cartApi.get();
      setCart(fromServer(data));
    } catch (error) {
      if (error?.response?.status === 404) setCart({ cartId: null, items: [], total: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      synced.current = false;
      setCart(fromLocal(readLocal("guestCart", [])));
      return;
    }
    if (synced.current) return;
    synced.current = true;
    const guestItems = readLocal("guestCart", []);
    async function sync() {
      if (guestItems.length) {
        for (const item of guestItems) {
          try {
            await cartApi.add(item._id);
            if (item.count > 1) await cartApi.update(item._id, item.count);
          } catch {
            continue;
          }
        }
        safeStorage.removeItem("guestCart");
      }
      await loadCart();
    }
    sync();
  }, [isLoggedIn, loadCart]);

  const mark = (id, value) => setBusy((prev) => ({ ...prev, [id]: value }));

  async function addToCart(product, qty = 1) {
    const id = productId(product);
    if (!isLoggedIn) {
      const items = readLocal("guestCart", []);
      const found = items.find((item) => item._id === id);
      const next = found
        ? items.map((item) => (item._id === id ? { ...item, count: item.count + qty } : item))
        : [...items, { ...snapshot(product), count: qty }];
      saveLocal(next);
      toast.success("Product added to cart");
      return true;
    }
    mark(id, true);
    try {
      await cartApi.add(id);
      if (qty > 1) {
        const current = cart.items.find((item) => item._id === id)?.count || 0;
        await cartApi.update(id, current + qty);
      }
      await loadCart();
      toast.success("Product added to cart");
      return true;
    } catch (error) {
      toast.error(errorText(error));
      return false;
    } finally {
      mark(id, false);
    }
  }

  async function updateCount(id, count) {
    if (count < 1) return removeItem(id);
    if (!isLoggedIn) {
      saveLocal(readLocal("guestCart", []).map((item) => (item._id === id ? { ...item, count } : item)));
      return;
    }
    mark(id, true);
    try {
      const { data } = await cartApi.update(id, count);
      setCart(fromServer(data));
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      mark(id, false);
    }
  }

  async function removeItem(id) {
    if (!isLoggedIn) {
      saveLocal(readLocal("guestCart", []).filter((item) => item._id !== id));
      toast.success("Item removed from cart");
      return;
    }
    mark(id, true);
    try {
      const { data } = await cartApi.remove(id);
      setCart(fromServer(data));
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      mark(id, false);
    }
  }

  async function clearCart() {
    if (!isLoggedIn) {
      saveLocal([]);
      return;
    }
    setLoading(true);
    try {
      await cartApi.clear();
      setCart({ cartId: null, items: [], total: 0 });
      toast.success("Cart cleared");
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  }

  function resetCart() {
    setCart({ cartId: null, items: [], total: 0 });
  }

  const count = cart.items.reduce((sum, item) => sum + item.count, 0);

  return (
    <CartContext.Provider
      value={{ ...cart, count, loading, busy, addToCart, updateCount, removeItem, clearCart, loadCart, resetCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
