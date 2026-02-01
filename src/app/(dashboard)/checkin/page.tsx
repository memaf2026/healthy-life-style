import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckinForm } from '@/components/dashboard/checkin-form'
import { CheckinHistory } from '@/components/dashboard/checkin-history'
import { ClipboardCheck, TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default async function CheckinPage() {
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

  // Get active goal
  const { data: goal } = await supabase
    .from('goals')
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

  // Get check-in history
  const { data: checkins } = await supabase
    .from('checkins')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10)

  // Calculate workout adherence for current week
  let workoutAdherence = 0
  if (plan) {
    const { data: workoutDays } = await supabase
      .from('workout_days')
      .select('*')
      .eq('plan_id', plan.id)
      .neq('workout_type', 'Rest')

    const totalWorkouts = workoutDays?.length || 0
    const completedWorkouts = workoutDays?.filter(w => w.is_completed).length || 0
    workoutAdherence = totalWorkouts > 0 ? Math.round((completedWorkouts / totalWorkouts) * 100) : 0
  }

  // Check if already checked in this week
  const currentWeekCheckin = checkins?.find(
    c => c.plan_id === plan?.id && c.week_number === plan?.week_number
  )

  // Weight trend
  const weightTrend = checkins && checkins.length >= 2
    ? checkins[0].weight_kg - checkins[1].weight_kg
    : 0

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <ClipboardCheck className="h-8 w-8 text-primary" />
          Weekly Check-in
        </h1>
        <p className="text-muted-foreground">
          Track your progress and adjust your plan
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Current Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Current Progress</CardTitle>
            <CardDescription>Week {plan?.week_number || 1} of {goal?.target_weeks || '-'}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Starting Weight</p>
                <p className="text-2xl font-bold">{healthProfile?.weight_kg || '-'} kg</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Current Weight</p>
                <p className="text-2xl font-bold">
                  {checkins?.[0]?.weight_kg || healthProfile?.weight_kg || '-'} kg
                </p>
              </div>
            </div>

            {weightTrend !== 0 && (
              <div className="flex items-center gap-2">
                {weightTrend < 0 ? (
                  <>
                    <TrendingDown className="h-5 w-5 text-green-500" />
                    <span className="text-green-500 font-medium">
                      {Math.abs(weightTrend).toFixed(1)} kg lost since last check-in
                    </span>
                  </>
                ) : weightTrend > 0 ? (
                  <>
                    <TrendingUp className="h-5 w-5 text-amber-500" />
                    <span className="text-amber-500 font-medium">
                      {weightTrend.toFixed(1)} kg gained since last check-in
                    </span>
                  </>
                ) : (
                  <>
                    <Minus className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">Weight stable</span>
                  </>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Workout Adherence</p>
                <p className="text-xl font-bold text-primary">{workoutAdherence}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Goal</p>
                <p className="text-xl font-bold capitalize">
                  {goal?.goal_type?.replace('_', ' ') || '-'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Check-in Form */}
        <CheckinForm
          userId={user.id}
          planId={plan?.id}
          goalId={goal?.id}
          weekNumber={plan?.week_number || 1}
          currentWeight={healthProfile?.weight_kg || 70}
          workoutAdherence={workoutAdherence}
          hasCheckedIn={!!currentWeekCheckin}
        />
      </div>

      {/* Check-in History */}
      <CheckinHistory checkins={checkins || []} />
    </div>
  )
}
