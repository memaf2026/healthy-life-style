import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MealDayCard } from '@/components/dashboard/meal-day-card'
import { GroceryList } from '@/components/dashboard/grocery-list'
import { Utensils, ShoppingCart } from 'lucide-react'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default async function MealsPage() {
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

  // Get all meal days for the plan
  let mealDays: any[] = []
  if (plan) {
    const { data: days } = await supabase
      .from('meal_days')
      .select('*')
      .eq('plan_id', plan.id)
      .order('day_of_week')

    mealDays = days || []
  }

  // Get meals for each day
  const mealDaysWithMeals = await Promise.all(
    mealDays.map(async (day) => {
      const { data: meals } = await supabase
        .from('meal_items')
        .select('*')
        .eq('meal_day_id', day.id)

      return {
        ...day,
        meals: meals || [],
      }
    })
  )

  // Generate grocery list from all meals
  const allIngredients: Record<string, number> = {}
  mealDaysWithMeals.forEach(day => {
    day.meals.forEach((meal: any) => {
      meal.ingredients?.forEach((ingredient: string) => {
        const key = ingredient.toLowerCase()
        allIngredients[key] = (allIngredients[key] || 0) + 1
      })
    })
  })

  const groceryItems = Object.entries(allIngredients)
    .map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      quantity: count > 1 ? `x${count}` : '',
      category: categorizeIngredient(name),
    }))
    .sort((a, b) => a.category.localeCompare(b.category))

  const today = new Date().getDay()

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Utensils className="h-8 w-8 text-primary" />
          Weekly Meal Plan
        </h1>
        <p className="text-muted-foreground">
          Week {plan?.week_number || 1} - {goal?.calorie_target || '-'} calories/day target
        </p>
      </div>

      <Tabs defaultValue={SHORT_DAYS[today].toLowerCase()} className="w-full">
        <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 h-auto">
          {SHORT_DAYS.map((day, index) => (
            <TabsTrigger
              key={day}
              value={day.toLowerCase()}
              className={index === today ? 'ring-2 ring-primary' : ''}
            >
              {day}
            </TabsTrigger>
          ))}
          <TabsTrigger value="grocery" className="col-span-1">
            <ShoppingCart className="h-4 w-4" />
          </TabsTrigger>
        </TabsList>

        {mealDaysWithMeals.map((day, index) => (
          <TabsContent key={day.id} value={SHORT_DAYS[index].toLowerCase()}>
            <MealDayCard
              day={day}
              dayName={DAYS[index]}
              isToday={index === today}
              goal={goal}
            />
          </TabsContent>
        ))}

        <TabsContent value="grocery">
          <GroceryList items={groceryItems} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function categorizeIngredient(ingredient: string): string {
  const categories: Record<string, string[]> = {
    'Proteins': ['chicken', 'beef', 'fish', 'salmon', 'tuna', 'turkey', 'lamb', 'eggs', 'protein', 'shrimp'],
    'Dairy': ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'cottage'],
    'Grains': ['rice', 'bread', 'oats', 'pasta', 'quinoa', 'cereal', 'tortilla', 'wrap', 'granola'],
    'Fruits': ['apple', 'banana', 'berries', 'orange', 'mango', 'avocado', 'lemon', 'lime'],
    'Vegetables': ['spinach', 'broccoli', 'carrot', 'tomato', 'lettuce', 'cucumber', 'pepper', 'onion', 'garlic', 'potato', 'greens'],
    'Nuts & Seeds': ['almond', 'peanut', 'cashew', 'walnut', 'seeds', 'nut'],
    'Condiments': ['oil', 'sauce', 'honey', 'salt', 'pepper', 'spice', 'tahini', 'hummus', 'soy'],
    'Legumes': ['lentils', 'beans', 'chickpeas', 'edamame'],
  }

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => ingredient.includes(keyword))) {
      return category
    }
  }

  return 'Other'
}
