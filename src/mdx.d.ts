declare module '*.mdx' {
  import type { ComponentType } from 'react'

  interface MDXProps {
    components?: Record<string, ComponentType<any>>
  }

  const MDXComponent: ComponentType<MDXProps>
  export default MDXComponent
  export const frontmatter: {
    title: string
    date: string
    level: string
    tags: string[]
    summary: string
    source?: string
  }
  export const vocabulary: Array<{
    id: string
    word: string
    reading: string
    meaning: string
    partOfSpeech: string
    usage: string
    examples: Array<{ ja: string; zh: string }>
    similar: Array<{ word: string; note: string }>
    practice?: {
      translations: Array<{ zh: string; ja: string }>
      prompt: string
    }
  }>
  export const grammar: Array<{
    id: string
    pattern: string
    meaning: string
    connection: string
    usage: string
    examples: Array<{ ja: string; zh: string }>
    similar: Array<{ pattern: string; note: string }>
    practice?: {
      translations: Array<{ zh: string; ja: string }>
      prompt: string
    }
  }>
  export const quiz: Array<{
    id: string
    type: 'fill-in-choice' | 'reading'
    question: string
    options: string[]
    answer: string
    category: string
  }>
}
