const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      default: "No description provided",
    },

    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
      default: 0,
    },

    image: {
      type: String,
      required: true,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    remark: {
      type: String,
      enum: ["popular", "new", "top", "special", "trending"],
      required: true,
    },

    stock: {
      type: Number,
      default: 0,
    },

    specs: {
      storage: String,
      color: Array,
      processor: String,
      ram: String,
      battery: String,
      warranty: String,
      dimensions: String,
      weight: String,
      material: String,
      size: String,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
