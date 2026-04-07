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
import { Eye, FileText, CheckCircle, Clock, AlertCircle, Plus } from "lucide-react"

const pendingInstallations = [
  {
    code: "MON-ICU-042",
    name: "Monitor theo dõi bệnh nhân",
    department: "Khoa Hồi sức",
    location: "ICU - Giường 12",
    receivedDate: "01/03/2026",
    scheduledDate: "10/03/2026",
    assignee: "KS. Trần Văn B",
    status: "scheduled",
    progress: 0,
  },
  {
    code: "VENT-OR-015",
    name: "Máy thở phẫu thuật",
    department: "Khoa Phẫu thuật",
    location: "OR 5",
    receivedDate: "25/02/2026",
    scheduledDate: "08/03/2026",
    assignee: "KS. Nguyễn Văn C",
    status: "in_progress",
    progress: 60,
  },
  {
    code: "DEFIB-ER-008",
    name: "Máy sốc tim",
    department: "Khoa Cấp cứu",
    location: "ER - Khu A",
    receivedDate: "28/02/2026",
    scheduledDate: "12/03/2026",
    assignee: "KS. Lê Thị D",
    status: "pending_site",
    progress: 20,
  },
]

const commissioningAssets = [
  {
    code: "US-PED-008",
    name: "Máy siêu âm nhi khoa",
    installDate: "05/03/2026",
    testDate: "07/03/2026",
    status: "testing",
    checklist: { total: 15, completed: 12 },
  },
  {
    code: "XR-MOB-012",
    name: "Máy X-quang di động",
    installDate: "03/03/2026",
    testDate: "08/03/2026",
    status: "passed",
    checklist: { total: 12, completed: 12 },
  },
]

const siteChecklists = [
  { item: "Nguồn điện phù hợp", status: "done" },
  { item: "Hệ thống nước (nếu cần)", status: "done" },
  { item: "Điều hòa nhiệt độ", status: "done" },
  { item: "Không gian lắp đặt", status: "pending" },
  { item: "An toàn bức xạ (nếu cần)", status: "pending" },
  { item: "Mạng LAN/PACS", status: "done" },
]

export default function InstallationPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Lắp đặt & Chạy thử</h1>
          <p className="text-muted-foreground">Quản lý quá trình lắp đặt và commissioning thiết bị</p>
        </div>
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Plus className="h-4 w-4" />
          Tạo lịch lắp đặt
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#F2994A]">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Chờ lắp đặt</p>
                <p className="text-2xl font-bold">34</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#2F80ED]">
                <AlertCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đang lắp đặt</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#9B51E0]">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đang chạy thử</p>
                <p className="text-2xl font-bold">8</p>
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
                <p className="text-xs text-muted-foreground">Hoàn thành tháng này</p>
                <p className="text-2xl font-bold">15</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="pending" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Chờ lắp đặt
          </TabsTrigger>
          <TabsTrigger value="commissioning" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Chạy thử
          </TabsTrigger>
          <TabsTrigger value="checklist" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Checklist mặt bằng
          </TabsTrigger>
          <TabsTrigger value="documents" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Tài liệu
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card className="bg-white border-[#DDE3EA]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Mã tài sản</TableHead>
                    <TableHead className="font-semibold">Tên thiết bị</TableHead>
                    <TableHead className="font-semibold">Khoa phòng</TableHead>
                    <TableHead className="font-semibold">Vị trí</TableHead>
                    <TableHead className="font-semibold">Ngày nhận</TableHead>
                    <TableHead className="font-semibold">Lịch lắp đặt</TableHead>
                    <TableHead className="font-semibold">Phụ trách</TableHead>
                    <TableHead className="font-semibold">Tiến độ</TableHead>
                    <TableHead className="font-semibold">Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingInstallations.map((item) => (
                    <TableRow key={item.code} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.code}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.department}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>{item.receivedDate}</TableCell>
                      <TableCell>{item.scheduledDate}</TableCell>
                      <TableCell>{item.assignee}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={item.progress} className="w-16 h-2 [&>div]:bg-[#2F80ED]" />
                          <span className="text-xs">{item.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "scheduled"
                              ? "bg-[#2F80ED] text-white"
                              : item.status === "in_progress"
                              ? "bg-[#F2994A] text-white"
                              : "bg-[#9B51E0] text-white"
                          }
                        >
                          {item.status === "scheduled"
                            ? "Đã lên lịch"
                            : item.status === "in_progress"
                            ? "Đang thực hiện"
                            : "Chờ mặt bằng"}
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

        <TabsContent value="commissioning">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Thiết bị đang chạy thử</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commissioningAssets.map((asset) => (
                  <div key={asset.code} className="p-4 rounded-lg bg-[#F5F7FA]">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium">{asset.name}</p>
                        <p className="text-sm text-muted-foreground font-mono">{asset.code}</p>
                      </div>
                      <Badge
                        className={
                          asset.status === "passed"
                            ? "bg-[#27AE60] text-white"
                            : "bg-[#F2994A] text-white"
                        }
                      >
                        {asset.status === "passed" ? "Đạt" : "Đang test"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                      <span>Lắp đặt: {asset.installDate}</span>
                      <span>Test: {asset.testDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={(asset.checklist.completed / asset.checklist.total) * 100}
                        className="flex-1 h-2 [&>div]:bg-[#27AE60]"
                      />
                      <span className="text-sm font-medium">
                        {asset.checklist.completed}/{asset.checklist.total} checklist
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Checklist chuẩn bị mặt bằng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {siteChecklists.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      item.status === "done" ? "bg-[#F0FFF4]" : "bg-[#FFF7ED]"
                    }`}
                  >
                    <span>{item.item}</span>
                    <Badge
                      className={
                        item.status === "done"
                          ? "bg-[#27AE60] text-white"
                          : "bg-[#F2994A] text-white"
                      }
                    >
                      {item.status === "done" ? "Hoàn thành" : "Đang xử lý"}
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
              <CardTitle className="text-base">Tài liệu lắp đặt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["Biên bản lắp đặt", "Biên bản chạy thử", "Checklist kỹ thuật", "Hướng dẫn vận hành"].map((doc) => (
                  <div key={doc} className="flex items-center justify-between p-3 rounded-lg bg-[#F5F7FA]">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#EB5757]" />
                      <span>{doc}</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      Tải xuống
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
