import request from "supertest";
import app from "../express-app.js";
import promisePool, { closePool } from "../utils/database.js";

let adminToken;
let customerToken;
let testOrderId;

const login = (email, password) =>
  request(app).post("/api/v1/auth/login").send({ email, password });

beforeAll(async () => {
  adminToken = (await login("admin@lazypom.fi", "admin123")).body.token;
  customerToken = (await login("maija@example.com", "password123")).body.token;
});

afterAll(async () => {
  if (testOrderId) {
    await promisePool.execute("DELETE FROM Orders WHERE order_id = ?", [
      testOrderId,
    ]);
  }
  await closePool();
});

describe("orders", () => {
  it("blocks listing without a token", async () => {
    const res = await request(app).get("/api/v1/orders");
    expect(res.status).toBe(401);
  });
  it("blocks listing as a customer", async () => {
    const res = await request(app)
      .get("/api/v1/orders")
      .set("Authorization", `Bearer ${customerToken}`);
    expect(res.status).toBe(403);
  });
  it("lists orders with items for an admin", async () => {
    const res = await request(app)
      .get("/api/v1/orders")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(typeof res.body[0].total_price).toBe("number");
    expect(res.body[0].items.length).toBeGreaterThan(0);
    expect(res.body[0].items[0].name).toBeDefined();
  });
  it("filters by status", async () => {
    const res = await request(app)
      .get("/api/v1/orders?status=ready")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    res.body.forEach((order) => expect(order.status).toBe("ready"));
  });
  it("rejects an unknown status filter", async () => {
    const res = await request(app)
      .get("/api/v1/orders?status=banana")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(400);
  });
  it("counts orders by status", async () => {
    const res = await request(app)
      .get("/api/v1/orders/counts")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        new: expect.any(Number),
        ready: expect.any(Number),
      }),
    );
  });
  it("changes the status and changes it back", async () => {
    const list = await request(app)
      .get("/api/v1/orders")
      .set("Authorization", `Bearer ${adminToken}`);
    const order = list.body[0];
    const other = order.status === "ready" ? "collected" : "ready";

    const res = await request(app)
      .patch(`/api/v1/orders/${order.order_id}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: other });
    expect(res.status).toBe(200);

    const after = await request(app)
      .get("/api/v1/orders")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(after.body.find((o) => o.order_id === order.order_id).status).toBe(
      other,
    );

    await request(app)
      .patch(`/api/v1/orders/${order.order_id}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: order.status });
  });
  it("rejects an invalid status", async () => {
    const res = await request(app)
      .patch("/api/v1/orders/1/status")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: "banana" });
    expect(res.status).toBe(400);
  });
  it("returns 404 for a missing order", async () => {
    const res = await request(app)
      .patch("/api/v1/orders/999999/status")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: "ready" });
    expect(res.status).toBe(404);
  });
});

describe("customer checkout still works without a token", () => {
  it("creates an order for a guest and the admin sees it", async () => {
    const pickupDate = new Date(Date.now() + 3 * 24 * 3600 * 1000)
      .toISOString()
      .slice(0, 10);
    const res = await request(app)
      .post("/api/v1/orders")
      .send({
        name: "Test Guest",
        phone: "0400000000",
        pickupDate,
        pickupTime: "15:00–16:00",
        items: [{ product_id: 2, quantity: 2 }],
      });
    expect(res.status).toBe(201);
    testOrderId = res.body.orderId;

    const list = await request(app)
      .get("/api/v1/orders?status=new")
      .set("Authorization", `Bearer ${adminToken}`);
    const created = list.body.find((o) => o.order_id === res.body.orderId);
    expect(created.pickup_name).toBe("Test Guest");
    expect(created.items[0].quantity).toBe(2);
  });
});

describe("most ordered products", () => {
  it("blocks it without a token", async () => {
    const res = await request(app).get("/api/v1/orders/top-products");
    expect(res.status).toBe(401);
  });
  it("blocks it for a customer", async () => {
    const res = await request(app)
      .get("/api/v1/orders/top-products")
      .set("Authorization", `Bearer ${customerToken}`);
    expect(res.status).toBe(403);
  });
  it("returns the products with the most ordered first", async () => {
    const res = await request(app)
      .get("/api/v1/orders/top-products")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.length).toBeLessThanOrEqual(5);
    expect(typeof res.body[0].total_quantity).toBe("number");
    const quantities = res.body.map((p) => p.total_quantity);
    expect(quantities).toEqual([...quantities].sort((a, b) => b - a));
  });
  it("respects the limit and rejects a bad one", async () => {
    const one = await request(app)
      .get("/api/v1/orders/top-products?limit=1")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(one.body).toHaveLength(1);
    const bad = await request(app)
      .get("/api/v1/orders/top-products?limit=500")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(bad.status).toBe(400);
  });
  it("does not count cancelled orders", async () => {
    const list = await request(app)
      .get("/api/v1/orders")
      .set("Authorization", `Bearer ${adminToken}`);
    const order = list.body.find((o) => o.items.length > 0);
    const before = await request(app)
      .get("/api/v1/orders/top-products?limit=20")
      .set("Authorization", `Bearer ${adminToken}`);
    const total = (rows) => rows.reduce((sum, p) => sum + p.total_quantity, 0);
    const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);

    await request(app)
      .patch(`/api/v1/orders/${order.order_id}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: "cancelled" });
    const after = await request(app)
      .get("/api/v1/orders/top-products?limit=20")
      .set("Authorization", `Bearer ${adminToken}`);
    await request(app)
      .patch(`/api/v1/orders/${order.order_id}/status`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ status: order.status });

    expect(total(after.body)).toBe(
      total(before.body) - (order.status === "cancelled" ? 0 : itemCount),
    );
  });
});
