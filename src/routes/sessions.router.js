import { Router } from "express";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";

const router = Router();

// 🟢 REGISTER
router.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.send({ status: "success", message: "Usuario registrado" });
  }
);

// 🔵 LOGIN
router.post(
  "/login",
  passport.authenticate("login", { session: false }),
  (req, res) => {
    const token = generateToken(req.user);

    res.cookie("token", token, {
      httpOnly: true
    });

    res.send({
      status: "success",
      message: "Login correcto",
      token
    });
  }
);

router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {

    const { password, ...userData } = req.user;

    res.send({
      status: "success",
      user: userData
    });
  }
);

export default router;