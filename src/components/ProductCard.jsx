function ProductCard({ item }) {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "15px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <img src={item.thumbnail} alt={item.title} width="200" />
      <h3>{item.title}</h3>
      <p>{item.price}$</p>
    </div>
  );
}

export default ProductCard;