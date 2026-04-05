// // backend/routes/products.js
// const router = require("express").Router();
// const mongoose = require("mongoose");

// // Define Product schema directly here
// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     price: { type: Number, required: true },
//     description: { type: String, required: true },
//     image: { type: String, required: true },
//     category: { type: String, default: "Other" },
//     featured: { type: Boolean, default: false },
//   },
//   { timestamps: true },
// );

// const Product = mongoose.model("Product", productSchema);

// // ========== SEED ROUTE (must come BEFORE /:id) ==========
// router.post("/seed", async (req, res) => {
//   try {
//     const sampleProducts = [
//       {
//         name: "Neon Glow Headphones",
//         price: 99,
//         description: "Wireless RGB headphones",
//         image: "https://picsum.photos/id/1/300/300",
//         category: "Audio",
//         featured: true,
//       },
//       {
//         name: "Glass Mechanical Keyboard",
//         price: 149,
//         description: "Semi‑transparent keycaps",
//         image: "https://picsum.photos/id/2/300/300",
//         category: "Peripherals",
//         featured: true,
//       },
//       {
//         name: "Cyberpunk Hoodie",
//         price: 79,
//         description: "Reflective stripes",
//         image: "https://picsum.photos/id/3/300/300",
//         category: "Clothing",
//         featured: false,
//       },
//       {
//         name: "Holographic Desk Mat",
//         price: 39,
//         description: "Iridescent, water‑resistant",
//         image: "https://picsum.photos/id/4/300/300",
//         category: "Accessories",
//         featured: true,
//       },
//       {
//         name: "Wireless RGB Mouse",
//         price: 59,
//         description: "16000 DPI, 7 buttons",
//         image: "https://picsum.photos/id/5/300/300",
//         category: "Peripherals",
//         featured: false,
//       },
//       {
//         name: "Minimalist Smart Watch",
//         price: 199,
//         description: "AMOLED display",
//         image: "https://picsum.photos/id/6/300/300",
//         category: "Electronics",
//         featured: false,
//       },
//     ];
//     await Product.deleteMany({});
//     const inserted = await Product.insertMany(sampleProducts);
//     res
//       .status(201)
//       .json({
//         message: `Seeded ${inserted.length} products`,
//         products: inserted,
//       });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ========== CREATE ==========
// router.post("/", async (req, res) => {
//   try {
//     const { name, price, description, image, category, featured } = req.body;
//     if (!name || !price || !description || !image) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }
//     const product = new Product({
//       name,
//       price,
//       description,
//       image,
//       category,
//       featured,
//     });
//     const saved = await product.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ========== READ ALL ==========
// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ========== READ ONE (with ObjectId validation) ==========
// router.get("/:id", async (req, res) => {
//   try {
//     // Check if ID is a valid ObjectId
//     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//       return res.status(400).json({ message: "Invalid product ID format" });
//     }
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ========== UPDATE ==========
// router.put("/:id", async (req, res) => {
//   try {
//     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//       return res.status(400).json({ message: "Invalid product ID format" });
//     }
//     const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!updated) return res.status(404).json({ message: "Product not found" });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ========== DELETE ==========
// router.delete("/:id", async (req, res) => {
//   try {
//     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//       return res.status(400).json({ message: "Invalid product ID format" });
//     }
//     const deleted = await Product.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;

// backend/routes/products.js
const router = require("express").Router();
const mongoose = require("mongoose");

// Product schema
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, default: "Other" },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);

// ========== SEED ROUTE (MUST BE BEFORE /:id) ==========
router.post("/seed", async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: "Neon Glow Headphones",
        price: 99,
        description: "Wireless RGB headphones",
        image: "https://picsum.photos/id/1/300/300",
        category: "Audio",
        featured: true,
      },
      {
        name: "Glass Mechanical Keyboard",
        price: 149,
        description: "Semi‑transparent keycaps",
        image: "https://picsum.photos/id/2/300/300",
        category: "Peripherals",
        featured: true,
      },
      {
        name: "Cyberpunk Hoodie",
        price: 79,
        description: "Reflective stripes",
        image: "https://picsum.photos/id/3/300/300",
        category: "Clothing",
        featured: false,
      },
      {
        name: "Holographic Desk Mat",
        price: 39,
        description: "Iridescent, water‑resistant",
        image: "https://picsum.photos/id/4/300/300",
        category: "Accessories",
        featured: true,
      },
      {
        name: "Wireless RGB Mouse",
        price: 59,
        description: "16000 DPI, 7 buttons",
        image: "https://picsum.photos/id/5/300/300",
        category: "Peripherals",
        featured: false,
      },
      {
        name: "Minimalist Smart Watch",
        price: 199,
        description: "AMOLED display",
        image: "https://picsum.photos/id/6/300/300",
        category: "Electronics",
        featured: false,
      },
    ];
    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    res
      .status(201)
      .json({
        message: `Seeded ${inserted.length} products`,
        products: inserted,
      });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== CREATE ==========
router.post("/", async (req, res) => {
  try {
    const { name, price, description, image, category, featured } = req.body;
    if (!name || !price || !description || !image) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const product = new Product({
      name,
      price,
      description,
      image,
      category,
      featured,
    });
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== READ ALL ==========
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== READ ONE ==========
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== UPDATE ==========
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== DELETE ==========
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
