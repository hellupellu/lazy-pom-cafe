import { useEffect, useRef, useState } from "react";

const MENU_TYPES = [
  { value: "regular", label: "Regular" },
  { value: "daily", label: "Daily" },
  { value: "weekly_special", label: "Weekly special" },
];

const CATEGORIES = [
  { value: "food", label: "Food" },
  { value: "drink", label: "Drink" },
  { value: "dog_treat", label: "Dog treat" },
];

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  original_price: "",
  menu_type: "regular",
  category: "food",
  dietary_info: "",
  image_url: "",
  allergens: [],
};

const ProductForm = ({
  product,
  allergens,
  onSave,
  onCancel,
  uploadProductImage,
}) => {
  const [inputs, setInputs] = useState(
    product
      ? {
          name: product.name,
          description: product.description ?? "",
          price: String(product.price),
          menu_type: product.menu_type,
          category: product.category,
          dietary_info: product.dietary_info ?? "",
          image_url: product.image_url ?? "",
          original_price: String(product.original_price ?? ""),
          allergens: product.allergens.map((a) => a.allergen_id),
        }
      : emptyProduct,
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(product?.image_url ?? "");

  const formRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setError("");
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleChange = (event) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value });
  };

  const handleAllergen = (id) => {
    const allergenIds = inputs.allergens.includes(id)
      ? inputs.allergens.filter((x) => x !== id)
      : [...inputs.allergens, id];
    setInputs({ ...inputs, allergens: allergenIds });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      let imageUrl = inputs.image_url;

      if (selectedFile) {
        imageUrl = await uploadProductImage(selectedFile);
      }

      await onSave({
        ...inputs,
        price: Number(inputs.price),
        original_price:
          inputs.original_price === "" ? null : Number(inputs.original_price),
        image_url: imageUrl,
      });

      if (!product) {
        setInputs({ ...emptyProduct, allergens: [] });
        setSelectedFile(null);
        setPreview("");
        formRef.current?.reset();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form ref={formRef} className="admin-form" onSubmit={handleSubmit}>
      <h2>{product ? `Edit product #${product.product_id}` : "Add product"}</h2>

      <div className="admin-form-grid">
        <label htmlFor="name">
          Name
          <input
            id="name"
            name="name"
            maxLength={100}
            value={inputs.name}
            onChange={handleChange}
            required
          />
        </label>

        <label htmlFor="price">
          Price (€)
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            max="9999.99"
            step="0.01"
            value={inputs.price}
            onChange={handleChange}
            required
          />
        </label>

        <label htmlFor="original_price">
          Original price (€)
          <input
            id="original_price"
            name="original_price"
            type="number"
            min="0"
            max="9999.99"
            step="0.01"
            value={inputs.original_price}
            onChange={handleChange}
          />
        </label>

        <label htmlFor="category">
          Category
          <select
            id="category"
            name="category"
            value={inputs.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="menu_type">
          Menu type
          <select
            id="menu_type"
            name="menu_type"
            value={inputs.menu_type}
            onChange={handleChange}
          >
            {MENU_TYPES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="dietary_info">
          Dietary info
          <input
            id="dietary_info"
            name="dietary_info"
            maxLength={255}
            placeholder="e.g. Vegan, Gluten-free"
            value={inputs.dietary_info}
            onChange={handleChange}
          />
        </label>

        <label htmlFor="image">
          Product image
          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
          />
        </label>

        {preview && (
          <div className="admin-image-preview">
            <img src={preview} alt="Product preview" />
          </div>
        )}
      </div>

      <label htmlFor="description">
        Description
        <textarea
          id="description"
          name="description"
          rows={3}
          value={inputs.description}
          onChange={handleChange}
        />
      </label>

      <fieldset className="admin-allergens">
        <legend>Allergens</legend>
        {allergens.map((allergen) => (
          <label key={allergen.allergen_id} className="admin-check">
            <input
              type="checkbox"
              checked={inputs.allergens.includes(allergen.allergen_id)}
              onChange={() => handleAllergen(allergen.allergen_id)}
            />
            {allergen.name}
          </label>
        ))}
      </fieldset>

      {error && (
        <p role="alert" className="admin-message error">
          {error}
        </p>
      )}

      <div className="admin-form-buttons">
        <button type="submit" className="admin-button" disabled={saving}>
          {saving ? "Saving..." : product ? "Save changes" : "Add product"}
        </button>
        {product && (
          <button
            type="button"
            className="admin-button secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;
