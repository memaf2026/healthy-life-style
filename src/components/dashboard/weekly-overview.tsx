'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface WeeklyOverviewCardProps {
  workouts: any[]
  currentDay: number
  goal: any
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function WeeklyOverviewCard({ workouts, currentDay, goal }: WeeklyOverviewCardProps) {
  const completedCount = workouts.filter(w => w.is_completed).length
  const targetCount = goal?.workout_days_per_week || 0
  const progressPercentage = targetCount > 0 ? Math.round((completedCount / targetCount) * 100) : 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Weekly Overview
            </CardTitle>
            <CardDescription>
              {completedCount} of {targetCount} workouts completed
            </CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{progressPercentage}%</p>
            <p className="text-xs text-muted-foreground">Progress</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2">
          {DAYS.map((day, index) => {
            const workout = workouts.find(w => w.day_of_week === index)
            const isToday = index === currentDay
            const isCompleted = workout?.is_completed
            const isRestDay = workout?.workout_type === 'Rest'
            const isPast = index < currentDay

            return (
              <div
                key={day}
                className={cn(
                  'flex flex-col items-center p-2 rounded-lg transition-colors',
                  isToday && 'bg-primary/10 ring-2 ring-primary',
                  !isToday && isPast && 'bg-muted/50'
                )}
              >
                <span className={cn(
                  'text-xs font-medium mb-2',
                  isToday ? 'text-primary' : 'text-muted-foreground'
                )}>
                  {day}
                </span>
                {isRestDay ? (
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">R</span>
                  </div>
                ) : isCompleted ? (
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-primary-foreground" />
                  </div>
                ) : (
                  <div className={cn(
                    'h-8 w-8 rounded-full border-2 flex items-center justify-center',
                    isToday ? 'border-primary' : 'border-muted'
                  )}>
                    <Circle className={cn(
                      'h-5 w-5',
                      isToday ? 'text-primary' : 'text-muted'
                    )} />
                  </div>
                )}
                <span className={cn(
                  'text-[10px] mt-1 truncate max-w-full',
                  isToday ? 'text-primary font-medium' : 'text-muted-foreground'
                )}>
                  {workout?.workout_type?.split(' ')[0] || '-'}
                </span>
              </div>
            )
          })}
        </div>

        {/* Workout Types Legend */}
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full border-2 border-primary" />
            <span>Today</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full border-2 border-muted" />
            <span>Upcoming</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded-full bg-muted" />
            <span>Rest Day</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
