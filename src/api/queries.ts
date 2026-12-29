import { useQuery } from "@tanstack/react-query";
import { brandApi, categoryApi, productApi } from "./api";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => categoryApi.list().then((res) => res.data.data),
    staleTime: 1000 * 60 * 10,
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: () => brandApi.list().then((res) => res.data.data),
    staleTime: 1000 * 60 * 10,
  });
}

export function useProducts(params, enabled = true) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => productApi.list(params).then((res) => res.data),
    placeholderData: (prev) => prev,
    enabled,
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productApi.one(id).then((res) => res.data.data),
    enabled: Boolean(id),
  });
}
