import express from "express";
import {
  getProducts,
  getAddProduct,
  addNewProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/adminController.js";

import { isAuth, isAdmin } from "../controllers/userController.js";
const router = express.Router();

router.get("/products", getProducts);

router.get("/add-product", getAddProduct);

router.post("/product", isAuth, isAdmin, addNewProduct);

router.put("/product/:id", isAuth, isAdmin, updateProduct);

router.delete("/product/:id", isAuth, isAdmin, deleteProduct);

export default router;
