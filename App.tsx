import React, { useState } from 'react';
import { GymSearch } from './components/GymSearch';
import { WorkoutPlanner } from './components/WorkoutPlanner';
import { ProfilePage } from './components/ProfilePage';
import { DumbbellIcon, SparklesIcon, UserIcon } from './components/Icons';
import { ProfileProvider } from './contexts/ProfileContext';
import type { Gym } from './types';
import { GymDetailPage } from './components/GymDetailPage';
import { MobileNavigation } from './components/MobileNavigation';
import { GymDataProvider, useGyms } from './contexts/GymDataContext';
import { ManagerDashboard } from './components/ManagerDashboard';

// FIX: Removed 'manager' from the Page type. The manager view is controlled by the `isManagerView`
// boolean state, and does not need to be part of the main page navigation state.
// This resolves a type conflict with the `Page` type defined in `MobileNavigation.tsx`.
type Page = 'gyms' | 'planner' | 'profile';

const Header: React.FC<{ activePage: Page; onPageChange: (page: Page) => void }> = ({ activePage, onPageChange }) => {
  const getButtonClasses = (page: Page) => {
    const baseClasses = "flex items-center justify-center w-full sm:w-auto px-4 py-2.5 text-sm sm:text-base font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100";
    if (activePage === page) {
      return `${baseClasses} bg-indigo-600 text-white shadow-md`;
    }
    return `${baseClasses} bg-white text-slate-700 hover:bg-slate-100 hover:text-indigo-600`;
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
             <DumbbellIcon className="h-8 w-8 text-indigo-600" />
            <span className="ml-3 text-2xl font-bold text-slate-800 tracking-tight">FitBridge</span>
          </div>
          <div className="hidden sm:flex bg-slate-100 p-1.5 rounded-xl space-x-1 sm:space-x-2">
            <button onClick={() => onPageChange('gyms')} className={getButtonClasses('gyms')}>
                <DumbbellIcon className="w-5 h-5 mr-2" />
                Find Gyms
            </button>
            <button onClick={() => onPageChange('planner')} className={getButtonClasses('planner')}>
                <SparklesIcon className="w-5 h-5 mr-2" />
                AI Planner
            </button>
            <button onClick={() => onPageChange('profile')} className={getButtonClasses('profile')}>
                <UserIcon className="w-5 h-5 mr-2" />
                Profile
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

const AppContent: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('gyms');
    const [selectedGymId, setSelectedGymId] = useState<number | null>(null);
    const [isManagerView, setIsManagerView] = useState(false);
    const { getGymById } = useGyms();

    const handleSelectGym = (gym: Gym) => {
        setSelectedGymId(gym.id);
    };

    const handleBack = () => {
        setSelectedGymId(null);
    };

    const selectedGym = selectedGymId ? getGymById(selectedGymId) : null;
    const showMobileNav = !selectedGym && !isManagerView;

    const CurrentPage = () => {
        if(isManagerView) return <ManagerDashboard />;

        if (selectedGym) {
            return <GymDetailPage gym={selectedGym} onBack={handleBack} />;
        }

        switch (activePage) {
            case 'gyms':
                return <GymSearch onSelectGym={handleSelectGym} />;
            case 'planner':
                return <WorkoutPlanner />;
            case 'profile':
                return <ProfilePage onSelectGym={handleSelectGym} />;
            default:
                return <GymSearch onSelectGym={handleSelectGym} />;
        }
    };


    return (
        <div className="min-h-screen bg-slate-50">
            {!isManagerView && <Header activePage={activePage} onPageChange={setActivePage} />}
            <main className="pb-20 sm:pb-0">
                <CurrentPage />
            </main>
            {showMobileNav && <MobileNavigation activePage={activePage} onPageChange={setActivePage} />}
            <footer className="hidden sm:block py-6 text-center text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} FitBridge. All rights reserved.</p>
                <div className="mt-2">
                    <label htmlFor="manager-toggle" className="flex items-center justify-center space-x-2 cursor-pointer">
                        <span className={isManagerView ? 'text-slate-400' : 'font-semibold text-slate-600'}>User View</span>
                        <div className="relative">
                            <input id="manager-toggle" type="checkbox" className="sr-only" checked={isManagerView} onChange={() => setIsManagerView(!isManagerView)} />
                            <div className="block bg-slate-200 w-10 h-6 rounded-full"></div>
                            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isManagerView ? 'transform translate-x-full bg-indigo-600' : ''}`}></div>
                        </div>
                        <span className={isManagerView ? 'font-semibold text-indigo-600' : 'text-slate-400'}>Manager View</span>
                    </label>
                </div>
            </footer>
        </div>
    );
};

const App: React.FC = () => {
  return (
    <ProfileProvider>
      <GymDataProvider>
        <AppContent />
      </GymDataProvider>
    </ProfileProvider>
  );
};

export default App;