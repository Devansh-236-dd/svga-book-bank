import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, o as useComposedRefs, b as useNavigate, P as PageLoader, m as motion, B as Button, a as BookOpen, Z as Zap, C as CircleCheck, e as useStudentAuth, G as GraduationCap } from "./index-DbU4Zowp.js";
import { S as StudentLayout } from "./StudentLayout-CmL6zfyl.js";
import { E as EmptyState } from "./EmptyState-EYrztan-.js";
import { S as StatusBadge } from "./StatusBadge-h2_ngL4F.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { C as Card, d as CardContent } from "./card-DullitgT.js";
import { P as Primitive, c as createContextScope, a as composeEventHandlers } from "./index-FeDSYUEh.js";
import { u as useControllableState, a as useId } from "./Combination-wTiW6gph.js";
import { u as useLayoutEffect2 } from "./index-vSQQxjS-.js";
import { P as Presence, C as ClipboardList } from "./index-CrPFl5Rb.js";
import { S as Separator } from "./separator-Bqm7ZKKo.js";
import { g as useMyRequests, i as useGetMyReservations, y as useGetMyProcurements, z as useGetCollectionOrderForRequest, A as useGetBookById } from "./useBackend-DujlM6hY.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
import { P as Package } from "./package-3TYPrODO.js";
import { C as CircleAlert } from "./circle-alert-_jLpgR0F.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-E37zpbIo.js";
import { E as Eye } from "./eye-D255Qae2.js";
import { C as Calendar } from "./calendar-CqSY_wrF.js";
import { H as Hash } from "./hash-DHyhmjv3.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { C as CalendarCheck } from "./calendar-check-CK36IU0l.js";
import { M as MapPin } from "./map-pin-CQBHfKSA.js";
import "./avatar-DndJiJXw.js";
import "./index-DC7qXEo5.js";
import "./index-CFF2REo2.js";
import "./index-DL0AmOVA.js";
import "./index-CoFhmBbi.js";
import "./user-DuKtCPO6.js";
import "./x-DgLcw4kQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible$1.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME = "CollapsibleTrigger";
var CollapsibleTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger.displayName = TRIGGER_NAME;
var CONTENT_NAME = "CollapsibleContent";
var CollapsibleContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent$1.displayName = CONTENT_NAME;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible$1;
function Collapsible({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleContent({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CollapsibleContent$1,
    {
      "data-slot": "collapsible-content",
      ...props
    }
  );
}
const BOOK_STATUS_CONFIG = {
  Approved: {
    label: "✅ Approved",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  Rejected: {
    label: "❌ Rejected",
    classes: "bg-red-50 text-red-700 border-red-200"
  },
  Reserved: {
    label: "⏳ Reserved",
    classes: "bg-amber-50 text-amber-700 border-amber-200"
  },
  Pending: {
    label: "🕐 Pending",
    classes: "bg-muted text-muted-foreground border-border"
  },
  SpecialOrder: {
    label: "📚 Special Order",
    classes: "bg-purple-50 text-purple-700 border-purple-200"
  },
  Ordered: {
    label: "📦 Ordered",
    classes: "bg-blue-50 text-blue-700 border-blue-200"
  },
  Procured: {
    label: "📚 Procured",
    classes: "bg-teal-50 text-teal-700 border-teal-200"
  },
  ReadyForCollection: {
    label: "🎯 Ready For Collection",
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  Issued: {
    label: "📗 Issued",
    classes: "bg-green-50 text-green-700 border-green-200"
  },
  Returned: {
    label: "↩️ Returned",
    classes: "bg-muted text-muted-foreground border-border"
  }
};
function InlineBadge({ status }) {
  const cfg = BOOK_STATUS_CONFIG[status] ?? BOOK_STATUS_CONFIG.Pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium ${cfg.classes}`,
      children: cfg.label
    }
  );
}
function ChallanBookCard({
  title,
  author,
  edition,
  publisher,
  bookNumber,
  status,
  expectedReturnDate,
  currentHolder,
  reason,
  index,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row sm:items-start gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm leading-snug", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs text-muted-foreground", children: [
            author && author !== "—" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Author: ",
              author
            ] }),
            edition && edition !== "—" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Edition: ",
              edition
            ] }),
            publisher && publisher !== "—" && publisher !== "null" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Publisher: ",
              publisher
            ] }),
            bookNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
              "Book No: ",
              bookNumber
            ] })
          ] }),
          status === "Reserved" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-xs text-amber-700 space-y-0.5", children: [
            currentHolder && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Current Holder:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: currentHolder })
            ] }),
            expectedReturnDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Expected Return:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: new Date(expectedReturnDate).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              }) })
            ] })
          ] }),
          status === "Rejected" && reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-red-600", children: [
            "Reason: ",
            reason
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InlineBadge, { status })
      ]
    }
  );
}
function LibraryBookRow({
  bookId,
  index,
  approval,
  collectionDecision
}) {
  const { data: book } = useGetBookById(bookId);
  const status = collectionDecision ? collectionDecision.decision : (approval == null ? void 0 : approval.action) === "Accept" ? "Approved" : (approval == null ? void 0 : approval.action) === "Reject" ? "Rejected" : (approval == null ? void 0 : approval.action) === "AcceptReservation" ? "Reserved" : (approval == null ? void 0 : approval.action) === "RejectReservation" ? "Rejected" : "Pending";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    ChallanBookCard,
    {
      title: (book == null ? void 0 : book.title) ?? (collectionDecision == null ? void 0 : collectionDecision.bookName) ?? bookId,
      author: book == null ? void 0 : book.author,
      edition: book == null ? void 0 : book.edition,
      bookNumber: (collectionDecision == null ? void 0 : collectionDecision.bookNumber) ?? (book == null ? void 0 : book.bookId),
      status,
      expectedReturnDate: (collectionDecision == null ? void 0 : collectionDecision.expectedReturnDate) ?? (approval == null ? void 0 : approval.expectedDate),
      currentHolder: collectionDecision == null ? void 0 : collectionDecision.currentHolder,
      reason: collectionDecision == null ? void 0 : collectionDecision.reason,
      index,
      ocid: `request.library_book.${index + 1}`
    }
  );
}
const PROCUREMENT_STATUS_STEPS = [
  { key: "Pending", label: "Pending Procurement" },
  { key: "Ordered", label: "Ordered" },
  { key: "Procured", label: "Procured" },
  { key: "ReadyForCollection", label: "Ready for Collection" },
  { key: "Issued", label: "Issued" }
];
const PROCUREMENT_STATUS_LABEL = {
  Pending: "Pending Procurement",
  Ordered: "Ordered",
  Procured: "Procured",
  ReadyForCollection: "Ready for Collection",
  Issued: "Issued",
  Cancelled: "Cancelled"
};
const STATUS_FILTERS = [
  "All",
  "Pending",
  "Approved",
  "Procured",
  "Returned",
  "Rejected"
];
function ApprovedDeadlineInfo({ createdAt }) {
  const issued = new Date(createdAt);
  const deadline = new Date(issued);
  deadline.setDate(deadline.getDate() + 90);
  const today = /* @__PURE__ */ new Date();
  const daysLeft = Math.ceil(
    (deadline.getTime() - today.getTime()) / (1e3 * 60 * 60 * 24)
  );
  const isOverdue = daysLeft < 0;
  const isUrgent = daysLeft >= 0 && daysLeft <= 14;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center gap-1.5 text-xs px-2 py-1 rounded-md ${isOverdue ? "bg-red-50 text-red-700 border border-red-200" : isUrgent ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3 shrink-0" }),
        isOverdue ? `Overdue by ${Math.abs(daysLeft)} day(s)` : `Return by ${deadline.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        })} · ${daysLeft}d left`
      ]
    }
  );
}
function FullChallanView({
  req,
  myProcurements
}) {
  const { currentUser: user } = useStudentAuth();
  const { data: collectionOrder } = useGetCollectionOrderForRequest(
    req.requestId
  );
  const decisions = (collectionOrder == null ? void 0 : collectionOrder.bookDecisions) ?? [];
  const requestManualTitles = new Set(
    req.requestedBooks.map((b) => b.title.toLowerCase().trim())
  );
  const matchedProcurements = myProcurements.filter(
    (p) => requestManualTitles.has(p.bookTitle.toLowerCase().trim())
  );
  const manualBooksWithStatus = req.requestedBooks.map((b) => {
    const matched = matchedProcurements.find(
      (p) => p.bookTitle.toLowerCase().trim() === b.title.toLowerCase().trim()
    );
    const orderDecision = decisions.find(
      (d) => d.decision === "SpecialOrder" && d.bookName.toLowerCase().trim() === b.title.toLowerCase().trim()
    );
    const status = orderDecision ? "SpecialOrder" : matched ? matched.status === "Procured" ? "Procured" : matched.status === "Ordered" ? "Ordered" : matched.status === "ReadyForCollection" ? "ReadyForCollection" : matched.status === "Issued" ? "Issued" : matched.status === "Cancelled" ? "Rejected" : "Pending" : "Pending";
    return { book: b, status };
  });
  const dateStr = new Date(req.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const finalizedAt = (collectionOrder == null ? void 0 : collectionOrder.generatedAt) ? new Date(collectionOrder.generatedAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }) : null;
  const libraryDecisions = decisions.filter(
    (d) => d.decision !== "SpecialOrder"
  );
  const useDecisions = libraryDecisions.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mt-4 pt-4 border-t border-border space-y-6",
      "data-ocid": `request.challan_view.${req.requestId.slice(-6)}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-wider mb-3", children: "Student Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Student ID" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary", children: (user == null ? void 0 : user.studentId) ?? req.studentId ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: req.studentName || (user == null ? void 0 : user.name) || "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Phone" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-xs", children: (user == null ? void 0 : user.phone) ?? req.studentPhone ?? "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Course" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: req.studentCourse || (user == null ? void 0 : user.course) || "—" })
            ] }),
            (user == null ? void 0 : user.college) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "College" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: user.college })
            ] })
          ] })
        ] }),
        req.selectedBookIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Library Books" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
              req.selectedBookIds.length,
              " book(s)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: useDecisions ? libraryDecisions.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChallanBookCard,
            {
              title: d.bookName,
              bookNumber: d.bookNumber,
              status: d.decision,
              expectedReturnDate: d.expectedReturnDate,
              currentHolder: d.currentHolder,
              reason: d.reason,
              index: i,
              ocid: `request.library_book.${i + 1}`
            },
            `${d.bookId}-${i}`
          )) : req.selectedBookIds.map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            LibraryBookRow,
            {
              bookId: id,
              index: i,
              approval: (req.bookApprovals ?? []).find(
                (a) => a.bookId === id
              ),
              collectionDecision: void 0
            },
            id
          )) })
        ] }),
        manualBooksWithStatus.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-amber-600" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Manual Books" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
              manualBooksWithStatus.length,
              " request(s)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: manualBooksWithStatus.map(({ book, status }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChallanBookCard,
            {
              title: book.title,
              author: book.author,
              edition: book.edition,
              publisher: book.publisher,
              status,
              index: i,
              ocid: `request.manual_book.${i + 1}`
            },
            `${book.title}-${i}`
          )) })
        ] }),
        collectionOrder && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-teal-200 bg-teal-50 p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-teal-800 uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }),
            " Collection Details"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm", children: [
            collectionOrder.collectionDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-teal-700 mb-0.5", children: "Collection Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: new Date(collectionOrder.collectionDate).toLocaleDateString(
                "en-IN",
                { day: "2-digit", month: "long", year: "numeric" }
              ) })
            ] }),
            collectionOrder.collectionTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-teal-700 mb-0.5", children: "Collection Time" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: collectionOrder.collectionTime })
            ] }),
            collectionOrder.collectionLocation && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-teal-700 mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Location" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: collectionOrder.collectionLocation })
            ] })
          ] }),
          collectionOrder.orderNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-teal-600 mt-2", children: [
            "Order No:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: collectionOrder.orderNumber })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-3.5 w-3.5" }),
            " Status History"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: "Request Submitted" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: dateStr })
              ] })
            ] }),
            finalizedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 h-5 w-5 rounded-full bg-teal-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-teal-600" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: "Finalized by Admin" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: finalizedAt })
              ] })
            ] }),
            (req.status === "Approved" || req.status === "Procured") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-emerald-600" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-foreground", children: [
                  "Status: ",
                  req.status
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Books ready for collection" })
              ] })
            ] }),
            req.status === "Rejected" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 h-5 w-5 rounded-full bg-red-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-3 w-3 text-red-500" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: "Request Rejected" }) })
            ] }),
            req.status === "Returned" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 h-5 w-5 rounded-full bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: "Books Returned" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {})
      ]
    }
  );
}
function RequestCard({
  req,
  index,
  myProcurements
}) {
  const [open, setOpen] = reactExports.useState(false);
  const navigate = useNavigate();
  const date = new Date(req.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileHover: { y: -2 }, transition: { duration: 0.2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border border-border",
      "data-ocid": `requests.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-wrap gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                "Request #",
                req.requestId.slice(-8).toUpperCase()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: date }),
              req.selectedBookIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "gap-1 text-xs font-normal",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3 w-3" }),
                    req.selectedBookIds.length,
                    " library book(s)"
                  ]
                }
              ),
              req.requestedBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "gap-1 text-xs font-normal border-amber-300 text-amber-700 bg-amber-50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3 w-3" }),
                    req.requestedBooks.length,
                    " manual request(s)"
                  ]
                }
              )
            ] }),
            req.status === "Approved" && /* @__PURE__ */ jsxRuntimeExports.jsx(ApprovedDeadlineInfo, { createdAt: req.createdAt })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => setOpen((v) => !v),
                className: "gap-1.5 text-muted-foreground",
                "data-ocid": `requests.expand_button.${index}`,
                children: [
                  open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }),
                  open ? "Collapse" : "View Details"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
                onClick: () => navigate({ to: `/student/challan/${req.requestId}` }),
                "data-ocid": `requests.view_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }),
                  " Full Challan"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Collapsible, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FullChallanView, { req, myProcurements }) }) })
      ] })
    }
  ) });
}
function ReservationCard({ res, index }) {
  const availDate = res.expectedAvailabilityDate ? new Date(res.expectedAvailabilityDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }) : "TBD";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.25 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-4 rounded-xl border border-amber-200 bg-amber-50/60",
          "data-ocid": `requests.reservation.item.${index + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: res.bookTitle ?? "Reserved Book" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mt-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
                  " Requested:",
                  " ",
                  new Date(res.requestDate).toLocaleDateString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                  " Expected: ",
                  availDate
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "shrink-0 bg-amber-100 text-amber-700 border-amber-300 gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
              " ",
              res.status
            ] })
          ]
        }
      )
    }
  );
}
function ProcurementCard({
  proc,
  index
}) {
  const isUrgent = proc.urgency === "Required";
  const currentStepIndex = PROCUREMENT_STATUS_STEPS.findIndex(
    (s) => s.key === proc.status
  );
  const isCancelled = proc.status === "Cancelled";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.25 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `px-4 py-4 rounded-xl border ${isUrgent ? "border-red-200 bg-red-50/50" : "border-orange-200 bg-orange-50/50"}`,
          "data-ocid": `requests.procurement.item.${index + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: proc.bookTitle }),
                  isUrgent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "shrink-0 bg-red-100 text-red-700 border-red-300 gap-1 text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
                    " Urgent"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "shrink-0 bg-orange-100 text-orange-700 border-orange-300 gap-1 text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3 w-3" }),
                    " Optional"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground", children: [
                  proc.author && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "by ",
                    proc.author
                  ] }),
                  proc.edition && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "· ",
                    proc.edition
                  ] }),
                  proc.publisher && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "· ",
                    proc.publisher
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                  "Requested:",
                  " ",
                  new Date(proc.requestDate).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                  })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `shrink-0 text-xs ${proc.status === "Issued" || proc.status === "Procured" ? "bg-emerald-100 text-emerald-700 border-emerald-300" : proc.status === "Cancelled" ? "bg-muted text-muted-foreground" : proc.status === "ReadyForCollection" ? "bg-blue-100 text-blue-700 border-blue-300" : "bg-amber-100 text-amber-700 border-amber-300"}`,
                  children: PROCUREMENT_STATUS_LABEL[proc.status]
                }
              )
            ] }),
            !isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0 mt-2", children: PROCUREMENT_STATUS_STEPS.map((step, i) => {
              const done = i <= currentStepIndex;
              const active = i === currentStepIndex;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center flex-1 min-w-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `h-5 w-5 rounded-full flex items-center justify-center border-2 transition-colors ${done ? active ? "bg-primary border-primary" : "bg-primary/20 border-primary/40" : "bg-card border-border"}`,
                          children: done && !active ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 text-primary" }) : active ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-2.5 w-2.5 text-muted-foreground/40" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-[9px] mt-0.5 text-center leading-tight max-w-[52px] ${active ? "text-primary font-semibold" : done ? "text-muted-foreground" : "text-muted-foreground/50"}`,
                          children: step.label
                        }
                      )
                    ] }),
                    i < PROCUREMENT_STATUS_STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `flex-1 h-0.5 mx-0.5 mb-4 ${i < currentStepIndex ? "bg-primary/40" : "bg-border"}`
                      }
                    )
                  ]
                },
                step.key
              );
            }) })
          ]
        }
      )
    }
  );
}
function RequestsPage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handleVisibility = () => setIsVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);
  const { data: rawRequests = [], isLoading } = useMyRequests();
  const { data: reservations = [], isLoading: resLoading } = useGetMyReservations();
  const { data: procurements = [], isLoading: procLoading } = useGetMyProcurements();
  const [statusFilter, setStatusFilter] = reactExports.useState("All");
  const [activeTab, setActiveTab] = reactExports.useState("requests");
  if (isLoading && resLoading && procLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, { text: "Loading your requests..." }) });
  const sorted = [...rawRequests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const filtered = statusFilter === "All" ? sorted : sorted.filter((r) => r.status === statusFilter);
  const activeReservations = reservations.filter((r) => r.status === "Waiting");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground mb-1", children: "My Requests" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Track your book loans, reservations & procurement requests" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate({
                to: "/student/books",
                search: {
                  author: "All",
                  edition: "All",
                  category: "All",
                  sort: "title-asc"
                }
              }),
              "data-ocid": "requests.new_request_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 mr-2" }),
                " New Request"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-1 p-1 bg-muted rounded-xl mb-6",
            "data-ocid": "requests.tab_switcher",
            children: [
              {
                id: "requests",
                label: "Book Requests",
                count: rawRequests.length
              },
              {
                id: "reservations",
                label: "Reservations",
                count: reservations.length
              },
              {
                id: "procurements",
                label: "Procurement",
                count: procurements.length
              }
            ].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab(tab.id),
                className: `flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"}`,
                "data-ocid": `requests.${tab.id}.tab`,
                children: [
                  tab.label,
                  tab.count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${activeTab === tab.id ? "bg-primary/10 text-primary" : "bg-muted-foreground/10 text-muted-foreground"}`,
                      children: tab.count
                    }
                  )
                ]
              },
              tab.id
            ))
          }
        ),
        activeTab === "requests" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          rawRequests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-wrap gap-2 mb-6",
              "data-ocid": "requests.filter.tab",
              children: STATUS_FILTERS.map((s) => {
                const count = s === "All" ? rawRequests.length : rawRequests.filter((r) => r.status === s).length;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setStatusFilter(s),
                    className: `px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth border ${statusFilter === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
                    children: [
                      s,
                      count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${statusFilter === s ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"}`,
                          children: count
                        }
                      )
                    ]
                  },
                  s
                );
              })
            }
          ),
          rawRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: ClipboardList,
              title: "No requests yet",
              description: "Browse the library and submit your first book request.",
              actionLabel: "Browse Books",
              onAction: () => navigate({
                to: "/student/books",
                search: {
                  author: "All",
                  edition: "All",
                  category: "All",
                  sort: "title-asc"
                }
              }),
              "data-ocid": "requests.empty_state"
            }
          ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "py-12 text-center",
              "data-ocid": "requests.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-8 w-8 text-muted-foreground mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  "No ",
                  statusFilter.toLowerCase(),
                  " requests"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setStatusFilter("All"),
                    className: "text-xs text-primary hover:underline mt-1",
                    children: "Show all requests"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "requests.list", children: filtered.map((req, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RequestCard,
            {
              req,
              index: idx + 1,
              myProcurements: procurements
            },
            req.requestId
          )) })
        ] }),
        activeTab === "reservations" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: resLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-20 bg-muted/50 rounded-xl animate-pulse"
          },
          i
        )) }) : reservations.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: Clock,
            title: "No reservations",
            description: "When a book is unavailable, you can join the waiting list. It will appear here.",
            actionLabel: "Browse Books",
            onAction: () => navigate({
              to: "/student/books",
              search: {
                author: "All",
                edition: "All",
                category: "All",
                sort: "title-asc"
              }
            }),
            "data-ocid": "requests.reservations.empty_state"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "requests.reservations.list", children: [
          activeReservations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "Active Waiting" }),
            activeReservations.map((res, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationCard, { res, index: idx }, res.id))
          ] }),
          reservations.filter((r) => r.status !== "Waiting").length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "Completed / Cancelled" }),
            reservations.filter((r) => r.status !== "Waiting").map((res, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationCard, { res, index: idx }, res.id))
          ] })
        ] }) }),
        activeTab === "procurements" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: procLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-20 bg-muted/50 rounded-xl animate-pulse"
          },
          i
        )) }) : procurements.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: Package,
            title: "No procurement requests",
            description: "Procurement requests are created when you urgently need a book not in the library.",
            actionLabel: "Browse Books",
            onAction: () => navigate({
              to: "/student/books",
              search: {
                author: "All",
                edition: "All",
                category: "All",
                sort: "title-asc"
              }
            }),
            "data-ocid": "requests.procurements.empty_state"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-amber-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Admin will procure these books. You will be notified when ready." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "space-y-3",
              "data-ocid": "requests.procurements.list",
              children: procurements.map((proc, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProcurementCard, { proc, index: idx }, proc.id))
            }
          )
        ] }) })
      ]
    }
  ) });
}
export {
  RequestsPage
};
