export type PerfilUsuario = 'USER' | 'ADMIN';


export interface AuthResponse {
    token: string;
    usuario: Usuario;
  }

export interface CriarUsuarioDTO {
    nome: string;
    email: string;
    senha: string;
    perfil: 'USER' | 'ADMIN';
}

export interface Usuario {
    id: string;
    nome: string;
    email: string;
    perfil: PerfilUsuario;
    ativo: boolean;
}