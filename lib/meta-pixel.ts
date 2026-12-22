"use client"

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ""

const UTM_STORAGE_KEY = "portacerta_utm_params"

declare global {
  interface Window {
    fbq?: (...args: any[]) => void
    _fbq?: any
  }
}

export interface UtmParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_content?: string
  utm_term?: string
  fbclid?: string
  landing_url?: string
}

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {}

  const searchParams = new URLSearchParams(window.location.search)
  const keys: (keyof UtmParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
  ]

  let stored: UtmParams = {}
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY)
    if (raw) stored = JSON.parse(raw)
  } catch {
    // ignore storage errors
  }

  let hasNew = false
  const fresh: UtmParams = { ...stored }
  for (const key of keys) {
    const val = searchParams.get(key)
    if (val) {
      fresh[key] = val
      hasNew = true
    }
  }

  if (!fresh.landing_url) {
    fresh.landing_url = window.location.href
  }

  if (hasNew || !stored.landing_url) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fresh))
    } catch {
      // ignore storage errors
    }
  }

  return fresh
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY)
    return raw ? JSON.parse(raw) : captureUtmParams()
  } catch {
    return {}
  }
}

export function trackMetaEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === "undefined") return
  if (typeof window.fbq === "function") {
    if (params) {
      window.fbq("track", eventName, params)
    } else {
      window.fbq("track", eventName)
    }
  }
}

export function trackMetaCustomEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === "undefined") return
  if (typeof window.fbq === "function") {
    if (params) {
      window.fbq("trackCustom", eventName, params)
    } else {
      window.fbq("trackCustom", eventName)
    }
  }
}
