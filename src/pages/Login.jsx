import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../api/axios';
import Logo from '../components/Logo';

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const { error: toastError, success: toastSuccess } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/satellites';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toastSuccess('Login realizado com sucesso!');
      navigate(from, { replace: true });
    } catch (err) {
      toastError(getErrorMessage(err) || 'Falha no login. Verifique suas credenciais.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative spx-hero-bg">
      <div className="spx-hero-overlay absolute inset-0 z-0" />
      <div className="spx-stars z-[1]" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="mb-12 text-center">
          <Logo size={48} className="mx-auto mb-6" />
          <h1 className="spx-display text-4xl md:text-5xl font-bold text-white">Orbital</h1>
          <p className="spx-display text-sm text-zinc-500 mt-2">Control System</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-sm spx-panel p-8 md:p-10">
          <p className="spx-section-title text-center mb-8">Autenticação</p>

          <div className="space-y-6">
            <div>
              <label htmlFor="email" className="spx-label">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="usuario@exemplo.com"
                className="spx-input"
              />
            </div>

            <div>
              <label htmlFor="password" className="spx-label">Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="spx-input"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || loading}
            className="spx-btn-primary w-full mt-10"
          >
            {submitting ? 'Autenticando...' : 'Entrar'}
          </button>
        </form>

        <p className="spx-display text-[10px] text-zinc-600 mt-10 tracking-widest">
          Rastreamento orbital · Órbita terrestre
        </p>
      </div>
    </div>
  );
}
