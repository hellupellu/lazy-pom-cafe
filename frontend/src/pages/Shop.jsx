import { useRef, useState } from "react";
import { Link } from "react-router";
import { useCartContext } from "../hooks/contextHooks";
import "./Shop.css";
import SideCart from "../components/SideCart";

// Testituotteet, myöhemmin haetaan API:sta
const products = [
  {
    product_id: 1,
    name: "Focaccia bread with jamon serrano",
    description: "Daily food",
    price: 5.9,
    image_url: "/food.jpg",
    category: "food",
  },
  {
    product_id: 2,
    name: "Flat white",
    description: "Daily drink",
    price: 3.9,
    image_url: "/drink.jpg",
    category: "drink",
  },
  {
    product_id: 3,
    name: "Chicken jerky",
    description: "Daily dog treat",
    price: 1.5,
    image_url: "/dogtreat.jpg",
    category: "dog_treat",
  },
  {
    product_id: 4,
    name: "Lentil soup",
    description: "Warm soup with fresh bread",
    price: 6.5,
    image_url: "/food.jpg",
    category: "food",
  },
  {
    product_id: 6,
    name: "Oat latte",
    description: "Espresso with oat milk",
    price: 4.2,
    image_url: "/drink.jpg",
    category: "drink",
  },
  {
    product_id: 7,
    name: "Pumpkin biscuit",
    description: "Baked in-house for dogs",
    price: 1.8,
    image_url: "/dogtreat.jpg",
    category: "dog_treat",
  },
];

function Shop() {
  const [activeMenu, setActiveMenu] = useState("human");
  const [showInfo, setShowInfo] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isSideCartOpen, setIsSideCartOpen] = useState(false);
  const nextId = useRef(0);

  const { addToCart } = useCartContext();

  const filteredProducts = products.filter((product) => {
    if (activeMenu === "dog") {
      return product.category === "dog_treat";
    }

    return product.category !== "dog_treat";
  });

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
        <img src="/cafe.jpg" alt="Lazy Pom Cafe" />
      </section>

      <section className="shop-info">
        <div>
          <h2>Good to know</h2>
          <p>Find useful information about our products.</p>
        </div>

        <div className="shop-info-panel">
          <button onClick={() => setShowInfo(!showInfo)}>
            Product information
            <span>{showInfo ? "−" : "+"}</span>
          </button>

          <div className={`shop-info-details ${showInfo ? "open" : ""}`}>
            <div className="shop-info-details-inner">
              <p>Allergen and dietary information will be added here soon.</p>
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

        <p>{filteredProducts.length} products</p>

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

        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <div className="shop-card" key={product.product_id}>
              <Link to="/product" state={product} className="shop-product-link">
                <img src={product.image_url} alt={product.name} />
                <h3>{product.name}</h3>
              </Link>

              <div className="shop-card-bottom">
                <p>{product.price.toFixed(2)} €</p>
                <button onClick={() => handleAddToCart(product)}>
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SideCart
        isOpen={isSideCartOpen}
        onClose={() => setIsSideCartOpen(false)}
      />
    </main>
  );
}

export default Shop;
