import express from "express";
import { jwtAuthMiddleware } from "../middleware/JWTauth.middleware.js";
import { deleteUser, updateUser } from "../controller/user.controller.js";

const router = express.Router();

router.post("/update/:id", jwtAuthMiddleware, updateUser);
router.delete("/delete/:id", jwtAuthMiddleware, deleteUser);

export default router;
