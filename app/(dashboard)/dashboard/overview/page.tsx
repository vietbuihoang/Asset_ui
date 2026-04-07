import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { UpcomingMaintenance } from "@/components/dashboard/upcoming-maintenance"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { SystemAlerts } from "@/components/dashboard/system-alerts"
import { LowStockParts } from "@/components/dashboard/low-stock-parts"

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1A202C]">Tổng quan hệ thống</h1>
        <p className="text-muted-foreground">Dashboard cũ được giữ lại tại route riêng để theo dõi tổng hợp.</p>
      </div>

      <DashboardStats />
      <DashboardCharts />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpcomingMaintenance />
        <RecentActivity />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SystemAlerts />
        <LowStockParts />
      </div>
    </div>
  )
}
