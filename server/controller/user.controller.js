// user.controller.js
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { errorHandler } from "../utils/ErrorHandle.js";

export const updateUser = async (req, res, next) => {
  if (req.user.id !== req.params.id) {
    return next(errorHandler(401, "You can only update your own account!"));
  }

  try {
    // hash password if provided
    if (req.body.password) {
      req.body.password = bcrypt.hashSync(req.body.password, 10);
    } else {
      delete req.body.password; // prevent overwriting with undefined
    }

    // avatar never updates
    if (req.body.avatar) {
      delete req.body.avatar;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // dynamic update (username, email, password if provided)
      { new: true }
    ).select("-password"); // exclude password from response

    res.status(200).json(updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  if (req.user.id !== req.params.id)
    return next(errorHandler(401, "You can only delete your own account!"));
  try {
    await User.findByIdAndDelete(req.params.id);
    res.clearCookie("access_token");
    res.status(200).json("User has been deleted!");
  } catch (error) {
    next(error);
  }
};



