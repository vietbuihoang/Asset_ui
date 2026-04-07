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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, Users, FileText, CheckCircle, Plus, Eye } from "lucide-react"

const trainingSchedule = [
  {
    id: "TR-2026-001",
    asset: "Máy siêu âm nhi khoa",
    assetCode: "US-PED-008",
    date: "10/03/2026",
    duration: "2 ngày",
    trainer: "Chuyên gia GE",
    participants: 8,
    status: "scheduled",
  },
  {
    id: "TR-2026-002",
    asset: "Monitor theo dõi bệnh nhân",
    assetCode: "MON-ICU-042",
    date: "15/03/2026",
    duration: "1 ngày",
    trainer: "KS. Trần Văn B",
    participants: 12,
    status: "scheduled",
  },
  {
    id: "TR-2026-003",
    asset: "Máy thở phẫu thuật",
    assetCode: "VENT-OR-015",
    date: "05/03/2026",
    duration: "3 ngày",
    trainer: "Vendor Getinge",
    participants: 6,
    status: "in_progress",
  },
]

const trainees = [
  { name: "Nguyễn Thị A", role: "Điều dưỡng", department: "Khoa Hồi sức", status: "certified", score: 95 },
  { name: "Trần Văn B", role: "Kỹ thuật viên", department: "Khoa CĐHA", status: "certified", score: 88 },
  { name: "Lê Thị C", role: "Bác sĩ", department: "Khoa Nhi", status: "in_training", score: null },
  { name: "Phạm Văn D", role: "Điều dưỡng", department: "Khoa Sản", status: "certified", score: 92 },
  { name: "Hoàng Thị E", role: "Kỹ thuật viên", department: "Khoa Tim mạch", status: "pending", score: null },
]

const competencyChecklist = [
  { skill: "Khởi động và tắt máy an toàn", required: true, status: "passed" },
  { skill: "Vận hành các chế độ cơ bản", required: true, status: "passed" },
  { skill: "Xử lý alarm/cảnh báo", required: true, status: "passed" },
  { skill: "Bảo trì hàng ngày", required: true, status: "pending" },
  { skill: "Xử lý sự cố đơn giản", required: false, status: "pending" },
  { skill: "Vệ sinh và khử trùng", required: true, status: "passed" },
]

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Quản lý đào tạo</h1>
          <p className="text-muted-foreground">Theo dõi đào tạo sử dụng thiết bị y tế</p>
        </div>
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Plus className="h-4 w-4" />
          Tạo lịch đào tạo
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
                <p className="text-xs text-muted-foreground">Lịch đào tạo</p>
                <p className="text-2xl font-bold">6</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#F2994A]">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đang đào tạo</p>
                <p className="text-2xl font-bold">18</p>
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
                <p className="text-xs text-muted-foreground">Đã cấp chứng nhận</p>
                <p className="text-2xl font-bold">156</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#9B51E0]">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">SOP/Tài liệu</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="schedule" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Lịch đào tạo
          </TabsTrigger>
          <TabsTrigger value="trainees" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Danh sách học viên
          </TabsTrigger>
          <TabsTrigger value="competency" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Checklist năng lực
          </TabsTrigger>
          <TabsTrigger value="documents" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Tài liệu SOP
          </TabsTrigger>
        </TabsList>

        <TabsContent value="schedule">
          <Card className="bg-white border-[#DDE3EA]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Mã</TableHead>
                    <TableHead className="font-semibold">Thiết bị</TableHead>
                    <TableHead className="font-semibold">Ngày đào tạo</TableHead>
                    <TableHead className="font-semibold">Thời lượng</TableHead>
                    <TableHead className="font-semibold">Giảng viên</TableHead>
                    <TableHead className="font-semibold">Học viên</TableHead>
                    <TableHead className="font-semibold">Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainingSchedule.map((item) => (
                    <TableRow key={item.id} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.asset}</p>
                          <p className="text-xs text-muted-foreground font-mono">{item.assetCode}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.duration}</TableCell>
                      <TableCell>{item.trainer}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{item.participants}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "scheduled"
                              ? "bg-[#2F80ED] text-white"
                              : "bg-[#F2994A] text-white"
                          }
                        >
                          {item.status === "scheduled" ? "Đã lên lịch" : "Đang thực hiện"}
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

        <TabsContent value="trainees">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Danh sách học viên</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trainees.map((trainee, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-[#F5F7FA]">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-[#2F80ED] text-white">
                          {trainee.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{trainee.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {trainee.role} - {trainee.department}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {trainee.score && (
                        <span className="text-lg font-bold text-[#27AE60]">{trainee.score}%</span>
                      )}
                      <Badge
                        className={
                          trainee.status === "certified"
                            ? "bg-[#27AE60] text-white"
                            : trainee.status === "in_training"
                            ? "bg-[#F2994A] text-white"
                            : "bg-[#718096] text-white"
                        }
                      >
                        {trainee.status === "certified"
                          ? "Đã cấp CN"
                          : trainee.status === "in_training"
                          ? "Đang học"
                          : "Chờ đăng ký"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competency">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Checklist năng lực vận hành</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {competencyChecklist.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      item.status === "passed" ? "bg-[#F0FFF4]" : "bg-[#FFF7ED]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle
                        className={`h-5 w-5 ${
                          item.status === "passed" ? "text-[#27AE60]" : "text-[#F2994A]"
                        }`}
                      />
                      <span>{item.skill}</span>
                      {item.required && (
                        <Badge variant="outline" className="text-xs border-[#EB5757] text-[#EB5757]">
                          Bắt buộc
                        </Badge>
                      )}
                    </div>
                    <Badge
                      className={
                        item.status === "passed"
                          ? "bg-[#27AE60] text-white"
                          : "bg-[#F2994A] text-white"
                      }
                    >
                      {item.status === "passed" ? "Đạt" : "Chưa đạt"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Tài liệu SOP & Hướng dẫn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  "SOP-001: Quy trình vận hành máy CT Scanner",
                  "SOP-002: Quy trình vệ sinh thiết bị hàng ngày",
                  "SOP-003: Quy trình xử lý sự cố cơ bản",
                  "HD-001: Hướng dẫn sử dụng Monitor đa thông số",
                  "HD-002: Hướng dẫn bảo quản thiết bị",
                ].map((doc) => (
                  <div key={doc} className="flex items-center justify-between p-3 rounded-lg bg-[#F5F7FA]">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#2F80ED]" />
                      <span>{doc}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      Xem
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
