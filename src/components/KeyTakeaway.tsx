import { Lightbulb } from 'lucide-react'

interface KeyTakeawayProps {
  text: string
}

export default function KeyTakeaway({ text }: KeyTakeawayProps) {
  return (
    <div className="rounded-xl border border-accent-500/15 bg-accent-500/5 p-5">
      <div className="mb-2 flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-accent-400" />
        <h3 className="text-sm font-semibold text-text-primary">Key Takeaway</h3>
      </div>
      <p className="text-sm leading-relaxed text-text-secondary">
        {text}
      </p>
    </div>
  )
}
