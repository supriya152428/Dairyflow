import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    milkType: {
      type: String,
      required: true,
    },

    quantity: {
      type: String,
      required: true,
    },

    deliveryDays: {
      type: [String],
      required: true,
    },

    startDate: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      default: "",
    },

    timeSlot: {
      type: String,
      default: "6 AM - 8 AM",
    },

    monthlyCost: {
      type: Number,
      default: 0,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      default: "pending",
    },

    deliveryStatus: {
      type: String,
      enum: ["scheduled", "out for delivery", "delivered", "skipped"],
      default: "scheduled",
    },

    pauseDates: {
      type: [String],
      default: [],
    },

    assignedDeliveryPartner: {
      name: {
        type: String,
        default: "Rahul Kumar",
      },
      phone: {
        type: String,
        default: "+91 98XXXXXX21",
      },
    },

    notes: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["active", "paused", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);