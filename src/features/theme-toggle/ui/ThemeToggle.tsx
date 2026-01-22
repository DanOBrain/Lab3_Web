import React from 'react'
import { useTheme } from '../model/useTheme'

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 bg-gray-200 rounded-lg"
    >
      {isDark ? '🌙 Тёмная' : '☀️ Светлая'}
    </button>
  )
}