"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  Trash2,
  ChevronRight,
  PackageOpen,
  Eye,
  Workflow,
} from "lucide-react"

const lifecycleStages = [
  {
    id: 1,
    name: "Tiếp nhận",
    icon: Package,
    color: "bg-[#2F80ED]",
    count: 34,
    active: 8,
    description: "Thiết bị mới tiếp nhận, chờ xử lý hồ sơ và bàn giao",
  },
  {
    id: 2,
    name: "Lắp đặt",
    icon: Wrench,
    color: "bg-[#F2994A]",
    count: 12,
    active: 5,
    description: "Thiết bị đang được lắp đặt tại vị trí sử dụng",
  },
  {
    id: 3,
    name: "Chạy thử",
    icon: Activity,
    color: "bg-[#9B51E0]",
    count: 8,
    active: 3,
    description: "Thiết bị đang chạy thử, hiệu chỉnh thông số ban đầu",
  },
  {
    id: 4,
    name: "Đào tạo",
    icon: GraduationCap,
    color: "bg-[#2F80ED]",
    count: 6,
    active: 2,
    description: "Người dùng đang được đào tạo vận hành thiết bị",
  },
  {
    id: 5,
    name: "Nghiệm thu",
    icon: ClipboardCheck,
    color: "bg-[#27AE60]",
    count: 23,
    active: 5,
    description: "Thiết bị đang chờ hoàn tất hồ sơ nghiệm thu",
  },
  {
    id: 6,
    name: "Vận hành",
    icon: Activity,
    color: "bg-[#27AE60]",
    count: 2456,
    active: null,
    description: "Thiết bị đang hoạt động và khai thác sử dụng",
  },
  {
    id: 7,
    name: "Thanh lý",
    icon: Trash2,
    color: "bg-[#718096]",
    count: 45,
    active: 2,
    description: "Thiết bị đã hoặc đang trong quá trình thanh lý",
  },
]

const operationActivities = [
  {
    id: 1,
    name: "Bảo trì định kỳ",
    shortName: "PM",
    icon: Calendar,
    color: "bg-[#2F80ED]",
    total: 45,
    active: 12,
    description: "Lịch bảo trì định kỳ đang mở hoặc sắp đến hạn",
  },
  {
    id: 2,
    name: "Bảo trì khắc phục",
    shortName: "CM",
    icon: AlertTriangle,
    color: "bg-[#EB5757]",
    total: 15,
    active: 8,
    description: "Sự cố đang xử lý hoặc chờ khắc phục",
  },
  {
    id: 3,
    name: "Hiệu chuẩn",
    shortName: "CAL",
    icon: Gauge,
    color: "bg-[#9B51E0]",
    total: 28,
    active: 17,
    description: "Hồ sơ hiệu chuẩn đến hạn hoặc đang thực hiện",
  },
  {
    id: 4,
    name: "Thay phụ tùng",
    shortName: "SP",
    icon: PackageOpen,
    color: "bg-[#F2994A]",
    total: 12,
    active: 4,
    description: "Nhu cầu thay thế phụ tùng và vật tư kỹ thuật",
  },
  {
    id: 5,
    name: "Điều chuyển",
    shortName: "TR",
    icon: ArrowRightLeft,
    color: "bg-[#2F80ED]",
    total: 8,
    active: 3,
    description: "Hồ sơ điều chuyển giữa khoa/phòng hoặc cơ sở",
  },
]

const lifecycleTransitions = [
  {
    code: "MON-ICU-042",
    name: "Monitor theo dõi bệnh nhân",
    currentStage: "Tiếp nhận",
    nextStage: "Lắp đặt",
    assignee: "KS. Trần Văn B",
    dueDate: "10/03/2026",
    department: "Hồi sức tích cực",
  },
  {
    code: "VENT-OR-015",
    name: "Máy thở phẫu thuật",
    currentStage: "Lắp đặt",
    nextStage: "Chạy thử",
    assignee: "KS. Nguyễn Văn C",
    dueDate: "12/03/2026",
    department: "Phòng mổ",
  },
  {
    code: "US-PED-008",
    name: "Máy siêu âm nhi khoa",
    currentStage: "Đào tạo",
    nextStage: "Nghiệm thu",
    assignee: "P. VTYT",
    dueDate: "15/03/2026",
    department: "Nhi khoa",
  },
  {
    code: "XR-IMG-021",
    name: "Máy X-quang kỹ thuật số",
    currentStage: "Chạy thử",
    nextStage: "Đào tạo",
    assignee: "KS. Phạm Văn H",
    dueDate: "18/03/2026",
    department: "Chẩn đoán hình ảnh",
  },
]

const operationTasks = [
  {
    code: "WO-2026-001",
    name: "Máy CT Scanner 128 lát",
    taskType: "PM",
    taskName: "Bảo trì định kỳ quý I",
    assignee: "KS. Trần Văn B",
    dueDate: "15/05/2026",
    status: "Đang xử lý",
    department: "Chẩn đoán hình ảnh",
    color: "border-[#2F80ED] text-[#2F80ED]",
  },
  {
    code: "CM-2026-004",
    name: "Máy điện tim 12 kênh",
    taskType: "CM",
    taskName: "Khắc phục lỗi hiển thị",
    assignee: "Vendor GE",
    dueDate: "20/03/2026",
    status: "Chờ linh kiện",
    department: "Tim mạch",
    color: "border-[#EB5757] text-[#EB5757]",
  },
  {
    code: "CAL-2026-008",
    name: "Bơm tiêm điện ICU",
    taskType: "CAL",
    taskName: "Hiệu chuẩn định kỳ",
    assignee: "KS. Nguyễn Văn C",
    dueDate: "25/03/2026",
    status: "Đến hạn",
    department: "Hồi sức tích cực",
    color: "border-[#9B51E0] text-[#9B51E0]",
  },
  {
    code: "SP-2026-003",
    name: "Monitor theo dõi sản khoa",
    taskType: "SP",
    taskName: "Thay pin dự phòng",
    assignee: "KTV. Lê Văn D",
    dueDate: "22/03/2026",
    status: "Đang xử lý",
    department: "Sản khoa",
    color: "border-[#F2994A] text-[#F2994A]",
  },
]

