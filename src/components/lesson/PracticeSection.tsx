import { useState } from 'react'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff } from 'lucide-react'
import { useLanguage, i18n } from '@/lib/settings'

interface Practice {
  translations: Array<{ zh: string; ja: string }>
  prompt: string
}

interface PracticeSectionProps {
  practice: Practice
  accentColor?: 'orange' | 'red'
}

function TranslationItem({
  item,
  index,
  accentColor,
}: {
  item: { zh: string; ja: string }
  index: number
  accentColor: 'orange' | 'red'
}) {
  const [visible, setVisible] = useState(false)
  const { language } = useLanguage()
  const t = i18n[language]

  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">
        {index + 1}. {item.zh}
      </p>
      <div className="flex items-center gap-2">
        <div
          className={`flex-1 min-h-[36px] px-3 py-2 rounded-lg border text-sm transition-all ${
            visible
              ? accentColor === 'orange'
                ? 'bg-orange-50 border-orange-200 dark:bg-orange-950/20 dark:border-orange-800'
                : 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800'
              : 'bg-muted/30 border-dashed'
          }`}
        >
          {visible ? item.ja : ''}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setVisible(v => !v)}
          title={visible ? t.hideAnswer : t.showAnswer}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  )
}

export function PracticeSection({ practice, accentColor = 'orange' }: PracticeSectionProps) {
  const { language } = useLanguage()
  const t = i18n[language]

  return (
    <>
      <Separator />
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-muted-foreground">{t.practice}</h4>

        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">{t.translate}</p>
          <div className="space-y-3">
            {practice.translations.map((item, i) => (
              <TranslationItem
                key={i}
                item={item}
                index={i}
                accentColor={accentColor}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground mb-1">{t.compose}</p>
          <p className="text-sm mb-2">{practice.prompt}</p>
          <Textarea
            placeholder={t.composePlaceholder}
            className="resize-none"
            rows={3}
          />
        </div>
      </div>
    </>
  )
}
