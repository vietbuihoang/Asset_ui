# Design Baseline

## Baseline Name
Dashboard hub fixed-size block cards

## Date
2026-04-07

## Scope
- [app/(dashboard)/dashboard/page.tsx](/c:/Users/buivi/Downloads/assetcore_ui_fixed_fixed/assetcore_ui_fixed/app/(dashboard)/dashboard/page.tsx)

## What This Baseline Preserves
- Block cards in the left panel use fixed dimensions and do not resize visually when selected.
- Orbit buttons in the center diagram keep fixed width and height; selected state uses ring and shadow instead of scale.
- The left block cards have locked internal layout regions so long titles or module counts do not make one card look indented or compressed.

## Locked UI Rules
- Block card outer size: `h-[196px] w-full`
- Orbit button size: `h-24 w-24` and `max-[420px]:h-20 max-[420px]:w-20`
- Block title region: fixed 2-line area with `h-[56px]`
- Block description region: fixed 2-line area with `h-[48px]`
- Module count badge: fixed `h-10 w-[76px]`
- Footer action row: left text truncates, right status label does not shrink

## Visual Intent
- Selection feedback should come from border, ring, opacity, background tint, and shadow.
- Selection must not come from `scale`, stretching, or compression.
- Different blocks must keep the same perceived card size even when text length differs.

## Revert Reference
If a later UI iteration feels off, restore this baseline by returning `app/(dashboard)/dashboard/page.tsx` to the version saved in the git commit created together with this file.
