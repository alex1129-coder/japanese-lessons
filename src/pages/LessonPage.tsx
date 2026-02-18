import { useParams, Link } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { getLessonBySlug } from '@/lib/lessons'
import { useLanguage, i18n } from '@/lib/settings'
import { TextTab } from '@/components/lesson/TextTab'
import { VocabTab } from '@/components/lesson/VocabTab'
import { GrammarTab } from '@/components/lesson/GrammarTab'
import { QuizTab } from '@/components/lesson/QuizTab'
import { ExtraTab } from '@/components/lesson/ExtraTab'

export function LessonPage() {
  const { slug } = useParams<{ slug: string }>()
  const { language } = useLanguage()
  const t = i18n[language]
  const lesson = slug ? getLessonBySlug(slug) : undefined

  if (!lesson) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">
          {language === 'zh' ? '找不到課程' : 'レッスンが見つかりません'}
        </p>
        <Button asChild variant="outline">
          <Link to="/">{t.backToHome}</Link>
        </Button>
      </div>
    )
  }

  const { title, level, tags, date, source } = lesson.frontmatter

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-1" />
            {t.backToHome}
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <Badge>{level}</Badge>
          {source && <Badge variant="secondary">{source}</Badge>}
          {tags.map(tag => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
          <span className="text-sm text-muted-foreground">{date}</span>
        </div>
      </div>

      <Tabs defaultValue="text">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="text">{t.text}</TabsTrigger>
          <TabsTrigger value="vocabulary">{t.vocabulary}</TabsTrigger>
          <TabsTrigger value="grammar">{t.grammar}</TabsTrigger>
          <TabsTrigger value="quiz">{t.quiz}</TabsTrigger>
          <TabsTrigger value="extra">{t.extra}</TabsTrigger>
        </TabsList>
        <TabsContent value="text" className="mt-6">
          <TextTab lesson={lesson} />
        </TabsContent>
        <TabsContent value="vocabulary" className="mt-6">
          <VocabTab lesson={lesson} />
        </TabsContent>
        <TabsContent value="grammar" className="mt-6">
          <GrammarTab lesson={lesson} />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <QuizTab lesson={lesson} />
        </TabsContent>
        <TabsContent value="extra" className="mt-6">
          <ExtraTab lesson={lesson} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
