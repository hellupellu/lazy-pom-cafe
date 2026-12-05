import { useState } from "react";
import { useLocation, Link } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import "./Product.css";

// Helena - Yksittäisen tuotteen sivu

function Product() {
  const location = useLocation();
  const product = location.state;

  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartContext();

  if (!product) {
    return (
      <main className="product-page">
        <p>Product not found.</p>
        <Link to="/shop">Back to shop</Link>
      </main>
    );
  }

  const totalPrice = product.price * quantity;

  return (
    <main className="product-page">
      <Link to="/shop">Back to shop</Link>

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

          <button onClick={() => addToCart(product, quantity)}>
            Add to cart
          </button>

          <p>
            <Link to="/cart">View cart</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Product;
