import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskItem } from '../types';

const INITIAL_TASKS: TaskItem[] = [
  { id: '1', title: 'Налаштувати Socket.io-client та сповіщення' },
  { id: '2', title: 'Реалізувати Drag and Drop і графіки' },
  { id: '3', title: 'Оптимізувати збірку та розгорнути на Vercel' }
];

function SortableRow({ task }: { task: TaskItem }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: task.id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center justify-between p-4 rounded-xl border border-slate-800 bg-slate-900 hover:border-slate-700 cursor-grab active:cursor-grabbing"
    >
      <span className="text-sm text-slate-200">{task.title}</span>
      <span className="text-xs text-slate-400">☰ Перетягнути</span>
    </div>
  );
}

export function SortableTaskList() {
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Пріоритет завдань (Drag & Drop)</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {tasks.map((task) => (
              <SortableRow key={task.id} task={task} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
