import { useState } from 'react';
import { Tab, TabGroup, TabList, TabPanel, TabPanels, Combobox, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import { useNotificationStore } from '../stores/useNotificationStore';
import { SeoHead } from '../components/SeoHead';

const MODULES = [
  'Socket.io Real-time сповіщення',
  'Drag & Drop сортування завдань',
  'Recharts інтерактивна аналітика',
  'PWA Service Worker та офлайн-кеш'
];

export default function HomePage() {
  const addNotification = useNotificationStore((state) => state.addNotification);
  const [selectedModule, setSelectedModule] = useState(MODULES[0]);
  const [query, setQuery] = useState('');

  const filteredModules =
    query === ''
      ? MODULES
      : MODULES.filter((m) => m.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-8">
      <SeoHead
        title="Клієнтський застосунок | Лабораторна робота 06"
        description="Головна сторінка клієнтського застосунку лабораторної роботи 06."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Лабораторна робота 06</h1>
          <p className="text-slate-400 mt-1">
            Real-time WebSocket, розширені UI-компоненти, оптимізація продуктивності та PWA
          </p>
        </div>

        <button
          onClick={() =>
            addNotification('Тестове сповіщення', 'Подія успішно додана до центру сповіщень')
          }
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors self-start"
        >
          Надіслати тест-сповіщення
        </button>
      </div>

      <div className="max-w-md">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Швидкий пошук модуля:
        </label>
        <Combobox value={selectedModule} onChange={(val) => val && setSelectedModule(val)}>
          <div className="relative">
            <ComboboxInput
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              displayValue={(item: string) => item}
              onChange={(event) => setQuery(event.target.value)}
            />
            <ComboboxOptions className="absolute mt-1 w-full rounded-xl border border-slate-800 bg-slate-900 py-1 shadow-xl z-20">
              {filteredModules.map((mod) => (
                <ComboboxOption
                  key={mod}
                  value={mod}
                  className="cursor-pointer px-4 py-2 text-sm text-slate-200 data-[focus]:bg-blue-600 data-[focus]:text-white"
                >
                  {mod}
                </ComboboxOption>
              ))}
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>

      <TabGroup>
        <TabList className="flex gap-2">
          <Tab className="px-4 py-2 rounded-xl text-sm font-medium data-[selected]:bg-blue-600 data-[selected]:text-white text-slate-300 hover:bg-slate-800 outline-none">
            Огляд архітектури
          </Tab>
          <Tab className="px-4 py-2 rounded-xl text-sm font-medium data-[selected]:bg-blue-600 data-[selected]:text-white text-slate-300 hover:bg-slate-800 outline-none">
            Статус розгортання
          </Tab>
        </TabList>
        <TabPanels className="mt-4">
          <TabPanel className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-300">
            Обраний модуль: <strong className="text-white">{selectedModule}</strong>. Усі сторінки
            підключені через React.lazy, а API-кешування керується через TanStack Query.
          </TabPanel>
          <TabPanel className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-sm text-slate-300">
            Проєкт готовий до збірки Vite (`npm run build`), містить налаштування PWA Manifest,
            Workbox Service Worker, SEO sitemap та CI/CD конвеєр GitHub Actions.
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}
