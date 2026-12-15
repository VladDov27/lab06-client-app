import { usePresenceStore } from '@/stores/presenceStore';
import { useSocketEvent } from '@/hooks/useSocketEvent';

export default function OnlineStatusBadge({ userId }: { userId: string }) {
  const isOnline = usePresenceStore((state) => state.onlineUserIds.includes(userId));
  const { setOnline, setOffline, setOnlineList } = usePresenceStore.getState();

  useSocketEvent<string[]>('users:online:list', setOnlineList);
  useSocketEvent<{ userId: string }>('user:online', ({ userId: id }) => setOnline(id));
  useSocketEvent<{ userId: string }>('user:offline', ({ userId: id }) => setOffline(id));

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
      <span className={`h-2.5 w-2.5 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-gray-400'}`} />
      <span className={isOnline ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500'}>
        {isOnline ? 'Онлайн' : 'Офлайн'}
      </span>
    </span>
  );
}
