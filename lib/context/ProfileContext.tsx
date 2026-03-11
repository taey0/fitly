'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  UserProfile,
  BodyProfile,
  StyleProfile,
  FitProfile,
} from '../types'

const DEFAULT_BODY: BodyProfile = {
  gender: '',
  height: '',
  weight: '',
  topSize: '',
  bottomSize: '',
  bodyNotes: '',
}

const DEFAULT_STYLE: StyleProfile = {
  clothingTypes: [],
  styles: [],
  colors: [],
  materials: [],
  occasions: [],
  budgetMin: 50,
  budgetMax: 400,
}

const DEFAULT_FIT: FitProfile = {
  fitType: '',
  length: '',
  rise: '',
}

const DEFAULT_PROFILE: UserProfile = {
  body: DEFAULT_BODY,
  style: DEFAULT_STYLE,
  fit: DEFAULT_FIT,
}

interface ProfileContextType {
  profile: UserProfile
  setBody: (body: BodyProfile) => void
  setStyle: (style: StyleProfile) => void
  setFit: (fit: FitProfile) => void
  resetProfile: () => void
  hasCompletedOnboarding: boolean
  isHydrated: boolean
}

const ProfileContext = createContext<ProfileContextType | null>(null)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load saved profile from localStorage after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('fitly-profile')
      if (saved) {
        const parsed = JSON.parse(saved)
        // Merge with defaults to handle schema additions (e.g. clothingTypes)
        setProfile({
          body: { ...DEFAULT_BODY, ...parsed.body },
          style: { ...DEFAULT_STYLE, ...parsed.style },
          fit: { ...DEFAULT_FIT, ...parsed.fit },
        })
      }
    } catch {
      // ignore parse errors
    }
    setIsHydrated(true)
  }, [])

  // Persist profile changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('fitly-profile', JSON.stringify(profile))
    }
  }, [profile, isHydrated])

  const setBody = useCallback(
    (body: BodyProfile) => setProfile((p) => ({ ...p, body })),
    []
  )
  const setStyle = useCallback(
    (style: StyleProfile) => setProfile((p) => ({ ...p, style })),
    []
  )
  const setFit = useCallback(
    (fit: FitProfile) => setProfile((p) => ({ ...p, fit })),
    []
  )
  const resetProfile = useCallback(() => {
    setProfile(DEFAULT_PROFILE)
    localStorage.removeItem('fitly-profile')
  }, [])

  const hasCompletedOnboarding = !!(
    profile.body.gender &&
    (profile.style.clothingTypes?.length ?? 0) > 0 &&
    profile.style.styles.length > 0 &&
    profile.fit.fitType
  )

  return (
    <ProfileContext.Provider
      value={{
        profile,
        setBody,
        setStyle,
        setFit,
        resetProfile,
        hasCompletedOnboarding,
        isHydrated,
      }}
    >
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile(): ProfileContextType {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within <ProfileProvider>')
  return ctx
}
