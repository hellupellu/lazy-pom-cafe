import { useEffect, useRef, useState } from "react";

const MENU_TYPES = [
  { value: "regular", label: "Regular" },
  { value: "daily", label: "Deal" },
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

/** Show the form for adding or editing a product.
 * @param {Object} props - component properties.
 * @param {Object} [props.product] - product to edit, or undefined for a new product.
 * @param {Array} props.allergens - list of allergens to choose from.
 * @param {function} props.onSave - callback to save the product.
 * @param {function} props.onCancel - callback to cancel editing.
 * @param {function} props.uploadProductImage - callback to upload a product image.
 */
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

  /** Remove the old image preview when it changes. */
  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  /** Check the selected image and show a preview.
   * @param {Event} event - the file input change event.
   */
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

  /** Update form input values and adjust prices when the menu type changes.
   * @param {Event} event - the input change event.
   */
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    if (name === "menu_type") {
      if (value === "daily") {
        setInputs({
          ...inputs,
          menu_type: value,
          original_price: inputs.price,
          price: "",
        });
      } else {
        setInputs({
          ...inputs,
          menu_type: value,
          price: inputs.original_price || inputs.price,
          original_price: "",
        });
      }
    } else {
      setInputs({ ...inputs, [name]: value });
    }
  };

  /** Add or remove an allergen from the selection.
   * @param {number} id - the allergen ID to toggle.
   */
  const handleAllergen = (id) => {
    const allergenIds = inputs.allergens.includes(id)
      ? inputs.allergens.filter((x) => x !== id)
      : [...inputs.allergens, id];
    setInputs({ ...inputs, allergens: allergenIds });
  };

  /** Save a new product or update an existing one.
   * @param {Event} event - the form submission event.
   */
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
          inputs.menu_type === "daily" ? Number(inputs.original_price) : null,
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

        {inputs.menu_type === "daily" && (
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
              required
            />
          </label>
        )}

        <label htmlFor="price">
          {inputs.menu_type === "daily" ? "Discounted price (€)" : "Price (€)"}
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
