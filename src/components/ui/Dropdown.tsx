import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { Button } from './Button';

interface DropdownItem {
  label: string;
  value: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface DropdownProps {
  trigger?: ReactNode;
  children?: ReactNode;
  items: DropdownItem[];
  onSelect: (value: string, item: DropdownItem) => void;
  selectedValue?: string;
  placeholder?: string;
  align?: 'left' | 'right';
  width?: number | 'trigger';
}

export function Dropdown({
  trigger,
  children,
  items,
  onSelect,
  selectedValue,
  placeholder,
  align = 'left',
  width = 'trigger',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (item: DropdownItem) => {
    if (!item.disabled) {
      onSelect(item.value, item);
      setIsOpen(false);
    }
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <Button
        ref={triggerRef}
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className={cn('w-full justify-between', width === 'trigger' && 'min-w-[200px]')}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={placeholder || 'Select an option'}
      >
        {trigger || children}
        <ChevronDown className={cn('ml-2 h-4 w-4 text-gray-400 transition-transform', isOpen && 'rotate-180')} />
      </Button>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-1 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg',
            'py-1 min-w-[200px] max-h-60 overflow-auto',
            align === 'right' ? 'right-0' : 'left-0',
            width !== 'trigger' && typeof width === 'number' && `w-[${width}px]`
          )}
          role="listbox"
          aria-label={placeholder || 'Options'}
        >
          {items.map((item, index) => (
            <button
              key={item.value}
              onClick={() => handleItemClick(item)}
              disabled={item.disabled}
              role="option"
              aria-selected={item.value === selectedValue}
              aria-disabled={item.disabled}
              id={`dropdown-item-${index}`}
              className={cn(
                'w-full px-3 py-2 text-left text-sm flex items-center gap-3',
                'hover:bg-gray-100 dark:hover:bg-gray-700',
                'focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-700',
                item.disabled && 'opacity-50 cursor-not-allowed',
                item.value === selectedValue && 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
              )}
            >
              {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
              <div className="flex-1 min-w-0">
                <span className="truncate block">{item.label}</span>
                {item.description && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 truncate block">
                    {item.description}
                  </span>
                )}
              </div>
              {item.value === selectedValue && (
                <Check className="h-4 w-4 text-primary-600 dark:text-primary-400 flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}