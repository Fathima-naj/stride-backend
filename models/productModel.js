
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    compareAtPrice: {
      type: Number,
      default: null,
    },

    category: {
      type: String,
      required: true,
      enum: ["Sneakers", "Formal", "Casual", "Sports", "Sandals", "Boots"],
    },

    gender: {
      type: String,
      required: true,
      enum: ["Men", "Women", "Unisex"],
    },

    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images) => images.length > 0,
        message: "At least one product image is required",
      },
    },

    sizes: {
      type: [String],
      required: true,
    },

    colors: {
      type: [String],
      default: [],
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ gender: 1, category: 1 });
productSchema.index({ isFeatured: 1, isActive: 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
