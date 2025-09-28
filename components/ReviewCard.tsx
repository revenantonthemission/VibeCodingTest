import React from 'react';
import type { Review } from '../types';
import { StarIcon } from './Icons';

interface ReviewCardProps {
    review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, index) => (
            <StarIcon 
                key={index} 
                className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-slate-300'}`}
            />
        ));
    };

    return (
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div className="flex items-center justify-between">
                <div>
                    <h4 className="font-bold text-slate-800">{review.author}</h4>
                    <p className="text-sm text-slate-500">{new Date(review.date).toLocaleDateString()}</p>
                </div>
                <div className="flex">
                    {renderStars(review.rating)}
                </div>
            </div>
            <p className="mt-3 text-slate-600">{review.comment}</p>
        </div>
    );
};