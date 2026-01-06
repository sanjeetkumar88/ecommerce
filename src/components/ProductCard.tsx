import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, index }) => {
  const navigate = useNavigate();

  /* ---------------- SAFE DATA ---------------- */

  const variant = product?.variants?.[0];

  const imageSrc =
    variant?.image?.src ||
    product?.image?.src ||
    "";

  const price = variant?.price || 0;
  const comparePrice = variant?.compare_at_price;

  /* ---------------- ANIMATION ---------------- */

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.08,
        duration: 0.5,
        type: "spring",
        stiffness: 120,
      },
    },
  };

  /* ---------------- HANDLERS ---------------- */

  const goToProduct = () => {
    navigate(`/product/${product.id}`);
  };

  /* ---------------- JSX ---------------- */

  return (
    <motion.div
      className="group bg-pink-50 rounded-2xl p-4 shadow-sm hover:shadow-lg transition"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
    >
      {/* IMAGE */}
      <div
        className="relative h-72 rounded-xl overflow-hidden cursor-pointer bg-white"
        onClick={goToProduct}
      >
        {imageSrc ? (
          <motion.img
            src={imageSrc}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        {/* HOVER ACTION (VIEW ONLY) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
          <button
            className="p-3 bg-white rounded-full hover:scale-110 transition"
            onClick={(e) => {
              e.stopPropagation();
              goToProduct();
            }}
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* DETAILS */}
      <div className="mt-4 space-y-2">
        {product.product_type && (
          <span className="inline-block text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
            {product.product_type}
          </span>
        )}

        <h3
          className="font-bold text-lg cursor-pointer hover:text-primary transition line-clamp-2"
          onClick={goToProduct}
        >
          {product.title}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-pink-500">
            ₹{price}
          </span>

          {comparePrice && (
            <span className="line-through text-sm text-gray-400">
              ₹{comparePrice}
            </span>
          )}
        </div>

        {/* VIEW PRODUCT CTA */}
        <button
          onClick={goToProduct}
          className="w-full mt-3 py-2 rounded-lg border border-primary text-primary font-medium hover:bg-primary hover:text-white transition"
        >
          View Product
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
