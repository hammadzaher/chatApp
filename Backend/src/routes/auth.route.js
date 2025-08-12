import express from 'express'
import { cheakAuth, login, logout, signup, updatedProfile } from '../controller/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

router.put("/updated-profile", protectRoute, updatedProfile);

router.get("/check", protectRoute, cheakAuth)

export default router