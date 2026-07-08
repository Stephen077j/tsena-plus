"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { api } from "@/services/api";

export const useProducts = () =>
  useQuery({ queryKey: ["products"], queryFn: api.getProducts });

export const useProduct = (id: string) =>
  useQuery({ queryKey: ["products", id], queryFn: () => api.getProduct(id) });

export const useCheckout = () => useMutation({ mutationFn: api.checkout });
