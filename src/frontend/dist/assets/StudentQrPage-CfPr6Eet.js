import { u as useParams, j as jsxRuntimeExports, m as motion, B as Button, C as CircleCheck, G as GraduationCap, a as BookOpen } from "./index-DbU4Zowp.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-DndJiJXw.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { S as Separator } from "./separator-Bqm7ZKKo.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { u as useGetStudentProfile } from "./useBackend-DujlM6hY.js";
import { T as TriangleAlert } from "./triangle-alert-Cl4poAEi.js";
import { P as Printer } from "./printer-wz6vRkjt.js";
import { U as User } from "./user-DuKtCPO6.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { C as Calendar } from "./calendar-CqSY_wrF.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
import "./index-vSQQxjS-.js";
import "./index-DC7qXEo5.js";
function formatDate(date) {
  if (!date) return "Not set";
  const ms = typeof date === "string" ? new Date(date).getTime() : Number(date) / 1e6;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function getDaysLeft(returnDate) {
  if (!returnDate) return 999;
  const ms = typeof returnDate === "string" ? new Date(returnDate).getTime() : Number(returnDate) / 1e6;
  return Math.ceil((ms - Date.now()) / (1e3 * 60 * 60 * 24));
}
function getReturnUrgency(returnDate) {
  if (!returnDate) return "normal";
  const days = getDaysLeft(returnDate);
  if (days < 0) return "overdue";
  if (days <= 2) return "urgent";
  if (days <= 5) return "warning";
  return "normal";
}
function BookStatusBadge({ book }) {
  if (book.returned) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
      "Returned"
    ] });
  }
  const urgency = getReturnUrgency(book.returnDate);
  const days = getDaysLeft(book.returnDate);
  if (urgency === "overdue") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-red-50 text-red-700 border-red-200 animate-pulse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
      "Overdue"
    ] });
  }
  if (urgency === "urgent") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-orange-50 text-orange-700 border-orange-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      "Due in ",
      days,
      "d"
    ] });
  }
  if (urgency === "warning") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-amber-50 text-amber-700 border-amber-200", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      days,
      "d left"
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-sky-50 text-sky-700 border-sky-200", children: "Issued" });
}
function QrPageSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen py-10 px-4",
      style: {
        background: "linear-gradient(160deg, oklch(0.95 0.04 210) 0%, oklch(0.97 0.02 205) 100%)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-52 mx-auto rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-lg p-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-20 rounded-full flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 rounded-full" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" })
        ] })
      ] })
    }
  );
}
function StudentQrPage() {
  var _a;
  const { userId } = useParams({ strict: false });
  const { data: student, isLoading } = useGetStudentProfile(userId);
  function handlePrint() {
    window.print();
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(QrPageSkeleton, {});
  if (!student) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen flex items-center justify-center px-4",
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
            "data-ocid": "qr.error_state",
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end max-w-lg mx-auto mb-3 print:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: handlePrint,
            className: "gap-2 bg-card/80 border-border shadow-sm hover:bg-card transition-colors",
            "data-ocid": "qr.print_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4" }),
              "Print / Save"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "max-w-lg mx-auto bg-card rounded-2xl border border-border shadow-lg print:shadow-none print:rounded-none print:border-none",
            initial: { opacity: 0, y: 22 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
            "data-ocid": "qr.challan_card",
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
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full shrink-0 border-2 border-white/40 shadow-md p-0.5 bg-white/90 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: "/assets/svga-logo.png",
                          alt: "SVGA",
                          className: "w-full h-full rounded-full object-contain"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-white text-xl leading-tight", children: "SVGA Book Bank" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs",
                            style: { color: "rgba(255,255,255,0.75)" },
                            children: "Student Digital ID"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "rgba(255,255,255,0.6)" }, children: "Printed" }),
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
                    transition: { delay: 0.1, duration: 0.35 },
                    "data-ocid": "qr.student_card",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-20 w-20 rounded-full border-2 border-border shadow-sm flex-shrink-0", children: [
                          student.profileImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            AvatarImage,
                            {
                              src: student.profileImageUrl,
                              alt: student.name
                            }
                          ) : null,
                          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-secondary text-foreground text-2xl font-bold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-muted-foreground" }) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl truncate", children: student.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate mt-0.5", children: student.phone || ((_a = student.aadhaarNumber) == null ? void 0 : _a.slice(-4).padStart(student.aadhaarNumber.length, "*")) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2 mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              className: membershipPaid ? "bg-emerald-100 text-emerald-700 border-emerald-200 gap-1 font-semibold" : "bg-amber-100 text-amber-700 border-amber-200 gap-1 font-semibold",
                              "data-ocid": "qr.membership_badge",
                              children: membershipPaid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                                " Active Member"
                              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "Pending Membership" })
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
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.course || "—" })
                          ] })
                        ] }),
                        student.college && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3 col-span-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "College" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: student.college })
                        ] }),
                        student.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-xl p-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Phone" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3.5 w-3.5 text-primary flex-shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: student.phone })
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-sky-50 border border-sky-100 rounded-xl px-3 py-2.5 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display text-sky-700", children: activeBooks.length }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-sky-600", children: "Issued" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2.5 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold font-display text-emerald-700", children: returnedBooks.length }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600", children: "Returned" })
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
                    "data-ocid": "qr.books_section",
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
                          className: "text-center py-10 text-muted-foreground",
                          "data-ocid": "qr.books_empty_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 mx-auto mb-2 opacity-25" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No books currently issued." }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70 mt-1", children: "Books will appear here once issued by the librarian." })
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-xl overflow-hidden", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-px bg-muted/80", children: [
                          "Book Title",
                          "Issue Date",
                          "Return Date",
                          "Status",
                          "Urgency"
                        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "px-3 py-2 text-xs font-semibold text-muted-foreground bg-muted/60",
                            children: h
                          },
                          h
                        )) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: issuedBooks.map((book, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.div,
                          {
                            className: "grid sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-0 hover:bg-muted/20 transition-colors",
                            initial: { opacity: 0, x: -6 },
                            animate: { opacity: 1, x: 0 },
                            transition: { delay: 0.25 + idx * 0.06, duration: 0.3 },
                            "data-ocid": `qr.book.item.${idx + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:hidden p-3 space-y-2", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: book.bookTitle }) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(BookStatusBadge, { book })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-1", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                                    " Issued:",
                                    " ",
                                    formatDate(book.issueDate)
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                                    " Due:",
                                    " ",
                                    formatDate(book.returnDate)
                                  ] })
                                ] })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: book.bookTitle }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(book.issueDate) }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(book.returnDate) }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookStatusBadge, { book }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex items-center px-3 py-3", children: !book.returned && book.returnDate && (() => {
                                const days = getDaysLeft(book.returnDate);
                                const urgency = getReturnUrgency(book.returnDate);
                                if (urgency === "overdue")
                                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-red-600", children: [
                                    Math.abs(days),
                                    "d overdue"
                                  ] });
                                if (urgency === "urgent")
                                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-orange-600", children: [
                                    "Due in ",
                                    days,
                                    "d"
                                  ] });
                                if (urgency === "warning")
                                  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-amber-600", children: [
                                    days,
                                    "d left"
                                  ] });
                                return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: days > 998 ? "—" : `${days}d left` });
                              })() })
                            ]
                          },
                          book.requestId
                        )) })
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-b-2xl px-6 py-4 print:rounded-b-none",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.55 0.14 210) 0%, oklch(0.48 0.16 220) 100%)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-center",
                      style: { color: "rgba(255,255,255,0.7)" },
                      children: "SVGA Book Bank • Official Digital Receipt • Made by Devansh Nisar"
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
          " SVGA Book Bank — Not transferable"
        ] })
      ]
    }
  );
}
export {
  StudentQrPage
};
