import "dotenv/config";
import jwt from "jsonwebtoken";

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    const error = new Error("Token missing");
    error.status = 401;
    return next(error);
  }
  try {
    res.locals.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    const error = new Error("Invalid or expired token");
    error.status = 401;
    next(error);
  }
};

const optionalAuthenticateToken = (req, res, next) => {
  if (!req.headers.authorization) {
    return next();
  }

  authenticateToken(req, res, next);
};

const requireAdmin = (req, res, next) => {
  if (res.locals.user?.role !== "admin") {
    const error = new Error("Admin rights required");
    error.status = 403;
    return next(error);
  }
  next();
};

export { authenticateToken, optionalAuthenticateToken, requireAdmin };
