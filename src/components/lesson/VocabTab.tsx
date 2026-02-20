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

interface VocabTabProps {
  lesson: Lesson
}

export function VocabTab({ lesson }: VocabTabProps) {
  const { language } = useLanguage()
  const t = i18n[language]

  return (
    <Accordion type="single" collapsible defaultValue={lesson.vocabulary[0]?.id}>
      {lesson.vocabulary.map(vocab => (
        <AccordionItem key={vocab.id} value={vocab.id}>
          <AccordionTrigger className="hover:no-underline">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold">{vocab.word}</span>
              <span className="text-muted-foreground">({vocab.reading})</span>
              <Badge variant="secondary">{vocab.partOfSpeech}</Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">{t.meaning}</h4>
                  <p className="text-base">{vocab.meaning}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1">{t.usage}</h4>
                  <p className="text-base">{vocab.usage}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">{t.examples}</h4>
                  <div className="space-y-2">
                    {vocab.examples.map((ex, i) => (
                      <div key={i} className="bg-muted/50 p-3 rounded-lg border-l-3 border-orange-400">
                        <p>{ex.ja}</p>
                        <p className="text-sm text-muted-foreground mt-1">{ex.zh}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">{t.similarWords}</h4>
                  <div className="space-y-2">
                    {vocab.similar.map((s, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <Badge variant="outline">{s.word}</Badge>
                        <span className="text-sm text-muted-foreground">{s.note}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {vocab.practice && (
                  <PracticeSection practice={vocab.practice} accentColor="orange" />
                )}
              </CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
