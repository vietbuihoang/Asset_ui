"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  FileBarChart,
  Download,
  Calendar,
  Clock,
  TrendingUp,
  Wrench,
  Package,
  DollarSign,
  FileText,
  BarChart3,
  PieChart,
  Activity,
  ClipboardList,
} from "lucide-react"

const reportCategories = [
  {
    id: "asset",
    name: "Báo cáo tài sản",
    icon: Package,
    reports: [
      {
        id: "asset-inventory",
        name: "Báo cáo kiểm kê tài sản",
        description: "Danh sách đầy đủ tất cả tài sản kèm thông tin chi tiết",
        lastGenerated: "2026-03-07",
      },
      {
        id: "asset-utilization",
        name: "Báo cáo hiệu suất sử dụng tài sản",
        description: "Chỉ số sử dụng và mức độ sẵn sàng của thiết bị",
        lastGenerated: "2026-03-06",
      },
      {
        id: "asset-lifecycle",
        name: "Báo cáo vòng đời tài sản",
        description: "Phân tích tuổi tài sản và kế hoạch thay thế",
        lastGenerated: "2026-03-01",
      },
      {
        id: "asset-location",
        name: "Báo cáo vị trí tài sản",
        description: "Phân bổ tài sản theo phòng ban và vị trí",
        lastGenerated: "2026-03-05",
      },
    ],
  },
  {
    id: "maintenance",
    name: "Báo cáo bảo trì",
    icon: Wrench,
    reports: [
      {
        id: "pm-compliance",
        name: "Báo cáo tuân thủ bảo trì định kỳ",
        description: "Tỷ lệ hoàn thành bảo trì định kỳ",
        lastGenerated: "2026-03-07",
      },
      {
        id: "cm-analysis",
        name: "Báo cáo phân tích bảo trì khắc phục",
        description: "Xu hướng bảo trì khắc phục và chỉ số MTBF",
        lastGenerated: "2026-03-06",
      },
      {
        id: "work-order-summary",
        name: "Báo cáo tổng hợp lệnh công việc",
        description: "Thống kê lệnh công việc và thời gian xử lý",
        lastGenerated: "2026-03-05",
      },
      {
        id: "technician-performance",
        name: "Báo cáo hiệu suất kỹ thuật viên",
        description: "Phân tích năng suất và khối lượng công việc của nhân sự",
        lastGenerated: "2026-03-04",
      },
    ],
  },
  {
    id: "financial",
    name: "Báo cáo tài chính",
    icon: DollarSign,
    reports: [
      {
        id: "cost-analysis",
        name: "Báo cáo phân tích chi phí",
        description: "Chi phí bảo trì theo tài sản và phòng ban",
        lastGenerated: "2026-03-01",
      },
      {
        id: "contract-spending",
        name: "Báo cáo chi phí hợp đồng",
        description: "Chi phí hợp đồng dịch vụ và hiệu quả đầu tư",
        lastGenerated: "2026-02-28",
      },
      {
        id: "spare-parts-cost",
        name: "Báo cáo chi phí phụ tùng",
        description: "Giá trị tồn kho và mức tiêu thụ phụ tùng",
        lastGenerated: "2026-03-03",
      },
      {
        id: "budget-variance",
        name: "Báo cáo chênh lệch ngân sách",
        description: "So sánh chi phí thực tế với kế hoạch",
        lastGenerated: "2026-03-01",
      },
    ],
  },
  {
    id: "compliance",
    name: "Báo cáo tuân thủ",
    icon: ClipboardList,
    reports: [
      {
        id: "calibration-status",
        name: "Báo cáo tình trạng hiệu chuẩn",
        description: "Mức độ tuân thủ hiệu chuẩn và các mốc đến hạn",
        lastGenerated: "2026-03-07",
      },
      {
        id: "inspection-report",
        name: "Báo cáo kiểm định",
        description: "Kết quả kiểm định an toàn và các phát hiện",
        lastGenerated: "2026-03-05",
      },
      {
        id: "training-compliance",
        name: "Báo cáo tuân thủ đào tạo",
        description: "Tình trạng hoàn thành đào tạo của nhân sự",
        lastGenerated: "2026-03-02",
      },
      {
        id: "regulatory-audit",
        name: "Báo cáo phục vụ kiểm tra tuân thủ",
        description: "Hồ sơ tuân thủ phục vụ thanh tra và đánh giá",
        lastGenerated: "2026-02-15",
      },
    ],
  },
]

