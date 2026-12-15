import { useEffect, useRef } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { FeedEvent } from '../types';

async function fetchFeedPage({ pageParam = 1 }): Promise<{ items: FeedEvent[]; nextPage?: number }> {
  await new Promise((r) => setTimeout(r, 250));
  const items: FeedEvent[] = Array.from({ length: 5 }, (_, idx) => {
    const num = (pageParam - 1) * 5 + idx + 1;
    return {
      id: `event-${num}`,
      title: `Подія журналу #${num} — синхронізація клієнтського стану`,
      timestamp: new Date(Date.now() - num * 60000).toLocaleTimeString('uk-UA')
    };
  });
  return {
    items,
    nextPage: pageParam < 4 ? pageParam + 1 : undefined
  };
}

export function InfiniteFeed() {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['activity-feed'],
    queryFn: fetchFeedPage,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage
  });

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allItems = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Журнал подій (Infinite Scroll)</h2>
      <div className="space-y-2.5">
        {allItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/50 text-sm"
          >
            <span className="text-slate-200">{item.title}</span>
            <span className="text-xs text-slate-500">{item.timestamp}</span>
          </div>
        ))}
      </div>
      <div ref={sentinelRef} className="h-8 flex items-center justify-center mt-3 text-xs text-slate-400">
        {isFetchingNextPage
          ? 'Завантаження наступних подій...'
          : hasNextPage
            ? 'Прокрутіть нижче для підвантаження'
            : 'Усі події завантажено'}
      </div>
    </div>
  );
}
