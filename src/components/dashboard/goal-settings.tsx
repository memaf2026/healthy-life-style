'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Target } from 'lucide-react'

interface GoalSettingsProps {
  goal: any
  userId: string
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

export function GoalSettings({ goal, userId }: GoalSettingsProps) {
  if (!goal) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Current Goal
          </CardTitle>
          <CardDescription>No active goal found</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Complete the onboarding process to set up your fitness goal.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          Current Goal
        </CardTitle>
        <CardDescription>Your fitness goal and preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Goal Type</p>
            <p className="font-semibold text-lg">{GOAL_LABELS[goal.goal_type] || goal.goal_type}</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Duration</p>
            <p className="font-semibold text-lg">{goal.target_weeks} weeks</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Workouts/Week</p>
            <p className="font-semibold">{goal.workout_days_per_week} days</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Session Duration</p>
            <p className="font-semibold">{goal.session_minutes} min</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Fitness Level</p>
            <p className="font-semibold">{LEVEL_LABELS[goal.fitness_level] || goal.fitness_level}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Training Location</p>
            <p className="font-semibold">{LOCATION_LABELS[goal.training_location] || goal.training_location}</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Equipment</p>
            <p className="font-semibold">{EQUIPMENT_LABELS[goal.equipment] || goal.equipment}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="p-4 bg-primary/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-1">Calories</p>
            <p className="font-bold text-lg text-primary">{goal.calorie_target}</p>
          </div>
          <div className="p-4 bg-blue-500/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-1">Protein</p>
            <p className="font-bold text-lg text-blue-500">{goal.protein_g}g</p>
          </div>
          <div className="p-4 bg-amber-500/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-1">Carbs</p>
            <p className="font-bold text-lg text-amber-500">{goal.carbs_g}g</p>
          </div>
          <div className="p-4 bg-red-500/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-1">Fat</p>
            <p className="font-bold text-lg text-red-500">{goal.fat_g}g</p>
          </div>
        </div>

        {goal.dietary_preferences?.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-2">Dietary Preferences</p>
            <div className="flex flex-wrap gap-2">
              {goal.dietary_preferences.map((pref: string) => (
                <span
                  key={pref}
                  className="px-3 py-1 bg-muted rounded-full text-sm capitalize"
                >
                  {pref}
                </span>
              ))}
            </div>
          </div>
        )}

        {goal.allergies?.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-2">Allergies</p>
            <div className="flex flex-wrap gap-2">
              {goal.allergies.map((allergy: string) => (
                <span
                  key={allergy}
                  className="px-3 py-1 bg-destructive/10 text-destructive rounded-full text-sm capitalize"
                >
                  {allergy}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
