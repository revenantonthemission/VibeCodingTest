import React from 'react';
import { DumbbellIcon, SparklesIcon, UserIcon } from './Icons';

type Page = 'gyms' | 'planner' | 'profile';

interface MobileNavigationProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ activePage, onPageChange }) => {
  const getButtonClasses = (page: Page) => {
    const baseClasses = "flex flex-col items-center justify-center w-full h-full transition-colors duration-200";
    return activePage === page ? `${baseClasses} text-indigo-600` : `${baseClasses} text-slate-500 hover:text-indigo-500`;
  };

  const getIconClasses = () => {
    return "w-6 h-6 mb-1";
  };

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 shadow-[0_-1px_4px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around h-full">
        <button onClick={() => onPageChange('gyms')} className={getButtonClasses('gyms')}>
          <DumbbellIcon className={getIconClasses()} />
          <span className="text-xs font-medium">Gyms</span>
        </button>
        <button onClick={() => onPageChange('planner')} className={getButtonClasses('planner')}>
          <SparklesIcon className={getIconClasses()} />
          <span className="text-xs font-medium">AI Plan</span>
        </button>
        <button onClick={() => onPageChange('profile')} className={getButtonClasses('profile')}>
          <UserIcon className={getIconClasses()} />
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
};
