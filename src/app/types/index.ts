export interface User {
  _id: string;
  nome: string;
  email: string;
  genero: 'Masculino' | 'Feminino';
  telefone: string;
  dNasc: string;
  bio?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    nome: string;
    email: string;
    genero: string;
    telefone: string;
    dNasc: string;
    token: string;
  };
}


export interface RegisterData {
  nome: string;
  email: string;
  password: string;
  genero: 'Masculino' | 'Feminino';
  telefone: string;
  dNasc: string;
}

export interface LoginData {
  email: string;
  password: string;
}