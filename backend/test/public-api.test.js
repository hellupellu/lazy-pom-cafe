import request from "supertest";

const url = "https://lazypomcafe.denmarkeast.cloudapp.azure.com";

describe("Public API", () => {
  it("should return a list of products", async () => {
    const res = await request(url).get("/api/v1/products");

    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should return a list of allergens", async () => {
    const res = await request(url).get("/api/v1/allergens");

    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should return gallery images", async () => {
    const res = await request(url).get("/api/v1/gallery");

    expect(res.statusCode).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should block reading admin products without login", async () => {
    const res = await request(url).get("/api/v1/products/admin");

    expect(res.statusCode).toBe(401);
  });

  it("should block reading orders without login", async () => {
    const res = await request(url).get("/api/v1/orders");

    expect(res.statusCode).toBe(401);
  });

  it("should block reading feedbacks without login", async () => {
    const res = await request(url).get("/api/v1/feedbacks");

    expect(res.statusCode).toBe(401);
  });
});
