"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRight, Boxes, Orbit, PanelRightOpen, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"
import { lifecycleBlocks } from "@/lib/lifecycle-modules"

const orbitPositions = [
  "left-1/2 top-0 -translate-x-1/2",
  "right-0 top-1/2 -translate-y-1/2",
  "left-1/2 bottom-0 -translate-x-1/2",
  "left-0 top-1/2 -translate-y-1/2",
]

export default function DashboardHubPage() {
  const [selectedBlockId, setSelectedBlockId] = useState(lifecycleBlocks[0]?.id ?? "")

  const selectedBlock = useMemo(
    () => lifecycleBlocks.find((block) => block.id === selectedBlockId) ?? lifecycleBlocks[0],
    [selectedBlockId]
  )

  if (!selectedBlock) {
    return null
  }

  const shouldScrollModules = selectedBlock.modules.length > 3

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#eef5ff_0%,#edf3fb_36%,#f8fafc_100%)] px-4 py-6 md:px-6 md:py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(29,78,216,0.1),transparent_22%),radial-gradient(circle_at_88%_18%,rgba(15,118,110,0.08),transparent_18%),radial-gradient(circle_at_40%_80%,rgba(194,65,12,0.08),transparent_18%)]" />

      <div className="relative mx-auto max-w-7xl space-y-6">
        <section className="overflow-hidden rounded-[32px] border border-white/70 bg-white/85 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="grid gap-6 px-6 py-7 md:px-8 lg:grid-cols-[1.3fr_0.8fr] lg:items-end">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                Dashboard điều phối vòng đời
              </div>
              <div>
                <h1 className="max-w-4xl text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                  Vòng đời thiết bị bệnh viện
                </h1>
               
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/dashboard/overview"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
              >
                <span>Dashboard tổng quan cũ</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Boxes className="h-4 w-4 text-blue-600" />
                  {lifecycleBlocks.reduce((total, block) => total + block.modules.length, 0)} module sẵn dùng
                </div>
                
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="space-y-6 rounded-[32px] border border-white/70 bg-white/80 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">Chọn khối</div>
                <div className="mt-1 text-lg font-bold text-slate-950">4 giai đoạn chính</div>
              </div>
              <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                Chọn ở đây
              </div>
            </div>

            <div className="grid gap-3">
              {lifecycleBlocks.map((block) => {
                const Icon = block.icon
                const isActive = block.id === selectedBlock.id

                return (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => setSelectedBlockId(block.id)}
                    className={cn(
                      "group h-[196px] w-full rounded-[28px] border p-4 text-left transition-all duration-200",
                      isActive
                        ? "shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
                        : "bg-white hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
                    )}
                    style={
                      isActive
                        ? {
                            borderColor: block.ring,
                            background: `linear-gradient(180deg, ${block.accentSoft} 0%, #ffffff 72%)`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex h-full items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
                        style={{ backgroundColor: block.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="flex h-full min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1 pr-1">
                            <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                              {block.shortTitle}
                            </div>
                            <h2 className="mt-1 h-[56px] line-clamp-2 text-xl font-bold leading-7 text-slate-950">
                              {block.title}
                            </h2>
                          </div>
                          <div
                            className="flex h-10 w-[76px] shrink-0 items-center justify-center rounded-full border px-2.5 text-center text-[11px] font-semibold leading-4"
                            style={{
                              borderColor: isActive ? block.ring : "#e2e8f0",
                              color: block.accent,
                              backgroundColor: isActive ? "#ffffff" : "#f8fafc",
                            }}
                          >
                            {block.modules.length} module
                          </div>
                        </div>

                        <p className="mt-2 h-[48px] line-clamp-2 text-sm leading-6 text-slate-600">{block.description}</p>

                        <div className="mt-auto flex items-center justify-between pt-3 text-sm">
                          <span className="min-w-0 flex-1 truncate pr-3 text-slate-500">
                            {isActive ? "Đang được chọn để thao tác" : "Bấm để mở danh sách module"}
                          </span>
                          <span className="shrink-0 font-semibold" style={{ color: block.accent }}>
                            {isActive ? "Đang hiển thị" : "Chọn khối"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">Sơ đồ trực quan</div>
                    <div className="mt-1 text-lg font-bold text-slate-950">Vòng đời thao tác</div>
                  </div>
                  <div
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: selectedBlock.accent }}
                  >
                    {selectedBlock.shortTitle}
                  </div>
                </div>

                <div className="relative mx-auto mt-8 flex h-[360px] w-[360px] items-center justify-center rounded-full border border-dashed border-slate-300 max-[420px]:h-[300px] max-[420px]:w-[300px]">
                  <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-slate-200 max-[420px]:h-[210px] max-[420px]:w-[210px]" />

                  <div className="absolute flex h-32 w-32 flex-col items-center justify-center rounded-full bg-slate-900 text-center text-white shadow-[0_20px_45px_rgba(15,23,42,0.22)] max-[420px]:h-28 max-[420px]:w-28">
                    <Orbit className="h-6 w-6" />
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.26em] text-slate-300">AssetCore</div>
                    <div className="text-xl font-bold leading-none max-[420px]:text-base">Hub</div>
                  </div>

                  {lifecycleBlocks.map((block, index) => {
                    const Icon = block.icon
                    const isActive = block.id === selectedBlock.id

                    return (
                      <button
                        key={`${block.id}-orbit`}
                        type="button"
                        onClick={() => setSelectedBlockId(block.id)}
                        className={cn(
                          "absolute flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-white shadow-[0_16px_30px_rgba(15,23,42,0.18)] transition-all duration-200 max-[420px]:h-20 max-[420px]:w-20",
                          orbitPositions[index],
                          isActive
                            ? "opacity-100 ring-4 ring-white shadow-[0_20px_40px_rgba(15,23,42,0.24)]"
                            : "opacity-72 hover:opacity-100"
                        )}
                        style={{ backgroundColor: block.accent }}
                        aria-label={block.title}
                      >
                        <div className="text-center">
                          <Icon className="mx-auto h-5 w-5 max-[420px]:h-4 max-[420px]:w-4" />
                          <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] max-[420px]:text-[9px]">
                            {block.shortTitle}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="text-sm font-semibold text-slate-900">{selectedBlock.title}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">{selectedBlock.description}</div>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">Module thao tác</div>
                    <div className="mt-1 text-xl font-bold text-slate-950">{selectedBlock.shortTitle}</div>
                    <div className="mt-1 text-sm leading-6 text-slate-600">
                      Chọn module bên dưới để vào đúng màn hình nghiệp vụ.
                    </div>
                  </div>
                  <div
                    className="rounded-2xl px-3 py-2 text-sm font-semibold text-white"
                    style={{ backgroundColor: selectedBlock.accent }}
                  >
                    {selectedBlock.modules.length} mục
                  </div>
                </div>

                <div
                  className={cn("mt-5 space-y-3 pr-1", shouldScrollModules && "overflow-y-auto")}
                  style={{ maxHeight: shouldScrollModules ? "21rem" : "none" }}
                >
                  {selectedBlock.modules.map((module, index) => (
                    <Link
                      key={module.slug}
                      href={module.route}
                      className="group flex items-center justify-between rounded-[24px] border border-slate-200 bg-white px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                          style={{ backgroundColor: selectedBlock.accent }}
                        >
                          {index + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900">{module.title}</div>
                          <div className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{module.description}</div>
                        </div>
                      </div>
                      <div className="ml-4 flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-500 group-hover:text-slate-900">
                        <PanelRightOpen className="h-4 w-4" />
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-500">Khối đang chọn</div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{selectedBlock.shortTitle}</div>
                <div className="mt-1 text-sm text-slate-600">Đang mở đúng nhóm nghiệp vụ</div>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold text-slate-500">Số module hiển thị</div>
                <div className="mt-2 text-2xl font-bold text-slate-950">{selectedBlock.modules.length}</div>
                <div className="mt-1 text-sm text-slate-600">Nhân viên chỉ cần chọn một mục để vào việc</div>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-5 shadow-[0_20px_45px_rgba(15,23,42,0.16)]">
                <div className="text-sm font-semibold text-slate-300">Quy tắc điều hướng</div>
                <div className="mt-2 text-xl font-bold text-white">Muốn đổi khối, quay lại hub</div>
                <div className="mt-1 text-sm leading-6 text-slate-300">
                  Sidebar ở các màn bên trong sẽ chỉ tập trung cho khối đã chọn.
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
