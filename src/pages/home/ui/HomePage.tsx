import React from 'react'
import { Header } from '@/widgets/header'
import { Container } from '@/shared/ui/Container'
import { ProjectCard } from '@/entities/project'
import { SITE_NAME } from '@/shared/config/constants'

const projects = [
  {
    id: 1,
    title: 'React Приложение',
    description: 'Современное веб-приложение на React',
    technologies: ['React', 'TypeScript']
  },
  {
    id: 2,
    title: 'E-commerce Сайт',
    description: 'Интернет-магазин с корзиной товаров',
    technologies: ['Next.js', 'Tailwind']
  },
  {
    id: 3,
    title: 'Мобильное Приложение',
    description: 'Кроссплатформенное приложение',
    technologies: ['React Native']
  }
]

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Container>
        <main className="py-12">
          <h1 className="text-4xl font-bold text-center mb-8">
            {SITE_NAME}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Обо мне</h2>
            <p className="text-gray-600">
              Frontend разработчик с опытом работы с React, TypeScript и современными инструментами разработки.
            </p>
          </div>
        </main>
      </Container>
    </div>
  )
}