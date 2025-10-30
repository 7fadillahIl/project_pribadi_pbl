import express from "express";
import {
  showPesanan,
  showPesananById,
  createPesananController,
  updatePesananController,
  deletePesananController,
} from "../controllers/pesananController.js";

const router = express.Router();

router.get("/", showPesanan);
router.get("/:id", showPesananById);
router.post("/", createPesananController);
router.put("/:id", updatePesananController);
router.delete("/:id", deletePesananController);

export default router;
