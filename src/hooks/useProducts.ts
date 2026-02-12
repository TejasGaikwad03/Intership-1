import { useQuery } from "@tanstack/react-query";
import { api } from "@/services/api";

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  rating: number | null;
  stock: number;
  brand: string | null;
  category_id: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  categories?: { name: string } | null;
}

export type SortOption = "price_asc" | "price_desc" | "newest" | "popularity";

export interface ProductFilters {
  search: string;
  category: string;
  priceMin: number;
  priceMax: number;
  ratingMin: number;
  inStock: boolean;
  sort: SortOption;
  page: number;
  limit: number;
}

export const defaultFilters: ProductFilters = {
  search: "",
  category: "",
  priceMin: 0,
  priceMax: 10000,
  ratingMin: 0,
  inStock: false,
  sort: "newest",
  page: 1,
  limit: 12,
};

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => api.getProducts(filters), // Use API service
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => api.getCategories(), // Use API service
  });
}

// Add imports
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newProduct: Omit<Product, "id" | "created_at" | "updated_at">) => api.createProduct(newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
