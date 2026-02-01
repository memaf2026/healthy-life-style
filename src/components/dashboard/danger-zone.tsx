'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface DangerZoneProps {
  userId: string
}

export function DangerZone({ userId }: DangerZoneProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  async function handleResetPlan() {
    setIsLoading(true)
    const supabase = createClient()

    try {
      // Delete all plans and related data for this user
      const { data: plans } = await supabase
        .from('plans')
        .select('id')
        .eq('user_id', userId)

      if (plans) {
        for (const plan of plans) {
          // Delete workout items
          const { data: workoutDays } = await supabase
            .from('workout_days')
            .select('id')
            .eq('plan_id', plan.id)

          if (workoutDays) {
            for (const day of workoutDays) {
              await supabase
                .from('workout_items')
                .delete()
                .eq('workout_day_id', day.id)
            }
          }

          // Delete meal items
          const { data: mealDays } = await supabase
            .from('meal_days')
            .select('id')
            .eq('plan_id', plan.id)

          if (mealDays) {
            for (const day of mealDays) {
              await supabase
                .from('meal_items')
                .delete()
                .eq('meal_day_id', day.id)
            }
          }

          // Delete workout days
          await supabase
            .from('workout_days')
            .delete()
            .eq('plan_id', plan.id)

          // Delete meal days
          await supabase
            .from('meal_days')
            .delete()
            .eq('plan_id', plan.id)
        }

        // Delete plans
        await supabase
          .from('plans')
          .delete()
          .eq('user_id', userId)
      }

      // Delete checkins
      await supabase
        .from('checkins')
        .delete()
        .eq('user_id', userId)

      // Reset onboarding status
      await supabase
        .from('profiles')
        .update({ onboarding_completed: false })
        .eq('id', userId)

      // Delete goals
      await supabase
        .from('goals')
        .delete()
        .eq('user_id', userId)

      toast({
        title: 'Plan Reset',
        description: 'Your plan has been reset. Redirecting to onboarding...',
      })

      setIsOpen(false)
      router.push('/onboarding')
    } catch (error) {
      console.error('Reset error:', error)
      toast({
        title: 'Error',
        description: 'Failed to reset plan. Please try again.',
        variant: 'destructive',
      })
    }

    setIsLoading(false)
  }

  return (
    <Card className="border-destructive/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertTriangle className="h-5 w-5" />
          Danger Zone
        </CardTitle>
        <CardDescription>Irreversible actions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between p-4 border border-destructive/50 rounded-lg">
          <div>
            <p className="font-medium">Reset Plan</p>
            <p className="text-sm text-muted-foreground">
              Delete all your plans, workouts, meals, and check-ins. Start fresh with a new onboarding.
            </p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Are you sure?</DialogTitle>
                <DialogDescription>
                  This action cannot be undone. This will permanently delete all your:
                </DialogDescription>
              </DialogHeader>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Workout plans and progress</li>
                <li>Meal plans and grocery lists</li>
                <li>Check-in history</li>
                <li>Goal settings</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                You will need to complete the onboarding process again.
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleResetPlan}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Resetting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Reset Everything
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  )
}
