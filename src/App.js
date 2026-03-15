import { useState } from "react";
import products from "./data/products";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CategoryFilter from "./components/CategoryFilter";
import SearchFilter from "./components/SearchFilter";

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);

  const filteredProducts = products.filter((p) => {
    return (
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      p.price <= maxPrice
    );
  });

  const addToCart = (product) => {
    const existing = cart.find((i) => i.id === product.id);
    if (existing) {
      setCart(
        cart.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

  const removeFromCart = (id) =>
    setCart(cart.filter((item) => item.id !== id));

  const placeOrder = (total) => {
    alert(`🎉 Order placed successfully!\nTotal: ₹${total}`);
    setCart([]);
  };

  return (
    <>
      <Navbar cartCount={cart.reduce((a, b) => a + b.qty, 0)} />
      <CategoryFilter selected={category} setSelected={setCategory} />
      <SearchFilter
        search={search}
        setSearch={setSearch}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />
      <ProductList products={filteredProducts} addToCart={addToCart} />
      <Cart
        cart={cart}
        updateQty={updateQty}
        removeFromCart={removeFromCart}
        placeOrder={placeOrder}
      />
    </>
  );
}

export default App;
