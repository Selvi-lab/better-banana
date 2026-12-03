
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import "./admin.css";
import { adminMenu, slugify } from "./admin-menu";

// =====================================
// DASHBOARD SAMPLE DATA
// =====================================

const orders = [
  ["#BF1008", "Raju", "₹1,299", "Delivered", "Nov 27, 2026"],
  ["#BF1007", "Ravi", "₹899", "Processing", "Nov 27, 2026"],
  ["#BF1006", "Vedha", "₹1,499", "Shipped", "Nov 26, 2026"],
  ["#BF1005", "Selvi", "₹699", "Pending", "Nov 26, 2026"],
  ["#BF1004", "Magi", "₹1,199", "Confirmed", "Nov 25, 2026"],
];

const products = [
  [
    "Everyday Banana Fibre Tote",
    "/products/tote-new.jpg",
    "1,245 sold",
    "#1",
  ],
  [
    "Handwoven Storage Basket",
    "/products/storage-basket.jpg",
    "980 sold",
    "#2",
  ],
  [
    "Natural Fibre Sling Bag",
    "/products/sling.jpg",
    "765 sold",
    "#3",
  ],
  [
    "Woven Table Mat Set",
    "/products/table-mat.jpg",
    "620 sold",
    "#4",
  ],
];

const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const sales = [32, 45, 52, 60, 68, 76];

const revenueValues = [
  27, 35, 42, 48, 55, 60,
  66, 72, 78, 86, 94, 100,
];

const monthNames = [
  "Jan", "Feb", "Mar", "Apr",
  "May", "Jun", "Jul", "Aug",
  "Sep", "Oct", "Nov", "Dec",
];

// =====================================
// SALES ANALYTICS CHART
// =====================================

