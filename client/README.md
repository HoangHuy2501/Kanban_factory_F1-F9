# Kanban TV — Next.js

Bản dựng lại giao diện bảng Kanban công đoạn sau dành cho màn hình TV nhà máy,
thiết kế lại theo hướng **sáng, tương phản cao, chữ lớn, dễ đọc cho người lớn tuổi**,
những chỉ số đáng chú ý (tiến độ chậm, thiếu công nhân, chênh lệch) được nổi bật.

## Công nghệ

- **Next.js 15** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS 3** cho layout và theme (dark mode theo class, màu định nghĩa qua CSS variables)
- Font **Inter** (fallback Segoe UI / Be Vietnam Pro)
- Đa ngữ **Việt / Anh / Trung**, chế độ **sáng / tối**, lưu lựa chọn vào `localStorage`
- **lucide-react** cho icon
- Dữ liệu bảng lấy từ Express qua `GET /api/dashboard?key=...`.

## Chạy local

Cấu hình kết nối SQL Server và MySQL cho backend, đặt `PORT=3001` trong `server/.env`,
rồi chạy backend trong một terminal riêng.

```bash
cd server
npm ci
npm start
```

Chạy frontend từ thư mục `client/`. Tạo `client/.env.local` theo `client/.env.example`.

```env
VITE_API_BASE_URL=http://localhost:3001
```

```bash
cd client
npm ci
npm run dev
# mở http://localhost:3000
```

Trình duyệt gọi trực tiếp địa chỉ trong `VITE_API_BASE_URL`. Đặt biến này trước khi
chạy dev hoặc build frontend. Khi mở frontend trên máy khác, dùng địa chỉ backend
mà trình duyệt truy cập được. Có thể thêm origin của frontend vào `CORS_ORIGIN`
trong `server/.env`, phân tách các origin bằng dấu phẩy.

Build production:

```bash
npm run build
npm start   # http://localhost:3000
```

> Lưu ý: không chạy đồng thời `next dev` và `next build` trong cùng thư mục,
> vì cả hai dùng thư mục `.next` và có thể làm hỏng cache chunk.

## Cấu trúc

```
src/
  app/
    layout.tsx              # Khung chung, metadata
    page.tsx                # Portal Dashboard: lưới 17 thẻ chuyền
    board/[code]/page.tsx    # Trang bảng theo mã nhóm (def01 … def17)
  components/
    AppProvider.tsx         # Context ngôn ngữ + theme, lưu localStorage, bật class dark
    Controls.tsx            # Nút chọn ngôn ngữ VI/EN/中 và đổi sáng/tối
    BoardView.tsx           # Bảng chi tiết: tab chọn thủ công, phân trang tự 10s, highlight dòng
    LineCard.tsx             # Thẻ chuyền trên portal (gọn, không gộp chỉ số)
    Clock.tsx               # Đồng hồ + ngày theo ngôn ngữ
    lineIcon.tsx            # Icon và màu theo loại chuyền (có biến thể nền tối)
  data/lineGroups.ts        # 17 nhóm và key backend tương ứng
  lib/dashboardApi.ts       # Gọi API và ánh xạ dữ liệu bảng
  lib/format.ts             # Định dạng số, %, trạng thái (đạt / cảnh báo / chậm)
  lib/i18n.ts               # Từ điển 3 ngôn ngữ và hàm dịch placeholder
```

## Quy ước thiết kế cho TV nhà máy

- Nền sáng (`#f3f7fb`), thẻ trắng, viền nhạt; chữ slate đậm, số dùng tabular-nums; có nền tối đồng bộ qua biến màu.
- Header mỗi trang có nút đổi ngôn ngữ (VI / EN / 中) và nút sáng/tối; lựa chọn được nhớ ở lần mở sau.
- Các cột số liệu được căn giữa, cột mã/PO canh trái để bảng thẳng hàng, dễ đọc trên TV.
- Thẻ chuyền ở portal chỉ hiển thị tên và loại; **không** gộp % hoàn thành hay SL thực/kế hoạch (vì gộp nhiều công đoạn không chính xác). Các chỉ số tổng quan chỉ hiện trong bảng chi tiết của từng công đoạn đang xem.
- Số dòng mỗi trang **tự vừa khít chiều cao màn hình** (đo chiều cao 1 dòng và khoảng trống còn lại), màn nhỏ ít dòng, không cuộn dọc; bảng dài hơn một trang thì tự chuyển trang sau **10 giây**. Bảng tự chuyển công đoạn sau trang cuối.
- Ba mức trạng thái, có chữ kèm màu (không chỉ dựa vào màu):
  - **Đạt** (≥95%): xanh lá
  - **Sát mục tiêu** (80–94%): vàng hổ phách
  - **Chậm** (<80%): đỏ hồng, nền dòng nhạt + icon cảnh báo
- Thiếu công nhân thực tế so với kế hoạch: ô số người thực tế màu vàng + icon.
- Chênh lệch SL: dương xanh lá, âm đỏ.
- Tiêu đề song ngữ Anh – Việt; bảng có cột Group, công nhân KH/thực tế, mã hàng, PO,
  SL PO, công đoạn, SMV, SL KH/thực tế, % hoàn thành, chênh lệch.

## Dữ liệu bảng

Mỗi bảng gọi cùng endpoint với `key` trong `src/data/lineGroups.ts` và tải lại mỗi 3 phút.
Frontend dùng `process` từ API để nhóm các dòng và đặt tên tab. Cột Công đoạn
hiển thị mã `operationStaff` (`last_step`).
Cột % hoàn thành, chênh lệch sản lượng và chênh lệch giờ lấy trực tiếp từ backend.
