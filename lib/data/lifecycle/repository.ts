import { lifecycleBlockMap, lifecycleBlocks as mockLifecycleBlocks, lifecycleModuleMap, type LifecycleBlock, type LifecycleModule } from "./mock-source"

export type LifecycleDataSource = "mock" | "api"

export type LifecycleCatalog = {
  blocks: LifecycleBlock[]
  isFallback: boolean
  source: LifecycleDataSource
}

type ApiLifecycleModule = Omit<LifecycleModule, "icon">

type ApiLifecycleBlock = Omit<LifecycleBlock, "icon" | "modules"> & {
  modules: ApiLifecycleModule[]
}

const DEFAULT_BLOCK_ICON = mockLifecycleBlocks[0]?.icon

function getConfiguredSource(): LifecycleDataSource {
  return process.env.NEXT_PUBLIC_LIFECYCLE_DATA_SOURCE === "api" ? "api" : "mock"
}

function getConfiguredApiUrl() {
  return process.env.NEXT_PUBLIC_LIFECYCLE_API_URL?.trim() ?? ""
}

function withMockIcons(blocks: ApiLifecycleBlock[]): LifecycleBlock[] {
  return blocks.map((block) => {
    const mockBlock = lifecycleBlockMap.get(block.id)

    return {
      ...block,
      icon: mockBlock?.icon ?? DEFAULT_BLOCK_ICON,
      modules: block.modules.map((module) => {
        const mockModule = lifecycleModuleMap.get(module.slug)

        return {
          ...module,
          icon: mockModule?.icon ?? mockBlock?.icon ?? DEFAULT_BLOCK_ICON,
        }
      }),
    }
  })
}

async function fetchLifecycleCatalogFromApi(): Promise<LifecycleCatalog> {
  const endpoint = getConfiguredApiUrl()

  if (!endpoint) {
    throw new Error("NEXT_PUBLIC_LIFECYCLE_API_URL is not configured")
  }

  const response = await fetch(endpoint, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Lifecycle API request failed with status ${response.status}`)
  }

  const payload = (await response.json()) as { blocks?: ApiLifecycleBlock[] } | ApiLifecycleBlock[]
  const blocks = Array.isArray(payload) ? payload : payload.blocks

  if (!Array.isArray(blocks)) {
    throw new Error("Lifecycle API response must be an array or an object with a blocks array")
  }

  return {
    blocks: withMockIcons(blocks),
    source: "api",
    isFallback: false,
  }
}

export function getLifecycleCatalogSync(): LifecycleCatalog {
  return {
    blocks: mockLifecycleBlocks,
    source: getConfiguredSource() === "api" ? "api" : "mock",
    isFallback: getConfiguredSource() === "api",
  }
}

export async function getLifecycleCatalog(): Promise<LifecycleCatalog> {
  if (getConfiguredSource() !== "api") {
    return {
      blocks: mockLifecycleBlocks,
      source: "mock",
      isFallback: false,
    }
  }

  try {
    return await fetchLifecycleCatalogFromApi()
  } catch {
    return {
      blocks: mockLifecycleBlocks,
      source: "mock",
      isFallback: true,
    }
  }
}

export function createLifecycleBlockMap(blocks: LifecycleBlock[]) {
  return new Map(blocks.map((block) => [block.id, block] as const))
}

export function createLifecycleModuleMap(blocks: LifecycleBlock[]) {
  return new Map(blocks.flatMap((block) => block.modules.map((module) => [module.slug, module] as const)))
}

export function getLifecycleModuleBySlugFromBlocks(blocks: LifecycleBlock[], slug: string) {
  return createLifecycleModuleMap(blocks).get(slug)
}

export function getLifecycleBlockByModuleSlugFromBlocks(blocks: LifecycleBlock[], slug: string) {
  return blocks.find((block) => block.modules.some((module) => module.slug === slug))
}

function matchesPath(pathname: string, route: string, matchers?: string[]) {
  const candidates = [route, ...(matchers ?? [])]
  return candidates.some((candidate) => pathname === candidate || pathname.startsWith(`${candidate}/`))
}

export function getLifecycleModuleByPathnameFromBlocks(blocks: LifecycleBlock[], pathname: string) {
  return blocks.flatMap((block) => block.modules).find((module) => matchesPath(pathname, module.route, module.matchers))
}

export function getLifecycleBlockByPathnameFromBlocks(blocks: LifecycleBlock[], pathname: string) {
  return blocks.find((block) => block.modules.some((module) => matchesPath(pathname, module.route, module.matchers)))
}

export async function getLifecycleModuleBySlug(slug: string) {
  const { blocks } = await getLifecycleCatalog()
  return getLifecycleModuleBySlugFromBlocks(blocks, slug)
}

export async function getLifecycleBlockByModuleSlug(slug: string) {
  const { blocks } = await getLifecycleCatalog()
  return getLifecycleBlockByModuleSlugFromBlocks(blocks, slug)
}