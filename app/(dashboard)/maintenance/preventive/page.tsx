"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Calendar, Clock, Search, Plus, MoreHorizontal, CheckCircle2, AlertCircle, Timer, Wrench } from "lucide-react"

const pmSchedules = [
  {
    id: "PM-001",
    asset: "Máy MRI Siemens",
    assetId: "AST-001",
    type: "Bảo trì định kỳ hàng quý",
    frequency: "Mỗi 3 tháng",
    lastCompleted: "2025-12-15",
    nextDue: "2026-03-15",
    assignedTo: "John Smith",
    status: "upcoming",
    priority: "high",
    department: "Khoa Chẩn đoán hình ảnh",
  },
  {
    id: "PM-002",
    asset: "Máy CT Scanner GE",
    assetId: "AST-002",
    type: "Bảo trì định kỳ hàng tháng",
    frequency: "Mỗi tháng",
    lastCompleted: "2026-02-10",
    nextDue: "2026-03-10",
    assignedTo: "Sarah Johnson",
    status: "overdue",
    priority: "critical",
    department: "Khoa Chẩn đoán hình ảnh",
  },
  {
    id: "PM-003",
    asset: "Máy thở Drager",
    assetId: "AST-003",
    type: "Bảo trì định kỳ 6 tháng",
    frequency: "Mỗi 6 tháng",
    lastCompleted: "2025-09-20",
    nextDue: "2026-03-20",
    assignedTo: "Mike Chen",
    status: "upcoming",
    priority: "medium",
    department: "ICU",
  },
  {
    id: "PM-004",
    asset: "Máy siêu âm Philips",
    assetId: "AST-004",
    type: "Bảo trì định kỳ hàng năm",
    frequency: "Mỗi 12 tháng",
    lastCompleted: "2025-04-05",
    nextDue: "2026-04-05",
    assignedTo: "Emily Davis",
    status: "scheduled",
    priority: "low",
    department: "Khoa Tim mạch",
  },
  {
    id: "PM-005",
    asset: "Máy X-Quang Canon",
    assetId: "AST-005",
    type: "Bảo trì định kỳ hàng quý",
    frequency: "Mỗi 3 tháng",
    lastCompleted: "2026-01-08",
    nextDue: "2026-04-08",
    assignedTo: "John Smith",
    status: "scheduled",
    priority: "medium",
    department: "Khoa Cấp cứu",
  },
  {
    id: "PM-006",
    asset: "Máy sốc tim Zoll",
    assetId: "AST-006",
    type: "Bảo trì định kỳ hàng tháng",
    frequency: "Mỗi tháng",
    lastCompleted: "2026-03-01",
    nextDue: "2026-04-01",
    assignedTo: "Sarah Johnson",
    status: "completed",
    priority: "high",
    department: "Khoa Cấp cứu",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  completed: { label: "Hoàn thành", variant: "default", icon: CheckCircle2 },
  upcoming: { label: "Sắp đến hạn", variant: "secondary", icon: Clock },
  overdue: { label: "Quá hạn", variant: "destructive", icon: AlertCircle },
  scheduled: { label: "Đã lên lịch", variant: "outline", icon: Timer },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  critical: { label: "Nghiêm trọng", color: "bg-red-100 text-red-800" },
  high: { label: "Cao", color: "bg-orange-100 text-orange-800" },
  medium: { label: "Trung bình", color: "bg-yellow-100 text-yellow-800" },
  low: { label: "Thấp", color: "bg-green-100 text-green-800" },
}

export default function PreventiveMaintenancePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const filteredSchedules = pmSchedules.filter((schedule) => {
    const matchesSearch =
      schedule.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      schedule.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      schedule.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || schedule.status === statusFilter
    const matchesPriority = priorityFilter === "all" || schedule.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    total: pmSchedules.length,
    overdue: pmSchedules.filter((s) => s.status === "overdue").length,
    upcoming: pmSchedules.filter((s) => s.status === "upcoming").length,
    completed: pmSchedules.filter((s) => s.status === "completed").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Bảo trì định kỳ</h1>
          <p className="text-muted-foreground">Lập lịch và theo dõi các hoạt động bảo trì định kỳ</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Tạo lịch bảo trì
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số lịch bảo trì</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Quá hạn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-700">{stats.overdue}</div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Sắp đến hạn (7 ngày)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-700">{stats.upcoming}</div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Hoàn thành (tháng này)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{stats.completed}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Danh sách lịch bảo trì
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm lịch bảo trì..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-9"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="overdue">Quá hạn</SelectItem>
                  <SelectItem value="upcoming">Sắp đến hạn</SelectItem>
                  <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Mức ưu tiên" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="critical">Nghiêm trọng</SelectItem>
                  <SelectItem value="high">Cao</SelectItem>
                  <SelectItem value="medium">Trung bình</SelectItem>
                  <SelectItem value="low">Thấp</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã PM</TableHead>
                <TableHead>Tài sản</TableHead>
                <TableHead>Loại bảo trì</TableHead>
                <TableHead>Tần suất</TableHead>
                <TableHead>Lần hoàn thành gần nhất</TableHead>
                <TableHead>Ngày đến hạn tiếp theo</TableHead>
                <TableHead>Phân công</TableHead>
                <TableHead>Ưu tiên</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredSchedules.map((schedule) => {
                const status = statusConfig[schedule.status]
                const priority = priorityConfig[schedule.priority]
                const StatusIcon = status.icon
                return (
                  <TableRow key={schedule.id}>
                    <TableCell className="font-medium">{schedule.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{schedule.asset}</div>
                        <div className="text-xs text-muted-foreground">{schedule.department}</div>
                      </div>
                    </TableCell>
                    <TableCell>{schedule.type}</TableCell>
                    <TableCell>{schedule.frequency}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        {new Date(schedule.lastCompleted).toLocaleDateString("vi-VN")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        {new Date(schedule.nextDue).toLocaleDateString("vi-VN")}
                      </div>
                    </TableCell>
                    <TableCell>{schedule.assignedTo}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priority.color}`}>
                        {priority.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant} className="gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Xem chi tiết</DropdownMenuItem>
                          <DropdownMenuItem>Bắt đầu bảo trì</DropdownMenuItem>
                          <DropdownMenuItem>Đổi lịch</DropdownMenuItem>
                          <DropdownMenuItem>Đánh dấu hoàn thành</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Xóa</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}