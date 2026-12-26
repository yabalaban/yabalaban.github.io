'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])

  function toggle() {
    const enabled = document.documentElement.classList.toggle('dark')
    setDark(enabled)
    try {
      localStorage.theme = enabled ? 'dark' : 'light'
    } catch {
      // The theme still works when storage is disabled.
    }
  }

  return (
    <button className="theme" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg aria-hidden="true"><use href={dark ? '#sun' : '#moon'} /></svg>
    </button>
  )
}
