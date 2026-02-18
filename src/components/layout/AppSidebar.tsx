import { BookOpen, Home, Moon, Sun, Languages } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { getRecentLessons } from '@/lib/lessons'
import { useTheme, useLanguage, i18n } from '@/lib/settings'

export function AppSidebar() {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const { language, toggleLanguage } = useLanguage()
  const t = i18n[language]
  const recentLessons = getRecentLessons(5)

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-2">
          <BookOpen className="h-6 w-6" />
          <span className="font-bold text-lg">日本語レッスン</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.pathname === '/'}>
                  <Link to="/">
                    <Home className="h-4 w-4" />
                    <span>{t.home}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t.recentLessons}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {recentLessons.map(lesson => (
                <SidebarMenuItem key={lesson.slug}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === `/lesson/${lesson.slug}`}
                  >
                    <Link to={`/lesson/${lesson.slug}`}>
                      <span className="truncate">{lesson.frontmatter.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupLabel>{t.settings}</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-sm">{t.darkMode}</span>
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-sm">{t.language}</span>
              <Button variant="ghost" size="sm" onClick={toggleLanguage}>
                <Languages className="h-4 w-4 mr-1" />
                {language === 'zh' ? '中文' : '日本語'}
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  )
}
