import { createElement } from "react";
import { Database, Layers3, Code2, Sparkles, UtensilsCrossed } from "lucide-react";

// Screenshots automatically load hoti hain.
// File rakho: src/assets/projects/<slug>/ folder mein (slug neeche project mein likha hai).
// Naam ke hisaab se sort hoti hain: 01-home.webp, 02-dashboard.webp ...
const galleryFiles = import.meta.glob(
  "../assets/projects/**/*.{png,jpg,jpeg,webp,avif,gif}",
  { eager: true, query: "?url", import: "default" }
);

// captions: { "01-home": "Home Page" } — na dene par file name se caption banti hai.
function getGallery(slug, captions = {}) {
  const prefix = `../assets/projects/${slug}/`;

  return Object.entries(galleryFiles)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url]) => {
      const file = path.split("/").pop().replace(/\.[^.]+$/, "");
      const caption =
        captions[file] ||
        file.replace(/^\d+[-_]+/, "").replace(/[-_]+/g, " ");

      return { src: url, caption };
    });
}

// Project list.
// video: YouTube link (https://youtu.be/... ya https://www.youtube.com/watch?v=...)
//        ya file path (public/videos/csis.mp4 ho to "/videos/csis.mp4").
// videoPoster: video ka preview image (public/videos/...).
// video khali "" ho to player nahi dikhega.
//
// Naya project add karna ho to ek object copy karo aur slug ke naam se
// src/assets/projects/ mein folder bana do.
const projectList = [
  {
    slug: "csis-office-management",
    number: "01",
    category: "OFFICE MANAGEMENT SYSTEM",
    title: "CSIS Office Management",
    description:
      "An office operations platform for branch inventory, complaints, field technicians and stock control.",
    longDescription:
      "CSIS Office Management is a complete operations system built for Creative Security & IT Solutions. It keeps branch inventory, stock movements, equipment serials, complaints and field technicians in one controlled workspace. Every stock in, stock out, transfer, courier shipment and installation record stays linked to the right branch and user.\n\nA full complaint workflow tracks turnaround time (TAT), assigns technicians and sends notifications, while role-based access covers Admin, Manager, User and Technician accounts. Delivery challans and branch installation sheets can be previewed and printed, and data can be exported to Excel for reporting and audits.",
    useCase:
      "Built for offices that manage stock across many branches and send technicians to customer sites. It replaces scattered spreadsheets, paper challans and manual follow-ups with one traceable workflow.",
    benefits: [
      "One place to track branch stock, technician stock and equipment serials.",
      "Complaint and TAT tracking keeps service teams on time.",
      "Role-based permissions keep every user limited to their own data.",
      "Print-ready delivery challans and Excel exports reduce paperwork.",
    ],
    features: [
      "Inventory & Stock Control (Stock In, Stock Out, Transfers, Returns)",
      "Complaint Ticketing with TAT & Technician Assignment",
      "Branch, Project & Installation Management",
      "Delivery Challan Preview & Print",
      "Courier Shipment Tracking",
      "Role-Based Access (Admin, Manager, User, Technician)",
      "Excel / CSV Reports & Exports",
    ],
    technologies: [
      ".NET 10",
      "ASP.NET Core",
      "Entity Framework Core",
      "SQL Server",
      "React 19",
      "Vite",
    ],
    icon: createElement(Database, { size: 28 }),
    status: "CLIENT PROJECT",
    type: "Office Systems",
    role: "Full Stack Developer",
    duration: "2026",
    video: "/videos/csis-office-management.mp4",
    videoPoster: "/videos/csis-office-management-poster.webp",
    gallery: getGallery("csis-office-management", {
      "01-secure-sign-in": "Secure Sign In",
      "02-dashboard-overview": "Dashboard Overview",
      "03-complaint-queue": "Complaint Queue & TAT",
      "04-add-complaint": "Add Complaint Form",
      "05-projects": "Projects & Branches",
      "06-add-new-project": "Add New Project",
      "07-inventory-overview": "Inventory Overview",
      "08-stock-in": "Stock In",
      "09-stock-out": "Stock Out",
      "10-supplier-return": "Supplier Return",
      "11-courier-services": "Courier Services",
      "12-inventory-requests": "Inventory Requests",
      "13-users-roles": "Users, Roles & Permissions",
      "14-banks-branches": "Banks & Branches",
      "15-delivery-challan-preview": "Delivery Challan Preview",
    }),
    githubUrl: "",
    liveUrl: "",
  },
  {
    slug: "hotel-management-system",
    number: "02",
    category: "FULL STACK DEVELOPMENT",
    title: "Hotel Management System",
    description:
      "A full-stack hotel booking platform with guest rooms, reservations, staff roles and an admin dashboard.",
    longDescription:
      "RedPlanet Hotel Management System is a complete hotel platform built on the MERN stack. Guests can browse room categories, check live room availability, book their dates, pay online and get an invoice — and share feedback or queries with the hotel team.\n\nOn the operations side, an admin dashboard shows occupancy, bookings and revenue at a glance. Staff roles — Admin, Manager, Receptionist and Housekeeping — each get their own workspace for reservations, room management, housekeeping tasks, guest queries and feedback.",
    useCase:
      "Made for small and mid-size hotels that need a guest-facing booking website and an internal operations panel in one system.",
    benefits: [
      "Guests can book a room 24/7 without calling the front desk.",
      "Live availability checks help prevent double bookings.",
      "Reception and housekeeping work from the same room status.",
      "Management gets occupancy, booking and revenue insights in one dashboard.",
    ],
    features: [
      "Room & Category Management",
      "Live Availability & Online Booking",
      "Admin Dashboard with Charts & Stats",
      "Role-Based Access: Admin, Manager, Receptionist, Housekeeping",
      "Invoice Generation & Booking History",
      "Housekeeping Task Board",
      "Guest Feedback & Query Inbox",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React 19",
      "Node.js",
      "Tailwind CSS 4",
      "JWT",
      "Axios",
    ],
    icon: createElement(Layers3, { size: 28 }),
    status: "COMPLETED PROJECT",
    type: "Full Stack",
    role: "Full Stack Developer",
    duration: "2026",
    video: "/videos/hotel-management.mp4",
    videoPoster: "/videos/hotel-management-poster.webp",
    gallery: getGallery("hotel-management-system", {
      "01-home": "Home Page",
      "02-rooms": "All Available Rooms",
      "03-room-categories": "Rooms & Suites",
      "04-hotel-services": "Hotel Services",
      "05-sign-in": "Secure Sign In",
      "06-admin-dashboard": "Admin Dashboard",
      "07-reservations-overview": "Reservations & Checkouts",
      "08-dashboard-stats": "Bookings Overview",
      "09-guest-feedback": "Guest Feedback",
      "10-about-us": "About RedPlanet",
    }),
    githubUrl: "",
    liveUrl: "",
  },
  {
    slug: "restaurant-management-system",
    number: "03",
    category: "RESTAURANT MANAGEMENT SYSTEM",
    title: "DineFlow — Restaurant Management",
    description:
      "A QR-based restaurant system for guest ordering, live orders, POS billing and invoices. Built by The Loop Of R.",
    longDescription:
      "DineFlow by The Loop Of R is a complete restaurant operations platform. Guests scan the table QR code to open the branch menu, pick deals and add-ons, and place an order in a few taps — no app install needed. Orders go straight to the live orders board for the staff.\n\nThe staff workspace covers menu and deals management, tables and QR printing, order actions (approve, deliver, cancel), a kitchen view, POS billing with cash, card, split payments and hold bills, plus printable invoices and reprints. Seven roles — Owner, Manager, Receptionist, Kitchen, Waiter, Cashier and Super Admin — keep every team member to the tools they need.",
    useCase:
      "Built for single-branch and multi-branch restaurants, cafes and food outlets that want faster table service and a clean order-to-bill flow.",
    benefits: [
      "Guests order from their own phone, so waiters spend less time taking orders.",
      "Every order moves from table to kitchen to bill in one flow.",
      "Server-calculated totals and split payments reduce billing mistakes.",
      "Role-based access keeps cashiers, waiters and kitchen staff focused.",
    ],
    features: [
      "QR Guest Menu Ordering",
      "Deals, Add-ons & Menu Management",
      "Live Orders Board & Kitchen View",
      "POS Billing: Cash, Card, Split & Hold",
      "Invoice Print & Reprint",
      "Multi-Branch Setup & Staff Roles",
      "Dashboard & Reports",
    ],
    technologies: [
      "ASP.NET Core 10",
      "Entity Framework Core",
      "SQL Server",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
    ],
    icon: createElement(UtensilsCrossed, { size: 28 }),
    status: "COMPLETED PRODUCT",
    type: "Full Stack",
    role: "Full Stack Developer",
    duration: "2026",
    video: "/videos/restaurant-management.mp4",
    videoPoster: "/videos/restaurant-management-poster.webp",
    gallery: getGallery("restaurant-management-system", {
      "01-qr-guest-menu": "QR Guest Menu & Deals",
      "02-deal-details": "Deal Details",
      "03-guest-cart": "Guest Cart & Checkout",
      "04-live-orders-board": "Live Orders Board",
      "05-menu-management": "Menu Management",
      "06-pos-billing": "POS Billing",
      "07-split-payment": "Split Payment",
      "08-cash-payment": "Cash Payment",
      "09-invoice-receipt": "Invoice & Receipt",
    }),
    githubUrl: "",
    liveUrl: "",
  },
  {
    slug: "babyshophub",
    number: "04",
    category: "WEB & MOBILE APPLICATION",
    title: "BabyShopHub",
    description:
      "A complete baby-products shopping app for web and mobile with a built-in admin panel.",
    longDescription:
      "BabyShopHub is a cross-platform e-commerce app built with Flutter. Customers get a modern storefront with search, category tiles, banners and deals, product pages with ratings and reviews, wishlist, cart and checkout with Cash on Delivery, JazzCash or Easypaisa. Every order shows its status timeline inside My Orders.\n\nThe same app includes a full admin panel: a dashboard with sales and stock charts, product and category management, CSV product import, banners, coupons, order status control, customer blocking, review moderation and payment verification — all powered by Firebase.",
    useCase:
      "Made for baby-product shops that need a ready storefront on web and Android with full control over products, orders and promotions.",
    benefits: [
      "One Flutter codebase runs on both web and mobile.",
      "Complete flow from cart to delivered order with a status timeline.",
      "Admin can add products, banners and coupons without touching code.",
      "Secure sign-in with email or Google and a protected admin area.",
    ],
    features: [
      "Product Catalog, Search & Category Tiles",
      "Wishlist, Cart & Checkout (COD / JazzCash / Easypaisa)",
      "Coupons, Banners & Deals",
      "Order Status Timeline & Reviews",
      "Admin Dashboard with Sales Charts",
      "Products, Bulk CSV Import & Stock Control",
      "Customer Management & Block/Unblock",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Provider",
    ],
    icon: createElement(Code2, { size: 28 }),
    status: "COMPLETED APP",
    type: "Web & Mobile",
    role: "App Developer",
    duration: "2026",
    video: "/videos/babyshophub.mp4",
    videoPoster: "/videos/babyshophub-poster.webp",
    gallery: getGallery("babyshophub", {
      "01-home-and-search": "Home & Search",
      "02-shop-catalog": "Shop Catalog",
      "03-sign-in": "Sign In",
      "04-add-product": "Add Product (Admin)",
      "05-order-management": "Order Management",
      "06-coupons": "Create Coupon",
      "07-new-sale": "New Sale / POS",
      "08-store-settings": "Store Settings",
      "09-customer-profile": "Customer Profile",
    }),
    githubUrl: "",
    liveUrl: "",
  },
  {
    slug: "web-development-projects",
    number: "05",
    category: "WEB DEVELOPMENT",
    title: "Web Development Projects",
    description:
      "Modern and responsive websites focused on clean interfaces and better user experiences.",
    longDescription:
      "A series of high-quality, responsive websites focusing on UI/UX, accessibility, and modern design principles. Built using React and modern CSS frameworks.",
    features: [
      "Responsive Design",
      "Fast Loading",
      "Accessible UI",
      "Clean Codebase",
    ],
    technologies: ["React", "JavaScript", "CSS"],
    icon: createElement(Code2, { size: 28 }),
    status: "WEB PROJECTS",
    type: "Web Development",
    role: "Frontend Developer",
    duration: "",
    video: "",
    videoPoster: "",
    gallery: getGallery("web-development-projects"),
    githubUrl: "",
    liveUrl: "",
  },
  {
    slug: "upcoming-creations",
    number: "06",
    category: "DIGITAL PRODUCTS",
    title: "Upcoming Creations",
    description:
      "Exploring new software ideas and building practical digital products.",
    longDescription:
      "My ongoing R&D phase, where I explore AI integration, interactive UI components, and software automation to build the next generation of digital products.",
    features: ["AI Integration", "Interactive UI", "Process Automation"],
    technologies: ["Innovation", "Software", "Ideas"],
    icon: createElement(Sparkles, { size: 28 }),
    status: "COMING SOON",
    type: "Digital Products",
    role: "Creator",
    duration: "",
    video: "",
    videoPoster: "",
    gallery: getGallery("upcoming-creations"),
    githubUrl: "",
    liveUrl: "",
  },
];

export const projects = projectList;

export const categories = [
  "All",
  "Office Systems",
  "Full Stack",
  "Web & Mobile",
  "Web Development",
  "Digital Products",
];

export default projects;
