import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  // Get token from localStorage
  const token = localStorage.getItem("token");
  
  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    // Try to parse the token to check role
    // Note: For production, you should verify the token on the server
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user || user.role !== "admin") {
      return <Navigate to="/login" />;
    }

    return children;
  } catch (error) {
    console.error("Error checking admin role:", error);
    return <Navigate to="/login" />;
  }
};

export default AdminRoute;