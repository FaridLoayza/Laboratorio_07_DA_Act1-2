import { useNavigate } from 'react-router-dom';
import { logout } from '../auth';

export const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(() => {
      navigate('/'); // redirige al inicio
    });
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h3>Bienvenido al Panel de Administración</h3>
      <p>Esta es una ruta protegida.</p>
      <button onClick={handleLogout}>Cerrar Sesión</button>
    </div>
  );
};
