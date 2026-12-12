import { About } from '@/components/home/About'
import { Hero } from '@/components/home/Hero'
import { Projects } from '@/components/home/Projects'
import { Skills } from '@/components/home/Skills'
import { WorkExperience } from '@/components/home/WorkExperience'

export default function HomePage() {
  return (
    <div className="home-sections">
      <Hero />
      <Projects />
      <Skills />
      <WorkExperience />
      <About />
    </div>
  )
}
