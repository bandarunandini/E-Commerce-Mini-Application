import "./Cart.css";

function Cart({ cart, updateQty, removeFromCart, placeOrder }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <h2>🛒 Cart Summary</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p className="cart-item-price">₹ {item.price}</p>
                <div className="cart-item-qty">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h3>Total: ₹ {total}</h3>
            <button className="order-btn" onClick={() => placeOrder(total)}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
