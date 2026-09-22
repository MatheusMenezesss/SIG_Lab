import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { UsuariosPage } from './pages/UsuariosPage';

import { UserDashboard } from './pages/UserDashboard';

// Dashboard provisório
const UserDashboard = () => <div className="p-10 text-xl">Dashboard do Usuário</div>;

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Rota Pública Inicial (Substitui o /login solto) */}
          <Route path="/" element={<LandingPage />} />

          {/* Rotas Protegidas - Usuários */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<UserDashboard />} />
          </Route>

          {/* Rotas Protegidas - ADMIN */}
          <Route element={<ProtectedRoute roleRequerida="ADMIN" />}>
            <Route path="/admin/usuarios" element={<UsuariosPage />} />
          </Route>

          {/* Fallback - Redireciona qualquer coisa não encontrada para a home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}