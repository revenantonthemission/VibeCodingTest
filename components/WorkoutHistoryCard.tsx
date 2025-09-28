import React from 'react';
import type { WorkoutSession } from '../types';
import { CalendarIcon } from './Icons';

interface WorkoutHistoryCardProps {
    session: WorkoutSession;
}

export const WorkoutHistoryCard: React.FC<WorkoutHistoryCardProps> = ({ session }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between">
            <div>
                <p className="font-semibold text-slate-800">{session.planName}</p>
                <p className="text-sm text-slate-500">Completed</p>
            </div>
            <div className="flex items-center text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                <CalendarIcon className="w-4 h-4 mr-1.5" />
                <span>{new Date(session.date).toLocaleDateString()}</span>
            </div>
        </div>
    );
};