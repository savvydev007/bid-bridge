
import React from 'react';
import { Plus, X, LucideIcon } from 'lucide-react';

interface QuickAction {
  icon: LucideIcon;
  label: string;
  color: string;
  action: () => void;
}

interface FloatingActionButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  actions: QuickAction[];
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  isOpen,
  onToggle,
  actions
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Actions */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 flex flex-col gap-3 animate-slideUp">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className={`${action.color} hover:opacity-90 text-white p-3 rounded-full shadow-lg flex items-center gap-3 min-w-max transition-all duration-200 hover:scale-105`}
            >
              <action.icon className="h-5 w-5" />
              <span className="text-sm font-medium pr-1">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={onToggle}
        className={`${
          isOpen ? 'bg-gray-500' : 'bg-[#007bff]'
        } hover:opacity-90 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95`}
      >
        {isOpen ? (
          <X className="h-6 w-6 transform rotate-0 transition-transform duration-300" />
        ) : (
          <Plus className="h-6 w-6 transform rotate-0 transition-transform duration-300" />
        )}
      </button>
    </div>
  );
};

export default FloatingActionButton;
