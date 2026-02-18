import type { Lesson } from '@/lib/lessons'
import { V } from '@/components/mdx/V'
import { G } from '@/components/mdx/G'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface ExtraTabProps {
  lesson: Lesson
}

export function ExtraTab({ lesson }: ExtraTabProps) {
  const { Component } = lesson

  const components = {
    Extra: ({ title, children }: { title: string; children: React.ReactNode }) => (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-neutral dark:prose-invert max-w-none prose-table:border-collapse prose-th:border prose-th:border-border prose-th:px-3 prose-th:py-2 prose-th:bg-muted prose-td:border prose-td:border-border prose-td:px-3 prose-td:py-2">
          {children}
        </CardContent>
      </Card>
    ),
    Text: (() => null) as React.ComponentType<any>,
    V: (props: { id: string; children: React.ReactNode }) => <V {...props} />,
    G: (props: { id: string; children: React.ReactNode }) => <G {...props} />,
  }

  return <Component components={components} />
}
