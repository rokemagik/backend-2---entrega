import jwt from "jsonwebtoken";

const SECRET = "coderSecret";

export const generateToken = (user) => {
  const payload = {
    _id: user._id,
    email: user.email,
    role: user.role
  };

  return jwt.sign({ user: payload }, SECRET, { expiresIn: "1h" });
};