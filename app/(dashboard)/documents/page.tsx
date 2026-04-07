"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Plus,
  MoreHorizontal,
  FileText,
  FolderOpen,
  Upload,
  Download,
  Eye,
  Calendar,
  User,
  File,
  FileImage,
  FileSpreadsheet,
  Presentation,
} from "lucide-react"

const documents = [
  {
    id: "DOC-001",
    name: "Sổ tay dịch vụ máy MRI",
    type: "pdf",
    category: "Sổ tay dịch vụ",
    asset: "Máy MRI Siemens",
    uploadedBy: "John Smith",
    uploadDate: "2025-06-15",
    size: "15.2 MB",
    version: "v2.1",
    tags: ["bảo trì", "kỹ thuật"],
  },
  {
    id: "DOC-002",
    name: "Hướng dẫn lắp đặt máy CT Scanner",
    type: "pdf",
    category: "Hướng dẫn lắp đặt",
    asset: "Máy CT Scanner GE",
    uploadedBy: "Sarah Johnson",
    uploadDate: "2025-03-20",
    size: "8.5 MB",
    version: "v1.0",
    tags: ["lắp đặt", "cấu hình"],
  },
  {
    id: "DOC-003",
    name: "Quy trình hiệu chuẩn máy thở",
    type: "docx",
    category: "Quy trình",
    asset: "Máy thở Drager",
    uploadedBy: "Mike Chen",
    uploadDate: "2026-01-10",
    size: "2.3 MB",
    version: "v3.0",
    tags: ["hiệu chuẩn", "quy trình"],
  },
  {
    id: "DOC-004",
    name: "Báo cáo bảo trì quý 4 năm 2025",
    type: "xlsx",
    category: "Báo cáo",
    asset: null,
    uploadedBy: "Emily Davis",
    uploadDate: "2026-01-05",
    size: "1.8 MB",
    version: "v1.0",
    tags: ["báo cáo", "hàng quý"],
  },
  {
    id: "DOC-005",
    name: "Bài trình bày đào tạo thiết bị",
    type: "pptx",
    category: "Đào tạo",
    asset: null,
    uploadedBy: "John Smith",
    uploadDate: "2025-11-20",
    size: "25.6 MB",
    version: "v2.0",
    tags: ["đào tạo", "trình bày"],
  },
  {
    id: "DOC-006",
    name: "Danh sách kiểm tra an toàn máy sốc tim",
    type: "pdf",
    category: "Danh sách kiểm tra",
    asset: "Máy sốc tim Zoll",
    uploadedBy: "Quản lý rủi ro",
    uploadDate: "2026-02-28",
    size: "0.5 MB",
    version: "v1.2",
    tags: ["an toàn", "kiểm tra"],
  },
  {
    id: "DOC-007",
    name: "Hợp đồng dịch vụ Siemens năm 2025",
    type: "pdf",
    category: "Hợp đồng",
    asset: "Máy MRI Siemens",
    uploadedBy: "Giám đốc hành chính",
    uploadDate: "2025-01-02",
    size: "3.2 MB",
    version: "v1.0",
    tags: ["hợp đồng", "pháp lý"],
  },
  {
    id: "DOC-008",
    name: "Ảnh tài sản - Khoa Chẩn đoán hình ảnh",
    type: "zip",
    category: "Hình ảnh",
    asset: null,
    uploadedBy: "KTV thiết bị y sinh",
    uploadDate: "2026-03-01",
    size: "45.8 MB",
    version: "v1.0",
    tags: ["hình ảnh", "hồ sơ"],
  },
]

const folders = [
  { name: "Sổ tay dịch vụ", count: 24, icon: FolderOpen },
  { name: "Hướng dẫn lắp đặt", count: 18, icon: FolderOpen },
  { name: "Chứng nhận hiệu chuẩn", count: 56, icon: FolderOpen },
  { name: "Tài liệu đào tạo", count: 12, icon: FolderOpen },
  { name: "Hợp đồng & thỏa thuận", count: 8, icon: FolderOpen },
  { name: "Báo cáo", count: 35, icon: FolderOpen },
]

const fileIcons: Record<string, typeof FileText> = {
  pdf: FileText,
  docx: FileText,
  xlsx: FileSpreadsheet,
  pptx: Presentation,
  zip: File,
  jpg: FileImage,
  png: FileImage,
}

const categoryColors: Record<string, string> = {
  "Sổ tay dịch vụ": "bg-blue-100 text-blue-800",
  "Hướng dẫn lắp đặt": "bg-green-100 text-green-800",
  "Quy trình": "bg-purple-100 text-purple-800",
  "Báo cáo": "bg-amber-100 text-amber-800",
  "Đào tạo": "bg-teal-100 text-teal-800",
  "Danh sách kiểm tra": "bg-orange-100 text-orange-800",
  "Hợp đồng": "bg-red-100 text-red-800",
  "Hình ảnh": "bg-pink-100 text-pink-800",
}

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(documents.map((d) => d.category))]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Quản lý tài liệu</h1>
          <p className="text-muted-foreground">Lưu trữ và quản lý hồ sơ, tài liệu thiết bị</p>
        </div>
        <Button className="gap-2">
          <Upload className="h-4 w-4" />
          Tải lên tài liệu
        </Button>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {folders.map((folder) => (
          <Card key={folder.name} className="cursor-pointer transition-colors hover:border-primary">
            <CardContent className="p-4">
              <div className="flex flex-col items-center text-center">
                <FolderOpen className="mb-2 h-10 w-10 text-amber-500" />
                <p className="w-full truncate text-sm font-medium">{folder.name}</p>
                <p className="text-xs text-muted-foreground">{folder.count} tệp</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Tất cả tài liệu
            </CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm tài liệu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-9"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tài liệu</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Tài sản liên quan</TableHead>
                <TableHead>Người tải lên</TableHead>
                <TableHead>Ngày tải</TableHead>
                <TableHead>Kích thước</TableHead>
                <TableHead>Phiên bản</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => {
                const FileIcon = fileIcons[doc.type] || FileText
                return (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-muted p-2">
                          <FileIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-xs uppercase text-muted-foreground">{doc.type}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${categoryColors[doc.category]}`}>
                        {doc.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      {doc.asset ? (
                        <span className="text-sm">{doc.asset}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-muted-foreground" />
                        {doc.uploadedBy}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        {new Date(doc.uploadDate).toLocaleDateString("vi-VN")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{doc.size}</code>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{doc.version}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Eye className="h-4 w-4" />
                            Xem
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Download className="h-4 w-4" />
                            Tải xuống
                          </DropdownMenuItem>
                          <DropdownMenuItem>Chia sẻ</DropdownMenuItem>
                          <DropdownMenuItem>Chuyển vào thư mục</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Xóa</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}