import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ProfileSettings } from '@/components/dashboard/profile-settings'
import { GoalSettings } from '@/components/dashboard/goal-settings'
import { DangerZone } from '@/components/dashboard/danger-zone'
import { Settings, User, Target, AlertTriangle } from 'lucide-react'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Get health profile
  const { data: healthProfile } = await supabase
    .from('health_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  // Get active goal
  const { data: goal } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  return (
    <div className="space-y-6 pb-20 md:pb-0 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="h-8 w-8 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <ProfileSettings
        user={user}
        profile={profile}
        healthProfile={healthProfile}
      />

      <Separator />

      {/* Goal Settings */}
      <GoalSettings goal={goal} userId={user.id} />

      <Separator />

      {/* Danger Zone */}
      <DangerZone userId={user.id} />
    </div>
  )
}
