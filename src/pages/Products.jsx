import { useLoaderData } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Products() {
  const products = useLoaderData();

  return (
    <div>
      <h1>Список товаров</h1>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center"
        }}>
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Products;