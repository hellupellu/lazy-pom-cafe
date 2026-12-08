import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

import { useCartContext } from "../hooks/contextHooks";
import "./Shop.css";
import SideCart from "../components/SideCart";
import { useProducts } from "../hooks/productHooks";

/** Show products for humans and dogs. */
function Shop() {
  const { products, loading, error } = useProducts();

  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(
    location.state?.returnToShop ? location.state.activeMenu : "human",
  );

  /** Scroll to the products when returning to the shop. */
  useEffect(() => {
    if (!loading && location.state?.returnToShop) {
      document.querySelector(".shop-categories")?.scrollIntoView({
        block: "start",
      });
    }
  }, [loading, location.state]);

  const [showInfo, setShowInfo] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isSideCartOpen, setIsSideCartOpen] = useState(false);
  const nextId = useRef(0);

  const { addToCart } = useCartContext();

  /** Filter products for humans or dogs. */
  const filteredProducts = products.filter((product) => {
    if (activeMenu === "dog") {
      return product.category === "dog_treat";
    }

    return product.category !== "dog_treat";
  });

  /** Group products by their category. */
  const productGroups =
    activeMenu === "human"
      ? [
          { title: "Food", category: "food" },
          { title: "Drinks", category: "drink" },
        ]
      : [{ title: "Treats", category: "dog_treat" }];

  /** Add a product to the cart and show a notification.
   * @param {Object} product - The product to add to the cart.
   */
  const handleAddToCart = (product) => {
    addToCart(product, 1);

    const id = ++nextId.current;

    setMessages((prev) => [...prev, { id, name: product.name }]);

    setTimeout(() => {
      setMessages((prev) => prev.filter((message) => message.id !== id));
    }, 4000);
  };

  return (
    <main className="shop-page">
      <section className="shop-banner">
        <div className="shop-banner-text">
          <h1>Our Shop</h1>
          <p>Delicious treats for humans and dogs!</p>
        </div>
        <img src="/mochishop.jpg" alt="Mochi eating ice cream" />
      </section>

      <section className="shop-info">
        <div>
          <h2>Good to know</h2>
          <p>
            Order online and pick up your treats at your selected time. We
            currently offer pickup only, no delivery!
          </p>
        </div>

        <div className="shop-info-panel">
          <button onClick={() => setShowInfo(!showInfo)}>
            Product information
            <span>{showInfo ? "−" : "+"}</span>
          </button>

          <div className={`shop-info-details ${showInfo ? "open" : ""}`}>
            <div className="shop-info-details-inner">
              <p>
                Each product includes available dietary information and allergen
                details. Please check the product descriptions carefully before
                ordering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-products">
        <div className="shop-categories">
          <button
            className={activeMenu === "human" ? "active" : ""}
            onClick={() => setActiveMenu("human")}
          >
            For Humans
          </button>

          <button
            className={activeMenu === "dog" ? "active" : ""}
            onClick={() => setActiveMenu("dog")}
          >
            For Dogs
          </button>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>Could not load products: {error}</p>
        ) : (
          <p>{filteredProducts.length} products</p>
        )}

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

        {productGroups.map((group) => (
          <div className="shop-product-group" key={group.category}>
            <h2>{group.title}</h2>

            <div className="shop-grid">
              {filteredProducts
                .filter((product) => product.category === group.category)
                .map((product) => (
                  <div className="shop-card" key={product.product_id}>
                    <Link
                      to="/product"
                      state={{ product, activeMenu }}
                      className="shop-product-link"
                    >
                      <div className="shop-card-image">
                        <img src={product.image_url} alt={product.name} />

                        {product.menu_type === "daily" && (
                          <span className="shop-daily-badge">DAILY DEAL</span>
                        )}
                      </div>

                      <h3>{product.name}</h3>
                    </Link>

                    {product.dietary_info && (
                      <p className="shop-card-extra">
                        <strong>Dietary info:</strong> {product.dietary_info}
                      </p>
                    )}

                    {product.allergens?.length > 0 && (
                      <p className="shop-card-extra">
                        <strong>Allergens:</strong>{" "}
                        {product.allergens
                          .map((allergen) => allergen.name)
                          .join(", ")}
                      </p>
                    )}

                    <div className="shop-card-bottom">
                      <div className="shop-prices">
                        {product.menu_type === "daily" &&
                          product.original_price != null &&
                          Number(product.original_price) >
                            Number(product.price) && (
                            <span className="shop-old-price">
                              {Number(product.original_price).toFixed(2)} €
                            </span>
                          )}

                        <span className="shop-current-price">
                          {Number(product.price).toFixed(2)} €
                        </span>
                      </div>

                      <button onClick={() => handleAddToCart(product)}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </section>

      <SideCart
        isOpen={isSideCartOpen}
        onClose={() => setIsSideCartOpen(false)}
      />
    </main>
  );
}

export default Shop;
