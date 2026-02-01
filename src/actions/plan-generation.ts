'use server'

import { createClient } from '@/lib/supabase/server'
import { addDays, format, startOfWeek } from 'date-fns'
import type { OnboardingFormData, HealthMetrics, GoalType, FitnessLevel, Equipment, TrainingLocation } from '@/types'

// Workout templates based on goal, level, and days per week
const WORKOUT_TEMPLATES = {
  lose_weight: {
    beginner: ['Full Body', 'Cardio', 'Full Body', 'Active Recovery', 'HIIT', 'Rest'],
    intermediate: ['Upper Body', 'HIIT', 'Lower Body', 'Cardio', 'Full Body', 'Active Recovery'],
    advanced: ['Push', 'HIIT', 'Pull', 'Legs', 'HIIT', 'Full Body'],
  },
  gain_muscle: {
    beginner: ['Full Body', 'Rest', 'Full Body', 'Rest', 'Full Body', 'Rest'],
    intermediate: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'],
    advanced: ['Chest/Triceps', 'Back/Biceps', 'Legs', 'Shoulders', 'Arms', 'Legs'],
  },
  maintain: {
    beginner: ['Full Body', 'Cardio', 'Full Body', 'Rest', 'Full Body', 'Cardio'],
    intermediate: ['Upper Body', 'Lower Body', 'Cardio', 'Upper Body', 'Lower Body', 'Active Recovery'],
    advanced: ['Push', 'Pull', 'Legs', 'Cardio', 'Full Body', 'Active Recovery'],
  },
  general_fitness: {
    beginner: ['Full Body', 'Cardio', 'Full Body', 'Rest', 'Cardio', 'Active Recovery'],
    intermediate: ['Upper Body', 'HIIT', 'Lower Body', 'Cardio', 'Full Body', 'Active Recovery'],
    advanced: ['Push', 'Pull', 'HIIT', 'Legs', 'Cardio', 'Full Body'],
  },
}

// Exercise database
const EXERCISES = {
  push: {
    home: {
      none: ['Push-ups', 'Diamond Push-ups', 'Pike Push-ups', 'Tricep Dips (chair)'],
      dumbbells: ['Dumbbell Chest Press', 'Dumbbell Shoulder Press', 'Dumbbell Flyes', 'Tricep Kickbacks'],
      bands: ['Banded Push-ups', 'Band Chest Press', 'Band Shoulder Press', 'Band Tricep Extensions'],
    },
    gym: {
      full_gym: ['Bench Press', 'Incline Dumbbell Press', 'Overhead Press', 'Cable Flyes', 'Tricep Pushdowns'],
    },
  },
  pull: {
    home: {
      none: ['Inverted Rows', 'Superman Holds', 'Reverse Snow Angels', 'Door Frame Rows'],
      dumbbells: ['Dumbbell Rows', 'Dumbbell Deadlifts', 'Dumbbell Pullovers', 'Bicep Curls'],
      bands: ['Band Rows', 'Band Face Pulls', 'Band Lat Pulldowns', 'Band Bicep Curls'],
    },
    gym: {
      full_gym: ['Lat Pulldowns', 'Barbell Rows', 'Cable Rows', 'Face Pulls', 'Barbell Curls'],
    },
  },
  legs: {
    home: {
      none: ['Squats', 'Lunges', 'Glute Bridges', 'Calf Raises', 'Wall Sits'],
      dumbbells: ['Goblet Squats', 'Dumbbell Lunges', 'Romanian Deadlifts', 'Step-ups'],
      bands: ['Banded Squats', 'Band Leg Press', 'Band Leg Curls', 'Banded Glute Bridges'],
    },
    gym: {
      full_gym: ['Barbell Squats', 'Leg Press', 'Leg Curls', 'Leg Extensions', 'Calf Raises'],
    },
  },
  core: {
    home: {
      none: ['Planks', 'Mountain Climbers', 'Bicycle Crunches', 'Leg Raises', 'Russian Twists'],
      dumbbells: ['Weighted Planks', 'Dumbbell Russian Twists', 'Weighted Crunches'],
      bands: ['Banded Dead Bugs', 'Band Pallof Press', 'Banded Woodchops'],
    },
    gym: {
      full_gym: ['Cable Crunches', 'Hanging Leg Raises', 'Ab Rollouts', 'Weighted Planks'],
    },
  },
  cardio: {
    home: {
      none: ['Jumping Jacks', 'High Knees', 'Burpees', 'Mountain Climbers', 'Jump Squats'],
      dumbbells: ['Dumbbell Thrusters', 'Dumbbell Swings', 'Farmers Walks'],
      bands: ['Band Jumping Jacks', 'Banded Burpees', 'Band Sprints'],
    },
    gym: {
      full_gym: ['Treadmill Intervals', 'Rowing Machine', 'Stair Climber', 'Battle Ropes'],
    },
  },
}

