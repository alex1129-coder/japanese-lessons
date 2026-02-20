import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useLanguage, i18n } from '@/lib/settings'
import { PracticeSection } from './PracticeSection'
import type { Lesson } from '@/lib/lessons'

interface GrammarTabProps {
  lesson: Lesson
}

export function GrammarTab({ lesson }: GrammarTabProps) {
  const { language } = useLanguage()
  const t = i18n[language]

  return (
    <Accordion type="single" collapsible defaultValue={lesson.grammar[0]?.id}>
      {lesson.grammar.map(gram => (
        <AccordionItem key={gram.id} value={gram.id}>
          <AccordionTrigger className="hover:no-underline">
            <span className="text-lg font-bold">{gram.pattern}</span>
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">{t.meaning}</h4>
                  <p className="text-base">{gram.meaning}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">{t.connection}</h4>
                  <code className="bg-muted px-3 py-1.5 rounded text-sm">{gram.connection}</code>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">{t.usage}</h4>
                  <p className="text-base">{gram.usage}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">{t.examples}</h4>
                  <div className="space-y-2">
                    {gram.examples.map((ex, i) => (
                      <div key={i} className="bg-muted/50 p-3 rounded-lg border-l-3 border-red-400">
                        <p>{ex.ja}</p>
                        <p className="text-sm text-muted-foreground mt-1">{ex.zh}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">{t.similarGrammar}</h4>
                  <div className="space-y-2">
                    {gram.similar.map((s, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <Badge variant="outline">{s.pattern}</Badge>
                        <span className="text-sm text-muted-foreground">{s.note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {gram.practice && (
                  <PracticeSection practice={gram.practice} accentColor="red" />
                )}
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
