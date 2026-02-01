'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'
import { History, TrendingDown, TrendingUp } from 'lucide-react'

interface CheckinHistoryProps {
  checkins: any[]
}

export function CheckinHistory({ checkins }: CheckinHistoryProps) {
  if (checkins.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-muted-foreground" />
            Check-in History
          </CardTitle>
          <CardDescription>Your progress over time</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          No check-ins yet. Submit your first check-in to start tracking your progress!
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5 text-primary" />
          Check-in History
        </CardTitle>
        <CardDescription>Your progress over time</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {checkins.map((checkin, index) => {
            const previousCheckin = checkins[index + 1]
            const weightChange = previousCheckin
              ? checkin.weight_kg - previousCheckin.weight_kg
              : 0

            return (
              <div
                key={checkin.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">W{checkin.week_number}</span>
                  </div>
                  <div>
                    <p className="font-medium">Week {checkin.week_number}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(checkin.created_at), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground">Weight</p>
                    <p className="font-medium flex items-center gap-1">
                      {checkin.weight_kg} kg
                      {weightChange !== 0 && (
                        <span className={weightChange < 0 ? 'text-green-500' : 'text-amber-500'}>
                          {weightChange < 0 ? (
                            <TrendingDown className="h-3 w-3" />
                          ) : (
                            <TrendingUp className="h-3 w-3" />
                          )}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Workout</p>
                    <p className="font-medium">{checkin.workout_adherence_percent}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Nutrition</p>
                    <p className="font-medium">{checkin.nutrition_adherence_percent}%</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
