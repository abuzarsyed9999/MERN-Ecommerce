import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FiTrash2,
  FiPlus,
  FiMinus,
  FiShoppingBag,
  FiCreditCard,
  FiArrowLeft,
  FiGift,
} from "react-icons/fi";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + shipping + tax;

  const handleQuantityUpdate = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = () => {
    setProcessing(true);
    // Simulate checkout process
    setTimeout(() => {
      alert("Order placed successfully! (Demo)");
      clearCart();
      navigate("/shop");
      setProcessing(false);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 glass-card p-12">
        <FiShoppingBag className="text-6xl text-gray-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold neon-text mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-gray-400 mb-6">
          Looks like you haven't added any items yet.
        </p>
        <Link to="/shop" className="neon-btn inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold neon-text">
          Shopping Cart
        </h1>
        <p className="text-gray-400 mt-2">{cart.length} item(s) in your cart</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Cart Items */}
        <div className="lg:w-2/3 space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="glass-card p-4 transition-all hover:shadow-[0_0_15px_rgba(0,255,255,0.1)]"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Product Image */}
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-white/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <Link
                    to={`/product/${item._id}`}
                    className="text-lg font-semibold hover:text-cyan-400 transition"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-gray-400">{item.category}</p>
                  <div className="text-cyan-400 font-semibold mt-1">
                    ${item.price}
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-4 mt-3 sm:mt-0">
                  <div className="flex items-center gap-2 bg-white/5 rounded-full p-1">
                    <button
                      onClick={() =>
                        handleQuantityUpdate(item._id, item.quantity - 1)
                      }
                      className="w-7 h-7 rounded-full hover:bg-cyan-500/20 flex items-center justify-center transition"
                    >
                      <FiMinus className="text-xs" />
                    </button>
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleQuantityUpdate(item._id, item.quantity + 1)
                      }
                      className="w-7 h-7 rounded-full hover:bg-cyan-500/20 flex items-center justify-center transition"
                    >
                      <FiPlus className="text-xs" />
                    </button>
                  </div>

                  <div className="text-right min-w-[80px]">
                    <div className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-gray-500 hover:text-red-400 transition text-xs flex items-center gap-1"
                    >
                      <FiTrash2 size={12} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Clear Cart Button */}
          <div className="text-right">
            <button
              onClick={clearCart}
              className="text-gray-400 hover:text-red-400 transition text-sm flex items-center gap-1 ml-auto"
            >
              <FiTrash2 /> Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="glass-card p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-white/10 pt-3 mt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-cyan-400">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Free Shipping Progress */}
            {subtotal < 50 && (
              <div className="mt-4 p-3 bg-cyan-500/10 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-cyan-400 mb-1">
                  <FiGift /> Add ${(50 - subtotal).toFixed(2)} more for free
                  shipping
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1.5 rounded-full transition-all"
                    style={{
                      width: `${Math.min((subtotal / 50) * 100, 100)}%`,
                    }}
                  ></div>
                </div>
              </div>
            )}

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={processing}
              className="w-full neon-btn flex items-center justify-center gap-2 mt-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiCreditCard />
              {processing ? "Processing..." : "Proceed to Checkout"}
            </button>

            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 mt-4 text-gray-400 hover:text-cyan-400 transition text-sm"
            >
              <FiArrowLeft /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
