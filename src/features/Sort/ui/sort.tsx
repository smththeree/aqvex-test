import sortIcon from "@/shared/assets/sort.svg";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/Select";
import { useSortState } from "../model/use-sort-state";
import type { SortType } from "@/shared/types";

export const Sort = () => {
  const { handleSort, sort, goods } = useSortState();
  return (
    <div className="flex justify-between items-center mt-[20px]">
      <div className="flex items-center gap-1">
        <span className="text-[16px] text-500 text-text-secondary">
          {goods}
        </span>
        <span className="text-[16px] text-500 text-text-secondary">
          товаров
        </span>
      </div>

      <Select
        defaultValue="popular"
        value={sort}
        onValueChange={(v: SortType) => handleSort(v)}
      >
        <SelectTrigger>
          <img
            src={sortIcon}
            alt="sort"
            className="w-[16px] h-[16px]"
            loading="lazy"
          />
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            <SelectItem value="popular">По популярности</SelectItem>
            <SelectItem value="asc">По цене возрастанию</SelectItem>
            <SelectItem value="desc">По цене убыванию</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};
