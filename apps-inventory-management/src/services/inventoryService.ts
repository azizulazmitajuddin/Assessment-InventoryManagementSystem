import axios from "axios";
import type { InventoryProps } from "../types/Inventory";
import { APP_URL } from "./index";

export const getInventories = async () => {
  const {data} = await axios.get<InventoryProps[]>(`${APP_URL}/inventory`);
  return data;
}

export const createInventory = async (payload: Omit<InventoryProps, "id" | "createdAt" | "updatedAt">) => {
  const {data} = await axios.post<InventoryProps>(`${APP_URL}/inventory`, payload);
  return data;
}

export const getInventoryById = async (id: number) => {
  const {data} = await axios.get<InventoryProps>(`${APP_URL}/inventory/${id}`);
  return data;
}

export const updateInventory = async (id: number, payload: Omit<InventoryProps, "id" | "createdAt" | "updatedAt">) => {
  const {data} = await axios.put<InventoryProps>(`${APP_URL}/inventory/${id}`, payload);
  return data;
}

export const deleteInventory = async (id: number) => {
  const {data} = await axios.delete<InventoryProps>(`${APP_URL}/inventory/${id}`);
  return data;
}