import { notFound } from "next/navigation"

import { ModuleScreen } from "@/components/lifecycle/module-screen"
import { getLifecycleBlockByModuleSlug, getLifecycleModuleBySlug } from "@/lib/lifecycle-modules"

export default async function LifecycleModulePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const module = getLifecycleModuleBySlug(slug)
  const block = getLifecycleBlockByModuleSlug(slug)

  if (!module || !block) {
    notFound()
  }

  return <ModuleScreen block={block} module={module} />
}
