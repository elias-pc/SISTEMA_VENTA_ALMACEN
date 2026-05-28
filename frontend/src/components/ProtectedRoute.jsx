import { Navigate } from 'react-router-dom';

const hasToken = () => {
  return Boolean(localStorage.getItem('token'));
};

const ProtectedRoute = ({ children }) => {
  if (!hasToken()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
