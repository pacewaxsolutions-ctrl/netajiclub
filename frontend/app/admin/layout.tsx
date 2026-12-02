import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Netaji Club, Hulurisingha",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
