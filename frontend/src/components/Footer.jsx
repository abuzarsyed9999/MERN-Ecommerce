import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaArrowUp,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-gray-900/95 to-black/95 backdrop-blur-sm text-gray-300 pt-12 pb-6 mt-16 border-t border-white/10">
      {/* Animated gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg rotate-45 shadow-lg"></div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                NeoMarket
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium quality products with futuristic design. Elevate your
              style with our curated collection.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-cyan-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-cyan-400 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 relative inline-block">
              Contact
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-cyan-500 rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-cyan-400 mt-0.5 flex-shrink-0" />
                <span> mdanapalle, India </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-cyan-400 flex-shrink-0" />
                <a
                  href="tel:+12345678900"
                  className="hover:text-cyan-400 transition-colors"
                >
                  +6301372060
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-400 flex-shrink-0" />
                <a
                  href="mailto:hello@neomarket.com"
                  className="hover:text-cyan-400 transition-colors"
                >
                  hello@neomarket.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 relative inline-block">
              Newsletter
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-cyan-500 rounded-full"></span>
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              Get 10% off your first order
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 outline-none text-white text-sm transition-all duration-300 focus:ring-1 focus:ring-cyan-400"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg transition-all duration-300 hover:shadow-[0_0_12px_#00ffff] hover:scale-[1.02] text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-3">
          <p>
            &copy; {new Date().getFullYear()} NeoMarket. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="hover:text-cyan-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button - improved visibility */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-cyan-500/90 hover:bg-cyan-500 text-white p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_#00ffff] z-50"
        aria-label="Scroll to top"
      >
        <FaArrowUp size={14} />
      </button>
    </footer>
  );
};

export default Footer;
