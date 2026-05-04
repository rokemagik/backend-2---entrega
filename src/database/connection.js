import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://Emi:emi123456@cluster0.d1txvpu.mongodb.net/ecommerce?retryWrites=true&w=majority");
    console.log("DB conectada");
  } catch (error) {
    console.log("Error DB:", error);
  }
};