'use server'

import { createClient } from '@/lib/supabase/server'
import { regeneratePlan } from '@/actions/plan-generation'
import type { CheckinFormData } from '@/lib/validations/checkin'

interface SubmitCheckinParams extends CheckinFormData {
  userId: string
  planId: string
  goalId: string
  weekNumber: number
}

export async function submitCheckin({
  userId,
  planId,
  goalId,
  weekNumber,
  weight_kg,
  workout_adherence_percent,
  nutrition_adherence_percent,
  notes,
}: SubmitCheckinParams) {
  const supabase = await createClient()

  try {
    // Create the check-in record
    const { error: checkinError } = await supabase
      .from('checkins')
      .insert({
        user_id: userId,
        plan_id: planId,
        week_number: weekNumber,
        weight_kg,
        workout_adherence_percent,
        nutrition_adherence_percent,
        notes: notes || null,
      })

    if (checkinError) {
      console.error('Checkin error:', checkinError)
      return { error: 'Failed to save check-in' }
    }

    // Update health profile with new weight
    const { error: healthError } = await supabase
      .from('health_profiles')
      .update({
        weight_kg,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)

    if (healthError) {
      console.error('Health profile update error:', healthError)
    }

    // Get the goal to check if we should generate next week's plan
    const { data: goal } = await supabase
      .from('goals')
      .select('target_weeks')
      .eq('id', goalId)
      .single()

    // Generate next week's plan if we haven't reached the target
    let regenerated = false
    if (goal && weekNumber < goal.target_weeks) {
      const result = await regeneratePlan(userId, goalId)
      if (!result.error) {
        regenerated = true
      }
    }

    return { success: true, regenerated }
  } catch (error) {
    console.error('Submit checkin error:', error)
    return { error: 'An unexpected error occurred' }
  }
}
