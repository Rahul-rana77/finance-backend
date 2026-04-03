import express from "express";
import {
  registerUser,
  loginUser,
  updateUserRole,
  deactivateUser,
  logoutUser,
  getAllUsers
} from "../controllers/user.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { checkRole } from "../middlewares/role.middleware.js";

const router = express.Router();


router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(logoutUser);


router.route("/").get(authMiddleware, checkRole("admin"), getAllUsers);
router.route("/:id/role").put(authMiddleware, checkRole("admin"), updateUserRole);
router.route("/:id/deactivate").put(authMiddleware, checkRole("admin"), deactivateUser);

export default router;