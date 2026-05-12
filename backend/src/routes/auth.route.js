import express from "express";
import { signup, login, logout } from "../controllers/auth.controller.js";
//import dotenv from "dotenv";

//dotenv.config();

const router = express.Router();

//const PORT = process.env.PORT || 3000;

router.post("/signup", signup)

router.post("/login", login)

router.post("/logout", logout)

export default router;