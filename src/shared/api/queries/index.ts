import type { ProductsResponse } from "@/shared/types";
import { api } from "../query-client";

export const getGoods = async () => {
  const res = await api.get<ProductsResponse>("/products", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.data;
};
