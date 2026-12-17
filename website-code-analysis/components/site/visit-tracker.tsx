'use client'

import { useEffect } from 'react'

const KEY = 'ea_visitor_id'

export function getVisitorId() {
  try {
    let id = localStorage.getItem(KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(KEY, id)
    }
    return id
  } catch {
    return crypto.randomUUID()
  }
}

export function VisitTracker() {
  useEffect(() => {
    if (sessionStorage.getItem('ea_tracked')) return
    sessionStorage.setItem('ea_tracked', '1')
    const payload = JSON.stringify({ vid: getVisitorId(), event: 'visit' })
    const blob = new Blob([payload], { type: 'application/json' })
    if (!navigator.sendBeacon?.('/api/track', blob)) {
      fetch('/api/track', { method: 'POST', body: payload, keepalive: true }).catch(() => {})
    }
  }, [])

  return null
}
