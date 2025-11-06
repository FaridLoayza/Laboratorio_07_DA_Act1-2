import { useNavigate, useLocation } from 'react-router-dom';
import { login } from '../auth';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Obtenemos la ruta anterior (si el usuario fue redirigido aquí)
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = () => {
    login(() => {
      // Redirige al dashboard o a la página original
      navigate(from, { replace: true });
    });
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Iniciar Sesión</h2>
      <p>Debes iniciar sesión para acceder a esta página.</p>
      <button onClick={handleLogin}>Iniciar Sesión</button>
    </div>
  );
};
