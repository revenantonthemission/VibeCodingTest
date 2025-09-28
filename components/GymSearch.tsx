import React, { useState, useMemo } from 'react';
import { GymCard } from './GymCard';
import type { Gym } from '../types';
import { CrowdLevel } from '../types';
import { useGyms } from '../contexts/GymDataContext';
import { ComparisonModal } from './ComparisonModal';

const SkeletonCard: React.FC = () => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
    <div className="h-48 w-full bg-slate-200"></div>
    <div className="p-6">
      <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-slate-200 rounded w-full mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-6 bg-slate-200 rounded w-1/4"></div>
        <div className="h-6 bg-slate-200 rounded w-1/4"></div>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-200">
        <div className="h-5 bg-slate-200 rounded w-1/3 mb-2"></div>
        <div className="h-5 bg-slate-200 rounded w-2/3"></div>
      </div>
    </div>
  </div>
);

interface GymSearchProps {
    onSelectGym: (gym: Gym) => void;
}

export const GymSearch: React.FC<GymSearchProps> = ({ onSelectGym }) => {
  const { gyms, loading, error } = useGyms();
  const [searchTerm, setSearchTerm] = useState('');
  const [crowdFilter, setCrowdFilter] = useState('Any');
  const [priceFilter, setPriceFilter] = useState('Any');
  const [comparisonList, setComparisonList] = useState<number[]>([]);
  const [isCompareModalOpen, setCompareModalOpen] = useState(false);

  const filteredGyms = useMemo(() => {
    return gyms.filter(gym => {
      const matchesSearch = searchTerm.trim() === '' ||
        gym.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        gym.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCrowd = crowdFilter === 'Any' || gym.crowdLevel === crowdFilter;
      const matchesPrice = priceFilter === 'Any' ||
        (priceFilter === 'Under $50' && gym.price < 50) ||
        (priceFilter === '$50 - $75' && gym.price >= 50 && gym.price <= 75) ||
        (priceFilter === 'Over $75' && gym.price > 75);
      return matchesSearch && matchesCrowd && matchesPrice;
    });
  }, [gyms, searchTerm, crowdFilter, priceFilter]);
  
  const handleCompareToggle = (gymId: number) => {
    setComparisonList(prev => 
      prev.includes(gymId)
        ? prev.filter(id => id !== gymId)
        : [...prev, gymId]
    );
  };

  const gymsForComparison = gyms.filter(gym => comparisonList.includes(gym.id));

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Find Your Perfect Gym</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Compare gyms by crowd levels, price, equipment, and more.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <input 
              type="text" 
              placeholder="Search by name or address..." 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition sm:col-span-2 md:col-span-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
              value={crowdFilter}
              onChange={(e) => setCrowdFilter(e.target.value)}
            >
                <option>Any Crowd Level</option>
                <option value={CrowdLevel.Low}>Low</option>
                <option value={CrowdLevel.Medium}>Medium</option>
                <option value={CrowdLevel.High}>High</option>
            </select>
            <select 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
                <option>Any Price</option>
                <option>Under $50</option>
                <option>$50 - $75</option>
                <option>Over $75</option>
            </select>
        </div>

        <div className="mt-10">
          {error && <p className="text-center text-red-500">Error: {error.message}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            ) : filteredGyms.length > 0 ? (
              filteredGyms.map(gym => 
                <GymCard 
                  key={gym.id} 
                  gym={gym} 
                  onClick={() => onSelectGym(gym)}
                  onCompareToggle={handleCompareToggle}
                  isSelectedForCompare={comparisonList.includes(gym.id)}
                />
              )
            ) : (
                <div className="md:col-span-2 lg:col-span-3 text-center py-12">
                    <h3 className="text-lg font-semibold text-slate-700">No gyms found</h3>
                    <p className="mt-2 text-slate-500">Try adjusting your filters to find the perfect gym.</p>
                </div>
            )}
          </div>
        </div>
      </div>
      {comparisonList.length > 0 && (
        <div className="fixed bottom-20 sm:bottom-4 right-4 z-40">
          <button 
            onClick={() => setCompareModalOpen(true)}
            className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-indigo-700 transition-transform hover:scale-105"
          >
            Compare ({comparisonList.length})
          </button>
        </div>
      )}
      <ComparisonModal 
        isOpen={isCompareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        gyms={gymsForComparison}
      />
    </div>
  );
};