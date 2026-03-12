import { useGoodsStore } from "@/shared/store";
import type { SortType } from "@/shared/types";

export const useSortState = () => {
  const setSort = useGoodsStore((state) => state.setSort);
  const sort = useGoodsStore((state) => state.sort);
  const goods = useGoodsStore((state) => state.products.length);

  const handleSort = (sort: SortType) => setSort(sort);

  return { handleSort, sort, goods };
};
