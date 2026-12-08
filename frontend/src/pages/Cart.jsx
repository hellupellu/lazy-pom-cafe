import { Link } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import "./Cart.css";

/** Show the shopping cart and its products. */
function Cart() {
  const { cartItems, changeQuantity, removeFromCart } = useCartContext();

  /** Calculate the total price and quantity of all products. */
  let totalPrice = 0;
  let totalQuantity = 0;

  for (const item of cartItems) {
    totalPrice += item.price * item.quantity;
    totalQuantity += item.quantity;
  }

  return (
    <main className="cart-page">
      <div className="cart">
        <h1>MY CART ({totalQuantity})</h1>

        {cartItems.length > 0 ? (
          <>
            <div className="cart-headings">
              <span>Product</span>
              <span>Quantity</span>
              <span>Price</span>
            </div>

            {cartItems.map((item) => (
              <div className="cart-item" key={item.product_id}>
                <div className="cart-item-product">
                  <img src={item.image_url} alt={item.name} />

                  <div>
                    <div className="cart-item-title">
                      <h2>{item.name}</h2>

                      {item.menu_type === "daily" && (
                        <span className="cart-daily-badge">DAILY DEAL</span>
                      )}
                    </div>

                    <p>{Number(item.price).toFixed(2)} € / item</p>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <div className="cart-quantity-control">
                    <button onClick={() => changeQuantity(item.product_id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => changeQuantity(item.product_id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.product_id)}
                  >
                    Remove
                  </button>
                </div>

                <p className="cart-item-price">
                  {(item.price * item.quantity).toFixed(2)} €
                </p>
              </div>
            ))}

            <div className="cart-bottom">
              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total</span>
                  <strong>{totalPrice.toFixed(2)} €</strong>
                </div>

                <Link to="/checkout" className="cart-checkout">
                  Proceed to checkout
                </Link>

                <Link to="/shop" className="continue-shopping">
                  Continue shopping
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <h2>Your cart is empty</h2>
            <Link to="/shop" className="cart-checkout">
              Continue shopping
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
