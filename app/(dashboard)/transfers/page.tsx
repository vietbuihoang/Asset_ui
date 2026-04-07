"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ArrowRightLeft, ArrowRight, CheckCircle, Clock, XCircle, Plus, Eye } from "lucide-react"

const transferRequests = [
  {
    id: "TR-2026-001",
    asset: "Bơm tiêm điện",
    assetCode: "PUMP-ICU-018",
    from: "Khoa Hồi sức",
    to: "Khoa Tim mạch",
    requestDate: "05/03/2026",
    requestBy: "ĐD. Nguyễn Thị A",
    status: "pending",
    reason: "Tăng cường thiết bị cho khoa Tim mạch",
  },
  {
    id: "TR-2026-002",
    asset: "Monitor SpO2",
    assetCode: "SPO2-ER-012",
    from: "Khoa Cấp cứu",
    to: "Khoa Nhi",
    requestDate: "03/03/2026",
    requestBy: "BS. Trần Văn B",
    status: "approved",
    reason: "Thiết bị dư tại ER, thiếu tại Nhi",
  },
  {
    id: "TR-2026-003",
    asset: "Máy hút đàm",
    assetCode: "SUC-ICU-005",
    from: "Khoa Hồi sức",
    to: "Khoa Ngoại",
    requestDate: "01/03/2026",
    requestBy: "KS. Lê Thị C",
    status: "completed",
    reason: "Điều phối theo yêu cầu vận hành",
  },
]

const transferHistory = [
  {
    date: "01/03/2026",
    asset: "Máy hút đàm (SUC-ICU-005)",
    from: "Khoa Hồi sức",
    to: "Khoa Ngoại",
    approvedBy: "P. VTYT",
    status: "completed",
  },
  {
    date: "25/02/2026",
    asset: "ECG 3 kênh (ECG-MOB-008)",
    from: "Khoa Nội",
    to: "Khoa Cấp cứu",
    approvedBy: "P. VTYT",
    status: "completed",
  },
  {
    date: "20/02/2026",
    asset: "Bơm truyền dịch (INF-PED-003)",
    from: "Khoa Nhi",
    to: "Khoa Sản",
    approvedBy: "P. VTYT",
    status: "completed",
  },
]

export default function TransfersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A202C]">Điều chuyển tài sản</h1>
          <p className="text-muted-foreground">Quản lý điều chuyển thiết bị giữa các khoa phòng</p>
        </div>
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Plus className="h-4 w-4" />
          Tạo yêu cầu điều chuyển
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
                <p className="text-xs text-muted-foreground">Chờ phê duyệt</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-[#DDE3EA]">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#2F80ED]">
                <ArrowRightLeft className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Đã phê duyệt</p>
                <p className="text-2xl font-bold">3</p>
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
                <p className="text-2xl font-bold">12</p>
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
                <p className="text-xs text-muted-foreground">Từ chối</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="requests" className="space-y-4">
        <TabsList className="bg-white border border-[#DDE3EA] p-1">
          <TabsTrigger value="requests" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Yêu cầu điều chuyển
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-[#F0F7FF] data-[state=active]:text-[#2F80ED]">
            Lịch sử điều chuyển
          </TabsTrigger>
        </TabsList>

        <TabsContent value="requests">
          <Card className="bg-white border-[#DDE3EA]">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F5F7FA] hover:bg-[#F5F7FA]">
                    <TableHead className="font-semibold">Mã yêu cầu</TableHead>
                    <TableHead className="font-semibold">Thiết bị</TableHead>
                    <TableHead className="font-semibold">Điều chuyển</TableHead>
                    <TableHead className="font-semibold">Ngày yêu cầu</TableHead>
                    <TableHead className="font-semibold">Người yêu cầu</TableHead>
                    <TableHead className="font-semibold">Lý do</TableHead>
                    <TableHead className="font-semibold">Trạng thái</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transferRequests.map((item) => (
                    <TableRow key={item.id} className="hover:bg-[#F5F7FA]">
                      <TableCell className="font-mono text-sm text-[#2F80ED]">{item.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.asset}</p>
                          <p className="text-xs text-muted-foreground font-mono">{item.assetCode}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{item.from}</span>
                          <ArrowRight className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{item.to}</span>
                        </div>
                      </TableCell>
                      <TableCell>{item.requestDate}</TableCell>
                      <TableCell>{item.requestBy}</TableCell>
                      <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                        {item.reason}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            item.status === "completed"
                              ? "bg-[#27AE60] text-white"
                              : item.status === "approved"
                              ? "bg-[#2F80ED] text-white"
                              : "bg-[#F2994A] text-white"
                          }
                        >
                          {item.status === "completed"
                            ? "Hoàn thành"
                            : item.status === "approved"
                            ? "Đã duyệt"
                            : "Chờ duyệt"}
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

        <TabsContent value="history">
          <Card className="bg-white border-[#DDE3EA]">
            <CardHeader>
              <CardTitle className="text-base">Lịch sử điều chuyển</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transferHistory.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-[#F5F7FA]">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-[#27AE60]">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{item.asset}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{item.from}</span>
                          <ArrowRight className="h-4 w-4" />
                          <span>{item.to}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{item.date}</p>
                      <p className="text-xs text-muted-foreground">Phê duyệt: {item.approvedBy}</p>
                    </div>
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
