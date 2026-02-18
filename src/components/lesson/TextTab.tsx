import type { Lesson } from '@/lib/lessons'
import { V } from '@/components/mdx/V'
import { G } from '@/components/mdx/G'
import { Text } from '@/components/mdx/Text'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLanguage, i18n } from '@/lib/settings'

interface TextTabProps {
  lesson: Lesson
}

export function TextTab({ lesson }: TextTabProps) {
  const { language } = useLanguage()
  const t = i18n[language]
  const { Component, vocabulary, grammar } = lesson

  const vocabMap = new Map(vocabulary.map(v => [v.id, v]))
  const grammarMap = new Map(grammar.map(g => [g.id, g]))

  const components = {
    V: (props: { id: string; children: React.ReactNode }) => {
      const vocab = vocabMap.get(props.id)
      return <V {...props} word={vocab?.word} meaning={vocab?.meaning} />
    },
    G: (props: { id: string; children: React.ReactNode }) => {
      const gram = grammarMap.get(props.id)
      return <G {...props} pattern={gram?.pattern} meaning={gram?.meaning} />
    },
    Text,
    Extra: (() => null) as React.ComponentType<any>,
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.text}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-lg leading-[2.2]">
          <Component components={components} />
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>{t.legend}：</span>
          <Badge variant="outline" className="text-orange-500 border-orange-300 dark:text-orange-400 dark:border-orange-700">
            {t.vocabHighlight}
          </Badge>
          <span className="underline decoration-red-500 decoration-2 underline-offset-4">
            {t.grammarHighlight}
          </span>
        </div>
      </CardFooter>
    </Card>
  )
}
