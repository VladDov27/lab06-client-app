import { useState } from 'react';
import { useNotificationStore } from '../stores/useNotificationStore';

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { notifications, markAllAsRead } = useNotificationStore();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    if (next && unreadCount > 0) {
      markAllAsRead();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={toggleOpen}
        aria-label="Сповіщення"
        className="relative p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-200"
      >
        <span>🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-xs flex items-center justify-center font-semibold">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800 bg-slate-900 shadow-xl overflow-hidden z-40">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Сповіщення</span>
            <button
              onClick={markAllAsRead}
              className="text-xs text-blue-400 hover:text-blue-300"
            >
              Прочитати всі
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-slate-800">
            {notifications.length === 0 ? (
              <p className="p-4 text-sm text-slate-400">Сповіщень поки немає</p>
            ) : (
              notifications.map((item) => (
                <div key={item.id} className="p-3.5 hover:bg-slate-800/50 transition-colors">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{item.message}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{item.createdAt}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
