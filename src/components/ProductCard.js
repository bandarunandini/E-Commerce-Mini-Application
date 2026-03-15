import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      {product.bestSeller && <div className="badge">Best Seller</div>}
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>

      <div className="rating">
        {"★".repeat(Math.floor(product.rating))}
        {"☆".repeat(5 - Math.floor(product.rating))}
        <span> ({product.rating})</span>
      </div>

      <p className="price">₹ {product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}


export default ProductCard;
