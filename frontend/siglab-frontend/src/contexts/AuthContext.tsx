import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/axios';
import type { Usuario, AuthResponse } from '../types/usuario';

interface AuthContextData {
  usuario: Usuario | null;
  signed: boolean;
  login: (dados: AuthResponse) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    // Recupera o usuário do localStorage ao recarregar a página
    const storagedUser = localStorage.getItem('@SIGLab:usuario');
    const storagedToken = localStorage.getItem('@SIGLab:token');

    if (storagedUser && storagedToken) {
      setUsuario(JSON.parse(storagedUser));
    }
  }, []);

  const login = (dados: AuthResponse) => {
    setUsuario(dados.usuario);
    localStorage.setItem('@SIGLab:token', dados.token);
    localStorage.setItem('@SIGLab:usuario', JSON.stringify(dados.usuario));
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('@SIGLab:token');
    localStorage.removeItem('@SIGLab:usuario');
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ usuario, signed: !!usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);