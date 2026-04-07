"use client"

import Link from "next/link"
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react"

import type { LifecycleBlock, LifecycleModule } from "@/lib/lifecycle-modules"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const toneClasses = {
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
} as const

export function ModuleScreen({
  block,
  module,
}: {
  block: LifecycleBlock
  module: LifecycleModule
}) {
  const Icon = module.icon

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay về dashboard module
            </Link>

            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
                style={{ backgroundColor: block.accent }}
              >
                <Icon className="h-6 w-6" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {block.title}
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-950">{module.title}</h1>
                <p className="max-w-3xl text-sm leading-7 text-slate-600">{module.description}</p>
              </div>
            </div>
          </div>

          <Card className="w-full max-w-sm border-0 bg-slate-50 shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Điểm cần bám sát</CardTitle>
              <CardDescription>Thông tin đang hard-code theo yêu cầu demo luồng nghiệp vụ.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {module.checkpoints.map((checkpoint) => (
                <div key={checkpoint} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span>{checkpoint}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {module.highlights.map((highlight) => (
          <Card key={highlight.label} className="border-slate-200 bg-white">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-slate-500">{highlight.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">{highlight.value}</p>
              </div>
              <Badge variant="outline" className={cn("border", toneClasses[highlight.tone])}>
                Live mock
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <Card className="border-slate-200 bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Công việc trọng tâm</CardTitle>
              <CardDescription>Danh sách xử lý trong module hiện tại.</CardDescription>
            </div>
            <Button className="gap-2" style={{ backgroundColor: block.accent }}>
              Tạo nghiệp vụ
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hạng mục</TableHead>
                  <TableHead>Phụ trách</TableHead>
                  <TableHead>Hạn xử lý</TableHead>
                  <TableHead>Trạng thái</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {module.workItems.map((item) => (
                  <TableRow key={item.title}>
                    <TableCell className="font-medium text-slate-900">{item.title}</TableCell>
                    <TableCell>{item.owner}</TableCell>
                    <TableCell>{item.due}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-700">
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <CardTitle>Lịch thực hiện</CardTitle>
              <CardDescription>Các mốc ưu tiên gần nhất của module.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {module.workItems.map((item) => (
                <div key={`${item.title}-timeline`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <CalendarDays className="h-4 w-4" style={{ color: block.accent }} />
                    {item.title}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                    <Clock3 className="h-4 w-4 text-slate-400" />
                    {item.due}
                  </div>
                  <div className="mt-2 text-sm text-slate-500">{item.owner}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <CardTitle>Liên kết nhanh</CardTitle>
              <CardDescription>Điều hướng quay lại dashboard hoặc sang overview cũ.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Link href="/dashboard" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-white">
                Dashboard module dạng vòng tròn
              </Link>
              <Link href="/dashboard/overview" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-white">
                Dashboard tổng quan cũ
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
