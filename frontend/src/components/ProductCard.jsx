import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiShoppingCart, FiEye } from "react-icons/fi";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="glass-card overflow-hidden group hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300">
      <Link to={`/product/${product._id}`}>
        <div className="relative overflow-hidden h-48">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold text-lg mb-1 hover:text-cyan-400 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-400 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-2xl font-bold text-cyan-400">
            ${product.price}
          </span>
          <div className="flex gap-2">
            <Link
              to={`/product/${product._id}`}
              className="p-2 rounded-full bg-white/10 hover:bg-cyan-500/20 transition-colors"
            >
              <FiEye className="text-cyan-400" />
            </Link>
            <button
              onClick={() => addToCart(product, 1)}
              className="p-2 rounded-full bg-white/10 hover:bg-cyan-500/20 transition-colors"
            >
              <FiShoppingCart className="text-cyan-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
