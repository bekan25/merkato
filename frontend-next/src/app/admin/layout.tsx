import Link from "next/link";

const adminLinks = [
  { href: "/admin", label: "Overview", mark: "01" },
  { href: "/admin/operations", label: "Operations", mark: "02" },
  { href: "/admin/payments", label: "Payment reviews", mark: "03" },
  { href: "/admin/delivery-partners", label: "Courier approvals", mark: "04" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-workspace">
      <aside className="admin-workspace-sidebar" aria-label="Admin navigation">
        <Link href="/admin" className="admin-workspace-brand">
          <span className="admin-workspace-brand-mark">M</span>
          <span>MERKATO<small>CONTROL CENTER</small></span>
        </Link>
        <div className="admin-workspace-label">WORKSPACE</div>
        <nav className="admin-workspace-nav">
          {adminLinks.map((item) => (
            <Link href={item.href} key={item.href} className="admin-workspace-link">
              <span>{item.mark}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-workspace-footer">
          <span className="admin-workspace-status-dot" />
          <span>Admin workspace</span>
          <Link href="/" className="admin-workspace-store-link">View store ↗</Link>
        </div>
      </aside>
      <div className="admin-workspace-content">{children}</div>
    </div>
  );
}
