import { Link } from "react-router";
import { useProducts } from "../hooks/productHooks";

const AdminSpecials = () => {
  const { products, loading, error } = useProducts();

  const specials = products.filter(
    (product) => product.menu_type === "weekly_special",
  );

  return (
    <section className="admin-panel">
      <h2>Weekly specials</h2>
      <p className="admin-description">
        To add or remove a special, change the menu type of a product in{" "}
        <Link to="/admin/products" className="admin-add-link">
          Add product
        </Link>
      </p>

      {error && <p className="admin-message error">{error}</p>}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Special</th>
              <th>Category</th>
              <th>Price</th>
              <th>Allergens</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={4} className="admin-empty">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && specials.length === 0 && (
              <tr>
                <td colSpan={4} className="admin-empty">
                  No weekly specials yet.
                </td>
              </tr>
            )}
            {specials.map((product) => (
              <tr key={product.product_id}>
                <td>
                  <div className="admin-product">
                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt=""
                        className="admin-thumb"
                      />
                    )}
                    <div>
                      <strong>{product.name}</strong>
                      {product.description && (
                        <small>{product.description}</small>
                      )}
                    </div>
                  </div>
                </td>
                <td>
                  <span className="admin-badge">
                    {product.category.replace("_", " ")}
                  </span>
                </td>
                <td>{product.price.toFixed(2)} €</td>
                <td>
                  {product.allergens.map((a) => a.name).join(", ") || "–"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminSpecials;
