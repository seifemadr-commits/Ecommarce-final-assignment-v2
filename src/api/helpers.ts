import { safeStorage } from "../lib/safeStorage";
export function money(value) {
  return `${Number(value || 0).toLocaleString("en-US")} EGP`;
}

export function finalPrice(product) {
  return product?.priceAfterDiscount || product?.price || 0;
}

export function discountPercent(product) {
  if (!product?.priceAfterDiscount || !product?.price) return 0;
  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}

export function shortTitle(title = "", words = 6) {
  const parts = title.split(" ");
  return parts.length > words ? parts.slice(0, words).join(" ") + "..." : title;
}

export function productId(product) {
  return product?._id || product?.id;
}

export function snapshot(product) {
  return {
    _id: productId(product),
    title: product.title,
    imageCover: product.imageCover,
    price: product.price,
    priceAfterDiscount: product.priceAfterDiscount,
    ratingsAverage: product.ratingsAverage,
    ratingsQuantity: product.ratingsQuantity,
    quantity: product.quantity,
    category: product.category ? { _id: product.category._id, name: product.category.name } : null,
    brand: product.brand ? { _id: product.brand._id, name: product.brand.name } : null,
  };
}

export function readLocal(key, fallback) {
  try {
    const value = safeStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
