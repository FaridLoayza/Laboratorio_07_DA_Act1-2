import { Navigate, useLocation } from 'react-router-dom';
import { checkAuth } from '../auth';

export const ProtectedRoute = ({ children }) => {
  const location = useLocation();

  if (!checkAuth()) {
    // Si no está autenticado, redirige a /login y guarda la ruta original
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Si está autenticado, muestra el contenido
  return children;
};