// Meal templates
const MEAL_TEMPLATES = {
  breakfast: [
    { name: 'Oatmeal with Berries', calories: 350, protein: 12, carbs: 55, fat: 8, ingredients: ['oats', 'mixed berries', 'honey', 'milk'] },
    { name: 'Eggs with Toast', calories: 400, protein: 20, carbs: 30, fat: 22, ingredients: ['eggs', 'whole wheat bread', 'butter', 'spinach'] },
    { name: 'Greek Yogurt Parfait', calories: 380, protein: 18, carbs: 45, fat: 14, ingredients: ['greek yogurt', 'granola', 'banana', 'almonds'] },
    { name: 'Protein Smoothie', calories: 350, protein: 25, carbs: 40, fat: 10, ingredients: ['protein powder', 'banana', 'almond milk', 'peanut butter'] },
    { name: 'Avocado Toast', calories: 380, protein: 12, carbs: 35, fat: 22, ingredients: ['whole wheat bread', 'avocado', 'eggs', 'tomato'] },
  ],
  lunch: [
    { name: 'Grilled Chicken Salad', calories: 450, protein: 35, carbs: 25, fat: 25, ingredients: ['chicken breast', 'mixed greens', 'olive oil', 'vegetables'] },
    { name: 'Turkey Wrap', calories: 480, protein: 30, carbs: 45, fat: 18, ingredients: ['turkey', 'whole wheat wrap', 'hummus', 'vegetables'] },
    { name: 'Quinoa Bowl', calories: 500, protein: 22, carbs: 55, fat: 20, ingredients: ['quinoa', 'chickpeas', 'roasted vegetables', 'tahini'] },
    { name: 'Salmon Rice Bowl', calories: 520, protein: 35, carbs: 50, fat: 18, ingredients: ['salmon', 'brown rice', 'edamame', 'avocado'] },
    { name: 'Lentil Soup with Bread', calories: 450, protein: 20, carbs: 60, fat: 12, ingredients: ['lentils', 'vegetables', 'whole grain bread', 'olive oil'] },
  ],
  dinner: [
    { name: 'Baked Salmon with Vegetables', calories: 500, protein: 40, carbs: 25, fat: 28, ingredients: ['salmon', 'broccoli', 'sweet potato', 'olive oil'] },
    { name: 'Chicken Stir Fry', calories: 480, protein: 35, carbs: 40, fat: 18, ingredients: ['chicken', 'mixed vegetables', 'brown rice', 'soy sauce'] },
    { name: 'Beef with Vegetables', calories: 550, protein: 38, carbs: 30, fat: 32, ingredients: ['lean beef', 'vegetables', 'rice', 'olive oil'] },
    { name: 'Grilled Fish with Salad', calories: 420, protein: 35, carbs: 20, fat: 22, ingredients: ['white fish', 'mixed salad', 'quinoa', 'lemon'] },
    { name: 'Lamb Kofta with Rice', calories: 550, protein: 32, carbs: 45, fat: 28, ingredients: ['lamb', 'rice', 'cucumber yogurt', 'tomatoes'] },
  ],
  snack1: [
    { name: 'Apple with Almond Butter', calories: 200, protein: 5, carbs: 25, fat: 10, ingredients: ['apple', 'almond butter'] },
    { name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fat: 5, ingredients: ['greek yogurt', 'honey'] },
    { name: 'Mixed Nuts', calories: 180, protein: 6, carbs: 8, fat: 15, ingredients: ['almonds', 'cashews', 'walnuts'] },
  ],
  snack2: [
    { name: 'Protein Bar', calories: 200, protein: 20, carbs: 20, fat: 8, ingredients: ['protein bar'] },
    { name: 'Cottage Cheese with Fruit', calories: 180, protein: 15, carbs: 18, fat: 5, ingredients: ['cottage cheese', 'berries'] },
    { name: 'Hummus with Vegetables', calories: 150, protein: 6, carbs: 15, fat: 8, ingredients: ['hummus', 'carrots', 'cucumber'] },
  ],
}

