import { useEffect, useState } from "react";
import fetchData from "../utils/fetchData";

/** Show and manage gallery images on the admin page. */
const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [editing, setEditing] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  /** Load all gallery images. */
  useEffect(() => {
    fetchData("/gallery")
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  /** Remove the old image preview when it changes. */
  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  /** Scroll to the image editing form when it's opened. */
  useEffect(() => {
    if (editing) {
      document.getElementById("gallery-edit")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [editing]);

  /** Open the form to edit a gallery image.
   * @param {object} image - The gallery image to edit.
   */
  const handleEdit = (image) => {
    setEditing(image);
    setSelectedFile(null);
    setPreview(image.image_url);
    setError("");
    setMessage("");
  };

  /** Check the selected image and show a preview.
   * @param {object} event - The file input change event.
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

  /** Cancel editing the gallery image. */
  const handleCancel = () => {
    setEditing(null);
    setSelectedFile(null);
    setPreview("");
    setError("");
  };

  /** Upload and save the new gallery image.
   * @param {object} event - The form submission event.
   */
  const handleSave = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please select an image.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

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

      await fetchData(`/gallery/${editing.image_id}`, {
        method: "PUT",
        body: { image_url: data.image_url },
      });

      const updatedImages = await fetchData("/gallery");
      setImages(updatedImages);

      setMessage(`Gallery image ${editing.image_id} updated.`);
      handleCancel();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="admin-panel">
        <h2>Gallery images</h2>

        {message && <p className="admin-message success">{message}</p>}

        {error && <p className="admin-message error">{error}</p>}

        {loading && <p>Loading...</p>}

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Preview</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {images.map((image) => (
                <tr key={image.image_id}>
                  <td>Image {image.image_id}</td>
                  <td>
                    <img
                      src={image.image_url}
                      alt={`Gallery image ${image.image_id}`}
                      className="admin-thumb"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-button secondary"
                      onClick={() => handleEdit(image)}
                    >
                      Change image
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {editing && (
        <section className="admin-panel" id="gallery-edit">
          <form className="admin-form" onSubmit={handleSave}>
            <h2>Change gallery image {editing.image_id}</h2>

            <label htmlFor="gallery-image">
              New image
              <input
                id="gallery-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
              />
            </label>

            {preview && (
              <div className="admin-image-preview">
                <img src={preview} alt="Gallery image preview" />
              </div>
            )}

            <div className="admin-form-buttons">
              <button type="submit" className="admin-button" disabled={saving}>
                {saving ? "Saving..." : "Save changes"}
              </button>

              <button
                type="button"
                className="admin-button secondary"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
};

export default AdminGallery;
