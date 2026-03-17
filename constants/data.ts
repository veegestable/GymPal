/**
 * Static mock data for GymPal
 */

export const MOCK_USER = {
  name: 'Alex Johnson',
  age: 28,
  weight: 75,
  weightUnit: 'kg' as const,
  height: 178,
  gender: 'male' as const,
  goal: 'Build Muscle' as const,
  dailyCalorieTarget: 2400,
  streak: 14,
  totalWorkouts: 124,
  avgCalories: 2850,
};

export const MOCK_DAILY_NUTRITION = {
  consumed: 1840,
  target: 2400,
  protein: { current: 126, target: 180 },
  carbs: { current: 165, target: 300 },
  fat: { current: 64, target: 80 },
};

export const MOCK_WEEKLY_CALORIES = [
  { day: 'Mon', value: 2100 },
  { day: 'Tue', value: 2350 },
  { day: 'Wed', value: 1890 },
  { day: 'Thu', value: 2200 },
  { day: 'Fri', value: 2050 },
  { day: 'Sat', value: 1840 },
  { day: 'Sun', value: 0 },
];

export const MOCK_TODAY_WORKOUT = {
  name: 'Push Day',
  muscleGroup: 'Chest, Shoulders & Triceps',
  duration: 60,
  progress: 3,
  total: 6,
};

export const MOCK_ROUTINES = [
  {
    id: '1',
    name: 'Push Day',
    day: 'Monday',
    muscles: 'Chest/Triceps',
    sets: 18,
    duration: 65,
    difficulty: 'Intermediate' as const,
    exercises: [
      { id: 'e1', name: 'Bench Press', sets: 4, reps: 10, rest: 90 },
      { id: 'e2', name: 'Overhead Press', sets: 4, reps: 10, rest: 90 },
      { id: 'e3', name: 'Incline Dumbbell Press', sets: 3, reps: 12, rest: 60 },
      { id: 'e4', name: 'Tricep Pushdowns', sets: 3, reps: 15, rest: 45 },
    ],
  },
  {
    id: '2',
    name: 'Pull Day',
    day: 'Tuesday',
    muscles: 'Back/Biceps',
    sets: 20,
    duration: 75,
    difficulty: 'Advanced' as const,
    exercises: [
      { id: 'e5', name: 'Deadlift', sets: 4, reps: 8, rest: 120 },
      { id: 'e6', name: 'Pull-ups', sets: 4, reps: 10, rest: 90 },
      { id: 'e7', name: 'Barbell Row', sets: 4, reps: 10, rest: 90 },
      { id: 'e8', name: 'Bicep Curls', sets: 3, reps: 12, rest: 60 },
    ],
  },
  {
    id: '3',
    name: 'Leg Day Extreme',
    day: 'Thursday',
    muscles: 'Legs',
    sets: 22,
    duration: 80,
    difficulty: 'Expert' as const,
    exercises: [
      { id: 'e9', name: 'Squat', sets: 4, reps: 10, rest: 120 },
      { id: 'e10', name: 'Romanian Deadlift', sets: 4, reps: 10, rest: 90 },
      { id: 'e11', name: 'Leg Press', sets: 4, reps: 12, rest: 90 },
    ],
  },
];

export const MOCK_SCHEDULE = [
  {
    id: 's1',
    workoutName: 'Leg Day',
    time: '08:30',
    duration: 45,
    reminder: true,
    relativeTime: '15m',
    note: 'Prepare your pre-workout',
  },
  {
    id: 's2',
    workoutName: 'Cardio Blast',
    time: '17:00',
    duration: 30,
    reminder: false,
  },
];

export const MOCK_MEALS = {
  breakfast: [
    { id: 'f1', name: 'Oatmeal with banana', serving: '1 bowl', kcal: 320, protein: 8, carbs: 58, fat: 6 },
  ],
  lunch: [
    { id: 'f2', name: 'Grilled chicken salad', serving: '1 large bowl', kcal: 420, protein: 45, carbs: 22, fat: 18 },
  ],
  dinner: [],
  snacks: [
    { id: 'f3', name: 'Greek yogurt', serving: '150g', kcal: 95, protein: 10, carbs: 6, fat: 5 },
  ],
};

export const MOCK_WATER = { current: 2.1, target: 3 };

export const MOCK_GYMS = [
  { id: 'g1', name: 'FitLife Gym', distance: 0.8, rating: 4.8, open: true, address: '123 Main St', image: null },
  { id: 'g2', name: 'Power House', distance: 1.2, rating: 4.5, open: false, address: '456 Oak Ave', image: null },
];

export const MOCK_CHAT_PROMPTS = [
  'Post-leg day meal?',
  'Is this good for cutting?',
  '5-day split',
  'What should I eat after leg day?',
  'Create me a leg finisher',
];
