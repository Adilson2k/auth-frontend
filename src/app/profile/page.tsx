'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Mail, Phone, Calendar, User as UserIcon } from 'lucide-react';
import { Avatar } from '@/app/components/ui/Avatar';
import { Button } from '@/app/components/ui/Button';
import AuthGuard from '@/app/components/AuthGuard';
import { useAuthStore } from '@/app/lib/store';
import { authService } from '@/app/lib/auth';

function ProfileContent() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [bio, setBio] = useState('Olá! Bem-vindo ao meu perfil. 👋');

  const handleLogout = () => {
    authService.logout();
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR');
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100">
      {/* Header com gradiente */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-48 relative">
        <div className="absolute inset-0 bg-black opacity-10"></div>
      </div>

      {/* Container Principal */}
      <div className="max-w-4xl mx-auto px-4 -mt-32 pb-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-fadeIn">
          {/* Perfil Header */}
          <div className="p-8 text-center">
            <div className="flex justify-center -mt-20 mb-4">
              <div className="relative">
                <Avatar size="xl" src={user.avatar} alt={user.nome} />
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {user.nome}
            </h1>
            <p className="text-gray-600 mb-4">{user.email}</p>
            
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              <Calendar size={16} />
              Membro desde {formatDate(user.createdAt)}
            </div>
          </div>

          {/* Bio */}
          <div className="px-8 pb-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <UserIcon size={18} />
                Sobre
              </h3>
              <p className="text-gray-700">{bio}</p>
            </div>
          </div>

          {/* Informações */}
          <div className="px-8 pb-6">
            <h3 className="font-semibold text-gray-800 mb-4">Informações</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Mail size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{user.email}</p>
                </div>
              </div>

               <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Phone size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Telefone</p>
                  <p className="font-medium text-gray-900">+244 {user.telefone}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Calendar size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Data de Nascimento</p>
                  <p className="font-medium text-gray-900">
                    {formatDate(user.dNasc)} ({calculateAge(user.dNasc)} anos)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                  <UserIcon size={20} className="text-pink-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Gênero</p>
                  <p className="font-medium text-gray-900">{user.genero}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="px-8 pb-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 text-white text-center">
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm opacity-90">Projetos</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 text-white text-center">
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm opacity-90">Seguidores</p>
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-4 text-white text-center">
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm opacity-90">Seguindo</p>
              </div>
            </div>
          </div>

          {/* Botão Logout */}
          <div className="px-8 pb-8">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center gap-2"
            >
              <LogOut size={20} />
              Sair da conta
            </Button>
          </div>

          {/* Footer do Card */}
          <div className="bg-gray-50 px-8 py-4 text-center text-sm text-gray-600">
            <p>Última atualização: {formatDate(user.updatedAt)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}