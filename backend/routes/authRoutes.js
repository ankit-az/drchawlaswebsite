import { Router } from "express";
import * as authController from "../controllers/authController.js";
import { validateLogin, validateRegister } from "../validators/authValidator.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", validateRegister, authController.register);
router.post("/login", validateLogin, authController.login);
router.get("/me", protect, authController.me);

export default router;
