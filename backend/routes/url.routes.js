import express from "express";
import {
  deleteUrl,
  getAllUrl,
  postUrl,
  redirectUrl,
  updateUrl,
} from "../controllers/url.controller.js";
const router = express.Router();
router.post("/shorten", postUrl);
router.get("/:code", redirectUrl);
router.get("/", getAllUrl);
router.delete("/:code", deleteUrl);
router.put("/:code", updateUrl);

export default router;
