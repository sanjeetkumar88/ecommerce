// pages/ProductDetail.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  Shield,
  Truck,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { toast } from "../hooks/use-toast";
import { getProductsId } from "../APi/api";

const FALLBACK_IMAGE =
  "https://via.placeholder.com/600x600?text=No+Image";

const COLOR_MAP = {
  red: "#ef4444",
  blue: "#3b82f6",
  green: "#10b981",
  yellow: "#facc15",
  black: "#000000",
  white: "#ffffff",
  pink: "#ec4899",
  purple: "#a855f7",
  orange: "#fb923c",
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getProductsId(id);
        const data = res.product ?? res;
        setProduct(data);
        setSelectedVariant(data.variants?.[0] || null);
      } catch {
        toast({ title: "Product not found", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const images = useMemo(() => {
    if (selectedVariant?.images?.length) return selectedVariant.images;
    if (product?.images?.length) return product.images;
    return [{ imageUrl: FALLBACK_IMAGE }];
  }, [product, selectedVariant]);

  const price =
    selectedVariant?.salePrice ??
    selectedVariant?.price ??
    product?.salePrice ??
    product?.price;

  const outOfStock = selectedVariant?.stockQuantity <= 0;

  const handleAddToCart = () => {
    if (!selectedVariant) return;

    addItem({
      id: selectedVariant._id,
      productId: product.shiprocketProductId,
      name: product.name,
      price,
      image: images[selectedImage]?.imageUrl,
      variantId: selectedVariant.shiprocketVariantId,
      variantName: selectedVariant.variantName,
      sku: selectedVariant.sku,
    });

    toast({
      title: "Added to cart 🛒",
      description: `${product.name} (${selectedVariant.variantName})`,
    });

    openCart();
  };

  if (loading)
    return (
      <div className="min-h-screen grid place-items-center">
        Loading product…
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen grid place-items-center">
        Product not found
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* IMAGE SECTION */}
          <div>
            <div className="relative group bg-white rounded-3xl p-4 sm:p-6 shadow-sm overflow-hidden">
              <motion.img
                src={images[selectedImage]?.imageUrl}
                alt={product.name}
                onClick={() => setIsModalOpen(true)}
                className="w-full h-[300px] sm:h-[420px] object-contain cursor-zoom-in transition-transform duration-500 group-hover:scale-110"
              />

              <span className="absolute bottom-4 right-4 text-xs bg-black/60 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                Hover to zoom
              </span>
            </div>

            <div className="flex gap-3 mt-4 justify-center overflow-x-auto">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img.imageUrl}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl cursor-pointer border-2 transition ${
                    selectedImage === i
                      ? "border-primary scale-105"
                      : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* INFO SECTION */}
          <div className="space-y-6">
            <span className="inline-block text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
              {product.categoryId || "General"}
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {product.name}
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {product.shortDescription}
            </p>

            {/* PRICE */}
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-primary">
                ₹{price}
              </span>

              {selectedVariant?.salePrice && (
                <span className="text-sm line-through text-muted-foreground">
                  ₹{selectedVariant.price}
                </span>
              )}

              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Inclusive of all taxes
              </span>
            </div>

            {/* VARIANTS */}
            {product.variants?.length > 0 && (
              <div>
                <p className="font-semibold mb-3 text-sm">
                  Color:{" "}
                  <span className="text-primary">
                    {selectedVariant?.variantName}
                  </span>
                </p>

                <div className="flex gap-3 flex-wrap">
                  {product.variants.map((v) => (
                    <button
                      key={v._id}
                      onClick={() => {
                        setSelectedVariant(v);
                        setSelectedImage(0);
                      }}
                      className={`px-4 py-2 rounded-full text-sm border transition ${
                        selectedVariant?._id === v._id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      {v.variantName}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QTY + CART */}
            <div className="flex flex-col sm:flex-row gap-4">
              

              <motion.button
                disabled={outOfStock}
                onClick={handleAddToCart}
                whileHover={!outOfStock ? { scale: 1.05 } : {}}
                whileTap={{ scale: 0.97 }}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-semibold shadow-md ${
                  outOfStock
                    ? "bg-muted cursor-not-allowed"
                    : "bg-black text-white hover:bg-black/90"
                }`}
              >
                <ShoppingCart size={20} />
                {outOfStock ? "Out of Stock" : "Add to Cart"}
              </motion.button>
            </div>

            {/* TRUST */}
            <div className="flex gap-8 pt-6 border-t text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield size={16} /> Secure Checkout
              </div>
              <div className="flex items-center gap-2">
                <Truck size={16} /> Free Shipping
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE STICKY CART */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden bg-white border-t p-4 z-40">
        <motion.button
          disabled={outOfStock}
          onClick={handleAddToCart}
          className={`w-full py-4 rounded-xl font-semibold ${
            outOfStock ? "bg-muted" : "bg-black text-white"
          }`}
        >
          Add to Cart
        </motion.button>
      </div>

      {/* IMAGE MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setIsModalOpen(false)}
        >
          <X className="absolute top-6 right-6 text-white cursor-pointer" />

          <ChevronLeft
            className="absolute left-6 text-white cursor-pointer"
            size={32}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(
                (selectedImage - 1 + images.length) % images.length
              );
            }}
          />

          <img
            src={images[selectedImage]?.imageUrl}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />

          <ChevronRight
            className="absolute right-6 text-white cursor-pointer"
            size={32}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(
                (selectedImage + 1) % images.length
              );
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
