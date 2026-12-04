import { useCallback, useEffect, useState } from "react";
import fetchData from "../utils/fetchData";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      setProducts(await fetchData("/products"));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProducts();
  }, [loadProducts]);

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

  const addProduct = async (product) => {
    await fetchData("/products", { method: "POST", body: product });
    await loadProducts();
  };

  const updateProduct = async (id, product) => {
    await fetchData(`/products/${id}`, { method: "PUT", body: product });
    await loadProducts();
  };

  const deleteProduct = async (id) => {
    await fetchData(`/products/${id}`, { method: "DELETE" });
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
  };
};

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
