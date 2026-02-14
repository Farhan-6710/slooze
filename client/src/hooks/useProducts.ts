"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS, GET_PRODUCT } from "@/graphql/queries/products";
import {
  CREATE_PRODUCT_MUTATION,
  UPDATE_PRODUCT_MUTATION,
  DELETE_PRODUCT_MUTATION,
} from "@/graphql/mutations/products";
import type { Product } from "@/types";

export function useProducts() {
  const { data, loading, error, refetch } = useQuery<{ products: Product[] }>(
    GET_PRODUCTS,
  );

  return {
    products: data?.products ?? [],
    loading,
    error,
    refetch,
  };
}

export function useProduct(id: string) {
  const { data, loading, error } = useQuery<{ product: Product }>(GET_PRODUCT, {
    variables: { id },
    skip: !id,
  });

  return {
    product: data?.product ?? null,
    loading,
    error,
  };
}

export function useCreateProduct() {
  const [createProduct, { loading, error }] = useMutation(
    CREATE_PRODUCT_MUTATION,
    {
      refetchQueries: [{ query: GET_PRODUCTS }],
    },
  );

  return {
    createProduct: (input: Partial<Product>) =>
      createProduct({ variables: { input } }),
    loading,
    error,
  };
}

export function useUpdateProduct() {
  const [updateProduct, { loading, error }] = useMutation(
    UPDATE_PRODUCT_MUTATION,
    {
      refetchQueries: [{ query: GET_PRODUCTS }],
    },
  );

  return {
    updateProduct: (id: string, input: Partial<Product>) =>
      updateProduct({ variables: { id, input } }),
    loading,
    error,
  };
}

export function useDeleteProduct() {
  const [deleteProduct, { loading, error }] = useMutation(
    DELETE_PRODUCT_MUTATION,
    {
      refetchQueries: [{ query: GET_PRODUCTS }],
    },
  );

  return {
    deleteProduct: (id: string) => deleteProduct({ variables: { id } }),
    loading,
    error,
  };
}
