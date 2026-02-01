'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Dumbbell } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { OnboardingStep1 } from '@/components/onboarding/step-1'
import { OnboardingStep2 } from '@/components/onboarding/step-2'
import { OnboardingStep3 } from '@/components/onboarding/step-3'
import { OnboardingStep4 } from '@/components/onboarding/step-4'
import { OnboardingReview } from '@/components/onboarding/review'
import type { OnboardingFormData } from '@/types'
import { createClient } from '@/lib/supabase/client'

const STEPS = [
  { title: 'Personal Info', description: 'Tell us about yourself' },
  { title: 'Your Goals', description: 'What do you want to achieve?' },
  { title: 'Training Setup', description: 'Where and how will you train?' },
  { title: 'Dietary Preferences', description: 'Any food preferences or restrictions?' },
  { title: 'Review', description: 'Confirm your information' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Partial<OnboardingFormData>>({
    dietary_preferences: ['halal'],
    allergies: [],
    excluded_foods: [],
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      // Check if onboarding is already completed
      const { data: profile } = await supabase
        .from('profiles')
        .select('onboarding_completed')
        .eq('id', user.id)
        .single()

      if (profile?.onboarding_completed) {
        router.push('/dashboard')
        return
      }

      setIsLoading(false)
    }

    checkAuth()
  }, [router])

  const progress = (currentStep / STEPS.length) * 100

  const handleStepComplete = (data: Partial<OnboardingFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }))
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/20" />
          <div className="h-4 w-32 bg-muted rounded" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
            <Dumbbell className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">Healthy Life Planner</span>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">
              Step {currentStep} of {STEPS.length}
            </span>
            <span className="font-medium">{STEPS[currentStep - 1].title}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
            <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep === 1 && (
              <OnboardingStep1
                data={formData}
                onNext={handleStepComplete}
              />
            )}
            {currentStep === 2 && (
              <OnboardingStep2
                data={formData}
                onNext={handleStepComplete}
                onBack={handleBack}
              />
            )}
            {currentStep === 3 && (
              <OnboardingStep3
                data={formData}
                onNext={handleStepComplete}
                onBack={handleBack}
              />
            )}
            {currentStep === 4 && (
              <OnboardingStep4
                data={formData}
                onNext={handleStepComplete}
                onBack={handleBack}
              />
            )}
            {currentStep === 5 && (
              <OnboardingReview
                data={formData as OnboardingFormData}
                onBack={handleBack}
              />
            )}
          </CardContent>
        </Card>

        {/* Step Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {STEPS.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full transition-colors ${
                index + 1 === currentStep
                  ? 'bg-primary'
                  : index + 1 < currentStep
                  ? 'bg-primary/50'
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
