"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Package,
  Wrench,
  GraduationCap,
  ClipboardCheck,
  Activity,
  Calendar,
  AlertTriangle,
  Gauge,
  ArrowRightLeft,
} from "lucide-react"

const timelineEvents = [
  {
    date: "15/02/2026",
    time: "14:30",
    event: "PM định kỳ hoàn thành",
    description: "Bảo trì phòng ngừa Q1/2026 - Thay bộ lọc, kiểm tra hệ thống làm mát",
    type: "pm",
    user: "KS. Trần Văn B",
    icon: Calendar,
    color: "bg-[#2F80ED]",
  },
  {
    date: "01/02/2026",
    time: "09:00",
    event: "Hiệu chuẩn hoàn thành",
    description: "Hiệu chuẩn định kỳ - Chứng chỉ CAL-2026-0234",
    type: "calibration",
    user: "Đơn vị hiệu chuẩn ABC",
    icon: Gauge,
    color: "bg-[#9B51E0]",
  },
  {
    date: "15/01/2026",
    time: "16:00",
    event: "Thay thế phụ tùng",
    description: "Thay bộ lọc HEPA - SP-FILTER-001",
    type: "parts",
    user: "KS. Trần Văn B",
    icon: Wrench,
    color: "bg-[#F2994A]",
  },
  {
    date: "10/12/2025",
    time: "08:30",
    event: "Sửa chữa khắc phục",
    description: "Sửa lỗi detector - Vendor GE thực hiện",
    type: "cm",
    user: "Vendor GE Healthcare",
    icon: AlertTriangle,
    color: "bg-[#EB5757]",
  },
  {
    date: "15/11/2025",
    time: "10:00",
    event: "PM định kỳ hoàn thành",
    description: "Bảo trì phòng ngừa Q4/2025",
    type: "pm",
    user: "KS. Trần Văn B",
    icon: Calendar,
    color: "bg-[#2F80ED]",
  },
  {
    date: "01/08/2025",
    time: "14:00",
    event: "Kiểm tra định kỳ",
    description: "Kiểm tra an toàn bức xạ - Đạt yêu cầu",
    type: "inspection",
    user: "Trung tâm ATBX",
    icon: ClipboardCheck,
    color: "bg-[#27AE60]",
  },
  {
    date: "01/03/2024",
    time: "09:00",
    event: "Đưa vào sử dụng",
    description: "Bắt đầu vận hành chính thức sau nghiệm thu",
    type: "operation",
    user: "P. VTYT",
    icon: Activity,
    color: "bg-[#27AE60]",
  },
  {
    date: "28/02/2024",
    time: "15:00",
    event: "Nghiệm thu thành công",
    description: "Hoàn thành nghiệm thu kỹ thuật và hành chính",
    type: "acceptance",
    user: "Hội đồng nghiệm thu",
    icon: ClipboardCheck,
    color: "bg-[#27AE60]",
  },
  {
    date: "20/02/2024",
    time: "08:00",
    event: "Đào tạo sử dụng",
    description: "Đào tạo 12 nhân viên vận hành - 3 ngày",
    type: "training",
    user: "Chuyên gia GE",
    icon: GraduationCap,
    color: "bg-[#2F80ED]",
  },
  {
    date: "15/02/2024",
    time: "10:00",
    event: "Chạy thử hoàn thành",
    description: "Test vận hành - Tất cả chức năng hoạt động tốt",
    type: "commissioning",
    user: "KS. GE + P. VTYT",
    icon: Wrench,
    color: "bg-[#F2994A]",
  },
  {
    date: "01/02/2024",
    time: "08:00",
    event: "Lắp đặt hoàn thành",
    description: "Hoàn thành lắp đặt hệ thống CT Scanner",
    type: "installation",
    user: "Đội kỹ thuật GE",
    icon: Wrench,
    color: "bg-[#F2994A]",
  },
  {
    date: "15/01/2024",
    time: "14:00",
    event: "Tiếp nhận tài sản",
    description: "Nhận bàn giao từ nhà cung cấp - GE Healthcare",
    type: "receipt",
    user: "P. VTYT",
    icon: Package,
    color: "bg-[#2F80ED]",
  },
]

export function AssetTimelineTab() {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardHeader>
        <CardTitle className="text-base">Timeline vòng đời tài sản</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#DDE3EA]" />

          <div className="space-y-6">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex gap-4">
                {/* Icon */}
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${event.color}`}
                >
                  <event.icon className="h-5 w-5 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-semibold">{event.event}</h4>
                    <Badge
                      variant="outline"
                      className={
                        event.type === "pm" || event.type === "calibration"
                          ? "border-[#2F80ED] text-[#2F80ED]"
                          : event.type === "cm"
                          ? "border-[#EB5757] text-[#EB5757]"
                          : "border-[#27AE60] text-[#27AE60]"
                      }
                    >
                      {event.type.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{event.date} - {event.time}</span>
                    <span>|</span>
                    <span>{event.user}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
