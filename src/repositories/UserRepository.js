import { UserModel } from "../dao/models/User.js";

export default class UserRepository {

  async getUserByEmail(email) {
    return await UserModel.findOne({ email });
  }

  async createUser(userData) {
    return await UserModel.create(userData);
  }

  async updatePassword(userId, newPassword) {

    return await UserModel.findByIdAndUpdate(
      userId,
      { password: newPassword },
      { new: true }
    );

  }

}