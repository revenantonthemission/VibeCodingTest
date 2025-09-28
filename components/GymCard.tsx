import React from 'react';
import type { Gym } from '../types';
import { CrowdLevel } from '../types';
import { LocationMarkerIcon, StarIcon, UsersIcon, PriceIcon, DumbbellIcon, HeartIcon, ClipboardCheckIcon, TagIcon } from './Icons';
import { useProfile } from '../contexts/ProfileContext';

// FIX: Made `onCompareToggle` and `isSelectedForCompare` optional to make the component
// more reusable in contexts where gym comparison is not needed, like the Profile page.
interface GymCardProps {
  gym: Gym;
  onClick: () => void;
  onCompareToggle?: (gymId: number) => void;
  isSelectedForCompare?: boolean;
}

const CrowdLevelIndicator: React.FC<{ level: CrowdLevel }> = ({ level }) => {
  const levelStyles = {
    [CrowdLevel.Low]: { text: 'Low', color: 'text-green-600', bg: 'bg-green-100' },
    [CrowdLevel.Medium]: { text: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    [CrowdLevel.High]: { text: 'High', color: 'text-red-600', bg: 'bg-red-100' },
    [CrowdLevel.Unknown]: { text: 'N/A', color: 'text-gray-600', bg: 'bg-gray-100' },
  };

  const { text, color, bg } = levelStyles[level];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${color}`}>
      <UsersIcon className="w-4 h-4 mr-1.5" />
      {text}
    </span>
  );
};


export const GymCard: React.FC<GymCardProps> = ({ gym, onClick, onCompareToggle, isSelectedForCompare }) => {
  const { isFavoriteGym, toggleFavoriteGym } = useProfile();
  const isFavorite = isFavoriteGym(gym.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavoriteGym(gym.id);
  };
  
  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // FIX: Check if onCompareToggle is provided before calling it.
    onCompareToggle?.(gym.id);
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out relative cursor-pointer"
    >
      {gym.promotions && gym.promotions.length > 0 && (
        <div className="absolute top-4 left-4 bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center z-10">
            <TagIcon className="w-4 h-4 mr-1" />
            PROMO
        </div>
      )}
      <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
        <button
          onClick={handleFavoriteClick}
          className="bg-white/70 backdrop-blur-sm rounded-full p-2 text-red-500 hover:text-red-600 hover:bg-white transition-colors"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <HeartIcon className="w-6 h-6" filled={isFavorite} />
        </button>
      </div>

      <img className="h-48 w-full object-cover" src={gym.imageUrls[0]} alt={gym.name} />
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 truncate">{gym.name}</h3>
        <div className="flex items-center text-slate-500 mt-1">
          <LocationMarkerIcon className="w-4 h-4 mr-1.5" />
          <p className="text-sm truncate">{gym.address}</p>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center">
            <StarIcon className="w-5 h-5 text-yellow-400" />
            <span className="ml-1.5 text-slate-600 font-semibold">{gym.rating.toFixed(1)}</span>
          </div>
          <CrowdLevelIndicator level={gym.crowdLevel} />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center text-slate-600">
                <PriceIcon className="w-5 h-5 mr-2 text-indigo-500"/>
                <span className="font-semibold">${gym.price}/month</span>
            </div>
             <div className="flex items-start text-slate-600 mt-2">
                <DumbbellIcon className="w-5 h-5 mr-2 mt-0.5 text-indigo-500 flex-shrink-0"/>
                <p className="text-sm">
                    <span className="font-semibold">Equipment: </span>
                    {gym.equipment.slice(0, 3).join(', ')}{gym.equipment.length > 3 ? '...' : ''}
                </p>
            </div>
             {/* FIX: Conditionally render the compare button only if onCompareToggle is provided. */}
             {onCompareToggle && (
                <button
                    onClick={handleCompareClick}
                    className={`mt-4 w-full text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center ${
                        isSelectedForCompare 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                    <ClipboardCheckIcon className="w-5 h-5 mr-2"/>
                    {isSelectedForCompare ? 'Selected for Compare' : 'Select to Compare'}
                </button>
             )}
        </div>
      </div>
    </div>
  );
};
