const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    name: {
      type: String,
      required: [true, "Enter name Please "],
      trim: true,
    },
    sku: {
      type: String,
      required: true,
      default: "SKU",
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Enter  category Please"],
      trim: true,
    },
    quantity: {
      type: String,
      required: [true, "Enter quantity Please"],
      trim: true,
    },
    price: {
      type: String,
      required: [true, "Enter price Please "],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Enter description Please"],
      trim: true,
    },
    image: {
      type: Object,
      //default: {},
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);
module.exports = Product;