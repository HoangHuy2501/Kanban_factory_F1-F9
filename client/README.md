# Factory Kanban F1–F9 — Next.js edition

TV kanban board cho các xưởng F1–F9: 17 công đoạn, mức hoàn thành mục tiêu ngày,
sản lượng kế hoạch vs thực tế theo chuyền. Đây là bản **Next.js App Router** độc lập
của giao diện đang chạy trên nền tảng Miaoda — giữ nguyên toàn bộ chức năng FE.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở http://localhost:3000

| Lệnh | Tác dụng |
|---|---|
| `npm run dev` | Chạy môi trường phát triển (cổng 3000) |
| `npm run build` | Build production |
| `npm run start` | Chạy bản build production |
| `npm run type-check` | Kiểm tra kiểu TypeScript |

Yêu cầu: Node.js >= 18.18 (khuyến nghị Node 20 hoặc 22).

## Chức năng giữ nguyên

- Dashboard 17 công đoạn, tab nhóm ALL / FINISHING / PACKING / SOCK / F2 / F5 / F4.
- Trang chi tiết `/kanban/[processId]`: banner một dòng, tab công đoạn cuộn ngang,
  bảng theo chuyền, thẻ style với % ngày và khối % theo mốc thời gian.
- Tự động nhảy trang mỗi 30 giây; hết trang cuối thì tự sang tab kế tiếp có dữ liệu.
  Có thể bật/tắt bằng `AUTO_PAGE_ENABLED` trong `src/config/display.ts`; dữ liệu
  tự làm mới độc lập mỗi 10 phút.
- Sắp xếp thẻ theo % hoàn thành tăng dần, phân trang theo chiều cao màn hình đo được.
- Hiệu suất chuyền = Σ(Thực tế × SMV) / (CN thực tế × Số phút đã làm) × 100,
  số phút làm việc tính theo ca 08:00–12:00 và 13:00–17:00.
- Dải cảnh báo: đỏ < 75%, cam 75–89%, vàng 90–99%, xanh ≥ 100%.
- Đổi ngôn ngữ EN / VI (mặc định EN, lưu localStorage), đổi giao diện sáng / tối.
- Responsive cho TV 1280×720 → 3840×2160 và điện thoại 390px.

## Cấu trúc

```
.
├── package.json
├── next.config.mjs
├── postcss.config.mjs          # Tailwind CSS v4 qua @tailwindcss/postcss
├── tsconfig.json               # alias @/* -> src/*
└── src
    ├── app
    │   ├── layout.tsx          # html/body + Providers (react-query, i18n, theme, toaster)
    │   ├── page.tsx            # dashboard
    │   ├── kanban/[processId]/page.tsx
    │   ├── not-found.tsx
    │   ├── error.tsx
    │   └── globals.css         # font, tailwind, token, tiện ích .tnum/.font-display/.kb-*
    ├── components
    │   ├── kanban/             # 17 component của bảng (LineSection, StyleCard, FitText, …)
    │   ├── ui/                 # skeleton, toaster
    │   ├── providers.tsx
    │   └── page-skeleton.tsx
    ├── config/                 # process-catalog, display (geometry + 30s + refresh), alert-rules
    ├── data/mock/              # dữ liệu mẫu 17 công đoạn
    ├── hooks/                  # use-kanban-data, use-auto-page, use-element-height, use-now
    ├── i18n/messages.ts        # toàn bộ nhãn EN / VI
    ├── lib/                    # format, kanban-board, kanban-tabs, time-target, utils
    ├── providers/app-ui-provider.tsx
    ├── services/kanban-service.ts   # điểm truy cập dữ liệu duy nhất
    ├── styles/                 # tailwind-theme.css (token), typography.css
    ├── types/kanban.ts
    └── views/                  # dashboard-view, kanban-view (client components)
```

## Dữ liệu

Ứng dụng chạy hoàn toàn phía client với **dữ liệu mẫu** trong `src/data/mock`,
không cần backend hay database. Muốn nối API thật, chỉ sửa
`src/services/kanban-service.ts`:

```ts
fetchDailyKanban: async ({ processId }) => {
  const res = await fetch(`/api/kanban/${processId}`);
  return (await res.json()) as KanbanDataset;
};
```

API cần trả về `KanbanDataset` (`src/types/kanban.ts`), trong đó mỗi dòng có
`timeLabel`, `timeTarget`, `timePct`, `workedMinutes` — UI không tự tính các giá trị này.

## Ghi chú kỹ thuật

- Trang dashboard và trang kanban render phía client (`next/dynamic` với `ssr: false`)
  vì bảng phụ thuộc kích thước màn hình, `localStorage` và bộ đếm thời gian.
- Theme và ngôn ngữ lưu trong `localStorage` (`kanban.theme`, `kanban.locale`).
- Font Plus Jakarta Sans + Be Vietnam Pro nạp từ Google Fonts; nếu máy không có mạng,
  giao diện vẫn chạy với font hệ thống.
- Không còn phụ thuộc SDK nền tảng Miaoda hay `react-router-dom`; điều hướng dùng
  `next/link` và `next/navigation`.
