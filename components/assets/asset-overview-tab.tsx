"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Calendar, Wrench, AlertTriangle, CheckCircle } from "lucide-react"

interface AssetOverviewTabProps {
  asset: {
    healthScore: number
    lastMaintenance: string
    nextMaintenance: string
    warrantyExpiry: string
    currentValue: string
    originalCost: string
  }
}

const recentActivities = [
  { date: "15/02/2026", action: "PM hoàn thành", user: "KS. Trần Văn B", status: "success" },
  { date: "01/02/2026", action: "Hiệu chuẩn định kỳ", user: "KS. Nguyễn Văn C", status: "success" },
  { date: "15/01/2026", action: "Thay thế bộ lọc", user: "KS. Trần Văn B", status: "success" },
  { date: "10/12/2025", action: "Sửa chữa detector", user: "Vendor GE", status: "warning" },
]

export function AssetOverviewTab({ asset }: AssetOverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Stats */}
      <div className="lg:col-span-2 space-y-6">
        {/* Health & Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Điểm sức khỏe"
            value={`${asset.healthScore}%`}
            icon={<CheckCircle className="h-5 w-5 text-[#27AE60]" />}
            color="text-[#27AE60]"
          />
          <StatCard
            title="Bảo trì tiếp theo"
            value={asset.nextMaintenance}
            icon={<Calendar className="h-5 w-5 text-[#2F80ED]" />}
            color="text-[#2F80ED]"
          />
          <StatCard
            title="Tổng lần bảo trì"
            value="24"
            icon={<Wrench className="h-5 w-5 text-[#F2994A]" />}
            color="text-[#F2994A]"
          />
          <StatCard
            title="Sự cố năm nay"
            value="2"
            icon={<AlertTriangle className="h-5 w-5 text-[#EB5757]" />}
            color="text-[#EB5757]"
          />
        </div>

        {/* Usage Stats */}
        <Card className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base">Thống kê sử dụng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Thời gian hoạt động (năm nay)</span>
                <span className="font-medium">2,456 giờ</span>
              </div>
              <Progress value={82} className="h-2 [&>div]:bg-[#27AE60]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tỷ lệ uptime</span>
                <span className="font-medium">98.5%</span>
              </div>
              <Progress value={98.5} className="h-2 [&>div]:bg-[#2F80ED]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">PM compliance</span>
                <span className="font-medium">100%</span>
              </div>
              <Progress value={100} className="h-2 [&>div]:bg-[#27AE60]" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tuổi thọ còn lại (ước tính)</span>
                <span className="font-medium">8 năm</span>
              </div>
              <Progress value={80} className="h-2 [&>div]:bg-[#9B51E0]" />
            </div>
          </CardContent>
        </Card>

        {/* Cost Summary */}
        <Card className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base">Chi phí</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Nguyên giá</p>
                <p className="text-lg font-semibold">25 tỷ VNĐ</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Giá trị hiện tại</p>
                <p className="text-lg font-semibold">22.5 tỷ VNĐ</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Chi phí bảo trì (năm)</p>
                <p className="text-lg font-semibold text-[#F2994A]">450 triệu</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Chi phí sửa chữa (năm)</p>
                <p className="text-lg font-semibold text-[#EB5757]">120 triệu</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Activity & Info */}
      <div className="space-y-6">
        {/* Recent Activity */}
        <Card className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base">Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      activity.status === "success" ? "bg-[#27AE60]" : "bg-[#F2994A]"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.user} - {activity.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Warranty & Contracts */}
        <Card className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base">Bảo hành & Hợp đồng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-lg bg-[#F0FFF4] border border-[#27AE60]/20">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">Bảo hành gốc</span>
                <Badge className="bg-[#27AE60] text-white">Còn hiệu lực</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Hết hạn: 15/01/2027</p>
            </div>
            <div className="p-3 rounded-lg bg-[#F0F7FF] border border-[#2F80ED]/20">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">HĐ bảo trì GE</span>
                <Badge className="bg-[#2F80ED] text-white">Đang hoạt động</Badge>
              </div>
              <p className="text-xs text-muted-foreground">HĐ-2024-CT001 | Hết hạn: 15/01/2027</p>
            </div>
          </CardContent>
        </Card>

        {/* Related Assets */}
        <Card className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base">Thiết bị liên quan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded bg-[#F5F7FA]">
              <div>
                <p className="text-sm font-medium">Workstation CT</p>
                <p className="text-xs text-muted-foreground font-mono">WS-CT-001</p>
              </div>
              <Badge variant="outline" className="text-[#27AE60] border-[#27AE60]">
                Active
              </Badge>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-[#F5F7FA]">
              <div>
                <p className="text-sm font-medium">Contrast Injector</p>
                <p className="text-xs text-muted-foreground font-mono">INJ-CT-001</p>
              </div>
              <Badge variant="outline" className="text-[#27AE60] border-[#27AE60]">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string
  value: string
  icon: React.ReactNode
  color: string
}) {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">{title}</span>
          {icon}
        </div>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
      </CardContent>
    </Card>
  )
}
