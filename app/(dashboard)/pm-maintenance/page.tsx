import { redirect } from "next/navigation"
export default function LegacyPmMaintenancePage() {
  redirect("/maintenance/preventive")
}
