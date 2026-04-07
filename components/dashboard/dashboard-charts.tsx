"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Sector,
  AreaChart,
  Area,
} from "recharts"
import { Activity, ShieldCheck, Wrench, TimerReset } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const statusData = [
  { name: "Đang sử dụng", value: 2456, color: "#27AE60" },
  { name: "Đang bảo trì", value: 89, color: "#F2994A" },
  { name: "Chờ lắp đặt", value: 34, color: "#9B51E0" },
  { name: "Chờ nghiệm thu", value: 23, color: "#2F80ED" },
  { name: "Ngừng sử dụng", value: 45, color: "#EB5757" },
]

const departmentData = [
  { name: "Hồi sức", pm: 45, cm: 12, assets: 120 },
  { name: "Ngoại", pm: 38, cm: 8, assets: 95 },
  { name: "Nội", pm: 32, cm: 15, assets: 110 },
  { name: "Sản", pm: 28, cm: 6, assets: 72 },
  { name: "Nhi", pm: 25, cm: 10, assets: 68 },
  { name: "XN", pm: 42, cm: 18, assets: 88 },
  { name: "CĐHA", pm: 35, cm: 14, assets: 140 },
]

const categoryData = [
  { name: "Chẩn đoán hình ảnh", value: 420, color: "#2F80ED" },
  { name: "Xét nghiệm", value: 380, color: "#27AE60" },
  { name: "Hồi sức cấp cứu", value: 520, color: "#F2994A" },
  { name: "Phẫu thuật", value: 340, color: "#9B51E0" },
  { name: "Vật lý trị liệu", value: 180, color: "#EB5757" },
  { name: "Khác", value: 1007, color: "#718096" },
]

const downtimeData = [
  { month: "T1", hours: 120 },
  { month: "T2", hours: 95 },
  { month: "T3", hours: 140 },
  { month: "T4", hours: 85 },
  { month: "T5", hours: 110 },
  { month: "T6", hours: 75 },
  { month: "T7", hours: 90 },
  { month: "T8", hours: 105 },
  { month: "T9", hours: 65 },
  { month: "T10", hours: 80 },
  { month: "T11", hours: 70 },
  { month: "T12", hours: 55 },
]

// Mock dữ liệu downtime theo khoa/phòng
const downtimeByDepartment: Record<string, { month: string; hours: number }[]> = {
  "Hồi sức": [
    { month: "T1", hours: 18 },
    { month: "T2", hours: 15 },
    { month: "T3", hours: 21 },
    { month: "T4", hours: 14 },
    { month: "T5", hours: 17 },
    { month: "T6", hours: 11 },
    { month: "T7", hours: 13 },
    { month: "T8", hours: 16 },
    { month: "T9", hours: 9 },
    { month: "T10", hours: 10 },
    { month: "T11", hours: 8 },
    { month: "T12", hours: 7 },
  ],
  "Ngoại": [
    { month: "T1", hours: 12 },
    { month: "T2", hours: 9 },
    { month: "T3", hours: 14 },
    { month: "T4", hours: 10 },
    { month: "T5", hours: 11 },
    { month: "T6", hours: 8 },
    { month: "T7", hours: 9 },
    { month: "T8", hours: 10 },
    { month: "T9", hours: 7 },
    { month: "T10", hours: 8 },
    { month: "T11", hours: 6 },
    { month: "T12", hours: 5 },
  ],
  "Nội": [
    { month: "T1", hours: 15 },
    { month: "T2", hours: 12 },
    { month: "T3", hours: 18 },
    { month: "T4", hours: 11 },
    { month: "T5", hours: 14 },
    { month: "T6", hours: 10 },
    { month: "T7", hours: 12 },
    { month: "T8", hours: 13 },
    { month: "T9", hours: 8 },
    { month: "T10", hours: 9 },
    { month: "T11", hours: 8 },
    { month: "T12", hours: 6 },
  ],
  "Sản": [
    { month: "T1", hours: 8 },
    { month: "T2", hours: 7 },
    { month: "T3", hours: 10 },
    { month: "T4", hours: 6 },
    { month: "T5", hours: 8 },
    { month: "T6", hours: 5 },
    { month: "T7", hours: 6 },
    { month: "T8", hours: 7 },
    { month: "T9", hours: 5 },
    { month: "T10", hours: 5 },
    { month: "T11", hours: 4 },
    { month: "T12", hours: 3 },
  ],
  "Nhi": [
    { month: "T1", hours: 9 },
    { month: "T2", hours: 8 },
    { month: "T3", hours: 11 },
    { month: "T4", hours: 7 },
    { month: "T5", hours: 9 },
    { month: "T6", hours: 6 },
    { month: "T7", hours: 7 },
    { month: "T8", hours: 8 },
    { month: "T9", hours: 5 },
    { month: "T10", hours: 6 },
    { month: "T11", hours: 5 },
    { month: "T12", hours: 4 },
  ],
  "XN": [
    { month: "T1", hours: 14 },
    { month: "T2", hours: 11 },
    { month: "T3", hours: 17 },
    { month: "T4", hours: 10 },
    { month: "T5", hours: 13 },
    { month: "T6", hours: 9 },
    { month: "T7", hours: 10 },
    { month: "T8", hours: 12 },
    { month: "T9", hours: 7 },
    { month: "T10", hours: 8 },
    { month: "T11", hours: 7 },
    { month: "T12", hours: 6 },
  ],
  "CĐHA": [
    { month: "T1", hours: 22 },
    { month: "T2", hours: 18 },
    { month: "T3", hours: 25 },
    { month: "T4", hours: 16 },
    { month: "T5", hours: 20 },
    { month: "T6", hours: 14 },
    { month: "T7", hours: 17 },
    { month: "T8", hours: 19 },
    { month: "T9", hours: 12 },
    { month: "T10", hours: 14 },
    { month: "T11", hours: 12 },
    { month: "T12", hours: 10 },
  ],
}

