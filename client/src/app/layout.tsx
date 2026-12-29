import type { Metadata, Viewport } from 'next';

import { Providers } from '@/components/providers';

import './globals.css';

export const metadata: Metadata = {
  title: 'Factory Kanban F1–F9',
  description:
    'TV kanban board for factory processes: daily target achievement, plan vs actual output by production line.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" suppressHydrationWarning>
    <body className="h-dvh w-full overflow-hidden bg-kb-canvas text-kb-ink antialiased">
      <Providers>{children}</Providers>
    </body>
  </html>
);

export default RootLayout;
