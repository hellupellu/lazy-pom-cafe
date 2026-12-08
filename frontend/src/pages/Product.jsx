import { useRef, useState } from "react";
import { useLocation, Link } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import SideCart from "../components/SideCart";
import "./Shop.css";
import "./Product.css";

/** Show the selected product and its details. */
function Product() {
  const location = useLocation();
  const product = location.state?.product || location.state;

  const activeMenu =
    location.state?.activeMenu ||
    (product?.category === "dog_treat" ? "dog" : "human");

  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartContext();
  const [messages, setMessages] = useState([]);
  const [isSideCartOpen, setIsSideCartOpen] = useState(false);
  const nextId = useRef(0);

  /** Add the selected product to the cart and show a notification. */
  const handleAddToCart = () => {
    addToCart(product, quantity);

    const id = ++nextId.current;

    setMessages((prev) => [...prev, { id, name: product.name }]);

    setTimeout(() => {
      setMessages((prev) => prev.filter((message) => message.id !== id));
    }, 4000);
  };

  if (!product) {
    return (
      <main className="product-page">
        <p>Product not found.</p>

        <Link to="/shop">Back to shop</Link>
      </main>
    );
  }

  /** Calculate the total price based on the quantity. */
  const totalPrice = product.price * quantity;

  return (
    <main className="product-page">
      <Link to="/shop" state={{ returnToShop: true, activeMenu }}>
        Back to shop
      </Link>

      <div className="product-content">
        <img src={product.image_url} alt={product.name} />

        <div className="product-details">
          <h1>{product.name}</h1>
          <p>{product.description}</p>

          {product.dietary_info && (
            <p className="product-extra">
              <strong>Dietary info:</strong> {product.dietary_info}
            </p>
          )}

          {product.allergens?.length > 0 && (
            <p className="product-extra">
              <strong>Allergens:</strong>{" "}
              {product.allergens.map((allergen) => allergen.name).join(", ")}
            </p>
          )}

          <h2>{product.price.toFixed(2)} €</h2>

          <div className="product-quantity">
            <button
              onClick={() => setQuantity(quantity - 1)}
              disabled={quantity === 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>

          <p>Total: {totalPrice.toFixed(2)} €</p>

          <button onClick={handleAddToCart}>Add to cart</button>

          <p>
            <Link to="/cart">View cart</Link>
          </p>
        </div>
      </div>

      <div className="shop-notifications">
        {messages.map((message) => (
          <div className="shop-message" key={message.id}>
            <span className="shop-message-text">
              {message.name} added to cart!
            </span>

            <button
              className="shop-view-cart"
              onClick={() => setIsSideCartOpen(true)}
            >
              View cart
            </button>

            <button
              onClick={() =>
                setMessages((prev) =>
                  prev.filter((item) => item.id !== message.id),
                )
              }
            >
              x
            </button>
          </div>
        ))}
      </div>

      <SideCart
        isOpen={isSideCartOpen}
        onClose={() => setIsSideCartOpen(false)}
      />
    </main>
  );
}

export default Product;
