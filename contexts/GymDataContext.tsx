import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Gym, Review, Report, CrowdLevel, Promotion, Inquiry } from '../types';
import { useGymData as useMockGymData } from '../hooks/useGymData';

const LOCAL_STORAGE_KEY_GYMS = 'fitbridge_gym_data';

interface GymDataContextType {
  gyms: Gym[];
  loading: boolean;
  error: Error | null;
  getGymById: (id: number) => Gym | undefined;
  addReview: (gymId: number, reviewData: Omit<Review, 'id' | 'date'>) => void;
  updateCrowdLevel: (gymId: number, newLevel: CrowdLevel) => void;
  addReport: (gymId: number, issue: string) => void;
  resolveReport: (gymId: number, reportId: number) => void;
  updateGymDetails: (gymId: number, details: Partial<Pick<Gym, 'name' | 'address' | 'price' | 'equipment'>>) => void;
  addPromotion: (gymId: number, promotion: Omit<Promotion, 'id'>) => void;
  deletePromotion: (gymId: number, promotionId: number) => void;
  addInquiry: (gymId: number, inquiryData: Omit<Inquiry, 'id' | 'date' | 'resolved'>) => void;
  resolveInquiry: (gymId: number, inquiryId: number) => void;
}

const GymDataContext = createContext<GymDataContextType | undefined>(undefined);

const loadGymsFromStorage = (): Gym[] | null => {
    try {
        const stored = window.localStorage.getItem(LOCAL_STORAGE_KEY_GYMS);
        return stored ? JSON.parse(stored) : null;
    } catch (error) {
        console.error("Failed to load gyms from localStorage", error);
        return null;
    }
};

const saveGymsToStorage = (gyms: Gym[]) => {
    try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY_GYMS, JSON.stringify(gyms));
    } catch (error) {
        console.error("Failed to save gyms to localStorage", error);
    }
};

export const GymDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { gyms: initialGyms, loading: mockLoading, error: mockError } = useMockGymData();
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!mockLoading) {
      const storedGyms = loadGymsFromStorage();
      if (storedGyms) {
        setGyms(storedGyms);
      } else if (initialGyms.length > 0) {
        setGyms(initialGyms);
        saveGymsToStorage(initialGyms);
      }
      setLoading(false);
      setError(mockError);
    }
  }, [initialGyms, mockLoading, mockError]);
  
  const updateAndSaveGyms = (updater: (currentGyms: Gym[]) => Gym[]) => {
    const newGyms = updater(gyms);
    setGyms(newGyms);
    saveGymsToStorage(newGyms);
  };

  const addReview = useCallback((gymId: number, reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
        ...reviewData,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
    };

    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => 
        gym.id === gymId 
          ? { ...gym, reviews: [newReview, ...(gym.reviews || [])] } 
          : gym
      )
    );
  }, [gyms]);

  const updateCrowdLevel = useCallback((gymId: number, newLevel: CrowdLevel) => {
    updateAndSaveGyms(currentGyms =>
      currentGyms.map(gym =>
        gym.id === gymId ? { ...gym, crowdLevel: newLevel, lastCrowdLevelUpdate: new Date().toISOString() } : gym
      )
    );
  }, [gyms]);

  const addReport = useCallback((gymId: number, issue: string) => {
    const newReport: Report = {
      id: Date.now(),
      issue,
      date: new Date().toISOString(),
      resolved: false,
    };
    updateAndSaveGyms(currentGyms =>
      currentGyms.map(gym =>
        gym.id === gymId
          ? { ...gym, reports: [...(gym.reports || []), newReport] }
          : gym
      )
    );
  }, [gyms]);
  
  const resolveReport = useCallback((gymId: number, reportId: number) => {
    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => {
        if (gym.id === gymId) {
          const updatedReports = (gym.reports || []).map(report => 
            report.id === reportId ? { ...report, resolved: true } : report
          );
          return { ...gym, reports: updatedReports };
        }
        return gym;
      })
    );
  }, [gyms]);

  const updateGymDetails = useCallback((gymId: number, details: Partial<Pick<Gym, 'name' | 'address' | 'price' | 'equipment'>>) => {
    updateAndSaveGyms(currentGyms =>
      currentGyms.map(gym =>
        gym.id === gymId ? { ...gym, ...details } : gym
      )
    );
  }, [gyms]);

  const addPromotion = useCallback((gymId: number, promotion: Omit<Promotion, 'id'>) => {
    const newPromotion: Promotion = { ...promotion, id: Date.now() };
    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => 
        gym.id === gymId
          ? { ...gym, promotions: [...(gym.promotions || []), newPromotion] }
          : gym
      )
    );
  }, [gyms]);

  const deletePromotion = useCallback((gymId: number, promotionId: number) => {
    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => 
        gym.id === gymId
          ? { ...gym, promotions: (gym.promotions || []).filter(p => p.id !== promotionId) }
          : gym
      )
    );
  }, [gyms]);

  const addInquiry = useCallback((gymId: number, inquiryData: Omit<Inquiry, 'id' | 'date' | 'resolved'>) => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: Date.now(),
      date: new Date().toISOString(),
      resolved: false,
    };
    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => 
        gym.id === gymId 
          ? { ...gym, inquiries: [newInquiry, ...(gym.inquiries || [])] } 
          : gym
      )
    );
  }, [gyms]);

  const resolveInquiry = useCallback((gymId: number, inquiryId: number) => {
    updateAndSaveGyms(currentGyms => 
      currentGyms.map(gym => {
        if (gym.id === gymId) {
          const updatedInquiries = (gym.inquiries || []).map(inquiry => 
            inquiry.id === inquiryId ? { ...inquiry, resolved: true } : inquiry
          );
          return { ...gym, inquiries: updatedInquiries };
        }
        return gym;
      })
    );
  }, [gyms]);


  const getGymById = useCallback((id: number): Gym | undefined => {
    return gyms.find(gym => gym.id === id);
  }, [gyms]);

  const value = { gyms, loading, error, getGymById, addReview, updateCrowdLevel, addReport, resolveReport, updateGymDetails, addPromotion, deletePromotion, addInquiry, resolveInquiry };

  return (
    <GymDataContext.Provider value={value}>
      {children}
    </GymDataContext.Provider>
  );
};

export const useGyms = (): GymDataContextType => {
  const context = useContext(GymDataContext);
  if (context === undefined) {
    throw new Error('useGyms must be used within a GymDataProvider');
  }
  return context;
};
