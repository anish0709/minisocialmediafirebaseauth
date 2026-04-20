import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  // If NOT logged in → block protected pages
  if (!currentUser && location.pathname !== "/" && location.pathname !== "/Signup") {
    return <Navigate to="/" replace />;
  }

  // If logged in → block Login & Signup pages
  if (currentUser && (location.pathname === "/" || location.pathname === "/Signup")) {
    return <Navigate to="/Home" replace />;
  }

  return children;
};

export default ProtectedRoute;