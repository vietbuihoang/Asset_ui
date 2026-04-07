"use client"

import { use } from "react"
import { ArrowLeft, Edit, MoreHorizontal, Wrench, ArrowRightLeft, FileText, QrCode, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { AssetOverviewTab } from "@/components/assets/asset-overview-tab"
import { AssetTimelineTab } from "@/components/assets/asset-timeline-tab"
import { AssetMaintenanceTab } from "@/components/assets/asset-maintenance-tab"
import { AssetCalibrationTab } from "@/components/assets/asset-calibration-tab"
import { AssetDocumentsTab } from "@/components/assets/asset-documents-tab"

// Mock data - in real app would fetch from API
const assetData = {
  id: "AST-001",
  code: "CT-ICU-001",
  name: "Máy CT Scanner 128 lát",
  category: "Chẩn đoán hình ảnh",
  model: "Revolution CT",
  serial: "CT2024001234",
  manufacturer: "GE Healthcare",
  department: "Khoa CĐHA",
  location: "Phòng CT - Tầng 1",
  responsible: "BS. Nguyễn Văn A",
  status: "active",
  healthScore: 95,
  purchaseDate: "15/01/2024",
  warrantyExpiry: "15/01/2027",
  lastMaintenance: "15/02/2026",
  nextMaintenance: "15/05/2026",
  originalCost: "25,000,000,000",
  currentValue: "22,500,000,000",
  image: null,
}

export default function AssetDetailPage({ params }: { params: Promise<{ assetId: string }> }) {
  const { assetId } = use(params)

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-[#27AE60]"
    if (score >= 60) return "text-[#F2994A]"
    return "text-[#EB5757]"
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/assets">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-[#1A202C]">{assetData.name}</h1>
              <Badge className="bg-[#27AE60] text-white">Đang sử dụng</Badge>
            </div>
            <p className="text-muted-foreground font-mono">{assetData.code}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 border-[#DDE3EA]">
            <QrCode className="h-4 w-4" />
            In QR
          </Button>
          <Button variant="outline" className="gap-2 border-[#DDE3EA]">
            <Printer className="h-4 w-4" />
            In hồ sơ
          </Button>
          <Button variant="outline" className="gap-2 border-[#DDE3EA]">
            <Edit className="h-4 w-4" />
            Chỉnh sửa
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="border-[#DDE3EA]">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="gap-2">
                <Wrench className="h-4 w-4" />
                Tạo phiếu bảo trì
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <ArrowRightLeft className="h-4 w-4" />
                Điều chuyển
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2">
                <FileText className="h-4 w-4" />
                Xuất báo cáo
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Header Card */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardContent className="p-6">
          <div className="flex gap-6">
            {/* Asset Image */}
            <div className="w-48 h-48 rounded-lg bg-[#F5F7FA] border border-[#DDE3EA] flex items-center justify-center">
              <span className="text-6xl text-muted-foreground">CT</span>
            </div>

            {/* Asset Info Grid */}
            <div className="flex-1 grid grid-cols-4 gap-6">
              <InfoItem label="Mã tài sản" value={assetData.code} mono />
              <InfoItem label="Serial Number" value={assetData.serial} mono />
              <InfoItem label="Model" value={assetData.model} />
              <InfoItem label="Hãng sản xuất" value={assetData.manufacturer} />
              <InfoItem label="Khoa phòng" value={assetData.department} />
              <InfoItem label="Vị trí" value={assetData.location} />
              <InfoItem label="Người phụ trách" value={assetData.responsible} />
              <InfoItem label="Nhóm thiết bị" value={assetData.category} />
              <InfoItem label="Ngày mua" value={assetData.purchaseDate} />
              <InfoItem label="Hết bảo hành" value={assetData.warrantyExpiry} />
              <InfoItem label="Nguyên giá" value={`${assetData.originalCost} VNĐ`} />
              <div>
                <p className="text-xs text-muted-foreground">Điểm sức khỏe</p>
                <p className={`text-2xl font-bold ${getHealthColor(assetData.healthScore)}`}>
                  {assetData.healthScore}%
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Tổng quan
          </TabsTrigger>
          <TabsTrigger value="timeline" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Timeline vòng đời
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Lịch sử bảo trì
          </TabsTrigger>
          <TabsTrigger value="calibration" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Hiệu chuẩn
          </TabsTrigger>
          <TabsTrigger value="inspection" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Kiểm tra
          </TabsTrigger>
          <TabsTrigger value="parts" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Phụ tùng
          </TabsTrigger>
          <TabsTrigger value="documents" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Tài liệu
          </TabsTrigger>
          <TabsTrigger value="workorders" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Work Orders
          </TabsTrigger>
          <TabsTrigger value="transfers" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Điều chuyển
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <AssetOverviewTab asset={assetData} />
        </TabsContent>
        <TabsContent value="timeline">
          <AssetTimelineTab />
        </TabsContent>
        <TabsContent value="maintenance">
          <AssetMaintenanceTab />
        </TabsContent>
        <TabsContent value="calibration">
          <AssetCalibrationTab />
        </TabsContent>
        <TabsContent value="inspection">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle>Lịch sử kiểm tra</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Hiển thị lịch sử các đợt kiểm tra định kỳ</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="parts">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle>Phụ tùng liên quan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Danh sách phụ tùng đã sử dụng và tương thích</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="documents">
          <AssetDocumentsTab />
        </TabsContent>
        <TabsContent value="workorders">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle>Lệnh công việc</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Lịch sử các work order liên quan</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="transfers">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle>Lịch sử điều chuyển</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Lịch sử điều chuyển giữa các khoa phòng</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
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
