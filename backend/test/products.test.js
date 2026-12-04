import request from "supertest";
import app from "../express-app.js";
import { closePool } from "../utils/database.js";

let adminToken;
let customerToken;
let newId;

const login = (email, password) =>
  request(app).post("/api/v1/auth/login").send({ email, password });

const validProduct = {
  name: "Test Latte",
  description: "Test drink",
  price: 4.5,
  menu_type: "regular",
  category: "drink",
  dietary_info: "Vegetarian",
  image_url: "/drink.jpg",
  allergens: [7],
};

beforeAll(async () => {
  adminToken = (await login("admin@lazypom.fi", "admin123")).body.token;
  customerToken = (await login("maija@example.com", "password123")).body.token;
});

afterAll(async () => {
  await closePool();
});

describe("auth", () => {
  it("rejects a wrong password", async () => {
    const res = await login("admin@lazypom.fi", "wrong");
    expect(res.status).toBe(401);
  });
  it("returns token and role for admin", async () => {
    const res = await login("admin@lazypom.fi", "admin123");
    expect(res.status).toBe(200);
    expect(res.body.user.role).toBe("admin");
    expect(res.body.user.password).toBeUndefined();
  });
});

describe("products", () => {
  it("lists products publicly with allergens", async () => {
    const res = await request(app).get("/api/v1/products");
    expect(res.status).toBe(200);
    expect(typeof res.body[0].price).toBe("number");
    expect(Array.isArray(res.body[0].allergens)).toBe(true);
  });
  it("blocks adding without a token", async () => {
    const res = await request(app).post("/api/v1/products").send(validProduct);
    expect(res.status).toBe(401);
  });
  it("blocks adding as a customer", async () => {
    const res = await request(app)
      .post("/api/v1/products")
      .set("Authorization", `Bearer ${customerToken}`)
      .send(validProduct);
    expect(res.status).toBe(403);
  });
  it("validates input", async () => {
    const res = await request(app)
      .post("/api/v1/products")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ ...validProduct, price: -1, category: "car" });
    expect(res.status).toBe(400);
  });
  it("adds a product as admin", async () => {
    const res = await request(app)
      .post("/api/v1/products")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(validProduct);
    expect(res.status).toBe(201);
    newId = res.body.product_id;
    const get = await request(app).get(`/api/v1/products/${newId}`);
    expect(get.body.name).toBe("Test Latte");
    expect(get.body.allergens).toHaveLength(1);
  });
  it("modifies a product and replaces allergens", async () => {
    const res = await request(app)
      .put(`/api/v1/products/${newId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ ...validProduct, name: "Test Mocha", price: 5, allergens: [] });
    expect(res.status).toBe(200);
    const get = await request(app).get(`/api/v1/products/${newId}`);
    expect(get.body.name).toBe("Test Mocha");
    expect(get.body.allergens).toHaveLength(0);
  });
  it("returns 404 when modifying a missing product", async () => {
    const res = await request(app)
      .put("/api/v1/products/999999")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(validProduct);
    expect(res.status).toBe(404);
  });
  it("deletes a product", async () => {
    const res = await request(app)
      .delete(`/api/v1/products/${newId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    const get = await request(app).get(`/api/v1/products/${newId}`);
    expect(get.status).toBe(404);
  });
  it("gives 409 when deleting an ordered product", async () => {
    const res = await request(app)
      .delete("/api/v1/products/1")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(409);
  });
});
