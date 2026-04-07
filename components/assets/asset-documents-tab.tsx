"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Eye, Upload, FolderOpen } from "lucide-react"

const documentCategories = [
  {
    name: "Hồ sơ mua sắm",
    icon: FolderOpen,
    documents: [
      { name: "Hợp đồng mua bán", type: "PDF", size: "2.4 MB", date: "15/01/2024" },
      { name: "Hóa đơn", type: "PDF", size: "1.2 MB", date: "15/01/2024" },
      { name: "Biên bản bàn giao", type: "PDF", size: "0.8 MB", date: "15/01/2024" },
    ],
  },
  {
    name: "Tài liệu kỹ thuật",
    icon: FileText,
    documents: [
      { name: "User Manual", type: "PDF", size: "45 MB", date: "15/01/2024" },
      { name: "Service Manual", type: "PDF", size: "68 MB", date: "15/01/2024" },
      { name: "Technical Specifications", type: "PDF", size: "3.2 MB", date: "15/01/2024" },
    ],
  },
  {
    name: "Chứng chỉ & Giấy phép",
    icon: FileText,
    documents: [
      { name: "Chứng chỉ hiệu chuẩn 2026", type: "PDF", size: "0.5 MB", date: "01/02/2026" },
      { name: "Giấy phép sử dụng nguồn bức xạ", type: "PDF", size: "1.1 MB", date: "15/01/2024" },
      { name: "Chứng nhận an toàn bức xạ", type: "PDF", size: "0.8 MB", date: "01/08/2025" },
    ],
  },
  {
    name: "Hồ sơ bảo trì",
    icon: FileText,
    documents: [
      { name: "Biên bản PM Q1/2026", type: "PDF", size: "1.5 MB", date: "15/02/2026" },
      { name: "Biên bản PM Q4/2025", type: "PDF", size: "1.4 MB", date: "15/11/2025" },
      { name: "Báo cáo sửa chữa detector", type: "PDF", size: "2.1 MB", date: "10/12/2025" },
    ],
  },
]

export function AssetDocumentsTab() {
  return (
    <div className="space-y-6">
      {/* Upload Button */}
      <div className="flex justify-end">
        <Button className="gap-2 bg-[#2F80ED] hover:bg-[#2563EB]">
          <Upload className="h-4 w-4" />
          Tải lên tài liệu
        </Button>
      </div>

      {/* Document Categories */}
      {documentCategories.map((category) => (
        <Card key={category.name} className="bg-white border-[#DDE3EA]">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <category.icon className="h-5 w-5 text-[#2F80ED]" />
              {category.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {category.documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#EDF2F7] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-[#EB5757]/10">
                      <FileText className="h-5 w-5 text-[#EB5757]" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.type} - {doc.size} - {doc.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
