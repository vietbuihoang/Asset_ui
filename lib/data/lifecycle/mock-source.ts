import type { LucideIcon } from "lucide-react"
import {
  Activity,
  ArrowRightLeft,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  ClipboardCheck,
  FileCog,
  FileSearch,
  Gauge,
  GraduationCap,
  HandCoins,
  PackageSearch,
  ScanSearch,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Trash2,
  TrendingUp,
  Wrench,
} from "lucide-react"

export type ModuleHighlight = {
  label: string
  value: string
  tone: "blue" | "emerald" | "amber" | "rose"
}

export type ModuleWorkItem = {
  title: string
  owner: string
  due: string
  status: string
}

export type LifecycleModule = {
  id: string
  slug: string
  title: string
  shortTitle: string
  description: string
  route: string
  matchers?: string[]
  icon: LucideIcon
  highlights: ModuleHighlight[]
  workItems: ModuleWorkItem[]
  checkpoints: string[]
}

export type LifecycleBlock = {
  id: string
  title: string
  shortTitle: string
  description: string
  icon: LucideIcon
  accent: string
  accentSoft: string
  ring: string
  modules: LifecycleModule[]
}

function buildModule(
  blockId: string,
  slug: string,
  title: string,
  description: string,
  route: string,
  icon: LucideIcon,
  highlights: ModuleHighlight[],
  workItems: ModuleWorkItem[],
  checkpoints: string[],
  matchers?: string[]
): LifecycleModule {
  return {
    id: `${blockId}-${slug}`,
    slug,
    title,
    shortTitle: title,
    description,
    route,
    matchers,
    icon,
    highlights,
    workItems,
    checkpoints,
  }
}

