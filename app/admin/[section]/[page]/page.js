"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { adminMenu, slugify } from "../../admin-menu";
import "../../admin.css";

const samples = {
  "All Products": [
    ["BF-P001", "Banana Fibre Tote Bag", "Bags", "₹899", "48", "Active"],
    ["BF-P002", "Handwoven Storage Basket", "Decor", "₹1,299", "12", "Active"],
    ["BF-P003", "Natural Fibre Table Mat", "Mats", "₹499", "0", "Out of stock"],
  ],
  "All Customers": [
    [
      "CUS-001",
      "Raju",
      "raju@example.com",
      "+91 98765 43210",
      "12",
      "Active",
    ],
    [
      "CUS-002",
      "Ravi",
      "ravi@example.com",
      "+91 98765 43211",
      "5",
      "Active",
    ],
    [
      "CUS-003",
      "Vedha",
      "vedha@example.com",
      "+91 98765 43212",
      "2",
      "Active",
    ],
  ],
  "All Orders": [
    ["BF1008", "Raju", "₹1,299", "Nov 29, 2026", "Processing"],
    ["BF1007", "Ravi", "₹899", "Nov 28, 2026", "Shipped"],
    ["BF1006", "Vedha", "₹1,499", "Nov 27, 2026", "Delivered"],
  ],
  "All Categories": [
    ["CAT-01", "Bags", "18 products", "Visible", "Active"],
    ["CAT-02", "Home Décor", "24 products", "Visible", "Active"],
    ["CAT-03", "Yarn", "8 products", "Hidden", "Active"],
  ],
  "All Stock": [
    ["BF-P001", "Banana Fibre Tote Bag", "48", "10", "In stock"],
    ["BF-P002", "Storage Basket", "12", "10", "Low stock"],
    ["BF-P003", "Table Mat", "0", "10", "Out of stock"],
  ],
  "All Coupons": [
    ["WELCOME10", "10%", "₹500", "Dec 31, 2026", "Active"],
    ["FESTIVE20", "20%", "₹1,000", "Dec 15, 2026", "Active"],
  ],
  "All Transactions": [
    ["TXN-1001", "BF1008", "₹1,299", "UPI", "Success"],
    ["TXN-1002", "BF1007", "₹899", "Card", "Pending"],
    ["TXN-1003", "BF1006", "₹1,499", "COD", "Success"],
  ],
  "All Reviews": [
    ["REV-001", "Raju", "Banana Fibre Tote Bag", "★★★★★", "Published"],
    ["REV-002", "Vedha", "Storage Basket", "★★★★☆", "Pending"],
  ],
  "All Notifications": [
    ["NTF-001", "New order received", "Admin", "Nov 29, 2026", "Unread"],
    [
      "NTF-002",
      "Low stock alert: Table Mat",
      "Inventory",
      "Nov 28, 2026",
      "Read",
    ],
  ],
};
const headers = {
  "All Products": [
    "Product ID",
    "Product Name",
    "Category",
    "Price",
    "Stock",
    "Status",
  ],
  "All Customers": [
    "Customer ID",
    "Name",
    "Email",
    "Phone",
    "Orders",
    "Status",
  ],
  "All Orders": ["Order ID", "Customer", "Amount", "Date", "Status"],
  "All Categories": [
    "Category ID",
    "Category",
    "Products",
    "Visibility",
    "Status",
  ],
  "All Stock": ["SKU", "Product", "Available", "Alert level", "Stock status"],
  "All Coupons": ["Code", "Discount", "Minimum order", "Expiry", "Status"],
  "All Transactions": ["Transaction ID", "Order", "Amount", "Method", "Status"],
  "All Reviews": ["Review ID", "Customer", "Product", "Rating", "Status"],
  "All Notifications": ["ID", "Message", "Type", "Date", "Status"],
};
const fallbackRows = [
  ["REC-001", "BANANA FIBRE Store Record", "General", "Nov 29, 2026", "Active"],
  ["REC-002", "Sample management item", "General", "Nov 28, 2026", "Pending"],
];

