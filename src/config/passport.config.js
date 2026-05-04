import passport from "passport";
import local from "passport-local";
import jwt from "passport-jwt";

import { UserModel } from "../models/User.js";
import { createHash, isValidPassword } from "../utils/hash.js";

const LocalStrategy = local.Strategy;
const JwtStrategy = jwt.Strategy;
const ExtractJwt = jwt.ExtractJwt;

const SECRET = "coderSecret";

export const initializePassport = () => {

  // 🟢 REGISTER
  passport.use("register", new LocalStrategy(
    {
      passReqToCallback: true,
      usernameField: "email"
    },
    async (req, username, password, done) => {
      const { first_name, last_name, age } = req.body;

      try {
        const exists = await UserModel.findOne({ email: username });
        if (exists) return done(null, false);

        const newUser = {
          first_name,
          last_name,
          email: username,
          age,
          password: createHash(password)
        };

        const result = await UserModel.create(newUser);
        return done(null, result);

      } catch (error) {
        return done(error);
      }
    }
  ));

  // 🔵 LOGIN
  passport.use("login", new LocalStrategy(
    {
      usernameField: "email"
    },
    async (username, password, done) => {
      try {
        const user = await UserModel.findOne({ email: username });

        if (!user) return done(null, false);

        if (!isValidPassword(user, password)) {
          return done(null, false);
        }

        return done(null, user);

      } catch (error) {
        return done(error);
      }
    }
  ));

  // 🟣 JWT
  passport.use("jwt", new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => req?.cookies?.token
      ]),
      secretOrKey: SECRET
    },
    async (jwt_payload, done) => {
      try {
        return done(null, jwt_payload.user);
      } catch (error) {
        return done(error);
      }
    }
  ));

};