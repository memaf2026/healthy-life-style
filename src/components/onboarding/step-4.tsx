'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ArrowLeft, Utensils, AlertTriangle, X, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { step4Schema, type Step4FormData } from '@/lib/validations/onboarding'
import type { OnboardingFormData } from '@/types'

interface OnboardingStep4Props {
  data: Partial<OnboardingFormData>
  onNext: (data: Step4FormData) => void
  onBack: () => void
}

const DIETARY_OPTIONS = [
  { value: 'halal', label: 'Halal', default: true },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'pescatarian', label: 'Pescatarian' },
  { value: 'keto', label: 'Keto' },
  { value: 'low_carb', label: 'Low Carb' },
]

const COMMON_ALLERGIES = [
  'Nuts',
  'Dairy',
  'Eggs',
  'Shellfish',
  'Gluten',
  'Soy',
]

export function OnboardingStep4({ data, onNext, onBack }: OnboardingStep4Props) {
  const [newExcludedFood, setNewExcludedFood] = useState('')

  const form = useForm<Step4FormData>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      dietary_preferences: data.dietary_preferences || ['halal'],
      allergies: data.allergies || [],
      excluded_foods: data.excluded_foods || [],
      injuries_or_conditions: data.injuries_or_conditions || '',
    },
  })

  const excludedFoods = form.watch('excluded_foods')

  function addExcludedFood() {
    if (newExcludedFood.trim() && !excludedFoods.includes(newExcludedFood.trim())) {
      form.setValue('excluded_foods', [...excludedFoods, newExcludedFood.trim()])
      setNewExcludedFood('')
    }
  }

  function removeExcludedFood(food: string) {
    form.setValue('excluded_foods', excludedFoods.filter((f) => f !== food))
  }

  function onSubmit(values: Step4FormData) {
    onNext(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="dietary_preferences"
          render={() => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Utensils className="h-4 w-4" />
                Dietary Preferences
              </FormLabel>
              <div className="grid grid-cols-2 gap-3">
                {DIETARY_OPTIONS.map((option) => (
                  <FormField
                    key={option.value}
                    control={form.control}
                    name="dietary_preferences"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={option.value}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(option.value)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, option.value])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== option.value
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer">
                            {option.label}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
              <FormDescription>
                Halal is selected by default. Select all that apply.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="allergies"
          render={() => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Allergies
              </FormLabel>
              <div className="grid grid-cols-3 gap-3">
                {COMMON_ALLERGIES.map((allergy) => (
                  <FormField
                    key={allergy}
                    control={form.control}
                    name="allergies"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={allergy}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(allergy.toLowerCase())}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, allergy.toLowerCase()])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== allergy.toLowerCase()
                                      )
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer text-sm">
                            {allergy}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="excluded_foods"
          render={() => (
            <FormItem>
              <FormLabel>Foods to Exclude</FormLabel>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., Broccoli, Liver..."
                  value={newExcludedFood}
                  onChange={(e) => setNewExcludedFood(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addExcludedFood()
                    }
                  }}
                />
                <Button type="button" variant="outline" size="icon" onClick={addExcludedFood}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {excludedFoods.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {excludedFoods.map((food) => (
                    <span
                      key={food}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-full text-sm"
                    >
                      {food}
                      <button
                        type="button"
                        onClick={() => removeExcludedFood(food)}
                        className="hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <FormDescription>
                Add specific foods you want to avoid in your meal plan
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="injuries_or_conditions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Injuries or Medical Conditions (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Lower back pain, knee injury, diabetes..."
                  className="min-h-[80px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                This helps us customize exercises to avoid aggravating any conditions
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <Button type="button" variant="outline" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button type="submit" className="flex-1 gap-2">
            Review Plan <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
