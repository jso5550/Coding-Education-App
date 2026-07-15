import { cn } from '@/lib/utils'

export function CodeBlock({
  code,
  className,
  filename = 'main.py',
}: {
  code: string
  className?: string
  filename?: string
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-[oklch(0.16_0.02_264)]',
        className,
      )}
    >
      {/* 에디터 창 헤더 */}
      <div className="flex items-center gap-2 border-b border-border/60 bg-[oklch(0.22_0.02_264)] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-heart" />
          <span className="size-2.5 rounded-full bg-gold" />
          <span className="size-2.5 rounded-full bg-brand" />
        </span>
        <span className="ml-1 font-mono text-xs text-muted-foreground">
          {filename}
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-sm leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  )
}
