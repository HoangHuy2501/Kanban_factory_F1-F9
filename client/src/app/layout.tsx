import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProvider } from "@/components/AppProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factory Kanban TV",
  description: "Bảng Kanban sản xuất trên màn hình TV nhà máy (dữ liệu mock)",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
