import {
  LayoutDashboard,
  Package,
  Tag,
  Warehouse,
  ShoppingCart,
  CreditCard,
  Users,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href?: string;
  icon?: LucideIcon;
  children?: NavItem[];
  badge?: number;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const navigation: NavSection[] = [
  {
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Product Management",
    items: [
      {
        label: "Manage Product",
        icon: Package,
        children: [
          { label: "All Products", href: "/dashboard/products" },
          { label: "Draft Products", href: "/dashboard/products/drafts" },
          { label: "Stock Products", href: "/dashboard/products/stock" },
          { label: "Product Review", href: "/dashboard/products/review" },
        ],
      },
      {
        label: "Categories & Attributes",
        href: "/dashboard/categories",
        icon: Tag,
      },
      {
        label: "Manage Inventory",
        href: "/dashboard/inventory",
        icon: Warehouse,
      },
    ],
  },
  {
    title: "Order Management",
    items: [
      {
        label: "Orders",
        icon: ShoppingCart,
        children: [
          { label: "All Orders", href: "/dashboard/orders" },
          { label: "New Orders", href: "/dashboard/orders/new" },
          { label: "Processing", href: "/dashboard/orders/processing" },
          { label: "Completed", href: "/dashboard/orders/completed" },
          { label: "Cancelled", href: "/dashboard/orders/cancelled" },
        ],
      },
      {
        label: "Abandoned Cart",
        href: "/dashboard/abandoned-cart",
        icon: ShoppingCart,
        badge: 12,
      },
      {
        label: "Transactions",
        href: "/dashboard/transactions",
        icon: CreditCard,
      },
    ],
  },
  {
    title: "User Management",
    items: [
      {
        label: "Users",
        icon: Users,
        children: [
          { label: "All Users", href: "/dashboard/users" },
          { label: "Customers", href: "/dashboard/users/customers" },
          { label: "Vendors", href: "/dashboard/users/vendors" },
        ],
      },
      {
        label: "Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
      },
      {
        label: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];