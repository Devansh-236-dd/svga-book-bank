import { d as createLucideIcon, b as useNavigate, k as useSearch, r as reactExports, g as useAdminAuth, j as jsxRuntimeExports, m as motion, B as Button, a as BookOpen } from "./index-DbU4Zowp.js";
import { A as AdminLayout } from "./AdminLayout-DMmV_6Uo.js";
import { S as StatusBadge } from "./StatusBadge-h2_ngL4F.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-DndJiJXw.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BmqJMm0B.js";
import { I as Input, L as Label } from "./label-Dv1l0d6R.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { S as Sheet, a as SheetContent, b as SheetHeader, c as SheetTitle } from "./sheet-DNb4jejA.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-DVVIJTKS.js";
import { a3 as useUpdateStudent, a4 as useSearchStudents, a5 as useSetReturnDate, a6 as useSearchRequests, C as useGetQrCodeData } from "./useBackend-DujlM6hY.js";
import { b as browser } from "./browser-C2EpYk9g.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { Q as QrCode } from "./qr-code-BqaI1E7f.js";
import { S as Search } from "./search-DXu4Gz0t.js";
import { X } from "./x-DgLcw4kQ.js";
import { C as CalendarClock } from "./calendar-clock-C5mNXVFT.js";
import { C as Camera } from "./camera-DEWaLSyv.js";
import "./scroll-area-B9_Yr6v1.js";
import "./index-FeDSYUEh.js";
import "./index-CrPFl5Rb.js";
import "./index-vSQQxjS-.js";
import "./index-IXOTxK3N.js";
import "./index-DC7qXEo5.js";
import "./index-CSP2-I4u.js";
import "./Combination-wTiW6gph.js";
import "./index-CFF2REo2.js";
import "./chevron-up-E37zpbIo.js";
import "./index-DL0AmOVA.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
const COURSE_OPTIONS = [
  "All",
  "FYJC Science",
  "SYJC Science",
  "FYJC Commerce",
  "SYJC Commerce",
  "Medical",
  "Engineering",
  "Arts",
  "Other"
];
const MEMBERSHIP_OPTIONS = ["All", "Paid", "Pending"];
function StudentQrModal({
  open,
  onOpenChange
}) {
  const [tab, setTab] = reactExports.useState("scan");
  const [inputId, setInputId] = reactExports.useState("");
  const [lookupId, setLookupId] = reactExports.useState(null);
  const [scanning, setScanning] = reactExports.useState(false);
  const [cameraError, setCameraError] = reactExports.useState(null);
  const videoRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const scanIntervalRef = reactExports.useRef(null);
  const resultCanvasRef = reactExports.useRef(null);
  const { data: matchedStudents, isLoading: studentLoading } = useSearchStudents(lookupId ?? "", null, null);
  const student = (matchedStudents == null ? void 0 : matchedStudents[0]) ?? null;
  const { data: studentRequests, isLoading: reqLoading } = useSearchRequests(
    lookupId ?? "",
    null,
    null
  );
  const { data: studentQrContent } = useGetQrCodeData((student == null ? void 0 : student.studentId) ?? "");
  const studentQrData = studentQrContent || (student == null ? void 0 : student.studentId) || "";
  reactExports.useEffect(() => {
    if (!student || !resultCanvasRef.current || !studentQrData) return;
    browser.toCanvas(resultCanvasRef.current, studentQrData, {
      width: 100,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" }
    }).catch(console.error);
  }, [student, studentQrData]);
  const userRequests = (studentRequests ?? []).filter(
    (r) => student && r.userId === student.studentId
  );
  const stopCamera = reactExports.useCallback(() => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
      streamRef.current = null;
    }
    setScanning(false);
  }, []);
  const startCamera = reactExports.useCallback(async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanning(true);
      if ("BarcodeDetector" in window) {
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        scanIntervalRef.current = setInterval(async () => {
          if (!videoRef.current || videoRef.current.readyState < 2) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0) {
              const value = barcodes[0].rawValue;
              stopCamera();
              setLookupId(value.trim());
              setTab("manual");
              ue.success(`QR scanned: ${value.slice(0, 20)}…`);
            }
          } catch {
          }
        }, 500);
      } else {
        setCameraError(
          "Camera is active. If auto-detection fails, copy the QR value and use manual entry."
        );
      }
    } catch (err) {
      setCameraError(
        err instanceof Error && err.name === "NotAllowedError" ? "Camera permission denied. Please allow camera access and try again." : "Could not access camera. Use manual entry instead."
      );
    }
  }, [stopCamera]);
  reactExports.useEffect(() => {
    if (!open) stopCamera();
  }, [open, stopCamera]);
  reactExports.useEffect(() => {
    if (tab !== "scan") stopCamera();
  }, [tab, stopCamera]);
  const handleManualLookup = () => {
    const trimmed = inputId.trim();
    if (!trimmed) {
      ue.error("Please enter a Student ID");
      return;
    }
    setLookupId(trimmed);
  };
  const handleClose = () => {
    stopCamera();
    setInputId("");
    setLookupId(null);
    setTab("scan");
    setCameraError(null);
    onOpenChange(false);
  };
  const formatDate = (ts) => ts ? (typeof ts === "string" ? new Date(ts) : new Date(Number(ts) / 1e6)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }) : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-lg max-h-[90vh] overflow-y-auto",
      "data-ocid": "admin.students.qr_modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-5 w-5 text-primary" }),
          " Student QR Scanner"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Tabs,
          {
            value: tab,
            onValueChange: (v) => setTab(v),
            className: "pt-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "scan",
                    className: "flex-1 gap-1.5",
                    "data-ocid": "admin.students.qr_tab_scan",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4" }),
                      " Scan QR"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TabsTrigger,
                  {
                    value: "manual",
                    className: "flex-1 gap-1.5",
                    "data-ocid": "admin.students.qr_tab_manual",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }),
                      " Manual Lookup"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "scan", className: "space-y-3 pt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Point the camera at a student's QR code to look up their profile." }),
                !scanning ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "w-full gap-2",
                    onClick: startCamera,
                    "data-ocid": "admin.students.qr_start_camera",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4" }),
                      " Start Camera"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full gap-2",
                    onClick: stopCamera,
                    "data-ocid": "admin.students.qr_stop_camera",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
                      " Stop Camera"
                    ]
                  }
                ),
                cameraError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3", children: cameraError }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `relative rounded-xl overflow-hidden border border-border bg-muted/20 ${scanning ? "" : "hidden"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "video",
                        {
                          ref: videoRef,
                          className: "w-full h-56 object-cover",
                          playsInline: true,
                          muted: true,
                          "data-ocid": "admin.students.qr_video"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-40 h-40 border-2 border-primary/60 rounded-xl" }) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "manual", className: "space-y-4 pt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter the student's ID or the scanned QR value to look up their profile." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "Enter Student ID (e.g. SVGA-2024-001)",
                      value: inputId,
                      onChange: (e) => setInputId(e.target.value),
                      onKeyDown: (e) => e.key === "Enter" && handleManualLookup(),
                      "data-ocid": "admin.students.qr_id_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleManualLookup,
                      className: "shrink-0",
                      "data-ocid": "admin.students.qr_lookup_button",
                      children: "Look up"
                    }
                  )
                ] }),
                lookupId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: studentLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" })
                ] }) : !student ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl bg-red-50 border border-red-200 p-4 text-center text-sm text-red-700",
                    "data-ocid": "admin.students.qr_not_found",
                    children: [
                      'No student found with ID "',
                      lookupId,
                      '"'
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[#E8F4F8] border border-[#B8E0E8] p-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-14 w-14 border-2 border-[#88D4E0] shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AvatarImage,
                          {
                            src: student.profileImageUrl || void 0,
                            alt: student.name
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-[#B8E0E8] text-[#5AC8D8] font-display font-bold text-lg", children: student.name.charAt(0).toUpperCase() })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base truncate", children: student.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: student.studentId }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatusBadge,
                          {
                            status: student.paymentStatus === "SUCCESS" || student.membershipStatus === "PAID" ? "Paid" : "unpaid"
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "canvas",
                        {
                          ref: resultCanvasRef,
                          className: "rounded-lg border border-border shrink-0",
                          "data-ocid": "admin.students.qr_canvas"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 text-sm", children: [
                      {
                        label: "Aadhaar",
                        value: student.aadhaarNumber ? `xxxx-xxxx-${student.aadhaarNumber.slice(-4)}` : "—"
                      },
                      { label: "Phone", value: student.phone },
                      { label: "Course", value: student.course },
                      { label: "College", value: student.college }
                    ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                        label,
                        ":",
                        " "
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: value })
                    ] }, label)) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-semibold text-foreground mb-2 flex items-center gap-1.5 text-sm", children: [
                      "Issued Books / Requests",
                      reqLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-10 inline-block" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: userRequests.length })
                    ] }),
                    reqLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b"].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Skeleton,
                      {
                        className: "h-10 w-full rounded-lg"
                      },
                      i
                    )) }) : userRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm text-muted-foreground py-2",
                        "data-ocid": "admin.students.qr_no_requests",
                        children: "No requests found for this student."
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-[#E8F4F8]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: ["Request ID", "Books", "Status", "Date"].map(
                        (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "th",
                          {
                            className: "text-left px-3 py-2 font-semibold text-foreground",
                            children: h
                          },
                          h
                        )
                      ) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: userRequests.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "tr",
                        {
                          className: "border-t border-border",
                          "data-ocid": `admin.students.qr_request.item.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 font-mono text-muted-foreground", children: [
                              "#",
                              req.requestId.slice(-8).toUpperCase()
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: req.selectedBookIds.length + req.requestedBooks.length }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground whitespace-nowrap", children: formatDate(req.createdAt) })
                          ]
                        },
                        req.requestId
                      )) })
                    ] }) })
                  ] })
                ] }) })
              ] })
            ]
          }
        )
      ]
    }
  ) });
}
function StudentDetailSheet({
  student,
  open,
  onOpenChange
}) {
  const setReturnDate = useSetReturnDate();
  const [editingReturnId, setEditingReturnId] = reactExports.useState(null);
  const [returnDateInput, setReturnDateInput] = reactExports.useState("");
  const formatDate = (ts) => ts ? (typeof ts === "string" ? new Date(ts) : new Date(Number(ts) / 1e6)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }) : "—";
  const handleSaveReturnDate = async (requestId) => {
    if (!returnDateInput) return;
    try {
      await setReturnDate.mutateAsync({
        requestId,
        returnDate: returnDateInput
      });
      ue.success("Return date updated");
      setEditingReturnId(null);
    } catch {
      ue.error("Failed to update return date");
    }
  };
  if (!student) return null;
  const initials = student.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SheetContent,
    {
      className: "w-full sm:max-w-md overflow-y-auto",
      "data-ocid": "admin.students.detail_sheet",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTitle, { className: "font-display", children: "Student Profile" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-16 w-16 border-2 border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarImage,
                {
                  src: student.profileImageUrl || void 0,
                  alt: student.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-display font-semibold text-xl", children: initials })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-display font-bold text-foreground", children: student.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-mono", children: student.studentId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusBadge,
                {
                  status: student.paymentStatus === "SUCCESS" || student.membershipStatus === "PAID" ? "Paid" : "unpaid"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-sky-50 rounded-xl p-4 border border-sky-100 space-y-3", children: [
            {
              label: "Aadhaar",
              value: student.aadhaarNumber ? `xxxx-xxxx-${student.aadhaarNumber.slice(-4)}` : "—"
            },
            { label: "Phone", value: student.phone },
            { label: "Course / Stream", value: student.course },
            { label: "College", value: student.college },
            {
              label: "Membership Since",
              value: formatDate(student.createdAt)
            },
            {
              label: "Membership Status",
              value: student.membershipStatus || "—"
            }
          ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-body", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-right max-w-[60%] break-words", children: value })
          ] }, label)) }),
          student.issuedBooksInfo && student.issuedBooksInfo.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-semibold text-foreground text-sm mb-2 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
              " Issued Books"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: student.issuedBooksInfo.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-3 space-y-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: b.bookTitle }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: b.returned ? "✓ Returned" : "Active" })
                    ] }),
                    !b.returned && editingReturnId !== b.requestId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-6 text-xs gap-1 shrink-0",
                        onClick: () => {
                          setEditingReturnId(b.requestId);
                          setReturnDateInput(
                            b.returnDate ? b.returnDate.split("T")[0] : ""
                          );
                        },
                        "data-ocid": "admin.students.set_return_date_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "h-3 w-3" }),
                          " Set Return"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 text-xs text-muted-foreground", children: [
                    b.issueDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      "Issued: ",
                      formatDate(b.issueDate)
                    ] }),
                    b.returnDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      "Return: ",
                      formatDate(b.returnDate)
                    ] })
                  ] }),
                  editingReturnId === b.requestId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "date",
                        value: returnDateInput,
                        onChange: (e) => setReturnDateInput(e.target.value),
                        className: "flex h-8 flex-1 rounded-md border border-input bg-background px-2 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                        "data-ocid": "admin.students.return_date_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        className: "h-8 text-xs",
                        onClick: () => handleSaveReturnDate(b.requestId),
                        disabled: setReturnDate.isPending,
                        "data-ocid": "admin.students.save_return_date_button",
                        children: setReturnDate.isPending ? "Saving…" : "Save"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        variant: "ghost",
                        className: "h-8 text-xs",
                        onClick: () => setEditingReturnId(null),
                        children: "Cancel"
                      }
                    )
                  ] })
                ]
              },
              b.requestId
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "w-full gap-2",
              onClick: () => window.open(
                `/student/qr/${student.studentId}`,
                "_blank",
                "noreferrer"
              ),
              "data-ocid": "admin.students.open_qr_sheet_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4" }),
                " Open QR / Challan Page"
              ]
            }
          ) })
        ] })
      ]
    }
  ) });
}
function StudentsPage() {
  const navigate = useNavigate({ from: "/admin/students" });
  const searchParams = useSearch({ from: "/admin/students" });
  const search = searchParams.search ?? "";
  const courseFilter = searchParams.course ?? "All";
  const membershipFilter = searchParams.membership ?? "All";
  const [selected, setSelected] = reactExports.useState(null);
  const [qrOpen, setQrOpen] = reactExports.useState(false);
  const [editStudent, setEditStudent] = reactExports.useState(null);
  const [editForm, setEditForm] = reactExports.useState({});
  const updateStudentMutation = useUpdateStudent();
  const setSearch = (v) => navigate({
    to: "/admin/students",
    search: (prev) => ({ ...prev, search: v })
  });
  const setCourseFilter = (v) => navigate({
    to: "/admin/students",
    search: (prev) => ({ ...prev, course: v })
  });
  const setMembershipFilter = (v) => navigate({
    to: "/admin/students",
    search: (prev) => ({ ...prev, membership: v })
  });
  const { isAdminAuthenticated } = useAdminAuth();
  const adminTokenPresent = isAdminAuthenticated();
  const {
    data: users,
    isLoading,
    isError: usersError
  } = useSearchStudents(
    search,
    courseFilter !== "All" ? courseFilter : null,
    membershipFilter !== "All" ? membershipFilter : null
  );
  const formatDate = (ts) => ts ? (typeof ts === "string" ? new Date(ts) : new Date(Number(ts) / 1e6)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }) : "—";
  const hasFilters = search || courseFilter !== "All" || membershipFilter !== "All";
  const clearAll = () => navigate({
    to: "/admin/students",
    search: { search: "", course: "All", membership: "All" }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Registered Students" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body mt-1", children: [
                (users == null ? void 0 : users.length) ?? 0,
                " total members"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "gap-2 shrink-0 border-[#88D4E0] text-[#5AC8D8] hover:bg-[#E8F4F8]",
                onClick: () => setQrOpen(true),
                "data-ocid": "admin.students.qr_scan_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-4 w-4" }),
                  "QR Lookup"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by name, ID, or email…",
                    className: "pl-9",
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    "data-ocid": "admin.students.search_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: courseFilter, onValueChange: setCourseFilter, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "w-44",
                    "data-ocid": "admin.students.course_filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Course" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: COURSE_OPTIONS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: membershipFilter,
                  onValueChange: setMembershipFilter,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-40",
                        "data-ocid": "admin.students.membership_filter",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Membership" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MEMBERSHIP_OPTIONS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: m, children: m }, m)) })
                  ]
                }
              )
            ] }),
            hasFilters ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 items-center", children: [
              search && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "gap-1 cursor-pointer",
                  onClick: () => setSearch(""),
                  "data-ocid": "admin.students.badge_search",
                  children: [
                    "Search: ",
                    search,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                  ]
                }
              ),
              courseFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "gap-1 cursor-pointer",
                  onClick: () => setCourseFilter("All"),
                  "data-ocid": "admin.students.badge_course",
                  children: [
                    "Course: ",
                    courseFilter,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                  ]
                }
              ),
              membershipFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "gap-1 cursor-pointer",
                  onClick: () => setMembershipFilter("All"),
                  "data-ocid": "admin.students.badge_membership",
                  children: [
                    "Membership: ",
                    membershipFilter,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs text-muted-foreground hover:text-foreground transition-colors",
                  onClick: clearAll,
                  "data-ocid": "admin.students.clear_filters_button",
                  children: "Clear all"
                }
              )
            ] }) : null
          ] }),
          (!adminTokenPresent || usersError) && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800",
              "data-ocid": "admin.students.session_warning",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 shrink-0 text-amber-600" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Admin session may have expired or failed to load students.",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/admin/login",
                      className: "font-semibold underline underline-offset-2 hover:text-amber-900",
                      children: "Log in again"
                    }
                  ),
                  " ",
                  "to restore access."
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-[#E8F4F8] border-b border-border", children: [
              "Student",
              "Student ID",
              "Email",
              "Phone",
              "Course",
              "College",
              "Payment",
              "Membership",
              "Registered",
              ""
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "text-left px-4 py-3 font-semibold text-foreground whitespace-nowrap",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)) }, i)) : ((users == null ? void 0 : users.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 10,
                className: "px-4 py-10 text-center text-muted-foreground",
                "data-ocid": "admin.students.empty_state",
                children: hasFilters ? "No students match your filters." : "No students registered yet."
              }
            ) }) : (users ?? []).map((user, i) => {
              const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border last:border-0 hover:bg-[#E8F4F8]/40 cursor-pointer transition-colors",
                  onClick: () => setSelected(user),
                  onKeyDown: (e) => e.key === "Enter" && setSelected(user),
                  tabIndex: 0,
                  "data-ocid": `admin.students.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-7 w-7", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AvatarImage,
                          {
                            src: user.profileImageUrl || void 0
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs bg-primary/10 text-primary", children: initials })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: user.name })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: user.studentId }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "px-4 py-3 text-muted-foreground max-w-[160px] truncate",
                        title: user.phone,
                        children: user.phone
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: user.phone }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: user.course }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "px-4 py-3 text-muted-foreground max-w-[140px] truncate",
                        title: user.college,
                        children: user.college
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatusBadge,
                      {
                        status: user.paymentStatus === "SUCCESS" || user.membershipStatus === "PAID" ? "Paid" : "unpaid"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: user.membershipStatus === "PAID" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-100 text-green-700 border border-green-200 hover:bg-green-100 text-xs", children: "Paid" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-100 text-yellow-700 border border-yellow-200 hover:bg-yellow-100 text-xs", children: "Pending" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: formatDate(user.createdAt) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        className: "px-4 py-3",
                        onClick: (e) => e.stopPropagation(),
                        onKeyUp: (e) => e.stopPropagation(),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              variant: "ghost",
                              size: "sm",
                              className: "h-7 px-2 text-xs text-muted-foreground hover:text-primary gap-1",
                              title: "View digital QR sheet for this student",
                              "aria-label": "View QR sheet",
                              onClick: () => window.open(
                                `/student/qr/${user.studentId}`,
                                "_blank",
                                "noreferrer"
                              ),
                              "data-ocid": `admin.students.view_qr_button.${i + 1}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-3.5 w-3.5" }),
                                "QR"
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              size: "sm",
                              variant: "outline",
                              className: "h-8 w-8 p-0 border-sky-200 hover:bg-sky-50",
                              title: "Edit Student",
                              onClick: () => {
                                var _a;
                                setEditStudent(user);
                                setEditForm({
                                  firstName: user.firstName || "",
                                  middleName: user.middleName || "",
                                  grandFatherName: user.grandFatherName || "",
                                  surname: user.surname || "",
                                  phone: user.phone || "",
                                  email: user.email || "",
                                  aadhaarNumber: user.aadhaarNumber || "",
                                  course: user.course || "",
                                  academicYear: user.academicYear || "",
                                  profileImageUrl: user.profileImageUrl || "",
                                  membershipStatus: user.membershipStatus || "NOT_PAID",
                                  issueStatus: ((_a = user.issuedBooksInfo) == null ? void 0 : _a.some(
                                    (b) => !b.returned
                                  )) ? "ISSUED" : "NOT_ISSUED"
                                });
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3 h-3 text-sky-600" })
                            }
                          )
                        ] })
                      }
                    )
                  ]
                },
                user.studentId
              );
            }) })
          ] }) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      StudentDetailSheet,
      {
        student: selected,
        open: !!selected,
        onOpenChange: (v) => !v && setSelected(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StudentQrModal, { open: qrOpen, onOpenChange: setQrOpen }),
    editStudent && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!editStudent,
        onOpenChange: (open) => {
          if (!open) setEditStudent(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-xl max-h-[90vh] overflow-y-auto",
            "data-ocid": "admin.students.edit_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-sky-800 font-display", children: "Edit Student" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-lg px-3 py-2 flex items-center justify-between text-sm border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Student ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: editStudent.studentId })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 py-1", children: [
                [
                  ["firstName", "First Name"],
                  ["middleName", "Middle Name"],
                  ["grandFatherName", "Grandfather's Name"],
                  ["surname", "Surname"],
                  ["phone", "Phone"],
                  ["email", "Email"],
                  ["aadhaarNumber", "Aadhaar Number"],
                  ["course", "Course"],
                  ["academicYear", "Academic Year / Year"]
                ].map(([field, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editForm[field] || "",
                      onChange: (e) => setEditForm((prev) => ({
                        ...prev,
                        [field]: e.target.value
                      })),
                      className: "h-8 text-sm border-sky-200",
                      "data-ocid": `admin.students.edit_${field}_input`
                    }
                  )
                ] }, field)),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Photo URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
                    editForm.profileImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: editForm.profileImageUrl,
                        alt: "Preview",
                        className: "h-8 w-8 rounded-full object-cover border border-border shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: editForm.profileImageUrl || "",
                        onChange: (e) => setEditForm((prev) => ({
                          ...prev,
                          profileImageUrl: e.target.value
                        })),
                        placeholder: "https://…",
                        className: "h-8 text-sm border-sky-200",
                        "data-ocid": "admin.students.edit_photo_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Deposit Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: editForm.membershipStatus || "NOT_PAID",
                      onValueChange: (v) => setEditForm((prev) => ({ ...prev, membershipStatus: v })),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "h-8 text-sm border-sky-200",
                            "data-ocid": "admin.students.edit_membership_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "PAID", children: "PAID" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "NOT_PAID", children: "NOT PAID" })
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground", children: "Issue Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: editForm.issueStatus || "NOT_ISSUED",
                      onValueChange: (v) => setEditForm((prev) => ({ ...prev, issueStatus: v })),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "h-8 text-sm border-sky-200",
                            "data-ocid": "admin.students.edit_issue_status_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "ISSUED", children: "ISSUED" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "NOT_ISSUED", children: "NOT ISSUED" })
                        ] })
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "border-sky-200",
                    onClick: () => setEditStudent(null),
                    "data-ocid": "admin.students.edit_cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    disabled: updateStudentMutation.isPending,
                    className: "bg-sky-600 hover:bg-sky-700 text-white",
                    onClick: () => {
                      if (!editStudent) return;
                      updateStudentMutation.mutate(
                        {
                          userId: editStudent.studentId,
                          firstName: editForm.firstName || "",
                          middleName: editForm.middleName || "",
                          grandFatherName: editForm.grandFatherName || "",
                          surname: editForm.surname || "",
                          phone: editForm.phone || "",
                          aadhaar: editForm.aadhaarNumber || "",
                          course: editForm.course || "",
                          academicYear: editForm.academicYear || "",
                          membershipStatusText: editForm.membershipStatus || "NOT_PAID",
                          issueStatusText: editForm.issueStatus || "NOT_ISSUED"
                        },
                        {
                          onSuccess: () => {
                            ue.success("Student updated successfully");
                            setEditStudent(null);
                          },
                          onError: (err) => ue.error((err == null ? void 0 : err.message) || "Failed to update student")
                        }
                      );
                    },
                    "data-ocid": "admin.students.edit_save_button",
                    children: updateStudentMutation.isPending ? "Saving…" : "Save Changes"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  StudentsPage
};
