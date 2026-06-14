import { u as useParams, b as useNavigate, e as useStudentAuth, h as useAnonActor, t as useQuery, j as jsxRuntimeExports, P as PageLoader, a as BookOpen, B as Button, G as GraduationCap, Z as Zap } from "./index-DbU4Zowp.js";
import { S as StudentLayout } from "./StudentLayout-CmL6zfyl.js";
import { S as StatusBadge } from "./StatusBadge-h2_ngL4F.js";
import { C as Card, d as CardContent } from "./card-DullitgT.js";
import { S as Separator } from "./separator-Bqm7ZKKo.js";
import { i as useGetMyReservations, y as useGetMyProcurements, z as useGetCollectionOrderForRequest, A as useGetBookById } from "./useBackend-DujlM6hY.js";
import { A as ArrowLeft } from "./arrow-left-cZFZ4qac.js";
import { P as Printer } from "./printer-wz6vRkjt.js";
import { U as User } from "./user-DuKtCPO6.js";
import { H as Hash } from "./hash-DHyhmjv3.js";
import { B as Building } from "./building-CpITxl37.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { C as CalendarCheck } from "./calendar-check-CK36IU0l.js";
import { M as MapPin } from "./map-pin-CQBHfKSA.js";
import { P as Package } from "./package-3TYPrODO.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
import { Q as QrCode } from "./qr-code-BqaI1E7f.js";
import "./avatar-DndJiJXw.js";
import "./index-vSQQxjS-.js";
import "./index-DC7qXEo5.js";
import "./index-FeDSYUEh.js";
import "./Combination-wTiW6gph.js";
import "./index-CFF2REo2.js";
import "./index-CrPFl5Rb.js";
import "./index-DL0AmOVA.js";
import "./index-CoFhmBbi.js";
import "./x-DgLcw4kQ.js";
import "./badge-DTe9-d4r.js";
function BookCard({
  book,
  index,
  status,
  reason,
  expectedReturnDate,
  currentHolder,
  queuePosition,
  author,
  edition,
  publisher,
  bookNumber,
  dataOcid
}) {
  const title = (book == null ? void 0 : book.title) ?? "Unknown Book";
  const bookAuthor = author ?? (book == null ? void 0 : book.author) ?? "—";
  const bookEdition = edition ?? (book == null ? void 0 : book.edition) ?? "—";
  const bookPublisher = publisher ?? (book == null ? void 0 : book.publisher) ?? "—";
  const statusConfig = {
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
  const cfg = statusConfig[status] ?? statusConfig.Pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col sm:flex-row sm:items-start gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/20 transition-colors",
      "data-ocid": dataOcid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground", children: index + 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm leading-snug", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs text-muted-foreground", children: [
            bookAuthor !== "—" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Author: ",
              bookAuthor
            ] }),
            bookEdition !== "—" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Edition: ",
              bookEdition
            ] }),
            bookPublisher !== "—" && bookPublisher !== "null" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Publisher: ",
              bookPublisher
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
            ] }),
            queuePosition !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Queue Position:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                "#",
                queuePosition
              ] })
            ] })
          ] }),
          status === "Rejected" && reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-red-600", children: [
            "Reason: ",
            reason
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `self-start flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium ${cfg.classes}`,
            children: cfg.label
          }
        )
      ]
    }
  );
}
function BookRowById({
  bookId,
  index,
  approval
}) {
  const { data: book } = useGetBookById(bookId);
  const status = (approval == null ? void 0 : approval.action) === "Accept" ? "Approved" : (approval == null ? void 0 : approval.action) === "Reject" ? "Rejected" : (approval == null ? void 0 : approval.action) === "AcceptReservation" ? "Reserved" : (approval == null ? void 0 : approval.action) === "RejectReservation" ? "Rejected" : "Pending";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    BookCard,
    {
      book: book ?? void 0,
      index,
      status,
      expectedReturnDate: approval == null ? void 0 : approval.expectedDate,
      dataOcid: `challan.selected_book.${index + 1}`
    }
  );
}
function QrSection({
  studentId,
  collectionOrderNumber
}) {
  const qrTarget = collectionOrderNumber ? `${window.location.origin}/collection-order/${collectionOrderNumber}` : studentId ? `${window.location.origin}/student/qr/${studentId}` : "";
  const apiUrl = qrTarget ? `https://api.qrserver.com/v1/create-qr-code/?size=112x112&data=${encodeURIComponent(qrTarget)}` : "";
  if (!qrTarget) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 flex items-center justify-center bg-muted/50 rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-10 w-10 text-muted-foreground" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: apiUrl,
        alt: "Challan QR Code",
        className: "w-28 h-28 object-contain rounded-lg",
        crossOrigin: "anonymous"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: collectionOrderNumber ? "Scan for collection order" : "Scan for digital ID" })
  ] });
}
function ReservationCard({
  reservation,
  index
}) {
  const { data: book } = useGetBookById(reservation.bookId);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    BookCard,
    {
      book: book ?? void 0,
      index,
      status: "Reserved",
      expectedReturnDate: reservation.expectedAvailabilityDate,
      queuePosition: reservation.queuePosition,
      dataOcid: `challan.reservation.${index + 1}`
    }
  );
}
function ProcurementCard({
  proc,
  index
}) {
  const status = proc.status === "Ordered" ? "Ordered" : proc.status === "Procured" ? "Procured" : proc.status === "ReadyForCollection" ? "ReadyForCollection" : proc.status === "Issued" ? "Issued" : "SpecialOrder";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    BookCard,
    {
      book: { title: proc.bookTitle },
      index,
      status,
      author: proc.author,
      edition: proc.edition,
      publisher: proc.publisher,
      dataOcid: `challan.procurement.${index + 1}`
    }
  );
}
function BooksGroupedByStatus({
  decisions,
  requestedBooks,
  reservations
}) {
  const approved = decisions.filter((d) => d.decision === "Approved");
  const rejected = decisions.filter((d) => d.decision === "Rejected");
  const reserved = decisions.filter((d) => d.decision === "Reserved");
  const special = decisions.filter(
    (d) => d.decision === "SpecialOrder" || d.decision === "Pending"
  );
  function renderGroup(title, items, status, icon, ocidPrefix) {
    if (items.length === 0) return null;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        icon,
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
          items.length,
          " book(s)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookCard,
        {
          book: { title: d.bookName, bookId: d.bookId },
          index: i,
          status,
          bookNumber: d.bookNumber,
          reason: d.reason,
          expectedReturnDate: d.expectedReturnDate,
          currentHolder: d.currentHolder,
          dataOcid: `challan.${ocidPrefix}.${i + 1}`
        },
        `${d.bookId}-${i}`
      )) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    renderGroup(
      "Approved Books ✅",
      approved,
      "Approved",
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-emerald-600" }),
      "approved_book"
    ),
    renderGroup(
      "Rejected Books ❌",
      rejected,
      "Rejected",
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-red-500" }),
      "rejected_book"
    ),
    renderGroup(
      "Reserved Books ⏳",
      reserved,
      "Reserved",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-amber-500" }),
      "reserved_book"
    ),
    renderGroup(
      "Special Requests 📚",
      special,
      "SpecialOrder",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-purple-500" }),
      "special_book"
    ),
    reservations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-amber-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Waiting List Reservations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
          reservations.length,
          " book(s)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: reservations.map((res, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationCard, { reservation: res, index: i }, res.id)) })
    ] }),
    requestedBooks.length > 0 && special.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-amber-600" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Special Book Requests 📚" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
          requestedBooks.length,
          " request(s)"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: requestedBooks.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookCard,
        {
          book: { title: b.title },
          index: i,
          status: "Pending",
          author: b.author,
          edition: b.edition,
          publisher: b.publisher,
          dataOcid: `challan.manual_book.${i + 1}`
        },
        `${b.title}-${i}`
      )) })
    ] })
  ] });
}
function ChallanContent({
  request,
  userName,
  course,
  college,
  studentId,
  phone,
  paymentStatus,
  reservations,
  procurements,
  collectionDate,
  collectionTime,
  collectionLocation,
  collectionOrderNumber,
  collectionOrderProp
}) {
  const dateStr = new Date(request.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "print-challan", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center border-b-2 border-border pb-6 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground tracking-tight", children: "SVGA BOOK BANK" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Shree Vile Parle Gujarati Association — Book Loan Challan" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap justify-center gap-6 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Challan No: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-mono", children: request.requestId.slice(-8).toUpperCase() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Date: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: dateStr })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: request.status })
        ] }),
        collectionOrderNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Order No: " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-mono", children: collectionOrderNumber })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-wider mb-3", children: "Student Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Student Name" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: userName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Student ID" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-primary text-base", children: studentId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Course" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: course })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "College" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: college })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground mb-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Phone" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-xs", children: phone })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:w-36 flex items-center justify-center sm:justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        QrSection,
        {
          studentId,
          collectionOrderNumber
        }
      ) })
    ] }),
    (collectionDate || collectionTime || collectionLocation) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 rounded-xl border border-teal-200 bg-teal-50 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-teal-800 uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }),
        " Collection Details"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm", children: [
        collectionDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-teal-700 mb-0.5", children: "Collection Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: new Date(collectionDate).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
          }) })
        ] }),
        collectionTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-teal-700 mb-0.5", children: "Collection Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: collectionTime })
        ] }),
        collectionLocation && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-teal-700 mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Location" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-teal-900", children: collectionLocation })
        ] })
      ] })
    ] }),
    (collectionOrderProp == null ? void 0 : collectionOrderProp.bookDecisions) && collectionOrderProp.bookDecisions.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      BooksGroupedByStatus,
      {
        decisions: collectionOrderProp.bookDecisions,
        requestedBooks: request.requestedBooks,
        reservations
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      request.selectedBookIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Requested Books" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
            request.selectedBookIds.length,
            " book(s)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: request.selectedBookIds.map((id, i) => {
          var _a;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookRowById,
            {
              bookId: id,
              index: i,
              approval: (_a = request.bookApprovals) == null ? void 0 : _a.find(
                (a) => a.bookId === id
              )
            },
            id
          );
        }) })
      ] }),
      request.requestedBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-amber-600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Special Book Requests 📚" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
            request.requestedBooks.length,
            " request(s)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: request.requestedBooks.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BookCard,
          {
            book: {
              title: b.title,
              author: b.author,
              edition: b.edition,
              publisher: b.publisher
            },
            index: i,
            status: "Pending",
            author: b.author,
            edition: b.edition,
            publisher: b.publisher,
            dataOcid: `challan.manual_book.${i + 1}`
          },
          `${b.title}-${i}`
        )) })
      ] }),
      reservations.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-amber-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Reserved Books ⏳" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
            reservations.length,
            " reservation(s)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: reservations.map((res, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReservationCard, { reservation: res, index: i }, res.id)) })
      ] }),
      procurements.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-red-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Procurement Requests" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
            procurements.length,
            " request(s)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: procurements.map((proc, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProcurementCard, { proc, index: i }, proc.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 rounded-xl border border-border bg-muted/30 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wider mb-3", children: "Payment Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Membership Deposit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-primary", children: "₹200" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Payment Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatusBadge,
            {
              status: paymentStatus === "completed" ? "Paid" : "unpaid"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Refund Policy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-700 font-medium", children: "Refundable on return" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wider mb-3", children: "Signatures" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-lg p-4 min-h-[80px] flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Admin Signature" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-0.5", children: "Date: ___________" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-lg p-4 min-h-[80px] flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Student Signature" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-0.5", children: "Date: ___________" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 text-center space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "This is a system-generated challan. Please bring this document when collecting your books from SVGA Book Bank." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "Membership Deposit:",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "₹200 (Refundable on return)" })
      ] })
    ] })
  ] });
}
function ChallanPage() {
  const params = useParams({ strict: false });
  const requestId = params.requestId ?? "";
  const navigate = useNavigate();
  const { currentUser: user, token } = useStudentAuth();
  const { data: reservations = [] } = useGetMyReservations();
  const { data: procurements = [] } = useGetMyProcurements();
  const { actor, isFetching: actorFetching } = useAnonActor();
  const { data: collectionOrder } = useGetCollectionOrderForRequest(
    requestId ?? ""
  );
  const effectiveToken = token || localStorage.getItem("svga_token") || (() => {
    try {
      const raw = localStorage.getItem("svga_student_session");
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s.token || null;
    } catch {
      return null;
    }
  })();
  const isFakeToken = !effectiveToken || effectiveToken.startsWith("pending_");
  const {
    data: request,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["request", requestId],
    queryFn: async () => {
      if (!requestId || isFakeToken || !actor) return null;
      const result = await actor.getRequestById(effectiveToken, requestId);
      if (result.__kind__ === "err") throw new Error(result.err);
      const r = result.ok;
      return {
        _id: r.requestId,
        requestId: r.requestId,
        userId: r.userId,
        studentName: r.studentName,
        studentAadhaar: r.studentAadhaar,
        studentCourse: r.studentCourse,
        studentId: r.studentId,
        studentEmail: r.studentEmail ?? "",
        studentYear: r.studentYear ?? "",
        selectedBookIds: r.selectedBookIds,
        selectedBooks: [],
        requestedBooks: r.requestedBooks.map((rb) => ({
          title: rb.title,
          author: rb.author,
          edition: rb.edition,
          publisher: rb.publisher,
          imageUrl: rb.imageUrl
        })),
        bookDecisions: r.bookDecisions ?? [],
        specialRequests: r.specialRequests ?? [],
        status: r.status,
        challanGenerated: !!r.challanData,
        challanData: r.challanData,
        createdAt: new Date(Number(r.createdAt) / 1e6).toISOString()
      };
    },
    enabled: !!requestId && !isFakeToken && !!actor && !actorFetching,
    retry: 1,
    refetchInterval: 1e4
  });
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, { text: "Loading challan..." }) });
  if (isFakeToken)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto p-8 text-center",
        "data-ocid": "challan.session_error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 text-amber-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground mb-2", children: "Account setup in progress" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4 text-sm", children: "Your account is still being created. Please log in with your credentials to view the challan." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => navigate({ to: "/student/login" }),
              "data-ocid": "challan.login_button",
              children: "Log In"
            }
          )
        ]
      }
    ) });
  if (isError || !request)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StudentLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto p-8 text-center",
        "data-ocid": "challan.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground mb-2", children: "Challan not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4 text-sm", children: "We couldn't load this challan. It may still be processing or the link may have expired." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => navigate({ to: "/student/requests" }),
                "data-ocid": "challan.back_button",
                children: "Back to Requests"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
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
                "data-ocid": "challan.select_books_button",
                children: "Select Books"
              }
            )
          ] })
        ]
      }
    ) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 print:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => navigate({ to: "/student/requests" }),
          "data-ocid": "challan.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-1" }),
            " Back to Requests"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => window.print(),
          className: "gap-2",
          "data-ocid": "challan.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4" }),
            " Print Challan"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border border-border shadow-elevated print:shadow-none print:border-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChallanContent,
      {
        request,
        userName: (user == null ? void 0 : user.name) ?? "—",
        course: (user == null ? void 0 : user.course) ?? "—",
        college: (user == null ? void 0 : user.college) ?? "—",
        studentId: (user == null ? void 0 : user.studentId) ?? "—",
        phone: (user == null ? void 0 : user.phone) ?? "—",
        paymentStatus: (user == null ? void 0 : user.paymentStatus) ?? "",
        reservations,
        procurements,
        collectionDate: collectionOrder == null ? void 0 : collectionOrder.collectionDate,
        collectionTime: collectionOrder == null ? void 0 : collectionOrder.collectionTime,
        collectionLocation: collectionOrder == null ? void 0 : collectionOrder.collectionLocation,
        collectionOrderNumber: collectionOrder == null ? void 0 : collectionOrder.orderNumber,
        collectionOrderProp: collectionOrder ?? null
      }
    ) }) }) })
  ] });
}
export {
  ChallanPage
};
