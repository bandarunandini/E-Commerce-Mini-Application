import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ products, addToCart }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}

export default ProductList;
