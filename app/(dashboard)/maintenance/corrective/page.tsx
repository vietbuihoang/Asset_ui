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
import { Search, Plus, MoreHorizontal, AlertTriangle, Clock, CheckCircle2, Loader2, XCircle } from "lucide-react"

const cmTickets = [
  {
    id: "CM-001",
    asset: "Máy MRI Siemens",
    assetId: "AST-001",
    issue: "Phát ra tiếng ồn bất thường trong quá trình vận hành",
    reportedBy: "BS. Emily Wilson",
    reportedDate: "2026-03-05",
    assignedTo: "John Smith",
    status: "in_progress",
    priority: "high",
    department: "Khoa Chẩn đoán hình ảnh",
    estimatedCompletion: "2026-03-09",
  },
  {
    id: "CM-002",
    asset: "Máy thở Drager",
    assetId: "AST-003",
    issue: "Màn hình hiển thị lỗi, số đo chập chờn",
    reportedBy: "Điều dưỡng Sarah Lee",
    reportedDate: "2026-03-06",
    assignedTo: "Mike Chen",
    status: "open",
    priority: "critical",
    department: "ICU",
    estimatedCompletion: "2026-03-07",
  },
  {
    id: "CM-003",
    asset: "Bơm truyền dịch B.Braun",
    assetId: "AST-007",
    issue: "Pin không sạc đúng cách",
    reportedBy: "Điều dưỡng John Davis",
    reportedDate: "2026-03-04",
    assignedTo: "Sarah Johnson",
    status: "parts_ordered",
    priority: "medium",
    department: "Khoa Ung bướu",
    estimatedCompletion: "2026-03-12",
  },
  {
    id: "CM-004",
    asset: "Monitor ECG Philips",
    assetId: "AST-008",
    issue: "Lỗi kết nối điện cực",
    reportedBy: "BS. Robert Brown",
    reportedDate: "2026-03-03",
    assignedTo: "Emily Davis",
    status: "resolved",
    priority: "low",
    department: "Khoa Tim mạch",
    estimatedCompletion: "2026-03-05",
  },
  {
    id: "CM-005",
    asset: "Máy sốc tim Zoll",
    assetId: "AST-006",
    issue: "Tự kiểm tra thất bại khi khởi động",
    reportedBy: "BS. Lisa Chen",
    reportedDate: "2026-03-07",
    assignedTo: "John Smith",
    status: "open",
    priority: "critical",
    department: "Khoa Cấp cứu",
    estimatedCompletion: "2026-03-08",
  },
  {
    id: "CM-006",
    asset: "Máy X-Quang Canon",
    assetId: "AST-005",
    issue: "Chất lượng hình ảnh suy giảm",
    reportedBy: "KTV. James Wilson",
    reportedDate: "2026-03-02",
    assignedTo: "Mike Chen",
    status: "resolved",
    priority: "medium",
    department: "Khoa Cấp cứu",
    estimatedCompletion: "2026-03-06",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof Clock }> = {
  open: { label: "Mở", variant: "destructive", icon: AlertTriangle },
  in_progress: { label: "Đang xử lý", variant: "secondary", icon: Loader2 },
  parts_ordered: { label: "Đã đặt linh kiện", variant: "outline", icon: Clock },
  resolved: { label: "Đã xử lý", variant: "default", icon: CheckCircle2 },
  cancelled: { label: "Đã hủy", variant: "outline", icon: XCircle },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  critical: { label: "Nghiêm trọng", color: "bg-red-100 text-red-800" },
  high: { label: "Cao", color: "bg-orange-100 text-orange-800" },
  medium: { label: "Trung bình", color: "bg-yellow-100 text-yellow-800" },
  low: { label: "Thấp", color: "bg-green-100 text-green-800" },
}

export default function CorrectiveMaintenancePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const filteredTickets = cmTickets.filter((ticket) => {
    const matchesSearch =
      ticket.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.issue.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter
    const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    total: cmTickets.length,
    open: cmTickets.filter((t) => t.status === "open").length,
    inProgress: cmTickets.filter((t) => t.status === "in_progress" || t.status === "parts_ordered").length,
    resolved: cmTickets.filter((t) => t.status === "resolved").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Bảo trì khắc phục</h1>
          <p className="text-muted-foreground">Theo dõi và quản lý các yêu cầu sửa chữa thiết bị</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Báo cáo sự cố
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số phiếu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Sự cố đang mở</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-700">{stats.open}</div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">Đang xử lý</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Đã xử lý (tháng này)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{stats.resolved}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Danh sách phiếu sửa chữa
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm phiếu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-9"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="open">Mở</SelectItem>
                  <SelectItem value="in_progress">Đang xử lý</SelectItem>
                  <SelectItem value="parts_ordered">Đã đặt linh kiện</SelectItem>
                  <SelectItem value="resolved">Đã xử lý</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Mức ưu tiên" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả mức ưu tiên</SelectItem>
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
                <TableHead>Mã phiếu</TableHead>
                <TableHead>Tài sản</TableHead>
                <TableHead className="max-w-[200px]">Sự cố</TableHead>
                <TableHead>Người báo cáo</TableHead>
                <TableHead>Ngày báo cáo</TableHead>
                <TableHead>Người phụ trách</TableHead>
                <TableHead>Ưu tiên</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredTickets.map((ticket) => {
                const status = statusConfig[ticket.status]
                const priority = priorityConfig[ticket.priority]
                const StatusIcon = status.icon
                return (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.asset}</div>
                        <div className="text-xs text-muted-foreground">{ticket.department}</div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <span className="line-clamp-2 text-sm">{ticket.issue}</span>
                    </TableCell>
                    <TableCell>{ticket.reportedBy}</TableCell>
                    <TableCell>{new Date(ticket.reportedDate).toLocaleDateString("vi-VN")}</TableCell>
                    <TableCell>{ticket.assignedTo}</TableCell>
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
                          <DropdownMenuItem>Cập nhật trạng thái</DropdownMenuItem>
                          <DropdownMenuItem>Phân công lại</DropdownMenuItem>
                          <DropdownMenuItem>Thêm ghi chú</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Đóng phiếu</DropdownMenuItem>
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