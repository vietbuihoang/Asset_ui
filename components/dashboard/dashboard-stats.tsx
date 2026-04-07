import { Package, Activity, Wrench, Clock, ClipboardCheck, AlertTriangle, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    title: "Tổng số tài sản",
    value: "2,847",
    change: "+12 tuần này",
    icon: Package,
    color: "bg-[#2F80ED]",
  },
  {
    title: "Đang sử dụng",
    value: "2,456",
    change: "86.3%",
    icon: Activity,
    color: "bg-[#27AE60]",
  },
  {
    title: "Đang bảo trì",
    value: "89",
    change: "3.1%",
    icon: Wrench,
    color: "bg-[#F2994A]",
  },
  {
    title: "Chờ lắp đặt",
    value: "34",
    change: "8 mới nhận",
    icon: Clock,
    color: "bg-[#9B51E0]",
  },
  {
    title: "Chờ nghiệm thu",
    value: "23",
    change: "5 đã test",
    icon: ClipboardCheck,
    color: "bg-[#2F80ED]",
  },
  {
    title: "Quá hạn hiệu chuẩn",
    value: "17",
    change: "Cần xử lý ngay",
    icon: AlertTriangle,
    color: "bg-[#EB5757]",
  },
  {
    title: "PM tuần này",
    value: "45",
    change: "12 đã hoàn thành",
    icon: Calendar,
    color: "bg-[#27AE60]",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">{stat.title}</p>
                <p className="text-xl font-bold text-[#1A202C]">{stat.value}</p>
                <p className="text-xs text-muted-foreground truncate">{stat.change}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
