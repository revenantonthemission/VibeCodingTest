export enum CrowdLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Unknown = 'Unknown'
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Promotion {
  id: number;
  title: string;
  description: string;
}

export interface Report {
  id: number;
  issue: string;
  date: string;
  resolved: boolean;
}

export interface Inquiry {
  id: number;
  name: string;
  email: string;
  message: string;
  date: string;
  resolved: boolean;
}

export interface Gym {
  id: number;
  name: string;
  address: string;
  crowdLevel: CrowdLevel;
  lastCrowdLevelUpdate?: string;
  price: number;
  equipment: string[];
  rating: number;
  imageUrls: string[];
  reviews?: Review[];
  promotions?: Promotion[];
  reports?: Report[];
  inquiries?: Inquiry[];
}

export interface Workout {
  exercise: string;
  sets: number;
  reps: string;
  targetMuscle: string;
}

export interface WorkoutPlan {
  id: number;
  planName: string;
  description: string;
  workouts: Workout[];
}

export interface WorkoutSession {
  id: number;
  planName: string;
  date: string;
  planSnapshot: Omit<WorkoutPlan, 'id'>;
}

export interface UserProfile {
  favoriteGymIds: number[];
  savedPlans: WorkoutPlan[];
  workoutHistory: WorkoutSession[];
}
