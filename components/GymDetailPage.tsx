import React, { useState } from 'react';
import type { Gym, Review } from '../types';
import { CrowdLevel } from '../types';
import { useProfile } from '../contexts/ProfileContext';
import { useGyms } from '../contexts/GymDataContext';
import { ChevronLeftIcon, DumbbellIcon, HeartIcon, LocationMarkerIcon, PriceIcon, StarIcon, UsersIcon, TagIcon, FlagIcon } from './Icons';
import { Carousel } from './Carousel';
import { ReviewCard } from './ReviewCard';
import { ReviewForm } from './ReviewForm';
import { ContactModal } from './ContactModal';
import { ReportIssueModal } from './ReportIssueModal';

interface GymDetailPageProps {
    gym: Gym;
    onBack: () => void;
}

const formatTimeAgo = (isoDate?: string): string | null => {
    if (!isoDate) return null;
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
    const minutes = Math.round(seconds / 60);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
    return date.toLocaleDateString();
}

const CrowdLevelIndicator: React.FC<{ level: CrowdLevel, lastUpdate?: string }> = ({ level, lastUpdate }) => {
  const levelStyles = {
    [CrowdLevel.Low]: { text: 'Low', color: 'text-green-600', bg: 'bg-green-100' },
    [CrowdLevel.Medium]: { text: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    [CrowdLevel.High]: { text: 'High', color: 'text-red-600', bg: 'bg-red-100' },
    [CrowdLevel.Unknown]: { text: 'N/A', color: 'text-gray-600', bg: 'bg-gray-100' },
  };
  const { text, color, bg } = levelStyles[level];
  const timeAgo = formatTimeAgo(lastUpdate);

  return (
    <div className="flex flex-col items-start sm:items-center sm:flex-row">
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${bg} ${color}`}>
            <UsersIcon className="w-4 h-4 mr-1.5" />
            {text} Crowd
        </div>
        {timeAgo && <span className="text-xs text-slate-500 mt-1 sm:mt-0 sm:ml-2">Updated {timeAgo}</span>}
    </div>
  );
};

export const GymDetailPage: React.FC<GymDetailPageProps> = ({ gym, onBack }) => {
    const { isFavoriteGym, toggleFavoriteGym } = useProfile();
    const { addReview, addReport, addInquiry } = useGyms();
    const isFavorite = isFavoriteGym(gym.id);
    const [isContactModalOpen, setContactModalOpen] = useState(false);
    const [isReportModalOpen, setReportModalOpen] = useState(false);

    const handleAddReview = (review: Omit<Review, 'id' | 'date'>) => {
        addReview(gym.id, review);
    };
    
    const handleAddReport = (issue: string) => {
        addReport(gym.id, issue);
    };
    
    const handleAddInquiry = (data: {name: string, email: string, message: string}) => {
        addInquiry(gym.id, data);
    };

    if (!gym) {
        return <div className="p-8 text-center text-red-500">Gym not found.</div>
    }

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
                <button 
                    onClick={onBack} 
                    className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                >
                    <ChevronLeftIcon className="w-5 h-5 mr-1" />
                    Back to List
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="relative">
                    <Carousel images={gym.imageUrls} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-4 md:p-8">
                        <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">{gym.name}</h1>
                        <div className="flex items-center text-slate-200 mt-2">
                            <LocationMarkerIcon className="w-5 h-5 mr-2" />
                            <p className="text-base md:text-lg">{gym.address}</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                         <div className="flex flex-wrap gap-4 items-center">
                            <div className="flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
                                <StarIcon className="w-5 h-5 text-yellow-500" />
                                <span className="ml-1.5 font-bold text-lg">{gym.rating.toFixed(1)}</span>
                            </div>
                            <CrowdLevelIndicator level={gym.crowdLevel} lastUpdate={gym.lastCrowdLevelUpdate} />
                            <div className="flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">
                                <PriceIcon className="w-5 h-5 mr-1.5 text-indigo-500"/>
                                <span className="font-bold text-lg">${gym.price}/month</span>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center"><DumbbellIcon className="w-6 h-6 mr-3 text-indigo-600" />Equipment</h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 text-slate-600 list-inside">
                                {gym.equipment.map((item, index) => (
                                    <li key={index} className="flex items-center"><span className="text-indigo-500 mr-2">✓</span> {item}</li>
                                ))}
                            </ul>
                        </div>

                        {gym.promotions && gym.promotions.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center"><TagIcon className="w-6 h-6 mr-3 text-teal-600" />Special Offers</h2>
                                <div className="space-y-4">
                                    {gym.promotions.map(promo => (
                                        <div key={promo.id} className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                                            <h4 className="font-bold text-teal-800">{promo.title}</h4>
                                            <p className="text-teal-700 text-sm mt-1">{promo.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div>
                             <h2 className="text-2xl font-bold text-slate-800 mb-4">Reviews</h2>
                             <div className="space-y-6">
                                {gym.reviews && gym.reviews.length > 0 ? (
                                    gym.reviews.map(review => <ReviewCard key={review.id} review={review} />)
                                ) : (
                                    <p className="text-slate-500">No reviews yet. Be the first to share your thoughts!</p>
                                )}
                             </div>
                             <div className="mt-8">
                                <h3 className="text-xl font-bold text-slate-800 mb-4">Leave a Review</h3>
                                <ReviewForm onSubmit={handleAddReview} />
                             </div>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-1">
                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 sticky top-28">
                             <h3 className="text-lg font-bold text-slate-800">Actions</h3>
                             <p className="text-sm text-slate-500 mt-1 mb-4">Manage your preferences or contact this gym.</p>
                             <div className="space-y-3">
                                <button onClick={() => toggleFavoriteGym(gym.id)} className={`w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm transition-colors ${ isFavorite ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'text-white bg-indigo-600 hover:bg-indigo-700'}`}>
                                    <HeartIcon className="w-5 h-5 mr-2" filled={isFavorite} />
                                    {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                                </button>
                                <button onClick={() => setContactModalOpen(true)} className="w-full inline-flex items-center justify-center px-4 py-3 border border-slate-300 text-base font-medium rounded-md shadow-sm text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                                    Contact Us
                                </button>
                                <button onClick={() => setReportModalOpen(true)} className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-slate-600 hover:bg-yellow-100 hover:text-yellow-800 transition-colors">
                                    <FlagIcon className="w-4 h-4 mr-2" />
                                    Report an issue
                                </button>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
            <ContactModal isOpen={isContactModalOpen} onClose={() => setContactModalOpen(false)} gymName={gym.name} onSubmit={handleAddInquiry} />
            <ReportIssueModal isOpen={isReportModalOpen} onClose={() => setReportModalOpen(false)} gymName={gym.name} onSubmit={handleAddReport} />
        </div>
    );
};
