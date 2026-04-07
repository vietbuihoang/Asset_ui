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
import { Search, Plus, MoreHorizontal, FileSignature, Calendar, Building2, DollarSign, CheckCircle2, AlertCircle, Clock } from "lucide-react"

const contracts = [
  {
    id: "CON-001",
    name: "Hợp đồng dịch vụ máy MRI",
    vendor: "Siemens Healthineers",
    type: "Dịch vụ toàn diện",
    assets: ["Máy MRI Siemens"],
    assetCount: 1,
    startDate: "2025-01-01",
    endDate: "2027-12-31",
    value: 125000,
    status: "active",
    coverage: "24/7",
    responseTime: "4 giờ",
    contactPerson: "Michael Weber",
    contactEmail: "m.weber@siemens.com",
  },
  {
    id: "CON-002",
    name: "Hợp đồng bảo trì máy CT Scanner",
    vendor: "GE Healthcare",
    type: "Chỉ bảo trì định kỳ",
    assets: ["Máy CT Scanner GE", "Máy X-Quang GE"],
    assetCount: 2,
    startDate: "2025-03-01",
    endDate: "2026-02-28",
    value: 85000,
    status: "expiring_soon",
    coverage: "Giờ hành chính",
    responseTime: "8 giờ",
    contactPerson: "Sarah Mitchell",
    contactEmail: "s.mitchell@gehealthcare.com",
  },
  {
    id: "CON-003",
    name: "Hợp đồng bảo trì hệ thống máy thở",
    vendor: "Drager Medical",
    type: "Dịch vụ toàn diện",
    assets: ["Máy thở Drager V500", "Máy thở Drager V300"],
    assetCount: 15,
    startDate: "2024-06-01",
    endDate: "2026-05-31",
    value: 95000,
    status: "active",
    coverage: "24/7",
    responseTime: "2 giờ",
    contactPerson: "Thomas Müller",
    contactEmail: "t.muller@drager.com",
  },
  {
    id: "CON-004",
    name: "Hợp đồng dịch vụ thiết bị siêu âm",
    vendor: "Philips Healthcare",
    type: "Phụ tùng và nhân công",
    assets: ["Máy siêu âm Philips EPIQ"],
    assetCount: 3,
    startDate: "2024-01-01",
    endDate: "2025-12-31",
    value: 45000,
    status: "expired",
    coverage: "Giờ hành chính",
    responseTime: "24 giờ",
    contactPerson: "Anna van Dijk",
    contactEmail: "a.vandijk@philips.com",
  },
  {
    id: "CON-005",
    name: "Hợp đồng bảo trì monitor bệnh nhân",
    vendor: "Philips Healthcare",
    type: "Chỉ bảo trì định kỳ",
    assets: ["Monitor bệnh nhân MX800"],
    assetCount: 50,
    startDate: "2025-07-01",
    endDate: "2028-06-30",
    value: 120000,
    status: "active",
    coverage: "Giờ hành chính",
    responseTime: "8 giờ",
    contactPerson: "Anna van Dijk",
    contactEmail: "a.vandijk@philips.com",
  },
  {
    id: "CON-006",
    name: "Gói dịch vụ máy sốc tim",
    vendor: "Zoll Medical",
    type: "Dịch vụ toàn diện",
    assets: ["Máy sốc tim Zoll R Series"],
    assetCount: 8,
    startDate: "2025-04-01",
    endDate: "2027-03-31",
    value: 35000,
    status: "pending",
    coverage: "24/7",
    responseTime: "4 giờ",
    contactPerson: "David Brown",
    contactEmail: "d.brown@zoll.com",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  active: { label: "Đang hiệu lực", variant: "default", icon: CheckCircle2 },
  expiring_soon: { label: "Sắp hết hạn", variant: "secondary", icon: Clock },
  expired: { label: "Đã hết hạn", variant: "destructive", icon: AlertCircle },
  pending: { label: "Chờ xử lý", variant: "outline", icon: Clock },
}

const typeConfig: Record<string, string> = {
  "Dịch vụ toàn diện": "bg-green-100 text-green-800",
  "Chỉ bảo trì định kỳ": "bg-blue-100 text-blue-800",
  "Phụ tùng và nhân công": "bg-purple-100 text-purple-800",
}

export default function ContractsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.vendor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || contract.status === statusFilter
    const matchesType = typeFilter === "all" || contract.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const totalValue = contracts.filter((c) => c.status === "active").reduce((sum, c) => sum + c.value, 0)
  const stats = {
    total: contracts.length,
    active: contracts.filter((c) => c.status === "active").length,
    expiringSoon: contracts.filter((c) => c.status === "expiring_soon").length,
    totalValue,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Hợp đồng dịch vụ</h1>
          <p className="text-muted-foreground">Quản lý hợp đồng nhà cung cấp và thỏa thuận dịch vụ</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Thêm hợp đồng
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số hợp đồng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <FileSignature className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Đang hiệu lực</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-700">{stats.active}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Sắp hết hạn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-600" />
              <span className="text-2xl font-bold text-amber-700">{stats.expiringSoon}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Giá trị hợp đồng hiệu lực</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileSignature className="h-5 w-5" />
              Danh sách hợp đồng
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm hợp đồng..."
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
                  <SelectItem value="active">Đang hiệu lực</SelectItem>
                  <SelectItem value="expiring_soon">Sắp hết hạn</SelectItem>
                  <SelectItem value="expired">Đã hết hạn</SelectItem>
                  <SelectItem value="pending">Chờ xử lý</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Loại hợp đồng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả loại</SelectItem>
                  <SelectItem value="Dịch vụ toàn diện">Dịch vụ toàn diện</SelectItem>
                  <SelectItem value="Chỉ bảo trì định kỳ">Chỉ bảo trì định kỳ</SelectItem>
                  <SelectItem value="Phụ tùng và nhân công">Phụ tùng và nhân công</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã hợp đồng</TableHead>
                <TableHead>Tên hợp đồng</TableHead>
                <TableHead>Nhà cung cấp</TableHead>
                <TableHead>Loại</TableHead>
                <TableHead>Tài sản</TableHead>
                <TableHead>Thời hạn</TableHead>
                <TableHead>Giá trị</TableHead>
                <TableHead>Thời gian phản hồi</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredContracts.map((contract) => {
                const status = statusConfig[contract.status]
                const StatusIcon = status.icon
                return (
                  <TableRow key={contract.id}>
                    <TableCell className="font-medium">{contract.id}</TableCell>
                    <TableCell>
                      <span className="font-medium">{contract.name}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        {contract.vendor}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${typeConfig[contract.type]}`}>
                        {contract.type}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {contract.assetCount} tài sản
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>
                          {new Date(contract.startDate).toLocaleDateString("vi-VN")} - {new Date(contract.endDate).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">${contract.value.toLocaleString()}</span>
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{contract.responseTime}</code>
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
                          <DropdownMenuItem>Xem tài sản liên quan</DropdownMenuItem>
                          <DropdownMenuItem>Tải xuống hợp đồng</DropdownMenuItem>
                          <DropdownMenuItem>Gia hạn hợp đồng</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Chấm dứt hợp đồng</DropdownMenuItem>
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