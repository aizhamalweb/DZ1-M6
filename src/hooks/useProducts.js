import { getProducts } from "../api/productApi";

export const productsLoader = async () => {
  return await getProducts();
};