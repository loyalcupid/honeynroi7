import React from 'react';
import { OptionItem } from '../types';

interface InputSectionProps {
  title: string;
  options: OptionItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ title, options, selectedId, onSelect }) => {
  return (
    <div className="mb-8 last:mb-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h3 className="text-xl font-serif font-medium text-coffee-800 mb-4">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          return (
            <button
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={`
                relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300
                ${isSelected 
                  ? 'border-coffee-600 bg-coffee-100 text-coffee-800 shadow-md transform scale-105' 
                  : 'border-coffee-200 bg-white text-coffee-400 hover:border-coffee-400 hover:text-coffee-600 hover:bg-coffee-50'
                }
              `}
            >
              <div className={`mb-2 ${isSelected ? 'text-coffee-700' : 'text-current'}`}>
                {option.icon}
              </div>
              <span className="text-sm font-medium">{option.label}</span>
              {isSelected && (
                 <span className="absolute top-2 right-2 w-2 h-2 bg-coffee-600 rounded-full animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default InputSection;