import jwt from "jsonwebtoken";
import { errorHandler } from "../utils/ErrorHandle.js";

export const jwtAuthMiddleware = (req, res, next) => {
  // Extract the jwt token from the request headers
  const token = req.cookies.access_token;

  if (!token) return next(errorHandler(401, "Unauthorized"));

  try {
    // Verify the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user information to the request object
    req.user = decoded;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Invalid token" });
  }
};

// Function to generate JWT token
export const generateToken = (userData) => {
  // Generate a new JWT token using user data
  return jwt.sign({ id: userData._id }, process.env.JWT_SECRET, {
    expiresIn: 30000,
  });
};
