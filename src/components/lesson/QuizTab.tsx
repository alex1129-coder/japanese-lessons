import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CheckCircle2, XCircle } from 'lucide-react'
import { useLanguage, i18n } from '@/lib/settings'
import type { Lesson } from '@/lib/lessons'

interface QuizTabProps {
  lesson: Lesson
}

export function QuizTab({ lesson }: QuizTabProps) {
  const { language } = useLanguage()
  const t = i18n[language]
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  const checkAnswers = () => setChecked(true)

  const reset = () => {
    setAnswers({})
    setChecked(false)
  }

  const score = checked
    ? lesson.quiz.filter(q => answers[q.id] === q.answer).length
    : 0

  const getCategoryLabel = (category: string) => {
    if (category === 'vocabulary') return t.vocabulary
    if (category === 'grammar') return t.grammar
    if (category === 'reading') return t.reading
    return category
  }

  return (
    <div className="space-y-4">
      {lesson.quiz.map((q, index) => {
        const isCorrect = checked && answers[q.id] === q.answer
        const isWrong = checked && answers[q.id] !== undefined && answers[q.id] !== q.answer

        return (
          <Card
            key={q.id}
            className={
              checked
                ? isCorrect
                  ? 'border-green-300 dark:border-green-700'
                  : isWrong
                    ? 'border-red-300 dark:border-red-700'
                    : ''
                : ''
            }
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                {q.type === 'reading' ? (
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{index + 1}.</span>
                    <span className="text-3xl font-bold">{q.question}</span>
                    <span className="text-sm text-muted-foreground">
                      {language === 'zh' ? '的讀音是？' : 'の読み方は？'}
                    </span>
                  </div>
                ) : (
                  <p className="text-lg font-semibold">
                    {index + 1}. {q.question}
                  </p>
                )}
                <Badge variant="outline">{getCategoryLabel(q.category)}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={answers[q.id] || ''}
                onValueChange={value => {
                  if (!checked) setAnswers(prev => ({ ...prev, [q.id]: value }))
                }}
                className="space-y-2"
              >
                {q.options.map(option => {
                  const isOptionCorrect = checked && option === q.answer
                  const isOptionWrong =
                    checked && option === answers[q.id] && option !== q.answer

                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${
                        isOptionCorrect
                          ? 'bg-green-50 border-green-300 dark:bg-green-950/30 dark:border-green-700'
                          : isOptionWrong
                            ? 'bg-red-50 border-red-300 dark:bg-red-950/30 dark:border-red-700'
                            : !checked && answers[q.id] === option
                              ? 'border-primary bg-primary/5'
                              : 'hover:bg-muted/50'
                      } ${checked ? 'cursor-default' : ''}`}
                    >
                      <RadioGroupItem value={option} disabled={checked} />
                      <span className="flex-1">{option}</span>
                      {isOptionCorrect && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                      {isOptionWrong && <XCircle className="h-4 w-4 text-red-600" />}
                    </label>
                  )
                })}
              </RadioGroup>
            </CardContent>
          </Card>
        )
      })}

      <div className="flex gap-3">
        <Button onClick={checkAnswers} disabled={checked}>
          {t.checkAnswers}
        </Button>
        <Button variant="outline" onClick={reset}>
          {t.reset}
        </Button>
      </div>

      {checked && (
        <Alert variant={score === lesson.quiz.length ? 'default' : 'destructive'}>
          <CheckCircle2 className="h-4 w-4" />
          <AlertTitle>{t.score}</AlertTitle>
          <AlertDescription className="text-lg font-bold">
            {score} / {lesson.quiz.length} (
            {Math.round((score / lesson.quiz.length) * 100)}%)
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
