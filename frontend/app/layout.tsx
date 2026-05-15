import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OSASMS Dashboard',
  description: 'Office of Student Affairs and Services Management System dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
