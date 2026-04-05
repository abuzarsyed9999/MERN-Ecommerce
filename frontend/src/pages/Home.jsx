// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";
// import { FiArrowRight, FiStar, FiTrendingUp, FiShield } from "react-icons/fi";

// const Home = () => {
//   const [featuredProducts, setFeaturedProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchFeatured = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/products");
//         // Show up to 8 products: first filter by featured=true, then take 8
//         let featured = res.data.filter((p) => p.featured === true);
//         if (featured.length < 8) {
//           // If not enough featured, add non-featured products to reach 8
//           const nonFeatured = res.data.filter((p) => p.featured !== true);
//           featured = [...featured, ...nonFeatured].slice(0, 8);
//         } else {
//           featured = featured.slice(0, 8);
//         }
//         setFeaturedProducts(featured);
//       } catch (err) {
//         console.error("Error fetching products:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFeatured();
//   }, []);

//   return (
//     <div className="space-y-20 pb-12">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden rounded-2xl glass-card p-8 md:p-12 lg:p-16">
//         <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent"></div>
//         <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
//           <div className="flex-1 text-center lg:text-left">
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
//               <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                 Future of Style
//               </span>
//             </h1>
//             <p className="text-gray-300 text-lg md:text-xl mb-6 max-w-lg mx-auto lg:mx-0">
//               Discover premium products with futuristic design. Elevate your
//               everyday experience.
//             </p>
//             <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
//               <Link to="/shop" className="neon-btn flex items-center gap-2">
//                 Shop Now <FiArrowRight />
//               </Link>
//               <button className="px-6 py-2 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400/10 transition">
//                 Explore Collections
//               </button>
//             </div>
//           </div>
//           <div className="flex-1 flex justify-center">
//             <div className="relative w-64 h-64 md:w-80 md:h-80">
//               <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
//               <img
//                 src="https://picsum.photos/id/20/400/400"
//                 alt="Hero"
//                 className="relative rounded-2xl shadow-2xl object-cover w-full h-full"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
//           <FiStar className="text-cyan-400 text-3xl mx-auto mb-3" />
//           <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
//           <p className="text-gray-400 text-sm">
//             Curated products from top brands
//           </p>
//         </div>
//         <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
//           <FiTrendingUp className="text-cyan-400 text-3xl mx-auto mb-3" />
//           <h3 className="text-xl font-semibold mb-2">Trending Now</h3>
//           <p className="text-gray-400 text-sm">Latest styles and innovations</p>
//         </div>
//         <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
//           <FiShield className="text-cyan-400 text-3xl mx-auto mb-3" />
//           <h3 className="text-xl font-semibold mb-2">Secure Shopping</h3>
//           <p className="text-gray-400 text-sm">100% protected transactions</p>
//         </div>
//       </section>

