import { Link } from "react-router-dom";

function Header() {
  return (
    <div style={{ padding: "20px", background: "black" }}>
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>Home</Link>
      <Link to="/products" style={{ color: "white", marginRight: "20px" }}>Products</Link>
      <Link to="/cart" style={{ color: "white", marginRight: "20px" }}>Cart</Link>
      <Link to="/news" style={{ color: "white", marginRight: "20px" }}>News</Link>
      <Link to="/catalog" style={{ color: "white"}}>Catalog</Link>
    </div>
  );
}

export default Header;