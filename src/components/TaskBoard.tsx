import { useState, type ReactNode } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { TaskItem } from '@/types';

function SortableItem({ id, children }: { id: string; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export default function TaskBoard() {
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: '1', title: 'Налаштувати Socket.io-client та сповіщення', status: 'done' },
    { id: '2', title: 'Реалізувати Drag and Drop і графіки', status: 'in_progress' },
    { id: '3', title: 'Оптимізувати збірку та розгорнути на Vercel', status: 'todo' }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-900">
      <h3 className="mb-4 text-xl font-bold">Пріоритет завдань (Drag & Drop)</h3>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {tasks.map((task) => (
              <SortableItem key={task.id} id={task.id}>
                <div className="flex cursor-move items-center justify-between rounded-lg border bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <span>{task.title}</span>
                  <span className="text-xs text-gray-500">☰ Перетягнути</span>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
