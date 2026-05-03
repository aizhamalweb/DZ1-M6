import { useLoaderData } from "react-router-dom";

function ProductDetail() {
    const product = useLoaderData();

  return (
    <div style={{padding: "20px", display: "flex", flexDirection: "column", alignItems: "center"}}>
        <img src={product.thumbnail} alt={product.title} width="300" />

        <h1>{product.title}</h1>
        <h2>{product.price}$</h2>
        <p style={{width: "800px"}}>{product.description}</p>
        <p>Category: {product.category}</p>
        <p>Rating: {product.rating}</p>
    </div>
  )
}

export default ProductDetail;
