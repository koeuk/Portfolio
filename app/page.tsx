import { About } from '@/components/home/About'
import { Hero } from '@/components/home/Hero'
import { Marquee } from '@/components/home/Marquee'
import { Projects } from '@/components/home/Projects'
import { Skills } from '@/components/home/Skills'
import { WorkExperience } from '@/components/home/WorkExperience'
import { Container } from '@/components/ui/Container'

export default function HomePage() {
  return (
    <>
      <Container wide>
        <Hero />
      </Container>
      <Marquee />
      <Container wide>
        <Skills />
        <Projects />
        <WorkExperience />
        <About />
      </Container>
    </>
  )
}