const departmentIncidentStats: Record<
  string,
  { breakdownCount: number; repairCount: number }
> = {
  "Hồi sức": { breakdownCount: 8, repairCount: 9 },
  "Ngoại": { breakdownCount: 6, repairCount: 7 },
  "Nội": { breakdownCount: 7, repairCount: 8 },
  "Sản": { breakdownCount: 4, repairCount: 5 },
  "Nhi": { breakdownCount: 5, repairCount: 6 },
  "XN": { breakdownCount: 7, repairCount: 8 },
  "CĐHA": { breakdownCount: 11, repairCount: 12 },
}

const RADIAN = Math.PI / 180

type PieLabelProps = {
  cx?: number
  cy?: number
  midAngle?: number
  innerRadius?: number
  outerRadius?: number
  percent?: number
  value?: number
}

type ActiveShapeProps = {
  cx?: number
  cy?: number
  innerRadius?: number
  outerRadius?: number
  startAngle?: number
  endAngle?: number
  fill?: string
}

function renderDonutLabel({
  cx = 0,
  cy = 0,
  midAngle = 0,
  innerRadius = 0,
  outerRadius = 0,
  percent = 0,
  value = 0,
}: PieLabelProps) {
  if (percent < 0.03) return null

  const radius = innerRadius + (outerRadius - innerRadius) * 0.55
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text
      x={x}
      y={y}
      fill="#FFFFFF"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {value.toLocaleString("vi-VN")}
    </text>
  )
}
function CustomPieTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{
    value: number
    name: string
    payload: { color: string }
  }>
}) {
  if (!active || !payload || !payload.length) return null

  const item = payload[0]

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 shadow-md">
      <div className="flex items-center gap-2 text-xs">
        <div
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.payload.color }}
        />
        <span className="font-medium text-foreground">{item.name}</span>
      </div>
      <div className="mt-1 text-sm font-semibold text-foreground">
        {item.value.toLocaleString("vi-VN")}
      </div>
    </div>
  )
}
function renderPieLabel({
  cx = 0,
  cy = 0,
  midAngle = 0,
  outerRadius = 0,
  percent = 0,
  value = 0,
}: PieLabelProps) {
  if (percent < 0.06) return null

  const radius = outerRadius * 0.68
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text
      x={x}
      y={y}
      fill="#FFFFFF"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {value.toLocaleString("vi-VN")}
    </text>
  )
}

function renderActiveDonutShape(props: ActiveShapeProps) {
  const {
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    fill = "#000",
  } = props

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  )
}

function renderActivePieShape(props: ActiveShapeProps) {
  const {
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    fill = "#000",
  } = props

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  )
}

function formatPercent(value: number, digits = 2) {
  return `${value.toFixed(digits)}%`
}

function formatHours(value: number, digits = 1) {
  return `${value.toFixed(digits)}h`
}

