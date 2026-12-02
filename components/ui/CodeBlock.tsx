'use client'

import { useRef, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Code sample with a title bar and a copy button. Pass `code`, or the code as children. */
export function CodeBlock({
  title,
  language,
  code,
  className,
  children,
}: {
  /** Shown in the title bar; falls back to `language` */
  title?: string
  language?: string
  code?: string
  className?: string
  children?: ReactNode
}) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(preRef.current?.textContent ?? '')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked (insecure context); the code can still be selected by hand.
    }
  }

  return (
    <div className={cn('my-6 overflow-hidden rounded-card border-2 border-border bg-bw shadow-brutal-sm', className)}>
      <div className="flex items-center justify-between border-b-2 border-border/10 bg-fg px-4 py-2 font-mono text-xs uppercase tracking-wider text-bg">
        <span>{title ?? language ?? 'code'}</span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-base border-2 border-bg px-2 py-0.5 font-mono text-[11px] font-semibold uppercase text-bg transition-colors hover:border-main hover:bg-main hover:text-main-fg"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre ref={preRef} className="overflow-x-auto p-5 text-sm leading-relaxed">
        <code className="whitespace-pre font-mono">{code ?? children}</code>
      </pre>
    </div>
  )
}
