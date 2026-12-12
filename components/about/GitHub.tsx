import { ArrowUpRight, GitBranch } from 'lucide-react'
import { Button } from '@/components/ui/Button'

/** GitHub activity and profile link for the My Info tab. */
export function GitHub() {
  return (
    <section id="github" className="bento-grid lg:grid-cols-3">
      <div className="bento-tile flex flex-col items-start justify-between gap-6 bg-tint p-6 sm:p-8">
        <div>
          <GitBranch className="mb-4 h-7 w-7 text-accent" aria-hidden />
          <h2 className="t-h2">GitHub</h2>
          <p className="mt-2 text-muted">github.com/koeuk</p>
        </div>
        <Button href="/github" variant="main">
          View contribution history
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      <div className="bento-tile flex flex-col justify-center overflow-hidden p-3 lg:col-span-2">
        <img
          src="https://github-readme-activity-graph.vercel.app/graph?username=koeuk&theme=react-dark&hide_border=true&area=true"
          alt="GitHub contribution activity graph"
          className="block w-full rounded-base"
          loading="lazy"
        />
      </div>
      <div className="bento-tile overflow-hidden p-4 sm:p-6 lg:col-span-3">
        <h3 className="t-h3 mb-4">Contribution calendar</h3>
        <img
          src="https://ghchart.rshah.org/4ade80/koeuk"
          alt="GitHub contribution heatmap"
          className="block w-full"
          loading="lazy"
        />
      </div>
    </section>
  )
}
