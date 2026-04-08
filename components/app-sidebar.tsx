"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { CSSProperties } from "react"
import { ArrowLeft, Boxes, ChevronRight, LayoutDashboard, PanelLeftClose } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar"
import { useLifecycleCatalog } from "@/hooks/use-lifecycle-catalog"
import { lifecycleBlocks as assetCoreModules } from "@/lib/lifecycle-modules"
import { cn } from "@/lib/utils"

export function AppSidebar() {
  const pathname = usePathname()
  const { isMobile, setOpenMobile, toggleSidebar } = useSidebar()
  const {
    blocks: lifecycleBlocks,
    getBlockByPathname,
    getModuleByPathname,
  } = useLifecycleCatalog()

  const closeMobileSidebar = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  const currentModule = getModuleByPathname(pathname)
  const currentBlock = getBlockByPathname(pathname)

  return (
    <Sidebar
      className="border-r border-slate-200/80 bg-[radial-gradient(circle_at_top,#ffffff_0%,#f8fbff_45%,#eef4fb_100%)]"
      style={{ "--sidebar-width": "22rem" } as CSSProperties}
    >
      <SidebarHeader className="border-b border-slate-200/80 px-4 py-4">
        <div className="rounded-[24px] border border-white/70 bg-white/85 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="flex items-start justify-between gap-3">
            <Link href="/dashboard" onClick={closeMobileSidebar} className="flex min-w-0 items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f766e_0%,#1d4ed8_100%)] shadow-[0_14px_30px_rgba(29,78,216,0.2)]">
                <Boxes className="h-5 w-5 text-white" />
              </div>

              <div className="min-w-0">
                <div className="truncate text-lg font-bold tracking-tight text-slate-950">AssetCore</div>
                <div className="mt-1 text-xs leading-5 text-slate-500">Sidebar chỉ hiển thị khối nghiệp vụ đang thao tác.</div>
              </div>
            </Link>

            <button
              type="button"
              onClick={toggleSidebar}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 md:inline-flex"
              aria-label="Ẩn sidebar"
              title="Ẩn sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid gap-2">
            <Link
              href="/dashboard"
              onClick={closeMobileSidebar}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-white"
            >
              <span className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Quay về dashboard module
              </span>
              <ChevronRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard/overview"
              onClick={closeMobileSidebar}
              className={cn(
                "flex items-center justify-between rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                pathname === "/dashboard/overview"
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <span className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard cũ
              </span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4 py-4">
        {currentBlock ? (
          <div className="space-y-4">
            <div
              className="rounded-[24px] border bg-white/90 p-4 shadow-[0_18px_36px_rgba(15,23,42,0.08)]"
              style={{
                borderColor: currentBlock.ring,
                background: `linear-gradient(180deg, ${currentBlock.accentSoft} 0%, #ffffff 65%)`,
              }}
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Khối hiện hành</div>
              <div className="mt-2 text-lg font-bold text-slate-950">{currentBlock.title}</div>
              <div className="mt-1 text-sm leading-6 text-slate-600">{currentBlock.description}</div>
            </div>

            <div className="space-y-2">
              {currentBlock.modules.map((module) => {
                const Icon = module.icon
                const isActive = currentModule?.slug === module.slug

                return (
                  <Link
                    key={module.slug}
                    href={module.route}
                    onClick={closeMobileSidebar}
                    className={cn(
                      "flex items-start gap-3 rounded-[24px] border p-4 shadow-[0_14px_30px_rgba(15,23,42,0.05)] transition-all duration-200",
                      isActive
                        ? "border-transparent text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-slate-300"
                    )}
                    style={
                      isActive
                        ? {
                            background: `linear-gradient(135deg, ${currentBlock.accent} 0%, #0f172a 140%)`,
                          }
                        : undefined
                    }
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                        isActive ? "bg-white/15 text-white" : "bg-slate-100 text-slate-700"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={cn("text-sm font-semibold", isActive ? "text-white" : "text-slate-900")}>
                        {module.title}
                      </div>
                      <div className={cn("mt-1 text-xs leading-5", isActive ? "text-white/80" : "text-slate-500")}>
                        {module.description}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">Điều hướng</div>
              <div className="mt-2 text-base font-bold text-slate-950">Chọn khối từ dashboard</div>
              <div className="mt-1 text-sm leading-6 text-slate-600">
                Khi vào một module, sidebar sẽ chỉ hiện các màn thuộc đúng khối đó để nhân viên thao tác tập trung.
              </div>
            </div>

            <div className="grid gap-2">
              {lifecycleBlocks.map((block) => (
                <div
                  key={block.id}
                  className="rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                >
                  <div className="font-semibold text-slate-900">{block.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{block.modules.length} module</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-200/80 px-4 py-4">
        <div className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_24px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.12)]" />
            Luồng module tập trung
          </div>

          <div className="mt-2 text-xs leading-5 text-slate-500">
            Muốn chuyển sang khối khác, người dùng quay lại dashboard module thay vì mở trực tiếp danh mục toàn hệ thống.
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export { assetCoreModules }
