type Practice = {
  translations: Array<{ zh: string; ja: string }>
  prompt: string
}

const modules = import.meta.glob('../../content/lessons/*.mdx', { eager: true }) as Record<
  string,
  {
    default: React.ComponentType<{ components?: Record<string, React.ComponentType<any>> }>
    frontmatter: {
      title: string
      date: string
      level: string
      tags: string[]
      summary: string
      source?: string
    }
    vocabulary?: Array<{
      id: string
      word: string
      reading: string
      meaning: string
      partOfSpeech: string
      usage: string
      examples: Array<{ ja: string; zh: string }>
      similar: Array<{ word: string; note: string }>
      practice?: Practice
    }>
    grammar?: Array<{
      id: string
      pattern: string
      meaning: string
      connection: string
      usage: string
      examples: Array<{ ja: string; zh: string }>
      similar: Array<{ pattern: string; note: string }>
      practice?: Practice
    }>
    quiz?: Array<{
      id: string
      type: 'fill-in-choice' | 'reading'
      question: string
      options: string[]
      answer: string
      category: string
    }>
  }
>

export interface Lesson {
  slug: string
  Component: React.ComponentType<{ components?: Record<string, React.ComponentType<any>> }>
  frontmatter: {
    title: string
    date: string
    level: string
    tags: string[]
    summary: string
    source?: string
  }
  vocabulary: NonNullable<(typeof modules)[string]['vocabulary']>
  grammar: NonNullable<(typeof modules)[string]['grammar']>
  quiz: NonNullable<(typeof modules)[string]['quiz']>
}

export const lessons: Lesson[] = Object.entries(modules)
  .map(([path, mod]) => {
    const filename = path.split('/').pop()!.replace('.mdx', '')
    return {
      slug: filename,
      Component: mod.default,
      frontmatter: mod.frontmatter,
      vocabulary: mod.vocabulary || [],
      grammar: mod.grammar || [],
      quiz: mod.quiz || [],
    }
  })
  .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date))

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find(l => l.slug === slug)
}

export function getRecentLessons(count = 5): Lesson[] {
  return lessons.slice(0, count)
}

export function getAllLevels(): string[] {
  return [...new Set(lessons.map(l => l.frontmatter.level))].sort()
}
