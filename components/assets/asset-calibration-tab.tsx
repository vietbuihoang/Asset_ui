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
import { Eye, Download, FileText } from "lucide-react"

const calibrationHistory = [
  {
    id: "CAL-2026-0234",
    date: "01/02/2026",
    nextDue: "01/02/2027",
    provider: "Trung tâm Đo lường ABC",
    certificate: "CC-2026-001234",
    result: "Đạt",
    deviation: "0.02%",
    status: "valid",
  },
  {
    id: "CAL-2025-0567",
    date: "01/02/2025",
    nextDue: "01/02/2026",
    provider: "Trung tâm Đo lường ABC",
    certificate: "CC-2025-000567",
    result: "Đạt",
    deviation: "0.03%",
    status: "expired",
  },
  {
    id: "CAL-2024-0123",
    date: "01/02/2024",
    nextDue: "01/02/2025",
    provider: "Trung tâm Đo lường ABC",
    certificate: "CC-2024-000123",
    result: "Đạt",
    deviation: "0.02%",
    status: "expired",
  },
]

export function AssetCalibrationTab() {
  return (
    <div className="space-y-6">
      {/* Current Status */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Trạng thái hiệu chuẩn</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-3 w-3 rounded-full bg-[#27AE60]" />
              <p className="text-lg font-bold text-[#27AE60]">Còn hiệu lực</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Hiệu chuẩn gần nhất</p>
            <p className="text-lg font-bold">01/02/2026</p>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Hiệu chuẩn tiếp theo</p>
            <p className="text-lg font-bold text-[#2F80ED]">01/02/2027</p>
          </CardContent>
        </Card>
      </div>

      {/* Current Certificate */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardHeader>
          <CardTitle className="text-base">Chứng chỉ hiện hành</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-[#F0FFF4] border border-[#27AE60]/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#27AE60]">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">Chứng chỉ hiệu chuẩn CC-2026-001234</p>
                <p className="text-sm text-muted-foreground">
                  Cấp ngày: 01/02/2026 | Hết hạn: 01/02/2027
                </p>
                <p className="text-sm text-muted-foreground">
                  Đơn vị: Trung tâm Đo lường ABC | Độ lệch: 0.02%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-[#27AE60] text-white">Còn hiệu lực</Badge>
              <Button variant="outline" size="sm" className="gap-2 border-[#DDE3EA]">
                <Download className="h-4 w-4" />
                Tải xuống
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calibration History */}
      <Card className="bg-white border-[#DDE3EA]">
        <CardHeader>
          <CardTitle className="text-base">Lịch sử hiệu chuẩn</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                <TableHead className="font-semibold">Mã hiệu chuẩn</TableHead>
                <TableHead className="font-semibold">Ngày thực hiện</TableHead>
                <TableHead className="font-semibold">Ngày hết hạn</TableHead>
                <TableHead className="font-semibold">Đơn vị thực hiện</TableHead>
                <TableHead className="font-semibold">Số chứng chỉ</TableHead>
                <TableHead className="font-semibold">Kết quả</TableHead>
                <TableHead className="font-semibold">Độ lệch</TableHead>
                <TableHead className="font-semibold">Trạng thái</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {calibrationHistory.map((record) => (
                <TableRow key={record.id} className="hover:bg-[#F5F7FA]">
                  <TableCell className="font-mono text-sm text-[#2F80ED]">{record.id}</TableCell>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.nextDue}</TableCell>
                  <TableCell>{record.provider}</TableCell>
                  <TableCell className="font-mono text-sm">{record.certificate}</TableCell>
                  <TableCell>
                    <Badge className="bg-[#27AE60] text-white">{record.result}</Badge>
                  </TableCell>
                  <TableCell>{record.deviation}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        record.status === "valid"
                          ? "bg-[#27AE60] text-white"
                          : "bg-[#718096] text-white"
                      }
                    >
                      {record.status === "valid" ? "Hiệu lực" : "Hết hạn"}
                    </Badge>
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
