import { useGoodsStore } from "@/shared/store";
import { useDebounce } from "@/shared/utils/useDebounce";
import { useEffect, useState } from "react";

export const useSearchState = () => {
  const setSearchQuery = useGoodsStore((state) => state.setSearchQuery);
  const [input, setInput] = useState("");

  const debouncedInput = useDebounce(input, 300);

  useEffect(
    () => setSearchQuery(debouncedInput),
    [debouncedInput, setSearchQuery],
  );

  return { input, setInput };
};
