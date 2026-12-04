import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import api from "./routes/index.js";
import { uploadDir } from "./utils/upload.js";
import { notFoundHandler, errorHandler } from "./middlewares/error-handlers.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/v1/uploads", express.static(uploadDir));
app.use("/api/v1", api);
app.use("/api", notFoundHandler);

const indexFile = path.resolve("public", "index.html");
app.get("/{*splat}", (req, res, next) => {
  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  next();
});

app.get("/", (req, res) => {
  res.send("Welcome to my REST API!");
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
