import { useSearchParams } from "react-router-dom";

const OrderSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId"); // Get the logged-in user's ID
  const redirectUUID = searchParams.get("attributes[fastrr_redirect_uuid]"); // Optional, Shiprocket info

  return (
    <div>
      <h1>Order Success</h1>
      <p>User ID: {userId}</p>
      <p>Redirect UUID (optional): {redirectUUID}</p>
    </div>
  );
};
export default OrderSuccess;