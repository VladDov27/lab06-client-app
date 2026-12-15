import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="text-center py-16 space-y-4">
      <h1 className="text-4xl font-bold text-white">404</h1>
      <p className="text-slate-400">Сторінку не знайдено</p>
      <Link to="/" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-sm">
        На головну
      </Link>
    </div>
  );
}
