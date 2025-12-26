import express from "express";
import {
  signUp,
  login,
  addToCart,
  deleteFromCart,
  getCart,
  placeOrder,
  getOrders,
  isAuth,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);
router.get("/cart", isAuth, getCart);
router.post("/cart/:id", isAuth, addToCart);
router.delete("/cart/:id", isAuth, deleteFromCart);
router.post("/orders", isAuth, placeOrder);
router.get("/orders", isAuth, getOrders);

export default router;
