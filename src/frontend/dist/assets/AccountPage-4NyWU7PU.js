import { d as createLucideIcon, l as useCurrentUser, e as useStudentAuth, b as useNavigate, r as reactExports, q as useQueryClient, j as jsxRuntimeExports, B as Button, m as motion, G as GraduationCap, C as CircleCheck, a as BookOpen } from "./index-DbU4Zowp.js";
import { S as StudentLayout } from "./StudentLayout-CmL6zfyl.js";
import { S as StatusBadge } from "./StatusBadge-h2_ngL4F.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-DndJiJXw.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { C as Card, a as CardHeader, b as CardTitle, d as CardContent } from "./card-DullitgT.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BmqJMm0B.js";
import { S as Separator } from "./separator-Bqm7ZKKo.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { h as usePaymentStatus, B as useGetMyIssuedBooks, C as useGetQrCodeData, D as useMutation } from "./useBackend-DujlM6hY.js";
import { b as browser } from "./browser-C2EpYk9g.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { L as LogOut } from "./index-CrPFl5Rb.js";
import { Q as QrCode } from "./qr-code-BqaI1E7f.js";
import { D as Download } from "./download-C-KoxhbO.js";
import { U as User } from "./user-DuKtCPO6.js";
import { C as Camera } from "./camera-DEWaLSyv.js";
import { H as Hash } from "./hash-DHyhmjv3.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { B as Building } from "./building-CpITxl37.js";
import { C as CreditCard } from "./credit-card-Io6YVLT6.js";
import { R as RotateCcw } from "./rotate-ccw-BEs-FMGq.js";
import "./index-FeDSYUEh.js";
import "./Combination-wTiW6gph.js";
import "./index-vSQQxjS-.js";
import "./index-CFF2REo2.js";
import "./index-DL0AmOVA.js";
import "./x-DgLcw4kQ.js";
import "./index-DC7qXEo5.js";
import "./index-CSP2-I4u.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 10h2", key: "8sgtl7" }],
  ["path", { d: "M16 14h2", key: "epxaof" }],
  ["path", { d: "M6.17 15a3 3 0 0 1 5.66 0", key: "n6f512" }],
  ["circle", { cx: "9", cy: "11", r: "2", key: "yxgjnd" }],
  ["rect", { x: "2", y: "5", width: "20", height: "14", rx: "2", key: "qneu4z" }]
];
const IdCard = createLucideIcon("id-card", __iconNode);
function ProfileField({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: value ?? "—" })
    ] })
  ] });
}
function QrCanvas({
  data,
  size = 112,
  className = ""
}) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!ref.current || !data) return;
    browser.toCanvas(ref.current, data, {
      width: size,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" }
    }).catch(console.error);
  }, [data, size]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "canvas",
    {
      ref,
      width: size,
      height: size,
      className: `rounded-lg ${className}`
    }
  );
}
function useQrDownload(data, studentId) {
  return () => {
    browser.toDataURL(data, {
      width: 400,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" }
    }).then((url) => {
      const a = document.createElement("a");
      a.href = url;
      a.download = `SVGA-QR-${studentId}.png`;
      a.click();
    }).catch(() => ue.error("Failed to download QR code"));
  };
}
function AccountPage() {
  var _a, _b;
  const { data: user } = useCurrentUser();
  const { data: payment } = usePaymentStatus();
  const { logout } = useStudentAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = reactExports.useState(false);
  const qc = useQueryClient();
  const fileRef = reactExports.useRef(null);
  const [returningId, setReturningId] = reactExports.useState(null);
  const [returnDialogOpen, setReturnDialogOpen] = reactExports.useState(false);
  const [qrDialogOpen, setQrDialogOpen] = reactExports.useState(false);
  const { data: issuedBooks = [], isLoading: issuedLoading } = useGetMyIssuedBooks();
  const { data: qrContent } = useGetQrCodeData((user == null ? void 0 : user.studentId) ?? "");
  const qrData = qrContent || (user == null ? void 0 : user.studentId) || "";
  const downloadQr = useQrDownload(qrData, (user == null ? void 0 : user.studentId) ?? "student");
  const updateImageMutation = useMutation({
    mutationFn: async (_file) => {
      ue.success("Profile photo updated locally!");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUser"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const handleReturnRequest = (requestId) => {
    setReturningId(requestId);
    setReturnDialogOpen(true);
  };
  const handleReturnDialogClose = () => {
    setReturnDialogOpen(false);
    setReturningId(null);
  };
  const paymentDate = payment && new Date(Number(payment.createdAt) / 1e6).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showLogoutConfirm, onOpenChange: setShowLogoutConfirm, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-sm",
        "data-ocid": "account.logout_dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Sign Out" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground py-2", children: "Are you sure you want to sign out? You can log back in anytime with your Aadhaar number." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setShowLogoutConfirm(false),
                "data-ocid": "account.logout_dialog.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "destructive",
                onClick: () => {
                  logout();
                  qc.clear();
                  setShowLogoutConfirm(false);
                  ue.success("Logged out successfully");
                  navigate({ to: "/", replace: true });
                },
                "data-ocid": "account.logout_dialog.confirm_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 mr-2" }),
                  " Sign Out"
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: returnDialogOpen,
        onOpenChange: (open) => !open && handleReturnDialogClose(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-md",
            "data-ocid": "account.return_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "How to Return Your Books" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: "Book returns are processed in person at the SVGA library." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "list-decimal list-inside space-y-2 text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Bring the book(s) physically to the SVGA Book Bank." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Show your Student ID or this app to the librarian." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "The librarian will inspect the books and confirm the return." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Your ₹200 deposit will be refunded after verification." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-sky-50 border border-sky-200 p-3 text-xs text-sky-800", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Library hours:" }),
                  " Mon–Sat, 9 AM – 5 PM",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "Contact the SVGA Book Bank desk for assistance."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleReturnDialogClose,
                  "data-ocid": "account.return_dialog.close_button",
                  children: "Got it"
                }
              ) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: qrDialogOpen, onOpenChange: setQrDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", "data-ocid": "account.qr_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-5 w-5 text-primary" }),
        " Your Student QR Code"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "Show this to admin for book collection / return" }),
        qrData ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-white border-2 border-[#B8E0E8] p-4 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCanvas, { data: qrData, size: 220 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-56 h-56 rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary text-sm tracking-wider", children: (user == null ? void 0 : user.studentId) ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: user == null ? void 0 : user.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "gap-2",
            onClick: downloadQr,
            "data-ocid": "account.qr_dialog.download_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
              " Download QR"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground mb-1", children: "My Account" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Manage your profile and membership details" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "gap-2 text-destructive border-destructive/30 hover:bg-destructive/5",
                onClick: () => setShowLogoutConfirm(true),
                "data-ocid": "account.logout_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4" }),
                  " Sign Out"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border border-border md:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-lg font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5 text-primary" }),
                " Personal Information"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 sm:w-32 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-24 w-24 border-4 border-card shadow-elevated", children: [
                      (user == null ? void 0 : user.profileImageUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AvatarImage,
                        {
                          src: user.profileImageUrl,
                          alt: user.name
                        }
                      ) : null,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-3xl font-bold", children: ((_b = (_a = user == null ? void 0 : user.name) == null ? void 0 : _a.charAt(0)) == null ? void 0 : _b.toUpperCase()) ?? "S" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          var _a2;
                          return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
                        },
                        className: "absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-elevated hover:bg-primary/90 transition-smooth",
                        "aria-label": "Change profile photo",
                        "data-ocid": "account.upload_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3.5 w-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        ref: fileRef,
                        type: "file",
                        accept: "image/*",
                        className: "hidden",
                        onChange: (e) => {
                          var _a2;
                          const f = (_a2 = e.target.files) == null ? void 0 : _a2[0];
                          if (f) updateImageMutation.mutate(f);
                        }
                      }
                    )
                  ] }),
                  updateImageMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Uploading..." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProfileField,
                      {
                        icon: User,
                        label: "Full Name",
                        value: user == null ? void 0 : user.name
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProfileField,
                      {
                        icon: Hash,
                        label: "Aadhaar Number",
                        value: (user == null ? void 0 : user.aadhaarNumber) ? `xxxx-xxxx-${user.aadhaarNumber.slice(-4)}` : "—"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProfileField,
                      {
                        icon: Phone,
                        label: "Phone Number",
                        value: user == null ? void 0 : user.phone
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProfileField,
                      {
                        icon: GraduationCap,
                        label: "Course / Stream",
                        value: user == null ? void 0 : user.course
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProfileField,
                      {
                        icon: Building,
                        label: "College",
                        value: user == null ? void 0 : user.college
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-4 w-4 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Student ID" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary text-base tracking-wider", children: (user == null ? void 0 : user.studentId) ?? "—" })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground", children: "To update your profile information, please contact SVGA Book Bank admin." })
                ] })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-lg font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5 text-primary" }),
                " Membership Status"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Membership Deposit" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: payment ? "Paid" : "unpaid" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-bold text-primary", children: "₹200" }),
                  payment ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    "Paid on ",
                    paymentDate
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-600 mt-1", children: "Payment pending — pay to activate borrowing" })
                ] }),
                payment && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-emerald-700", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Membership Active" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Payment ID" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground truncate max-w-[160px]", children: payment._id || "DEMO" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Amount Paid" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                        "₹",
                        payment.amount
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Deposit refund" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-emerald-700 font-medium", children: "On book return" })
                    ] })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border border-border", "data-ocid": "account.qr_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-lg font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-5 w-5 text-primary" }),
                " Your Student QR Code"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "Show this to admin for book collection / return" }),
                qrData ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-white border-2 border-[#B8E0E8] p-4 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCanvas, { data: qrData, size: 160 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-44 h-44 rounded-2xl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground text-center", children: (user == null ? void 0 : user.studentId) ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "gap-1.5",
                      onClick: () => setQrDialogOpen(true),
                      "data-ocid": "account.qr_card.view_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-3.5 w-3.5" }),
                        " View Full QR"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "gap-1.5",
                      onClick: downloadQr,
                      "data-ocid": "account.qr_card.download_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                        " Download"
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border border-border md:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-lg font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IdCard, { className: "h-5 w-5 text-primary" }),
                " Member ID Card"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] p-4 shadow-elevated",
                  "data-ocid": "account.id_card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold text-primary uppercase tracking-widest mb-1", children: "SVGA BOOK BANK" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg leading-tight truncate", children: (user == null ? void 0 : user.name) ?? "—" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-primary text-sm font-bold mt-1", children: (user == null ? void 0 : user.studentId) ?? "—" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 truncate", children: (user == null ? void 0 : user.course) ?? "—" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatusBadge,
                          {
                            status: payment ? "active" : "unpaid",
                            className: "text-[10px]"
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex flex-col items-center gap-1", children: [
                        qrData ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-white border border-primary/10 p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCanvas, { data: qrData, size: 100 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-28 h-28 rounded-lg" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Scan to verify" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-primary/10 text-[10px] text-muted-foreground", children: [
                      (user == null ? void 0 : user.college) ?? "SVGA College",
                      " · Shree Vile Parle Gujarati Association"
                    ] })
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "border border-border md:col-span-2",
                "data-ocid": "account.issued_books.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-lg font-display flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
                    " Currently Issued Books",
                    issuedBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-auto bg-primary/10 text-primary border-primary/20", children: issuedBooks.length })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                    issuedLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b"].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : issuedBooks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "py-8 text-center",
                        "data-ocid": "account.issued_books.empty_state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-6 w-6 text-muted-foreground" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No books currently issued" })
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-xs text-muted-foreground font-medium", children: "#" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-xs text-muted-foreground font-medium", children: "Request ID" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-xs text-muted-foreground font-medium", children: "Date" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-xs text-muted-foreground font-medium", children: "Books" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 pr-4 text-xs text-muted-foreground font-medium", children: "Status" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 text-xs text-muted-foreground font-medium", children: "Action" })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: issuedBooks.map((req, idx) => {
                        const date = new Date(
                          Number(req.createdAt) / 1e6
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        });
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "tr",
                          {
                            className: "border-b border-border/50 last:border-0 hover:bg-muted/20 transition-smooth",
                            "data-ocid": `account.issued_books.item.${idx + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-4 text-muted-foreground", children: idx + 1 }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 pr-4 font-mono text-xs text-primary", children: [
                                "#",
                                req.requestId.slice(-8).toUpperCase()
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-4 text-muted-foreground text-xs", children: date }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-foreground", children: [
                                req.selectedBookIds.length,
                                " library",
                                req.requestedBooks.length > 0 ? ` + ${req.requestedBooks.length} procurement` : ""
                              ] }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3", children: req.status === "Approved" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Button,
                                {
                                  variant: "outline",
                                  size: "sm",
                                  className: "gap-1.5 text-xs h-7",
                                  onClick: () => handleReturnRequest(req.requestId),
                                  disabled: returningId === req.requestId,
                                  "data-ocid": `account.issued_books.return_button.${idx + 1}`,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3 w-3" }),
                                    "Request Return"
                                  ]
                                }
                              ) })
                            ]
                          },
                          req.requestId
                        );
                      }) })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-3 pt-3 border-t border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-600 inline mr-1" }),
                      "Return requests are confirmed by the SVGA librarian. You will be notified once processed."
                    ] })
                  ] })
                ]
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  AccountPage
};
