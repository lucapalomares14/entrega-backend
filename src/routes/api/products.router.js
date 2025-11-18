import { Router } from "express";
import ProductManager from "../../managers/ProductManager.js";

const router = Router();
const pm = new ProductManager();

router.get("/", async (req, res) => {
  const products = await pm.getAll();
  res.json(products);
});

router.get("/:pid", async (req, res) => {
  const product = await pm.getById(req.params.pid);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(product);
});

router.post("/", async (req, res) => {
  try {
    const newP = await pm.add(req.body);
    // emitir al realtime
    const io = req.app.get("io");
    if (io) io.emit("productAdded", newP);
    res.status(201).json({ status: "ok", product: newP });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:pid", async (req, res) => {
  const updated = await pm.update(req.params.pid, req.body);
  if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
  const io = req.app.get("io");
  if (io) io.emit("productUpdated", updated);
  res.json({ status: "ok", product: updated });
});

router.delete("/:pid", async (req, res) => {
  const deleted = await pm.delete(req.params.pid);
  if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
  const io = req.app.get("io");
  if (io) io.emit("productDeleted", req.params.pid);
  res.json({ status: "ok", deleted: req.params.pid });
});

export default router;