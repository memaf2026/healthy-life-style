'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Utensils, ArrowRight, Coffee, Sun, Moon, Apple } from 'lucide-react'

interface TodayMealsCardProps {
  meals: any[]
  mealDay: any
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

export function TodayMealsCard({ meals, mealDay, goal }: TodayMealsCardProps) {
  const totalCalories = mealDay?.total_calories || 0
  const targetCalories = goal?.calorie_target || 2000
  const calorieProgress = Math.min((totalCalories / targetCalories) * 100, 100)

  const totalProtein = mealDay?.total_protein || 0
  const targetProtein = goal?.protein_g || 150
  const proteinProgress = Math.min((totalProtein / targetProtein) * 100, 100)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-primary" />
              Today&apos;s Meals
            </CardTitle>
            <CardDescription>
              {totalCalories} / {targetCalories} calories
            </CardDescription>
          </div>
          <Link href="/meals">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Calorie Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Calories</span>
            <span className="font-medium">{Math.round(calorieProgress)}%</span>
          </div>
          <Progress value={calorieProgress} className="h-2" />
        </div>

        {/* Protein Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Protein ({totalProtein}g / {targetProtein}g)</span>
            <span className="font-medium">{Math.round(proteinProgress)}%</span>
          </div>
          <Progress value={proteinProgress} className="h-2" />
        </div>

        {/* Meal List */}
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {meals.map((meal) => {
            const Icon = MEAL_ICONS[meal.meal_type] || Utensils
            return (
              <div
                key={meal.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{meal.meal_name}</p>
                  <p className="text-xs text-muted-foreground">
                    {MEAL_LABELS[meal.meal_type]} - {meal.calories} cal
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Macros Summary */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t">
          <div className="text-center">
            <p className="text-lg font-bold text-blue-500">{mealDay?.total_protein || 0}g</p>
            <p className="text-xs text-muted-foreground">Protein</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-amber-500">{mealDay?.total_carbs || 0}g</p>
            <p className="text-xs text-muted-foreground">Carbs</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-red-500">{mealDay?.total_fat || 0}g</p>
            <p className="text-xs text-muted-foreground">Fat</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
