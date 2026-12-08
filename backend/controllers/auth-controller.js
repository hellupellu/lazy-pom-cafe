import "dotenv/config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  findUserByEmail,
  addUser,
  findUserById,
  updateUser,
} from "../models/user-model.js";

/** Log in a user and create a token. */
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

/** Register a new user. */
const postRegister = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      const error = new Error("Email already registered");
      error.status = 409;
      return next(error);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userId = await addUser(name, email, hashedPassword);

    res.status(201).json({
      message: "Registration successful",
      user_id: userId,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      error.status = 409;
      error.message = "Email already registered";
    }
    next(error);
  }
};

/** Get the logged in user's information. */
const getMe = async (req, res, next) => {
  try {
    const user = await findUserById(res.locals.user.user_id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
};

/** Update the logged in user's information. */
const putMe = async (req, res, next) => {
  try {
    const { name, email, phone_number } = req.body;

    const user = await updateUser(
      res.locals.user.user_id,
      name,
      email,
      phone_number,
    );

    res.json({ user });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      error.status = 409;
      error.message = "Email already registered";
    }

    next(error);
  }
};

export { postLogin, postRegister, getMe, putMe };
