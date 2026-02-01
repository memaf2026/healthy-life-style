'use server'

import { createClient } from '@/lib/supabase/server'
import { generatePlan } from '@/actions/plan-generation'
import type { OnboardingFormData, HealthMetrics } from '@/types'

export async function completeOnboarding(
  data: OnboardingFormData,
  metrics: HealthMetrics
) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  try {
    // Update profile
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        email: user.email!,
        name: data.name || null,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      })

    if (profileError) {
      console.error('Profile error:', profileError)
      return { error: 'Failed to update profile' }
    }

    // Create health profile
    const { error: healthError } = await supabase
      .from('health_profiles')
      .upsert({
        user_id: user.id,
        age: data.age,
        sex: data.sex || null,
        height_cm: data.height_cm,
        weight_kg: data.weight_kg,
        bmi: metrics.bmi,
        bmr: metrics.bmr,
        tdee: metrics.tdee,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id',
      })

    if (healthError) {
      console.error('Health profile error:', healthError)
      return { error: 'Failed to create health profile' }
    }

    // Deactivate any existing active goals
    await supabase
      .from('goals')
      .update({ is_active: false })
      .eq('user_id', user.id)
      .eq('is_active', true)

    // Create goal
    const { data: goalData, error: goalError } = await supabase
      .from('goals')
      .insert({
        user_id: user.id,
        goal_type: data.goal_type,
        target_weeks: data.target_weeks,
        workout_days_per_week: data.workout_days_per_week,
        session_minutes: data.session_minutes,
        fitness_level: data.fitness_level,
        training_location: data.training_location,
        equipment: data.equipment,
        dietary_preferences: data.dietary_preferences,
        allergies: data.allergies,
        excluded_foods: data.excluded_foods,
        injuries_or_conditions: data.injuries_or_conditions || null,
        calorie_target: metrics.calorieTarget,
        protein_g: metrics.proteinG,
        carbs_g: metrics.carbsG,
        fat_g: metrics.fatG,
        is_active: true,
      })
      .select()
      .single()

    if (goalError || !goalData) {
      console.error('Goal error:', goalError)
      return { error: 'Failed to create goal' }
    }

    // Generate the initial plan
    const planResult = await generatePlan(user.id, goalData.id, 1, data, metrics)

    if (planResult.error) {
      console.error('Plan generation error:', planResult.error)
      return { error: 'Failed to generate plan' }
    }

    return { success: true }
  } catch (error) {
    console.error('Onboarding error:', error)
    return { error: 'An unexpected error occurred' }
  }
}
