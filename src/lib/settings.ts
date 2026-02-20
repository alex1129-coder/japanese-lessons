import { useState, useEffect } from 'react'

type Theme = 'light' | 'dark'
type Language = 'zh' | 'ja'

function getStoredTheme(): Theme {
  return (localStorage.getItem('theme') as Theme) || 'light'
}

function getStoredLanguage(): Language {
  return (localStorage.getItem('language') as Language) || 'zh'
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setThemeState(t => (t === 'light' ? 'dark' : 'light'))

  return { theme, toggleTheme }
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getStoredLanguage)

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  const toggleLanguage = () => setLanguageState(l => (l === 'zh' ? 'ja' : 'zh'))

  return { language, toggleLanguage }
}

export const i18n = {
  zh: {
    home: '首頁',
    recentLessons: '最近課程',
    settings: '設定',
    darkMode: '深色模式',
    language: '語言',
    text: '課文',
    vocabulary: '單字',
    grammar: '文法',
    quiz: '考題',
    extra: '補充',
    allLevels: '全部',
    search: '搜尋課程...',
    backToHome: '返回首頁',
    checkAnswers: '答え合わせ',
    reset: 'リセット',
    score: '得點',
    meaning: '意味',
    usage: '用法',
    examples: '例句',
    similarWords: '類似詞彙',
    similarGrammar: '類似文法',
    connection: '接續',
    legend: '凡例',
    vocabHighlight: '重要單字',
    grammarHighlight: '重要文法',
    practice: '練習',
    translate: '中翻日',
    compose: '自行造句',
    composePlaceholder: '請在此輸入你的句子...',
    showAnswer: '查看答案',
    hideAnswer: '隱藏答案',
    reading: '読み方',
  },
  ja: {
    home: 'ホーム',
    recentLessons: '最近のレッスン',
    settings: '設定',
    darkMode: 'ダークモード',
    language: '言語',
    text: '本文',
    vocabulary: '単語',
    grammar: '文法',
    quiz: 'テスト',
    extra: '補充',
    allLevels: 'すべて',
    search: 'レッスンを検索...',
    backToHome: 'ホームに戻る',
    checkAnswers: '答え合わせ',
    reset: 'リセット',
    score: '得点',
    meaning: '意味',
    usage: '使い方',
    examples: '例文',
    similarWords: '類似語彙',
    similarGrammar: '類似文法',
    connection: '接続',
    legend: '凡例',
    vocabHighlight: '重要単語',
    grammarHighlight: '重要文法',
    practice: '練習',
    translate: '中文→日本語',
    compose: '自由作文',
    composePlaceholder: 'ここに文を入力してください...',
    showAnswer: '答えを見る',
    hideAnswer: '答えを隠す',
    reading: '読み方',
  },
} as const
