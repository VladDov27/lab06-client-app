import { lazy, Suspense } from 'react';
import { SeoHead } from '../components/SeoHead';
import { AnalyticsChart } from '../components/AnalyticsChart';
import { SortableTaskList } from '../components/SortableTaskList';
import { DatePickerWidget } from '../components/DatePickerWidget';
import { AvatarCropper } from '../components/AvatarCropper';
import { InfiniteFeed } from '../components/InfiniteFeed';

const RichTextEditor = lazy(() =>
  import('../components/RichTextEditor').then((m) => ({ default: m.RichTextEditor }))
);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SeoHead
        title="Дашборд | Лабораторна робота 06"
        description="Аналітика, Drag & Drop завдання, календар та редактор нотаток."
      />
      <h1 className="text-2xl font-bold text-white">Панель керування (Dashboard)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart />
        <SortableTaskList />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DatePickerWidget />
        <AvatarCropper />
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-400">
            Завантаження редактора нотаток...
          </div>
        }
      >
        <RichTextEditor />
      </Suspense>

      <InfiniteFeed />
    </div>
  );
}
