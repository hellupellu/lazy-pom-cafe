import "dotenv/config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findUserByEmail } from "../models/user-model.js";

const postLogin = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from the .env file");
    }
    const user = await findUserByEmail(req.body.email);
    const passwordMatches =
      user && (await bcrypt.compare(req.body.password, user.password));
    if (!passwordMatches) {
      const error = new Error("Wrong email or password");
      error.status = 401;
      return next(error);
    }
    const userInfo = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = jwt.sign(userInfo, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({ token, user: userInfo });
  } catch (error) {
    next(error);
  }
};

const getMe = (req, res) => {
  const { user_id, name, email, role } = res.locals.user;
  res.json({ user: { user_id, name, email, role } });
};

export { postLogin, getMe };