//       {/* Featured Products - Now showing up to 8 */}
//       <section>
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl md:text-3xl font-bold">
//             <span className="neon-text">Featured Products</span>
//           </h2>
//           <Link
//             to="/shop"
//             className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
//           >
//             View All <FiArrowRight size={16} />
//           </Link>
//         </div>
//         {loading ? (
//           <div className="flex justify-center py-12">
//             <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {featuredProducts.map((product) => (
//               <ProductCard key={product._id} product={product} />
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import {
  FiArrowRight,
  FiStar,
  FiTrendingUp,
  FiShield,
  FiClock,
  FiTag,
  FiUser,
  FiChevronRight,
  FiGift,
} from "react-icons/fi";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        const products = res.data;

        // Featured: products marked featured (or first 4)
        let featuredItems = products.filter((p) => p.featured).slice(0, 4);
        if (featuredItems.length < 4) featuredItems = products.slice(0, 4);
        setFeatured(featuredItems);

        // Trending: products with price > 70 or next 4 after featured
        let trendingItems = products.filter((p) => p.price > 70).slice(0, 4);
        if (trendingItems.length < 4) trendingItems = products.slice(4, 8);
        setTrending(trendingItems);

        // New Arrivals: last 4 products (by reverse order)
        const newItems = [...products].reverse().slice(0, 4);
        setNewArrivals(newItems);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section - Enhanced */}
      <section className="relative overflow-hidden rounded-2xl glass-card p-8 md:p-12 lg:p-16">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-500/20"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-cyan-500/20 text-cyan-400 rounded-full mb-4">
              Summer Sale 🔥
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Future of Style
              </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-6 max-w-lg mx-auto lg:mx-0">
              Discover premium products with futuristic design. Elevate your
              everyday experience.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="/shop" className="neon-btn flex items-center gap-2">
                Shop Now <FiArrowRight />
              </Link>
              <button className="px-6 py-2 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400/10 transition">
                Explore Collections
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <img
                src="https://picsum.photos/id/20/400/400"
                alt="Hero"
                className="relative rounded-2xl shadow-2xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
          <FiStar className="text-cyan-400 text-3xl mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
          <p className="text-gray-400 text-sm">
            Curated products from top brands
          </p>
        </div>
        <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
          <FiTrendingUp className="text-cyan-400 text-3xl mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Trending Now</h3>
          <p className="text-gray-400 text-sm">Latest styles and innovations</p>
        </div>
        <div className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
          <FiShield className="text-cyan-400 text-3xl mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">Secure Shopping</h3>
          <p className="text-gray-400 text-sm">100% protected transactions</p>
        </div>
      </section>

      {/* Category Showcase */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          <span className="neon-text">Shop by Category</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Audio", "Peripherals", "Electronics", "Accessories"].map((cat) => (
            <Link key={cat} to={`/shop?category=${cat}`} className="group">
              <div className="glass-card p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <FiTag className="text-white text-xl" />
                </div>
                <h3 className="font-semibold group-hover:text-cyan-400 transition">
                  {cat}
                </h3>
                <p className="text-xs text-gray-400 mt-1">Shop Now →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            <span className="neon-text">✨ Featured Products</span>
          </h2>
          <Link
            to="/shop"
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            View All <FiArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Special Offer Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20 p-8 text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/26/1200/400')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10">
          <FiGift className="text-4xl text-cyan-400 mx-auto mb-3" />
          <h3 className="text-2xl md:text-3xl font-bold mb-2">
            Limited Time Offer
          </h3>
          <p className="text-gray-300 mb-4">
            Get 20% off on orders above $100. Use code:{" "}
            <span className="text-cyan-400 font-mono">NEON20</span>
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full transition"
          >
            Shop Now <FiChevronRight />
          </Link>
        </div>
      </section>

      {/* Trending Products */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            <span className="neon-text">🔥 Trending Now</span>
          </h2>
          <Link
            to="/shop"
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            View All <FiArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* New Arrivals */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">
            <span className="neon-text">🆕 New Arrivals</span>
          </h2>
          <Link
            to="/shop"
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            View All <FiArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Testimonials */}
      <section className="glass-card p-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
          <span className="neon-text">What Our Customers Say</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Alex J.",
              text: "Amazing quality! The headphones are mind-blowing.",
              rating: 5,
            },
            {
              name: "Sam K.",
              text: "Fast shipping and great support. Highly recommend.",
              rating: 5,
            },
            {
              name: "Jamie L.",
              text: "Love the glass keyboard – looks so futuristic!",
              rating: 4,
            },
          ].map((testimonial, idx) => (
            <div key={idx} className="text-center p-4 bg-white/5 rounded-xl">
              <FiUser className="text-cyan-400 text-3xl mx-auto mb-2" />
              <p className="text-gray-300 text-sm italic">
                "{testimonial.text}"
              </p>
              <div className="flex justify-center gap-1 text-yellow-400 mt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-yellow-400" />
                ))}
              </div>
              <p className="text-cyan-400 font-semibold mt-2">
                - {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="glass-card p-8 text-center">
        <h3 className="text-2xl font-bold mb-2">Stay in the Loop</h3>
        <p className="text-gray-400 mb-4">
          Subscribe to get special offers, new arrivals, and exclusive
          discounts.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:border-cyan-400 outline-none"
          />
          <button type="submit" className="neon-btn">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
};

export default Home;
