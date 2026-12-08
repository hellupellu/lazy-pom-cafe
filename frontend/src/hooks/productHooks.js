import { useCallback, useEffect, useState } from "react";
import fetchData from "../utils/fetchData";

/** Get and manage products.
 * @param {boolean} includeHidden - whether to include hidden products.
 * @returns {Object} - products, loading state, error message, and functions to manage products.
 */
const useProducts = (includeHidden = false) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /** Load products and include hidden ones if needed. */
  const loadProducts = useCallback(async () => {
    try {
      const path = includeHidden ? "/products/admin" : "/products";
      setProducts(await fetchData(path));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [includeHidden]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProducts();
  }, [loadProducts]);

  /** Upload a new image for a product.
   * @param {File} file - the image file to upload.
   * @returns {Promise<string>} - the URL of the uploaded image.
   */
  const uploadProductImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const token = localStorage.getItem("adminToken");

    const response = await fetch("/api/v1/products/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Image upload failed.");
    }

    return data.image_url;
  };

  /** Add a new product and reload the products list.
   * @param {Object} product - the product data to add.
   */
  const addProduct = async (product) => {
    await fetchData("/products", { method: "POST", body: product });
    await loadProducts();
  };

  /** Update an existing product and reload the products list.
   * @param {number} id - the ID of the product to update.
   * @param {Object} product - the updated product data.
   */
  const updateProduct = async (id, product) => {
    await fetchData(`/products/${id}`, { method: "PUT", body: product });
    await loadProducts();
  };

  /** Delete a product and reload the products list.
   * @param {number} id - the ID of the product to delete.
   */
  const deleteProduct = async (id) => {
    await fetchData(`/products/${id}`, { method: "DELETE" });
    await loadProducts();
  };

  /** Show or hide a product and reload the products list.
   * @param {number} id - the ID of the product to toggle visibility.
   * @param {boolean} isVisible - whether the product should be visible.
   */
  const toggleProductVisibility = async (id, isVisible) => {
    await fetchData(`/products/${id}/visibility`, {
      method: "PATCH",
      body: { is_visible: isVisible },
    });

    await loadProducts();
  };

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    uploadProductImage,
    toggleProductVisibility,
  };
};

/** Get all allergens. */
const useAllergens = () => {
  const [allergens, setAllergens] = useState([]);

  useEffect(() => {
    fetchData("/allergens")
      .then(setAllergens)
      .catch(() => setAllergens([]));
  }, []);

  return allergens;
};

export { useProducts, useAllergens };
