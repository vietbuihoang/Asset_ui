import { Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

const lowStockParts = [
  {
    id: "SP-001",
    name: "Bộ lọc HEPA cho máy thở",
    code: "FILTER-HEPA-001",
    current: 5,
    min: 20,
    warehouse: "Kho A",
    status: "critical",
  },
  {
    id: "SP-002",
    name: "Điện cực ECG dùng 1 lần",
    code: "ELEC-ECG-001",
    current: 150,
    min: 500,
    warehouse: "Kho A",
    status: "critical",
  },
  {
    id: "SP-003",
    name: "Pin lithium monitor",
    code: "BAT-MON-001",
    current: 12,
    min: 30,
    warehouse: "Kho B",
    status: "warning",
  },
  {
    id: "SP-004",
    name: "Dây dẫn SpO2 nhi",
    code: "CABLE-SPO2-PED",
    current: 8,
    min: 15,
    warehouse: "Kho A",
    status: "warning",
  },
  {
    id: "SP-005",
    name: "Cuff huyết áp người lớn",
    code: "CUFF-BP-ADULT",
    current: 25,
    min: 40,
    warehouse: "Kho A",
    status: "warning",
  },
]

export function LowStockParts() {
  return (
    <Card className="bg-white border-[#DDE3EA]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Phụ tùng tồn thấp</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/spare-parts">Xem kho</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {lowStockParts.map((part) => {
            const percentage = (part.current / part.min) * 100
            return (
              <div
                key={part.id}
                className="p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#EDF2F7] transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium truncate">{part.name}</span>
                  </div>
                  <Badge
                    className={
                      part.status === "critical"
                        ? "bg-[#EB5757] text-white"
                        : "bg-[#F2994A] text-white"
                    }
                  >
                    {part.status === "critical" ? "Cấp bách" : "Cảnh báo"}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <span className="font-mono">{part.code}</span>
                  <span>{part.warehouse}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Progress
                    value={percentage}
                    className={`h-2 flex-1 ${
                      part.status === "critical" ? "[&>div]:bg-[#EB5757]" : "[&>div]:bg-[#F2994A]"
                    }`}
                  />
                  <span className="text-xs font-medium whitespace-nowrap">
                    {part.current} / {part.min}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
