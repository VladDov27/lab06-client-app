import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';

interface DatePickerFieldProps {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
}

export default function DatePickerField({ selected, onSelect }: DatePickerFieldProps) {
  return (
    <div className="inline-block rounded-lg border bg-white p-4 shadow dark:border-gray-800 dark:bg-gray-900">
      <DayPicker mode="single" selected={selected} onSelect={onSelect} />
      {selected && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Обрана дата: <strong>{selected.toLocaleDateString('uk-UA')}</strong>
        </p>
      )}
    </div>
  );
}
