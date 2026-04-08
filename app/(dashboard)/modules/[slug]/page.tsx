import { notFound } from "next/navigation"

import { ModuleScreen } from "@/components/lifecycle/module-screen"
import { getLifecycleBlockByModuleSlug, getLifecycleModuleBySlug } from "@/lib/data/lifecycle/repository"

export default async function LifecycleModulePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [module, block] = await Promise.all([
    getLifecycleModuleBySlug(slug),
    getLifecycleBlockByModuleSlug(slug),
  ])

  if (!module || !block) {
    notFound()
  }

  return <ModuleScreen block={block} module={module} />
}
