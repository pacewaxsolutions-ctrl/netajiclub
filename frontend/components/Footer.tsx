import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 py-8 text-center text-sm text-slate-300">
      © 2026 Netaji Club, Hulurisingha. Play. Learn. Lead.
      <Link href="/admin" className="ml-3 text-slate-500 hover:text-slate-300">
        Admin
      </Link>
    </footer>
  );
}
