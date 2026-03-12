import React from "react";
import { GoodsItem } from "./GoodsItem";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui/Pagination";
import { Spinner } from "@/shared/ui";
import { motion } from "framer-motion";
import { useGoodsListState } from "../model/use-goodsList-state";

export const GoodsList = () => {
  const { products, currentPage, totalPages, goToPage, isLoading, listRef } =
    useGoodsListState();

  if (isLoading)
    return (
      <div className="w-full h-full flex items-center justify-center m-auto">
        <Spinner />
      </div>
    );

  if (products.length === 0)
    return (
      <div className="w-full h-full flex items-center justify-center m-auto">
        <p>Товары не найдены</p>
      </div>
    );
  return (
    <div>
      <div
        className="grid grid-cols-2 [@media(max-width:500px)]:grid-cols-1 text-sm md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2 mb-5"
        ref={listRef}
      >
        {products.map((product) => (
          <motion.div
            onAnimationStart={() => {
              if (window.innerWidth < 768) {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }
            }}
            key={product.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <GoodsItem key={product.id} product={product} />
          </motion.div>
        ))}
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onClick={() => goToPage(currentPage - 1)} />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                isActive={page === currentPage}
                onClick={() => goToPage(page)}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext onClick={() => goToPage(currentPage + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
