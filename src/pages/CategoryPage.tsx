import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Grid, List } from "lucide-react";

import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../APi/api";

const ITEMS_PER_PAGE = 12;

const CategoryPage = () => {
  const { category } = useParams();

  const [products, setProducts] = useState<any[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  /* ---------------- FETCH PRODUCTS ---------------- */
  const fetchProducts = async (page = 1) => {
    try {
      setLoading(true);
      setError("");

      const res = await getAllProducts({
        page,
        limit: ITEMS_PER_PAGE,
        category: category?.toLowerCase() !== "all" ? category : undefined,
      });

      const data = res?.data;
      setProducts(data?.products || []);
      setTotalProducts(data?.total || 0);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    fetchProducts(1);
  }, [category]);

  const totalPages = Math.ceil(totalProducts / ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    fetchProducts(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-bold mb-6 capitalize">
        {category && category.toLowerCase() !== "all"
          ? category.replace("-", " ")
          : "All Products"}
      </h1>

      {loading ? (
        <p className="text-center">Loading products…</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-center text-muted-foreground">No products found</p>
      ) : (
        <>
          {/* CONTROLS */}
          <div className="flex justify-between items-center mb-8">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-md p-2 bg-card"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
            </select>

            <div className="flex space-x-4">
              <Grid
                size={24}
                className={`cursor-pointer ${viewMode === "grid" ? "text-primary" : ""}`}
                onClick={() => setViewMode("grid")}
              />
              <List
                size={24}
                className={`cursor-pointer ${viewMode === "list" ? "text-primary" : ""}`}
                onClick={() => setViewMode("list")}
              />
            </div>
          </div>

          {/* PRODUCTS */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col space-y-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} viewMode="list" />
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-1 border rounded ${
                    page === currentPage ? "bg-primary text-white" : ""
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </motion.section>
  );
};

export default CategoryPage;
