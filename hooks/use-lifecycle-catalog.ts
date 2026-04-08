"use client"

import { useEffect, useMemo, useState } from "react"

import {
  getLifecycleBlockByModuleSlugFromBlocks,
  getLifecycleBlockByPathnameFromBlocks,
  getLifecycleCatalog,
  getLifecycleCatalogSync,
  getLifecycleModuleByPathnameFromBlocks,
  getLifecycleModuleBySlugFromBlocks,
} from "@/lib/data/lifecycle/repository"

export function useLifecycleCatalog() {
  const [catalog, setCatalog] = useState(() => getLifecycleCatalogSync())
  const [isLoading, setIsLoading] = useState(catalog.source === "api")

  useEffect(() => {
    let isMounted = true

    if (catalog.source !== "api") {
      return
    }

    getLifecycleCatalog()
      .then((nextCatalog) => {
        if (!isMounted) return
        setCatalog(nextCatalog)
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [catalog.source])

  return useMemo(
    () => ({
      ...catalog,
      isLoading,
      getBlockByModuleSlug: (slug: string) => getLifecycleBlockByModuleSlugFromBlocks(catalog.blocks, slug),
      getBlockByPathname: (pathname: string) => getLifecycleBlockByPathnameFromBlocks(catalog.blocks, pathname),
      getModuleByPathname: (pathname: string) => getLifecycleModuleByPathnameFromBlocks(catalog.blocks, pathname),
      getModuleBySlug: (slug: string) => getLifecycleModuleBySlugFromBlocks(catalog.blocks, slug),
    }),
    [catalog, isLoading]
  )
}