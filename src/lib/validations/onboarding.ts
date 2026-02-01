import { z } from 'zod'

export const step1Schema = z.object({
  name: z.string().max(100).optional(),
  age: z.coerce
    .number()
    .min(13, 'You must be at least 13 years old')
    .max(120, 'Please enter a valid age'),
  sex: z.enum(['male', 'female', 'other']).optional(),
  height_cm: z.coerce
    .number()
    .min(100, 'Height must be at least 100 cm')
    .max(250, 'Height must be less than 250 cm'),
  weight_kg: z.coerce
    .number()
    .min(30, 'Weight must be at least 30 kg')
    .max(300, 'Weight must be less than 300 kg'),
})

export const step2Schema = z.object({
  goal_type: z.enum(['lose_weight', 'gain_muscle', 'maintain', 'general_fitness'], {
    required_error: 'Please select a goal',
  }),
  target_weeks: z.coerce
    .number()
    .min(4, 'Minimum 4 weeks')
    .max(12, 'Maximum 12 weeks'),
  workout_days_per_week: z.coerce
    .number()
    .min(2, 'Minimum 2 workout days')
    .max(6, 'Maximum 6 workout days'),
  session_minutes: z.coerce
    .number()
    .min(20, 'Minimum 20 minutes per session')
    .max(90, 'Maximum 90 minutes per session'),
})

export const step3Schema = z.object({
  fitness_level: z.enum(['beginner', 'intermediate', 'advanced'], {
    required_error: 'Please select your fitness level',
  }),
  training_location: z.enum(['home', 'gym'], {
    required_error: 'Please select where you will train',
  }),
  equipment: z.enum(['none', 'dumbbells', 'bands', 'full_gym'], {
    required_error: 'Please select available equipment',
  }),
})

export const step4Schema = z.object({
  dietary_preferences: z.array(z.string()).default(['halal']),
  allergies: z.array(z.string()).default([]),
  excluded_foods: z.array(z.string()).default([]),
  injuries_or_conditions: z.string().max(500).optional(),
})

export const onboardingSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)

export type Step1FormData = z.infer<typeof step1Schema>
export type Step2FormData = z.infer<typeof step2Schema>
export type Step3FormData = z.infer<typeof step3Schema>
export type Step4FormData = z.infer<typeof step4Schema>
export type OnboardingFormData = z.infer<typeof onboardingSchema>
