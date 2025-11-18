import { Router } from "express";
import ProductManager from "../../managers/ProductManager.js";
const router = Router();
const pm = new ProductManager();

router.get("/", async (req, res) => {
  const products = await pm.getAll();
  res.render("home", { products });
});

export default router;