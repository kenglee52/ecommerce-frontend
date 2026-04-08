import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const userID = localStorage.getItem("userID");

  if (!userID) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;