export const lifecycleBlocks: LifecycleBlock[] = [
  {
    id: "planning-procurement",
    title: "Khối 1. Kế hoạch và mua sắm",
    shortTitle: "Kế hoạch",
    description: "Tập trung đánh giá nhu cầu, khảo sát thị trường và phê duyệt mua sắm.",
    icon: ShoppingCart,
    accent: "#1d4ed8",
    accentSoft: "#dbeafe",
    ring: "#93c5fd",
    modules: [
      buildModule(
        "planning-procurement",
        "need-assessment-budgeting",
        "Đánh giá nhu cầu và dự toán",
        "Quản lý nhu cầu đầu tư, soát dự toán và ưu tiên mua sắm theo kế hoạch năm.",
        "/dashboard/overview",
        BriefcaseBusiness,
        [
          { label: "Đề xuất chờ duyệt", value: "18", tone: "blue" },
          { label: "Ngân sách dự kiến", value: "24.8 tỷ", tone: "emerald" },
          { label: "Thiết bị ưu tiên cao", value: "6", tone: "amber" },
        ],
        [
          { title: "Rà soát nhu cầu ICU quý II", owner: "Phòng VTTBYT", due: "08/04/2026", status: "Chờ trình" },
          { title: "Đối chiếu dự toán MRI 1.5T", owner: "Tài chính", due: "10/04/2026", status: "Đang xử lý" },
          { title: "Tổng hợp CAPEX khoa XN", owner: "Ban dự án", due: "12/04/2026", status: "Cần bổ sung" },
        ],
        ["Biểu mẫu nhu cầu đầy đủ", "Dự toán có nguồn vốn", "Phân nhóm ưu tiên đã chốt"],
        ["/dashboard", "/dashboard/overview"]
      ),
      buildModule(
        "planning-procurement",
        "market-analysis",
        "Phân tích thị trường",
        "Theo dõi xu hướng giá, cấu hình kỹ thuật và năng lực thị trường theo từng nhóm thiết bị.",
        "/reports",
        TrendingUp,
        [
          { label: "Hồ sơ khảo giá", value: "11", tone: "blue" },
          { label: "Nhà cung cấp đang theo dõi", value: "27", tone: "emerald" },
          { label: "Mặt hàng biến động giá", value: "4", tone: "rose" },
        ],
        [
          { title: "So sánh giá monitor 5 thông số", owner: "Tổ mua sắm", due: "09/04/2026", status: "Đang phân tích" },
          { title: "Đánh giá cấu hình máy thở sơ sinh", owner: "Kỹ sư lâm sàng", due: "11/04/2026", status: "Chờ phản hồi" },
          { title: "Cập nhật benchmark máy siêu âm", owner: "Phòng kỹ thuật", due: "14/04/2026", status: "Hoàn tất sơ bộ" },
        ],
        ["Có ít nhất 3 nguồn tham chiếu", "Đã lưu catalogue/hồ sơ", "Có nhận xét cấu hình chuẩn hóa"]
      ),
      buildModule(
        "planning-procurement",
        "supplier-evaluation",
        "Đánh giá nhà cung cấp và duyệt mua sắm",
        "Chấm điểm NCC, tổng hợp rủi ro và chuẩn bị hồ sơ phê duyệt mua sắm.",
        "/contracts",
        BadgeCheck,
        [
          { label: "Nhà cung cấp đủ điều kiện", value: "9", tone: "emerald" },
          { label: "Hồ sơ chờ phê duyệt", value: "5", tone: "blue" },
          { label: "Điểm rủi ro cần xem", value: "2", tone: "amber" },
        ],
        [
          { title: "Chấm điểm gói monitor trung tâm", owner: "Tổ đấu thầu", due: "08/04/2026", status: "Đang chấm" },
          { title: "Trình duyệt mua bơm tiêm điện", owner: "BGĐ", due: "09/04/2026", status: "Chờ ký" },
          { title: "Rà điều khoản SLA bảo hành", owner: "Pháp chế", due: "13/04/2026", status: "Cần rà soát" },
        ],
        ["Hồ sơ pháp lý hợp lệ", "Điểm kỹ thuật đạt ngưỡng", "Biên bản duyệt mua sắm sẵn sàng"],
        ["/contracts", "/service-contracts"]
      ),
    ],
  },
  {
    id: "implementation-execution",
    title: "Khối 2. Triển khai và thực hiện",
    shortTitle: "Triển khai",
    description: "Quản lý lắp đặt, hồ sơ cấp phép và đào tạo người dùng sau đầu tư.",
    icon: Wrench,
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    ring: "#5eead4",
    modules: [
      buildModule(
        "implementation-execution",
        "installation-handover-acceptance",
        "Lắp đặt định danh, bàn giao nghiệm thu",
        "Điều phối lắp đặt, gán định danh thiết bị và bàn giao nghiệm thu cho đơn vị sử dụng.",
        "/installation",
        Wrench,
        [
          { label: "Lịch lắp đặt tuần này", value: "12", tone: "blue" },
          { label: "Đã nghiệm thu", value: "7", tone: "emerald" },
          { label: "Chờ mặt bằng", value: "3", tone: "amber" },
        ],
        [
          { title: "Lắp đặt monitor NICU", owner: "Đội triển khai", due: "08/04/2026", status: "Đã lên lịch" },
          { title: "Bàn giao máy siêu âm sản", owner: "Khoa Sản", due: "09/04/2026", status: "Chờ biên bản" },
          { title: "Nghiệm thu máy X-quang DR", owner: "HĐ nghiệm thu", due: "11/04/2026", status: "Đang thực hiện" },
        ],
        ["Mã tài sản đã gán", "Checklist lắp đặt đạt", "Biên bản nghiệm thu đủ chữ ký"],
        ["/installation", "/acceptance"]
      ),
      buildModule(
        "implementation-execution",
        "licensing-records",
        "Đăng ký cấp phép và hồ sơ",
        "Theo dõi hồ sơ đăng ký, giấy phép sử dụng và bộ tài liệu bàn giao pháp lý.",
        "/documents",
        FileCog,
        [
          { label: "Hồ sơ cấp phép", value: "14", tone: "blue" },
          { label: "Bộ hồ sơ hoàn chỉnh", value: "9", tone: "emerald" },
          { label: "Hồ sơ quá hạn", value: "1", tone: "rose" },
        ],
        [
          { title: "Nộp hồ sơ kiểm định X-quang", owner: "Pháp chế", due: "08/04/2026", status: "Chờ nộp" },
          { title: "Bổ sung CO/CQ monitor", owner: "Nhà cung cấp", due: "10/04/2026", status: "Thiếu chứng từ" },
          { title: "Lưu hồ sơ PACS nghiệm thu", owner: "Văn thư", due: "12/04/2026", status: "Đã số hóa" },
        ],
        ["Giấy phép còn hiệu lực", "CO/CQ đã lưu", "Hồ sơ số hóa đầy đủ"],
        ["/documents"]
      ),
      buildModule(
        "implementation-execution",
        "user-training",
        "Đào tạo người dùng",
        "Lập lịch đào tạo, theo dõi năng lực sử dụng và xác nhận bàn giao kiến thức cho khoa phòng.",
        "/training",
        GraduationCap,
        [
          { label: "Lớp đào tạo tháng này", value: "8", tone: "blue" },
          { label: "Tỷ lệ hoàn thành", value: "92%", tone: "emerald" },
          { label: "Ca cần đào tạo lại", value: "2", tone: "amber" },
        ],
        [
          { title: "Đào tạo máy thở sơ sinh", owner: "Clinical App", due: "08/04/2026", status: "Đủ học viên" },
          { title: "Bổ sung hướng dẫn monitor", owner: "Kỹ sư ứng dụng", due: "10/04/2026", status: "Đang chuẩn bị" },
          { title: "Đánh giá sau đào tạo ICU", owner: "Điều dưỡng trưởng", due: "11/04/2026", status: "Chờ khảo sát" },
        ],
        ["Danh sách học viên đã xác nhận", "Biên bản đào tạo có chữ ký", "Tài liệu hướng dẫn đã phát hành"]
      ),
    ],
  },
  {
    id: "operations-maintenance",
    title: "Khối 3. Vận hành bảo trì",
    shortTitle: "Vận hành",
    description: "Theo dõi hiệu suất, bảo trì, tuân thủ, phụ tùng và phân tích dự đoán.",
    icon: Activity,
    accent: "#c2410c",
    accentSoft: "#ffedd5",
    ring: "#fdba74",
    modules: [
      buildModule(
        "operations-maintenance",
        "performance-monitoring",
        "Theo dõi hiệu suất",
        "Theo dõi uptime, mức sử dụng và cảnh báo hiệu năng của thiết bị trọng yếu.",
        "/lifecycle",
        Gauge,
        [
          { label: "Uptime trung bình", value: "97.8%", tone: "emerald" },
          { label: "Thiết bị cảnh báo", value: "6", tone: "amber" },
          { label: "KPI đạt chuẩn", value: "84%", tone: "blue" },
        ],
        [
          { title: "Giám sát uptime MRI", owner: "BioMed", due: "Hôm nay", status: "Đang theo dõi" },
          { title: "Phân tích tải monitor trung tâm", owner: "IT y tế", due: "09/04/2026", status: "Chờ dữ liệu" },
          { title: "Rà soát alarm CT Scanner", owner: "Kỹ sư hình ảnh", due: "10/04/2026", status: "Có cảnh báo" },
        ],
        ["Thu thập log đủ 30 ngày", "KPI có ngưỡng cảnh báo", "Có biện pháp cho thiết bị suy giảm"],
        ["/lifecycle", "/assets"]
      ),
      buildModule(
        "operations-maintenance",
        "preventive-maintenance",
        "Bảo trì định kỳ",
        "Quản lý kế hoạch PM, nguồn lực thực hiện và tỷ lệ tuân thủ theo tháng.",
        "/maintenance/preventive",
        ClipboardCheck,
        [
          { label: "PM đến hạn", value: "23", tone: "amber" },
          { label: "Đã hoàn thành", value: "41", tone: "emerald" },
          { label: "Tuân thủ tháng", value: "89%", tone: "blue" },
        ],
        [
          { title: "PM máy gây mê OR5", owner: "KTV Minh", due: "08/04/2026", status: "Chờ vật tư" },
          { title: "PM monitor ICU cụm B", owner: "KTV Lan", due: "09/04/2026", status: "Đã phân công" },
          { title: "PM tủ lạnh vaccine", owner: "KTV Huy", due: "10/04/2026", status: "Đang thực hiện" },
        ],
        ["Lịch PM được duyệt", "Vật tư PM sẵn sàng", "Biên bản PM đóng đúng hạn"],
        ["/maintenance/preventive", "/pm-maintenance"]
      ),
      buildModule(
        "operations-maintenance",
        "repair-parts-software",
        "Sửa chữa phụ tùng và update phần mềm",
        "Theo dõi sửa chữa, thay thế linh kiện và các đợt cập nhật phần mềm thiết bị.",
        "/work-orders",
        Wrench,
        [
          { label: "Phiếu sửa chữa mở", value: "13", tone: "rose" },
          { label: "Phụ tùng chờ nhập", value: "7", tone: "amber" },
          { label: "Bản vá phần mềm", value: "4", tone: "blue" },
        ],
        [
          { title: "Thay pin monitor GE", owner: "Kho phụ tùng", due: "08/04/2026", status: "Chờ hàng" },
          { title: "Update firmware infusion pump", owner: "Vendor", due: "09/04/2026", status: "Đã hẹn lịch" },
          { title: "Sửa board nguồn ventilator", owner: "Xưởng kỹ thuật", due: "12/04/2026", status: "Đang sửa" },
        ],
        ["Có nguyên nhân sự cố", "Phụ tùng tương thích", "Đã test lại sau sửa/update"],
        ["/work-orders", "/spare-parts"]
      ),
      buildModule(
        "operations-maintenance",
        "post-inspection-compliance",
        "Hậu kiểm và tuân thủ",
        "Quản lý hậu kiểm chất lượng sau can thiệp kỹ thuật và mức độ tuân thủ vận hành.",
        "/inspection",
        ShieldCheck,
        [
          { label: "Ca hậu kiểm", value: "16", tone: "blue" },
          { label: "Đạt ngay lần 1", value: "12", tone: "emerald" },
          { label: "Cần CAPA", value: "2", tone: "amber" },
        ],
        [
          { title: "Hậu kiểm máy thở NICU", owner: "QA thiết bị", due: "08/04/2026", status: "Đang làm" },
          { title: "Rà soát tuân thủ checklist ICU", owner: "Điều dưỡng", due: "10/04/2026", status: "Chờ xác nhận" },
          { title: "Kiểm chứng sau sửa X-quang", owner: "Kỹ sư trưởng", due: "11/04/2026", status: "Đã lên lịch" },
        ],
        ["Có biên bản hậu kiểm", "Sai lệch có CAPA", "Tuân thủ được chấm theo khoa phòng"]
      ),
      buildModule(
        "operations-maintenance",
        "efficiency-calibration",
        "Hiệu năng và hiệu chuẩn",
        "Theo dõi hiệu năng thiết bị, lịch hiệu chuẩn và kết quả đạt chuẩn đo lường.",
        "/calibration",
        Activity,
        [
          { label: "Thiết bị cần hiệu chuẩn", value: "19", tone: "amber" },
          { label: "Đạt chuẩn", value: "92%", tone: "emerald" },
          { label: "Thiết bị lệch chuẩn", value: "3", tone: "rose" },
        ],
        [
          { title: "Hiệu chuẩn syringe pump", owner: "Lab đo lường", due: "08/04/2026", status: "Đang chạy" },
          { title: "Kiểm định monitor SpO2", owner: "Vendor", due: "10/04/2026", status: "Chờ hồ sơ" },
          { title: "Rà sai số máy điện tim", owner: "KTV Hưng", due: "11/04/2026", status: "Cần đánh giá lại" },
        ],
        ["Có chứng chỉ hiệu chuẩn", "Sai số trong ngưỡng", "Lịch tái hiệu chuẩn đã khóa"]
      ),
      buildModule(
        "operations-maintenance",
        "corrective-maintenance",
        "CM",
        "Điều phối corrective maintenance, mức độ ưu tiên sự cố và thời gian khắc phục.",
        "/maintenance/corrective",
        Stethoscope,
        [
          { label: "CM khẩn", value: "5", tone: "rose" },
          { label: "MTTR trung bình", value: "6.2 giờ", tone: "blue" },
          { label: "Đóng trong SLA", value: "87%", tone: "emerald" },
        ],
        [
          { title: "CM monitor phòng mổ 2", owner: "On-call BioMed", due: "Hôm nay", status: "Khẩn" },
          { title: "CM máy siêu âm tim", owner: "Vendor", due: "08/04/2026", status: "Đã nhận việc" },
          { title: "CM tủ ấm sơ sinh", owner: "KTV trực", due: "09/04/2026", status: "Đang xử lý" },
        ],
        ["Phân loại mức độ sự cố", "SLA được theo dõi", "Có biên bản khắc phục nguyên nhân"],
        ["/maintenance/corrective", "/cm-maintenance"]
      ),
      buildModule(
        "operations-maintenance",
        "inventory-spare-parts",
        "Theo dõi tồn kho và phụ tùng",
        "Quản lý tồn kho phụ tùng, mức tồn tối thiểu và lịch sử xuất nhập cho sửa chữa.",
        "/spare-parts",
        PackageSearch,
        [
          { label: "Mã phụ tùng", value: "246", tone: "blue" },
          { label: "Sắp dưới min", value: "17", tone: "amber" },
          { label: "Giá trị tồn", value: "3.4 tỷ", tone: "emerald" },
        ],
        [
          { title: "Đặt rotor máy hút dịch", owner: "Kho", due: "08/04/2026", status: "Thiếu tồn" },
          { title: "Đối soát board nguồn monitor", owner: "Mua sắm", due: "09/04/2026", status: "Đang đối soát" },
          { title: "Kiểm kê kit PM quý II", owner: "Thủ kho", due: "12/04/2026", status: "Đang kiểm kê" },
        ],
        ["Có tồn tối thiểu/tối đa", "Theo dõi hạn dùng", "Phụ tùng gắn với thiết bị tương thích"]
      ),
      buildModule(
        "operations-maintenance",
        "compliance-monitoring",
        "Theo dõi tuân thủ",
        "Tổng hợp tuân thủ quy trình, giấy phép, đào tạo và các chuẩn vận hành liên quan.",
        "/inspection",
        ScanSearch,
        [
          { label: "Chỉ số tuân thủ", value: "91%", tone: "emerald" },
          { label: "Điểm chưa đạt", value: "8", tone: "amber" },
          { label: "Audit sắp tới", value: "3", tone: "blue" },
        ],
        [
          { title: "Rà nhật ký vận hành X-quang", owner: "QA", due: "08/04/2026", status: "Đang rà soát" },
          { title: "Đối chiếu đào tạo người dùng", owner: "HR y tế", due: "09/04/2026", status: "Chờ tổng hợp" },
          { title: "Chuẩn bị audit nội bộ", owner: "Compliance", due: "14/04/2026", status: "Đang chuẩn bị" },
        ],
        ["Có checklist tuân thủ", "Điểm lệch có người phụ trách", "Audit trail được lưu"],
        ["/inspection", "/documents"]
      ),
      buildModule(
        "operations-maintenance",
        "predictive-analytics",
        "Phân tích dự đoán",
        "Theo dõi xu hướng hỏng hóc, dự báo nhu cầu vật tư và ưu tiên thay thế dựa trên dữ liệu.",
        "/reports",
        BarChart3,
        [
          { label: "Thiết bị rủi ro cao", value: "9", tone: "rose" },
          { label: "Dự báo thay thế", value: "4 quý", tone: "blue" },
          { label: "Độ chính xác mô hình", value: "81%", tone: "emerald" },
        ],
        [
          { title: "Dự báo lỗi bơm tiêm điện", owner: "Data analyst", due: "09/04/2026", status: "Đang học dữ liệu" },
          { title: "Xếp hạng rủi ro ventilator", owner: "BioMed lead", due: "10/04/2026", status: "Chờ review" },
          { title: "Đề xuất thay thế monitor cũ", owner: "Ban đầu tư", due: "15/04/2026", status: "Đã sinh báo cáo" },
        ],
        ["Có dữ liệu lịch sử đủ dài", "Mô hình có ngưỡng tin cậy", "Kết quả gắn được vào kế hoạch"]
      ),
    ],
  },
  {
    id: "disposal-retirement",
    title: "Khối 4. Thanh lý và thải loại",
    shortTitle: "Thanh lý",
    description: "Theo dõi ngưng sử dụng, điều chuyển, thanh lý và kết thúc vòng đời tài sản.",
    icon: Trash2,
    accent: "#7c2d12",
    accentSoft: "#fee2e2",
    ring: "#fca5a5",
    modules: [
      buildModule(
        "disposal-retirement",
        "decommission-transfer",
        "Ngưng sử dụng và điều chuyển",
        "Quản lý thiết bị ngưng sử dụng tạm thời, thu hồi và điều chuyển nội bộ trước khi thanh lý.",
        "/transfers",
        ArrowRightLeft,
        [
          { label: "Yêu cầu điều chuyển", value: "7", tone: "blue" },
          { label: "Thiết bị chờ thu hồi", value: "5", tone: "amber" },
          { label: "Đã tái phân bổ", value: "11", tone: "emerald" },
        ],
        [
          { title: "Thu hồi monitor khoa Nhi", owner: "Kho thiết bị", due: "08/04/2026", status: "Đang lấy hàng" },
          { title: "Điều chuyển bơm tiêm ICU sang NICU", owner: "Điều phối", due: "09/04/2026", status: "Chờ duyệt" },
          { title: "Khóa trạng thái sử dụng ECG cũ", owner: "Admin tài sản", due: "10/04/2026", status: "Đã yêu cầu" },
        ],
        ["Có biên bản ngưng sử dụng", "Đã cập nhật vị trí mới", "Trạng thái tài sản được khóa đúng"],
        ["/transfers", "/assets"]
      ),
      buildModule(
        "disposal-retirement",
        "asset-disposal",
        "Thanh lý",
        "Theo dõi phê duyệt thanh lý, chứng từ thu hồi và tình trạng hoàn tất loại bỏ tài sản.",
        "/disposal",
        HandCoins,
        [
          { label: "Hồ sơ thanh lý", value: "12", tone: "blue" },
          { label: "Đã hoàn tất", value: "6", tone: "emerald" },
          { label: "Chờ phê duyệt", value: "3", tone: "amber" },
        ],
        [
          { title: "Thanh lý monitor GE đời cũ", owner: "Hội đồng thanh lý", due: "08/04/2026", status: "Chờ họp" },
          { title: "Đối chiếu giá trị thu hồi", owner: "Tài chính", due: "11/04/2026", status: "Đang đối chiếu" },
          { title: "Lưu chứng từ tiêu hủy", owner: "Văn thư", due: "12/04/2026", status: "Chờ hồ sơ" },
        ],
        ["Có quyết định thanh lý", "Chứng từ thu hồi/tiêu hủy đầy đủ", "Đã khóa vòng đời tài sản"]
      ),
    ],
  },
]

