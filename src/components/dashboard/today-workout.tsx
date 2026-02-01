'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Dumbbell, Clock, ArrowRight, CheckCircle, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface TodayWorkoutCardProps {
  workout: any
  exercises: any[]
  planId?: string
}

export function TodayWorkoutCard({ workout, exercises, planId }: TodayWorkoutCardProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<string[]>(
    exercises.filter(e => e.is_completed).map(e => e.id)
  )

  const isRestDay = workout?.workout_type === 'Rest'
  const isCompleted = workout?.is_completed

  async function toggleExercise(exerciseId: string) {
    const supabase = createClient()
    const isCompleted = completedExercises.includes(exerciseId)

    // Optimistic update
    if (isCompleted) {
      setCompletedExercises(prev => prev.filter(id => id !== exerciseId))
    } else {
      setCompletedExercises(prev => [...prev, exerciseId])
    }

    // Update in database
    await supabase
      .from('workout_items')
      .update({ is_completed: !isCompleted })
      .eq('id', exerciseId)
  }

  async function completeWorkout() {
    if (!workout) return

    setIsLoading(true)
    const supabase = createClient()

    await supabase
      .from('workout_days')
      .update({
        is_completed: true,
        completed_at: new Date().toISOString(),
      })
      .eq('id', workout.id)

    // Mark all exercises as completed
    await supabase
      .from('workout_items')
      .update({ is_completed: true })
      .eq('workout_day_id', workout.id)

    setIsLoading(false)
    router.refresh()
  }

  if (isRestDay) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-primary" />
            Today&apos;s Workout
          </CardTitle>
          <CardDescription>Rest and recover</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-8">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Rest Day</h3>
          <p className="text-muted-foreground text-center max-w-sm">
            Take it easy today. Focus on recovery, stretching, or light activities.
          </p>
        </CardContent>
      </Card>
    )
  }

  if (isCompleted) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-primary" />
            Today&apos;s Workout
          </CardTitle>
          <CardDescription>{workout?.workout_type}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-8">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Workout Complete!</h3>
          <p className="text-muted-foreground text-center">
            Great job on finishing today&apos;s workout. Keep up the momentum!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-primary" />
              Today&apos;s Workout
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{workout?.workout_type}</Badge>
              <span className="flex items-center gap-1 text-sm">
                <Clock className="h-3 w-3" />
                {workout?.duration_minutes} min
              </span>
            </CardDescription>
          </div>
          <Link href="/workout">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Exercise List */}
        <div className="space-y-3 max-h-[300px] overflow-y-auto">
          {exercises.slice(0, 5).map((exercise) => (
            <div
              key={exercise.id}
              className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
            >
              <Checkbox
                checked={completedExercises.includes(exercise.id)}
                onCheckedChange={() => toggleExercise(exercise.id)}
              />
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${
                  completedExercises.includes(exercise.id) ? 'line-through text-muted-foreground' : ''
                }`}>
                  {exercise.exercise_name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {exercise.sets} sets x {exercise.reps}
                </p>
              </div>
            </div>
          ))}
          {exercises.length > 5 && (
            <p className="text-sm text-muted-foreground text-center">
              +{exercises.length - 5} more exercises
            </p>
          )}
        </div>

        {/* Complete Button */}
        <Button
          onClick={completeWorkout}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Completing...
            </>
          ) : (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              Complete Workout
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