function getExercisesForWorkout(
  workoutType: string,
  location: TrainingLocation,
  equipment: Equipment,
  level: FitnessLevel
): { name: string; sets: number; reps: string; rest: number }[] {
  const exercises: { name: string; sets: number; reps: string; rest: number }[] = []

  const setsMultiplier = level === 'beginner' ? 1 : level === 'intermediate' ? 1.25 : 1.5
  const baseRest = level === 'beginner' ? 90 : level === 'intermediate' ? 60 : 45

  const effectiveEquipment = location === 'gym' ? 'full_gym' : equipment

  const addExercises = (category: keyof typeof EXERCISES) => {
    const categoryExercises = EXERCISES[category]?.[location]?.[effectiveEquipment as keyof typeof EXERCISES.push.home]
      || EXERCISES[category]?.home?.none || []

    const selected = categoryExercises.slice(0, level === 'beginner' ? 2 : level === 'intermediate' ? 3 : 4)
    selected.forEach(name => {
      exercises.push({
        name,
        sets: Math.round(3 * setsMultiplier),
        reps: workoutType.toLowerCase().includes('cardio') || workoutType.toLowerCase().includes('hiit') ? '30-45 sec' : '8-12',
        rest: baseRest,
      })
    })
  }

  switch (workoutType.toLowerCase()) {
    case 'full body':
      addExercises('push')
      addExercises('pull')
      addExercises('legs')
      addExercises('core')
      break
    case 'push':
    case 'upper body':
    case 'chest/triceps':
      addExercises('push')
      addExercises('core')
      break
    case 'pull':
    case 'back/biceps':
      addExercises('pull')
      addExercises('core')
      break
    case 'legs':
    case 'lower body':
      addExercises('legs')
      addExercises('core')
      break
    case 'cardio':
    case 'hiit':
      addExercises('cardio')
      addExercises('core')
      break
    case 'shoulders':
    case 'arms':
      addExercises('push')
      addExercises('pull')
      break
    case 'active recovery':
      exercises.push(
        { name: 'Light Walking', sets: 1, reps: '20-30 min', rest: 0 },
        { name: 'Stretching', sets: 1, reps: '15-20 min', rest: 0 },
        { name: 'Foam Rolling', sets: 1, reps: '10-15 min', rest: 0 }
      )
      break
    default:
      addExercises('push')
      addExercises('legs')
  }

  return exercises
}

