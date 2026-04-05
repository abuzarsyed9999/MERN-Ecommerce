import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import {
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiArrowLeft,
  FiStar,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeart,
} from "react-icons/fi";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        navigate("/shop");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleQuantityChange = (type) => {
    if (type === "inc") setQuantity((prev) => prev + 1);
    if (type === "dec" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) return null;

  // Dummy extra images (you can later add multiple images per product)
  const images = [product.image, product.image, product.image];

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-cyan-400">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-cyan-400">
          Shop
        </Link>
        <span>/</span>
        <span className="text-cyan-400">{product.name}</span>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/shop")}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition mb-6"
      >
        <FiArrowLeft /> Back to Shop
      </button>

      {/* Main Product Card */}
      <div className="glass-card overflow-hidden rounded-2xl shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-800/50 to-gray-900/50">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
              {product.featured && (
                <span className="absolute top-4 left-4 bg-cyan-500 text-white text-xs px-3 py-1 rounded-full shadow-lg">
                  Featured
                </span>
              )}
            </div>
            {/* Thumbnails (optional) */}
            <div className="flex gap-3 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                    activeImage === idx
                      ? "border-cyan-400 shadow-neon"
                      : "border-white/20"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumb ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col space-y-5">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-yellow-400">
                  <FiStar className="fill-yellow-400" />
                  <FiStar className="fill-yellow-400" />
                  <FiStar className="fill-yellow-400" />
                  <FiStar className="fill-yellow-400" />
                  <FiStar className="fill-yellow-400/50" />
                  <span className="text-gray-400 text-sm ml-1">
                    (128 reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="text-4xl font-bold text-cyan-400">
              ${product.price}
              <span className="text-base text-gray-400 font-normal ml-2">
                + free shipping
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed border-l-2 border-cyan-400 pl-4 italic">
              {product.description}
            </p>

            {/* Quantity & Cart */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-400 font-medium">Quantity:</span>
                <div className="flex items-center gap-3 bg-white/5 rounded-full p-1">
                  <button
                    onClick={() => handleQuantityChange("dec")}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-cyan-500/20 flex items-center justify-center transition"
                  >
                    <FiMinus className="text-sm" />
                  </button>
                  <span className="text-xl font-semibold w-10 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange("inc")}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-cyan-500/20 flex items-center justify-center transition"
                  >
                    <FiPlus className="text-sm" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full neon-btn flex items-center justify-center gap-3 py-3 text-lg font-semibold"
              >
                <FiShoppingCart size={20} /> Add to Cart • $
                {(product.price * quantity).toFixed(2)}
              </button>

              {added && (
                <div className="text-center text-green-400 animate-pulse font-medium">
                  ✓ Added to cart successfully!
                </div>
              )}

              <button className="w-full flex items-center justify-center gap-2 py-2 text-gray-400 hover:text-cyan-400 transition border border-white/20 rounded-lg">
                <FiHeart /> Save to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info / Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        <div className="glass-card p-4 flex items-center gap-3">
          <FiTruck className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-semibold">Free Shipping</h4>
            <p className="text-xs text-gray-400">On orders over $50</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <FiRefreshCw className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-semibold">30-Day Returns</h4>
            <p className="text-xs text-gray-400">Easy & hassle-free</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <FiShield className="text-cyan-400 text-2xl" />
          <div>
            <h4 className="font-semibold">2-Year Warranty</h4>
            <p className="text-xs text-gray-400">100% genuine products</p>
          </div>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="glass-card p-6 mt-8">
        <h3 className="text-xl font-semibold mb-4">Product Details</h3>
        <ul className="space-y-2 text-gray-300 text-sm md:text-base">
          <li>✓ Premium build quality with futuristic design</li>
          <li>✓ Advanced technology for optimal performance</li>
          <li>✓ Compatible with all major platforms</li>
          <li>✓ Includes user manual and warranty card</li>
          <li>✓ 24/7 customer support available</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductDetail;
