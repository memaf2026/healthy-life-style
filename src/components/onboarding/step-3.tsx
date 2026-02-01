'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ArrowLeft, TrendingUp, MapPin, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { step3Schema, type Step3FormData } from '@/lib/validations/onboarding'
import type { OnboardingFormData } from '@/types'

interface OnboardingStep3Props {
  data: Partial<OnboardingFormData>
  onNext: (data: Step3FormData) => void
  onBack: () => void
}

const FITNESS_LEVELS = [
  { value: 'beginner', label: 'Beginner', description: 'New to exercise or returning after a break' },
  { value: 'intermediate', label: 'Intermediate', description: '6+ months of consistent training' },
  { value: 'advanced', label: 'Advanced', description: '2+ years of training experience' },
]

const TRAINING_LOCATIONS = [
  { value: 'home', label: 'Home', description: 'Train in the comfort of your home' },
  { value: 'gym', label: 'Gym', description: 'Access to gym facilities' },
]

const EQUIPMENT_OPTIONS = [
  { value: 'none', label: 'No Equipment', description: 'Bodyweight exercises only' },
  { value: 'dumbbells', label: 'Dumbbells', description: 'Basic dumbbell set' },
  { value: 'bands', label: 'Resistance Bands', description: 'Bands and basic equipment' },
  { value: 'full_gym', label: 'Full Gym', description: 'Complete gym access' },
]

export function OnboardingStep3({ data, onNext, onBack }: OnboardingStep3Props) {
  const form = useForm<Step3FormData>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      fitness_level: data.fitness_level,
      training_location: data.training_location,
      equipment: data.equipment,
    },
  })

  const trainingLocation = form.watch('training_location')

  function onSubmit(values: Step3FormData) {
    onNext(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="fitness_level"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                What&apos;s your fitness level?
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid gap-3"
                >
                  {FITNESS_LEVELS.map((level) => (
                    <div key={level.value}>
                      <RadioGroupItem
                        value={level.value}
                        id={level.value}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={level.value}
                        className="flex items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-colors"
                      >
                        <div>
                          <span className="font-medium">{level.label}</span>
                          <p className="text-sm text-muted-foreground">
                            {level.description}
                          </p>
                        </div>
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
          name="training_location"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Where will you train?
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  {TRAINING_LOCATIONS.map((location) => (
                    <div key={location.value}>
                      <RadioGroupItem
                        value={location.value}
                        id={location.value}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={location.value}
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-colors"
                      >
                        <span className="font-medium">{location.label}</span>
                        <span className="text-xs text-muted-foreground text-center">
                          {location.description}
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
          name="equipment"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Wrench className="h-4 w-4" />
                Available Equipment
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-3"
                >
                  {EQUIPMENT_OPTIONS.filter((eq) => {
                    // Filter options based on training location
                    if (trainingLocation === 'home') {
                      return eq.value !== 'full_gym'
                    }
                    return true
                  }).map((equipment) => (
                    <div key={equipment.value}>
                      <RadioGroupItem
                        value={equipment.value}
                        id={equipment.value}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={equipment.value}
                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-colors text-center"
                      >
                        <span className="font-medium text-sm">{equipment.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {equipment.description}
                        </span>
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormDescription>
                {trainingLocation === 'gym' && 'Full gym access includes all equipment'}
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
