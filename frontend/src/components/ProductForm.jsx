import { useState } from "react";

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
  menu_type: "regular",
  category: "food",
  dietary_info: "",
  image_url: "",
  allergens: [],
};

const ProductForm = ({ product, allergens, onSave, onCancel }) => {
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
          allergens: product.allergens.map((a) => a.allergen_id),
        }
      : emptyProduct,
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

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
      await onSave({ ...inputs, price: Number(inputs.price) });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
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

        <label htmlFor="image_url">
          Image
          <input
            id="image_url"
            name="image_url"
            maxLength={255}
            list="image-options"
            placeholder="/food.jpg"
            value={inputs.image_url}
            onChange={handleChange}
          />
          <datalist id="image-options">
            <option value="/food.jpg" />
            <option value="/drink.jpg" />
            <option value="/dogtreat.jpg" />
          </datalist>
        </label>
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
