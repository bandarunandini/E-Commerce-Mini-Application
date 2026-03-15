import "./Navbar.css";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>🛒 ShopEase</h2>
      <div className="cart">
        Cart <span>{cartCount}</span>
      </div>
    </nav>
  );
}

export default Navbar;
