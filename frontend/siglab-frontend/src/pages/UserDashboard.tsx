import { useAuth } from '../contexts/AuthContext';

export const UserDashboard = () => {
  const { usuario, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Barra Superior / Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-bold text-blue-900">SIGLab - Painel do Usuário</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              Olá, <strong className="text-gray-900">{usuario?.nome}</strong> ({usuario?.role})
            </span>
            <button
              onClick={logout}
              className="bg-red-50 text-red-600 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-red-100 transition"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Bem-vindo ao Sistema!</h2>
          <p className="text-gray-600 mb-6">
            Aqui você poderá consultar equipamentos disponíveis no laboratório e gerenciar as suas solicitações de empréstimo[cite: 1, 2].
          </p>

          {/* Atalhos rápidos para as próximas funcionalidades */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-blue-100 bg-blue-50 p-5 rounded-lg">
              <h3 className="font-semibold text-blue-900 text-lg mb-2">Equipamentos</h3>
              <p className="text-sm text-blue-700 mb-4">Consulte o catálogo de itens e verifique a disponibilidade em tempo real[cite: 1, 2].</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition">
                Ver Equipamentos
              </button>
            </div>

            <div className="border border-green-100 bg-green-50 p-5 rounded-lg">
              <h3 className="font-semibold text-green-900 text-lg mb-2">Minhas Solicitações</h3>
              <p className="text-sm text-green-700 mb-4">Acompanhe o status dos seus pedidos pendentes, aprovados ou rejeitados[cite: 1, 2].</p>
              <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition">
                Ver Solicitações
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};