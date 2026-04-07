"use client"

import { Bell, Plus, Search, Building2, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export function AppHeader() {
  return (
    <header className="flex h-16 min-w-0 shrink-0 items-center gap-3 border-b border-[#DDE3EA] bg-white px-4 md:px-6">
      <SidebarTrigger className="rounded-xl border border-[#DDE3EA] bg-white text-slate-600 hover:bg-slate-50" />
      <Separator orientation="vertical" className="h-6" />
      
      {/* Global Search */}
      <div className="min-w-0 flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Tìm kiếm mã tài sản, serial, model, khoa phòng..." 
            className="pl-10 bg-[#F5F7FA] border-[#DDE3EA] focus:bg-white"
          />
        </div>
      </div>

      {/* Hospital Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="hidden gap-2 border-[#DDE3EA] lg:inline-flex">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Bệnh viện Trung ương</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Chọn cơ sở</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Bệnh viện Trung ương</DropdownMenuItem>
          <DropdownMenuItem>Cơ sở 2 - Quận 7</DropdownMenuItem>
          <DropdownMenuItem>Cơ sở 3 - Thủ Đức</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Quick Create */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Tạo nhanh</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem>Thêm tài sản mới</DropdownMenuItem>
          <DropdownMenuItem>Phiếu bảo trì</DropdownMenuItem>
          <DropdownMenuItem>Lịch PM</DropdownMenuItem>
          <DropdownMenuItem>Phiếu kiểm tra</DropdownMenuItem>
          <DropdownMenuItem>Yêu cầu hiệu chuẩn</DropdownMenuItem>
          <DropdownMenuItem>Yêu cầu điều chuyển</DropdownMenuItem>
          <DropdownMenuItem>Xuất phụ tùng</DropdownMenuItem>
          <DropdownMenuItem>Đề nghị thanh lý</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Notifications */}
      <Button variant="ghost" size="icon" className="relative">
        <Bell className="h-5 w-5" />
        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-[#EB5757] text-white text-xs">
          8
        </Badge>
      </Button>

      {/* User Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 pl-1">
            <div className="h-8 w-8 rounded-full bg-[#2F80ED] flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="hidden md:flex flex-col items-start text-sm">
              <span className="font-medium">Nguyễn Văn A</span>
              <span className="text-xs text-muted-foreground">Kỹ sư TBYT</span>
            </div>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Tài khoản</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Thông tin cá nhân</DropdownMenuItem>
          <DropdownMenuItem>Cài đặt</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-[#EB5757]">Đăng xuất</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
