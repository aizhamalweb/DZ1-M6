import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Cart from "../pages/Cart";
import { productLoader, productsLoader } from "../hooks/useProducts";
import ProductDetail from "../pages/ProductDetail";
import News from "../pages/News";
import NewsDetail from "../pages/NewsDetail";
import { newsLoader, newsDetailLoader } from "../hooks/useNews";
import Catalog from "../pages/Catalog";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "products",
        element: <Products />,
        loader: productsLoader
      },
      {
        path: "products/:id",
        element: <ProductDetail/>,
        loader: productLoader
      },
      {
        path: "news",
        element: <News />,
        loader: newsLoader
      },
      {
        path: "news/:id",
        element: <NewsDetail />,
        loader: newsDetailLoader
      },
      {
        path: "catalog",
        element: <Catalog />,
      },
      {
        path: "cart",
        element: <Cart />
      }
    ]
  }
]);