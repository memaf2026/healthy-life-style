import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { TodayWorkoutCard } from '@/components/dashboard/today-workout'
import { TodayMealsCard } from '@/components/dashboard/today-meals'
import { WeeklyOverviewCard } from '@/components/dashboard/weekly-overview'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { format } from 'date-fns'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Get user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('name')
    .eq('id', user.id)
    .single()

  // Get active goal
  const { data: goal } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  // Get active plan
  const { data: plan } = await supabase
    .from('plans')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  // Get health profile
  const { data: healthProfile } = await supabase
    .from('health_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const today = new Date()
  const dayOfWeek = today.getDay()

  // Get today's workout
  let todayWorkout = null
  let workoutItems: any[] = []

  if (plan) {
    const { data: workout } = await supabase
      .from('workout_days')
      .select('*')
      .eq('plan_id', plan.id)
      .eq('day_of_week', dayOfWeek)
      .single()

    todayWorkout = workout

    if (workout) {
      const { data: items } = await supabase
        .from('workout_items')
        .select('*')
        .eq('workout_day_id', workout.id)
        .order('order_index')

      workoutItems = items || []
    }
  }

  // Get today's meals
  let todayMeals: any[] = []
  let mealDay = null

  if (plan) {
    const { data: mDay } = await supabase
      .from('meal_days')
      .select('*')
      .eq('plan_id', plan.id)
      .eq('day_of_week', dayOfWeek)
      .single()

    mealDay = mDay

    if (mDay) {
      const { data: meals } = await supabase
        .from('meal_items')
        .select('*')
        .eq('meal_day_id', mDay.id)

      todayMeals = meals || []
    }
  }

  // Get weekly workout completion
  let weeklyWorkouts: any[] = []
  if (plan) {
    const { data: workouts } = await supabase
      .from('workout_days')
      .select('*')
      .eq('plan_id', plan.id)
      .order('day_of_week')

    weeklyWorkouts = workouts || []
  }

  const displayName = profile?.name || user.email?.split('@')[0] || 'there'
  const greeting = getGreeting()

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {greeting}, {displayName}!
        </h1>
        <p className="text-muted-foreground">
          {format(today, 'EEEE, MMMM d, yyyy')} - Week {plan?.week_number || 1}
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards
        goal={goal}
        healthProfile={healthProfile}
        weeklyWorkouts={weeklyWorkouts}
      />

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Today's Workout */}
        <TodayWorkoutCard
          workout={todayWorkout}
          exercises={workoutItems}
          planId={plan?.id}
        />

        {/* Today's Meals */}
        <TodayMealsCard
          meals={todayMeals}
          mealDay={mealDay}
          goal={goal}
        />
      </div>

      {/* Weekly Overview */}
      <WeeklyOverviewCard
        workouts={weeklyWorkouts}
        currentDay={dayOfWeek}
        goal={goal}
      />
    </div>
  )
}

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
