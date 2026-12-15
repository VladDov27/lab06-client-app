import { useState } from 'react';
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';

export interface DropdownOption {
  id: string;
  label: string;
}

interface SearchDropdownProps {
  options: DropdownOption[];
  value: DropdownOption | null;
  onChange: (value: DropdownOption | null) => void;
  placeholder?: string;
}

export default function SearchDropdown({
  options,
  value,
  onChange,
  placeholder = 'Пошук елемента...'
}: SearchDropdownProps) {
  const [query, setQuery] = useState('');

  const filtered =
    query.trim() === ''
      ? options
      : options.filter((opt) => opt.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <Combobox value={value} onChange={onChange} onClose={() => setQuery('')}>
      <div className="relative">
        <ComboboxInput
          aria-label={placeholder}
          placeholder={placeholder}
          displayValue={(opt: DropdownOption | null) => opt?.label ?? ''}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <ComboboxOptions className="absolute z-40 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-900">
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-sm text-gray-500">Нічого не знайдено</div>
          ) : (
            filtered.map((opt) => (
              <ComboboxOption
                key={opt.id}
                value={opt}
                className="cursor-pointer px-3 py-2 text-sm data-focus:bg-blue-600 data-focus:text-white"
              >
                {opt.label}
              </ComboboxOption>
            ))
          )}
        </ComboboxOptions>
      </div>
    </Combobox>
  );
}
