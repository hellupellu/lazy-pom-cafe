import { useProducts } from "../hooks/productHooks";
import "./Deals.css";

const categoryLabels = {
  food: "Food",
  drink: "Drink",
  dog_treat: "Dog treat",
};

function Deals() {
  const { products, loading, error } = useProducts();

  // Näytetään vain Adminissa Daily-tyypiksi valitut tuotteet
  const dailyProducts = products.filter(
    (product) => product.menu_type === "daily",
  );

  return (
    <section id="menu" className="deals">
      <h2>Daily Pawsome deals</h2>

      {loading && <p>Loading deals...</p>}

      {error && <p>Could not load deals: {error}</p>}

      {!loading && !error && dailyProducts.length === 0 && (
        <p>No daily deals available right now.</p>
      )}

      {!loading && !error && dailyProducts.length > 0 && (
        <div className="deals-container">
          {dailyProducts.map((product) => (
            <article className="deal-card" key={product.product_id}>
              {product.image_url && (
                <img src={product.image_url} alt={product.name} />
              )}

              <div className="deal-info">
                <h3>{product.name}</h3>

                <div className="deal-prices">
                  {product.original_price != null &&
                    Number(product.original_price) > Number(product.price) && (
                      <span className="deal-old-price">
                        {Number(product.original_price).toFixed(2)} €
                      </span>
                    )}

                  <span className="deal-current-price">
                    {Number(product.price).toFixed(2)} €
                  </span>
                </div>
              </div>

              <span className="deal-category">
                {categoryLabels[product.category] || product.category}
              </span>

              {product.description && <p>{product.description}</p>}

              {product.dietary_info && (
                <p className="deal-extra">
                  <strong>Dietary info:</strong> {product.dietary_info}
                </p>
              )}

              {product.allergens?.length > 0 && (
                <p className="deal-extra">
                  <strong>Allergens:</strong>{" "}
                  {product.allergens.map((a) => a.name).join(", ")}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Deals;
