export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type GoalType = 'lose_weight' | 'gain_muscle' | 'maintain' | 'general_fitness'
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced'
export type TrainingLocation = 'home' | 'gym'
export type Equipment = 'none' | 'dumbbells' | 'bands' | 'full_gym'
export type Sex = 'male' | 'female' | 'other'
export type MealType = 'breakfast' | 'snack1' | 'lunch' | 'snack2' | 'dinner'
export type DifficultyLevel = 'easy' | 'medium' | 'hard'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          name: string | null
          avatar_url: string | null
          onboarding_completed: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name?: string | null
          avatar_url?: string | null
          onboarding_completed?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          avatar_url?: string | null
          onboarding_completed?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      health_profiles: {
        Row: {
          id: string
          user_id: string
          age: number
          sex: Sex | null
          height_cm: number
          weight_kg: number
          bmi: number
          bmr: number
          tdee: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          age: number
          sex?: Sex | null
          height_cm: number
          weight_kg: number
          bmi?: number
          bmr?: number
          tdee?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          age?: number
          sex?: Sex | null
          height_cm?: number
          weight_kg?: number
          bmi?: number
          bmr?: number
          tdee?: number
          created_at?: string
          updated_at?: string
        }
      }
      goals: {
        Row: {
          id: string
          user_id: string
          goal_type: GoalType
          target_weeks: number
          workout_days_per_week: number
          session_minutes: number
          fitness_level: FitnessLevel
          training_location: TrainingLocation
          equipment: Equipment
          dietary_preferences: string[]
          allergies: string[]
          excluded_foods: string[]
          injuries_or_conditions: string | null
          calorie_target: number
          protein_g: number
          carbs_g: number
          fat_g: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          goal_type: GoalType
          target_weeks: number
          workout_days_per_week: number
          session_minutes: number
          fitness_level: FitnessLevel
          training_location: TrainingLocation
          equipment: Equipment
          dietary_preferences?: string[]
          allergies?: string[]
          excluded_foods?: string[]
          injuries_or_conditions?: string | null
          calorie_target?: number
          protein_g?: number
          carbs_g?: number
          fat_g?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          goal_type?: GoalType
          target_weeks?: number
          workout_days_per_week?: number
          session_minutes?: number
          fitness_level?: FitnessLevel
          training_location?: TrainingLocation
          equipment?: Equipment
          dietary_preferences?: string[]
          allergies?: string[]
          excluded_foods?: string[]
          injuries_or_conditions?: string | null
          calorie_target?: number
          protein_g?: number
          carbs_g?: number
          fat_g?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      plans: {
        Row: {
          id: string
          user_id: string
          goal_id: string
          week_number: number
          start_date: string
          end_date: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          goal_id: string
          week_number: number
          start_date: string
          end_date: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          goal_id?: string
          week_number?: number
          start_date?: string
          end_date?: string
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      workout_days: {
        Row: {
          id: string
          plan_id: string
          day_of_week: number
          workout_type: string
          focus_area: string
          duration_minutes: number
          is_completed: boolean
          completed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          plan_id: string
          day_of_week: number
          workout_type: string
          focus_area: string
          duration_minutes: number
          is_completed?: boolean
          completed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          plan_id?: string
          day_of_week?: number
          workout_type?: string
          focus_area?: string
          duration_minutes?: number
          is_completed?: boolean
          completed_at?: string | null
          created_at?: string
        }
      }
      workout_items: {
        Row: {
          id: string
          workout_day_id: string
          exercise_name: string
          sets: number
          reps: string
          rest_seconds: number
          notes: string | null
          order_index: number
          is_completed: boolean
          created_at: string
        }
        Insert: {
          id?: string
          workout_day_id: string
          exercise_name: string
          sets: number
          reps: string
          rest_seconds: number
          notes?: string | null
          order_index: number
          is_completed?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          workout_day_id?: string
          exercise_name?: string
          sets?: number
          reps?: string
          rest_seconds?: number
          notes?: string | null
          order_index?: number
          is_completed?: boolean
          created_at?: string
        }
      }
      meal_days: {
        Row: {
          id: string
          plan_id: string
          day_of_week: number
          total_calories: number
          total_protein: number
          total_carbs: number
          total_fat: number
          created_at: string
        }
        Insert: {
          id?: string
          plan_id: string
          day_of_week: number
          total_calories?: number
          total_protein?: number
          total_carbs?: number
          total_fat?: number
          created_at?: string
        }
        Update: {
          id?: string
          plan_id?: string
          day_of_week?: number
          total_calories?: number
          total_protein?: number
          total_carbs?: number
          total_fat?: number
          created_at?: string
        }
      }
      meal_items: {
        Row: {
          id: string
          meal_day_id: string
          meal_type: MealType
          meal_name: string
          description: string | null
          calories: number
          protein_g: number
          carbs_g: number
          fat_g: number
          ingredients: string[]
          alternatives: string[]
          is_halal: boolean
          created_at: string
        }
        Insert: {
          id?: string
          meal_day_id: string
          meal_type: MealType
          meal_name: string
          description?: string | null
          calories: number
          protein_g: number
          carbs_g: number
          fat_g: number
          ingredients?: string[]
          alternatives?: string[]
          is_halal?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          meal_day_id?: string
          meal_type?: MealType
          meal_name?: string
          description?: string | null
          calories?: number
          protein_g?: number
          carbs_g?: number
          fat_g?: number
          ingredients?: string[]
          alternatives?: string[]
          is_halal?: boolean
          created_at?: string
        }
      }
      checkins: {
        Row: {
          id: string
          user_id: string
          plan_id: string
          week_number: number
          weight_kg: number
          workout_adherence_percent: number
          nutrition_adherence_percent: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan_id: string
          week_number: number
          weight_kg: number
          workout_adherence_percent: number
          nutrition_adherence_percent: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan_id?: string
          week_number?: number
          weight_kg?: number
          workout_adherence_percent?: number
          nutrition_adherence_percent?: number
          notes?: string | null
          created_at?: string
        }
      }
      exercise_templates: {
        Row: {
          id: string
          name: string
          category: string
          muscle_groups: string[]
          equipment_needed: Equipment[]
          difficulty: FitnessLevel
          instructions: string
          is_home_friendly: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          category: string
          muscle_groups: string[]
          equipment_needed: Equipment[]
          difficulty: FitnessLevel
          instructions: string
          is_home_friendly?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string
          muscle_groups?: string[]
          equipment_needed?: Equipment[]
          difficulty?: FitnessLevel
          instructions?: string
          is_home_friendly?: boolean
          created_at?: string
        }
      }
      meal_templates: {
        Row: {
          id: string
          name: string
          meal_type: MealType
          calories: number
          protein_g: number
          carbs_g: number
          fat_g: number
          ingredients: string[]
          instructions: string
          is_halal: boolean
          dietary_tags: string[]
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          meal_type: MealType
          calories: number
          protein_g: number
          carbs_g: number
          fat_g: number
          ingredients: string[]
          instructions: string
          is_halal?: boolean
          dietary_tags?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          meal_type?: MealType
          calories?: number
          protein_g?: number
          carbs_g?: number
          fat_g?: number
          ingredients?: string[]
          instructions?: string
          is_halal?: boolean
          dietary_tags?: string[]
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
