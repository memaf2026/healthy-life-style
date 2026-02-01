'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Loader2, CheckCircle, User, Target, Dumbbell, Utensils, Scale, Flame, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { calculateHealthMetrics, getBMICategory, adjustMacrosForLevel } from '@/lib/calculations/health'
import { completeOnboarding } from '@/actions/onboarding'
import { useToast } from '@/hooks/use-toast'
import type { OnboardingFormData, HealthMetrics } from '@/types'

interface OnboardingReviewProps {
  data: OnboardingFormData
  onBack: () => void
}

const GOAL_LABELS: Record<string, string> = {
  lose_weight: 'Lose Weight',
  gain_muscle: 'Build Muscle',
  maintain: 'Maintain Weight',
  general_fitness: 'General Fitness',
}

const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

const LOCATION_LABELS: Record<string, string> = {
  home: 'Home',
  gym: 'Gym',
}

const EQUIPMENT_LABELS: Record<string, string> = {
  none: 'No Equipment',
  dumbbells: 'Dumbbells',
  bands: 'Resistance Bands',
  full_gym: 'Full Gym',
}

export function OnboardingReview({ data, onBack }: OnboardingReviewProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  // Calculate health metrics
  const metrics = calculateHealthMetrics(
    data.weight_kg,
    data.height_cm,
    data.age,
    data.sex || null,
    data.goal_type,
    data.workout_days_per_week
  )

  // Adjust macros based on fitness level
  const adjustedMacros = adjustMacrosForLevel(
    { proteinG: metrics.proteinG, carbsG: metrics.carbsG, fatG: metrics.fatG },
    data.fitness_level
  )

  const finalMetrics: HealthMetrics = {
    ...metrics,
    ...adjustedMacros,
  }

  async function handleComplete() {
    setIsLoading(true)

    const result = await completeOnboarding(data, finalMetrics)

    if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      })
      setIsLoading(false)
      return
    }

    toast({
      title: 'Success!',
      description: 'Your personalized plan has been created.',
    })

    router.push('/dashboard')
  }

  return (
    <div className="space-y-6">
      <Alert variant="success">
        <CheckCircle className="h-4 w-4" />
        <AlertTitle>Your Plan is Ready!</AlertTitle>
        <AlertDescription>
          Review your information and calculated metrics below.
        </AlertDescription>
      </Alert>

      {/* Personal Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Personal Information</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {data.name && (
              <div>
                <span className="text-muted-foreground">Name:</span>
                <span className="ml-2 font-medium">{data.name}</span>
              </div>
            )}
            <div>
              <span className="text-muted-foreground">Age:</span>
              <span className="ml-2 font-medium">{data.age} years</span>
            </div>
            {data.sex && (
              <div>
                <span className="text-muted-foreground">Sex:</span>
                <span className="ml-2 font-medium capitalize">{data.sex}</span>
              </div>
            )}
            <div>
              <span className="text-muted-foreground">Height:</span>
              <span className="ml-2 font-medium">{data.height_cm} cm</span>
            </div>
            <div>
              <span className="text-muted-foreground">Weight:</span>
              <span className="ml-2 font-medium">{data.weight_kg} kg</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Health Metrics */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Calculated Metrics</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-muted rounded-lg p-3 text-center">
              <Scale className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
              <div className="text-2xl font-bold">{finalMetrics.bmi}</div>
              <div className="text-xs text-muted-foreground">BMI</div>
              <div className="text-xs font-medium text-primary">{finalMetrics.bmiCategory}</div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-center">
              <Flame className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
              <div className="text-2xl font-bold">{finalMetrics.bmr}</div>
              <div className="text-xs text-muted-foreground">BMR (cal)</div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-center">
              <Activity className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
              <div className="text-2xl font-bold">{finalMetrics.tdee}</div>
              <div className="text-xs text-muted-foreground">TDEE (cal)</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-3 text-center border-2 border-primary">
              <Target className="h-5 w-5 mx-auto mb-1 text-primary" />
              <div className="text-2xl font-bold text-primary">{finalMetrics.calorieTarget}</div>
              <div className="text-xs text-muted-foreground">Daily Target</div>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex items-center gap-2 mb-3">
            <Utensils className="h-5 w-5 text-primary" />
            <h4 className="font-medium">Daily Macros</h4>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xl font-bold text-blue-500">{finalMetrics.proteinG}g</div>
              <div className="text-xs text-muted-foreground">Protein</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-amber-500">{finalMetrics.carbsG}g</div>
              <div className="text-xs text-muted-foreground">Carbs</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-red-500">{finalMetrics.fatG}g</div>
              <div className="text-xs text-muted-foreground">Fat</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals & Training */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Goals & Training</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Goal:</span>
              <span className="ml-2 font-medium">{GOAL_LABELS[data.goal_type]}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Duration:</span>
              <span className="ml-2 font-medium">{data.target_weeks} weeks</span>
            </div>
            <div>
              <span className="text-muted-foreground">Workouts:</span>
              <span className="ml-2 font-medium">{data.workout_days_per_week}x per week</span>
            </div>
            <div>
              <span className="text-muted-foreground">Session:</span>
              <span className="ml-2 font-medium">{data.session_minutes} minutes</span>
            </div>
            <div>
              <span className="text-muted-foreground">Level:</span>
              <span className="ml-2 font-medium">{LEVEL_LABELS[data.fitness_level]}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Location:</span>
              <span className="ml-2 font-medium">{LOCATION_LABELS[data.training_location]}</span>
            </div>
            <div className="col-span-2">
              <span className="text-muted-foreground">Equipment:</span>
              <span className="ml-2 font-medium">{EQUIPMENT_LABELS[data.equipment]}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dietary Preferences */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Utensils className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Dietary Preferences</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-muted-foreground">Diet:</span>
              <span className="ml-2 font-medium capitalize">
                {data.dietary_preferences.join(', ') || 'None specified'}
              </span>
            </div>
            {data.allergies.length > 0 && (
              <div>
                <span className="text-muted-foreground">Allergies:</span>
                <span className="ml-2 font-medium capitalize">
                  {data.allergies.join(', ')}
                </span>
              </div>
            )}
            {data.excluded_foods.length > 0 && (
              <div>
                <span className="text-muted-foreground">Excluded Foods:</span>
                <span className="ml-2 font-medium">
                  {data.excluded_foods.join(', ')}
                </span>
              </div>
            )}
            {data.injuries_or_conditions && (
              <div>
                <span className="text-muted-foreground">Conditions:</span>
                <span className="ml-2 font-medium">{data.injuries_or_conditions}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="button" variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button
          onClick={handleComplete}
          disabled={isLoading}
          className="flex-1 gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating Your Plan...
            </>
          ) : (
            <>
              <CheckCircle className="h-4 w-4" />
              Complete & Generate Plan
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
