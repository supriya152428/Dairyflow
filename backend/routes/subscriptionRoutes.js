import express from "express";
import {
  createSubscription,
  getAllSubscriptions,
  getUserSubscriptions,
  pauseSubscription,
  resumeSubscription,
  updateSubscription,
  deleteSubscription,
  updateDeliveryStatus,
} from "../controllers/subscriptionController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createSubscription);

router.get("/", getAllSubscriptions);

router.get("/my", protect, getUserSubscriptions);

router.put("/:id", protect, updateSubscription);

router.delete("/:id", protect, deleteSubscription);

router.put("/:id/pause", protect, pauseSubscription);

router.put("/:id/resume", protect, resumeSubscription);

router.put("/:id/delivery-status", protect, updateDeliveryStatus);

export default router;