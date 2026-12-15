import { SeoHead } from '../components/SeoHead';

export default function AboutPage() {
  return (
    <div className="space-y-4 max-w-3xl">
      <SeoHead
        title="Про проєкт | Лабораторна робота 06"
        description="Архітектура та технологічний стек клієнтського застосунку."
      />
      <h1 className="text-2xl font-bold text-white">Про проєкт</h1>
      <p className="text-slate-300 text-sm leading-relaxed">
        Клієнтський застосунок розроблено в межах лабораторної роботи №6. Використано React 19,
        TypeScript, Tailwind CSS v4, Zustand, TanStack Query, Socket.io-client, Recharts, dnd-kit,
        Tiptap, react-easy-crop та vite-plugin-pwa.
      </p>
    </div>
  );
}
