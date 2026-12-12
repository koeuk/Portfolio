import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function NotFound() {
  return (
    <Container className="bento-grid sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="bento-tile grid-paper flex items-center justify-center bg-tint p-8 font-display text-6xl font-extrabold tracking-tight text-accent sm:text-8xl">
        404
      </div>
      <div className="bento-tile flex flex-col items-start justify-center p-8 sm:p-10">
        <h1 className="t-h2">Page not found</h1>
        <Button href="/" variant="main" className="mt-6">Go home</Button>
      </div>
    </Container>
  )
}
