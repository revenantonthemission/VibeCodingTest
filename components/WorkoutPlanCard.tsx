import React from 'react';
import type { WorkoutPlan } from '../types';
import { TrashIcon, CalendarIcon } from './Icons';
import { WorkoutExercise } from './WorkoutExercise';

interface WorkoutPlanCardProps {
    plan: WorkoutPlan;
    onDelete?: (planId: number) => void;
    onLogWorkout?: () => void;
}

export const WorkoutPlanCard: React.FC<WorkoutPlanCardProps> = ({ plan, onDelete, onLogWorkout }) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 relative">
             <div className="absolute top-4 right-4 flex items-center space-x-2">
                {onLogWorkout && (
                    <button
                        onClick={onLogWorkout}
                        className="text-slate-400 hover:text-indigo-500 transition-colors p-2 rounded-full hover:bg-indigo-50"
                        aria-label="Log this workout"
                    >
                        <CalendarIcon className="w-6 h-6" />
                    </button>
                )}
                {onDelete && (
                    <button
                        onClick={() => onDelete(plan.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                        aria-label="Delete plan"
                    >
                        <TrashIcon className="w-6 h-6" />
                    </button>
                )}
            </div>

            <h2 className="text-2xl font-bold text-slate-900 pr-24">{plan.planName}</h2>
            <p className="mt-1 text-slate-600">{plan.description}</p>
            <div className="mt-6 space-y-4">
                {plan.workouts.map((workout, index) => (
                    <WorkoutExercise key={index} {...workout} />
                ))}
            </div>
        </div>
    );
};