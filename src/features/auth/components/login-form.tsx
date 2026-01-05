import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { login } from '../api/login';
import { useAuthStore } from '../store/auth-store';
import { useNavigate } from 'react-router-dom';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAuth(data.user);
      navigate('/dashboard');
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border-t-4 border-secondary">
      <div className="flex justify-center mb-6">
        <div className="text-primary text-3xl font-bold italic">
          SANCO
          <span className="text-secondary block text-xs not-italic font-normal uppercase tracking-widest text-center">
            Environmental Services
          </span>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-primary mb-6 text-center">Admin Portal Login</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            {...register('email')}
            type="email"
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
            placeholder="admin@sanco.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            {...register('password')}
            type="password"
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
            placeholder="••••••••"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {loginMutation.isError && (
          <p className="text-red-500 text-sm text-center">{(loginMutation.error as Error).message}</p>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-full bg-primary hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded transition duration-200 disabled:opacity-50"
        >
          {loginMutation.isPending ? 'Logging in...' : 'Sign In'}
        </button>
        
        <div className="text-center mt-4">
          <a href="#" className="text-sm text-primary hover:text-secondary transition">
            Forgot Password?
          </a>
        </div>
      </form>
    </div>
  );
};

