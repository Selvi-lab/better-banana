export const adminMenu = [
  {
    title: "Product Management",
    icon: "▦",
    items: [
      "All Products",
      "Add New Product",
      "Categories",
      "Product Images",
      "Inventory",
      "Featured Products",
      "Best Sellers",
      "Reviews & Ratings",
    ],
  },
  {
    title: "Customer Management",
    icon: "♙",
    items: [
      "All Customers",
      "Customer Details",
      "Customer Orders",
      "Customer Addresses",
      "Customer Support",
      "Customer Notifications",
      "Customer Reports",
    ],
  },
  {
    title: "Order Management",
    icon: "🛒",
    items: [
      "All Orders",
      "New Orders",
      "Pending Orders",
      "Confirmed Orders",
      "Processing Orders",
      "Shipped Orders",
      "Delivered Orders",
      "Cancelled Orders",
    ],
  },
  {
    title: "Inventory Management",
    icon: "▤",
    items: [
      "All Stock",
      "Low Stock Products",
      "Out of Stock",
      "Stock Adjustment",
      "Stock History",
    ],
  },
  {
    title: "Coupons & Offers",
    icon: "%",
    items: [
      "All Coupons",
      "Create New Coupon",
      "Active Coupons",
      "Expired Coupons",
      "Discount Offers",
    ],
  },
  {
    title: "Bill Settings",
    icon: "🧾",
    items: ["Invoice Settings", 
             "Tax & GST Settings", 
             "Payment Details"],
  },
  {
    title: "Payment Management",
    icon: "₹",
    items: [
      "All Transactions",
      "Successful Payments",
      "Pending Payments",
      "Failed Payments",
      "Refunds",
      "Payment Methods",
    ],
  },
  {
    title: "Reviews & Ratings",
    icon: "★",
    items: [
      "All Reviews",
      "Pending Reviews",
      "Published Reviews",
      "Reported Reviews",
    ],
  },
  {
    title: "Reports & Analytics",
    icon: "▥",
    items: [
      "Sales Reports",
      "Revenue Reports",
      "Product Reports",
      "Customer Reports",
      "Order Reports",
      "Inventory Reports",
    ],
  },
  {
    title: "Notification Management",
    icon: "♧",
    items: [
      "All Notifications",
      "Order Notifications",
      "Payment Notifications",
      "Stock Alerts",
      "Promotional Notifications",
    ],
  },
  {
    title: "Settings",
    icon: "⚙",
    items: [
      "General Settings",
      "Admin Profile",
      "Store Settings",
      "Security Settings",
    ],
  },
];

export function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
