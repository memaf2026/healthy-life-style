import { z } from 'zod'

export const checkinSchema = z.object({
  weight_kg: z.coerce
    .number()
    .min(30, 'Weight must be at least 30 kg')
    .max(300, 'Weight must be less than 300 kg'),
  workout_adherence_percent: z.coerce
    .number()
    .min(0, 'Adherence cannot be negative')
    .max(100, 'Adherence cannot exceed 100%'),
  nutrition_adherence_percent: z.coerce
    .number()
    .min(0, 'Adherence cannot be negative')
    .max(100, 'Adherence cannot exceed 100%'),
  notes: z.string().max(1000).optional(),
})

export type CheckinFormData = z.infer<typeof checkinSchema>
