import React, { useState, useMemo } from 'react';
import type { WorkoutPlan, Gym } from '../types';
import { generateWorkoutPlan } from '../services/geminiService';
import { SparklesIcon, BookmarkIcon } from './Icons';
import { useProfile } from '../contexts/ProfileContext';
import { useGyms } from '../contexts/GymDataContext';
import { WorkoutPlanCard } from './WorkoutPlanCard';

export const WorkoutPlanner: React.FC = () => {
  const [goal, setGoal] = useState('build muscle');
  const [duration, setDuration] = useState('60');
  const [selectedGymId, setSelectedGymId] = useState<string>('none');
  const [customPrompt, setCustomPrompt] = useState('');
  
  const [generatedPlan, setGeneratedPlan] = useState<Omit<WorkoutPlan, 'id'> | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const { saveWorkoutPlan, profile } = useProfile();
  const { gyms } = useGyms();
  
  const favoriteGyms = useMemo(() => gyms.filter(gym => profile.favoriteGymIds.includes(gym.id)), [gyms, profile.favoriteGymIds]);
  const selectedGym = useMemo(() => favoriteGyms.find(gym => gym.id === parseInt(selectedGymId, 10)), [favoriteGyms, selectedGymId]);


  const constructPrompt = () => {
    let finalPrompt = `Create a workout plan with the primary goal of ${goal}. The workout session should last approximately ${duration} minutes.`;
    if (selectedGym) {
      finalPrompt += ` The plan should be tailored for someone at "${selectedGym.name}" and prioritize using the following available equipment: ${selectedGym.equipment.join(', ')}.`;
    } else {
      finalPrompt += ` Assume standard gym equipment is available.`
    }
    if (customPrompt) {
        finalPrompt += ` Additional user instructions: "${customPrompt}".`
    }
    return finalPrompt;
  }

  const handleGeneratePlan = async () => {
    const prompt = constructPrompt();
    if (!prompt.trim()) {
      setError('Please describe your workout goal.');
      return;
    }
    setLoading(true);
    setError(null);
    setGeneratedPlan(null);
    setIsSaved(false);

    try {
      const plan = await generateWorkoutPlan(prompt);
      setGeneratedPlan(plan);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = () => {
    if (generatedPlan) {
      saveWorkoutPlan(generatedPlan);
      setIsSaved(true);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">AI Workout Planner</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                Describe your fitness goal, and let our AI create a personalized workout plan for you.
            </p>
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-md space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="goal" className="block text-sm font-medium text-slate-700">Primary Goal</label>
                    <select id="goal" value={goal} onChange={e => setGoal(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                        <option value="build muscle">Build Muscle</option>
                        <option value="lose weight">Lose Weight</option>
                        <option value="improve endurance">Improve Endurance</option>
                        <option value="increase strength">Increase Strength</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-slate-700">Workout Duration (minutes)</label>
                    <select id="duration" value={duration} onChange={e => setDuration(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60">60 minutes</option>
                        <option value="90">90 minutes</option>
                    </select>
                </div>
            </div>
            <div>
                <label htmlFor="gym" className="block text-sm font-medium text-slate-700">Tailor to a Favorite Gym (optional)</label>
                <select id="gym" value={selectedGymId} onChange={e => setSelectedGymId(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm">
                    <option value="none">Any standard gym</option>
                    {favoriteGyms.map(gym => (
                        <option key={gym.id} value={gym.id}>{gym.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="workout-prompt" className="block text-sm font-medium text-slate-700">Additional Notes (optional)</label>
                <textarea
                    id="workout-prompt"
                    rows={2}
                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="e.g., avoid squats due to knee pain, focus on upper body..."
                />
            </div>
            <div className="flex flex-col sm:flex-row sm:space-x-4">
                <button
                    onClick={handleGeneratePlan}
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
                >
                    <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />
                    {loading ? 'Generating...' : generatedPlan ? 'Regenerate Plan' : 'Generate Plan'}
                </button>
                 {generatedPlan && !loading && (
                    <button
                        onClick={handleGeneratePlan}
                        disabled={loading}
                        className="mt-2 sm:mt-0 w-full inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-md shadow-sm text-slate-700 bg-white hover:bg-slate-50 disabled:bg-slate-200 disabled:cursor-not-allowed transition-colors"
                    >
                        Suggest Alternative
                    </button>
                )}
            </div>
        </div>

        {error && <div className="mt-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>}

        {loading && (
          <div className="mt-8 space-y-4 animate-pulse">
            <div className="h-60 bg-slate-200 rounded-xl"></div>
          </div>
        )}
        
        {generatedPlan && !loading && (
            <div className="mt-8">
              <WorkoutPlanCard plan={{ ...generatedPlan, id: 0 }} />
              <button
                onClick={handleSavePlan}
                disabled={isSaved}
                className="mt-4 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
              >
                <BookmarkIcon className="w-5 h-5 mr-2 -ml-1" />
                {isSaved ? 'Saved to Profile' : 'Save Plan'}
              </button>
            </div>
        )}

      </div>
    </div>
  );
};