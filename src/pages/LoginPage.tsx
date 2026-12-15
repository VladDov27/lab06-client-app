import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { SeoHead } from '../components/SeoHead';

export default function LoginPage() {
  const [name, setName] = useState('Олена Ковальчук');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim());
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <SeoHead title="Вхід | Лабораторна робота 06" description="Авторизація в системі." />
      <h1 className="text-xl font-bold text-white mb-4">Вхід у систему</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1.5">Ім'я користувача</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium"
        >
          Увійти
        </button>
      </form>
    </div>
  );
}
