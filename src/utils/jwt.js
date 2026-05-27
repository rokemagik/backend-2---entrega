import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;

export const generateToken = (user) => {
  return jwt.sign(
    { user },
    SECRET,
    { expiresIn: "1h" }
  );
};