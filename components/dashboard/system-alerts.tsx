import { AlertTriangle, Clock, AlertCircle, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "17 thiết bị quá hạn hiệu chuẩn",
    description: "Cần xử lý ngay để đảm bảo độ chính xác đo lường",
    time: "Hôm nay",
    icon: AlertTriangle,
  },
  {
    id: 2,
    type: "warning",
    title: "5 PM quá hạn chưa thực hiện",
    description: "Khoa Hồi sức (3), Khoa Ngoại (2)",
    time: "2 ngày trước",
    icon: Clock,
  },
  {
    id: 3,
    type: "warning",
    title: "Hợp đồng bảo trì sắp hết hạn",
    description: "3 hợp đồng hết hạn trong 30 ngày tới",
    time: "Còn 15 ngày",
    icon: AlertCircle,
  },
  {
    id: 4,
    type: "info",
    title: "Cập nhật lịch PM tháng 3",
    description: "Đã tạo 45 lịch bảo trì phòng ngừa mới",
    time: "Hôm qua",
    icon: Info,
  },
]

export function SystemAlerts() {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Cảnh báo hệ thống</CardTitle>
        <Badge variant="outline" className="bg-[#FEF2F2] text-[#EB5757] border-[#EB5757]">
          4 cảnh báo
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-3 rounded-lg border ${
                alert.type === "critical"
                  ? "bg-[#FEF2F2] border-[#EB5757]/20"
                  : alert.type === "warning"
                  ? "bg-[#FFF7ED] border-[#F2994A]/20"
                  : "bg-[#F0F7FF] border-[#2F80ED]/20"
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  alert.type === "critical"
                    ? "bg-[#EB5757]"
                    : alert.type === "warning"
                    ? "bg-[#F2994A]"
                    : "bg-[#2F80ED]"
                }`}
              >
                <alert.icon className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{alert.title}</p>
                <p className="text-xs text-muted-foreground">{alert.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">
                Xem
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
