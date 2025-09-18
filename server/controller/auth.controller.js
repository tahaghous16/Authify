import { generateToken } from "../middleware/JWTauth.middleware.js";
import User from "../models/user.model.js";
import { errorHandler } from "../utils/ErrorHandle.js";
import bcrypt from "bcrypt";

export const signup = async (req, res, next) => {
  const { email } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists!" });
    }
    const userAdded = await User.create(req.body);

    // generate token for new user
    const token = generateToken(userAdded);
    const { password: pass, ...rest } = userAdded._doc;

    res.cookie("access_token", token, { httpOnly: true }).status(201).json({
      message: "User created successfully!",
      user: rest,
    });
  } catch (error) {
    next(error);
  }
};

export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const validUser = await User.findOne({ email });
    if (!validUser) {
      return next(errorHandler(401, "Email not Found"));
    }

    const isPassword = await validUser.isCompared(password);
    if (!isPassword) {
      return next(errorHandler(401, "Wrong Password"));
    }

    const token = generateToken(validUser);
    const { password: pass, ...rest } = validUser._doc;
    res
      .cookie("access_token", token, { httpOnly: true })
      .status(200)
      .json(rest);
  } catch (error) {
    next(error);
  }
};

export const googleAuth = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (user) {
      user.avatar = req.body.photo;
      await user.save();
      const token = generateToken(user);
      const { password: pass, ...rest } = user._doc;
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    } else {
      const generatedPassword =
        Math.random().toString(36).slice(-8) +
        Math.random().toString(36).slice(-8);
      const hashedPassword = bcrypt.hashSync(generatedPassword, 10);
      const newUser = new User({
        username:
          req.body.name.split(" ").join("").toLowerCase() +
          Math.random().toString(36).slice(-4),
        email: req.body.email,
        password: hashedPassword,
        avatar: req.body.photo,
      });
      const savedUser = await newUser.save();
      const token = generateToken(savedUser);
      const { password: pass, ...rest } = savedUser._doc;

      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    }
  } catch (error) {
    next(error);
  }
};

export const signOut = async (req, res, next) => {
  try {
    res.clearCookie("access_token");
    res.status(200).json("User has been logged out!");
  } catch (error) {
    next(error);
  }
};
