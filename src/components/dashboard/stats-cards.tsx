'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Target, Flame, Dumbbell, TrendingUp } from 'lucide-react'

interface StatsCardsProps {
  goal: any
  healthProfile: any
  weeklyWorkouts: any[]
}

export function StatsCards({ goal, healthProfile, weeklyWorkouts }: StatsCardsProps) {
  const completedWorkouts = weeklyWorkouts?.filter(w => w.is_completed).length || 0
  const totalWorkoutDays = goal?.workout_days_per_week || 0
  const workoutProgress = totalWorkoutDays > 0 ? Math.round((completedWorkouts / totalWorkoutDays) * 100) : 0

  const stats = [
    {
      title: 'Daily Calories',
      value: goal?.calorie_target || '-',
      subtitle: 'Target',
      icon: Flame,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      title: 'Protein Goal',
      value: `${goal?.protein_g || '-'}g`,
      subtitle: 'Daily',
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Workouts',
      value: `${completedWorkouts}/${totalWorkoutDays}`,
      subtitle: `${workoutProgress}% complete`,
      icon: Dumbbell,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Current Weight',
      value: `${healthProfile?.weight_kg || '-'} kg`,
      subtitle: `BMI: ${healthProfile?.bmi || '-'}`,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`rounded-lg p-2.5 ${stat.bgColor}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
