import { u as useParams, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, C as CircleCheck, G as GraduationCap, a as BookOpen } from "./index-DbU4Zowp.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { u as useGetStudentProfile } from "./useBackend-DujlM6hY.js";
import { b as browser } from "./browser-C2EpYk9g.js";
import { T as TriangleAlert } from "./triangle-alert-Cl4poAEi.js";
import { P as Printer } from "./printer-wz6vRkjt.js";
import { U as User } from "./user-DuKtCPO6.js";
import { C as Calendar } from "./calendar-CqSY_wrF.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
function getReturnUrgency(returnDate) {
  if (!returnDate) return "normal";
  const nowMs = Date.now();
  const returnMs = typeof returnDate === "string" ? new Date(returnDate).getTime() : Number(returnDate / BigInt(1e6));
  const daysLeft = Math.ceil((returnMs - nowMs) / (1e3 * 60 * 60 * 24));
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 2) return "urgent";
  if (daysLeft <= 5) return "warning";
  return "normal";
}
function getDaysLeft(returnDate) {
  if (!returnDate) return 999;
  const returnMs = typeof returnDate === "string" ? new Date(returnDate).getTime() : Number(returnDate / BigInt(1e6));
  return Math.ceil((returnMs - Date.now()) / (1e3 * 60 * 60 * 24));
}
function formatDate(date) {
  if (!date) return "Not set";
  const ms = typeof date === "string" ? new Date(date).getTime() : Number(date / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function useQrCanvas(url) {
  const canvasRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!url || !canvasRef.current) return;
    browser.toCanvas(canvasRef.current, url, {
      width: 140,
      margin: 1,
      color: { dark: "#1e3a5f", light: "#ffffff" }
    });
  }, [url]);
  return canvasRef;
}
function UrgencyPill({
  urgency,
  daysLeft
}) {
  if (urgency === "overdue")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-red-50 text-red-700 border-red-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
      "Overdue"
    ] });
  if (urgency === "urgent")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-red-50 text-red-600 border-red-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      "Due in ",
      daysLeft,
      "d"
    ] });
  if (urgency === "warning")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-amber-50 text-amber-700 border-amber-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      daysLeft,
      "d left"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-sky-50 text-sky-700 border-sky-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
    daysLeft > 998 ? "—" : `${daysLeft}d left`
  ] });
}
function BookRow({ book, index }) {
  const urgency = getReturnUrgency(book.returnDate);
  const daysLeft = getDaysLeft(book.returnDate);
  const showDueSoon = !book.returned && (urgency === "urgent" || urgency === "overdue");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col gap-2 py-3.5 border-b border-dashed border-border/60 last:border-0",
      initial: { opacity: 0, x: -6 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: 0.18 + index * 0.06, duration: 0.3 },
      "data-ocid": `student.profile.book.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-snug", children: book.bookTitle })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: book.returned ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
            "Returned"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border bg-sky-50 text-sky-700 border-sky-200", children: "Issued" }),
            showDueSoon && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border bg-red-50 text-red-600 border-red-200 animate-pulse", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
              "Due Soon"
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 ml-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-muted-foreground flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "Issued: ",
              formatDate(book.issueDate)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-muted-foreground flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "Due: ",
              formatDate(book.returnDate)
            ] })
          ] }),
          !book.returned && book.returnDate && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UrgencyPill, { urgency, daysLeft }) })
        ] })
      ]
    }
  );
}
function ProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen flex flex-col items-center pt-12 p-4",
      style: {
        background: "linear-gradient(160deg, oklch(0.95 0.04 210) 0%, oklch(0.97 0.02 205) 100%)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-xl space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48 mx-auto rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-1 w-full rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 w-full rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl" })
      ] })
    }
  );
}
function StudentProfilePage() {
  var _a;
  const { userId } = useParams({ strict: false });
  const { data: student, isLoading, isError } = useGetStudentProfile(userId);
  const [isPrinting, setIsPrinting] = reactExports.useState(false);
  const profileUrl = typeof window !== "undefined" ? `${window.location.origin}/student/profile/${userId}` : "";
  const qrCanvasRef = useQrCanvas(profileUrl);
  function handlePrint() {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 80);
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSkeleton, {});
  if (isError || !student) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen flex items-center justify-center p-4",
        style: {
          background: "linear-gradient(160deg, oklch(0.95 0.04 210) 0%, oklch(0.97 0.02 205) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "text-center space-y-4 max-w-xs",
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.35 },
            "data-ocid": "student.profile.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-8 w-8 text-red-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Student Not Found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No student record matches this QR code. Please contact SVGA Book Bank administration." })
            ]
          }
        )
      }
    );
  }
  const issuedBooks = student.issuedBooksInfo ?? [];
  const activeBooks = issuedBooks.filter((b) => !b.returned);
  const returnedBooks = issuedBooks.filter((b) => b.returned);
  const membershipPaid = student.membershipStatus === "PAID";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen py-8 px-4 print:py-0 print:px-0 print:bg-white",
      style: {
        background: "linear-gradient(160deg, oklch(0.94 0.05 210) 0%, oklch(0.96 0.03 205) 50%, oklch(0.97 0.02 200) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex justify-end max-w-xl mx-auto mb-3 print:hidden",
            "data-ocid": "student.profile.print_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handlePrint,
                disabled: isPrinting,
                type: "button",
                className: "gap-2 bg-card/80 border-border shadow-subtle hover:bg-card transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4" }),
                  isPrinting ? "Preparing..." : "Print / Save"
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "max-w-xl mx-auto bg-card rounded-2xl border border-border shadow-warm print:shadow-none print:rounded-none print:border-none print-challan",
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
            "data-ocid": "student.profile.challan_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-t-2xl px-6 py-5 flex items-center justify-between print:rounded-t-none",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.55 0.14 210) 0%, oklch(0.48 0.16 220) 100%)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: "/assets/svga-logo.png",
                          alt: "SVGA",
                          className: "h-12 w-12 rounded-full object-cover border-2 border-white/40 flex-shrink-0 shadow-md"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-white text-lg leading-tight", children: "SVGA Book Bank" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-body",
                            style: { color: "rgba(255,255,255,0.75)" },
                            children: "Student Library Card"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs font-body",
                          style: { color: "rgba(255,255,255,0.6)" },
                          children: "Issued"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm font-mono",
                          style: { color: "rgba(255,255,255,0.9)" },
                          children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric"
                          })
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t-2 border-dashed border-border/50 mx-6" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.section,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.12, duration: 0.35 },
                    "data-ocid": "student.profile.card",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                        student.profileImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: student.profileImageUrl,
                            alt: student.name,
                            className: "h-16 w-16 rounded-full object-cover border-2 border-border flex-shrink-0 shadow-subtle"
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-secondary flex items-center justify-center border-2 border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-muted-foreground" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-xl truncate", children: student.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body truncate", children: student.phone || `Aadhaar: xxxx-${((_a = student.aadhaarNumber) == null ? void 0 : _a.slice(-4)) ?? "????"}` }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mt-2 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: membershipPaid ? "default" : "secondary",
                              className: "text-xs gap-1",
                              "data-ocid": "student.profile.membership_badge",
                              children: membershipPaid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                                "Active Member"
                              ] }) : "Pending Membership"
                            }
                          ) })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-2.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Student ID" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-mono font-medium text-foreground truncate", children: student.studentId })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Course" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3.5 w-3.5 text-primary flex-shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.course })
                          ] })
                        ] }),
                        student.college && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3 col-span-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "College" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.college })
                        ] }),
                        student.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Phone" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: student.phone })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-sky-50 border border-sky-100 rounded-xl px-3 py-2.5 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display text-sky-700", children: activeBooks.length }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-sky-600", children: "Books Issued" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2.5 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display text-emerald-700", children: returnedBooks.length }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600", children: "Books Returned" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-muted/60 border border-border rounded-xl px-3 py-2.5 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display text-foreground", children: issuedBooks.length }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total" })
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t-2 border-dashed border-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.section,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.2, duration: 0.35 },
                    "data-ocid": "student.profile.books_section",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                          "Issued Books"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                          issuedBooks.length,
                          " ",
                          issuedBooks.length === 1 ? "book" : "books"
                        ] })
                      ] }),
                      issuedBooks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "text-center py-8 text-muted-foreground",
                          "data-ocid": "student.profile.books_empty_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 mx-auto mb-2 opacity-30" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No books currently issued." })
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: issuedBooks.map((book, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(BookRow, { book, index: idx }, book.requestId)) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t-2 border-dashed border-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.section,
                  {
                    className: "flex flex-col items-center gap-3 py-2",
                    initial: { opacity: 0, scale: 0.95 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { delay: 0.28, duration: 0.4 },
                    "data-ocid": "student.profile.qr_section",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Scan to verify student record" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl border border-border bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: qrCanvasRef, className: "block" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground text-center break-all max-w-xs", children: student.studentId })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-b-2xl px-6 py-3 print:rounded-b-none",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.55 0.14 210) 0%, oklch(0.48 0.16 220) 100%)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-center font-body",
                      style: { color: "rgba(255,255,255,0.7)" },
                      children: "Official digital receipt · SVGA Book Bank System · Not transferable"
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground/60 mt-6 print:hidden", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " SVGA Book Bank. This is an official digital library card."
        ] })
      ]
    }
  );
}
export {
  StudentProfilePage
};
