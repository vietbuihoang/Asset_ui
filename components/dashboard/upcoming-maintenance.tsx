import { Calendar, Clock, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const maintenanceItems = [
  {
    id: "PM-2024-0234",
    asset: "Máy CT Scanner 128 lát",
    assetCode: "CT-ICU-001",
    type: "PM",
    dueDate: "08/03/2026",
    technician: "Trần Văn B",
    priority: "high",
  },
  {
    id: "PM-2024-0235",
    asset: "Máy MRI 1.5T",
    assetCode: "MRI-IMG-002",
    type: "PM",
    dueDate: "09/03/2026",
    technician: "Nguyễn Văn C",
    priority: "high",
  },
  {
    id: "PM-2024-0236",
    asset: "Máy siêu âm 4D",
    assetCode: "US-OBS-003",
    type: "PM",
    dueDate: "10/03/2026",
    technician: "Lê Thị D",
    priority: "medium",
  },
  {
    id: "CAL-2024-0089",
    asset: "Máy đo huyết áp tự động",
    assetCode: "BP-ICU-015",
    type: "Calibration",
    dueDate: "10/03/2026",
    technician: "Phạm Văn E",
    priority: "medium",
  },
  {
    id: "PM-2024-0237",
    asset: "Máy thở ICU",
    assetCode: "VENT-ICU-008",
    type: "PM",
    dueDate: "11/03/2026",
    technician: "Trần Văn B",
    priority: "low",
  },
]

export function UpcomingMaintenance() {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Bảo trì sắp tới</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/pm-maintenance">Xem tất cả</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {maintenanceItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#EDF2F7] transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{item.asset}</span>
                  <Badge
                    variant="outline"
                    className={
                      item.type === "PM"
                        ? "bg-[#F0F7FF] text-[#2F80ED] border-[#2F80ED]"
                        : "bg-[#FFF7ED] text-[#F2994A] border-[#F2994A]"
                    }
                  >
                    {item.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="font-mono">{item.assetCode}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.dueDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {item.technician}
                  </span>
                </div>
              </div>
              <Badge
                className={
                  item.priority === "high"
                    ? "bg-[#EB5757] text-white"
                    : item.priority === "medium"
                    ? "bg-[#F2994A] text-white"
                    : "bg-[#27AE60] text-white"
                }
              >
                {item.priority === "high" ? "Cao" : item.priority === "medium" ? "TB" : "Thấp"}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
