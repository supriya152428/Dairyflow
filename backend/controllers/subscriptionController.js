import Subscription from "../models/Subscription.js";

// CREATE SUBSCRIPTION
export const createSubscription = async (req, res) => {
  try {
    const {
      milkType,
      quantity,
      deliveryDays,
      startDate,
      location,
      address,
      timeSlot,
      monthlyCost,
      paymentStatus,
      deliveryStatus,
      pauseDates,
      notes,
    } = req.body;

    if (
      !milkType ||
      !quantity ||
      !deliveryDays ||
      deliveryDays.length === 0 ||
      !startDate ||
      !location
    ) {
      return res.status(400).json({
        message: "Please provide all subscription details",
      });
    }

    const subscription = await Subscription.create({
      userId: req.user.id,
      milkType,
      quantity,
      deliveryDays,
      startDate,
      location,
      address,
      timeSlot,
      monthlyCost,
      paymentStatus,
      deliveryStatus,
      pauseDates,
      notes,
      status: "active",
    });

    res.status(201).json({
      message: "Subscription created successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Subscription creation failed",
      error: error.message,
    });
  }
};

// GET ALL SUBSCRIPTIONS
export const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find();

    res.json({
      message: "Subscriptions fetched successfully",
      subscriptions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch subscriptions",
      error: error.message,
    });
  }
};

// GET LOGGED-IN USER SUBSCRIPTIONS
export const getUserSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({
      userId: req.user.id,
    });

    res.json({
      message: "User subscriptions fetched successfully",
      subscriptions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user subscriptions",
      error: error.message,
    });
  }
};

// PAUSE SUBSCRIPTION
export const pauseSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status: "paused" },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.json({
      message: "Subscription paused successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to pause subscription",
      error: error.message,
    });
  }
};

// RESUME SUBSCRIPTION
export const resumeSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status: "active" },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.json({
      message: "Subscription resumed successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to resume subscription",
      error: error.message,
    });
  }
};

// UPDATE SUBSCRIPTION
export const updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.json({
      message: "Subscription updated successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Update failed",
      error: error.message,
    });
  }
};

// DELETE SUBSCRIPTION
export const deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.json({
      message: "Subscription deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });
  }
};

// UPDATE DELIVERY STATUS BY ADMIN
export const updateDeliveryStatus = async (req, res) => {
  try {
    const { deliveryStatus } = req.body;

    if (!deliveryStatus) {
      return res.status(400).json({
        message: "Delivery status is required",
      });
    }

    const subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      { deliveryStatus },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({
        message: "Subscription not found",
      });
    }

    res.json({
      message: "Delivery status updated successfully",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update delivery status",
      error: error.message,
    });
  }
};