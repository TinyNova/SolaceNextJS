import { useState, useEffect, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

export type MultiSelectOption = {
  id: number;
  name: string;
};

export type MultiSelectFilterProps = {
  label: string;
  options: MultiSelectOption[];
  selected: MultiSelectOption[];
  onChange: (selected: MultiSelectOption[]) => void;
  className?: string;
};

export default function MultiSelectFilter({
  label,
  options,
  selected,
  onChange,
  className = '',
}: MultiSelectFilterProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (option: MultiSelectOption) => {
    if (selected.some((s) => s.id === option.id)) {
      onChange(selected.filter((s) => s.id !== option.id));
    } else {
      onChange([...selected, option]);
    }
  };

  return (
    <div className={`relative w-72 ${className}`} ref={ref}>
      <button
        type='button'
        onClick={() => setOpen(!open)}
        className='w-full border border-gray-300 rounded px-3 py-2 flex justify-between items-center bg-white'
      >
        <span className='text-sm text-gray-700'>
          {selected.length === 0
            ? `Select ${label.toLowerCase()}`
            : `${selected.length} selected`}
        </span>
        <ChevronDownIcon className='w-4 h-4 text-gray-500' />
      </button>

      {open && (
        <div className='absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded border bg-white shadow'>
          {options.map((option) => (
            <label
              key={option.id}
              className='flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer'
            >
              <input
                type='checkbox'
                className='mr-2'
                checked={selected.some((sel) => sel.id === option.id)}
                onChange={() => toggle(option)}
              />
              <span className='text-sm text-gray-700'>{option.name}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
