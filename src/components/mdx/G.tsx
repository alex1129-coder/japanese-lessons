import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface GProps {
  id: string
  children: React.ReactNode
  pattern?: string
  meaning?: string
}

export function G({ children, pattern, meaning }: GProps) {
  if (pattern && meaning) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="underline decoration-red-500 decoration-2 underline-offset-4 cursor-help">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p className="font-bold">{pattern}</p>
          <p className="text-sm">{meaning}</p>
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    <span className="underline decoration-red-500 decoration-2 underline-offset-4">
      {children}
    </span>
  )
}
