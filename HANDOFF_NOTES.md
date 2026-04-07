# AssetCore handoff notes

## Đã chỉnh trong mã nguồn
- Chuẩn hóa sidebar theo cấu trúc enterprise, gom nhóm theo vòng đời, bảo trì và điều hành dữ liệu.
- Sửa các route gây 404 bằng cách trỏ đúng route hiện có và thêm các route tương thích ngược:
  - `/pm-maintenance` -> `/maintenance/preventive`
  - `/cm-maintenance` -> `/maintenance/corrective`
  - `/service-contracts` -> `/contracts`
- Bổ sung trang `/reception` cho nghiệp vụ QT1.1 Tiếp nhận tài sản.
- Giữ lại Asset Detail có `healthScore` và `timeline` làm màn hình trọng tâm để bàn giao demo.

## Khuyến nghị bước tiếp theo
- Kết nối mock data sang API Frappe/ERPNext.
- Bổ sung workflow approval cho PM, CM, calibration, disposal.
- Chuẩn hóa naming route theo module/doctype thực tế trước khi deploy.
