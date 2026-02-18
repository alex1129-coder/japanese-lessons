import { Outlet } from 'react-router-dom'
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { Separator } from '@/components/ui/separator'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { useLocation, Link } from 'react-router-dom'
import { getLessonBySlug } from '@/lib/lessons'
import { useLanguage, i18n } from '@/lib/settings'

export function AppLayout() {
  const location = useLocation()
  const { language } = useLanguage()
  const t = i18n[language]

  const slugMatch = location.pathname.match(/^\/lesson\/(.+)$/)
  const currentLesson = slugMatch ? getLessonBySlug(slugMatch[1]) : null

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 !h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                {currentLesson ? (
                  <BreadcrumbLink asChild>
                    <Link to="/">{t.home}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{t.home}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {currentLesson && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{currentLesson.frontmatter.title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