const scheduledReports = [
  { name: "Tổng hợp bảo trì định kỳ hàng tuần", schedule: "Mỗi thứ Hai lúc 8:00", recipients: 3, status: "active" },
  { name: "Báo cáo tài sản hàng tháng", schedule: "Ngày 1 hằng tháng", recipients: 5, status: "active" },
  { name: "Cảnh báo nghiêm trọng hằng ngày", schedule: "Mỗi ngày lúc 6:00", recipients: 8, status: "active" },
  { name: "Phân tích chi phí theo quý", schedule: "Hàng quý", recipients: 4, status: "paused" },
]

export default function ReportsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const allReports = reportCategories.flatMap((cat) =>
    cat.reports.map((r) => ({ ...r, category: cat.name, categoryId: cat.id }))
  )

  const filteredReports = allReports.filter((report) => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || report.categoryId === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Báo cáo & Phân tích</h1>
          <p className="text-muted-foreground">Tạo và lập lịch báo cáo cho toàn bộ các phân hệ</p>
        </div>
        <Button className="gap-2">
          <FileBarChart className="h-4 w-4" />
          Tạo báo cáo tùy chỉnh
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Số báo cáo hiện có</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{allReports.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Báo cáo đang lập lịch</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">
                {scheduledReports.filter((r) => r.status === "active").length}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Đã tạo trong tháng này</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">47</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Lượt xem bảng điều khiển</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">1.2K</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="library" className="w-full">
        <TabsList>
          <TabsTrigger value="library">Thư viện báo cáo</TabsTrigger>
          <TabsTrigger value="scheduled">Báo cáo đã lập lịch</TabsTrigger>
          <TabsTrigger value="dashboards">Bảng điều khiển</TabsTrigger>
        </TabsList>

        <TabsContent value="library" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Thư viện báo cáo</CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Tìm kiếm báo cáo..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-64 pl-9"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-44">
                      <SelectValue placeholder="Danh mục" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả danh mục</SelectItem>
                      {reportCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {filteredReports.map((report) => (
                  <Card key={report.id} className="cursor-pointer transition-colors hover:border-primary">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{report.name}</CardTitle>
                          <CardDescription className="mt-1">{report.description}</CardDescription>
                        </div>
                        <Badge variant="outline">{report.category}</Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          Lần tạo gần nhất: {new Date(report.lastGenerated).toLocaleDateString("vi-VN")}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="gap-1.5">
                            <Download className="h-3.5 w-3.5" />
                            Xuất file
                          </Button>
                          <Button size="sm" className="gap-1.5">
                            Tạo báo cáo
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Báo cáo đã lập lịch</CardTitle>
                <Button size="sm" className="gap-2">
                  <Clock className="h-4 w-4" />
                  Lập lịch báo cáo mới
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {scheduledReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <FileBarChart className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{report.name}</p>
                        <p className="text-sm text-muted-foreground">{report.schedule}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-muted-foreground">{report.recipients} người nhận</div>
                      <Badge variant={report.status === "active" ? "default" : "secondary"}>
                        {report.status === "active" ? "Đang hoạt động" : "Tạm dừng"}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Chỉnh sửa
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dashboards" className="mt-4">
          <div className="grid grid-cols-3 gap-4">
            <Card className="cursor-pointer transition-colors hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">Hiệu suất tài sản</CardTitle>
                    <CardDescription>Chỉ số thời gian hoạt động và mức độ sử dụng</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="cursor-pointer transition-colors hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-100 p-2">
                    <BarChart3 className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">Phân tích bảo trì</CardTitle>
                    <CardDescription>Xu hướng PM/CM và các KPI chính</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="cursor-pointer transition-colors hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-purple-100 p-2">
                    <PieChart className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">Phân tích chi phí</CardTitle>
                    <CardDescription>Phân bổ ngân sách và cơ cấu chi tiêu</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}