import { d as createLucideIcon, w as useAuth, g as useAdminAuth, b as useNavigate, r as reactExports, j as jsxRuntimeExports, x as Link, S as SVGALogo, a as BookOpen, B as Button, m as motion, c as BrandingFooter } from "./index-DbU4Zowp.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { B as Bell, S as ScrollArea } from "./scroll-area-B9_Yr6v1.js";
import { E as useAdminPendingCount, G as useAllRequests } from "./useBackend-DujlM6hY.js";
import { u as useLocation, a as LayoutDashboard, C as ClipboardList, L as LogOut, M as Menu } from "./index-CrPFl5Rb.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { X } from "./x-DgLcw4kQ.js";
import { A as AnimatePresence } from "./index-FeDSYUEh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const navItems = [
  { label: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Requests", path: "/admin/requests", icon: ClipboardList },
  { label: "Inventory", path: "/admin/inventory", icon: BookOpen },
  { label: "Students", path: "/admin/students", icon: Users },
  { label: "Audit Log", path: "/admin/audit-log", icon: ClipboardList },
  { label: "Settings", path: "/admin/settings", icon: Settings }
];
function NotificationBell() {
  const [open, setOpen] = reactExports.useState(false);
  const { data: pendingCount = 0 } = useAdminPendingCount();
  const { data: requests = [] } = useAllRequests();
  const dropdownRef = reactExports.useRef(null);
  const navigate = useNavigate();
  const recentPending = [...requests].filter((r) => r.status === "Pending").sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);
  const formatRelative = (iso) => {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 6e4);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short"
    });
  };
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: dropdownRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        className: "relative flex items-center justify-center h-9 w-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors",
        "aria-label": "Notifications",
        "data-ocid": "admin.notification_bell",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-5 w-5" }),
          pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 h-4.5 w-4.5 min-w-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none", children: pendingCount > 99 ? "99+" : pendingCount })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -6, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -6, scale: 0.97 },
        transition: { duration: 0.15 },
        className: "absolute right-0 top-full mt-2 w-80 rounded-xl bg-card border border-border shadow-xl z-50 overflow-hidden",
        "data-ocid": "admin.notification_dropdown",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-sm", children: "Pending Requests" }),
            pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-red-100 text-red-700 border border-red-200 rounded-full px-2 py-0.5 font-semibold", children: [
              pendingCount,
              " new"
            ] })
          ] }),
          recentPending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-4 py-8 text-center",
              "data-ocid": "admin.notification_dropdown.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-8 w-8 text-muted-foreground/30 mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No pending requests" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-1", children: recentPending.map((req, i) => {
            var _a;
            const totalBooks = ((_a = req.requestedBooks) == null ? void 0 : _a.length) ?? 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setOpen(false);
                  navigate({
                    to: "/admin/requests",
                    search: {
                      search: "",
                      status: "",
                      course: "",
                      dateFrom: "",
                      dateTo: ""
                    }
                  });
                },
                className: "w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0",
                "data-ocid": `admin.notification_dropdown.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: req.studentName ?? "Student" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground whitespace-nowrap shrink-0", children: formatRelative(req.createdAt) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    totalBooks,
                    " book",
                    totalBooks !== 1 ? "s" : "",
                    " ",
                    "requested"
                  ] })
                ]
              },
              req.requestId
            );
          }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setOpen(false);
                navigate({
                  to: "/admin/requests",
                  search: {
                    search: "",
                    status: "",
                    course: "",
                    dateFrom: "",
                    dateTo: ""
                  }
                });
              },
              className: "w-full text-xs text-primary font-semibold hover:underline py-1 text-center",
              "data-ocid": "admin.notification_dropdown.view_all",
              children: "View all requests →"
            }
          ) })
        ]
      },
      "notif-dropdown"
    ) })
  ] });
}
function AdminLayout({ children }) {
  const { logout } = useAuth();
  const { adminLogout, getAdminUsername } = useAdminAuth();
  const adminUsername = getAdminUsername();
  const location = useLocation();
  const navigate = useNavigate();
  const { data: pendingCount = 0 } = useAdminPendingCount();
  const [mobileMenuOpen, setMobileMenuOpen] = reactExports.useState(false);
  const handleLogout = () => {
    logout();
    adminLogout();
    ue.success("Logged out successfully");
    navigate({ to: "/", replace: true });
  };
  reactExports.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  reactExports.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "navbar-bg border-b border-white/10 shadow-subtle sticky top-0 z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-3 sm:px-4 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-14 sm:h-16 gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/",
            className: "hover:opacity-85 transition-smooth shrink-0",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SVGALogo, { size: "sm", variant: "navbar" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "text-xs font-semibold bg-white/15 text-white border-white/20 shrink-0",
            children: "Admin"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-1", children: navItems.map((item) => {
        const isActive = location.pathname.startsWith(item.path);
        const isRequests = item.label === "Requests";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: item.path,
            "data-ocid": `admin.nav.${item.label.toLowerCase()}`,
            className: `relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-body transition-smooth ${isActive ? "bg-white/20 text-white font-medium" : "text-white/80 hover:text-white hover:bg-white/10"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-4 w-4" }),
              item.label,
              isRequests && pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 inline-flex items-center justify-center h-4 min-w-[16px] rounded-full bg-red-500 text-white text-[10px] font-bold px-1 leading-none", children: pendingCount > 99 ? "99+" : pendingCount })
            ]
          },
          item.path
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationBell, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-2 bg-white/15 border border-white/20 rounded-lg px-2.5 py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-5 rounded-full bg-white/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-white uppercase", children: adminUsername.charAt(0) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-white truncate max-w-[80px]", children: adminUsername })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: handleLogout,
            className: "hidden md:flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/10 transition-smooth",
            "data-ocid": "admin.logout_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden lg:inline text-sm", children: "Sign out" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setMobileMenuOpen((v) => !v),
            className: "md:hidden flex items-center justify-center h-9 w-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors",
            "aria-label": mobileMenuOpen ? "Close menu" : "Open menu",
            "data-ocid": "admin.mobile_menu_toggle",
            children: mobileMenuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: mobileMenuOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.15 },
          className: "fixed inset-0 z-30 bg-black/40 md:hidden",
          onClick: () => setMobileMenuOpen(false)
        },
        "mobile-nav-overlay"
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { x: -280, opacity: 0 },
          animate: { x: 0, opacity: 1 },
          exit: { x: -280, opacity: 0 },
          transition: { type: "tween", duration: 0.22, ease: "easeOut" },
          className: "fixed top-14 left-0 bottom-0 w-72 z-[35] navbar-bg border-r border-white/10 shadow-xl md:hidden flex flex-col",
          "data-ocid": "admin.mobile_nav_drawer",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 border-b border-white/10 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-full bg-white/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-white uppercase", children: adminUsername.charAt(0) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-white truncate", children: adminUsername }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60", children: "Administrator" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 px-3 py-4 space-y-1 overflow-y-auto", children: navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              const isRequests = item.label === "Requests";
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: item.path,
                  "data-ocid": `admin.mobile_nav.${item.label.toLowerCase()}`,
                  className: `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-body transition-colors ${isActive ? "bg-white/20 text-white font-medium" : "text-white/75 hover:text-white hover:bg-white/10"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "h-5 w-5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1", children: item.label }),
                    isRequests && pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center h-5 min-w-[20px] rounded-full bg-red-500 text-white text-[10px] font-bold px-1.5 leading-none", children: pendingCount > 99 ? "99+" : pendingCount })
                  ]
                },
                item.path
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-6 pt-2 border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setMobileMenuOpen(false);
                  handleLogout();
                },
                className: "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-300 hover:bg-red-500/20 transition-colors",
                "data-ocid": "admin.mobile_logout_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-5 w-5 shrink-0" }),
                  "Sign out"
                ]
              }
            ) })
          ]
        },
        "mobile-nav-drawer"
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.main,
      {
        className: "flex-1 overflow-x-hidden",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.18, ease: "easeOut" },
        children
      },
      location.pathname
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BrandingFooter, {})
  ] });
}
export {
  AdminLayout as A,
  Settings as S,
  Users as U
};
