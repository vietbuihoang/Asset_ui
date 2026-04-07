"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Settings,
  Building2,
  Users,
  Bell,
  Shield,
  Database,
  Palette,
  Globe,
  Mail,
  Key,
  Plus,
  Trash2,
  Edit,
} from "lucide-react"

const users = [
  { id: 1, name: "John Smith", email: "john.smith@hospital.com", role: "Quản trị viên", department: "Thiết bị y sinh", status: "active", avatar: "JS" },
  { id: 2, name: "Sarah Johnson", email: "sarah.j@hospital.com", role: "Kỹ thuật viên", department: "Thiết bị y sinh", status: "active", avatar: "SJ" },
  { id: 3, name: "Mike Chen", email: "mike.chen@hospital.com", role: "Kỹ thuật viên", department: "Thiết bị y sinh", status: "active", avatar: "MC" },
  { id: 4, name: "Emily Davis", email: "emily.d@hospital.com", role: "Quản lý", department: "Kỹ thuật", status: "active", avatar: "ED" },
  { id: 5, name: "Robert Brown", email: "r.brown@hospital.com", role: "Chỉ xem", department: "Điều dưỡng", status: "inactive", avatar: "RB" },
]

const departments = [
  { name: "Khoa Chẩn đoán hình ảnh", assetCount: 45, manager: "BS. Wilson" },
  { name: "Khoa Hồi sức tích cực", assetCount: 120, manager: "BS. Chen" },
  { name: "Khoa Cấp cứu", assetCount: 85, manager: "BS. Lee" },
  { name: "Khoa Tim mạch", assetCount: 62, manager: "BS. Brown" },
  { name: "Khoa Ung bướu", assetCount: 38, manager: "BS. Davis" },
  { name: "Khoa Phẫu thuật", assetCount: 95, manager: "BS. Miller" },
]

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    pmReminders: true,
    calibrationAlerts: true,
    lowStock: true,
    contractExpiry: true,
    emailDigest: false,
  })

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Cài đặt</h1>
        <p className="text-muted-foreground">Quản lý cấu hình hệ thống và tùy chọn sử dụng</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general" className="gap-2">
            <Settings className="h-4 w-4" />
            Chung
          </TabsTrigger>
          <TabsTrigger value="organization" className="gap-2">
            <Building2 className="h-4 w-4" />
            Tổ chức
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Người dùng
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Bảo mật
          </TabsTrigger>
          <TabsTrigger value="integrations" className="gap-2">
            <Database className="h-4 w-4" />
            Tích hợp
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Giao diện
              </CardTitle>
              <CardDescription>Tùy chỉnh giao diện hiển thị của ứng dụng</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Chủ đề</Label>
                  <Select defaultValue="light">
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn chủ đề" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Sáng</SelectItem>
                      <SelectItem value="dark">Tối</SelectItem>
                      <SelectItem value="system">Theo hệ thống</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Màu nhấn</Label>
                  <Select defaultValue="teal">
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn màu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teal">Xanh ngọc (mặc định)</SelectItem>
                      <SelectItem value="blue">Xanh dương</SelectItem>
                      <SelectItem value="green">Xanh lá</SelectItem>
                      <SelectItem value="purple">Tím</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Bản địa hóa
              </CardTitle>
              <CardDescription>Cấu hình các thiết lập khu vực</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Ngôn ngữ</Label>
                  <Select defaultValue="vi">
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn ngôn ngữ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vi">Tiếng Việt</SelectItem>
                      <SelectItem value="en">Tiếng Anh</SelectItem>
                      <SelectItem value="fr">Tiếng Pháp</SelectItem>
                      <SelectItem value="de">Tiếng Đức</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Định dạng ngày</Label>
                  <Select defaultValue="dmy">
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn định dạng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tiền tệ</Label>
                  <Select defaultValue="vnd">
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn tiền tệ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vnd">VNĐ (₫)</SelectItem>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR</SelectItem>
                      <SelectItem value="gbp">GBP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="organization" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin bệnh viện</CardTitle>
              <CardDescription>Cập nhật thông tin đơn vị của bạn</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tên bệnh viện</Label>
                  <Input defaultValue="Bệnh viện Đa khoa Metro" />
                </div>
                <div className="space-y-2">
                  <Label>Mã bệnh viện</Label>
                  <Input defaultValue="BV-001" />
                </div>
                <div className="space-y-2">
                  <Label>Địa chỉ</Label>
                  <Input defaultValue="123 Đường Trung tâm Y tế" />
                </div>
                <div className="space-y-2">
                  <Label>Thành phố, Tỉnh, Mã bưu chính</Label>
                  <Input defaultValue="Hà Nội, Việt Nam, 100000" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Khoa/Phòng</CardTitle>
                  <CardDescription>Quản lý các khoa phòng trong bệnh viện</CardDescription>
                </div>
                <Button size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Thêm khoa/phòng
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {departments.map((dept) => (
                  <Card key={dept.name}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{dept.name}</p>
                          <p className="text-sm text-muted-foreground">{dept.assetCount} tài sản</p>
                          <p className="mt-1 text-xs text-muted-foreground">Phụ trách: {dept.manager}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Quản lý người dùng</CardTitle>
                  <CardDescription>Quản lý tài khoản người dùng và phân quyền</CardDescription>
                </div>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Thêm người dùng
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{user.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge variant={user.role === "Quản trị viên" ? "default" : "outline"}>{user.role}</Badge>
                        <p className="mt-1 text-xs text-muted-foreground">{user.department}</p>
                      </div>
                      <Badge variant={user.status === "active" ? "default" : "secondary"}>
                        {user.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Tùy chọn thông báo
              </CardTitle>
              <CardDescription>Cấu hình cách bạn nhận cảnh báo và thông báo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Nhắc lịch bảo trì định kỳ</p>
                  <p className="text-sm text-muted-foreground">Nhận thông báo trước khi đến hạn bảo trì định kỳ</p>
                </div>
                <Switch
                  checked={notifications.pmReminders}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, pmReminders: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Cảnh báo hiệu chuẩn</p>
                  <p className="text-sm text-muted-foreground">Cảnh báo cho hiệu chuẩn sắp đến hạn và quá hạn</p>
                </div>
                <Switch
                  checked={notifications.calibrationAlerts}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, calibrationAlerts: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Cảnh báo tồn kho thấp</p>
                  <p className="text-sm text-muted-foreground">Thông báo khi phụ tùng chạm mức tồn tối thiểu</p>
                </div>
                <Switch
                  checked={notifications.lowStock}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, lowStock: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Thông báo hết hạn hợp đồng</p>
                  <p className="text-sm text-muted-foreground">Cảnh báo trước khi hợp đồng dịch vụ hết hạn</p>
                </div>
                <Switch
                  checked={notifications.contractExpiry}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, contractExpiry: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Bản tổng hợp email hằng ngày</p>
                  <p className="text-sm text-muted-foreground">Nhận email tóm tắt toàn bộ hoạt động mỗi ngày</p>
                </div>
                <Switch
                  checked={notifications.emailDigest}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, emailDigest: checked })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                Chính sách mật khẩu
              </CardTitle>
              <CardDescription>Cấu hình yêu cầu mật khẩu cho tất cả người dùng</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Độ dài mật khẩu tối thiểu</Label>
                  <Select defaultValue="12">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8">8 ký tự</SelectItem>
                      <SelectItem value="10">10 ký tự</SelectItem>
                      <SelectItem value="12">12 ký tự</SelectItem>
                      <SelectItem value="16">16 ký tự</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Thời hạn mật khẩu</Label>
                  <Select defaultValue="90">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 ngày</SelectItem>
                      <SelectItem value="60">60 ngày</SelectItem>
                      <SelectItem value="90">90 ngày</SelectItem>
                      <SelectItem value="never">Không bao giờ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Yêu cầu xác thực hai yếu tố</p>
                  <p className="text-sm text-muted-foreground">Bắt buộc 2FA cho tất cả tài khoản người dùng</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cài đặt phiên đăng nhập</CardTitle>
              <CardDescription>Cấu hình thời gian hết hạn phiên và bảo mật đăng nhập</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Thời gian hết hạn phiên</Label>
                  <Select defaultValue="30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 phút</SelectItem>
                      <SelectItem value="30">30 phút</SelectItem>
                      <SelectItem value="60">1 giờ</SelectItem>
                      <SelectItem value="120">2 giờ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Số phiên đăng nhập đồng thời tối đa</Label>
                  <Select defaultValue="3">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 phiên</SelectItem>
                      <SelectItem value="3">3 phiên</SelectItem>
                      <SelectItem value="5">5 phiên</SelectItem>
                      <SelectItem value="unlimited">Không giới hạn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Tích hợp hệ thống
              </CardTitle>
              <CardDescription>Kết nối với các hệ thống và dịch vụ bên ngoài</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-blue-100 p-2">
                      <Database className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Hệ thống thông tin bệnh viện (HIS)</p>
                      <p className="text-sm text-muted-foreground">Đồng bộ dữ liệu bệnh nhân và khoa/phòng</p>
                    </div>
                  </div>
                  <Badge variant="default">Đã kết nối</Badge>
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-green-100 p-2">
                      <Mail className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Dịch vụ email (SMTP)</p>
                      <p className="text-sm text-muted-foreground">Gửi thông báo và báo cáo</p>
                    </div>
                  </div>
                  <Badge variant="default">Đã kết nối</Badge>
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-gray-100 p-2">
                      <Building2 className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">Hệ thống ERP</p>
                      <p className="text-sm text-muted-foreground">Tích hợp tài chính và mua sắm</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Cấu hình</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <div className="flex justify-end gap-3">
        <Button variant="outline">Hủy</Button>
        <Button>Lưu thay đổi</Button>
      </div>
    </div>
  )
}