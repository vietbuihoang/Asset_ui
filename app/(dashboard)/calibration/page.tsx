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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, MoreHorizontal, Gauge, Calendar, CheckCircle2, AlertCircle, Clock, FileText } from "lucide-react"

const calibrationRecords = [
  {
    id: "CAL-001",
    asset: "Monitor bệnh nhân Philips",
    assetId: "AST-010",
    calibrationType: "Hiệu chuẩn toàn phần",
    lastCalibration: "2025-09-15",
    nextDue: "2026-03-15",
    calibratedBy: "Bio-Med Solutions",
    certificateNo: "CERT-2025-0915-001",
    status: "due_soon",
    result: "passed",
    department: "ICU",
    tolerance: "±2%",
  },
  {
    id: "CAL-002",
    asset: "Bơm truyền dịch B.Braun",
    assetId: "AST-007",
    calibrationType: "Xác minh lưu lượng",
    lastCalibration: "2025-12-10",
    nextDue: "2026-06-10",
    calibratedBy: "Đội kỹ thuật nội bộ",
    certificateNo: "CERT-2025-1210-002",
    status: "valid",
    result: "passed",
    department: "Khoa Ung bướu",
    tolerance: "±5%",
  },
  {
    id: "CAL-003",
    asset: "Máy đo huyết áp",
    assetId: "AST-011",
    calibrationType: "Hiệu chuẩn áp suất",
    lastCalibration: "2025-06-20",
    nextDue: "2026-06-20",
    calibratedBy: "MedTech Services",
    certificateNo: "CERT-2025-0620-003",
    status: "valid",
    result: "passed",
    department: "Khoa Tim mạch",
    tolerance: "±3 mmHg",
  },
  {
    id: "CAL-004",
    asset: "Nhiệt kế điện tử",
    assetId: "AST-012",
    calibrationType: "Xác minh nhiệt độ",
    lastCalibration: "2025-01-05",
    nextDue: "2026-01-05",
    calibratedBy: "Đội kỹ thuật nội bộ",
    certificateNo: "CERT-2025-0105-004",
    status: "overdue",
    result: "passed",
    department: "Khoa Nội trú",
    tolerance: "±0.1°C",
  },
  {
    id: "CAL-005",
    asset: "Máy thở Drager",
    assetId: "AST-003",
    calibrationType: "Thể tích và áp suất",
    lastCalibration: "2026-02-28",
    nextDue: "2026-08-28",
    calibratedBy: "Dịch vụ Drager",
    certificateNo: "CERT-2026-0228-005",
    status: "valid",
    result: "passed",
    department: "ICU",
    tolerance: "±10%",
  },
  {
    id: "CAL-006",
    asset: "Máy sốc tim Zoll",
    assetId: "AST-006",
    calibrationType: "Năng lượng đầu ra",
    lastCalibration: "2025-11-15",
    nextDue: "2026-05-15",
    calibratedBy: "Dịch vụ Zoll",
    certificateNo: "CERT-2025-1115-006",
    status: "valid",
    result: "passed",
    department: "Khoa Cấp cứu",
    tolerance: "±15%",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  valid: { label: "Còn hiệu lực", variant: "default" },
  due_soon: { label: "Sắp đến hạn", variant: "secondary" },
  overdue: { label: "Quá hạn", variant: "destructive" },
  in_progress: { label: "Đang thực hiện", variant: "outline" },
}

const resultConfig: Record<string, { label: string; color: string }> = {
  passed: { label: "Đạt", color: "text-green-600" },
  failed: { label: "Không đạt", color: "text-red-600" },
  conditional: { label: "Đạt có điều kiện", color: "text-amber-600" },
}

export default function CalibrationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredRecords = calibrationRecords.filter((record) => {
    const matchesSearch =
      record.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.certificateNo.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || record.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: calibrationRecords.length,
    valid: calibrationRecords.filter((r) => r.status === "valid").length,
    dueSoon: calibrationRecords.filter((r) => r.status === "due_soon").length,
    overdue: calibrationRecords.filter((r) => r.status === "overdue").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Quản lý hiệu chuẩn</h1>
          <p className="text-muted-foreground">Theo dõi và quản lý lịch hiệu chuẩn thiết bị</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Ghi nhận hiệu chuẩn
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số hiệu chuẩn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Còn hiệu lực</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-700">{stats.valid}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Sắp đến hạn (30 ngày)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-600" />
              <span className="text-2xl font-bold text-amber-700">{stats.dueSoon}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Quá hạn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-700">{stats.overdue}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">Tất cả hồ sơ</TabsTrigger>
          <TabsTrigger value="schedule">Lịch hiệu chuẩn</TabsTrigger>
          <TabsTrigger value="certificates">Chứng nhận</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="h-5 w-5" />
                  Hồ sơ hiệu chuẩn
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
                    <SelectTrigger className="w-36">
                      <SelectValue placeholder="Trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả</SelectItem>
                      <SelectItem value="valid">Còn hiệu lực</SelectItem>
                      <SelectItem value="due_soon">Sắp đến hạn</SelectItem>
                      <SelectItem value="overdue">Quá hạn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mã hiệu chuẩn</TableHead>
                    <TableHead>Tài sản</TableHead>
                    <TableHead>Loại hiệu chuẩn</TableHead>
                    <TableHead>Dung sai</TableHead>
                    <TableHead>Lần hiệu chuẩn gần nhất</TableHead>
                    <TableHead>Ngày đến hạn tiếp theo</TableHead>
                    <TableHead>Đơn vị thực hiện</TableHead>
                    <TableHead>Kết quả</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => {
                    const status = statusConfig[record.status]
                    const result = resultConfig[record.result]
                    return (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{record.asset}</div>
                            <div className="text-xs text-muted-foreground">{record.department}</div>
                          </div>
                        </TableCell>
                        <TableCell>{record.calibrationType}</TableCell>
                        <TableCell>
                          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{record.tolerance}</code>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                            {new Date(record.lastCalibration).toLocaleDateString("vi-VN")}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                            {new Date(record.nextDue).toLocaleDateString("vi-VN")}
                          </div>
                        </TableCell>
                        <TableCell>{record.calibratedBy}</TableCell>
                        <TableCell>
                          <span className={`font-medium ${result.color}`}>{result.label}</span>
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
                              <DropdownMenuItem>Xem chứng nhận</DropdownMenuItem>
                              <DropdownMenuItem>Lập lịch hiệu chuẩn</DropdownMenuItem>
                              <DropdownMenuItem>Tải báo cáo</DropdownMenuItem>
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
        </TabsContent>

        <TabsContent value="schedule" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Lịch hiệu chuẩn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12 text-muted-foreground">
                <div className="text-center">
                  <Calendar className="mx-auto mb-4 h-12 w-12" />
                  <p>Chế độ xem lịch sẽ sớm được cập nhật</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificates" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Chứng nhận hiệu chuẩn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {calibrationRecords.map((record) => (
                  <Card key={record.id} className="cursor-pointer transition-colors hover:border-primary">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">{record.certificateNo}</p>
                          <p className="truncate text-sm text-muted-foreground">{record.asset}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Ngày cấp: {new Date(record.lastCalibration).toLocaleDateString("vi-VN")}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}