import React from 'react';
import type { Workout } from '../types';

export const WorkoutExercise: React.FC<Workout> = ({ exercise, sets, reps, targetMuscle }) => (
    <div className="bg-slate-50 p-3 sm:p-4 rounded-lg border border-slate-200 flex items-start space-x-4">
        <div className="flex-shrink-0 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-base sm:text-lg">
        {targetMuscle.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="font-bold text-slate-800 truncate">{exercise}</h4>
            <p className="text-sm text-slate-500">{targetMuscle}</p>
        </div>
        <div className="text-right flex-shrink-0">
            <p className="font-semibold text-slate-800 text-sm sm:text-base">{sets} sets</p>
            <p className="text-sm text-slate-500">{reps} reps</p>
        </div>
    </div>
);
