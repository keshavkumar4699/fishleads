import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "fishleads | AI WhatsApp Receptionist",
  description:
    "AI WhatsApp receptionist for local businesses that captures missed calls, answers enquiries, books appointments, and collects payments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
