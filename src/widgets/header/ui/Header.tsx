import React from 'react'
import { Container } from '@/shared/ui/Container'
import { ThemeToggle } from '@/features/theme-toggle'

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <Container className="flex justify-between items-center py-4">
        <h1 className="text-2xl font-bold">Разработчик - Давлетов Динис</h1>
        <ThemeToggle />
      </Container>
    </header>
  )
}