export default function AdminModulePage() {
  const params = useParams();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [records, setRecords] = useState(null);
  const [notice, setNotice] = useState("");
  const group = adminMenu.find((g) => slugify(g.title) === params.section);
  const page = group?.items.find((i) => slugify(i) === params.page);
  const initial = page ? samples[page] || fallbackRows : [];
  const rows = records || initial;
  const columns = page
    ? headers[page] || [
        "Reference",
        "Name / Description",
        "Type",
        "Updated",
        "Status",
      ]
    : [];
  const filtered = useMemo(
    () =>
      rows.filter((row) =>
        row.join(" ").toLowerCase().includes(search.toLowerCase()),
      ),
    [rows, search],
  );
  if (!group || !page)
    return (
      <div className="admin-shell">
        <main className="admin-main">
          <div className="admin-content">
            <h1>Page not found</h1>
            <Link href="/admin">Return to dashboard</Link>
          </div>
        </main>
      </div>
    );
  const isCreate = /add new|create new|stock adjustment/i.test(page);
  const addLabel = isCreate
    ? page
    : `Add ${page.replace(/^All /, "").replace(/s$/, "")}`;
  function addRecord(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setRecords([
      ...rows,
      [
        data.code || `NEW-${rows.length + 1}`,
        data.name || "New BANANA FIBRE record",
        data.type || "General",
        data.value || "—",
        "Active",
      ],
    ]);
    setShowForm(false);
    setNotice("New sample record added to this page.");
  }
  function removeRow(index) {
    setRecords(rows.filter((_, i) => i !== index));
    setNotice("Record removed from this page.");
  }
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/">
          <span className="brand-leaf">❧</span>
          <strong>BANANA FIBRE</strong>
          <em>Nature Weaves Better</em>
        </Link>
        <nav className="admin-nav">
          <Link href="/admin" className="nav-item">
            <span>☷</span>Dashboard
          </Link>
          {adminMenu.map((g) => (
            <details
              className="nav-group"
              key={g.title}
              open={g.title === group.title}
            >
              <summary className="nav-item">
                <span>{g.icon}</span>
                {g.title}
                <small>⌄</small>
              </summary>
              <div className="nav-subitems">
                {g.items.map((item) => (
                  <Link
                    key={item}
                    href={`/admin/${slugify(g.title)}/${slugify(item)}`}
                    className={`nav-subitem ${item === page ? "selected" : ""}`}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </nav>
        <div className="sidebar-promo">
          <span>
            Sustainable
            <br />
            Shopping
          </span>
          <b>A Greener Tomorrow</b>
          <img src="/banners/hero.jpg" alt="Banana fibre tote bag" />
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <Link className="back-dashboard" href="/admin">
            ← Dashboard
          </Link>
          <div className="admin-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${page.toLowerCase()}...`}
            />
          </div>
          <div className="top-actions">
            <div className="admin-profile">
              <div className="avatar">A</div>
              <div>
                <b>Banana</b>
                <small>Super Admin</small>
              </div>
            </div>
          </div>
        </header>
        <div className="admin-content">
          <div className="breadcrumb">
            <Link href="/admin">Dashboard</Link> / {group.title} / {page}
          </div>
          <div className="page-heading">
            <div>
              <h1>
                <span>{group.icon}</span>
                {page}
              </h1>
              <p>Manage {page.toLowerCase()} for your BANANA FIBRE store.</p>
            </div>
            <button
              className="primary-action"
              onClick={() => setShowForm((v) => !v)}
            >
              ＋ {addLabel}
            </button>
          </div>
          <section className="module-stats">
            <article>
              <small>Total records</small>
              <strong>{rows.length}</strong>
            </article>
            <article>
              <small>Showing results</small>
              <strong>{filtered.length}</strong>
            </article>
            <article>
              <small>Section</small>
              <strong>{group.title}</strong>
            </article>
          </section>
          {notice && (
            <div className="inline-notice">
              {notice}
              <button onClick={() => setNotice("")}>×</button>
            </div>
          )}
          {showForm && (
            <form className="entry-form" onSubmit={addRecord}>
              <h3>{addLabel}</h3>
              <label>
                Reference / Code
                <input name="code" placeholder="Enter ID or code" />
              </label>
              <label>
                Name / Description
                <input
                  name="name"
                  required
                  placeholder="Enter name or description"
                />
              </label>
              <label>
                Type / Category
                <input name="type" placeholder="Enter type or category" />
              </label>
              <label>
                Value / Details
                <input name="value" placeholder="Enter amount or details" />
              </label>
              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-action"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button className="primary-action" type="submit">
                  Save record
                </button>
              </div>
            </form>
          )}
          <section className="panel data-panel">
            <div className="panel-title">
              <b>
                <span>▤</span>
                {page} List
              </b>
              <span className="record-count">{filtered.length} records</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {columns.map((c) => (
                      <th key={c}>{c}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row, index) => (
                    <tr key={`${row[0]}-${index}`}>
                      {row.map((v, i) => (
                        <td key={i}>
                          {/active|success|pending|delivered|shipped|processing|stock|published|unread|read/i.test(
                            v,
                          ) ? (
                            <span
                              className={`status-pill ${v.toLowerCase().replace(/\s+/g, "-")}`}
                            >
                              {v}
                            </span>
                          ) : (
                            v
                          )}
                        </td>
                      ))}
                      <td>
                        <button
                          className="table-action"
                          onClick={() =>
                            setNotice(
                              `Viewing ${row[0]} — connect the database to load full details.`,
                            )
                          }
                        >
                          View
                        </button>
                        <button
                          className="table-action danger"
                          onClick={() => removeRow(rows.indexOf(row))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <p className="empty">
                  No records found. Try another search or add a new record.
                </p>
              )}
            </div>
          </section>
          <div className="module-hint">
            <b>Database connection:</b> These are starter/demo records for the
            interface. Connect this page to your MySQL API to save permanent
            changes and load live store data.
          </div>
          <footer className="admin-footer">
            © 2026 BANANA FIBRE · Nature Weaves Better <span>Admin Dashboard</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
