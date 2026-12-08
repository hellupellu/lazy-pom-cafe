import { Link } from "react-router";
import { useOrderCounts, useTopProducts } from "../hooks/orderHooks";
import { useProducts } from "../hooks/productHooks";

/** Show order statistics and the most ordered products. */
const AdminDashboard = () => {
  const { products, loading } = useProducts(true);
  const counts = useOrderCounts();
  const { topProducts, loading: topLoading } = useTopProducts(20);

  return (
    <>
      <div className="admin-cards">
        <Link to="/admin/orders" className="admin-card">
          <span>Pending Orders</span>
          <strong>{counts ? counts.new : "–"}</strong>
        </Link>

        <Link to="/admin/orders" className="admin-card">
          <span>Ready for Pickup</span>
          <strong>{counts ? counts.ready : "–"}</strong>
        </Link>

        <Link to="/admin/products" className="admin-card">
          <span>Products</span>
          <strong>{loading ? "–" : products.length}</strong>
        </Link>
      </div>

      <section className="admin-panel">
        <h2>Most ordered products</h2>
        <p className="admin-description">Cancelled orders are not counted.</p>

        <div className="admin-table-wrap admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Category</th>
                <th>Quantity ordered</th>
                <th>Sales</th>
              </tr>
            </thead>
            <tbody>
              {topLoading && (
                <tr>
                  <td colSpan={5} className="admin-empty">
                    Loading...
                  </td>
                </tr>
              )}
              {!topLoading && topProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="admin-empty">
                    No orders yet.
                  </td>
                </tr>
              )}
              {topProducts.map((product, index) => (
                <tr key={product.product_id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>
                    <span className="admin-badge">
                      {product.category.replace("_", " ")}
                    </span>
                  </td>
                  <td>{product.total_quantity}</td>
                  <td>{product.total_sales.toFixed(2)} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default AdminDashboard;
