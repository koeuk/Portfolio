import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function NotFound() {
  return (
    <Container className="reveal py-16 text-center sm:py-24">
      <p className="t-label">Error</p>
      <p className="mt-4 font-display text-8xl font-bold tracking-tight sm:text-9xl">
        4<span className="mark">0</span>4
      </p>
      <p className="t-lead mt-6">This page doesn&apos;t exist.</p>
      <Button href="/" variant="main" className="mt-10">
        Go home
      </Button>
    </Container>
  )
}
