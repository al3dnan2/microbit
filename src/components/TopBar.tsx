import React from 'react';
import { AppView } from '../types';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeView, onNavigate }) => {
  const isResearch = activeView === 'research';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 py-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          المبرمج الماهر
        </button>

        {/* Menu: Researcher Dashboard Only */}
        <nav aria-label="التنقل الرئيسي" className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate(isResearch ? 'home' : 'research')}
            className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
              isResearch
                ? 'text-emerald-800 font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            لوحة الباحث
            {isResearch && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-emerald-700"
              />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
