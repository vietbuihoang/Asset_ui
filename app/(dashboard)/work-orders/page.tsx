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
import { Progress } from "@/components/ui/progress"
import { Search, Plus, MoreHorizontal, ClipboardList, Clock, CheckCircle2, AlertCircle, User, Calendar } from "lucide-react"

const workOrders = [
  {
    id: "WO-2026-001",
    title: "Bảo trì định kỳ hàng năm máy MRI",
    asset: "Máy MRI Siemens",
    assetId: "AST-001",
    type: "Preventive",
    priority: "high",
    status: "in_progress",
    assignedTo: "John Smith",
    createdDate: "2026-03-01",
    dueDate: "2026-03-10",
    estimatedHours: 8,
    actualHours: 4,
    department: "Khoa Chẩn đoán hình ảnh",
    progress: 50,
  },
  {
    id: "WO-2026-002",
    title: "Sửa chữa màn hình máy thở",
    asset: "Máy thở Drager",
    assetId: "AST-003",
    type: "Corrective",
    priority: "critical",
    status: "open",
    assignedTo: "Mike Chen",
    createdDate: "2026-03-06",
    dueDate: "2026-03-07",
    estimatedHours: 4,
    actualHours: 0,
    department: "ICU",
    progress: 0,
  },
  {
    id: "WO-2026-003",
    title: "Thay pin bơm truyền dịch",
    asset: "Bơm truyền dịch B.Braun",
    assetId: "AST-007",
    type: "Corrective",
    priority: "medium",
    status: "on_hold",
    assignedTo: "Sarah Johnson",
    createdDate: "2026-03-04",
    dueDate: "2026-03-12",
    estimatedHours: 2,
    actualHours: 0.5,
    department: "Khoa Ung bướu",
    progress: 25,
  },
  {
    id: "WO-2026-004",
    title: "Hiệu chuẩn máy X-Quang",
    asset: "Máy X-Quang Canon",
    assetId: "AST-005",
    type: "Calibration",
    priority: "medium",
    status: "completed",
    assignedTo: "Emily Davis",
    createdDate: "2026-02-28",
    dueDate: "2026-03-05",
    estimatedHours: 3,
    actualHours: 2.5,
    department: "Khoa Cấp cứu",
    progress: 100,
  },
  {
    id: "WO-2026-005",
    title: "Bảo trì định kỳ hàng tháng máy CT Scanner",
    asset: "Máy CT Scanner GE",
    assetId: "AST-002",
    type: "Preventive",
    priority: "high",
    status: "overdue",
    assignedTo: "John Smith",
    createdDate: "2026-02-20",
    dueDate: "2026-03-01",
    estimatedHours: 6,
    actualHours: 0,
    department: "Khoa Chẩn đoán hình ảnh",
    progress: 0,
  },
  {
    id: "WO-2026-006",
    title: "Sửa lỗi tự kiểm tra máy sốc tim",
    asset: "Máy sốc tim Zoll",
    assetId: "AST-006",
    type: "Corrective",
    priority: "critical",
    status: "in_progress",
    assignedTo: "Mike Chen",
    createdDate: "2026-03-07",
    dueDate: "2026-03-08",
    estimatedHours: 3,
    actualHours: 1,
    department: "Khoa Cấp cứu",
    progress: 33,
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  open: { label: "Mở", variant: "outline" },
  in_progress: { label: "Đang thực hiện", variant: "secondary" },
  on_hold: { label: "Tạm dừng", variant: "outline" },
  completed: { label: "Hoàn thành", variant: "default" },
  overdue: { label: "Quá hạn", variant: "destructive" },
}

const typeConfig: Record<string, { label: string; color: string }> = {
  Preventive: { label: "PM", color: "bg-blue-100 text-blue-800" },
  Corrective: { label: "CM", color: "bg-orange-100 text-orange-800" },
  Calibration: { label: "HC", color: "bg-purple-100 text-purple-800" },
  Installation: { label: "LĐ", color: "bg-green-100 text-green-800" },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  critical: { label: "Nghiêm trọng", color: "bg-red-100 text-red-800" },
  high: { label: "Cao", color: "bg-orange-100 text-orange-800" },
  medium: { label: "Trung bình", color: "bg-yellow-100 text-yellow-800" },
  low: { label: "Thấp", color: "bg-green-100 text-green-800" },
}

export default function WorkOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredOrders = workOrders.filter((order) => {
    const matchesSearch =
      order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.asset.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    const matchesType = typeFilter === "all" || order.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const stats = {
    total: workOrders.length,
    open: workOrders.filter((o) => o.status === "open").length,
    inProgress: workOrders.filter((o) => o.status === "in_progress").length,
    overdue: workOrders.filter((o) => o.status === "overdue").length,
    completed: workOrders.filter((o) => o.status === "completed").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Lệnh công việc</h1>
          <p className="text-muted-foreground">Quản lý và theo dõi toàn bộ lệnh công việc bảo trì</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Tạo lệnh công việc
        </Button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Mở</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-500" />
              <span className="text-2xl font-bold">{stats.open}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Đang thực hiện</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              <span className="text-2xl font-bold">{stats.inProgress}</span>
            </div>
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

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Hoàn thành</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-700">{stats.completed}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Danh sách lệnh công việc
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm lệnh công việc..."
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
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="open">Mở</SelectItem>
                  <SelectItem value="in_progress">Đang thực hiện</SelectItem>
                  <SelectItem value="on_hold">Tạm dừng</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="overdue">Quá hạn</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Loại" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả loại</SelectItem>
                  <SelectItem value="Preventive">Phòng ngừa</SelectItem>
                  <SelectItem value="Corrective">Khắc phục</SelectItem>
                  <SelectItem value="Calibration">Hiệu chuẩn</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Số lệnh</TableHead>
                <TableHead>Tiêu đề</TableHead>
                <TableHead>Tài sản</TableHead>
                <TableHead>Loại</TableHead>
                <TableHead>Ưu tiên</TableHead>
                <TableHead>Người phụ trách</TableHead>
                <TableHead>Hạn hoàn thành</TableHead>
                <TableHead>Tiến độ</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredOrders.map((order) => {
                const status = statusConfig[order.status]
                const type = typeConfig[order.type]
                const priority = priorityConfig[order.priority]
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <span className="font-medium">{order.title}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm">{order.asset}</div>
                        <div className="text-xs text-muted-foreground">{order.department}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${type.color}`}>
                        {type.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priority.color}`}>
                        {priority.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {order.assignedTo}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        {new Date(order.dueDate).toLocaleDateString("vi-VN")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex min-w-[100px] items-center gap-2">
                        <Progress value={order.progress} className="h-2 flex-1" />
                        <span className="w-8 text-xs text-muted-foreground">{order.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant}>{status.label}</Badge>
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
                          <DropdownMenuItem>Cập nhật tiến độ</DropdownMenuItem>
                          <DropdownMenuItem>Thêm ghi nhận thời gian</DropdownMenuItem>
                          <DropdownMenuItem>Phân công lại</DropdownMenuItem>
                          <DropdownMenuItem>In lệnh công việc</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Hủy</DropdownMenuItem>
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