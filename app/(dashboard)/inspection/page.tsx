"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, Calendar, CheckCircle, AlertTriangle, ClipboardList, Plus, Eye } from "lucide-react"

const inspectionSchedule = [
  {
    id: "INS-2026-001",
    name: "Kiểm kê quý 1/2026",
    department: "Toàn bệnh viện",
    startDate: "15/03/2026",
    endDate: "30/03/2026",
    assignee: "P. VTYT",
    status: "scheduled",
    progress: 0,
  },
  {
    id: "INS-2026-002",
    name: "Kiểm tra an toàn bức xạ",
    department: "Khoa CĐHA",
    startDate: "10/03/2026",
    endDate: "12/03/2026",
    assignee: "TT ATBX",
    status: "in_progress",
    progress: 45,
  },
  {
    id: "INS-2025-012",
    name: "Kiểm kê quý 4/2025",
    department: "Toàn bệnh viện",
    startDate: "15/12/2025",
    endDate: "30/12/2025",
    assignee: "P. VTYT",
    status: "completed",
    progress: 100,
  },
]

const inspectionChecklist = [
  { item: "Kiểm tra tình trạng vật lý", status: "passed", notes: "Không có hư hỏng" },
  { item: "Kiểm tra hoạt động chức năng", status: "passed", notes: "Hoạt động bình thường" },
  { item: "Kiểm tra an toàn điện", status: "passed", notes: "Đạt tiêu chuẩn" },
  { item: "Kiểm tra nhãn mác, mã tài sản", status: "warning", notes: "Nhãn bị mờ, cần thay" },
  { item: "Kiểm tra tài liệu kèm theo", status: "passed", notes: "Đầy đủ" },
  { item: "Đánh giá tình trạng tổng thể", status: "passed", notes: "Tốt" },
]

const inspectionResults = [
  { assetCode: "CT-ICU-001", name: "Máy CT Scanner 128 lát", condition: "Tốt", score: 95, issues: 0 },
  { assetCode: "MRI-IMG-002", name: "Máy MRI 1.5T", condition: "Tốt", score: 88, issues: 1 },
  { assetCode: "US-OBS-003", name: "Máy siêu âm 4D", condition: "Tốt", score: 91, issues: 0 },
  { assetCode: "VENT-ICU-008", name: "Máy thở ICU", condition: "Trung bình", score: 72, issues: 2 },
  { assetCode: "XR-ER-005", name: "Máy X-quang di động", condition: "Tốt", score: 85, issues: 0 },
]

export default function InspectionPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Kiểm tra / Kiểm kê</h1>
          <p className="text-muted-foreground">Quản lý kiểm tra định kỳ và kiểm kê tài sản</p>
        </div>
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Plus className="h-4 w-4" />
          Tạo đợt kiểm tra
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#2F80ED]">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đã lên lịch</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#F2994A]">
                <Search className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đang thực hiện</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#27AE60]">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đã kiểm tra (năm nay)</p>
                <p className="text-2xl font-bold">2,456</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#EB5757]">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Có vấn đề</p>
                <p className="text-2xl font-bold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="schedule" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Lịch kiểm tra
          </TabsTrigger>
          <TabsTrigger value="checklist" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Checklist kiểm tra
          </TabsTrigger>
          <TabsTrigger value="results" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Kết quả
          </TabsTrigger>
          <TabsTrigger value="condition" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Đánh giá tình trạng
          </TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <Card className="bg-white border-[#DDE3EA]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Mã</TableHead>
                    <TableHead className="font-semibold">Tên đợt kiểm tra</TableHead>
                    <TableHead className="font-semibold">Phạm vi</TableHead>
                    <TableHead className="font-semibold">Thời gian</TableHead>
                    <TableHead className="font-semibold">Phụ trách</TableHead>
                    <TableHead className="font-semibold">Tiến độ</TableHead>
                    <TableHead className="font-semibold">Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inspectionSchedule.map((item) => (
                    <TableRow key={item.id} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.id}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.department}</TableCell>
                      <TableCell>{item.startDate} - {item.endDate}</TableCell>
                      <TableCell>{item.assignee}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={item.progress} className="w-16 h-2 [&>div]:bg-[#27AE60]" />
                          <span className="text-xs">{item.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "completed"
                              ? "bg-[#27AE60] text-white"
                              : item.status === "in_progress"
                              ? "bg-[#F2994A] text-white"
                              : "bg-[#2F80ED] text-white"
                          }
                        >
                          {item.status === "completed"
                            ? "Hoàn thành"
                            : item.status === "in_progress"
                            ? "Đang thực hiện"
                            : "Đã lên lịch"}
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
        </TabsContent>

        <TabsContent value="checklist">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Checklist kiểm tra thiết bị</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {inspectionChecklist.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      item.status === "passed"
                        ? "bg-[#F0FFF4]"
                        : item.status === "warning"
                        ? "bg-[#FFF7ED]"
                        : "bg-[#FEF2F2]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.status === "passed" ? (
                        <CheckCircle className="h-5 w-5 text-[#27AE60]" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-[#F2994A]" />
                      )}
                      <div>
                        <span className="font-medium">{item.item}</span>
                        <p className="text-xs text-muted-foreground">{item.notes}</p>
                      </div>
                    </div>
                    <Badge
                      className={
                        item.status === "passed"
                          ? "bg-[#27AE60] text-white"
                          : "bg-[#F2994A] text-white"
                      }
                    >
                      {item.status === "passed" ? "Đạt" : "Cần xử lý"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Kết quả kiểm tra</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Mã tài sản</TableHead>
                    <TableHead className="font-semibold">Tên thiết bị</TableHead>
                    <TableHead className="font-semibold">Tình trạng</TableHead>
                    <TableHead className="font-semibold">Điểm</TableHead>
                    <TableHead className="font-semibold">Vấn đề</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inspectionResults.map((item) => (
                    <TableRow key={item.assetCode} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.assetCode}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.condition === "Tốt"
                              ? "bg-[#27AE60] text-white"
                              : "bg-[#F2994A] text-white"
                          }
                        >
                          {item.condition}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`font-bold ${
                            item.score >= 80
                              ? "text-[#27AE60]"
                              : item.score >= 60
                              ? "text-[#F2994A]"
                              : "text-[#EB5757]"
                          }`}
                        >
                          {item.score}%
                        </span>
                      </TableCell>
                      <TableCell>
                        {item.issues > 0 ? (
                          <Badge className="bg-[#EB5757] text-white">{item.issues} vấn đề</Badge>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="condition">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Đánh giá tình trạng tổng thể</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-[#F0FFF4] text-center">
                  <p className="text-3xl font-bold text-[#27AE60]">2,234</p>
                  <p className="text-sm text-muted-foreground">Tình trạng tốt</p>
                  <p className="text-xs text-muted-foreground">78.5%</p>
                </div>
                <div className="p-4 rounded-lg bg-[#FFF7ED] text-center">
                  <p className="text-3xl font-bold text-[#F2994A]">489</p>
                  <p className="text-sm text-muted-foreground">Cần theo dõi</p>
                  <p className="text-xs text-muted-foreground">17.2%</p>
                </div>
                <div className="p-4 rounded-lg bg-[#FEF2F2] text-center">
                  <p className="text-3xl font-bold text-[#EB5757]">124</p>
                  <p className="text-sm text-muted-foreground">Cần xử lý</p>
                  <p className="text-xs text-muted-foreground">4.3%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
