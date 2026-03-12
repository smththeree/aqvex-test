import { getGoods } from "@/shared/api";
import { useGoodsStore } from "@/shared/store";
import type { ProductsResponse } from "@/shared/types";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef } from "react";

export const useGoodsListState = () => {
  const listRef = useRef<HTMLDivElement>(null);

  const {
    products: allProducts,
    sort,
    currentPage,
    itemsPerPage,
    searchQuery,
    setCurrentPage,
    setProducts,
  } = useGoodsStore();

  const { data, isLoading } = useQuery<ProductsResponse>({
    queryKey: ["goods"],
    queryFn: getGoods,
  });

  useEffect(() => {
    if (data?.data?.products) {
      setProducts(data.data.products);
    }
  }, [data, setProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [allProducts, searchQuery]);

  const currentProducts = useMemo(() => {
    const sorted = [...filteredProducts];

    if (sort === "asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "desc") sorted.sort((a, b) => b.price - a.price);

    const start = (currentPage - 1) * itemsPerPage;
    return sorted.slice(start, start + itemsPerPage);
  }, [filteredProducts, sort, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return {
    products: currentProducts,
    currentPage,
    totalPages,
    goToPage,
    isLoading,
    listRef,
  };
};
