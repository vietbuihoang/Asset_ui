import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2, PackageCheck, ScanSearch } from "lucide-react"

const receptionSteps = [
  {
    code: "QT1.1-01",
    title: "Lập kế hoạch tiếp nhận",
    desc: "Xác định đợt tiếp nhận, nhà cung cấp, ngày bàn giao, tài sản thuộc dự án hoặc ngân sách nào.",
    owner: "Phòng vật tư",
    status: "Chờ thực hiện",
  },
  {
    code: "QT1.1-02",
    title: "Rà soát hồ sơ bàn giao",
    desc: "Kiểm tra PO, packing list, CO/CQ, biên bản bàn giao và chứng từ pháp lý trước khi nhận tài sản.",
    owner: "Vật tư + kế toán",
    status: "Đang rà soát",
  },
  {
    code: "QT1.1-03",
    title: "Tiếp nhận tại hiện trường",
    desc: "Xác nhận số lượng, serial, tình trạng bên ngoài, phụ kiện kèm theo và lập biên bản bàn giao.",
    owner: "Tổ tiếp nhận",
    status: "Chưa bắt đầu",
  },
  {
    code: "QT1.1-04",
    title: "Cập nhật nhật ký tài sản",
    desc: "Sinh hồ sơ Asset, gắn mã QR, trạng thái, vị trí lưu kho và liên kết tài liệu bàn giao.",
    owner: "BMET admin",
    status: "Chưa bắt đầu",
  },
]

export default function ReceptionPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          
          <h1 className="text-2xl font-bold text-[#1A202C]">Trung tâm tiếp nhận và bàn giao ban đầu</h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-3xl">
            Trang này chuẩn hóa nghiệp vụ tiếp nhận, kiểm tra hồ sơ, lập biên bản và tạo nhật ký tài sản trước khi sang bước lắp đặt.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Import biên bản</Button>
          <Button className="bg-[#2F80ED] hover:bg-[#1C6DD0]">Tạo đợt tiếp nhận</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["12", "Tài sản chờ tiếp nhận", ClipboardList],
          ["08", "Hồ sơ cần rà soát", ScanSearch],
          ["05", "Biên bản chờ ký", FileCheck2],
          ["31", "Tài sản đã nhập nhật ký", PackageCheck],
        ].map(([value, label, Icon]) => (
          <Card key ={label} className="border-[#DDE3EA] bg-white">
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-2xl font-bold text-[#1A202C]">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </div>
              <div className="rounded-lg bg-[#EFF6FF] p-3 text-[#2F80ED]"><Icon className="h-5 w-5" /></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader>
          <CardTitle>Luồng xử lý chuẩn</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {receptionSteps.map((step, index) => (
            <div key={step.code} className="flex items-start gap-4 rounded-xl border border-[#E5E7EB] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-sm font-semibold text-[#1D4ED8]">
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-semibold text-[#1A202C]">{step.title}</h3>
                  <Badge variant="outline">{step.code}</Badge>
                  <Badge className="bg-[#F8FAFC] text-[#334155] hover:bg-[#F8FAFC]">{step.status}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
                <p className="mt-2 text-xs text-[#475569]">Phụ trách: {step.owner}</p>
              </div>
              {index < receptionSteps.length - 1 ? <ArrowRight className="mt-3 hidden h-4 w-4 text-muted-foreground lg:block" /> : <CheckCircle2 className="mt-3 hidden h-4 w-4 text-[#27AE60] lg:block" />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