export function DashboardCharts() {
  const [activeStatusIndex, setActiveStatusIndex] = useState<number | null>(null)
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  const totalStatus = statusData.reduce((sum, item) => sum + item.value, 0)
  const totalCategory = categoryData.reduce((sum, item) => sum + item.value, 0)

  const selectedDepartmentInfo = departmentData.find(
    (dept) => dept.name === selectedDepartment
  )

  const currentDowntimeData = useMemo(() => {
    if (selectedDepartment === "all") return downtimeData
    return downtimeByDepartment[selectedDepartment] || []
  }, [selectedDepartment])

  const totalDevices =
    selectedDepartment === "all"
      ? totalStatus
      : (selectedDepartmentInfo?.assets ?? 0)

  const totalDowntimeHours = currentDowntimeData.reduce(
    (sum, item) => sum + item.hours,
    0
  )

  const periodHours = 12 * 30 * 24

  const breakdownCount =
    selectedDepartment === "all"
      ? Object.values(departmentIncidentStats).reduce(
        (sum, item) => sum + item.breakdownCount,
        0
      )
      : (departmentIncidentStats[selectedDepartment]?.breakdownCount ?? 0)

  const repairCount =
    selectedDepartment === "all"
      ? Object.values(departmentIncidentStats).reduce(
        (sum, item) => sum + item.repairCount,
        0
      )
      : (departmentIncidentStats[selectedDepartment]?.repairCount ?? 0)

  const totalAvailableHours = totalDevices * periodHours
  const downtimeRate =
    totalAvailableHours > 0 ? (totalDowntimeHours / totalAvailableHours) * 100 : 0
  const availability = Math.max(0, 100 - downtimeRate)
  const mttr = repairCount > 0 ? totalDowntimeHours / repairCount : 0

  // Thay MTBF bằng chỉ số dễ hiểu hơn
  const avgDowntimePerDevice =
    totalDevices > 0 ? totalDowntimeHours / totalDevices : 0

  const downtimeKpis = [
    {
      title: "Tỷ lệ sẵn sàng",
      value: formatPercent(availability, 2),
      desc: "Availability",
      icon: ShieldCheck,
      valueClass: "text-green-600",
      iconWrap: "bg-green-50 text-green-600",
    },
    {
      title: "Tỷ lệ downtime",
      value: formatPercent(downtimeRate, 3),
      desc: "Downtime Rate",
      icon: Activity,
      valueClass: "text-red-600",
      iconWrap: "bg-red-50 text-red-600",
    },
    {
      title: "MTTR",
      value: formatHours(mttr, 1),
      desc: "Thời gian sửa chữa TB",
      icon: Wrench,
      valueClass: "text-amber-600",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      title: "Downtime TB/TB",
      value: formatHours(avgDowntimePerDevice, 2),
      desc: "Bình quân trên mỗi thiết bị",
      icon: TimerReset,
      valueClass: "text-blue-600",
      iconWrap: "bg-blue-50 text-blue-600",
    },
  ]

  const downtimeTrendData = currentDowntimeData.map((item) => ({
    ...item,
    rate: totalDevices > 0 ? (item.hours / (totalDevices * 30 * 24)) * 100 : 0,
  }))

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Phân bố trạng thái</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={120}
                  outerRadius={180}
                  paddingAngle={1}
                  dataKey="value"
                  labelLine={false}
                  label={renderDonutLabel}
                  activeIndex={activeStatusIndex ?? -1}
                  activeShape={renderActiveDonutShape}
                  onMouseEnter={(_, index) => setActiveStatusIndex(index)}
                  onMouseLeave={() => setActiveStatusIndex(null)}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`status-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [
                    value.toLocaleString("vi-VN"),
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-xl font-bold text-foreground">
                {totalStatus.toLocaleString("vi-VN")}
              </div>
              <div className="text-xs text-muted-foreground">Tổng tài sản</div>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            {statusData.map((item, index) => (
              <div
                key={item.name}
                className={`flex items-center justify-between rounded px-1 py-1 text-xs transition-colors ${activeStatusIndex === index ? "bg-muted/50" : ""
                  }`}
                onMouseEnter={() => setActiveStatusIndex(index)}
                onMouseLeave={() => setActiveStatusIndex(null)}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium">{item.value.toLocaleString("vi-VN")}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Bảo trì theo khoa</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={450}>
            <BarChart data={departmentData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" fontSize={10} />
              <YAxis dataKey="name" type="category" fontSize={10} width={40} />
              <Tooltip />
              <Bar dataKey="pm" fill="#2F80ED" name="PM" radius={[0, 2, 2, 0]} />
              <Bar dataKey="cm" fill="#F2994A" name="CM" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-[#DDE3EA] bg-white">
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium">Cơ cấu nhóm thiết bị</CardTitle>
  </CardHeader>
  <CardContent>
    <div className="relative h-[450px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={140}
            paddingAngle={1}
            dataKey="value"
            labelLine={false}
            label={renderPieLabel}
            activeIndex={activeCategoryIndex ?? -1}
            activeShape={renderActivePieShape}
            onMouseEnter={(_, index) => setActiveCategoryIndex(index)}
            onMouseLeave={() => setActiveCategoryIndex(null)}
          >
            {categoryData.map((entry, index) => (
              <Cell key={`category-cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            cursor={false}
            content={<CustomPieTooltip />}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
            formatter={(value: number, name: string) => [
              value.toLocaleString("vi-VN"),
              name,
            ]}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-lg font-bold text-foreground">
          {totalCategory.toLocaleString("vi-VN")}
        </div>
        <div className="text-[11px] text-muted-foreground">Tổng thiết bị</div>
      </div>
    </div>

    <div className="mt-2 space-y-1">
      {categoryData.map((item, index) => (
        <div
          key={item.name}
          className={`flex items-center justify-between rounded px-1 py-1 text-xs transition-colors ${
            activeCategoryIndex === index ? "bg-muted/50" : ""
          }`}
          onMouseEnter={() => setActiveCategoryIndex(index)}
          onMouseLeave={() => setActiveCategoryIndex(null)}
        >
          <div className="flex min-w-0 items-center gap-2">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate text-muted-foreground">{item.name}</span>
          </div>
          <span className="font-medium">{item.value.toLocaleString("vi-VN")}</span>
        </div>
      ))}
    </div>
  </CardContent>
</Card>

      <Card className="border-[#DDE3EA] bg-white">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-sm font-medium">KPI Downtime thiết bị</CardTitle>
            <div className="w-[150px]">
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Chọn khoa/phòng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toàn viện</SelectItem>
                  {departmentData.map((dept) => (
                    <SelectItem key={dept.name} value={dept.name}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {downtimeKpis.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E8EDF3] bg-[#FAFCFE] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {item.title}
                      </p>
                      <p className={`mt-1 text-xl font-semibold ${item.valueClass}`}>
                        {item.value}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                    <div className={`rounded-lg p-2 ${item.iconWrap}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-4 rounded-xl border border-dashed border-[#DDE3EA] bg-muted/20 p-3 text-xs text-muted-foreground">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="font-medium text-foreground">Phạm vi:</span>{" "}
                {selectedDepartment === "all" ? "Toàn viện" : selectedDepartment}
              </div>
              <div>
                <span className="font-medium text-foreground">Tổng thiết bị:</span>{" "}
                {totalDevices.toLocaleString("vi-VN")}
              </div>
              <div>
                <span className="font-medium text-foreground">Tổng downtime:</span>{" "}
                {totalDowntimeHours.toLocaleString("vi-VN")}h
              </div>
              <div>
                <span className="font-medium text-foreground">Số sự cố:</span>{" "}
                {breakdownCount.toLocaleString("vi-VN")}
              </div>
              <div>
                <span className="font-medium text-foreground">Lượt sửa chữa:</span>{" "}
                {repairCount.toLocaleString("vi-VN")}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#E8EDF3] bg-[#FAFCFE] p-3">
            <div className="mb-3">
              <p className="text-xs font-medium text-foreground">
                Xu hướng Downtime theo tháng
              </p>
              <p className="text-[11px] text-muted-foreground">
                Tỷ lệ downtime trên tổng số thiết bị của phạm vi đã chọn
              </p>
            </div>

            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={downtimeTrendData}>
                <defs>
                  <linearGradient id="downtimeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EB5757" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#EB5757" stopOpacity={0.03} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />

                <XAxis
                  dataKey="month"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={44}
                  tickFormatter={(value) => `${Number(value).toFixed(2)}%`}
                />

                <Tooltip
                  formatter={(value: number, name: string) => {
                    if (name === "rate") {
                      return [`${value.toFixed(3)}%`, "Tỷ lệ downtime"]
                    }
                    return [value, name]
                  }}
                  labelFormatter={(label, payload) => {
                    const item = payload?.[0]?.payload
                    if (!item) return `Tháng ${label}`
                    return `Tháng ${label} • ${item.hours} giờ downtime`
                  }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#EB5757"
                  strokeWidth={2}
                  fill="url(#downtimeFill)"
                  dot={{ r: 3, fill: "#EB5757" }}
                  activeDot={{ r: 5, fill: "#EB5757" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}