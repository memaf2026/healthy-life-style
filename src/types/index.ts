export * from './database'

// Onboarding form types
export interface OnboardingStep1Data {
  name?: string
  age: number
  sex?: 'male' | 'female' | 'other'
  height_cm: number
  weight_kg: number
}

export interface OnboardingStep2Data {
  goal_type: 'lose_weight' | 'gain_muscle' | 'maintain' | 'general_fitness'
  target_weeks: number
  workout_days_per_week: number
  session_minutes: number
}

export interface OnboardingStep3Data {
  fitness_level: 'beginner' | 'intermediate' | 'advanced'
  training_location: 'home' | 'gym'
  equipment: 'none' | 'dumbbells' | 'bands' | 'full_gym'
}

export interface OnboardingStep4Data {
  dietary_preferences: string[]
  allergies: string[]
  excluded_foods: string[]
  injuries_or_conditions?: string
}

export interface OnboardingFormData extends
  OnboardingStep1Data,
  OnboardingStep2Data,
  OnboardingStep3Data,
  OnboardingStep4Data {}

// Calculated metrics
export interface HealthMetrics {
  bmi: number
  bmiCategory: string
  bmr: number
  tdee: number
  calorieTarget: number
  proteinG: number
  carbsG: number
  fatG: number
}

// Dashboard types
export interface TodayWorkout {
  id: string
  workout_type: string
  focus_area: string
  duration_minutes: number
  is_completed: boolean
  exercises: WorkoutExercise[]
}

export interface WorkoutExercise {
  id: string
  exercise_name: string
  sets: number
  reps: string
  rest_seconds: number
  notes: string | null
  is_completed: boolean
  order_index: number
}

export interface TodayMeals {
  meals: MealSummary[]
  totals: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
}

export interface MealSummary {
  id: string
  meal_type: string
  meal_name: string
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
  ingredients: string[]
}

export interface WeeklyOverview {
  workoutDays: {
    day: number
    workout_type: string
    is_completed: boolean
    is_rest_day: boolean
  }[]
  mealAdherence: number
  workoutAdherence: number
}

// Grocery list
export interface GroceryItem {
  name: string
  quantity: string
  category: string
}

export interface GroceryList {
  items: GroceryItem[]
  generatedAt: string
}
