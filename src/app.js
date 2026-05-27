import "./config/env.js";

import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";

import sessionsRouter from "./routes/sessions.router.js";
import { initializePassport } from "./config/passport.config.js";
import { connectDB } from "./database/connection.js";

const app = express();
const PORT = 8080;

// middlewares
app.use(express.json());
app.use(cookieParser());

// passport
initializePassport();
app.use(passport.initialize());

// rutas
app.use("/api/sessions", sessionsRouter);

// conexión DB
connectDB();

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});