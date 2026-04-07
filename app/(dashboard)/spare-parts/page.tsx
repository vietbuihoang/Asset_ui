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
import { Search, Plus, MoreHorizontal, Package, AlertTriangle, CheckCircle2, TrendingDown, Truck, DollarSign } from "lucide-react"

const spareParts = [
  {
    id: "SP-001",
    partNumber: "SIE-MRI-COIL-H1",
    name: "Cuộn đầu MRI",
    category: "Chẩn đoán hình ảnh",
    manufacturer: "Siemens",
    compatibleAssets: ["Máy MRI Siemens"],
    quantity: 2,
    minStock: 1,
    maxStock: 3,
    location: "Kho A-1",
    unitCost: 15000,
    status: "in_stock",
    lastRestock: "2025-11-15",
  },
  {
    id: "SP-002",
    partNumber: "GE-CT-TUBE-X100",
    name: "Bóng phát tia X CT",
    category: "Chẩn đoán hình ảnh",
    manufacturer: "GE Healthcare",
    compatibleAssets: ["Máy CT Scanner GE"],
    quantity: 0,
    minStock: 1,
    maxStock: 2,
    location: "Kho A-2",
    unitCost: 45000,
    status: "out_of_stock",
    lastRestock: "2024-06-20",
  },
  {
    id: "SP-003",
    partNumber: "DRA-VENT-FLOW-S1",
    name: "Cảm biến lưu lượng máy thở",
    category: "Hô hấp",
    manufacturer: "Drager",
    compatibleAssets: ["Máy thở Drager V500", "Máy thở Drager V300"],
    quantity: 5,
    minStock: 3,
    maxStock: 10,
    location: "Kho B-1",
    unitCost: 850,
    status: "in_stock",
    lastRestock: "2026-01-10",
  },
  {
    id: "SP-004",
    partNumber: "PHI-MON-DISP-12",
    name: "Màn hình monitor 12 inch",
    category: "Theo dõi bệnh nhân",
    manufacturer: "Philips",
    compatibleAssets: ["Monitor bệnh nhân MX800"],
    quantity: 2,
    minStock: 2,
    maxStock: 5,
    location: "Kho B-3",
    unitCost: 2500,
    status: "low_stock",
    lastRestock: "2025-09-05",
  },
  {
    id: "SP-005",
    partNumber: "BBR-PUMP-BAT-L1",
    name: "Pin bơm truyền dịch",
    category: "Truyền dịch",
    manufacturer: "B.Braun",
    compatibleAssets: ["Bơm truyền dịch B.Braun"],
    quantity: 15,
    minStock: 5,
    maxStock: 20,
    location: "Kho C-1",
    unitCost: 150,
    status: "in_stock",
    lastRestock: "2026-02-20",
  },
  {
    id: "SP-006",
    partNumber: "ZOLL-DEF-PAD-A1",
    name: "Miếng dán máy sốc tim người lớn",
    category: "Cấp cứu",
    manufacturer: "Zoll",
    compatibleAssets: ["Máy sốc tim Zoll R Series"],
    quantity: 50,
    minStock: 20,
    maxStock: 100,
    location: "Kho D-1",
    unitCost: 45,
    status: "in_stock",
    lastRestock: "2026-03-01",
  },
  {
    id: "SP-007",
    partNumber: "CAN-XRAY-DET-P1",
    name: "Tấm nhận ảnh X-Quang",
    category: "Chẩn đoán hình ảnh",
    manufacturer: "Canon",
    compatibleAssets: ["Máy X-Quang Canon"],
    quantity: 1,
    minStock: 1,
    maxStock: 2,
    location: "Kho A-3",
    unitCost: 28000,
    status: "low_stock",
    lastRestock: "2025-07-15",
  },
  {
    id: "SP-008",
    partNumber: "PHI-US-PROBE-C5",
    name: "Đầu dò siêu âm convex",
    category: "Chẩn đoán hình ảnh",
    manufacturer: "Philips",
    compatibleAssets: ["Máy siêu âm Philips EPIQ"],
    quantity: 3,
    minStock: 2,
    maxStock: 5,
    location: "Kho A-4",
    unitCost: 8500,
    status: "in_stock",
    lastRestock: "2025-12-10",
  },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle2 }> = {
  in_stock: { label: "Còn hàng", variant: "default", icon: CheckCircle2 },
  low_stock: { label: "Sắp hết hàng", variant: "secondary", icon: TrendingDown },
  out_of_stock: { label: "Hết hàng", variant: "destructive", icon: AlertTriangle },
  on_order: { label: "Đang đặt hàng", variant: "outline", icon: Truck },
}

