import React, { useState } from 'react';
import { authService } from '../services/authService';

type ModalState = 'login' | 'register' | null;

export const LandingPage = () => {
  const [activeModal, setActiveModal] = useState<ModalState>(null);

  const closeModal = () => setActiveModal(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErro(null);
    try {
      // 1. Faz a requisição de login para a API
      const dadosAuth = await authService.login(loginData);

      // 2. Salva no contexto e no localStorage
      login(dadosAuth);

      // 3. Fecha o modal
      closeModal();

      // 4. Redireciona com base na role do usuário (Regra de Negócio do MVP)
      if (dadosAuth.usuario.role === 'ADMIN') {
        navigate('/admin/usuarios');
      } else {
        navigate('/dashboard');
      }
    } catch (err: any) {
      setErro(err.response?.data?.message || 'E-mail ou senha inválidos.');
    } finally {
      setLoading(false);
    }
  };
  // Aqui você implementará as chamadas reais para a API posteriormente
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit Login");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit Register");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center relative px-4">
      {/* Conteúdo Principal */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">SIG_Lab</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
          Sistema Integrado de Gerenciamento de Laboratórios. Controle equipamentos, 
          aprove solicitações e otimize a rotina do seu espaço.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setActiveModal('login')}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
          >
            Entrar
          </button>
          <button
            onClick={() => setActiveModal('register')}
            className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition shadow-sm"
          >
            Criar Conta
          </button>
        </div>
      </div>

      {/* Fundo Escuro (Overlay) e Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          
          {/* Caixa do Modal */}
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in-up">
            
            {/* Botão Fechar (X) */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
              aria-label="Fechar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                {activeModal === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta'}
              </h2>

              <form 
                onSubmit={activeModal === 'login' ? handleLoginSubmit : handleRegisterSubmit} 
                className="space-y-4"
              >
                {/* Campo Nome (Apenas no Cadastro) */}
                {activeModal === 'register' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
                    <input 
                      type="text" 
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                      placeholder="João da Silva" 
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                  <input 
                    type="email" 
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                    placeholder="seu@email.com" 
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                  <input 
                    type="password" 
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                    placeholder="••••••••" 
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition mt-6"
                >
                  {activeModal === 'login' ? 'Acessar Plataforma' : 'Finalizar Cadastro'}
                </button>
              </form>

              {/* Alternador de Modais */}
              <div className="mt-6 text-center text-sm text-gray-600">
                {activeModal === 'login' ? (
                  <p>
                    Ainda não tem acesso?{' '}
                    <button onClick={() => setActiveModal('register')} className="text-blue-600 hover:underline font-semibold">
                      Cadastre-se
                    </button>
                  </p>
                ) : (
                  <p>
                    Já possui uma conta?{' '}
                    <button onClick={() => setActiveModal('login')} className="text-blue-600 hover:underline font-semibold">
                      Faça login
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};