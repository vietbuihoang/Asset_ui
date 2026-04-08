# Data Layer Notes

## Goal
Tách UI khỏi nguồn dữ liệu để sau này đổi từ mock sang API thật mà không phải sửa từng component.

## Current lifecycle structure
- `lib/data/lifecycle/mock-source.ts`
  Mock data gốc, giữ nguyên để demo và fallback.
- `lib/data/lifecycle/repository.ts`
  Chọn nguồn dữ liệu, đọc API thật khi được cấu hình và fallback về mock khi lỗi.
- `hooks/use-lifecycle-catalog.ts`
  Hook cho client components.
- `lib/lifecycle-modules.ts`
  Compatibility facade để code cũ vẫn chạy.

## Env vars for real API
- `NEXT_PUBLIC_LIFECYCLE_DATA_SOURCE=api`
- `NEXT_PUBLIC_LIFECYCLE_API_URL=https://your-domain/api/lifecycle`

## Expected API response
API nên trả về cùng cấu trúc field như mock, trừ `icon` có thể bỏ qua. Repository sẽ tự gắn icon từ mock fallback theo `block.id` và `module.slug`.

## Recommended rollout
1. Mỗi module/page mới nên đi qua repository hoặc hook.
2. Không đọc dữ liệu tĩnh trực tiếp trong component nữa.
3. Khi chuyển từng màn sang API thật, giữ mock cạnh repository làm fallback và test fixture.