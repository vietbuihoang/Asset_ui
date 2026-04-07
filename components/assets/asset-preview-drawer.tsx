"use client"

import { X, ExternalLink, Wrench, ArrowRightLeft, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

interface AssetPreviewDrawerProps {
  asset: {
    id: string
    code: string
    name: string
    category: string
    model: string
    serial: string
    manufacturer: string
    department: string
    location: string
    responsible: string
    status: string
    healthScore: number
    lastMaintenance: string
    nextMaintenance: string
  } | null
  open: boolean
  onClose: () => void
}

const statusLabels: Record<string, { label: string; color: string }> = {
  active: { label: "Đang sử dụng", color: "bg-[#27AE60] text-white" },
  maintenance: { label: "Đang bảo trì", color: "bg-[#F2994A] text-white" },
  pending_installation: { label: "Chờ lắp đặt", color: "bg-[#9B51E0] text-white" },
  pending_acceptance: { label: "Chờ nghiệm thu", color: "bg-[#2F80ED] text-white" },
  inactive: { label: "Ngừng sử dụng", color: "bg-[#EB5757] text-white" },
}

export function AssetPreviewDrawer({ asset, open, onClose }: AssetPreviewDrawerProps) {
  if (!open || !asset) return null

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-[#27AE60]"
    if (score >= 60) return "text-[#F2994A]"
    return "text-[#EB5757]"
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[480px] bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#DDE3EA]">
          <div>
            <h2 className="font-semibold text-lg">{asset.name}</h2>
            <p className="text-sm text-muted-foreground font-mono">{asset.code}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 space-y-6">
          {/* Status & Health */}
          <div className="flex items-center gap-4">
            <Badge className={statusLabels[asset.status].color}>
              {statusLabels[asset.status].label}
            </Badge>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Điểm sức khỏe:</span>
              <span className={`font-bold text-lg ${getHealthColor(asset.healthScore)}`}>
                {asset.healthScore}%
              </span>
            </div>
          </div>

          <Separator />

          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              Thông tin cơ bản
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <InfoItem label="Nhóm thiết bị" value={asset.category} />
              <InfoItem label="Model" value={asset.model} />
              <InfoItem label="Serial Number" value={asset.serial} mono />
              <InfoItem label="Hãng sản xuất" value={asset.manufacturer} />
              <InfoItem label="Khoa phòng" value={asset.department} />
              <InfoItem label="Vị trí" value={asset.location} />
              <InfoItem label="Người phụ trách" value={asset.responsible} />
            </div>
          </div>

          <Separator />

          {/* Maintenance Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              Thông tin bảo trì
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <InfoItem label="Bảo trì gần nhất" value={asset.lastMaintenance} />
              <InfoItem label="Bảo trì tiếp theo" value={asset.nextMaintenance} />
            </div>
          </div>

          <Separator />

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              Thao tác nhanh
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="justify-start gap-2 border-[#DDE3EA]">
                <Wrench className="h-4 w-4" />
                Tạo phiếu bảo trì
              </Button>
              <Button variant="outline" className="justify-start gap-2 border-[#DDE3EA]">
                <ArrowRightLeft className="h-4 w-4" />
                Điều chuyển
              </Button>
              <Button variant="outline" className="justify-start gap-2 border-[#DDE3EA]">
                <FileText className="h-4 w-4" />
                Xem tài liệu
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#DDE3EA]">
          <Button asChild className="w-full gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
            <Link href={`/assets/${asset.id}`}>
              <ExternalLink className="h-4 w-4" />
              Xem chi tiết đầy đủ
            </Link>
          </Button>
        </div>
      </div>
    </>
  )
}

function InfoItem({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-sm font-medium ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  )
}
