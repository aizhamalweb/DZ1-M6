import { getProducts } from "../api/productsApi";
import { getProductById } from "../api/productApi";

export const productsLoader = async () => {
  return await getProducts();
};

export const productLoader = async ({ params }) => {
  return await getProductById(params.id);
};