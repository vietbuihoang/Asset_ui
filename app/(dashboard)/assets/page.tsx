"use client"

import { useState } from "react"
import { Download, Upload, Filter, Columns, Eye, MoreHorizontal, Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { AssetPreviewDrawer } from "@/components/assets/asset-preview-drawer"
import Link from "next/link"

const assets = [
  {
    id: "AST-001",
    code: "CT-ICU-001",
    name: "Máy CT Scanner 128 lát",
    category: "Chẩn đoán hình ảnh",
    model: "Revolution CT",
    serial: "CT2024001234",
    manufacturer: "GE Healthcare",
    department: "Khoa CĐHA",
    location: "Phòng CT - Tầng 1",
    responsible: "BS. Nguyễn Văn A",
    status: "active",
    healthScore: 95,
    lastMaintenance: "15/02/2026",
    nextMaintenance: "15/05/2026",
  },
  {
    id: "AST-002",
    code: "MRI-IMG-002",
    name: "Máy MRI 1.5T",
    category: "Chẩn đoán hình ảnh",
    model: "MAGNETOM Sola",
    serial: "MRI2023005678",
    manufacturer: "Siemens",
    department: "Khoa CĐHA",
    location: "Phòng MRI - Tầng 1",
    responsible: "BS. Trần Thị B",
    status: "active",
    healthScore: 88,
    lastMaintenance: "01/02/2026",
    nextMaintenance: "01/05/2026",
  },
  {
    id: "AST-003",
    code: "VENT-ICU-008",
    name: "Máy thở ICU",
    category: "Hồi sức cấp cứu",
    model: "Servo-u",
    serial: "VENT2024009876",
    manufacturer: "Getinge",
    department: "Khoa Hồi sức",
    location: "ICU - Giường 8",
    responsible: "BS. Lê Văn C",
    status: "maintenance",
    healthScore: 72,
    lastMaintenance: "20/02/2026",
    nextMaintenance: "08/03/2026",
  },
  {
    id: "AST-004",
    code: "US-OBS-003",
    name: "Máy siêu âm 4D",
    category: "Chẩn đoán hình ảnh",
    model: "Voluson E10",
    serial: "US2024003456",
    manufacturer: "GE Healthcare",
    department: "Khoa Sản",
    location: "Phòng SA - Tầng 3",
    responsible: "BS. Phạm Thị D",
    status: "active",
    healthScore: 91,
    lastMaintenance: "10/01/2026",
    nextMaintenance: "10/04/2026",
  },
  {
    id: "AST-005",
    code: "XR-ER-005",
    name: "Máy X-quang di động",
    category: "Chẩn đoán hình ảnh",
    model: "Mobilett Elara Max",
    serial: "XR2024007890",
    manufacturer: "Siemens",
    department: "Khoa Cấp cứu",
    location: "ER - Khu A",
    responsible: "BS. Hoàng Văn E",
    status: "active",
    healthScore: 85,
    lastMaintenance: "25/01/2026",
    nextMaintenance: "25/04/2026",
  },
  {
    id: "AST-006",
    code: "MON-ICU-042",
    name: "Monitor theo dõi bệnh nhân",
    category: "Hồi sức cấp cứu",
    model: "IntelliVue MX800",
    serial: "MON2024004567",
    manufacturer: "Philips",
    department: "Khoa Hồi sức",
    location: "ICU - Giường 12",
    responsible: "BS. Lê Văn C",
    status: "pending_installation",
    healthScore: 100,
    lastMaintenance: "-",
    nextMaintenance: "08/06/2026",
  },
  {
    id: "AST-007",
    code: "ECG-CCU-003",
    name: "Máy điện tim 12 kênh",
    category: "Tim mạch",
    model: "MAC 2000",
    serial: "ECG2023008765",
    manufacturer: "GE Healthcare",
    department: "Khoa Tim mạch",
    location: "CCU - Phòng 3",
    responsible: "BS. Nguyễn Thị F",
    status: "inactive",
    healthScore: 45,
    lastMaintenance: "05/12/2025",
    nextMaintenance: "-",
  },
  {
    id: "AST-008",
    code: "PUMP-ICU-018",
    name: "Bơm tiêm điện",
    category: "Hồi sức cấp cứu",
    model: "Alaris PK",
    serial: "PUMP2024001122",
    manufacturer: "BD",
    department: "Khoa Hồi sức",
    location: "ICU - Giường 5",
    responsible: "BS. Lê Văn C",
    status: "active",
    healthScore: 93,
    lastMaintenance: "28/02/2026",
    nextMaintenance: "28/05/2026",
  },
]

const statusLabels: Record<string, { label: string; color: string }> = {
  active: { label: "Đang sử dụng", color: "bg-[#27AE60] text-white" },
  maintenance: { label: "Đang bảo trì", color: "bg-[#F2994A] text-white" },
  pending_installation: { label: "Chờ lắp đặt", color: "bg-[#9B51E0] text-white" },
  pending_acceptance: { label: "Chờ nghiệm thu", color: "bg-[#2F80ED] text-white" },
  inactive: { label: "Ngừng sử dụng", color: "bg-[#EB5757] text-white" },
}

export default function AssetsPage() {
  const [selectedAsset, setSelectedAsset] = useState<typeof assets[0] | null>(null)
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-[#27AE60]"
    if (score >= 60) return "text-[#F2994A]"
    return "text-[#EB5757]"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Danh mục tài sản</h1>
          <p className="text-muted-foreground">Quản lý toàn bộ thiết bị y tế trong hệ thống</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 border-[#DDE3EA]">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline" className="gap-2 border-[#DDE3EA]">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
            <Plus className="h-4 w-4" />
            Thêm tài sản
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm mã, tên, serial..."
                className="pl-10 bg-[#F5F7FA] border-[#DDE3EA]"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[160px] border-[#DDE3EA]">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="active">Đang sử dụng</SelectItem>
                <SelectItem value="maintenance">Đang bảo trì</SelectItem>
                <SelectItem value="pending">Chờ xử lý</SelectItem>
                <SelectItem value="inactive">Ngừng sử dụng</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[160px] border-[#DDE3EA]">
                <SelectValue placeholder="Khoa phòng" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả khoa</SelectItem>
                <SelectItem value="icu">Khoa Hồi sức</SelectItem>
                <SelectItem value="img">Khoa CĐHA</SelectItem>
                <SelectItem value="surg">Khoa Ngoại</SelectItem>
                <SelectItem value="er">Khoa Cấp cứu</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[160px] border-[#DDE3EA]">
                <SelectValue placeholder="Nhóm thiết bị" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả nhóm</SelectItem>
                <SelectItem value="imaging">Chẩn đoán hình ảnh</SelectItem>
                <SelectItem value="icu">Hồi sức cấp cứu</SelectItem>
                <SelectItem value="lab">Xét nghiệm</SelectItem>
                <SelectItem value="surgical">Phẫu thuật</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2 border-[#DDE3EA]">
              <Filter className="h-4 w-4" />
              Bộ lọc nâng cao
            </Button>
            <Button variant="outline" className="gap-2 border-[#DDE3EA]">
              <Columns className="h-4 w-4" />
              Cột hiển thị
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedRows.length === assets.length}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedRows(assets.map((a) => a.id))
                      } else {
                        setSelectedRows([])
                      }
                    }}
                  />
                </TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Mã tài sản</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Tên tài sản</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Nhóm</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Model</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Serial</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Hãng</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Khoa</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Trạng thái</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">Sức khỏe</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">BT gần nhất</TableHead>
                <TableHead className="font-semibold text-[#1A202C]">BT tiếp theo</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => (
                <TableRow
                  key={asset.id}
                  className="hover:bg-[#F5F7FA] cursor-pointer"
                  onClick={() => setSelectedAsset(asset)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedRows.includes(asset.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedRows([...selectedRows, asset.id])
                        } else {
                          setSelectedRows(selectedRows.filter((id) => id !== asset.id))
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell className="font-mono text-sm font-medium text-[#2F80ED]">
                    <Link href={`/assets/${asset.id}`} className="hover:underline">
                      {asset.code}
                    </Link>
                  </TableCell>
                  <TableCell className="font-medium max-w-[200px] truncate">{asset.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{asset.category}</TableCell>
                  <TableCell className="text-sm">{asset.model}</TableCell>
                  <TableCell className="font-mono text-xs">{asset.serial}</TableCell>
                  <TableCell className="text-sm">{asset.manufacturer}</TableCell>
                  <TableCell className="text-sm">{asset.department}</TableCell>
                  <TableCell>
                    <Badge className={statusLabels[asset.status].color}>
                      {statusLabels[asset.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getHealthColor(asset.healthScore)}`}>
                      {asset.healthScore}%
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{asset.lastMaintenance}</TableCell>
                  <TableCell className="text-sm">{asset.nextMaintenance}</TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/assets/${asset.id}`}>Xem chi tiết</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>Tạo phiếu bảo trì</DropdownMenuItem>
                        <DropdownMenuItem>Điều chuyển</DropdownMenuItem>
                        <DropdownMenuItem>In mã QR</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-4 border-t border-[#DDE3EA]">
            <p className="text-sm text-muted-foreground">
              Hiển thị 1-8 của 2,847 tài sản
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                Trước
              </Button>
              <Button variant="outline" size="sm" className="bg-[#2F80ED] text-white hover:bg-[#2563EB]">
                1
              </Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <span className="text-muted-foreground">...</span>
              <Button variant="outline" size="sm">356</Button>
              <Button variant="outline" size="sm">
                Sau
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preview Drawer */}
      <AssetPreviewDrawer
        asset={selectedAsset}
        open={!!selectedAsset}
        onClose={() => setSelectedAsset(null)}
      />
    </div>
  )
}
