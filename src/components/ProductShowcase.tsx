import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../APi/api.js";
import { toast } from "../hooks/use-toast";

const ProductShowcase = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getAllProducts();

       

        setProducts(res?.data?.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message || "Something went wrong");
        toast({
          title: "Error fetching products",
          description: err.message || "Failed to load products",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleShowAll = () => {
    navigate("/category/all");
  };

  /* ---------------- LOADING STATE ---------------- */
  if (isLoading) {
    return (
      <section className="py-20">
        <div className="flex justify-center items-center h-40">
          <p className="text-lg font-medium">Loading products...</p>
        </div>
      </section>
    );
  }

  /* ---------------- ERROR STATE ---------------- */
  if (error) {
    return (
      <section className="py-20">
        <div className="flex justify-center items-center h-40 text-red-500">
          <p>Error: {error}</p>
        </div>
      </section>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* -------- Header -------- */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold font-kids gradient-text mb-4"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            Featured Products ⭐
          </motion.h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hand-picked favorites that kids love and parents trust!
          </p>
        </motion.div>

        {/* -------- Product Grid -------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 15).map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>

        {/* -------- Show All Button -------- */}
        {products.length >= 12 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleShowAll}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              Show All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductShowcase;
