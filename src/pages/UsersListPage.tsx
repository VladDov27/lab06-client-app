import { useState } from 'react';
import { SeoHead } from '../components/SeoHead';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { UserItem } from '../types';

const INITIAL_USERS: UserItem[] = [
  { id: '1', name: 'Олена Ковальчук', email: 'olena@example.com', online: true },
  { id: '2', name: 'Максим Бондаренко', email: 'maksym@example.com', online: false },
  { id: '3', name: 'Ірина Мельник', email: 'iryna@example.com', online: true },
  { id: '4', name: 'Тарас Шевченко', email: 'taras@example.com', online: false }
];

export default function UsersListPage() {
  const [users, setUsers] = useState<UserItem[]>(INITIAL_USERS);
  const [userToDelete, setUserToDelete] = useState<UserItem | null>(null);

  const handleDelete = () => {
    if (!userToDelete) return;
    setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
    setUserToDelete(null);
  };

  return (
    <div className="space-y-6">
      <SeoHead
        title="Користувачі | Лабораторна робота 06"
        description="Список користувачів системи зі статусами в реальному часі."
      />
      <h1 className="text-2xl font-bold text-white">Користувачі системи</h1>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <th className="py-3.5 px-5">Ім'я</th>
              <th className="py-3.5 px-5">Email</th>
              <th className="py-3.5 px-5">Статус (Real-time)</th>
              <th className="py-3.5 px-5 text-right">Дії</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-800/40">
                <td className="py-3.5 px-5 font-medium text-white">{user.name}</td>
                <td className="py-3.5 px-5 text-slate-300">{user.email}</td>
                <td className="py-3.5 px-5">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-medium ${
                      user.online ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        user.online ? 'bg-emerald-400' : 'bg-slate-500'
                      }`}
                    />
                    {user.online ? 'Онлайн' : 'Офлайн'}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    onClick={() => setUserToDelete(user)}
                    className="px-3 py-1.5 rounded-lg bg-red-600/90 hover:bg-red-500 text-white text-xs font-medium"
                  >
                    Видалити
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={Boolean(userToDelete)}
        title="Видалити користувача?"
        description={`Ви впевнені, що хочете видалити користувача ${userToDelete?.name ?? ''}?`}
        onConfirm={handleDelete}
        onClose={() => setUserToDelete(null)}
      />
    </div>
  );
}
