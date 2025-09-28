import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { useGyms } from '../contexts/GymDataContext';
import type { Gym } from '../types';
import { GymCard } from './GymCard';
import { WorkoutPlanCard } from './WorkoutPlanCard';
import { UserIcon } from './Icons';
import { WorkoutHistoryCard } from './WorkoutHistoryCard';

interface ProfilePageProps {
    onSelectGym: (gym: Gym) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onSelectGym }) => {
    const { profile, deleteWorkoutPlan, logWorkout } = useProfile();
    const { gyms } = useGyms();

    const favoriteGyms = gyms.filter(gym => profile.favoriteGymIds.includes(gym.id));

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center mb-8">
                    <UserIcon className="w-10 h-10 text-indigo-600" />
                    <h1 className="ml-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Your Profile</h1>
                </div>

                {/* Favorite Gyms Section */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Favorite Gyms</h2>
                    {favoriteGyms.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {favoriteGyms.map(gym => <GymCard key={gym.id} gym={gym} onClick={() => onSelectGym(gym)} />)}
                        </div>
                    ) : (
                        <div className="text-center text-slate-500 bg-white p-10 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold text-slate-700">No Favorite Gyms Yet</h3>
                            <p className="mt-2">Click the heart icon on a gym to save it here!</p>

                        </div>
                    )}
                </div>

                {/* Saved Workout Plans Section */}
                <div className="mt-12">
                     <h2 className="text-2xl font-bold text-slate-800 mb-6">Saved Workout Plans</h2>
                     {profile.savedPlans.length > 0 ? (
                        <div className="space-y-8">
                           {profile.savedPlans.map(plan => (
                               <WorkoutPlanCard 
                                 key={plan.id} 
                                 plan={plan} 
                                 onDelete={deleteWorkoutPlan} 
                                 onLogWorkout={() => logWorkout(plan)}
                               />
                           ))}
                        </div>
                     ) : (
                         <div className="text-center text-slate-500 bg-white p-10 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold text-slate-700">No Saved Workout Plans</h3>
                            <p className="mt-2">Generate a plan with the AI Planner and save it to see it here!</p>
                        </div>
                     )}
                </div>

                {/* Workout History Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Workout History</h2>
                    {profile.workoutHistory && profile.workoutHistory.length > 0 ? (
                        <div className="space-y-4">
                           {profile.workoutHistory.map(session => (
                               <WorkoutHistoryCard key={session.id} session={session} />
                           ))}
                        </div>
                    ) : (
                        <div className="text-center text-slate-500 bg-white p-10 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold text-slate-700">No Workout History</h3>
                            <p className="mt-2">Log a workout from your saved plans to see your progress!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