export default function LifecyclePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1A202C]">Vòng đời tài sản</h1>
        <p className="text-muted-foreground">
          Theo dõi giai đoạn vòng đời chính và các nghiệp vụ phát sinh trong quá trình vận hành thiết bị
        </p>
      </div>

      {/* Main Lifecycle Flow */}
      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-[#2F80ED]" />
            <CardTitle className="text-base">Luồng vòng đời chính của thiết bị</CardTitle>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto pb-3">
            <div className="flex min-w-max items-center">
              {lifecycleStages.map((stage, index) => (
                <div key={stage.id} className="flex items-center">
                  <div className="flex w-[128px] flex-col items-center text-center">
                    <div className={`mb-3 rounded-full p-3 ${stage.color}`}>
                      <stage.icon className="h-5 w-5 text-white" />
                    </div>

                    <p className="text-sm font-semibold text-[#1A202C]">{stage.name}</p>
                    <p className="mt-1 text-2xl font-bold text-[#1A202C]">
                      {stage.count.toLocaleString("vi-VN")}
                    </p>

                    {stage.active !== null ? (
                      <Badge
                        variant="outline"
                        className="mt-2 border-[#F2994A] text-[11px] text-[#F2994A]"
                      >
                        {stage.active} đang xử lý
                      </Badge>
                    ) : (
                      <span className="mt-2 text-[11px] text-muted-foreground">
                        Giai đoạn khai thác
                      </span>
                    )}
                  </div>

                  {index < lifecycleStages.length - 1 && (
                    <ChevronRight className="mx-3 h-5 w-5 shrink-0 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {lifecycleStages.map((stage) => (
              <div
                key={stage.id}
                className="rounded-lg border border-[#E8EDF3] bg-[#F9FBFD] p-3"
              >
                <div className="mb-2 flex items-center gap-2">
                  <div className={`rounded-md p-2 ${stage.color}`}>
                    <stage.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{stage.name}</span>
                </div>
                <p className="text-xs leading-5 text-muted-foreground">{stage.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Operation Activities Under Operating Stage */}
      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader>
          <CardTitle className="text-base">Nghiệp vụ trong giai đoạn vận hành</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {operationActivities.map((item) => (
              <Card
                key={item.id}
                className="cursor-pointer border-[#DDE3EA] bg-white transition-colors hover:border-[#2F80ED]"
              >
                <CardContent className="p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className={`rounded-lg p-2 ${item.color}`}>
                      <item.icon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A202C]">{item.shortName}</p>
                      <p className="text-xs text-muted-foreground">{item.name}</p>
                    </div>
                  </div>

                  <div className="mb-3 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-[#1A202C]">
                        {item.total.toLocaleString("vi-VN")}
                      </p>
                      <p className="text-xs text-muted-foreground">hồ sơ / tác vụ</p>
                    </div>
                    <Badge className="bg-[#F2994A] text-white">
                      {item.active} đang xử lý
                    </Badge>
                  </div>

                  <p className="mb-3 min-h-[40px] text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-[#DDE3EA]"
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Xem chi tiết
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lifecycle transitions */}
      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Tài sản đang chuyển giai đoạn vòng đời</CardTitle>
          <Button variant="outline" size="sm" className="border-[#DDE3EA]">
            Xem tất cả
          </Button>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {lifecycleTransitions.map((asset) => (
              <div
                key={asset.code}
                className="flex flex-col gap-4 rounded-lg bg-[#F5F7FA] p-4 transition-colors hover:bg-[#EDF2F7] lg:flex-row lg:items-center lg:justify-between"
              >
                <div>
                  <p className="font-medium text-[#1A202C]">{asset.name}</p>
                  <p className="text-sm font-mono text-muted-foreground">{asset.code}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{asset.department}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-[#2F80ED] text-[#2F80ED]">
                    {asset.currentStage}
                  </Badge>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  <Badge className="bg-[#27AE60] text-white">{asset.nextStage}</Badge>
                </div>

                <div className="text-left lg:text-right">
                  <p className="text-sm font-medium">{asset.assignee}</p>
                  <p className="text-xs text-muted-foreground">Hạn: {asset.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Operation tasks */}
      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Tác vụ vận hành đang xử lý</CardTitle>
          <Button variant="outline" size="sm" className="border-[#DDE3EA]">
            Xem tất cả
          </Button>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {operationTasks.map((task) => (
              <div
                key={task.code}
                className="flex flex-col gap-4 rounded-lg bg-[#F5F7FA] p-4 transition-colors hover:bg-[#EDF2F7] lg:flex-row lg:items-center lg:justify-between"
              >
                <div>
                  <p className="font-medium text-[#1A202C]">{task.name}</p>
                  <p className="text-sm font-mono text-muted-foreground">{task.code}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{task.department}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={task.color}>
                      {task.taskType}
                    </Badge>
                    <span className="text-sm text-[#1A202C]">{task.taskName}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Trạng thái: {task.status}</span>
                </div>

                <div className="text-left lg:text-right">
                  <p className="text-sm font-medium">{task.assignee}</p>
                  <p className="text-xs text-muted-foreground">Hạn: {task.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}