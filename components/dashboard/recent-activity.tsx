import { Package, Wrench, ArrowRightLeft, ClipboardCheck, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const activities = [
  {
    id: 1,
    action: "Hoàn thành PM",
    asset: "Máy X-quang di động",
    assetCode: "XR-ER-005",
    user: "Trần Văn B",
    time: "10 phút trước",
    icon: Wrench,
    color: "bg-[#27AE60]",
  },
  {
    id: 2,
    action: "Tiếp nhận tài sản mới",
    asset: "Monitor theo dõi bệnh nhân",
    assetCode: "MON-ICU-042",
    user: "Nguyễn Văn A",
    time: "25 phút trước",
    icon: Package,
    color: "bg-[#2F80ED]",
  },
  {
    id: 3,
    action: "Điều chuyển",
    asset: "Bơm tiêm điện",
    assetCode: "PUMP-ICU-018",
    user: "Lê Thị D",
    time: "1 giờ trước",
    icon: ArrowRightLeft,
    color: "bg-[#9B51E0]",
  },
  {
    id: 4,
    action: "Nghiệm thu thành công",
    asset: "Máy hút dịch",
    assetCode: "SUC-OR-007",
    user: "Phạm Văn E",
    time: "2 giờ trước",
    icon: ClipboardCheck,
    color: "bg-[#27AE60]",
  },
  {
    id: 5,
    action: "Báo cáo sự cố",
    asset: "Máy điện tim 12 kênh",
    assetCode: "ECG-CCU-003",
    user: "Hoàng Văn F",
    time: "3 giờ trước",
    icon: AlertTriangle,
    color: "bg-[#EB5757]",
  },
  {
    id: 6,
    action: "Hoàn thành hiệu chuẩn",
    asset: "Máy đo SpO2",
    assetCode: "SPO2-ICU-021",
    user: "Trần Văn B",
    time: "4 giờ trước",
    icon: Wrench,
    color: "bg-[#27AE60]",
  },
]

export function RecentActivity() {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Hoạt động gần đây</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/assets">Xem tất cả</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#EDF2F7] transition-colors"
            >
              <div className={`p-2 rounded-lg ${activity.color}`}>
                <activity.icon className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{activity.action}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {activity.asset} ({activity.assetCode})
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.user} - {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
