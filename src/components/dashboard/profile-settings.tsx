'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { User } from '@supabase/supabase-js'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { User as UserIcon, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface ProfileSettingsProps {
  user: User
  profile: any
  healthProfile: any
}

export function ProfileSettings({ user, profile, healthProfile }: ProfileSettingsProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [name, setName] = useState(profile?.name || '')
  const [weight, setWeight] = useState(healthProfile?.weight_kg || '')

  async function handleSave() {
    setIsLoading(true)
    const supabase = createClient()

    // Update profile
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ name, updated_at: new Date().toISOString() })
      .eq('id', user.id)

    // Update health profile if weight changed
    if (weight && weight !== healthProfile?.weight_kg) {
      const { error: healthError } = await supabase
        .from('health_profiles')
        .update({ weight_kg: parseFloat(weight), updated_at: new Date().toISOString() })
        .eq('user_id', user.id)

      if (healthError) {
        console.error('Health profile error:', healthError)
      }
    }

    setIsLoading(false)

    if (profileError) {
      toast({
        title: 'Error',
        description: 'Failed to update profile',
        variant: 'destructive',
      })
      return
    }

    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved.',
    })

    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserIcon className="h-5 w-5 text-primary" />
          Profile
        </CardTitle>
        <CardDescription>Your personal information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={user.email || ''} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input id="age" value={healthProfile?.age || ''} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input id="height" value={healthProfile?.height_cm || ''} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label>BMI</Label>
            <Input value={healthProfile?.bmi || ''} disabled />
          </div>
          <div className="space-y-2">
            <Label>BMR</Label>
            <Input value={healthProfile?.bmr ? `${healthProfile.bmr} cal` : ''} disabled />
          </div>
          <div className="space-y-2">
            <Label>TDEE</Label>
            <Input value={healthProfile?.tdee ? `${healthProfile.tdee} cal` : ''} disabled />
          </div>
        </div>

        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
