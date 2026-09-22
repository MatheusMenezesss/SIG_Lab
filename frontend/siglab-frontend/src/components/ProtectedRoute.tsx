import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  roleRequerida?: 'ADMIN' | 'USER';
}

export const ProtectedRoute = ({ roleRequerida }: ProtectedRouteProps) => {
  const { signed, usuario } = useAuth();

  // Se não estiver logado, manda pro login
  if (!signed) {
    return <Navigate to="/login" replace />;
  }

  // Se a rota exige uma role específica e o usuário não tem, manda pro dashboard dele
  if (roleRequerida && usuario?.role !== roleRequerida) {
    return <Navigate to={usuario?.role === 'ADMIN' ? '/admin' : '/dashboard'} replace />;
  }

  // Se passou em tudo, renderiza a página filha
  return <Outlet />;
};