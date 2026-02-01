'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Coffee, Sun, Moon, Apple, Utensils } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface MealDayCardProps {
  day: any
  dayName: string
  isToday: boolean
  goal: any
}

const MEAL_ICONS: Record<string, any> = {
  breakfast: Coffee,
  snack1: Apple,
  lunch: Sun,
  snack2: Apple,
  dinner: Moon,
}

const MEAL_LABELS: Record<string, string> = {
  breakfast: 'Breakfast',
  snack1: 'Morning Snack',
  lunch: 'Lunch',
  snack2: 'Afternoon Snack',
  dinner: 'Dinner',
}

const MEAL_ORDER = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner']

export function MealDayCard({ day, dayName, isToday, goal }: MealDayCardProps) {
  const sortedMeals = [...(day.meals || [])].sort((a, b) => {
    return MEAL_ORDER.indexOf(a.meal_type) - MEAL_ORDER.indexOf(b.meal_type)
  })

  const calorieProgress = goal?.calorie_target
    ? Math.min((day.total_calories / goal.calorie_target) * 100, 100)
    : 0

  const proteinProgress = goal?.protein_g
    ? Math.min((day.total_protein / goal.protein_g) * 100, 100)
    : 0

  return (
    <div className="space-y-4">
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
        <CardContent className="space-y-4">
          {/* Daily Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Calories</span>
                <span className="font-medium">{day.total_calories} / {goal?.calorie_target || '-'}</span>
              </div>
              <Progress value={calorieProgress} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Protein</span>
                <span className="font-medium">{day.total_protein}g / {goal?.protein_g || '-'}g</span>
              </div>
              <Progress value={proteinProgress} className="h-2" />
            </div>
          </div>

          {/* Macros */}
          <div className="grid grid-cols-3 gap-2 p-3 bg-muted rounded-lg">
            <div className="text-center">
              <p className="text-lg font-bold text-blue-500">{day.total_protein}g</p>
              <p className="text-xs text-muted-foreground">Protein</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-amber-500">{day.total_carbs}g</p>
              <p className="text-xs text-muted-foreground">Carbs</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-red-500">{day.total_fat}g</p>
              <p className="text-xs text-muted-foreground">Fat</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Meals */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedMeals.map((meal: any) => {
          const Icon = MEAL_ICONS[meal.meal_type] || Utensils
          return (
            <Card key={meal.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  {MEAL_LABELS[meal.meal_type] || meal.meal_type}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium mb-2">{meal.meal_name}</h4>
                <div className="grid grid-cols-4 gap-1 text-xs mb-3">
                  <div className="text-center p-1 bg-muted rounded">
                    <p className="font-bold">{meal.calories}</p>
                    <p className="text-muted-foreground">cal</p>
                  </div>
                  <div className="text-center p-1 bg-muted rounded">
                    <p className="font-bold text-blue-500">{meal.protein_g}g</p>
                    <p className="text-muted-foreground">pro</p>
                  </div>
                  <div className="text-center p-1 bg-muted rounded">
                    <p className="font-bold text-amber-500">{meal.carbs_g}g</p>
                    <p className="text-muted-foreground">carb</p>
                  </div>
                  <div className="text-center p-1 bg-muted rounded">
                    <p className="font-bold text-red-500">{meal.fat_g}g</p>
                    <p className="text-muted-foreground">fat</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Ingredients:</p>
                  <p className="text-sm">{meal.ingredients?.join(', ') || 'N/A'}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