export const lifecycleBlockMap = new Map(lifecycleBlocks.map((block) => [block.id, block]))
export const lifecycleModuleMap = new Map(
  lifecycleBlocks.flatMap((block) => block.modules.map((module) => [module.slug, module] as const))
)

export function getLifecycleModuleBySlug(slug: string) {
  return lifecycleModuleMap.get(slug)
}

export function getLifecycleBlockByModuleSlug(slug: string) {
  return lifecycleBlocks.find((block) => block.modules.some((module) => module.slug === slug))
}

function matchesPath(pathname: string, route: string, matchers?: string[]) {
  const candidates = [route, ...(matchers ?? [])]

  return candidates.some((candidate) => pathname === candidate || pathname.startsWith(`${candidate}/`))
}

export function getLifecycleModuleByPathname(pathname: string) {
  return lifecycleBlocks
    .flatMap((block) => block.modules)
    .find((module) => matchesPath(pathname, module.route, module.matchers))
}

export function getLifecycleBlockByPathname(pathname: string) {
  return lifecycleBlocks.find((block) =>
    block.modules.some((module) => matchesPath(pathname, module.route, module.matchers))
  )
}

export function getModuleSlugFromPathname(pathname: string) {
  const match = pathname.match(/^\/modules\/([^/]+)/)
  return match?.[1] ?? null
}
