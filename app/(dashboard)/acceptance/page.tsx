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
import { ClipboardCheck, AlertTriangle, CheckCircle, XCircle, Plus, Eye } from "lucide-react"

const pendingAcceptance = [
  {
    code: "US-PED-008",
    name: "Máy siêu âm nhi khoa",
    supplier: "GE Healthcare",
    installDate: "05/03/2026",
    testDate: "07/03/2026",
    committee: "Hội đồng A",
    status: "testing",
    checklist: { total: 20, passed: 15, failed: 0 },
  },
  {
    code: "VENT-OR-015",
    name: "Máy thở phẫu thuật",
    supplier: "Getinge",
    installDate: "28/02/2026",
    testDate: "10/03/2026",
    committee: "Hội đồng B",
    status: "pending",
    checklist: { total: 18, passed: 0, failed: 0 },
  },
  {
    code: "XR-MOB-012",
    name: "Máy X-quang di động",
    supplier: "Siemens",
    installDate: "03/03/2026",
    testDate: "08/03/2026",
    committee: "Hội đồng A",
    status: "passed",
    checklist: { total: 15, passed: 15, failed: 0 },
  },
]

const acceptanceChecklist = [
  { category: "Kỹ thuật", items: [
    { item: "Thiết bị hoạt động đúng chức năng", result: "passed" },
    { item: "Độ chính xác đo lường đạt yêu cầu", result: "passed" },
    { item: "Các chế độ hoạt động đầy đủ", result: "passed" },
    { item: "Hệ thống an toàn hoạt động", result: "pending" },
  ]},
  { category: "Hành chính", items: [
    { item: "Hồ sơ đầy đủ theo hợp đồng", result: "passed" },
    { item: "Chứng chỉ CE/FDA/ISO", result: "passed" },
    { item: "Hướng dẫn sử dụng tiếng Việt", result: "pending" },
    { item: "Bảo hành theo quy định", result: "passed" },
  ]},
]

const testResults = [
  { test: "Test chức năng chính", result: "Đạt", score: "100%", notes: "" },
  { test: "Test độ chính xác", result: "Đạt", score: "99.8%", notes: "Sai số < 0.5%" },
  { test: "Test an toàn điện", result: "Đạt", score: "100%", notes: "" },
  { test: "Test phần mềm", result: "Đạt", score: "100%", notes: "" },
  { test: "Test tích hợp PACS", result: "Đang test", score: "-", notes: "Chờ kết nối" },
]

export default function AcceptancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Nghiệm thu</h1>
          <p className="text-muted-foreground">Quản lý nghiệm thu thiết bị y tế</p>
        </div>
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Plus className="h-4 w-4" />
          Tạo biên bản nghiệm thu
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#F2994A]">
                <ClipboardCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Chờ nghiệm thu</p>
                <p className="text-2xl font-bold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#2F80ED]">
                <ClipboardCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đang test</p>
                <p className="text-2xl font-bold">5</p>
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
                <p className="text-xs text-muted-foreground">Đã nghiệm thu</p>
                <p className="text-2xl font-bold">156</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#EB5757]">
                <XCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Có lỗi cần xử lý</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="pending" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Chờ nghiệm thu
          </TabsTrigger>
          <TabsTrigger value="checklist" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Checklist nghiệm thu
          </TabsTrigger>
          <TabsTrigger value="results" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Kết quả test
          </TabsTrigger>
          <TabsTrigger value="issues" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Lỗi phát hiện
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
                    <TableHead className="font-semibold">Nhà cung cấp</TableHead>
                    <TableHead className="font-semibold">Ngày lắp đặt</TableHead>
                    <TableHead className="font-semibold">Ngày test</TableHead>
                    <TableHead className="font-semibold">Hội đồng</TableHead>
                    <TableHead className="font-semibold">Tiến độ</TableHead>
                    <TableHead className="font-semibold">Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingAcceptance.map((item) => (
                    <TableRow key={item.code} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.code}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell>{item.installDate}</TableCell>
                      <TableCell>{item.testDate}</TableCell>
                      <TableCell>{item.committee}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={(item.checklist.passed / item.checklist.total) * 100}
                            className="w-16 h-2 [&>div]:bg-[#27AE60]"
                          />
                          <span className="text-xs">{item.checklist.passed}/{item.checklist.total}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "passed"
                              ? "bg-[#27AE60] text-white"
                              : item.status === "testing"
                              ? "bg-[#F2994A] text-white"
                              : "bg-[#718096] text-white"
                          }
                        >
                          {item.status === "passed" ? "Đạt" : item.status === "testing" ? "Đang test" : "Chờ"}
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
          <div className="space-y-4">
            {acceptanceChecklist.map((category) => (
              <Card key={category.category} className="bg-white border-[#DDE3EA]">
                <CardHeader>
                  <CardTitle className="text-base">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          item.result === "passed" ? "bg-[#F0FFF4]" : "bg-[#FFF7ED]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {item.result === "passed" ? (
                            <CheckCircle className="h-5 w-5 text-[#27AE60]" />
                          ) : (
                            <AlertTriangle className="h-5 w-5 text-[#F2994A]" />
                          )}
                          <span>{item.item}</span>
                        </div>
                        <Badge
                          className={
                            item.result === "passed"
                              ? "bg-[#27AE60] text-white"
                              : "bg-[#F2994A] text-white"
                          }
                        >
                          {item.result === "passed" ? "Đạt" : "Chưa kiểm tra"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="results">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Kết quả kiểm tra kỹ thuật</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Hạng mục test</TableHead>
                    <TableHead className="font-semibold">Kết quả</TableHead>
                    <TableHead className="font-semibold">Điểm/Score</TableHead>
                    <TableHead className="font-semibold">Ghi chú</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testResults.map((test, index) => (
                    <TableRow key={index} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-medium">{test.test}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            test.result === "Đạt"
                              ? "bg-[#27AE60] text-white"
                              : "bg-[#F2994A] text-white"
                          }
                        >
                          {test.result}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{test.score}</TableCell>
                      <TableCell className="text-muted-foreground">{test.notes || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Lỗi phát hiện trong quá trình nghiệm thu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#EB5757]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-[#EB5757]" />
                      <span className="font-medium">Lỗi kết nối PACS</span>
                    </div>
                    <Badge className="bg-[#EB5757] text-white">Chưa xử lý</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Thiết bị không thể kết nối với hệ thống PACS của bệnh viện. Cần vendor hỗ trợ cấu hình.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Phát hiện: 07/03/2026 | Thiết bị: US-PED-008
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#FFF7ED] border border-[#F2994A]/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-[#F2994A]" />
                      <span className="font-medium">Thiếu tài liệu tiếng Việt</span>
                    </div>
                    <Badge className="bg-[#F2994A] text-white">Đang xử lý</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Hướng dẫn sử dụng chưa được dịch sang tiếng Việt theo yêu cầu hợp đồng.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Phát hiện: 05/03/2026 | Thiết bị: VENT-OR-015
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
