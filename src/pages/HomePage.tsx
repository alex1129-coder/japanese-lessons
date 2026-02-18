import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { LevelFilter } from '@/components/home/LevelFilter'
import { LessonCard } from '@/components/home/LessonCard'
import { lessons } from '@/lib/lessons'
import { useLanguage, i18n } from '@/lib/settings'

export function HomePage() {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const { language } = useLanguage()
  const t = i18n[language]

  const filtered = lessons.filter(lesson => {
    if (selectedLevel && lesson.frontmatter.level !== selectedLevel) return false
    if (search) {
      const q = search.toLowerCase()
      return (
        lesson.frontmatter.title.toLowerCase().includes(q) ||
        lesson.frontmatter.summary.toLowerCase().includes(q)
      )
    }
    return true
  })

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">日本語レッスン</h1>
        <p className="text-muted-foreground">
          {language === 'zh' ? '個人日文學習教材' : '個人日本語学習教材'}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder={t.search}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />
        <LevelFilter selected={selectedLevel} onSelect={setSelectedLevel} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(lesson => (
          <LessonCard key={lesson.slug} lesson={lesson} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          {language === 'zh' ? '沒有找到課程' : 'レッスンが見つかりません'}
        </p>
      )}
    </div>
  )
}
