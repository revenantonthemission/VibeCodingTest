import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { UserProfile, WorkoutPlan, WorkoutSession } from '../types';

const LOCAL_STORAGE_KEY = 'fitbridge_user_profile';

interface ProfileContextType {
  profile: UserProfile;
  isFavoriteGym: (gymId: number) => boolean;
  toggleFavoriteGym: (gymId: number) => void;
  saveWorkoutPlan: (plan: Omit<WorkoutPlan, 'id'>) => void;
  deleteWorkoutPlan: (planId: number) => void;
  logWorkout: (plan: WorkoutPlan) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

const defaultProfile: UserProfile = {
  favoriteGymIds: [],
  savedPlans: [],
  workoutHistory: [],
};

const loadProfileFromStorage = (): UserProfile => {
  try {
    const storedProfile = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storedProfile) return defaultProfile;
    const parsed = JSON.parse(storedProfile);
    // Ensure all keys are present, providing defaults for new features
    return { ...defaultProfile, ...parsed };
  } catch (error) {
    console.error("Failed to load profile from localStorage", error);
    return defaultProfile;
  }
};

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(loadProfileFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
    } catch (error)
      {
      console.error("Failed to save profile to localStorage", error);
    }
  }, [profile]);

  const isFavoriteGym = useCallback((gymId: number) => {
    return profile.favoriteGymIds.includes(gymId);
  }, [profile.favoriteGymIds]);

  const toggleFavoriteGym = useCallback((gymId: number) => {
    setProfile(prevProfile => {
      const isFavorited = prevProfile.favoriteGymIds.includes(gymId);
      const newFavoriteGymIds = isFavorited
        ? prevProfile.favoriteGymIds.filter(id => id !== gymId)
        : [...prevProfile.favoriteGymIds, gymId];
      return { ...prevProfile, favoriteGymIds: newFavoriteGymIds };
    });
  }, []);

  const saveWorkoutPlan = useCallback((plan: Omit<WorkoutPlan, 'id'>) => {
    setProfile(prevProfile => {
      const newPlan = { ...plan, id: Date.now() };
      const planExists = prevProfile.savedPlans.some(p => p.planName === newPlan.planName && p.description === newPlan.description);
      if (planExists) return prevProfile;
      return { ...prevProfile, savedPlans: [newPlan, ...prevProfile.savedPlans] };
    });
  }, []);

  const deleteWorkoutPlan = useCallback((planId: number) => {
    setProfile(prevProfile => ({
      ...prevProfile,
      savedPlans: prevProfile.savedPlans.filter(plan => plan.id !== planId)
    }));
  }, []);

  const logWorkout = useCallback((plan: WorkoutPlan) => {
    setProfile(prevProfile => {
        const { id, ...planSnapshot } = plan;
        const newSession: WorkoutSession = {
            id: Date.now(),
            planName: plan.planName,
            date: new Date().toISOString(),
            planSnapshot,
        };
        const newHistory = [newSession, ...(prevProfile.workoutHistory || [])];
        return { ...prevProfile, workoutHistory: newHistory };
    });
}, []);

  const value = { profile, isFavoriteGym, toggleFavoriteGym, saveWorkoutPlan, deleteWorkoutPlan, logWorkout };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = (): ProfileContextType => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};