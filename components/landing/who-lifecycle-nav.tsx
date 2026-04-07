"use client"

import Link from "next/link"

type Segment = {
  label: string
  subLabel?: string
  href: string
  color: string
}

const segments: Segment[] = [
  { label: "Phase 1", subLabel: "Lập kế hoạch", href: "/planning", color: "#27C5B8" },
  { label: "Phase 2", subLabel: "Ngân sách & nguồn vốn", href: "/budgeting", color: "#26B3D9" },
  { label: "Phase 3", subLabel: "Đánh giá công nghệ", href: "/technology-assessment", color: "#3182F6" },
  { label: "Phase 4", subLabel: "Mua sắm & hậu cần", href: "/reception", color: "#4F63F6" },
  { label: "Phase 5", subLabel: "Lắp đặt & chạy thử", href: "/installation", color: "#7657F6" },
  { label: "Phase 6", subLabel: "Đào tạo", href: "/training", color: "#A45AF7" },
  { label: "Phase 7", subLabel: "Vận hành", href: "/assets", color: "#D95CC6" },
  { label: "Phase 8", subLabel: "Bảo trì", href: "/maintenance/preventive", color: "#FF7A59" },
  { label: "Phase 9", subLabel: "Thanh lý", href: "/disposal", color: "#F2C94C" },
]

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

function describeDonutSegment(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, outerRadius, endAngle)
  const outerEnd = polarToCartesian(cx, cy, outerRadius, startAngle)
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle)
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endAngle)

  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ")
}

function getTextPosition(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number
) {
  const midAngle = (startAngle + endAngle) / 2
  const radius = (innerRadius + outerRadius) / 2
  return polarToCartesian(cx, cy, radius, midAngle)
}

function splitLabel(text: string, maxLength = 16) {
  const words = text.split(" ")
  const lines: string[] = []
  let current = ""

  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length <= maxLength) {
      current = next
    } else {
      if (current) lines.push(current)
      current = word
    }
  }

  if (current) lines.push(current)
  return lines.slice(0, 3)
}

function lightenColor(hex: string, percent: number) {
  const num = Number.parseInt(hex.replace("#", ""), 16)
  const amt = Math.round(2.55 * percent)
  const r = Math.min(255, (num >> 16) + amt)
  const g = Math.min(255, ((num >> 8) & 0x00ff) + amt)
  const b = Math.min(255, (num & 0x0000ff) + amt)
  return `rgb(${r}, ${g}, ${b})`
}

export default function WhoLifecycleNav() {
  const cx = 460
  const cy = 460
  const innerRadius = 180
  const outerRadius = 405
  const centerRadius = 160
  const segmentAngle = 360 / segments.length

  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1400px] rounded-[36px] border border-white/10 bg-white/85 p-6 shadow-[0_30px_120px_rgba(15,23,42,0.18)] backdrop-blur-xl lg:p-10">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">
            WHO Lifecycle Navigation
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            Vòng đời trang thiết bị y tế tương tác
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-600 lg:text-lg">
            Điều hướng trực tiếp từ chuẩn WHO sang từng chức năng nghiệp vụ của AssetCore.
            Bấm vào trung tâm để vào bảng điều khiển tổng quan, hoặc chọn từng giai đoạn
            để đi đến phân hệ tương ứng.
          </p>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 920 920"
            className="mx-auto h-auto w-[1120px] max-w-full"
          >
            <defs>
              <filter id="shadow-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#0f172a" floodOpacity="0.14" />
              </filter>

              <filter id="shadow-center" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="16" stdDeviation="24" floodColor="#1e293b" floodOpacity="0.18" />
              </filter>

              <radialGradient id="centerGlow" cx="50%" cy="45%" r="65%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="60%" stopColor="#0b1b3b" />
                <stop offset="100%" stopColor="#081226" />
              </radialGradient>

              {segments.map((segment, index) => (
                <linearGradient
                  key={`gradient-${index}`}
                  id={`segment-gradient-${index}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={lightenColor(segment.color, 12)} />
                  <stop offset="100%" stopColor={segment.color} />
                </linearGradient>
              ))}
            </defs>

            <circle
              cx={cx}
              cy={cy}
              r={outerRadius + 14}
              fill="#ffffff"
              opacity="0.7"
            />

            {segments.map((segment, index) => {
              const startAngle = index * segmentAngle
              const endAngle = startAngle + segmentAngle
              const path = describeDonutSegment(
                cx,
                cy,
                innerRadius,
                outerRadius,
                startAngle,
                endAngle
              )

              const textPos = getTextPosition(
                cx,
                cy,
                innerRadius,
                outerRadius,
                startAngle,
                endAngle
              )

              const lines = splitLabel(segment.subLabel || "", 16)

              return (
                <g key={segment.href} filter="url(#shadow-soft)">
                  <Link href={segment.href}>
                    <path
                      d={path}
                      fill={`url(#segment-gradient-${index})`}
                      stroke="#ffffff"
                      strokeWidth="5"
                      className="cursor-pointer transition-all duration-300 hover:brightness-110"
                    />
                  </Link>

                  <text
                    x={textPos.x}
                    y={textPos.y - (lines.length > 1 ? 22 : 12)}
                    textAnchor="middle"
                    fontSize="20"
                    fontWeight="800"
                    fill="#ffffff"
                    className="pointer-events-none select-none"
                  >
                    {segment.label}
                  </text>

                  {lines.map((line, lineIndex) => (
                    <text
                      key={`${segment.href}-${lineIndex}`}
                      x={textPos.x}
                      y={textPos.y + 8 + lineIndex * 19}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="600"
                      fill="rgba(255,255,255,0.96)"
                      className="pointer-events-none select-none"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              )
            })}

            <circle
              cx={cx}
              cy={cy}
              r={centerRadius + 16}
              fill="#ffffff"
              opacity="0.82"
            />

            <Link href="/dashboard">
              <circle
                cx={cx}
                cy={cy}
                r={centerRadius}
                fill="url(#centerGlow)"
                stroke="#ffffff"
                strokeWidth="6"
                filter="url(#shadow-center)"
                className="cursor-pointer transition-all duration-300 hover:opacity-95"
              />
            </Link>

            <text
              x={cx}
              y={cy - 26}
              textAnchor="middle"
              fontSize="40"
              fontWeight="900"
              fill="#ffffff"
              className="pointer-events-none select-none"
            >
              AssetCore
            </text>

            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fill="#bfdbfe"
              className="pointer-events-none select-none"
            >
              WHO Driven Asset Lifecycle Platform
            </text>

            <text
              x={cx}
              y={cy + 38}
              textAnchor="middle"
              fontSize="18"
              fontWeight="500"
              fill="#e2e8f0"
              className="pointer-events-none select-none"
            >
              Bấm để vào Dashboard
            </text>
          </svg>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {segments.map((segment) => (
            <Link
              key={segment.href}
              href={segment.href}
              className="group rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div
                  className="mt-1 h-3.5 w-3.5 rounded-full shadow-sm"
                  style={{ backgroundColor: segment.color }}
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900">
                    {segment.label}
                  </div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">
                    {segment.subLabel}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}