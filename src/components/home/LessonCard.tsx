import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Lesson } from '@/lib/lessons'

interface LessonCardProps {
  lesson: Lesson
}

export function LessonCard({ lesson }: LessonCardProps) {
  const { title, date, level, tags, summary, source } = lesson.frontmatter

  return (
    <Link to={`/lesson/${lesson.slug}`}>
      <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex gap-1.5">
              <Badge variant="secondary">{level}</Badge>
              {source && <Badge variant="outline">{source}</Badge>}
            </div>
            <span className="text-sm text-muted-foreground">{date}</span>
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-3">{summary}</p>
          <div className="flex flex-wrap gap-1">
            {tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