function getMealsForDay(
  calorieTarget: number,
  proteinTarget: number,
  carbsTarget: number,
  fatTarget: number,
  dayOfWeek: number,
  allergies: string[],
  excludedFoods: string[]
): { mealType: string; meal: typeof MEAL_TEMPLATES.breakfast[0] }[] {
  const meals: { mealType: string; meal: typeof MEAL_TEMPLATES.breakfast[0] }[] = []

  // Filter out meals with allergens or excluded foods
  const filterMeals = (mealList: typeof MEAL_TEMPLATES.breakfast) => {
    return mealList.filter(meal => {
      const ingredientsLower = meal.ingredients.map(i => i.toLowerCase())
      const hasAllergen = allergies.some(a => ingredientsLower.some(i => i.includes(a.toLowerCase())))
      const hasExcluded = excludedFoods.some(f => ingredientsLower.some(i => i.includes(f.toLowerCase())))
      return !hasAllergen && !hasExcluded
    })
  }

  // Select meals, rotating based on day
  const breakfasts = filterMeals(MEAL_TEMPLATES.breakfast)
  const lunches = filterMeals(MEAL_TEMPLATES.lunch)
  const dinners = filterMeals(MEAL_TEMPLATES.dinner)
  const snacks1 = filterMeals(MEAL_TEMPLATES.snack1)
  const snacks2 = filterMeals(MEAL_TEMPLATES.snack2)

  meals.push({ mealType: 'breakfast', meal: breakfasts[dayOfWeek % breakfasts.length] || MEAL_TEMPLATES.breakfast[0] })
  meals.push({ mealType: 'snack1', meal: snacks1[dayOfWeek % snacks1.length] || MEAL_TEMPLATES.snack1[0] })
  meals.push({ mealType: 'lunch', meal: lunches[dayOfWeek % lunches.length] || MEAL_TEMPLATES.lunch[0] })
  meals.push({ mealType: 'snack2', meal: snacks2[dayOfWeek % snacks2.length] || MEAL_TEMPLATES.snack2[0] })
  meals.push({ mealType: 'dinner', meal: dinners[dayOfWeek % dinners.length] || MEAL_TEMPLATES.dinner[0] })

  // Scale portions to meet calorie target
  const totalCalories = meals.reduce((sum, m) => sum + m.meal.calories, 0)
  const scaleFactor = calorieTarget / totalCalories

  return meals.map(m => ({
    mealType: m.mealType,
    meal: {
      ...m.meal,
      calories: Math.round(m.meal.calories * scaleFactor),
      protein: Math.round(m.meal.protein * scaleFactor),
      carbs: Math.round(m.meal.carbs * scaleFactor),
      fat: Math.round(m.meal.fat * scaleFactor),
    }
  }))
}

export async function generatePlan(
  userId: string,
  goalId: string,
  weekNumber: number,
  formData: OnboardingFormData,
  metrics: HealthMetrics
) {
  const supabase = await createClient()

  try {
    // Calculate plan dates
    const today = new Date()
    const weekStart = startOfWeek(today, { weekStartsOn: 0 }) // Sunday
    const startDate = weekNumber === 1 ? today : addDays(weekStart, (weekNumber - 1) * 7)
    const endDate = addDays(startDate, 6)

    // Deactivate previous active plans
    await supabase
      .from('plans')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('is_active', true)

    // Create the plan
    const { data: plan, error: planError } = await supabase
      .from('plans')
      .insert({
        user_id: userId,
        goal_id: goalId,
        week_number: weekNumber,
        start_date: format(startDate, 'yyyy-MM-dd'),
        end_date: format(endDate, 'yyyy-MM-dd'),
        is_active: true,
      })
      .select()
      .single()

    if (planError || !plan) {
      console.error('Plan creation error:', planError)
      return { error: 'Failed to create plan' }
    }

    // Get workout template based on goal and level
    const workoutSchedule = WORKOUT_TEMPLATES[formData.goal_type][formData.fitness_level]

    // Create workout days and meal days
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
      const isWorkoutDay = dayIndex < formData.workout_days_per_week
      const workoutType = workoutSchedule[dayIndex % workoutSchedule.length]
      const isRestDay = workoutType === 'Rest' || !isWorkoutDay

      // Create workout day
      const { data: workoutDay, error: workoutDayError } = await supabase
        .from('workout_days')
        .insert({
          plan_id: plan.id,
          day_of_week: dayIndex,
          workout_type: isRestDay ? 'Rest' : workoutType,
          focus_area: isRestDay ? 'Recovery' : workoutType,
          duration_minutes: isRestDay ? 0 : formData.session_minutes,
          is_completed: false,
        })
        .select()
        .single()

      if (workoutDayError || !workoutDay) {
        console.error('Workout day error:', workoutDayError)
        continue
      }

      // Create workout items if not a rest day
      if (!isRestDay) {
        const exercises = getExercisesForWorkout(
          workoutType,
          formData.training_location,
          formData.equipment,
          formData.fitness_level
        )

        for (let i = 0; i < exercises.length; i++) {
          await supabase
            .from('workout_items')
            .insert({
              workout_day_id: workoutDay.id,
              exercise_name: exercises[i].name,
              sets: exercises[i].sets,
              reps: exercises[i].reps,
              rest_seconds: exercises[i].rest,
              order_index: i,
              is_completed: false,
            })
        }
      }

      // Create meal day
      const meals = getMealsForDay(
        metrics.calorieTarget,
        metrics.proteinG,
        metrics.carbsG,
        metrics.fatG,
        dayIndex,
        formData.allergies,
        formData.excluded_foods
      )

      const totalDayCalories = meals.reduce((sum, m) => sum + m.meal.calories, 0)
      const totalDayProtein = meals.reduce((sum, m) => sum + m.meal.protein, 0)
      const totalDayCarbs = meals.reduce((sum, m) => sum + m.meal.carbs, 0)
      const totalDayFat = meals.reduce((sum, m) => sum + m.meal.fat, 0)

      const { data: mealDay, error: mealDayError } = await supabase
        .from('meal_days')
        .insert({
          plan_id: plan.id,
          day_of_week: dayIndex,
          total_calories: totalDayCalories,
          total_protein: totalDayProtein,
          total_carbs: totalDayCarbs,
          total_fat: totalDayFat,
        })
        .select()
        .single()

      if (mealDayError || !mealDay) {
        console.error('Meal day error:', mealDayError)
        continue
      }

      // Create meal items
      for (const mealData of meals) {
        await supabase
          .from('meal_items')
          .insert({
            meal_day_id: mealDay.id,
            meal_type: mealData.mealType,
            meal_name: mealData.meal.name,
            calories: mealData.meal.calories,
            protein_g: mealData.meal.protein,
            carbs_g: mealData.meal.carbs,
            fat_g: mealData.meal.fat,
            ingredients: mealData.meal.ingredients,
            alternatives: [],
            is_halal: true,
          })
      }
    }

    return { success: true, planId: plan.id }
  } catch (error) {
    console.error('Plan generation error:', error)
    return { error: 'Failed to generate plan' }
  }
}

