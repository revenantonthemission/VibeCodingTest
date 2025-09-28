import { useState, useEffect } from 'react';
import type { Gym } from '../types';
import { CrowdLevel } from '../types';

const mockGyms: Gym[] = [
  {
    id: 1,
    name: 'Powerhouse Fitness Center',
    address: '123 Muscle St, Workout City',
    crowdLevel: CrowdLevel.Medium,
    lastCrowdLevelUpdate: new Date(Date.now() - 15 * 60000).toISOString(),
    price: 50,
    equipment: ['Squat Rack', 'Bench Press', 'Dumbbells', 'Treadmill', 'Leg Press', 'Cable Machine'],
    rating: 4.8,
    imageUrls: [
        'https://picsum.photos/seed/gym1a/800/600',
        'https://picsum.photos/seed/gym1b/800/600',
        'https://picsum.photos/seed/gym1c/800/600'
    ],
    reviews: [
      { id: 1, author: 'Alex P.', rating: 5, comment: 'Best equipment in town! Super clean.', date: '2024-07-15' },
      { id: 2, author: 'Maria G.', rating: 4, comment: 'Great gym, gets a bit busy after 5 PM.', date: '2024-07-10' }
    ],
    promotions: [
      { id: 1, title: 'Summer Special', description: 'Sign up now and get 2 free personal training sessions!' }
    ],
    inquiries: [
        { id: 1, name: 'Mike Ross', email: 'mike@example.com', message: 'Do you offer day passes?', date: new Date(Date.now() - 2 * 24 * 60 * 60000).toISOString(), resolved: false }
    ]
  },
  {
    id: 2,
    name: 'Cardio Kings',
    address: '456 Endurance Ave, Runnerstown',
    crowdLevel: CrowdLevel.Low,
    lastCrowdLevelUpdate: new Date(Date.now() - 5 * 60000).toISOString(),
    price: 35,
    equipment: ['Treadmill', 'Elliptical', 'Stationary Bike', 'Rowing Machine', 'Stair Climber'],
    rating: 4.5,
    imageUrls: [
        'https://picsum.photos/seed/gym2a/800/600',
        'https://picsum.photos/seed/gym2b/800/600'
    ],
    reviews: [
      { id: 3, author: 'Chris R.', rating: 5, comment: 'Perfect for my marathon training. Never have to wait for a machine.', date: '2024-06-20' }
    ]
  },
  {
    id: 3,
    name: 'Iron Temple Gym',
    address: '789 Strength Blvd, Olympia',
    crowdLevel: CrowdLevel.High,
    lastCrowdLevelUpdate: new Date(Date.now() - 35 * 60000).toISOString(),
    price: 70,
    equipment: ['Deadlift Platform', 'Power Rack', 'Leg Press', 'Cable Crossover', 'Dumbbells up to 150lbs'],
    rating: 4.9,
    imageUrls: [
        'https://picsum.photos/seed/gym3a/800/600',
        'https://picsum.photos/seed/gym3b/800/600',
        'https://picsum.photos/seed/gym3c/800/600',
        'https://picsum.photos/seed/gym3d/800/600'
    ],
    reviews: [
      { id: 4, author: 'Sam "The Tank" T.', rating: 5, comment: 'A true lifter\'s paradise. If you\'re serious about strength, this is the place.', date: '2024-07-18' }
    ],
    promotions: [
      { id: 2, title: 'Powerlifter\'s Welcome', description: '10% off membership for competitive athletes.' }
    ],
    inquiries: [
        { id: 2, name: 'Jessica Pearson', email: 'jess@example.com', message: 'What are the personal training rates?', date: new Date(Date.now() - 1 * 24 * 60 * 60000).toISOString(), resolved: true },
        { id: 3, name: 'Harvey Specter', email: 'harvey@example.com', message: 'Can I bring a guest?', date: new Date(Date.now() - 3 * 24 * 60 * 60000).toISOString(), resolved: false }
    ]
  },
  {
    id: 4,
    name: 'Zen Yoga & Fitness',
    address: '101 Peace Rd, Wellness Valley',
    crowdLevel: CrowdLevel.Low,
    lastCrowdLevelUpdate: new Date(Date.now() - 120 * 60000).toISOString(),
    price: 60,
    equipment: ['Yoga Mats', 'Kettlebells', 'Resistance Bands', 'Pilates Reformer'],
    rating: 4.7,
    imageUrls: [
        'https://picsum.photos/seed/gym4a/800/600'
    ],
    reviews: []
  },
   {
    id: 5,
    name: 'City Flex',
    address: '210 Downtown Core, Metroplis',
    crowdLevel: CrowdLevel.Medium,
    lastCrowdLevelUpdate: new Date(Date.now() - 25 * 60000).toISOString(),
    price: 55,
    equipment: ['Smith Machine', 'Dumbbells', 'Lat Pulldown', 'Treadmill', 'Hip Thrust Machine'],
    rating: 4.6,
    imageUrls: [
        'https://picsum.photos/seed/gym5a/800/600',
        'https://picsum.photos/seed/gym5b/800/600'
    ],
    reviews: [
        { id: 5, author: 'Jessica L.', rating: 4, comment: 'Convenient location and has everything I need for a quick workout.', date: '2024-07-01' }
    ]
  },
  {
    id: 6,
    name: 'The Fitness Hub',
    address: '333 Community Dr, Suburbia',
    crowdLevel: CrowdLevel.High,
    lastCrowdLevelUpdate: new Date(Date.now() - 45 * 60000).toISOString(),
    price: 45,
    equipment: ['Squat Rack', 'Bench Press', 'Elliptical', 'Rowing Machine', 'Assault Bike'],
    rating: 4.4,
    imageUrls: [
        'https://picsum.photos/seed/gym6a/800/600',
        'https://picsum.photos/seed/gym6b/800/600',
        'https://picsum.photos/seed/gym6c/800/600'
    ],
    promotions: [
        {id: 3, title: "Family Discount", description: "Get 15% off when you sign up with a family member."}
    ],
    reviews: [
        { id: 6, author: 'David C.', rating: 4, comment: 'Good value for the price, but it can be hard to get a squat rack during peak hours.', date: '2024-06-28' },
        { id: 7, author: 'Emily S.', rating: 5, comment: 'The community here is great and the classes are fantastic!', date: '2024-07-12' }
    ]
  }
];

export const useGymData = () => {
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      try {
        setGyms(mockGyms);
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    }, 1000); // Simulate network delay

    return () => clearTimeout(timer);
  }, []);

  return { gyms, loading, error };
};
