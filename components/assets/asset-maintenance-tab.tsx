"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Eye, Download } from "lucide-react"

const maintenanceHistory = [
  {
    id: "PM-2026-0234",
    date: "15/02/2026",
    type: "PM",
    description: "Bảo trì phòng ngừa Q1/2026",
    technician: "KS. Trần Văn B",
    cost: "45,000,000",
    status: "completed",
    duration: "4 giờ",
  },
  {
    id: "PM-2025-0892",
    date: "15/11/2025",
    type: "PM",
    description: "Bảo trì phòng ngừa Q4/2025",
    technician: "KS. Trần Văn B",
    cost: "42,000,000",
    status: "completed",
    duration: "3.5 giờ",
  },
  {
    id: "CM-2025-0456",
    date: "10/12/2025",
    type: "CM",
    description: "Sửa chữa detector",
    technician: "Vendor GE",
    cost: "120,000,000",
    status: "completed",
    duration: "2 ngày",
  },
  {
    id: "PM-2025-0567",
    date: "15/08/2025",
    type: "PM",
    description: "Bảo trì phòng ngừa Q3/2025",
    technician: "KS. Trần Văn B",
    cost: "38,000,000",
    status: "completed",
    duration: "3 giờ",
  },
  {
    id: "PM-2025-0234",
    date: "15/05/2025",
    type: "PM",
    description: "Bảo trì phòng ngừa Q2/2025",
    technician: "KS. Nguyễn Văn C",
    cost: "40,000,000",
    status: "completed",
    duration: "4 giờ",
  },
]

export function AssetMaintenanceTab() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Tổng lần bảo trì</p>
            <p className="text-2xl font-bold text-[#2F80ED]">24</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">PM đúng hạn</p>
            <p className="text-2xl font-bold text-[#27AE60]">100%</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Sự cố (CM)</p>
            <p className="text-2xl font-bold text-[#EB5757]">2</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Chi phí năm nay</p>
            <p className="text-2xl font-bold text-[#F2994A]">450M</p>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance History Table */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Lịch sử bảo trì</CardTitle>
          <Button variant="outline" size="sm" className="gap-2 border-[#DDE3EA]">
            <Download className="h-4 w-4" />
            Xuất báo cáo
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                <TableHead className="font-semibold">Mã phiếu</TableHead>
                <TableHead className="font-semibold">Ngày</TableHead>
                <TableHead className="font-semibold">Loại</TableHead>
                <TableHead className="font-semibold">Mô tả</TableHead>
                <TableHead className="font-semibold">Kỹ thuật viên</TableHead>
                <TableHead className="font-semibold">Thời gian</TableHead>
                <TableHead className="font-semibold">Chi phí</TableHead>
                <TableHead className="font-semibold">Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {maintenanceHistory.map((record) => (
                <TableRow key={record.id} className="hover:bg-[#F5F7FA]">
                  <TableCell className="font-mono text-sm text-[#2F80ED]">{record.id}</TableCell>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        record.type === "PM"
                          ? "bg-[#2F80ED] text-white"
                          : "bg-[#EB5757] text-white"
                      }
                    >
                      {record.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{record.description}</TableCell>
                  <TableCell>{record.technician}</TableCell>
                  <TableCell>{record.duration}</TableCell>
                  <TableCell className="font-medium">{record.cost} VNĐ</TableCell>
                  <TableCell>
                    <Badge className="bg-[#27AE60] text-white">Hoàn thành</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
