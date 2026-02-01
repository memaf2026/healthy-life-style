import type { GoalType, Sex, FitnessLevel, HealthMetrics } from '@/types'

// Activity multipliers for TDEE calculation
const ACTIVITY_MULTIPLIERS: Record<number, number> = {
  2: 1.375, // Light exercise (2 days/week)
  3: 1.465, // Light to moderate (3 days/week)
  4: 1.55,  // Moderate exercise (4 days/week)
  5: 1.635, // Moderate to heavy (5 days/week)
  6: 1.725, // Heavy exercise (6 days/week)
}

// Calorie adjustments based on goal
const CALORIE_ADJUSTMENTS: Record<GoalType, number> = {
  lose_weight: -500,     // 500 calorie deficit
  gain_muscle: 300,      // 300 calorie surplus
  maintain: 0,           // No adjustment
  general_fitness: -200, // Slight deficit for body recomposition
}

// Macro ratios based on goal (protein%, carbs%, fat%)
const MACRO_RATIOS: Record<GoalType, { protein: number; carbs: number; fat: number }> = {
  lose_weight: { protein: 0.35, carbs: 0.35, fat: 0.30 },
  gain_muscle: { protein: 0.30, carbs: 0.45, fat: 0.25 },
  maintain: { protein: 0.25, carbs: 0.50, fat: 0.25 },
  general_fitness: { protein: 0.30, carbs: 0.40, fat: 0.30 },
}

/**
 * Calculate BMI (Body Mass Index)
 * Formula: weight (kg) / height (m)^2
 */
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10
}

/**
 * Get BMI category based on BMI value
 */
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal weight'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}

/**
 * Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor equation
 * Male: BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age + 5
 * Female: BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age - 161
 * Other: Uses average of male and female formulas
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: Sex | null
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age

  switch (sex) {
    case 'male':
      return Math.round(base + 5)
    case 'female':
      return Math.round(base - 161)
    default:
      // Average of male and female for unspecified
      return Math.round(base - 78)
  }
}

/**
 * Calculate TDEE (Total Daily Energy Expenditure)
 * TDEE = BMR × Activity Multiplier
 */
export function calculateTDEE(bmr: number, workoutDaysPerWeek: number): number {
  const multiplier = ACTIVITY_MULTIPLIERS[workoutDaysPerWeek] || 1.55
  return Math.round(bmr * multiplier)
}

/**
 * Calculate calorie target based on goal
 */
export function calculateCalorieTarget(tdee: number, goalType: GoalType): number {
  const adjustment = CALORIE_ADJUSTMENTS[goalType]
  return Math.round(tdee + adjustment)
}

/**
 * Calculate macronutrients in grams
 * Protein: 4 calories per gram
 * Carbs: 4 calories per gram
 * Fat: 9 calories per gram
 */
export function calculateMacros(
  calorieTarget: number,
  goalType: GoalType
): { proteinG: number; carbsG: number; fatG: number } {
  const ratios = MACRO_RATIOS[goalType]

  const proteinCalories = calorieTarget * ratios.protein
  const carbsCalories = calorieTarget * ratios.carbs
  const fatCalories = calorieTarget * ratios.fat

  return {
    proteinG: Math.round(proteinCalories / 4),
    carbsG: Math.round(carbsCalories / 4),
    fatG: Math.round(fatCalories / 9),
  }
}

/**
 * Calculate all health metrics at once
 */
export function calculateHealthMetrics(
  weightKg: number,
  heightCm: number,
  age: number,
  sex: Sex | null,
  goalType: GoalType,
  workoutDaysPerWeek: number
): HealthMetrics {
  const bmi = calculateBMI(weightKg, heightCm)
  const bmiCategory = getBMICategory(bmi)
  const bmr = calculateBMR(weightKg, heightCm, age, sex)
  const tdee = calculateTDEE(bmr, workoutDaysPerWeek)
  const calorieTarget = calculateCalorieTarget(tdee, goalType)
  const macros = calculateMacros(calorieTarget, goalType)

  return {
    bmi,
    bmiCategory,
    bmr,
    tdee,
    calorieTarget,
    ...macros,
  }
}

/**
 * Adjust macros based on fitness level
 * Advanced users get higher protein for better muscle retention/growth
 */
export function adjustMacrosForLevel(
  macros: { proteinG: number; carbsG: number; fatG: number },
  fitnessLevel: FitnessLevel
): { proteinG: number; carbsG: number; fatG: number } {
  const proteinMultiplier: Record<FitnessLevel, number> = {
    beginner: 1.0,
    intermediate: 1.1,
    advanced: 1.2,
  }

  const multiplier = proteinMultiplier[fitnessLevel]
  const extraProtein = Math.round(macros.proteinG * (multiplier - 1))
  const carbsReduction = Math.round(extraProtein * 4 / 4) // Same calories from carbs

  return {
    proteinG: macros.proteinG + extraProtein,
    carbsG: macros.carbsG - carbsReduction,
    fatG: macros.fatG,
  }
}

/**
 * Estimate weekly weight change based on calorie differential
 * 3500 calories ≈ 1 pound (0.45 kg)
 */
export function estimateWeeklyWeightChange(tdee: number, calorieTarget: number): number {
  const weeklyCalorieDiff = (calorieTarget - tdee) * 7
  return Math.round((weeklyCalorieDiff / 7700) * 10) / 10 // 7700 cal per kg
}