const categoryColors: Record<string, string> = {
  "Chẩn đoán hình ảnh": "bg-purple-100 text-purple-800",
  "Hô hấp": "bg-blue-100 text-blue-800",
  "Theo dõi bệnh nhân": "bg-green-100 text-green-800",
  "Truyền dịch": "bg-amber-100 text-amber-800",
  "Cấp cứu": "bg-red-100 text-red-800",
}

export default function SparePartsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filteredParts = spareParts.filter((part) => {
    const matchesSearch =
      part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      part.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      part.manufacturer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || part.status === statusFilter
    const matchesCategory = categoryFilter === "all" || part.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
  })

  const totalValue = spareParts.reduce((sum, part) => sum + part.quantity * part.unitCost, 0)
  const stats = {
    total: spareParts.length,
    inStock: spareParts.filter((p) => p.status === "in_stock").length,
    lowStock: spareParts.filter((p) => p.status === "low_stock").length,
    outOfStock: spareParts.filter((p) => p.status === "out_of_stock").length,
    totalValue,
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Kho phụ tùng</h1>
          <p className="text-muted-foreground">Quản lý tồn kho phụ tùng và vật tư tiêu hao</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Truck className="h-4 w-4" />
            Tạo đơn đặt hàng
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Thêm phụ tùng
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng số phụ tùng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Còn hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-700">{stats.inStock}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-600">Sắp hết hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-amber-600" />
              <span className="text-2xl font-bold text-amber-700">{stats.lowStock}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Hết hàng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-700">{stats.outOfStock}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Giá trị tồn kho</CardTitle>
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
              <Package className="h-5 w-5" />
              Danh mục phụ tùng
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm phụ tùng..."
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
                  <SelectItem value="in_stock">Còn hàng</SelectItem>
                  <SelectItem value="low_stock">Sắp hết hàng</SelectItem>
                  <SelectItem value="out_of_stock">Hết hàng</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  <SelectItem value="Chẩn đoán hình ảnh">Chẩn đoán hình ảnh</SelectItem>
                  <SelectItem value="Hô hấp">Hô hấp</SelectItem>
                  <SelectItem value="Theo dõi bệnh nhân">Theo dõi bệnh nhân</SelectItem>
                  <SelectItem value="Truyền dịch">Truyền dịch</SelectItem>
                  <SelectItem value="Cấp cứu">Cấp cứu</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã phụ tùng</TableHead>
                <TableHead>Tên phụ tùng</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Hãng sản xuất</TableHead>
                <TableHead>Vị trí</TableHead>
                <TableHead>Mức tồn kho</TableHead>
                <TableHead>Đơn giá</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredParts.map((part) => {
                const status = statusConfig[part.status]
                const StatusIcon = status.icon
                const stockPercentage = (part.quantity / part.maxStock) * 100
                return (
                  <TableRow key={part.id}>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium">{part.partNumber}</code>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{part.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${categoryColors[part.category]}`}>
                        {part.category}
                      </span>
                    </TableCell>
                    <TableCell>{part.manufacturer}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{part.location}</code>
                    </TableCell>
                    <TableCell>
                      <div className="flex min-w-[120px] items-center gap-2">
                        <Progress
                          value={stockPercentage}
                          className="h-2 flex-1"
                        />
                        <span className="w-16 text-xs text-muted-foreground">
                          {part.quantity}/{part.maxStock}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">${part.unitCost.toLocaleString()}</span>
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
                          <DropdownMenuItem>Điều chỉnh tồn kho</DropdownMenuItem>
                          <DropdownMenuItem>Đặt mua thêm</DropdownMenuItem>
                          <DropdownMenuItem>Xem lịch sử</DropdownMenuItem>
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