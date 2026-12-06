import promisePool from "../utils/database.js";

const withAllergens = async (products) => {
  if (products.length === 0) {
    return [];
  }
  const [links] = await promisePool.query(
    `SELECT pa.product_id, a.allergen_id, a.name
         FROM ProductAllergens pa
         JOIN Allergens a ON pa.allergen_id = a.allergen_id
         ORDER BY a.name`,
  );
  return products.map((product) => ({
    ...product,
    price: Number(product.price),
    allergens: links
      .filter((link) => link.product_id === product.product_id)
      .map(({ allergen_id, name }) => ({ allergen_id, name })),
  }));
};

const listAllProducts = async (includeHidden = false) => {
  const sql = includeHidden
    ? "SELECT * FROM Products ORDER BY product_id"
    : "SELECT * FROM Products WHERE is_visible = 1 ORDER BY product_id";

  const [rows] = await promisePool.query(sql);
  return withAllergens(rows);
};

const findProductById = async (id) => {
  const [rows] = await promisePool.execute(
    "SELECT * FROM Products WHERE product_id = ? AND is_visible = 1",
    [id],
  );
  if (rows.length === 0) {
    return false;
  }
  const [product] = await withAllergens(rows);
  return product;
};

const orNull = (value) => (value ? value : null);

const addProduct = async (product) => {
  const connection = await promisePool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      `INSERT INTO Products
       (name, description, price, original_price, menu_type, category, dietary_info, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        product.name,
        orNull(product.description),
        product.price,
        product.original_price ?? null,
        product.menu_type,
        product.category,
        orNull(product.dietary_info),
        orNull(product.image_url),
      ],
    );
    const productId = result.insertId;
    if (product.allergens?.length > 0) {
      const pairs = product.allergens.map((allergenId) => [
        productId,
        allergenId,
      ]);
      await connection.query(
        "INSERT INTO ProductAllergens (product_id, allergen_id) VALUES ?",
        [pairs],
      );
    }
    await connection.commit();
    return { product_id: productId };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const modifyProduct = async (id, product) => {
  const connection = await promisePool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      `UPDATE Products SET name = ?, description = ?, price = ?, original_price = ?, menu_type = ?,
       category = ?, dietary_info = ?, image_url = ? WHERE product_id = ?`,
      [
        product.name,
        orNull(product.description),
        product.price,
        product.original_price ?? null,
        product.menu_type,
        product.category,
        orNull(product.dietary_info),
        orNull(product.image_url),
        id,
      ],
    );
    if (result.affectedRows === 0) {
      await connection.rollback();
      return false;
    }
    if (product.allergens) {
      await connection.execute(
        "DELETE FROM ProductAllergens WHERE product_id = ?",
        [id],
      );
      if (product.allergens.length > 0) {
        const pairs = product.allergens.map((allergenId) => [id, allergenId]);
        await connection.query(
          "INSERT INTO ProductAllergens (product_id, allergen_id) VALUES ?",
          [pairs],
        );
      }
    }
    await connection.commit();
    return { message: "success" };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const setProductVisibility = async (id, isVisible) => {
  const [result] = await promisePool.execute(
    "UPDATE Products SET is_visible = ? WHERE product_id = ?",
    [isVisible, id],
  );

  if (result.affectedRows === 0) {
    return false;
  }

  return { message: "success" };
};

const removeProduct = async (id) => {
  const [result] = await promisePool.execute(
    "DELETE FROM Products WHERE product_id = ?",
    [id],
  );
  if (result.affectedRows === 0) {
    return false;
  }
  return { message: "success" };
};

export {
  listAllProducts,
  findProductById,
  addProduct,
  modifyProduct,
  setProductVisibility,
  removeProduct,
};
