import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import 'react-day-picker/style.css';

export function DatePickerWidget() {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Календар планування</h2>
      <div className="inline-block rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-200">
        <DayPicker mode="single" selected={selected} onSelect={setSelected} />
        <p className="text-xs text-slate-400 mt-2 px-2">
          Обрана дата:{' '}
          <span className="text-white font-medium">
            {selected ? format(selected, 'dd.MM.yyyy') : 'не обрано'}
          </span>
        </p>
      </div>
    </div>
  );
}
