'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Loader2, CheckCircle, RefreshCw } from 'lucide-react'
import { checkinSchema, type CheckinFormData } from '@/lib/validations/checkin'
import { submitCheckin } from '@/actions/checkin'
import { useToast } from '@/hooks/use-toast'

interface CheckinFormProps {
  userId: string
  planId?: string
  goalId?: string
  weekNumber: number
  currentWeight: number
  workoutAdherence: number
  hasCheckedIn: boolean
}

export function CheckinForm({
  userId,
  planId,
  goalId,
  weekNumber,
  currentWeight,
  workoutAdherence,
  hasCheckedIn,
}: CheckinFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<CheckinFormData>({
    resolver: zodResolver(checkinSchema),
    defaultValues: {
      weight_kg: currentWeight,
      workout_adherence_percent: workoutAdherence,
      nutrition_adherence_percent: 80,
      notes: '',
    },
  })

  const nutritionAdherence = form.watch('nutrition_adherence_percent')

  async function onSubmit(data: CheckinFormData) {
    if (!planId || !goalId) {
      toast({
        title: 'Error',
        description: 'No active plan found',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)

    const result = await submitCheckin({
      userId,
      planId,
      goalId,
      weekNumber,
      ...data,
    })

    setIsLoading(false)

    if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      })
      return
    }

    toast({
      title: 'Check-in Submitted',
      description: result.regenerated
        ? 'Your plan has been updated for the next week!'
        : 'Your progress has been recorded.',
    })

    router.refresh()
  }

  if (hasCheckedIn) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Weekly Check-in
          </CardTitle>
          <CardDescription>Week {weekNumber}</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="success">
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>Already Checked In</AlertTitle>
            <AlertDescription>
              You&apos;ve already submitted your check-in for this week. Come back next week to update your progress!
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Check-in</CardTitle>
        <CardDescription>
          Week {weekNumber} - Record your progress
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="weight_kg"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Weight (kg)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="70"
                      {...field}
                      onChange={(e) => field.onChange(e.target.valueAsNumber || '')}
                    />
                  </FormControl>
                  <FormDescription>
                    Weigh yourself in the morning for consistency
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="workout_adherence_percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Workout Adherence: {field.value}%</FormLabel>
                  <FormControl>
                    <Slider
                      min={0}
                      max={100}
                      step={5}
                      value={[field.value]}
                      onValueChange={(value) => field.onChange(value[0])}
                      className="py-4"
                    />
                  </FormControl>
                  <FormDescription>
                    Percentage of planned workouts completed this week
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nutrition_adherence_percent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nutrition Adherence: {nutritionAdherence}%</FormLabel>
                  <FormControl>
                    <Slider
                      min={0}
                      max={100}
                      step={5}
                      value={[field.value]}
                      onValueChange={(value) => field.onChange(value[0])}
                      className="py-4"
                    />
                  </FormControl>
                  <FormDescription>
                    How closely did you follow your meal plan?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="How do you feel? Any challenges or wins this week?"
                      className="min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Submit & Generate Next Week
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
