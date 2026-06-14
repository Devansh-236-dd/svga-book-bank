import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as BookOpen, G as GraduationCap, C as CircleCheck, B as Button, L as LoaderCircle, F as BookDecisionStatus } from "./index-DbU4Zowp.js";
import { A as AdminLayout } from "./AdminLayout-DMmV_6Uo.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { C as Check, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-DVVIJTKS.js";
import { N as useGetRequestDetails, O as useCompleteApproval, P as useApproveBook, Q as useRejectBook, R as useReserveBookForRequest, S as useAdminPendingRequests, T as useCompletedForms, U as useManualBooksToPurchase, V as useUpdateManualBookStatus } from "./useBackend-DujlM6hY.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { X } from "./x-DgLcw4kQ.js";
import { U as User } from "./user-DuKtCPO6.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { M as Mail } from "./mail-C1OZAbK0.js";
import { C as CalendarClock } from "./calendar-clock-C5mNXVFT.js";
import { M as MapPin } from "./map-pin-CQBHfKSA.js";
import { T as TriangleAlert } from "./triangle-alert-Cl4poAEi.js";
import { C as ClipboardList } from "./index-CrPFl5Rb.js";
import { P as Package } from "./package-3TYPrODO.js";
import "./scroll-area-B9_Yr6v1.js";
import "./index-FeDSYUEh.js";
import "./index-vSQQxjS-.js";
import "./index-IXOTxK3N.js";
import "./index-CFF2REo2.js";
import "./Combination-wTiW6gph.js";
import "./chevron-up-E37zpbIo.js";
import "./index-DL0AmOVA.js";
import "./index-DC7qXEo5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
function fmtDate(val) {
  if (!val) return "—";
  try {
    const ms = typeof val === "bigint" ? Number(val) / 1e6 : typeof val === "number" ? val : Date.parse(val);
    return new Date(ms).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch {
    return "—";
  }
}
function DecisionBadge({ status }) {
  const s = typeof status === "string" ? status.toLowerCase() : status;
  if (s === "approved")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-700 border-0 text-xs shrink-0", children: "✅ Approved" });
  if (s === "rejected")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-red-100 text-red-700 border-0 text-xs shrink-0", children: "❌ Rejected" });
  if (s === "reserved")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-indigo-100 text-indigo-700 border-0 text-xs shrink-0", children: "🔖 Reserved" });
  if (s === "ordered")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-100 text-blue-700 border-0 text-xs shrink-0", children: "📦 Ordered" });
  if (s === "arrived")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-purple-100 text-purple-700 border-0 text-xs shrink-0", children: "📚 Arrived" });
  if (s === "readyforcollection" || s === "ready_for_collection")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-700 border-0 text-xs shrink-0", children: "🎯 Ready for Collection" });
  if (s === "collected")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-teal-100 text-teal-700 border-0 text-xs shrink-0", children: "✔ Collected" });
  if (s === "returned")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-muted text-muted-foreground border-0 text-xs shrink-0", children: "↩️ Returned" });
  if (s === "issued")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-800 border-0 text-xs shrink-0", children: "📗 Issued" });
  if (s === "purchased")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-indigo-100 text-indigo-700 border-0 text-xs shrink-0", children: "🛍 Purchased" });
  if (s === "specialorder")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-orange-100 text-orange-700 border-0 text-xs shrink-0", children: "📋 Special Order" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-100 text-amber-700 border-0 text-xs shrink-0", children: "⏳ Pending" });
}
function InventoryBookCard({
  book,
  index,
  requestIdx,
  requestId,
  isPending,
  localStatus,
  onDecision,
  mode = "edit"
}) {
  const approveBook = useApproveBook();
  const rejectBook = useRejectBook();
  const reserveBook = useReserveBookForRequest();
  const [reserveDate, setReserveDate] = reactExports.useState("");
  const [showReserveInput, setShowReserveInput] = reactExports.useState(false);
  const [loadingAction, setLoadingAction] = reactExports.useState(null);
  const isUnavailable = book.availabilityStatus.toLowerCase().includes("unavailable") || book.availabilityStatus.toLowerCase().includes("issued") || book.availabilityStatus.toLowerCase().includes("checked out") || book.availabilityStatus.toLowerCase().includes("not available");
  const isDecided = localStatus !== "pending";
  const isReserved = localStatus === "reserved";
  const handleApprove = async () => {
    setLoadingAction("approve");
    const prev = localStatus;
    onDecision(book.bookId, "approved");
    try {
      await approveBook.mutateAsync({ requestId, bookId: book.bookId });
      ue.success(`"${book.title}" approved`);
    } catch (err) {
      onDecision(book.bookId, prev);
      ue.error(err instanceof Error ? err.message : "Failed to approve");
    } finally {
      setLoadingAction(null);
    }
  };
  const handleReject = async () => {
    setLoadingAction("reject");
    const prev = localStatus;
    onDecision(book.bookId, "rejected");
    try {
      await rejectBook.mutateAsync({ requestId, bookId: book.bookId });
      ue.success(`"${book.title}" rejected`);
    } catch (err) {
      onDecision(book.bookId, prev);
      ue.error(err instanceof Error ? err.message : "Failed to reject");
    } finally {
      setLoadingAction(null);
    }
  };
  const handleReserve = async () => {
    setLoadingAction("reserve");
    const prev = localStatus;
    onDecision(book.bookId, "reserved");
    try {
      await reserveBook.mutateAsync({
        requestId,
        bookId: book.bookId,
        expectedAvailabilityDate: reserveDate || void 0
      });
      ue.success(`"${book.title}" reserved`);
      setShowReserveInput(false);
    } catch (err) {
      onDecision(book.bookId, prev);
      ue.error(err instanceof Error ? err.message : "Failed to reserve");
    } finally {
      setLoadingAction(null);
    }
  };
  const cardBg = isDecided ? localStatus === "approved" ? "bg-emerald-50 border-emerald-200" : localStatus === "rejected" ? "bg-red-50 border-red-200" : "bg-indigo-50 border-indigo-200" : isUnavailable ? "bg-amber-50 border-amber-200" : "bg-card border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 space-y-3 transition-colors ${cardBg}`,
      "data-ocid": `admin.requests.book_card.${requestIdx + 1}.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-sm text-foreground", children: book.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-muted-foreground", children: [
              book.bookNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Book No:" }),
                " ",
                book.bookNumber
              ] }),
              book.author && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Author:" }),
                " ",
                book.author
              ] }),
              book.edition && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Edition:" }),
                " ",
                book.edition
              ] }),
              book.subject && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Subject:" }),
                " ",
                book.subject
              ] }),
              book.publisher && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Publisher:" }),
                " ",
                book.publisher
              ] })
            ] }),
            isUnavailable && book.currentHolder && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-amber-700 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Current Holder:" }),
                " ",
                book.currentHolder
              ] }),
              book.expectedReturnDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-amber-700 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Expected Return:" }),
                " ",
                fmtDate(book.expectedReturnDate)
              ] }),
              book.queueLength > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-indigo-600 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Queue Position:" }),
                " ",
                book.queueLength,
                " student",
                book.queueLength !== 1 ? "s" : "",
                " ",
                "waiting"
              ] })
            ] }),
            isReserved && book.currentHolder && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 p-2 rounded-lg bg-indigo-50 border border-indigo-200 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-indigo-700", children: "Reservation Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-indigo-600 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Current Holder:" }),
                " ",
                book.currentHolder
              ] }),
              book.expectedReturnDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-indigo-600 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Expected Return:" }),
                " ",
                fmtDate(book.expectedReturnDate)
              ] }),
              book.queueLength > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-indigo-600", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Queue Position:" }),
                " #",
                book.queueLength
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DecisionBadge, { status: localStatus })
        ] }),
        isPending && mode !== "readonly" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 pt-3", children: [
          !isDecided && !showReserveInput && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: !isUnavailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1",
                onClick: handleApprove,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_approve_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  loadingAction === "approve" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                  "Approve"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-8 text-xs border-red-300 text-red-700 hover:bg-red-50 gap-1",
                onClick: handleReject,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reject_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  loadingAction === "reject" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
                  "Reject"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-8 text-xs bg-indigo-600 hover:bg-indigo-700 text-white gap-1",
                onClick: () => setShowReserveInput(true),
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reserve_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                  " Reserve"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-8 text-xs border-red-300 text-red-700 hover:bg-red-50 gap-1",
                onClick: handleReject,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reject_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  loadingAction === "reject" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
                  "Reject"
                ]
              }
            )
          ] }) }),
          !isDecided && showReserveInput && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "date",
                className: "h-8 text-xs rounded-md border border-input px-2 flex-1 min-w-0 bg-background",
                value: reserveDate,
                min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                onChange: (e) => setReserveDate(e.target.value),
                placeholder: "Expected availability date",
                "data-ocid": `admin.requests.book_reserve_date.${requestIdx + 1}.${index + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "h-8 text-xs bg-indigo-600 hover:bg-indigo-700 text-white",
                onClick: handleReserve,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reserve_confirm.${requestIdx + 1}.${index + 1}`,
                children: loadingAction === "reserve" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : "Confirm Reserve"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-8 text-xs",
                onClick: () => setShowReserveInput(false),
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reserve_cancel.${requestIdx + 1}.${index + 1}`,
                children: "Cancel"
              }
            )
          ] }),
          isDecided && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
            localStatus !== "approved" && !isUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                className: "h-7 text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1",
                onClick: handleApprove,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_approve_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  loadingAction === "approve" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                  "Approve"
                ]
              }
            ),
            localStatus !== "rejected" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-7 text-xs border-red-300 text-red-700 hover:bg-red-50 gap-1",
                onClick: handleReject,
                disabled: loadingAction !== null,
                "data-ocid": `admin.requests.book_reject_button.${requestIdx + 1}.${index + 1}`,
                children: [
                  loadingAction === "reject" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
                  "Reject"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground self-center", children: "Change decision" })
          ] })
        ] })
      ]
    }
  );
}
const SPECIAL_REQUEST_LIFECYCLE = [
  { key: "requested", label: "Requested", icon: "📋" },
  { key: "approved", label: "Approved", icon: "✅" },
  { key: "ordered", label: "Ordered", icon: "📦" },
  { key: "arrived", label: "Arrived", icon: "📚" },
  { key: "readyForCollection", label: "Ready For Collection", icon: "🎯" },
  { key: "issued", label: "Issued", icon: "📗" },
  { key: "returned", label: "Returned", icon: "↩️" }
];
function resolveLifecycleStage(status) {
  const s = typeof status === "string" ? status.toLowerCase() : status;
  if (s === "returned") return 6;
  if (s === "issued") return 5;
  if (s === "readyforcollection" || s === "ready_for_collection" || s === "ready")
    return 4;
  if (s === "arrived") return 3;
  if (s === "ordered") return 2;
  if (s === "approved") return 1;
  return 0;
}
function SpecialRequestLifecycle({
  status
}) {
  const activeIdx = resolveLifecycleStage(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-medium text-muted-foreground mb-2", children: "Procurement Lifecycle" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0", children: SPECIAL_REQUEST_LIFECYCLE.map((stage, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `flex flex-col items-center ${i <= activeIdx ? "opacity-100" : "opacity-40"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-6 h-6 rounded-full flex items-center justify-center text-xs ${i < activeIdx ? "bg-emerald-500 text-white" : i === activeIdx ? "bg-sky-600 text-white ring-2 ring-sky-300" : "bg-muted text-muted-foreground"}`,
                children: i < activeIdx ? "✓" : stage.icon.slice(0, 1)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-[9px] mt-0.5 text-center leading-tight max-w-[40px] ${i === activeIdx ? "font-semibold text-sky-700" : "text-muted-foreground"}`,
                children: stage.label
              }
            )
          ]
        }
      ),
      i < SPECIAL_REQUEST_LIFECYCLE.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-[2px] w-3 mx-0.5 mb-4 ${i < activeIdx ? "bg-emerald-400" : "bg-border"}`
        }
      )
    ] }, stage.key)) })
  ] });
}
function ManualBookCard({
  book,
  index,
  requestIdx,
  requestId,
  isPending,
  localStatus,
  onDecision,
  mode = "edit"
}) {
  const approveBook = useApproveBook();
  const rejectBook = useRejectBook();
  const [loadingAction, setLoadingAction] = reactExports.useState(null);
  const key = `manual_${index}`;
  const isDecided = localStatus !== "pending";
  const bookId = `manual:${index}:${book.title}`;
  const handleApprove = async () => {
    setLoadingAction("approve");
    onDecision(key, "approved");
    try {
      await approveBook.mutateAsync({ requestId, bookId });
    } catch {
    } finally {
      setLoadingAction(null);
      onDecision(key, "approved");
      ue.success(`"${book.title}" marked as approved`);
    }
  };
  const handleReject = async () => {
    setLoadingAction("reject");
    onDecision(key, "rejected");
    try {
      await rejectBook.mutateAsync({ requestId, bookId });
    } catch {
    } finally {
      setLoadingAction(null);
      onDecision(key, "rejected");
      ue.success(`"${book.title}" marked as rejected`);
    }
  };
  const cardBg = isDecided ? localStatus === "approved" ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200" : "bg-orange-50 border-orange-200";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 space-y-3 transition-colors ${cardBg}`,
      "data-ocid": `admin.requests.manual_book_card.${requestIdx + 1}.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-sm text-foreground", children: book.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-muted-foreground", children: [
              book.author && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Author:" }),
                " ",
                book.author
              ] }),
              book.edition && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Edition:" }),
                " ",
                book.edition
              ] }),
              book.publisher && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Publisher:" }),
                " ",
                book.publisher
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1 flex-wrap", children: [
              !isDecided && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-orange-100 text-orange-700 text-xs border-0 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-3 w-3" }),
                " Special Request"
              ] }),
              isDecided && localStatus === "approved" && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-700 text-xs border-0", children: "📦 Procurement Created" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DecisionBadge, { status: localStatus })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SpecialRequestLifecycle, { status: localStatus }),
        isPending && mode !== "readonly" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/60 pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          localStatus !== "approved" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "h-8 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700 text-white",
              onClick: handleApprove,
              disabled: loadingAction !== null,
              "data-ocid": `admin.requests.manual_book_approve_button.${requestIdx + 1}.${index + 1}`,
              children: [
                loadingAction === "approve" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
                "Approve & Order"
              ]
            }
          ),
          localStatus !== "rejected" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-8 text-xs border-red-300 text-red-700 hover:bg-red-50 gap-1",
              onClick: handleReject,
              disabled: loadingAction !== null,
              "data-ocid": `admin.requests.manual_book_reject_button.${requestIdx + 1}.${index + 1}`,
              children: [
                loadingAction === "reject" ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
                "Reject"
              ]
            }
          ),
          isDecided && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground self-center", children: "Change decision" })
        ] }) })
      ]
    }
  );
}
function RequestDetailsModal({
  request,
  open,
  onClose,
  onFinalized,
  requestIdx = 0,
  mode = "edit"
}) {
  var _a, _b;
  const { data: bookDetails, isLoading: detailsLoading } = useGetRequestDetails(
    open ? request.requestId : ""
  );
  const completeApproval = useCompleteApproval();
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const [collectionDate, setCollectionDate] = reactExports.useState(today);
  const [collectionTime, setCollectionTime] = reactExports.useState("10:00");
  const [collectionLocation, setCollectionLocation] = reactExports.useState(
    "SVGA Book Bank Office"
  );
  const [finalizing, setFinalizing] = reactExports.useState(false);
  const [finalized, setFinalized] = reactExports.useState(false);
  const [submitError, setSubmitError] = reactExports.useState(null);
  const [decisions, setDecisions] = reactExports.useState({});
  const scrollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!bookDetails) return;
    const init = {};
    for (const b of bookDetails) {
      const raw = b.decision ?? "";
      const d = raw.toLowerCase();
      if (d === "approved" || d === "accept") init[b.bookId] = "approved";
      else if (d === "rejected" || d === "reject") init[b.bookId] = "rejected";
      else if (d === "reserved" || d === "acceptreservation" || d === "accept_reservation")
        init[b.bookId] = "reserved";
      else if (d === "ordered") init[b.bookId] = "ordered";
      else if (d === "arrived") init[b.bookId] = "arrived";
      else if (d === "readyforcollection" || d === "ready_for_collection")
        init[b.bookId] = "readyforcollection";
      else if (d === "collected") init[b.bookId] = "collected";
      else if (d === "returned") init[b.bookId] = "returned";
      else if (d === "issued") init[b.bookId] = "issued";
      else if (d === "purchased") init[b.bookId] = "purchased";
      else if (d === "specialorder") init[b.bookId] = "specialorder";
      else init[b.bookId] = "pending";
    }
    setDecisions(init);
  }, [bookDetails]);
  reactExports.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setFinalized(false);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape" && !finalizing) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [finalizing, onClose]);
  if (!open) return null;
  const isPending = request.status === "Pending" || request.status === "Approved";
  const isCompleted = request.status === "Returned" || request.status === "Procured" || finalized;
  const canSubmit = !isCompleted && collectionDate.trim() !== "" && collectionTime.trim() !== "" && collectionLocation.trim() !== "";
  const handleDecision = (key, status) => {
    setDecisions((prev) => ({ ...prev, [key]: status }));
  };
  const handleFinalSubmit = async () => {
    if (!canSubmit) return;
    setSubmitError(null);
    const inventoryPending = bookDetails == null ? void 0 : bookDetails.some(
      (b) => (decisions[b.bookId] ?? "pending") === "pending"
    );
    const manualPending = request.requestedBooks.some((_, i) => {
      const s = decisions[`manual_${i}`] ?? "pending";
      return s === "pending" || s === "Pending";
    });
    if (inventoryPending || manualPending) {
      setSubmitError(
        "Please approve or reject all requested books before submitting."
      );
      return;
    }
    setFinalizing(true);
    try {
      await completeApproval.mutateAsync({
        requestId: request.requestId,
        collectionDate,
        collectionTime,
        collectionLocation: collectionLocation.trim(),
        adminName: "Admin"
      });
      setFinalized(true);
      ue.success("Request finalized! Challan generated.");
      setTimeout(() => {
        onFinalized == null ? void 0 : onFinalized();
        onClose();
      }, 2e3);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to finalize request"
      );
    } finally {
      setFinalizing(false);
    }
  };
  const getRequestNumber = (id) => `REQ-${id.slice(-6).toUpperCase()}`;
  const formatDateStr = (ts) => fmtDate(ts);
  return (
    // Backdrop
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pb-6 overflow-y-auto",
        onClick: (e) => {
          if (e.target === e.currentTarget && !finalizing) onClose();
        },
        onKeyDown: (e) => {
          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " "))
            onClose();
        },
        "data-ocid": "admin.requests.modal",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full max-w-4xl bg-card rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto",
            ref: scrollRef,
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            "data-ocid": "admin.requests.modal_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gradient-to-r from-sky-700 to-sky-500 px-6 py-5 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-medium opacity-75 uppercase tracking-wider mb-0.5", children: "SVGA Book Bank" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display", children: "Book Request Challan" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm opacity-90 mt-0.5 font-mono", children: getRequestNumber(request.requestId) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => !finalizing && onClose(),
                    className: "mt-1 p-1.5 rounded-lg hover:bg-white/20 transition-colors",
                    "aria-label": "Close modal",
                    "data-ocid": "admin.requests.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto max-h-[calc(90vh-120px)] divide-y divide-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 py-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-sky-600" }),
                    " Student Details"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Student Name" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground", children: request.studentName || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Student ID" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono font-semibold text-sky-700", children: request.studentId || ((_a = request.userId) == null ? void 0 : _a.slice(0, 10)) || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3" }),
                        " Mobile Number"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: request.studentPhone || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3 w-3" }),
                        " Email Address"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium break-all", children: request.studentEmail || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3 w-3" }),
                        " Course"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: request.studentCourse || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3" }),
                        " Year / Standard"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: request.studentYear || "—" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Request Number" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sky-700 font-semibold", children: getRequestNumber(request.requestId) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Request Date" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: formatDateStr(request.createdAt) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Status" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${request.status === "Approved" ? "bg-emerald-100 text-emerald-700" : request.status === "Rejected" ? "bg-red-100 text-red-700" : request.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"}`,
                          children: request.status
                        }
                      ) })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 py-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-sky-600" }),
                    " Library Books",
                    bookDetails && bookDetails.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-normal", children: [
                      "(",
                      bookDetails.length,
                      " book",
                      bookDetails.length !== 1 ? "s" : "",
                      ")"
                    ] })
                  ] }),
                  detailsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "space-y-3",
                      "data-ocid": "admin.requests.books_loading_state",
                      children: [1, 2].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, n))
                    }
                  ) : bookDetails && bookDetails.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: bookDetails.map((book, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InventoryBookCard,
                    {
                      book,
                      index: i,
                      requestIdx,
                      requestId: request.requestId,
                      isPending,
                      localStatus: decisions[book.bookId] ?? "pending",
                      onDecision: handleDecision,
                      mode
                    },
                    book.bookId
                  )) }) : !detailsLoading && bookDetails !== void 0 && bookDetails.length === 0 && (((_b = request.selectedBookIds) == null ? void 0 : _b.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-sm text-muted-foreground bg-muted/40 rounded-xl p-4 text-center",
                      "data-ocid": "admin.requests.books_empty_state",
                      children: "No library books in this request."
                    }
                  ) : null
                ] }),
                request.requestedBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 py-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-4 w-4 text-orange-500" }),
                    " Special Book Requests",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-normal", children: [
                      "(",
                      request.requestedBooks.length,
                      ") — not in inventory"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: request.requestedBooks.map((book, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ManualBookCard,
                    {
                      book,
                      index: i,
                      requestIdx,
                      requestId: request.requestId,
                      isPending,
                      localStatus: decisions[`manual_${i}`] ?? "pending",
                      onDecision: handleDecision,
                      mode
                    },
                    `manual-${book.title}-${i}`
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-6 py-5 bg-sky-50/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "h-4 w-4 text-sky-600" }),
                    " Collection Details"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "modal-collection-date",
                          className: "text-sm font-medium",
                          children: [
                            "Collection Date ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "modal-collection-date",
                          type: "date",
                          value: collectionDate,
                          min: today,
                          onChange: (e) => setCollectionDate(e.target.value),
                          disabled: isCompleted,
                          className: "bg-background",
                          "data-ocid": "admin.requests.collection_date_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "modal-collection-time",
                          className: "text-sm font-medium",
                          children: [
                            "Collection Time ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "modal-collection-time",
                          type: "time",
                          value: collectionTime,
                          onChange: (e) => setCollectionTime(e.target.value),
                          disabled: isCompleted,
                          className: "bg-background",
                          "data-ocid": "admin.requests.collection_time_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Label,
                        {
                          htmlFor: "modal-collection-location",
                          className: "text-sm font-medium",
                          children: [
                            "Collection Location",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "modal-collection-location",
                            type: "text",
                            value: collectionLocation,
                            onChange: (e) => setCollectionLocation(e.target.value),
                            placeholder: "SVGA Book Bank Office",
                            className: "pl-9 bg-background",
                            disabled: isCompleted,
                            "data-ocid": "admin.requests.collection_location_input"
                          }
                        )
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-3 flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 text-emerald-500" }),
                    "Only approved books will be included in collection."
                  ] })
                ] })
              ] }),
              mode !== "readonly" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 bg-card border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: finalized ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-600 font-semibold flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                  " Request finalized! Challan generated."
                ] }) : isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "This request has already been completed." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Review books above, then fill collection details and click Final Submit." }) }),
                submitError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-600 text-sm mt-1 text-right", children: submitError }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "lg",
                    className: "bg-sky-700 hover:bg-sky-800 text-white font-bold px-8 gap-2 min-w-[180px]",
                    onClick: handleFinalSubmit,
                    disabled: !canSubmit || finalizing || finalized,
                    "data-ocid": "admin.requests.final_submit_button",
                    children: finalizing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                      "Finalizing..."
                    ] }) : finalized ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                      "Finalized!"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                      "FINAL SUBMIT"
                    ] })
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  );
}
function fmtTs(ts) {
  if (!ts) return "—";
  try {
    const ms = typeof ts === "bigint" ? Number(ts) / 1e6 : Date.parse(ts);
    return new Date(ms).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  } catch {
    return "—";
  }
}
const MANUAL_STATUS_OPTIONS = [
  { label: "Requested", value: BookDecisionStatus.Pending },
  { label: "Approved", value: BookDecisionStatus.Approved },
  { label: "Ordered", value: BookDecisionStatus.Ordered },
  { label: "Reached Office", value: BookDecisionStatus.Arrived },
  {
    label: "Ready For Collection",
    value: BookDecisionStatus.ReadyForCollection
  },
  { label: "Collected By Student", value: BookDecisionStatus.Issued },
  { label: "Returned", value: BookDecisionStatus.Returned }
];
function statusBadgeCls(status) {
  switch (status) {
    case "Ordered":
      return "bg-blue-100 text-blue-700";
    case "Procured":
      return "bg-emerald-100 text-emerald-700";
    case "ReadyForCollection":
      return "bg-teal-100 text-teal-700";
    case "Issued":
      return "bg-indigo-100 text-indigo-700";
    case "Returned":
      return "bg-muted text-muted-foreground";
    case "Approved":
      return "bg-sky-100 text-sky-700";
    default:
      return "bg-amber-100 text-amber-700";
  }
}
function statusLabel(status) {
  switch (status) {
    case "Procured":
      return "Reached Office";
    case "ReadyForCollection":
      return "Ready For Collection";
    case "Issued":
      return "Collected By Student";
    default:
      return status;
  }
}
function PendingCard({
  item,
  idx,
  onOpen
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-sky-100 rounded-2xl shadow-sm overflow-hidden",
      "data-ocid": `admin.requests.pending.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 bg-sky-50 border-b border-sky-100 flex items-start justify-between gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm truncate", children: item.studentName || "Unknown Student" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                item.studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded-lg", children: item.studentId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-amber-100 text-amber-700 border-0", children: "Pending" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-8 text-xs border-sky-200 shrink-0",
              onClick: () => onOpen(item.requestId),
              "data-ocid": `admin.requests.pending.view_button.${idx + 1}`,
              children: "View Challan"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1 text-xs text-muted-foreground", children: [
          item.phoneNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3 shrink-0" }),
            " ",
            item.phoneNumber
          ] }),
          item.course && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3 w-3 shrink-0" }),
            " ",
            item.course
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-3 w-3 shrink-0" }),
            " ",
            fmtTs(item.requestDate)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3 shrink-0" }),
            Number(item.totalBooksCount),
            " book",
            Number(item.totalBooksCount) !== 1 ? "s" : "",
            " requested"
          ] })
        ] })
      ]
    }
  );
}
function CompletedCard({
  request,
  idx,
  onOpen
}) {
  var _a, _b, _c, _d;
  const getReqNum = (id) => `REQ-${id.slice(-6).toUpperCase()}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-sky-100 rounded-2xl shadow-sm overflow-hidden",
      "data-ocid": `admin.requests.completed.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 bg-sky-50 border-b border-sky-100 flex items-start justify-between gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm truncate", children: request.studentName || "Unknown Student" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                request.studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded-lg", children: request.studentId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-emerald-100 text-emerald-700 border-0", children: "Finalized" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-8 text-xs border-sky-200 shrink-0",
              onClick: () => onOpen(request),
              "data-ocid": `admin.requests.completed.view_button.${idx + 1}`,
              children: "View Challan"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: getReqNum(request.requestId) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: fmtTs(request.createdAt) }),
          request.studentCourse && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3 w-3 shrink-0" }),
            " ",
            request.studentCourse
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            (((_a = request.selectedBookIds) == null ? void 0 : _a.length) ?? 0) + (((_b = request.requestedBooks) == null ? void 0 : _b.length) ?? 0),
            " ",
            "book",
            (((_c = request.selectedBookIds) == null ? void 0 : _c.length) ?? 0) + (((_d = request.requestedBooks) == null ? void 0 : _d.length) ?? 0) !== 1 ? "s" : ""
          ] })
        ] })
      ]
    }
  );
}
function ManualBooksTab({
  onOpenRequest
}) {
  const { data: items = [], isLoading, isError } = useManualBooksToPurchase();
  const updateStatus = useUpdateManualBookStatus();
  const handleStatusChange = async (item, newStatus) => {
    try {
      await updateStatus.mutateAsync({
        requestId: item.requestId,
        bookTitle: item.procurement.bookTitle,
        newStatus
      });
      ue.success("Status updated");
    } catch {
      ue.error("Failed to update status");
    }
  };
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-xl" }, i)) });
  if (isError)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800",
        "data-ocid": "admin.manual_books.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 shrink-0" }),
          " Failed to load items."
        ]
      }
    );
  if (items.length === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-16 text-center",
        "data-ocid": "admin.manual_books.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-10 w-10 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No books to purchase yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Approved manual book requests will appear here." })
        ]
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-sky-100 rounded-2xl shadow-sm overflow-hidden",
      "data-ocid": `admin.manual_books.item.${i + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-orange-50 border-b border-orange-100 flex items-start justify-between gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm truncate", children: item.procurement.bookTitle }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: item.studentName }),
              item.studentId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded", children: item.studentId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `text-xs border-0 ${statusBadgeCls(item.procurement.status)}`,
                  children: statusLabel(item.procurement.status)
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: item.procurement.status,
                onValueChange: (v) => handleStatusChange(item, v),
                disabled: updateStatus.isPending || item.procurement.status === "Returned",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-8 w-44 text-xs",
                      "data-ocid": `admin.manual_books.status_select.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MANUAL_STATUS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: opt.value,
                      className: "text-xs",
                      children: opt.label
                    },
                    opt.value
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "h-8 text-xs border-sky-200",
                onClick: () => onOpenRequest(item.requestId),
                "data-ocid": `admin.manual_books.view_button.${i + 1}`,
                children: "View Full Challan"
              }
            )
          ] })
        ] }),
        (item.studentCourse || item.collectionDate) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-muted-foreground", children: [
          item.studentCourse && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            item.studentCourse,
            " ",
            item.studentYear
          ] }),
          item.collectionDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Collection: ",
            item.collectionDate
          ] })
        ] })
      ]
    },
    `${item.requestId}-${item.procurement.id}`
  )) });
}
function RequestsPage() {
  const [activeTab, setActiveTab] = reactExports.useState("pending");
  const [modalRequest, setModalRequest] = reactExports.useState(null);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [modalMode, setModalMode] = reactExports.useState("edit");
  const {
    data: pendingItems = [],
    isLoading: pendingLoading,
    isError: pendingError
  } = useAdminPendingRequests();
  const {
    data: completedForms = [],
    isLoading: completedLoading,
    isError: completedError
  } = useCompletedForms();
  const { data: manualItems = [] } = useManualBooksToPurchase();
  const pendingCount = pendingItems.length;
  const openPendingModal = (requestId) => {
    const summary = pendingItems.find((p) => p.requestId === requestId);
    if (!summary) return;
    const req = {
      requestId: summary.requestId,
      userId: "",
      studentId: summary.studentId,
      studentName: summary.studentName,
      studentPhone: summary.phoneNumber,
      studentEmail: "",
      studentCourse: summary.course,
      studentYear: "",
      // Use a placeholder so the modal skips the "selectedBookIds.length===0" early-return
      // and instead waits for useGetRequestDetails to load the real books.
      selectedBookIds: ["__loading__"],
      selectedBooks: [],
      requestedBooks: [],
      status: "Pending",
      createdAt: summary.requestDate.toString(),
      challanGenerated: false
    };
    setModalRequest(req);
    setModalMode("edit");
    setModalOpen(true);
  };
  const openCompletedModal = (request) => {
    setModalRequest(request);
    setModalMode("readonly");
    setModalOpen(true);
  };
  const openManualModal = (requestId) => {
    const req = completedForms.find((r) => r.requestId === requestId);
    if (req) {
      setModalRequest(req);
      setModalMode("readonly");
      setModalOpen(true);
      return;
    }
    const manualItem = manualItems.find((i) => i.requestId === requestId);
    const stub = {
      requestId,
      userId: "",
      studentId: (manualItem == null ? void 0 : manualItem.studentId) ?? "",
      studentName: (manualItem == null ? void 0 : manualItem.studentName) ?? "",
      studentPhone: (manualItem == null ? void 0 : manualItem.studentPhone) ?? "",
      studentEmail: "",
      studentCourse: (manualItem == null ? void 0 : manualItem.studentCourse) ?? "",
      studentYear: (manualItem == null ? void 0 : manualItem.studentYear) ?? "",
      selectedBookIds: ["__loading__"],
      selectedBooks: [],
      requestedBooks: [],
      status: "Approved",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      challanGenerated: true
    };
    setModalRequest(stub);
    setModalMode("readonly");
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalRequest(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: "Book Requests" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage student book requests and orders" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: activeTab, onValueChange: setActiveTab, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-sky-50 border border-sky-100 gap-1 h-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "pending",
            className: "data-[state=active]:bg-sky-600 data-[state=active]:text-white text-sm",
            "data-ocid": "admin.requests.pending.tab",
            children: [
              "Pending Requests",
              pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 px-1.5 py-0.5 rounded-full text-xs bg-sky-100 text-sky-700 data-[state=active]:bg-sky-500 data-[state=active]:text-white", children: pendingCount })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsTrigger,
          {
            value: "completed",
            className: "data-[state=active]:bg-sky-600 data-[state=active]:text-white text-sm",
            "data-ocid": "admin.requests.completed.tab",
            children: "Completed Forms"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabsTrigger,
          {
            value: "manual",
            className: "data-[state=active]:bg-sky-600 data-[state=active]:text-white text-sm",
            "data-ocid": "admin.requests.manual.tab",
            children: "Manual Books To Purchase"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", className: "space-y-3 mt-4", children: pendingLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl" }, i)) }) : pendingError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800",
          "data-ocid": "admin.requests.pending.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 shrink-0" }),
            " Failed to load requests."
          ]
        }
      ) : pendingItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-2 py-16 text-center",
          "data-ocid": "admin.requests.pending.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-10 w-10 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No pending requests." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "New student requests will appear here." })
          ]
        }
      ) : pendingItems.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        PendingCard,
        {
          item,
          idx,
          onOpen: openPendingModal
        },
        item.requestId
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "completed", className: "space-y-3 mt-4", children: completedLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-2xl" }, i)) }) : completedError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800",
          "data-ocid": "admin.requests.completed.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 shrink-0" }),
            " Failed to load completed forms."
          ]
        }
      ) : completedForms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-2 py-16 text-center",
          "data-ocid": "admin.requests.completed.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-10 w-10 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No completed forms yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Finalized challans will appear here." })
          ]
        }
      ) : completedForms.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        CompletedCard,
        {
          request: r,
          idx,
          onOpen: openCompletedModal
        },
        r.requestId
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "manual", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ManualBooksTab, { onOpenRequest: openManualModal }) })
    ] }),
    modalRequest && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RequestDetailsModal,
      {
        request: modalRequest,
        open: modalOpen,
        onClose: closeModal,
        onFinalized: closeModal,
        requestIdx: 0,
        mode: modalMode
      }
    )
  ] }) });
}
export {
  RequestsPage as default
};
