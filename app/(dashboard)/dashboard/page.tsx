"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { ArrowRight, Boxes, Orbit, PanelRightOpen, Sparkles } from "lucide-react"

import { useLifecycleCatalog } from "@/hooks/use-lifecycle-catalog"
import { cn } from "@/lib/utils"

const quadrantPositions = [
  "left-0 top-0 rounded-tl-full",
  "right-0 top-0 rounded-tr-full",
  "left-0 bottom-0 rounded-bl-full",
  "right-0 bottom-0 rounded-br-full",
] as const

export default function DashboardHubPage() {
  const { blocks: lifecycleBlocks } = useLifecycleCatalog()
  const [selectedBlockId, setSelectedBlockId] = useState("")

  useEffect(() => {
    if (!lifecycleBlocks.length) {
      return
    }

    const hasSelectedBlock = lifecycleBlocks.some((block) => block.id === selectedBlockId)

    if (!hasSelectedBlock) {
      setSelectedBlockId(lifecycleBlocks[0]?.id ?? "")
    }
  }, [lifecycleBlocks, selectedBlockId])

  const selectedBlock = useMemo(
    () => lifecycleBlocks.find((block) => block.id === selectedBlockId) ?? lifecycleBlocks[0],
    [selectedBlockId]
  )

  if (!selectedBlock) {
    return null
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#eef4f9] px-4 py-6 md:px-6 md:py-8">
      <div className="absolute inset-0 bg-[url('/anh-thien-nhien-57.jpg')] bg-cover bg-center bg-no-repeat opacity-100" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(29,78,216,0.12),transparent_24%),radial-gradient(circle_at_88%_16%,rgba(13,148,136,0.10),transparent_20%),radial-gradient(circle_at_36%_82%,rgba(194,65,12,0.08),transparent_20%)]" />

      <div className="relative mx-auto max-w-7xl space-y-6">
        <section className="overflow-hidden rounded-[32px] border border-white/55 bg-white/60 shadow-[0_24px_80px_rgba(15,23,42,0.10)] backdrop-blur-md">
          <div className="grid gap-6 px-6 py-7 md:px-8 lg:grid-cols-[1.3fr_0.8fr] lg:items-end">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-blue-800">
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
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <span>Dashboard tổng quan cũ</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Boxes className="h-4 w-4 text-blue-600" />
                  {lifecycleBlocks.reduce((total, block) => total + block.modules.length, 0)} module sẵn dùng
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
          <section className="space-y-6 rounded-[32px] border border-white/55 bg-white/56 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-md md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                Click để chọn khối
              </div>
            </div>

            <div className="relative flex min-h-[680px] items-center justify-center overflow-hidden rounded-[30px] border border-white/50 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.68)_0%,rgba(247,251,255,0.42)_48%,rgba(237,244,251,0.38)_100%)] p-4 backdrop-blur-sm md:p-5">
              <div className="absolute left-[5%] top-[7%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.24)_0%,rgba(37,99,235,0)_72%)] blur-[72px]" />
              <div className="absolute right-[6%] top-[10%] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.22)_0%,rgba(13,148,136,0)_74%)] blur-[78px]" />
              <div className="absolute bottom-[8%] left-[12%] h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.2)_0%,rgba(234,88,12,0)_76%)] blur-[82px]" />
              <div className="absolute bottom-[9%] right-[10%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(120,53,15,0.2)_0%,rgba(120,53,15,0)_76%)] blur-[76px]" />
              <div className="absolute inset-x-[20%] top-[4%] h-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0)_76%)] blur-2xl" />
              <div className="absolute inset-4 rounded-full border border-dashed border-slate-200/80 md:inset-5" />
              <div className="absolute inset-[10%] rounded-full border border-dashed border-slate-200/60 md:inset-[12%]" />

              <div className="relative h-[620px] w-[620px] max-w-full max-[520px]:h-[340px] max-[520px]:w-[340px]">
                <div className="pointer-events-none absolute -inset-[12px] rounded-full border border-white/28 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.03)_54%,rgba(255,255,255,0)_78%)] shadow-[0_18px_36px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.28)] max-[520px]:-inset-[6px]" />
                <div className="pointer-events-none absolute -inset-[4px] rounded-full border border-white/38 shadow-[inset_0_1px_0_rgba(255,255,255,0.34)] max-[520px]:-inset-[2px]" />
                <div className="relative h-full w-full overflow-hidden rounded-full border border-white shadow-[0_46px_120px_rgba(15,23,42,0.26)] ring-1 ring-white/80">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0)_72%)] blur-2xl" />
                <div className="pointer-events-none absolute inset-[10px] rounded-full border border-white/40 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.06)] max-[520px]:inset-[6px]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.24),transparent_30%),radial-gradient(circle_at_50%_74%,rgba(255,255,255,0.1),transparent_46%)]" />
                <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_20px_52px_rgba(255,255,255,0.1),inset_0_-28px_64px_rgba(15,23,42,0.1)]" />

                <div className="pointer-events-none absolute left-1/2 top-[26px] h-[calc(50%-124px)] w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.84)_24%,rgba(255,255,255,0.56)_100%)] shadow-[0_0_14px_rgba(255,255,255,0.14)] max-[520px]:top-[16px] max-[520px]:h-[calc(50%-72px)]" />
                <div className="pointer-events-none absolute left-1/2 bottom-[26px] h-[calc(50%-124px)] w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.84)_76%,rgba(255,255,255,0)_100%)] shadow-[0_0_14px_rgba(255,255,255,0.14)] max-[520px]:bottom-[16px] max-[520px]:h-[calc(50%-72px)]" />
                <div className="pointer-events-none absolute left-[26px] top-1/2 h-px w-[calc(50%-124px)] -translate-y-1/2 bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.84)_24%,rgba(255,255,255,0.56)_100%)] shadow-[0_0_14px_rgba(255,255,255,0.14)] max-[520px]:left-[16px] max-[520px]:w-[calc(50%-72px)]" />
                <div className="pointer-events-none absolute right-[26px] top-1/2 h-px w-[calc(50%-124px)] -translate-y-1/2 bg-[linear-gradient(90deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.84)_76%,rgba(255,255,255,0)_100%)] shadow-[0_0_14px_rgba(255,255,255,0.14)] max-[520px]:right-[16px] max-[520px]:w-[calc(50%-72px)]" />

                {lifecycleBlocks.map((block, index) => {
                  const Icon = block.icon
                  const isSelected = block.id === selectedBlock.id

                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setSelectedBlockId(block.id)}
                      className={cn(
                        "absolute flex h-1/2 w-1/2 items-center justify-center p-6 text-white transition-all duration-300 ease-out max-[520px]:p-3",
                        quadrantPositions[index],
                        isSelected
                          ? "brightness-100 saturate-[1.08]"
                          : "brightness-[0.94] hover:-translate-y-0.5 hover:brightness-100 active:scale-[0.99]"
                      )}
                      style={{
                        background: `radial-gradient(circle at 50% 14%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.02) 28%, rgba(255,255,255,0) 42%), linear-gradient(135deg, ${block.accent} 0%, color-mix(in srgb, ${block.accent} 68%, #0f172a 32%) 100%)`,
                      }}
                      aria-label={block.title}
                    >
                      <div
                        className={cn(
                          "flex h-[208px] w-[208px] flex-col items-center justify-center rounded-[36px] border px-5 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-300 ease-out max-[520px]:h-[112px] max-[520px]:w-[112px] max-[520px]:rounded-[22px] max-[520px]:px-2 max-[520px]:py-3",
                          "border-white/38 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.08)_44%,rgba(255,255,255,0.12)_100%)]",
                          isSelected
                            ? "scale-[1.04] border-white/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.16)_54%,rgba(255,255,255,0.18)_100%)] shadow-[0_28px_58px_rgba(15,23,42,0.28),0_0_36px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.4)]"
                            : "hover:border-white/50 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.12)_100%)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.2)]"
                        )}
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/32 bg-[linear-gradient(180deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.08)_100%)] shadow-[0_8px_20px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.24)] max-[520px]:h-9 max-[520px]:w-9">
                          <Icon className="h-8 w-8 max-[520px]:h-5 max-[520px]:w-5" />
                        </div>
                        <div className="mt-4 text-[11px] font-bold uppercase tracking-[0.24em] text-white/84 max-[520px]:mt-2 max-[520px]:text-[9px]">
                          Khối {index + 1}
                        </div>
                        <div className="mt-2 h-[68px] text-[34px] font-black leading-[0.95] tracking-[-0.035em] text-white drop-shadow-[0_2px_12px_rgba(15,23,42,0.18)] max-[520px]:mt-1 max-[520px]:h-[34px] max-[520px]:text-lg">
                          {block.shortTitle}
                        </div>
                        <div className="mt-3 rounded-full border border-white/24 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.1)_100%)] px-3 py-1 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] max-[520px]:mt-1 max-[520px]:px-2 max-[520px]:py-0.5 max-[520px]:text-[10px]">
                          {block.modules.length} module
                        </div>
                      </div>
                    </button>
                  )
                })}

                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[308px] w-[308px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12)_0%,rgba(15,23,42,0.26)_34%,rgba(15,23,42,0)_72%)] blur-2xl max-[520px]:hidden" />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[252px] w-[252px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12 max-[520px]:hidden" />
                <div className="absolute left-1/2 top-1/2 flex h-[198px] w-[198px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-[9px] border-white bg-[radial-gradient(circle_at_50%_20%,#2b4b95_0%,#13244b_34%,#081426_68%,#020617_100%)] text-center text-white shadow-[0_34px_78px_rgba(15,23,42,0.46),0_0_50px_rgba(59,130,246,0.12)] ring-4 ring-white/24 transition-transform duration-300 ease-out max-[520px]:h-[108px] max-[520px]:w-[108px]">
                  <div className="pointer-events-none absolute inset-[10px] rounded-full border border-white/12" />
                  <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.22),transparent_34%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.06),transparent_38%)]" />
                  <Orbit className="h-10 w-10 max-[520px]:h-5 max-[520px]:w-5" />
                  <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.32em] text-slate-300 max-[520px]:mt-1 max-[520px]:text-[8px]">
                    AssetCore
                  </div>
                  <div className="text-[2rem] font-black leading-none tracking-[-0.04em] text-white max-[520px]:text-xl">
                    Hub
                  </div>
                </div>
              </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-white/55 bg-white/60 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">Module thao tác</div>
                  <div className="mt-1 text-[1.75rem] font-black tracking-[-0.03em] text-slate-950">{selectedBlock.shortTitle}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-700">
                    Chọn module bên dưới để vào đúng màn hình nghiệp vụ.
                  </div>
                </div>
                <div
                  className="rounded-2xl px-3 py-2 text-sm font-semibold text-white shadow-sm"
                  style={{ backgroundColor: selectedBlock.accent }}
                >
                  {selectedBlock.modules.length} mục
                </div>
              </div>

              <div className="mt-5 h-[572px] space-y-3 overflow-y-auto pr-1">
                {selectedBlock.modules.map((module, index) => (
                  <Link
                    key={module.slug}
                    href={module.route}
                    className="group flex h-[104px] items-center justify-between rounded-[24px] border border-white/60 bg-white/68 px-5 py-4 shadow-[0_4px_16px_rgba(15,23,42,0.05)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/75 hover:shadow-[0_14px_30px_rgba(15,23,42,0.10)] active:scale-[0.995]"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
                        style={{ backgroundColor: selectedBlock.accent }}
                      >
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[15px] font-bold leading-6 text-slate-950">{module.title}</div>
                        <div className="mt-1 h-[40px] line-clamp-2 text-xs leading-5 text-slate-600">{module.description}</div>
                      </div>
                    </div>
                    <div className="ml-4 flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-500 group-hover:text-slate-900">
                      <PanelRightOpen className="h-4 w-4" />
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

           
          </section>
        </div>
      </div>
    </div>
  )
}
