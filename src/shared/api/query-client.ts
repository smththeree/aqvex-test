import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

export const queryClient = new QueryClient();
export const api = axios.create({
  baseURL: "https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});