export async function regeneratePlan(userId: string, goalId: string) {
  const supabase = await createClient()

  // Get current week number
  const { data: latestPlan } = await supabase
    .from('plans')
    .select('week_number')
    .eq('user_id', userId)
    .eq('goal_id', goalId)
    .order('week_number', { ascending: false })
    .limit(1)
    .single()

  const nextWeek = (latestPlan?.week_number || 0) + 1

  // Get goal and form data
  const { data: goal } = await supabase
    .from('goals')
    .select('*')
    .eq('id', goalId)
    .single()

  if (!goal) {
    return { error: 'Goal not found' }
  }

  // Get health profile for metrics
  const { data: healthProfile } = await supabase
    .from('health_profiles')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (!healthProfile) {
    return { error: 'Health profile not found' }
  }

  const formData: OnboardingFormData = {
    name: '',
    age: healthProfile.age,
    sex: healthProfile.sex || undefined,
    height_cm: healthProfile.height_cm,
    weight_kg: healthProfile.weight_kg,
    goal_type: goal.goal_type,
    target_weeks: goal.target_weeks,
    workout_days_per_week: goal.workout_days_per_week,
    session_minutes: goal.session_minutes,
    fitness_level: goal.fitness_level,
    training_location: goal.training_location,
    equipment: goal.equipment,
    dietary_preferences: goal.dietary_preferences,
    allergies: goal.allergies,
    excluded_foods: goal.excluded_foods,
    injuries_or_conditions: goal.injuries_or_conditions || undefined,
  }

  const metrics: HealthMetrics = {
    bmi: healthProfile.bmi,
    bmiCategory: '',
    bmr: healthProfile.bmr,
    tdee: healthProfile.tdee,
    calorieTarget: goal.calorie_target,
    proteinG: goal.protein_g,
    carbsG: goal.carbs_g,
    fatG: goal.fat_g,
  }

  return generatePlan(userId, goalId, nextWeek, formData, metrics)
}
