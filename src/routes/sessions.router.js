import { Router } from "express";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";
import { transporter } from "../config/nodemailer.js";
import { generateResetToken } from "../utils/generateResetToken.js";
import { UserModel } from "../dao/models/User.js";
import jwt from "jsonwebtoken";
import { createHash, isValidPassword } from "../utils/hash.js";
import UserRepository from "../repositories/UserRepository.js";
import { authorization } from "../middlewares/auth.middleware.js";
import UserDTO from "../dto/UserDTO.js";

const router = Router();

const userRepository = new UserRepository();

router.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.send({ status: "success", message: "Usuario registrado" });
  }
);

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

    const userDTO = new UserDTO(req.user);

    res.send({
      status: "success",
      user: userDTO
    });

  }
);

router.post("/forgot-password", async (req, res) => {

  const { email } = req.body;

  try {

    const user = await userRepository.getUserByEmail(email);

    if (!user) {
      return res.status(404).send({
        status: "error",
        message: "Usuario no encontrado"
      });
    }

    const token = generateResetToken(email);

    const resetLink = `http://localhost:8080/api/sessions/reset-password/${token}`;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Recuperación de contraseña",
      html: `
        <h1>Recuperar contraseña</h1>

        <a href="${resetLink}">
          <button>Restablecer contraseña</button>
        </a>
      `
    });

    res.send({
      status: "success",
      message: "Correo enviado"
    });

  } catch (error) {
    res.status(500).send({
      status: "error",
      error: error.message
    });
  }

});

router.post("/reset-password/:token", async (req, res) => {

  const { token } = req.params;
  const { password } = req.body;

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await userRepository.getUserByEmail(decoded.email);

    if (!user) {
      return res.status(404).send({
        status: "error",
        message: "Usuario no encontrado"
      });
    }

    // ❌ evitar misma contraseña
    if (isValidPassword(user, password)) {
      return res.status(400).send({
        status: "error",
        message: "No puedes usar la misma contraseña"
      });
    }

    // ✅ nueva password
    user.password = createHash(password);

    await user.save();

    res.send({
      status: "success",
      message: "Contraseña actualizada"
    });

  } catch (error) {

    res.status(400).send({
      status: "error",
      message: "Token inválido o expirado"
    });

  }

});

router.get(
  "/admin",
  passport.authenticate("jwt", { session: false }),
  authorization("admin"),
  (req, res) => {

    res.send({
      status: "success",
      message: "Bienvenido admin"
    });

  }
);

router.get(
  "/user",
  passport.authenticate("jwt", { session: false }),
  authorization("user"),
  (req, res) => {

    res.send({
      status: "success",
      message: "Bienvenido usuario"
    });

  }
);

export default router;