'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ArrowLeft, Target, Calendar, Dumbbell, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { step2Schema, type Step2FormData } from '@/lib/validations/onboarding'
import type { OnboardingFormData } from '@/types'

interface OnboardingStep2Props {
  data: Partial<OnboardingFormData>
  onNext: (data: Step2FormData) => void
  onBack: () => void
}

const GOAL_OPTIONS = [
  { value: 'lose_weight', label: 'Lose Weight', description: 'Burn fat and get leaner' },
  { value: 'gain_muscle', label: 'Build Muscle', description: 'Increase strength and size' },
  { value: 'maintain', label: 'Maintain', description: 'Keep your current shape' },
  { value: 'general_fitness', label: 'General Fitness', description: 'Improve overall health' },
]

export function OnboardingStep2({ data, onNext, onBack }: OnboardingStep2Props) {
  const form = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      goal_type: data.goal_type,
      target_weeks: data.target_weeks || 8,
      workout_days_per_week: data.workout_days_per_week || 4,
      session_minutes: data.session_minutes || 45,
    },
  })

  const targetWeeks = form.watch('target_weeks')
  const workoutDays = form.watch('workout_days_per_week')
  const sessionMinutes = form.watch('session_minutes')

  function onSubmit(values: Step2FormData) {
    onNext(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="goal_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                What&apos;s your main goal?
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  {GOAL_OPTIONS.map((option) => (
                    <div key={option.value}>
                      <RadioGroupItem
                        value={option.value}
                        id={option.value}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={option.value}
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-colors"
                      >
                        <span className="font-medium">{option.label}</span>
                        <span className="text-xs text-muted-foreground text-center">
                          {option.description}
                        </span>
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="target_weeks"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Program Duration: {targetWeeks} weeks
              </FormLabel>
              <FormControl>
                <Slider
                  min={4}
                  max={12}
                  step={1}
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="py-4"
                />
              </FormControl>
              <FormDescription>
                Recommended: 8-12 weeks for best results
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="workout_days_per_week"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4" />
                Workout Days per Week: {workoutDays} days
              </FormLabel>
              <FormControl>
                <Slider
                  min={2}
                  max={6}
                  step={1}
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="py-4"
                />
              </FormControl>
              <FormDescription>
                {workoutDays <= 3 ? 'Great for beginners' : workoutDays <= 4 ? 'Good balance' : 'Advanced schedule'}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="session_minutes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Session Duration: {sessionMinutes} minutes
              </FormLabel>
              <FormControl>
                <Slider
                  min={20}
                  max={90}
                  step={5}
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  className="py-4"
                />
              </FormControl>
              <FormDescription>
                {sessionMinutes <= 30 ? 'Quick and efficient' : sessionMinutes <= 45 ? 'Standard session' : 'Extended workout'}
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
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
