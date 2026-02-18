import { Badge } from '@/components/ui/badge'
import { useLanguage, i18n } from '@/lib/settings'

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1']

interface LevelFilterProps {
  selected: string | null
  onSelect: (level: string | null) => void
}

export function LevelFilter({ selected, onSelect }: LevelFilterProps) {
  const { language } = useLanguage()
  const t = i18n[language]

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={selected === null ? 'default' : 'outline'}
        className="cursor-pointer text-sm px-3 py-1"
        onClick={() => onSelect(null)}
      >
        {t.allLevels}
      </Badge>
      {LEVELS.map(level => (
        <Badge
          key={level}
          variant={selected === level ? 'default' : 'outline'}
          className="cursor-pointer text-sm px-3 py-1"
          onClick={() => onSelect(selected === level ? null : level)}
        >
          {level}
        </Badge>
      ))}
    </div>
  )
}
