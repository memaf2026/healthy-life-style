'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckCircle, Clock, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { createClient } from '@/lib/supabase/client'

interface WorkoutDayCardProps {
  day: any
  dayName: string
  isToday: boolean
}

export function WorkoutDayCard({ day, dayName, isToday }: WorkoutDayCardProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<string[]>(
    day.exercises?.filter((e: any) => e.is_completed).map((e: any) => e.id) || []
  )

  const isRestDay = day.workout_type === 'Rest'
  const isCompleted = day.is_completed

  async function toggleExercise(exerciseId: string) {
    const supabase = createClient()
    const isExerciseCompleted = completedExercises.includes(exerciseId)

    if (isExerciseCompleted) {
      setCompletedExercises(prev => prev.filter(id => id !== exerciseId))
    } else {
      setCompletedExercises(prev => [...prev, exerciseId])
    }

    await supabase
      .from('workout_items')
      .update({ is_completed: !isExerciseCompleted })
      .eq('id', exerciseId)
  }

  async function completeWorkout() {
    setIsLoading(true)
    const supabase = createClient()

    await supabase
      .from('workout_days')
      .update({
        is_completed: true,
        completed_at: new Date().toISOString(),
      })
      .eq('id', day.id)

    await supabase
      .from('workout_items')
      .update({ is_completed: true })
      .eq('workout_day_id', day.id)

    setIsLoading(false)
    router.refresh()
  }

  if (isRestDay) {
    return (
      <Card className={cn(isToday && 'ring-2 ring-primary')}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{dayName}</span>
            {isToday && (
              <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                Today
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="h-12 w-12 rounded-full bg-muted mx-auto flex items-center justify-center mb-3">
            <CheckCircle className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-medium">Rest Day</p>
          <p className="text-sm text-muted-foreground">Recovery & stretching</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn(
      isToday && 'ring-2 ring-primary',
      isCompleted && 'opacity-75'
    )}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div>
            <span>{dayName}</span>
            <p className="text-sm font-normal text-muted-foreground mt-1">
              {day.workout_type}
            </p>
          </div>
          <div className="text-right">
            {isToday && (
              <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full block mb-1">
                Today
              </span>
            )}
            {isCompleted && (
              <CheckCircle className="h-5 w-5 text-primary" />
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{day.duration_minutes} minutes</span>
        </div>

        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {day.exercises?.map((exercise: any) => (
            <div
              key={exercise.id}
              className="flex items-start gap-2 p-2 rounded border bg-card"
            >
              <Checkbox
                checked={completedExercises.includes(exercise.id)}
                onCheckedChange={() => toggleExercise(exercise.id)}
                disabled={isCompleted}
              />
              <div className="flex-1">
                <p className={cn(
                  'font-medium text-sm',
                  completedExercises.includes(exercise.id) && 'line-through text-muted-foreground'
                )}>
                  {exercise.exercise_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {exercise.sets} sets x {exercise.reps} | Rest: {exercise.rest_seconds}s
                </p>
              </div>
            </div>
          ))}
        </div>

        {!isCompleted && (
          <Button
            onClick={completeWorkout}
            disabled={isLoading}
            className="w-full"
            size="sm"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Completing...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Mark Complete
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
