import { useState } from "react";
import { useProducts } from "../hooks/productHooks";
import "./Menu.css";

/** Show the menu for humans and dogs. */
function Menu() {
  const [activeMenu, setActiveMenu] = useState("human");

  const { products, loading, error } = useProducts();

  const foodProducts = products.filter(
    (product) => product.category === "food",
  );

  const drinkProducts = products.filter(
    (product) => product.category === "drink",
  );

  const dogProducts = products.filter(
    (product) => product.category === "dog_treat",
  );

  /** Render a list of products.
   * @param {Array} items - The products to render.
   * @returns {JSX.Element} The rendered product list.
   */
  const renderProducts = (items) => {
    if (items.length === 0) {
      return <p>No products available yet.</p>;
    }

    return (
      <div className={items.length > 3 ? "menu-products-scroll" : ""}>
        {items.map((product) => (
          <article className="menu-item" key={product.product_id}>
            <div className="menu-item-content">
              <div className="menu-item-heading">
                <h3>{product.name}</h3>

                <span className="menu-item-price">
                  {product.menu_type === "daily" &&
                    product.original_price != null &&
                    Number(product.original_price) > Number(product.price) && (
                      <span className="menu-item-old-price">
                        {Number(product.original_price).toFixed(2)} €
                      </span>
                    )}
                  {Number(product.price).toFixed(2)} €
                </span>
              </div>

              {product.menu_type === "daily" && (
                <span className="menu-item-type">Daily Deal</span>
              )}

              {product.description && <p>{product.description}</p>}

              {product.dietary_info && (
                <p className="menu-item-extra">
                  <strong>Dietary info:</strong> {product.dietary_info}
                </p>
              )}

              {product.allergens?.length > 0 && (
                <p className="menu-item-extra">
                  <strong>Allergens:</strong>{" "}
                  {product.allergens
                    .map((allergen) => allergen.name)
                    .join(", ")}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    );
  };

  return (
    <section className="menu-page">
      <h2 className="menu-title">Our Menu</h2>

      <div className="menu-switch">
        <button
          className={activeMenu === "human" ? "active" : ""}
          onClick={() => setActiveMenu("human")}
        >
          Human
        </button>

        <button
          className={activeMenu === "dog" ? "active" : ""}
          onClick={() => setActiveMenu("dog")}
        >
          Dog
        </button>
      </div>

      {loading && <p>Loading menu...</p>}

      {error && <p>Could not load menu: {error}</p>}

      {!loading && !error && activeMenu === "human" && (
        <>
          <section className="menu-section">
            <div className="menu-text">
              <h2>Food</h2>
              {renderProducts(foodProducts)}
            </div>

            <img className="menu-image" src="/foccaccias.jpg" alt="Cafe food" />
          </section>

          <section className="menu-section reverse">
            <div className="menu-text">
              <h2>Drinks</h2>
              {renderProducts(drinkProducts)}
            </div>

            <img className="menu-image" src="/drinks.jpg" alt="Cafe drinks" />
          </section>
        </>
      )}

      {!loading && !error && activeMenu === "dog" && (
        <section className="menu-section">
          <div className="menu-text">
            <h2>Treats</h2>
            {renderProducts(dogProducts)}
          </div>

          <img className="menu-image" src="/pupcup.jpg" alt="Dog treats" />
        </section>
      )}
    </section>
  );
}

export default Menu;
