import { useState } from "react";
import ProductForm from "../components/ProductForm";
import { useAllergens, useProducts } from "../hooks/productHooks";

/** Format the menu type for display.¨
 * @param {string} type - The product menu type.
 * @returns {string} The formatted menu type.
 */
const formatMenuType = (type) =>
  type === "daily" ? "Deal" : type === "regular" ? "Regular" : type;

/** Format the product category for display.
 * @param {string} category - The product category.
 * @returns {string} The formatted category.
 */
const formatCategory = (category) => category.replace("_", " ");

/** Manage products on the admin page. */
const AdminProducts = () => {
  const {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    uploadProductImage,
    toggleProductVisibility,
  } = useProducts(true);
  const allergens = useAllergens();
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "success" });

  /** Show a success or error message.
   * @param {string} text - The message to display.
   * @param {string} [type="success"] - The message type.
   */
  const showMessage = (text, type = "success") => setMessage({ text, type });

  /** Add a new product or update an existing one.
   * @param {Object} values - The product values from the form.
   */
  const handleSave = async (values) => {
    if (editing) {
      await updateProduct(editing.product_id, values);
      showMessage(`"${values.name}" updated.`);
      setEditing(null);
    } else {
      await addProduct(values);
      showMessage(`"${values.name}" added.`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Toggle the visibility of a product.
   * @param {Object} product - The product to toggle visibility for.
   */
  const handleVisibility = async (product) => {
    try {
      await toggleProductVisibility(product.product_id, !product.is_visible);

      const status = product.is_visible ? "hidden" : "visible";
      showMessage(`"${product.name}" is now ${status}.`);
    } catch (err) {
      showMessage(err.message, "error");
    }
  };

  /** Delete a product after confirmation.
   * @param {Object} product - The product to delete.
   */
  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) {
      return;
    }
    try {
      await deleteProduct(product.product_id);
      showMessage(`"${product.name}" deleted.`);
      if (editing?.product_id === product.product_id) {
        setEditing(null);
      }
    } catch (err) {
      showMessage(err.message, "error");
    }
  };

  /** Open the form to edit a product.
   * @param {Object} product - The product to edit.
   */
  const handleEdit = (product) => {
    setEditing(product);
    setMessage({ text: "", type: "success" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {message.text && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={`admin-message ${message.type}`}
        >
          {message.text}
        </p>
      )}

      <section className="admin-panel">
        <ProductForm
          key={editing ? editing.product_id : "new"}
          product={editing}
          allergens={allergens}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
          uploadProductImage={uploadProductImage}
        />
      </section>

      <section className="admin-panel">
        <h2>Products</h2>
        {error && <p className="admin-message error">{error}</p>}
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Menu</th>
                <th>Price</th>
                <th>Allergens</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    Loading...
                  </td>
                </tr>
              )}
              {!loading && products.length === 0 && (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    No products yet.
                  </td>
                </tr>
              )}
              {products.map((product) => (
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
                        {!product.is_visible && (
                          <small>Hidden from customers</small>
                        )}
                        {product.dietary_info && (
                          <small>{product.dietary_info}</small>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="admin-badge">
                      {formatCategory(product.category)}
                    </span>
                  </td>
                  <td>{formatMenuType(product.menu_type)}</td>
                  <td>{product.price.toFixed(2)} €</td>
                  <td>
                    {product.allergens.map((a) => a.name).join(", ") || "–"}
                  </td>
                  <td className="admin-actions">
                    <button
                      type="button"
                      className="admin-button secondary"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="admin-button secondary"
                      onClick={() => handleVisibility(product)}
                    >
                      {product.is_visible ? "Hide" : "Show"}
                    </button>

                    <button
                      type="button"
                      className="admin-button danger"
                      onClick={() => handleDelete(product)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default AdminProducts;
