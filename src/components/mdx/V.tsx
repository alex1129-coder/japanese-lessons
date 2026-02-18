import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface VProps {
  id: string
  children: React.ReactNode
  word?: string
  meaning?: string
}

export function V({ children, word, meaning }: VProps) {
  if (word && meaning) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="text-orange-500 dark:text-orange-400 font-semibold cursor-help">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p className="font-bold">{word}</p>
          <p className="text-sm">{meaning}</p>
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    <span className="text-orange-500 dark:text-orange-400 font-semibold">
      {children}
    </span>
  )
}
