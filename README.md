# Kanban TV — Next.js (giao diện mock, không nối dữ liệu thật)

Bản dựng lại giao diện bảng Kanban công đoạn sau dành cho màn hình TV nhà máy,
thiết kế lại theo hướng **sáng, tương phản cao, chữ lớn, dễ đọc cho người lớn tuổi**,
những chỉ số đáng chú ý (tiến độ chậm, thiếu công nhân, chênh lệch) được nổi bật.

## Công nghệ

- **Next.js 15** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS 3** cho layout và theme (dark mode theo class, màu định nghĩa qua CSS variables)
- Font **Inter** (fallback Segoe UI / Be Vietnam Pro)
- Đa ngữ **Việt / Anh / Trung**, chế độ **sáng / tối**, lưu lựa chọn vào `localStorage`
- **lucide-react** cho icon
- Dữ liệu phát sinh cố định (mock) trong `src/data/mock.ts` — không gọi API thật.

## Chạy local

```bash
npm install
npm run dev
# mở http://localhost:3000
```

Build production (đã kiểm tra `next build` thành công):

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
    page.tsx                # Portal Dashboard: lưới 17 thẻ chuyền gọn + KPI đếm
    board/[code]/page.tsx    # Trang bảng theo mã nhóm (def01 … def17)
  components/
    AppProvider.tsx         # Context ngôn ngữ + theme, lưu localStorage, bật class dark
    Controls.tsx            # Nút chọn ngôn ngữ VI/EN/中 và đổi sáng/tối
    BoardView.tsx           # Bảng chi tiết: tab chọn thủ công, phân trang tự 20s, highlight dòng
    LineCard.tsx             # Thẻ chuyền trên portal (gọn, không gộp chỉ số)
    Clock.tsx               # Đồng hồ + ngày theo ngôn ngữ
    lineIcon.tsx            # Icon và màu theo loại chuyền (có biến thể nền tối)
  data/mock.ts              # 17 nhóm, 33 tab, dòng công việc mock
  lib/format.ts             # Định dạng số, %, trạng thái (đạt / cảnh báo / chậm)
  lib/i18n.ts               # Từ điển 3 ngôn ngữ và hàm dịch placeholder
```

## Quy ước thiết kế cho TV nhà máy

- Nền sáng (`#f3f7fb`), thẻ trắng, viền nhạt; chữ slate đậm, số dùng tabular-nums; có nền tối đồng bộ qua biến màu.
- Header mỗi trang có nút đổi ngôn ngữ (VI / EN / 中) và nút sáng/tối; lựa chọn được nhớ ở lần mở sau.
- Các cột số liệu được căn giữa, cột mã/PO canh trái để bảng thẳng hàng, dễ đọc trên TV.
- Thẻ chuyền ở portal chỉ hiển thị tên, loại và số công đoạn; **không** gộp % hoàn thành hay SL thực/kế hoạch (vì gộp nhiều công đoạn không chính xác). Các chỉ số tổng quan chỉ hiện trong bảng chi tiết của từng công đoạn đang xem.
- Số dòng mỗi trang **tự vừa khít chiều cao màn hình** (đo chiều cao 1 dòng và khoảng trống còn lại), màn nhỏ ít dòng, không cuộn dọc; bảng dài hơn một trang thì tự chuyển trang sau **20 giây**. Tab công đoạn đổi thủ công, không tự xoay.
- Ba mức trạng thái, có chữ kèm màu (không chỉ dựa vào màu):
  - **Đạt** (≥95%): xanh lá
  - **Sát mục tiêu** (80–94%): vàng hổ phách
  - **Chậm** (<80%): đỏ hồng, nền dòng nhạt + icon cảnh báo
- Thiếu công nhân thực tế so với kế hoạch: ô số người thực tế màu vàng + icon.
- Chênh lệch SL: dương xanh lá, âm đỏ.
- Tiêu đề song ngữ Anh – Việt; bảng có cột Group, công nhân KH/thực tế, mã hàng, PO,
  SL PO, công đoạn, SMV, SL KH/thực tế, % hoàn thành, chênh lệch.

## Ghi chú

- Toàn bộ số liệu là **mock tất định** (cùng seed nên ổn định giữa các lần tải),
  phục vụ demo giao diện; chưa nối T8/IGM hay bất kỳ database thật nào.
- Nếu muốn nối API thật: thay phần đọc trong `src/data/mock.ts` bằng gọi
  `/board-group/list`, `/board/{code}/config`, `/board/{code}/data` như hệ thống cũ.
