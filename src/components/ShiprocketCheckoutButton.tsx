import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useSelector } from "react-redux";
import { selectUser } from "../redux/slices/authSlice";
import { useShiprocketScript } from "../hooks/useShiprocketScript";
import { Skull } from "lucide-react";

declare global {
  interface Window {
    HeadlessCheckout: {
      addToCart: (event: Event, token: string) => void;
    };
  }
}

export default function ShiprocketCheckoutButton() {
  const { state } = useCart();
  const user = useSelector(selectUser);
  const isReady = useShiprocketScript();
  const [loading, setLoading] = useState(false);

  const handleShiprocketCheckout = async (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (!user) {
      alert("Please sign in to continue");
      return;
    }

    if (!isReady) {
      alert("Shiprocket checkout is still loading");
      return;
    }

    /**
     * ✅ Backend expects:
     * items: [{ id, quantity }]
     * id = Shiprocket variant_id
     */

    console.log("Cart state:", state.items);
    const items = state.items.map((item) => ({
      id: String(item.variantId), // ✅ Shiprocket variant_id
      quantity: item.quantity,
      price : item.price,
      sku : item.sku,
      name : item.name,
      productId : item.productId,
      productImage : item.image,
    }));

    if (items.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const redirectUrl = `${window.location.origin}/order/success?userId=${user._id}`;

    setLoading(true);
    const token = localStorage.getItem('token');
    // const BASE_URL = 'https://oyster-app-u5rld.ondigitalocean.app/api';
    const BASE_URL = 'http://localhost:1209/api';

    try {
      const res = await fetch(`${BASE_URL}/shiprocket/checkout/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json","Authorization": `Bearer ${token}` },
        body: JSON.stringify({ items, redirectUrl }),
      });

      const data = await res.json();
      console.log("Checkout response:", data);
      setLoading(false);

      if (!data?.result?.result?.token) {
        console.error("Invalid checkout response:", data);
        alert("Failed to start Shiprocket checkout");
        return;
      }

      // 🚀 Launch Shiprocket Headless Checkout
      window.HeadlessCheckout.addToCart(
        event.nativeEvent,
        data.result.result.token
      );
    } catch (err) {
      setLoading(false);
      console.error("Checkout error:", err);
      alert("Checkout failed. Please try again.");
    }
  };

  return (
    <button
      onClick={handleShiprocketCheckout}
      disabled={loading || !isReady}
      className="w-full bg-gradient-to-r from-success to-accent text-white py-4 rounded-2xl font-bold text-lg"
    >
      {loading ? "Starting Checkout..." : "Checkout with Shiprocket 🚀"}
    </button>
  );
}
