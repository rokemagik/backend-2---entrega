import bcrypt from "bcrypt";

// 🔒 generar hash
export const createHash = (password) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

// 🔍 comparar contraseña
export const isValidPassword = (user, password) => {
  return bcrypt.compareSync(password, user.password);
};