import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KONU CEO 360° · Sales & Marketing",
  description: "Sales and Marketing Intelligence Dashboard — Release 1A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
