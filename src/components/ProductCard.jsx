import { Link } from "react-router-dom";

function ProductCard({ item }) {
  return (
    <Link to={`/products/${item.id}`} style={{ textDecoration: "none", color: "black" }}>
      <div style={{
        border: "1px solid gray",
        padding: "15px",
        width: "250px",
        height: "350px",
        borderRadius: "10px"
      }}>
        <img src={item.thumbnail} alt={item.title} width="200" />
        <h3 style={{color: "white"}}>{item.title}</h3>
        <p style={{color: "white"}}>{item.price}$</p>
      </div>
    </Link>
  );
}

export default ProductCard;