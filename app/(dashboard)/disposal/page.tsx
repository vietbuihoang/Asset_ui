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
import { Search, Plus, MoreHorizontal, Trash2, FileCheck, Clock, AlertTriangle, CheckCircle2, Calendar, DollarSign } from "lucide-react"

const disposalRecords = [
  {
    id: "DIS-001",
    asset: "Máy X-Quang Philips",
    assetId: "AST-OLD-001",
    reason: "Hết vòng đời",
    requestedBy: "BS. James Wilson",
    requestDate: "2026-02-15",
    approvedBy: "Giám đốc hành chính",
    approvalDate: "2026-02-20",
    method: "Nhà cung cấp thu hồi",
    estimatedValue: 5000,
    actualValue: 4500,
    status: "completed",
    disposalDate: "2026-03-01",
    certificate: "CERT-DIS-2026-001",
    department: "Khoa Chẩn đoán hình ảnh",
  },
  {
    id: "DIS-002",
    asset: "Monitor bệnh nhân GE",
    assetId: "AST-OLD-002",
    reason: "Công nghệ lỗi thời",
    requestedBy: "Quản lý Bio-Med",
    requestDate: "2026-03-01",
    approvedBy: null,
    approvalDate: null,
    method: "Tái chế rác thải điện tử",
    estimatedValue: 0,
    actualValue: null,
    status: "pending_approval",
    disposalDate: null,
    certificate: null,
    department: "ICU",
  },
  {
    id: "DIS-003",
    asset: "Bơm truyền dịch mẫu cũ",
    assetId: "AST-OLD-003",
    reason: "Chi phí sửa chữa không hiệu quả",
    requestedBy: "Kỹ sư dịch vụ",
    requestDate: "2026-02-28",
    approvedBy: "Trưởng khoa",
    approvalDate: "2026-03-02",
    method: "Thu cũ đổi mới",
    estimatedValue: 800,
    actualValue: null,
    status: "approved",
    disposalDate: null,
    certificate: null,
    department: "Khoa Ung bướu",
  },
  {
    id: "DIS-004",
    asset: "Máy ECG Nihon",
    assetId: "AST-OLD-004",
    reason: "Nguy cơ an toàn",
    requestedBy: "Quản lý rủi ro",
    requestDate: "2026-03-05",
    approvedBy: "Giám đốc hành chính",
    approvalDate: "2026-03-06",
    method: "Tiêu hủy",
    estimatedValue: 0,
    actualValue: 0,
    status: "in_progress",
    disposalDate: null,
    certificate: null,
    department: "Khoa Tim mạch",
  },
  {
    id: "DIS-005",
    asset: "Bộ đầu dò siêu âm",
    assetId: "AST-OLD-005",
    reason: "Hư hỏng",
    requestedBy: "Kỹ thuật viên",
    requestDate: "2026-01-20",
    approvedBy: "Quản lý Bio-Med",
    approvalDate: "2026-01-25",
    method: "Trả lại nhà cung cấp",
    estimatedValue: 2000,
    actualValue: 1800,
    status: "completed",
    disposalDate: "2026-02-10",
    certificate: "CERT-DIS-2026-002",
    department: "Khoa Sản phụ",
  },
  {
    id: "DIS-006",
    asset: "Máy sốc tim cũ",
    assetId: "AST-OLD-006",
    reason: "Không tuân thủ quy định",
    requestedBy: "Cán bộ tuân thủ",
    requestDate: "2026-03-07",
    approvedBy: null,
    approvalDate: null,
    method: "Tiêu hủy",
    estimatedValue: 0,
    actualValue: null,
    status: "pending_approval",
    disposalDate: null,
    certificate: null,
    department: "Khoa Cấp cứu",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  pending_approval: { label: "Chờ phê duyệt", variant: "outline", icon: Clock },
  approved: { label: "Đã phê duyệt", variant: "secondary", icon: FileCheck },
  in_progress: { label: "Đang thực hiện", variant: "secondary", icon: Clock },
  completed: { label: "Hoàn tất", variant: "default", icon: CheckCircle2 },
  rejected: { label: "Từ chối", variant: "destructive", icon: AlertTriangle },
}

const methodConfig: Record<string, string> = {
  "Nhà cung cấp thu hồi": "bg-green-100 text-green-800",
  "Tái chế rác thải điện tử": "bg-blue-100 text-blue-800",
  "Thu cũ đổi mới": "bg-purple-100 text-purple-800",
  "Tiêu hủy": "bg-red-100 text-red-800",
  "Trả lại nhà cung cấp": "bg-amber-100 text-amber-800",
  "Tặng/Điều chuyển": "bg-teal-100 text-teal-800",
}

const reasonConfig: Record<string, string> = {
  "Hết vòng đời": "text-muted-foreground",
  "Công nghệ lỗi thời": "text-muted-foreground",
  "Chi phí sửa chữa không hiệu quả": "text-amber-600",
  "Nguy cơ an toàn": "text-red-600",
  "Hư hỏng": "text-orange-600",
  "Không tuân thủ quy định": "text-red-600",
}

export default function DisposalPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredRecords = disposalRecords.filter((record) => {
    const matchesSearch =
      record.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.reason.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || record.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalRecovered = disposalRecords
    .filter((r) => r.status === "completed" && r.actualValue)
    .reduce((sum, r) => sum + (r.actualValue || 0), 0)

  const stats = {
    total: disposalRecords.length,
    pending: disposalRecords.filter((r) => r.status === "pending_approval").length,
    inProgress: disposalRecords.filter((r) => r.status === "approved" || r.status === "in_progress").length,
    completed: disposalRecords.filter((r) => r.status === "completed").length,
    totalRecovered,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Thanh lý tài sản</h1>
          <p className="text-muted-foreground">Quản lý quy trình thanh lý và ngừng sử dụng thiết bị</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Đề nghị thanh lý
        </Button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số đề nghị</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Chờ phê duyệt</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-600" />
              <span className="text-2xl font-bold text-amber-700">{stats.pending}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">Đang thực hiện</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-700">{stats.inProgress}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Hoàn tất</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-700">{stats.completed}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Giá trị thu hồi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">${stats.totalRecovered.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              Danh sách hồ sơ thanh lý
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm hồ sơ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="pending_approval">Chờ phê duyệt</SelectItem>
                  <SelectItem value="approved">Đã phê duyệt</SelectItem>
                  <SelectItem value="in_progress">Đang thực hiện</SelectItem>
                  <SelectItem value="completed">Hoàn tất</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã đề nghị</TableHead>
                <TableHead>Tài sản</TableHead>
                <TableHead>Lý do</TableHead>
                <TableHead>Người đề nghị</TableHead>
                <TableHead>Phương thức</TableHead>
                <TableHead>Giá trị ước tính</TableHead>
                <TableHead>Ngày thanh lý</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => {
                const status = statusConfig[record.status]
                const StatusIcon = status.icon
                return (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{record.asset}</div>
                        <div className="text-xs text-muted-foreground">{record.department}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm ${reasonConfig[record.reason] || ""}`}>
                        {record.reason}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm">{record.requestedBy}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(record.requestDate).toLocaleDateString("vi-VN")}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${methodConfig[record.method]}`}>
                        {record.method}
                      </span>
                    </TableCell>
                    <TableCell>
                      {record.estimatedValue > 0 ? (
                        <span className="font-medium">${record.estimatedValue.toLocaleString()}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {record.disposalDate ? (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                          {new Date(record.disposalDate).toLocaleDateString("vi-VN")}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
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
                          {record.status === "pending_approval" && (
                            <>
                              <DropdownMenuItem>Phê duyệt</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Từ chối</DropdownMenuItem>
                            </>
                          )}
                          {record.status === "approved" && (
                            <DropdownMenuItem>Bắt đầu thanh lý</DropdownMenuItem>
                          )}
                          {record.certificate && (
                            <DropdownMenuItem>Xem biên bản/chứng từ</DropdownMenuItem>
                          )}
                          <DropdownMenuItem>In biểu mẫu</DropdownMenuItem>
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