function TrendChart() {
  const points = sales
    .map((value, index) => {
      return `${34 + index * 105},${145 - value * 1.35}`;
    })
    .join(" ");

  return (
    <svg
      className="trend-svg"
      viewBox="0 0 580 190"
      role="img"
      aria-label="Sales analytics line chart"
    >
      {[35, 70, 105, 140].map((y) => (
        <g key={y}>
          <line
            x1="28"
            y1={y}
            x2="560"
            y2={y}
            className="chart-grid"
          />

          <text
            x="3"
            y={y + 4}
            className="chart-label"
          >
            {Math.round((145 - y) / 1.35)}k
          </text>
        </g>
      ))}

      <polygon
        points={`34,145 ${points} 559,145`}
        className="chart-area"
      />

      <polyline
        points={points}
        className="chart-line"
      />

      {sales.map((value, index) => (
        <g key={months[index]}>
          <circle
            cx={34 + index * 105}
            cy={145 - value * 1.35}
            r="4.5"
            className="chart-dot"
          />

          <text
            x={34 + index * 105}
            y={132 - value * 1.35}
            textAnchor="middle"
            className="chart-value"
          >
            {value}k
          </text>

          <text
            x={34 + index * 105}
            y="169"
            textAnchor="middle"
            className="chart-label"
          >
            {months[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}

// =====================================
// MONTHLY REVENUE CHART
// =====================================

function RevenueChart() {
  return (
    <div className="bar-chart">
      {revenueValues.map((value, index) => (
        <div className="bar-column" key={monthNames[index]}>
          <div className="bar-track">
            <div
              className="bar"
              style={{ height: `${value}%` }}
            />
          </div>

          <span>{monthNames[index]}</span>
        </div>
      ))}
    </div>
  );
}

// =====================================
// MAIN ADMIN DASHBOARD
// =====================================

export default function AdminDashboard() {
  const [period, setPeriod] = useState("This Month");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  // Search recent orders
  const filtered = useMemo(() => {
    return orders.filter((order) =>
      order
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="admin-shell">

      {/* =================================
          SIDEBAR
      ================================= */}

      <aside
        className={`admin-sidebar ${menuOpen ? "open" : ""}`}
      >
        <Link className="admin-brand" href="/">
          <span className="brand-leaf">❧</span>

          <strong>BANANA FIBRE</strong>

          <em>Nature Weaves Better</em>
        </Link>

        <nav className="admin-nav">

          {/* Dashboard */}
          <Link
            href="/admin"
            className="nav-item"
            onClick={() => setMenuOpen(false)}
          >
            <span>☷</span>
            Dashboard
          </Link>

          {/* Management Menus */}
          {adminMenu.map((group) => (
            <details
              className="nav-group"
              key={group.title}
            >
              <summary className="nav-item">
                <span>{group.icon}</span>

                {group.title}

                <small>⌄</small>
              </summary>

              <div className="nav-subitems">
                {group.items.map((item) => (
                  <Link
                    key={item}
                    href={`/admin/${slugify(group.title)}/${slugify(item)}`}
                    className="nav-subitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </details>
          ))}

        </nav>

        {/* Sidebar Banner */}
        <div className="sidebar-promo">
          <span>
            Sustainable
            <br />
            Shopping
          </span>

          <b>A Greener Tomorrow</b>

          <img
            src="/banners/hero.jpg"
            alt="Banana fibre products"
          />
        </div>
      </aside>

      {/* =================================
          MAIN CONTENT
      ================================= */}

      <main className="admin-main">

        {/* TOP HEADER */}
        <header className="admin-topbar">

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          {/* Search */}
          <div className="admin-search">
            <span>⌕</span>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders, customers..."
            />
          </div>

          <div className="top-actions">

            {/* Notifications */}
            <div style={{ position: "relative" }}>
              <button
                className="notification"
                onClick={() => setNotice(!notice)}
                aria-label="Notifications"
              >
                ♧
                <i>3</i>
              </button>

              {notice && (
                <div className="notice-pop">
                  You have 3 new order notifications.
                </div>
              )}
            </div>

            {/* Admin Profile */}
            <div className="admin-profile">
              <div className="avatar">A</div>

              <div>
                <b>Banana</b>
                <small>Super Admin</small>
              </div>

              <span>⌄</span>
            </div>

          </div>
        </header>

        {/* =================================
            DASHBOARD CONTENT
        ================================= */}

        <div className="admin-content">

          {/* PAGE HEADING */}
          <div className="page-heading">

            <div>
              <h1>
                <span>▥</span>
                Dashboard
              </h1>

              <p>
                Welcome back! Here's what's happening
                with your store today.
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option>This Month</option>
              <option>This Week</option>
              <option>This Year</option>
              <option>Last 30 Days</option>
            </select>

          </div>

          {/* =================================
              1. MAIN STATISTICS
          ================================= */}

          <section className="metric-grid">

            <Metric
              icon="₹"
              label="Total Revenue"
              value="₹1,24,850"
              growth="12.5%"
              tone="gold"
            />

            <Metric
              icon="🛒"
              label="Total Orders"
              value="842"
              growth="8.3%"
              tone="green"
            />

            <Metric
              icon="▦"
              label="Total Products"
              value="124"
              growth="5.1%"
              tone="gold"
            />

            <Metric
              icon="♟"
              label="Total Customers"
              value="6,780"
              growth="10.2%"
              tone="green"
            />

          </section>

          {/* =================================
              2. ORDER STATUS
          ================================= */}

          <section className="status-grid">

            <Status
              icon="◷"
              label="Pending Orders"
              value="48"
              tone="purple"
            />

            <Status
              icon="🚚"
              label="Delivered Orders"
              value="710"
              tone="mint"
            />

            <Status
              icon="⚠"
              label="Low Stock Products"
              value="12"
              tone="orange"
            />

            {/* Store Banner */}
            <a
              className="store-banner"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="store-banner-content">

                <b>BANANA FIBRE</b>

                <span>
                  Crafted by Nature,
                  <br />
                  Loved by You
                </span>

                <strong>View Store →</strong>

              </div>

              <img
                src="/banners/hero.jpg"
                alt="BANAFIBRE handcrafted products"
              />
            </a>

          </section>

          {/* =================================
              3. MANAGEMENT OVERVIEW
          ================================= */}

          <section className="management-overview">

            <div className="management-heading">

              <div>
                <h2>Management Overview</h2>

                <p>
                  Quick access to all store management sections.
                </p>
              </div>

              <span>10 Modules</span>

            </div>

            <div className="management-grid">

              
{adminMenu.map((group) => (
  <details className="nav-group" key={group.title}>
    <summary className="nav-item">
      <span>{group.icon}</span>

      <Link
        href={`/admin/${slugify(group.title)}/${slugify(group.items[0])}`}
        onClick={(e) => e.stopPropagation()}
      >
        {group.title}
      </Link>

      <small>⌄</small>
    </summary>

    <div className="nav-subitems">
      {group.items.map((item) => (
        <Link
          key={item}
          href={`/admin/${slugify(group.title)}/${slugify(item)}`}
          className="nav-subitem"
        >
          {item}
        </Link>
      ))}
    </div>
  </details>
))}


            </div>

          </section>

          {/* =================================
              4. ANALYTICS CHARTS
          ================================= */}

          <section className="chart-grid">

            {/* Sales Analytics */}
            <div className="panel">

              <PanelTitle
                icon="⌁"
                title="Sales Analytics"
              >
                <select defaultValue="Last 6 Months">
                  <option>Last 6 Months</option>
                  <option>Last 12 Months</option>
                </select>
              </PanelTitle>

              <TrendChart />

            </div>

            {/* Monthly Revenue */}
            <div className="panel">

              <PanelTitle
                icon="▦"
                title="Monthly Revenue"
              >
                <select defaultValue="2026">
                  <option>2026</option>
                  <option>2025</option>
                </select>
              </PanelTitle>

              <div className="revenue-scale">
                <span>1L</span>
                <span>75k</span>
                <span>50k</span>
                <span>25k</span>
                <span>0</span>
              </div>

              <RevenueChart />

            </div>

          </section>

          {/* =================================
              5. RECENT ORDERS
              6. BEST SELLING PRODUCTS
          ================================= */}

          <section className="bottom-grid" id="recent-orders">

            {/* Recent Orders */}
            <div className="panel">

              <PanelTitle
                icon="▣"
                title="Recent Orders"
              >
                <Link href="/admin/order-management/all-orders">
                  View All →
                </Link>
              </PanelTitle>

              <div className="table-wrap">

                <table>

                  <thead>
                    <tr>
                      <th>#Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filtered.map((order) => (

                      <tr key={order[0]}>

                        {order.map((value, index) => (

                          <td key={index}>

                            {index === 3 ? (

                              <span
                                className={`status-pill ${value.toLowerCase()}`}
                              >
                                {value}
                              </span>

                            ) : (
                              value
                            )}

                          </td>

                        ))}

                      </tr>

                    ))}

                  </tbody>

                </table>

                {filtered.length === 0 && (
                  <p className="empty">
                    No matching orders found.
                  </p>
                )}

              </div>

            </div>

            {/* Best Selling Products */}
            <div className="panel">

              <PanelTitle
                icon="♜"
                title="Best Selling Products"
              >
                <Link href="/admin/product-management/best-sellers">
                  View All →
                </Link>
              </PanelTitle>

              <div className="best-products">

                {products.map((product) => (

                  <div
                    className="best-product"
                    key={product[0]}
                  >

                    <span className="rank">
                      {product[3]}
                    </span>

                    <img
                      src={product[1]}
                      alt={product[0]}
                    />

                    <b>{product[0]}</b>

                    <strong>{product[2]}</strong>

                  </div>

                ))}

              </div>

            </div>

          </section>

          {/* =================================
              FOOTER
          ================================= */}

          <footer className="admin-footer">
            © 2026 BANAFIBRE · Nature Weaves Better

            <span>Admin Dashboard</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

// =====================================
// METRIC CARD COMPONENT
// =====================================

function Metric({
  icon,
  label,
  value,
  growth,
  tone,
}) {
  return (
    <article className={`metric-card ${tone}`}>

      <div className="metric-icon">
        {icon}
      </div>

      <div className="metric-info">

        <span>{label}</span>

        <strong>{value}</strong>

        <small>↑ {growth}</small>

      </div>

      <svg
        viewBox="0 0 150 34"
        className="spark"
      >
        <path d="M2 25 C20 4 29 29 47 17 S72 23 89 12 S119 27 148 3" />
      </svg>

    </article>
  );
}

// =====================================
// STATUS CARD COMPONENT
// =====================================

function Status({
  icon,
  label,
  value,
  tone,
}) {
  return (
    <article className={`status-card ${tone}`}>

      <span className="status-icon">
        {icon}
      </span>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

      <Link href="/admin/order-management/all-orders">
        View →
      </Link>

    </article>
  );
}

// =====================================
// PANEL TITLE COMPONENT
// =====================================

function PanelTitle({
  icon,
  title,
  children,
}) {
  return (
    <div className="panel-title">

      <b>
        <span>{icon}</span>
        {title}
      </b>

      {children}

    </div>
  );
}
