export type {
  LifecycleBlock,
  LifecycleModule,
  ModuleHighlight,
  ModuleWorkItem,
} from "@/lib/data/lifecycle/mock-source"

import { getLifecycleCatalogSync, getLifecycleBlockByModuleSlugFromBlocks, getLifecycleBlockByPathnameFromBlocks, getLifecycleModuleByPathnameFromBlocks, getLifecycleModuleBySlugFromBlocks } from "@/lib/data/lifecycle/repository"

const syncCatalog = getLifecycleCatalogSync()

export const lifecycleBlocks = syncCatalog.blocks
export const lifecycleBlockMap = new Map(lifecycleBlocks.map((block) => [block.id, block] as const))
export const lifecycleModuleMap = new Map(
  lifecycleBlocks.flatMap((block) => block.modules.map((module) => [module.slug, module] as const))
)

export function getLifecycleModuleBySlug(slug: string) {
  return getLifecycleModuleBySlugFromBlocks(lifecycleBlocks, slug)
}

export function getLifecycleBlockByModuleSlug(slug: string) {
  return getLifecycleBlockByModuleSlugFromBlocks(lifecycleBlocks, slug)
}

export function getLifecycleModuleByPathname(pathname: string) {
  return getLifecycleModuleByPathnameFromBlocks(lifecycleBlocks, pathname)
}

export function getLifecycleBlockByPathname(pathname: string) {
  return getLifecycleBlockByPathnameFromBlocks(lifecycleBlocks, pathname)
}

export function getModuleSlugFromPathname(pathname: string) {
  const match = pathname.match(/^\/modules\/([^/]+)/)
  return match?.[1] ?? null
}