import React from 'react';
import type { Gym } from '../types';
import { XIcon, StarIcon, PriceIcon, UsersIcon, DumbbellIcon } from './Icons';

interface ComparisonModalProps {
    isOpen: boolean;
    onClose: () => void;
    gyms: Gym[];
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({ isOpen, onClose, gyms }) => {
    if (!isOpen) return null;

    const features = [
        { 
            label: "Rating", 
            icon: <StarIcon className="w-5 h-5 mr-2 text-yellow-500" />,
            getValue: (gym: Gym) => gym.rating.toFixed(1)
        },
        { 
            label: "Price",
            icon: <PriceIcon className="w-5 h-5 mr-2 text-indigo-500" />,
            getValue: (gym: Gym) => `$${gym.price}/month`
        },
        { 
            label: "Crowd Level",
            icon: <UsersIcon className="w-5 h-5 mr-2 text-orange-500" />,
            getValue: (gym: Gym) => gym.crowdLevel
        },
        { 
            label: "Equipment",
            icon: <DumbbellIcon className="w-5 h-5 mr-2 text-slate-500" />,
            getValue: (gym: Gym) => gym.equipment.join(', ')
        },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl relative overflow-hidden" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 z-10" aria-label="Close modal">
                    <XIcon className="w-6 h-6" />
                </button>
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-slate-900">Compare Gyms</h2>
                    <p className="mt-1 text-slate-500">A side-by-side look at your selected gyms.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-slate-50">
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Feature</th>
                                {gyms.map(gym => (
                                    <th key={gym.id} className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">{gym.name}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {features.map(feature => (
                                <tr key={feature.label}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 flex items-center">
                                        {feature.icon}
                                        {feature.label}
                                    </td>
                                    {gyms.map(gym => (
                                        <td key={gym.id} className="px-6 py-4 text-sm text-slate-500">
                                           {feature.getValue(gym)}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};