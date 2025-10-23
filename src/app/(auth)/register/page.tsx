'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { authService } from '@/app/lib/auth';
import { RegisterData } from '@/app/types';

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<RegisterData>();

  const handleNextStep = async () => {
    let isValid = false;
    
    if (step === 1) {
      isValid = await trigger(['nome', 'email']);
    } else if (step === 2) {
      isValid = await trigger(['password']);
    }
    
    if (isValid) {
      setStep(step + 1);
    }
  };

  const onSubmit = async (data: RegisterData) => {
    setIsLoading(true);
    setError('');

    try {
      await authService.register(data);
      router.push('/profile');
    } catch (err) {
      if (err && typeof err === 'object' && 'response' in err) {
        const error = err as { response?: { data?: { message?: string } } };
        setError(error.response?.data?.message || 'Erro ao criar conta');
      } else {
        setError('Erro ao criar conta');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="max-w-md w-full space-y-8 animate-fadeIn">
        {/* Logo e Título */}
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-white">A</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Criar conta</h2>
          <p className="mt-2 text-sm text-gray-600">
            Preencha os dados para continuar
          </p>
        </div>

        {/* Indicador de Passos */}
        <div className="flex justify-center space-x-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-16 rounded-full transition-all ${
                s <= step ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Formulário */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Passo 1: Nome e Email */}
            {step === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <Input
                  label="Nome completo"
                  type="text"
                  placeholder="João Silva"
                  {...register('nome', {
                    required: 'Nome é obrigatório',
                    minLength: {
                      value: 3,
                      message: 'Nome deve ter no mínimo 3 caracteres',
                    },
                  })}
                  error={errors.nome?.message}
                />

                <Input
                  label="Email"
                  type="email"
                  placeholder="seu@email.com"
                  {...register('email', {
                    required: 'Email é obrigatório',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email inválido',
                    },
                  })}
                  error={errors.email?.message}
                />

                <Button
                  type="button"
                  onClick={handleNextStep}
                  variant="primary"
                  className="w-full"
                >
                  Próximo
                </Button>
              </div>
            )}

            {/* Passo 2: Senha */}
            {step === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <Input
                  label="Senha"
                  type="password"
                  placeholder="••••••••"
                  {...register('password', {
                    required: 'Senha é obrigatória',
                    minLength: {
                      value: 6,
                      message: 'Senha deve ter no mínimo 6 caracteres',
                    },
                  })}
                  error={errors.password?.message}
                />

                <div className="text-sm text-gray-600 space-y-1">
                  <p>Use 6 caracteres ou mais com uma combinação de:</p>
                  <ul className="list-disc list-inside ml-2">
                    <li>Letras e números</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1"
                  >
                    Voltar
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    variant="primary"
                    className="flex-1"
                  >
                    Próximo
                  </Button>
                </div>
              </div>
            )}

            {/* Passo 3: Dados Pessoais */}
            {step === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gênero
                    </label>
                    <select
                      {...register('genero', { required: 'Gênero é obrigatório' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Selecione</option>
                      <option value="Masculino">Masculino</option>
                      <option value="Feminino">Feminino</option>
                      <option value="Outro">Outro</option>
                    </select>
                    {errors.genero && (
                      <p className="mt-1 text-sm text-red-600">{errors.genero.message}</p>
                    )}
                  </div>

                  <Input
                    label="Data de Nascimento"
                    type="date"
                    {...register('dNasc', { required: 'Data é obrigatória' })}
                    error={errors.dNasc?.message}
                  />
                </div>

                <Input
                  label="Telefone"
                  type="tel"
                  placeholder="923456789"
                  {...register('telefone', {
                    required: 'Telefone é obrigatório',
                    pattern: {
                      value: /^[0-9]{9,15}$/,
                      message: 'Telefone inválido (apenas números)',
                    },
                  })}
                  error={errors.telefone?.message}
                />

                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="flex-1"
                  >
                    Voltar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={isLoading}
                    className="flex-1"
                  >
                    Criar conta
                  </Button>
                </div>
              </div>
            )}
          </form>

          {step === 1 && (
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Já tem uma conta?{' '}
                <Link
                  href="/login"
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  Fazer login
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}