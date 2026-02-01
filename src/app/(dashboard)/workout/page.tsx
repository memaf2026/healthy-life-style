import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { WorkoutDayCard } from '@/components/dashboard/workout-day-card'
import { Dumbbell } from 'lucide-react'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default async function WorkoutPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Get active plan
  const { data: plan } = await supabase
    .from('plans')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  // Get all workout days for the plan
  let workoutDays: any[] = []
  if (plan) {
    const { data: days } = await supabase
      .from('workout_days')
      .select('*')
      .eq('plan_id', plan.id)
      .order('day_of_week')

    workoutDays = days || []
  }

  // Get exercises for each workout day
  const workoutDaysWithExercises = await Promise.all(
    workoutDays.map(async (day) => {
      const { data: exercises } = await supabase
        .from('workout_items')
        .select('*')
        .eq('workout_day_id', day.id)
        .order('order_index')

      return {
        ...day,
        exercises: exercises || [],
      }
    })
  )

  const today = new Date().getDay()

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          Weekly Workout Plan
        </h1>
        <p className="text-muted-foreground">
          Week {plan?.week_number || 1} - Your personalized workout schedule
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {workoutDaysWithExercises.map((day) => (
          <WorkoutDayCard
            key={day.id}
            day={day}
            dayName={DAYS[day.day_of_week]}
            isToday={day.day_of_week === today}
          />
        ))}
      </div>
    </div>
  )
}
