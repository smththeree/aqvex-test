import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Product } from "@/shared/types";

type SortType = "popular" | "asc" | "desc";

type GoodsState = {
  products: Product[];
  sort: SortType;
  currentPage: number;
  itemsPerPage: number;
  searchQuery: string;
  setProducts: (products: Product[]) => void;
  setSort: (sort: SortType) => void;
  setCurrentPage: (page: number) => void;
  setSearchQuery: (query: string) => void;
};

export const useGoodsStore = create<GoodsState>()(
  devtools(
    (set) => ({
      products: [],
      sort: "popular",
      currentPage: 1,
      itemsPerPage: 12,
      searchQuery: "",
      setProducts: (products) => set({ products }),
      setSort: (sort) => set({ sort, currentPage: 1 }),
      setCurrentPage: (page) => set({ currentPage: page }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
    }),
    { name: "GoodsStore" },
  ),
);
