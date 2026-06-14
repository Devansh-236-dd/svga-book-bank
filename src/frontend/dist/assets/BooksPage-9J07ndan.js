import { d as createLucideIcon, b as useNavigate, k as useSearch, l as useCurrentUser, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, L as LoaderCircle, Z as Zap, a as BookOpen, n as LoadingSpinner } from "./index-DbU4Zowp.js";
import { S as StudentLayout } from "./StudentLayout-CmL6zfyl.js";
import { E as EmptyState } from "./EmptyState-EYrztan-.js";
import { S as StepIndicator } from "./StepIndicator-DNoOfj0Z.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { C as Card, d as CardContent } from "./card-DullitgT.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { o as useCreateBookRequest, p as useCreateChallan, q as useCreateBookReservation, r as useCreateUrgentProcurement, s as useCreateProcurementRequest, t as useSearchBooks, v as useAllBooks, w as useCheckBookAvailability, x as useBookRecommendations } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { A as AnimatePresence } from "./index-FeDSYUEh.js";
import { C as CircleAlert } from "./circle-alert-_jLpgR0F.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
import { C as ChevronRight } from "./chevron-right-Dn5WsgP2.js";
import { S as SlidersHorizontal, T as Trash2 } from "./trash-2-B0gSzwmJ.js";
import { S as Search } from "./search-DXu4Gz0t.js";
import { X } from "./x-DgLcw4kQ.js";
import { S as Sparkles } from "./sparkles-B-tceHhG.js";
import "./avatar-DndJiJXw.js";
import "./index-vSQQxjS-.js";
import "./index-DC7qXEo5.js";
import "./Combination-wTiW6gph.js";
import "./index-CFF2REo2.js";
import "./index-CrPFl5Rb.js";
import "./index-DL0AmOVA.js";
import "./user-DuKtCPO6.js";
import "./index-IXOTxK3N.js";
import "./chevron-up-E37zpbIo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
];
const CloudUpload = createLucideIcon("cloud-upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode);
const COURSES = [
  "FYJC",
  "SYJC",
  "FY-Degree",
  "SY-Degree",
  "TY-Degree",
  "MBBS",
  "BDS",
  "Engineering",
  "Commerce",
  "Arts",
  "Science",
  "Other"
];
const WIZARD_STEPS = [
  { id: 1, label: "Select Course" },
  { id: 2, label: "Choose Books" }
];
function RecommendationRow({
  bookId,
  onSelect
}) {
  const { data: recs, isLoading } = useBookRecommendations(bookId);
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "sm",
        text: "Finding similar books…",
        className: "py-3"
      }
    );
  if (!recs || recs.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3 text-primary" }),
      "Similar books you might like"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5", children: recs.slice(0, 3).map((rec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onSelect(rec),
        "data-ocid": "books.recommendation.item",
        className: "w-full text-left flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/60 hover:bg-secondary border border-border transition-smooth text-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate block", children: rec.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              rec.author,
              " · ",
              rec.edition
            ] })
          ] }),
          Number(rec.availableCount ?? rec.availableQuantity ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-2 shrink-0 bg-green-100 text-green-700 border-green-200 text-xs", children: "Available" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "ml-2 shrink-0 text-xs text-destructive border-destructive/30",
              children: "Out of stock"
            }
          )
        ]
      },
      rec.bookId
    )) })
  ] });
}
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];
function BookImageUpload({
  onUploaded,
  uploaded
}) {
  const [progress, setProgress] = reactExports.useState(0);
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [previewUrl, setPreviewUrl] = reactExports.useState(null);
  const imgFileRef = reactExports.useRef(null);
  const handleFile = async (file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      ue.error("Only JPG, PNG, or PDF files are allowed");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      ue.error("File too large — maximum size is 5MB");
      return;
    }
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        var _a;
        return setPreviewUrl((_a = e.target) == null ? void 0 : _a.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
    setIsUploading(true);
    setProgress(0);
    try {
      const reader = new FileReader();
      const dataUrl = await new Promise((resolve) => {
        reader.onload = (e) => {
          var _a;
          resolve((_a = e.target) == null ? void 0 : _a.result);
          setProgress(100);
        };
        reader.readAsDataURL(file);
      });
      onUploaded(dataUrl || `book-image:${file.name}`);
      ue.success("Book image uploaded");
    } catch {
      ue.error("Upload failed — please try again");
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs", children: [
      "Book Cover / Reference Image",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-muted-foreground font-normal", children: "(optional, max 5MB)" })
    ] }),
    uploaded ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200", children: [
      previewUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: previewUrl,
          alt: "Book cover preview",
          className: "h-8 w-8 object-cover rounded border border-border"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-4 w-4 text-emerald-600 shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-700 font-medium flex-1 truncate", children: "Image uploaded ✓" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            onUploaded("");
            setPreviewUrl(null);
          },
          className: "text-muted-foreground hover:text-destructive transition-smooth",
          "aria-label": "Remove uploaded image",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => {
          var _a;
          return (_a = imgFileRef.current) == null ? void 0 : _a.click();
        },
        className: "w-full flex flex-col items-center justify-center gap-1.5 px-4 py-4 rounded-lg border-2 border-dashed border-border bg-muted/30 cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-smooth text-center",
        "data-ocid": "books.manual.image_dropzone",
        children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CloudUpload, { className: "h-5 w-5 text-primary animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-32 bg-border rounded-full h-1.5 mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-primary h-1.5 rounded-full transition-all duration-300",
              style: { width: `${progress}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            progress,
            "% uploaded"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CloudUpload, { className: "h-5 w-5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Drag & drop or",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: "browse" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "JPG, PNG, PDF up to 5MB" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: imgFileRef,
        type: "file",
        accept: "image/jpeg,image/png,application/pdf",
        className: "hidden",
        onChange: (e) => {
          var _a;
          const f = (_a = e.target.files) == null ? void 0 : _a[0];
          if (f) handleFile(f);
        }
      }
    )
  ] });
}
function ManualBookForm({
  onAdd
}) {
  const [form, setForm] = reactExports.useState({
    title: "",
    author: "",
    edition: "",
    publisher: "",
    imageUrl: ""
  });
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };
  const handleAdd = () => {
    if (!form.title.trim() || !form.author.trim()) {
      ue.error("Title and Author are required");
      return;
    }
    onAdd(form);
    setForm({
      title: "",
      author: "",
      edition: "",
      publisher: "",
      imageUrl: ""
    });
    ue.success("Book request added");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "manual-title", className: "text-xs", children: [
        "Book Title ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "manual-title",
          placeholder: "Enter book title",
          value: form.title,
          onChange: (e) => handleChange("title", e.target.value),
          "data-ocid": "books.manual.title_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "manual-author", className: "text-xs", children: [
        "Author ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "manual-author",
          placeholder: "Author name",
          value: form.author,
          onChange: (e) => handleChange("author", e.target.value),
          "data-ocid": "books.manual.author_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-edition", className: "text-xs", children: "Edition" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "manual-edition",
          placeholder: "e.g. 3rd Edition",
          value: form.edition,
          onChange: (e) => handleChange("edition", e.target.value),
          "data-ocid": "books.manual.edition_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "manual-publisher", className: "text-xs", children: "Publisher" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "manual-publisher",
          placeholder: "Publisher name",
          value: form.publisher,
          onChange: (e) => handleChange("publisher", e.target.value),
          "data-ocid": "books.manual.publisher_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookImageUpload,
      {
        uploaded: form.imageUrl,
        onUploaded: (url) => handleChange("imageUrl", url)
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        onClick: handleAdd,
        className: "gap-2",
        "data-ocid": "books.manual.add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
          "Add to Request List"
        ]
      }
    ) })
  ] });
}
function BookFilterTag({
  label,
  onRemove
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 border border-sky-200", children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onRemove,
        "aria-label": `Remove ${label} filter`,
        className: "ml-0.5 hover:text-sky-900 transition-colors",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
      }
    )
  ] });
}
function BooksPage() {
  const navigate = useNavigate();
  const searchParams = useSearch({ from: "/student/books" });
  const { data: currentUser } = useCurrentUser();
  const createRequest = useCreateBookRequest();
  const createChallan = useCreateChallan();
  const [_challanQrUrl, setChallanQrUrl] = reactExports.useState(null);
  const [availabilityModal, setAvailabilityModal] = reactExports.useState(null);
  const [procurementForm, setProcurementForm] = reactExports.useState(false);
  const [procBookTitle, setProcBookTitle] = reactExports.useState("");
  const [procAuthor, setProcAuthor] = reactExports.useState("");
  const [procEdition, setProcEdition] = reactExports.useState("");
  const [procPublisher, setProcPublisher] = reactExports.useState("");
  const [procUrgency, setProcUrgency] = reactExports.useState(
    "Optional"
  );
  const createReservation = useCreateBookReservation();
  const createUrgentProc = useCreateUrgentProcurement();
  const createProc = useCreateProcurementRequest();
  const [step, setStep] = reactExports.useState(1);
  const [selectedCourse, setSelectedCourse] = reactExports.useState("");
  const authorFilter = searchParams.author ?? "All";
  const editionFilter = searchParams.edition ?? "All";
  const categoryBookFilter = searchParams.category ?? "All";
  const sortFilter = searchParams.sort ?? "title-asc";
  const [showBookFilters, setShowBookFilters] = reactExports.useState(false);
  const setBookFilter = (key, value) => {
    navigate({
      to: "/student/books",
      search: {
        author: authorFilter,
        edition: editionFilter,
        category: categoryBookFilter,
        sort: sortFilter,
        [key]: value
      }
    });
  };
  const clearBookFilters = () => {
    navigate({
      to: "/student/books",
      search: () => ({
        author: "All",
        edition: "All",
        category: "All",
        sort: "title-asc"
      })
    });
  };
  const [searchInput, setSearchInput] = reactExports.useState("");
  const [debouncedTerm, setDebouncedTerm] = reactExports.useState("");
  const [showDropdown, setShowDropdown] = reactExports.useState(false);
  const debounceRef = reactExports.useRef(null);
  const searchBoxRef = reactExports.useRef(null);
  const [selectedBooks, setSelectedBooks] = reactExports.useState([]);
  const [manualRequests, setManualRequests] = reactExports.useState([]);
  const [showManualForm, setShowManualForm] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if ((currentUser == null ? void 0 : currentUser.course) && !selectedCourse) {
      const matched = COURSES.find(
        (c) => c.toLowerCase() === (currentUser.course ?? "").toLowerCase()
      );
      if (matched) setSelectedCourse(matched);
    }
  }, [currentUser, selectedCourse]);
  const handleSearchChange = reactExports.useCallback((value) => {
    setSearchInput(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedTerm(value);
      setShowDropdown(value.trim().length > 1);
    }, 300);
  }, []);
  reactExports.useEffect(() => {
    function handleClickOutside(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const { data: searchResults, isLoading: searchLoading } = useSearchBooks(
    debouncedTerm,
    selectedCourse
  );
  const { data: allBooksRaw } = useAllBooks();
  const allBooks = reactExports.useMemo(
    () => selectedCourse ? (allBooksRaw ?? []).filter(
      (b) => b.category.toLowerCase().includes(selectedCourse.toLowerCase()) || b.category === selectedCourse || selectedCourse === ""
    ) : allBooksRaw ?? [],
    [allBooksRaw, selectedCourse]
  );
  const uniqueAuthors = reactExports.useMemo(() => {
    if (!allBooks) return [];
    return [...new Set(allBooks.map((b) => b.author).filter(Boolean))].sort();
  }, [allBooks]);
  const uniqueEditions = reactExports.useMemo(() => {
    if (!allBooks) return [];
    return [
      ...new Set(
        allBooks.map((b) => b.edition).filter((e) => !!e)
      )
    ].sort();
  }, [allBooks]);
  const uniqueCategories = reactExports.useMemo(() => {
    if (!allBooks) return [];
    return [...new Set(allBooks.map((b) => b.category).filter(Boolean))].sort();
  }, [allBooks]);
  const filteredResults = reactExports.useMemo(() => {
    if (!searchResults) return [];
    let results = searchResults.filter((b) => {
      if (authorFilter !== "All" && b.author !== authorFilter) return false;
      if (editionFilter !== "All" && b.edition !== editionFilter) return false;
      if (categoryBookFilter !== "All" && b.category !== categoryBookFilter)
        return false;
      return true;
    });
    if (sortFilter === "title-asc") {
      results = [...results].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortFilter === "title-desc") {
      results = [...results].sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortFilter === "author-asc") {
      results = [...results].sort((a, b) => a.author.localeCompare(b.author));
    } else if (sortFilter === "newest") {
      results = [...results].reverse();
    }
    return results;
  }, [
    searchResults,
    authorFilter,
    editionFilter,
    categoryBookFilter,
    sortFilter
  ]);
  const activeBookFilters = reactExports.useMemo(() => {
    const tags = [];
    if (authorFilter !== "All")
      tags.push({ key: "author", label: `Author: ${authorFilter}` });
    if (editionFilter !== "All")
      tags.push({ key: "edition", label: `Edition: ${editionFilter}` });
    if (categoryBookFilter !== "All")
      tags.push({ key: "category", label: `Category: ${categoryBookFilter}` });
    if (sortFilter !== "title-asc") {
      const labels = {
        "title-desc": "Title Z→A",
        "author-asc": "Author A→Z",
        newest: "Newest"
      };
      tags.push({
        key: "sort",
        label: `Sort: ${labels[sortFilter] ?? sortFilter}`
      });
    }
    return tags;
  }, [authorFilter, editionFilter, categoryBookFilter, sortFilter]);
  const isBookSelected = (id) => selectedBooks.some((b) => (b.bookId ?? b._id) === id);
  const [checkingBookId, setCheckingBookId] = reactExports.useState(null);
  const handleSelectBook = (book) => {
    if (isBookSelected(book.bookId ?? book._id ?? "")) return;
    const available = Number(book.availableCount ?? book.availableQuantity ?? 0) > 0;
    if (!available) {
      setCheckingBookId(book.bookId ?? book._id ?? "");
      setProcBookTitle(book.title);
      setProcAuthor(book.author ?? "");
      setProcEdition(book.edition ?? "");
      setProcPublisher(book.publisher ?? "");
      setAvailabilityModal({
        book,
        availability: {
          available: false,
          waitingCount: 0,
          daysUntilReturn: void 0,
          expectedReturnDate: void 0
        }
      });
      setSearchInput("");
      setDebouncedTerm("");
      setShowDropdown(false);
      return;
    }
    setSelectedBooks((prev) => [...prev, book]);
    setSearchInput("");
    setDebouncedTerm("");
    setShowDropdown(false);
    ue.success(`"${book.title}" added`);
  };
  const handleWaitForBook = async () => {
    if (!availabilityModal) return;
    try {
      const bookId = availabilityModal.book.bookId ?? availabilityModal.book._id ?? "";
      const res = await createReservation.mutateAsync({
        bookId,
        expectedAvailabilityDate: availabilityModal.availability.expectedReturnDate
      });
      const expectedDate = res.expectedAvailabilityDate ? new Date(res.expectedAvailabilityDate).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }) : availabilityModal.availability.expectedReturnDate ? new Date(
        availabilityModal.availability.expectedReturnDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }) : null;
      const position = res.queuePosition ?? 1;
      if (expectedDate) {
        ue.success(
          `Reservation confirmed! This book is expected to be available around ${expectedDate}. You are #${position} in the queue.`,
          { duration: 6e3 }
        );
      } else {
        ue.success(
          `You are added to the waiting list! You are #${position} in the queue.`
        );
      }
      setAvailabilityModal(null);
      setProcurementForm(false);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to join waiting list"
      );
    }
  };
  const handleUrgentProcurement = async () => {
    try {
      const bookId = (availabilityModal == null ? void 0 : availabilityModal.book.bookId) ?? (availabilityModal == null ? void 0 : availabilityModal.book._id) ?? void 0;
      await createUrgentProc.mutateAsync({
        bookTitle: procBookTitle,
        bookId,
        author: procAuthor || void 0,
        edition: procEdition || void 0,
        publisher: procPublisher || void 0
      });
      ue.success(
        "Procurement request created! Admin has been notified. Track status in My Requests.",
        { duration: 5e3 }
      );
      setAvailabilityModal(null);
      setProcurementForm(false);
      navigate({ to: "/student/requests" });
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to submit procurement request"
      );
    }
  };
  const handleRemoveBook = (id) => {
    setSelectedBooks((prev) => prev.filter((b) => (b.bookId ?? b._id) !== id));
  };
  const handleRemoveManual = (idx) => {
    setManualRequests((prev) => prev.filter((_, i) => i !== idx));
  };
  const outOfStockBooks = selectedBooks.filter(
    (b) => Number(b.availableCount ?? b.availableQuantity ?? 0) === 0
  );
  const canGenerateChallan = selectedBooks.length > 0 || manualRequests.length > 0;
  const handleGenerateChallan = async () => {
    if (!canGenerateChallan) return;
    const studentToken = localStorage.getItem("svga_token") || (() => {
      try {
        const raw = localStorage.getItem("svga_student_session");
        if (!raw) return "";
        const s = JSON.parse(raw);
        return s.token ?? "";
      } catch {
        return "";
      }
    })();
    if (!studentToken || studentToken.startsWith("pending_")) {
      ue.error("Session not ready — please log in again");
      navigate({ to: "/student/login" });
      return;
    }
    try {
      const requestResult = await createRequest.mutateAsync({
        selectedBookIds: selectedBooks.map(
          (b) => b.bookId ?? b._id
        ),
        requestedBooks: manualRequests.map((m) => ({
          title: m.title,
          author: m.author,
          edition: m.edition,
          publisher: m.publisher,
          imageUrl: m.imageUrl
        }))
      });
      const requestId = requestResult.requestId ?? requestResult._id ?? "";
      if (requestId) {
        try {
          const challanResult = await createChallan.mutateAsync(requestId);
          if (challanResult.qrCodeDataUrl) {
            setChallanQrUrl(challanResult.qrCodeDataUrl);
          }
          ue.success("Challan created! Redirecting to your challan...");
          navigate({
            to: "/student/challan/$requestId",
            params: { requestId }
          });
          return;
        } catch {
        }
      }
      ue.success("Request submitted! View it in your requests.");
      navigate({ to: "/student/requests" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to create challan";
      if (msg.toLowerCase().includes("authenticated") || msg.toLowerCase().includes("log in") || msg.toLowerCase().includes("session") || msg.toLowerCase().includes("token")) {
        ue.error("Session expired — please log in again");
        navigate({ to: "/student/login" });
      } else {
        ue.error(msg || "Failed to save request. Please try again.");
      }
    }
  };
  const bookAvailabilityQuery = useCheckBookAvailability(checkingBookId ?? "");
  reactExports.useEffect(() => {
    if (!checkingBookId || !bookAvailabilityQuery.data) return;
    setAvailabilityModal(
      (prev) => prev ? {
        ...prev,
        availability: bookAvailabilityQuery.data
      } : prev
    );
  }, [checkingBookId, bookAvailabilityQuery.data]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: availabilityModal && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.94 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.94 },
        transition: { duration: 0.2 },
        className: "bg-card w-full max-w-md rounded-2xl shadow-elevated border border-border overflow-hidden",
        "data-ocid": "books.availability_modal",
        children: !procurementForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-amber-600" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: availabilityModal.book.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: availabilityModal.book.author })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-amber-50 border border-amber-200 p-4 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-800 font-medium mb-1", children: "📚 This book is currently checked out." }),
            availabilityModal.availability.daysUntilReturn != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-amber-700", children: [
              "Expected return:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                availabilityModal.availability.daysUntilReturn,
                " days"
              ] }),
              " ",
              "from now."
            ] }),
            availabilityModal.availability.waitingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-600 mt-1", children: [
              availabilityModal.availability.waitingCount,
              " student(s) already waiting."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-700 mt-2", children: "Would you like to wait for this book?" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "w-full gap-2 border-amber-300 text-amber-700 hover:bg-amber-50",
                onClick: handleWaitForBook,
                disabled: createReservation.isPending,
                "data-ocid": "books.availability_modal.wait_button",
                children: [
                  createReservation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
                  "YES, I can wait"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full gap-2",
                onClick: () => setProcurementForm(true),
                "data-ocid": "books.availability_modal.urgent_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
                  " NO, I need urgently"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setAvailabilityModal(null),
              className: "w-full mt-3 text-xs text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": "books.availability_modal.cancel_button",
              children: "Cancel"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Urgent Procurement Request" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-4", children: [
            "This will be flagged as",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "PROCUREMENT REQUIRED" }),
            ". Admin will source this book for you."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs", children: [
                "Book Title ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: procBookTitle,
                  onChange: (e) => setProcBookTitle(e.target.value),
                  placeholder: "Book title",
                  "data-ocid": "books.procurement.title_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Author" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: procAuthor,
                    onChange: (e) => setProcAuthor(e.target.value),
                    placeholder: "Author",
                    "data-ocid": "books.procurement.author_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Edition" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: procEdition,
                    onChange: (e) => setProcEdition(e.target.value),
                    placeholder: "Edition",
                    "data-ocid": "books.procurement.edition_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Publisher" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: procPublisher,
                  onChange: (e) => setProcPublisher(e.target.value),
                  placeholder: "Publisher",
                  "data-ocid": "books.procurement.publisher_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["Optional", "Required"].map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setProcUrgency(u),
                className: `flex-1 py-2 rounded-lg text-xs font-medium border transition-smooth ${procUrgency === u ? u === "Required" ? "bg-red-100 text-red-700 border-red-300" : "bg-amber-100 text-amber-700 border-amber-300" : "bg-card text-muted-foreground border-border hover:border-primary/30"}`,
                "data-ocid": `books.procurement.urgency_${u.toLowerCase()}`,
                children: u === "Required" ? "🔴 Urgently Needed" : "🟡 Can Wait"
              },
              u
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setProcurementForm(false),
                "data-ocid": "books.procurement.back_button",
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleUrgentProcurement,
                disabled: !procBookTitle.trim() || createProc.isPending || createUrgentProc.isPending,
                "data-ocid": "books.procurement.submit_button",
                children: createProc.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-1 animate-spin" }),
                  " ",
                  "Submitting…"
                ] }) : "Submit Request"
              }
            )
          ] })
        ] })
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Select Books" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Search for books and build your borrowing request" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepIndicator,
            {
              steps: WIZARD_STEPS,
              currentStep: step,
              className: "mb-8"
            }
          ),
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "books.step1.card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6 pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-sm mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-7 w-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-semibold text-foreground mb-1", children: "What are you studying?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Select your course so we can show the most relevant books." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "course-select",
                  className: "text-sm font-medium",
                  children: "Course / Standard"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: selectedCourse,
                  onValueChange: setSelectedCourse,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "course-select",
                        "data-ocid": "books.step1.course_select",
                        className: "w-full",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select your course…" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: COURSES.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: course, children: course }, course)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full mt-6 gap-2",
                disabled: !selectedCourse,
                onClick: () => setStep(2),
                "data-ocid": "books.step1.continue_button",
                children: [
                  "Continue",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
                ]
              }
            )
          ] }) }) }),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Course:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20", children: selectedCourse })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setStep(1),
                  className: "text-xs text-muted-foreground hover:text-foreground transition-smooth",
                  "data-ocid": "books.step2.back_button",
                  children: "← Change course"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: searchBoxRef, className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Search Books" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowBookFilters((v) => !v),
                    className: `flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${showBookFilters || activeBookFilters.length > 0 ? "border-sky-400 text-sky-700 bg-sky-50" : "border-border text-muted-foreground hover:border-sky-300 hover:text-sky-700"}`,
                    "data-ocid": "books.filter_toggle",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-3.5 w-3.5" }),
                      "Filters",
                      activeBookFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-sky-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center", children: activeBookFilters.length })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by title, author, or keyword…",
                    value: searchInput,
                    onChange: (e) => handleSearchChange(e.target.value),
                    onFocus: () => debouncedTerm.length > 1 && setShowDropdown(true),
                    className: "pl-10",
                    "data-ocid": "books.search_input"
                  }
                )
              ] }),
              showBookFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "mt-3 bg-sky-50/60 border border-sky-200 rounded-xl p-3 space-y-3",
                  "data-ocid": "books.filter_panel",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] text-muted-foreground", children: "Author" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: authorFilter,
                            onValueChange: (v) => setBookFilter("author", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-xs",
                                  "data-ocid": "books.author_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All authors" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Authors" }),
                                uniqueAuthors.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a, children: a }, a))
                              ] })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] text-muted-foreground", children: "Edition" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: editionFilter,
                            onValueChange: (v) => setBookFilter("edition", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-xs",
                                  "data-ocid": "books.edition_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All editions" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Editions" }),
                                uniqueEditions.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: e, children: e }, e))
                              ] })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] text-muted-foreground", children: "Category" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: categoryBookFilter,
                            onValueChange: (v) => setBookFilter("category", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-xs",
                                  "data-ocid": "books.category_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All categories" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "All", children: "All Categories" }),
                                uniqueCategories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c))
                              ] })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] text-muted-foreground", children: "Sort by" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: sortFilter,
                            onValueChange: (v) => setBookFilter("sort", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-xs",
                                  "data-ocid": "books.sort_select",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sort" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "title-asc", children: "Title A→Z" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "title-desc", children: "Title Z→A" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "author-asc", children: "Author A→Z" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "newest", children: "Newest First" })
                              ] })
                            ]
                          }
                        )
                      ] })
                    ] }),
                    activeBookFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: clearBookFilters,
                        className: "text-xs text-sky-600 hover:text-sky-800 underline",
                        "data-ocid": "books.clear_filters",
                        children: "Clear all filters"
                      }
                    )
                  ]
                }
              ),
              activeBookFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mt-2", children: activeBookFilters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                BookFilterTag,
                {
                  label: f.label,
                  onRemove: () => f.key === "sort" ? setBookFilter("sort", "title-asc") : setBookFilter(f.key, "All")
                },
                f.key
              )) }),
              showDropdown && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute z-50 w-full mt-1 bg-card border border-border rounded-xl shadow-elevated overflow-hidden",
                  "data-ocid": "books.search_dropdown",
                  children: searchLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm", text: "Searching…" }) }) : !filteredResults || filteredResults.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: activeBookFilters.length > 0 ? "No books match your filters." : `No books found for "${debouncedTerm}"` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "text-sm text-primary hover:underline mt-1",
                        onClick: () => {
                          setShowDropdown(false);
                          setShowManualForm(true);
                        },
                        children: "+ Request it manually"
                      }
                    )
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border max-h-72 overflow-y-auto", children: filteredResults.map((book) => {
                    const available = Number(
                      book.availableCount ?? book.availableQuantity ?? 0
                    ) > 0;
                    const alreadyAdded = isBookSelected(
                      book.bookId ?? book._id ?? ""
                    );
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        disabled: alreadyAdded,
                        onClick: () => handleSelectBook(book),
                        "data-ocid": "books.search_result.item",
                        className: "w-full text-left px-4 py-3 hover:bg-muted/60 transition-smooth flex items-center justify-between gap-3 disabled:opacity-50 disabled:cursor-default",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: book.title }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                              book.author,
                              " · ",
                              book.edition,
                              " ·",
                              " ",
                              book.publisher
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                            available ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-green-100 text-green-700 border-green-200 text-xs", children: [
                              Number(
                                book.availableCount ?? book.availableQuantity ?? 0
                              ),
                              " ",
                              "available"
                            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                variant: "outline",
                                className: "text-destructive border-destructive/30 text-xs",
                                children: "Out of stock"
                              }
                            ),
                            alreadyAdded && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                variant: "secondary",
                                className: "text-xs",
                                children: "Added"
                              }
                            )
                          ] })
                        ]
                      }
                    ) }, book.bookId ?? book._id);
                  }) })
                }
              )
            ] }),
            selectedBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "books.selected_books.section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3", children: [
                "Selected Books",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-2 bg-primary/10 text-primary border-primary/20 text-xs", children: selectedBooks.length })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: selectedBooks.map((book, idx) => {
                const isUnavailable = Number(
                  book.availableCount ?? book.availableQuantity ?? 0
                ) === 0;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      "data-ocid": `books.selected_books.item.${idx + 1}`,
                      className: `flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-smooth ${isUnavailable ? "bg-destructive/5 border-destructive/20" : "bg-primary/5 border-primary/15"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: book.title }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                            book.author,
                            " · ",
                            book.edition
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                          isUnavailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Badge,
                            {
                              variant: "outline",
                              className: "text-destructive border-destructive/30 text-xs",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3 mr-1" }),
                                "Out of stock"
                              ]
                            }
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-100 text-green-700 border-green-200 text-xs", children: "Available" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => handleRemoveBook(
                                book.bookId ?? book._id
                              ),
                              "data-ocid": `books.selected_books.delete_button.${idx + 1}`,
                              className: "p-1 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-smooth",
                              "aria-label": `Remove ${book.title}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  isUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-4 pl-4 border-l-2 border-primary/20 mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RecommendationRow,
                    {
                      bookId: book.bookId ?? book._id,
                      onSelect: handleSelectBook
                    }
                  ) })
                ] }, book.bookId);
              }) }),
              outOfStockBooks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-3 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3 text-destructive" }),
                outOfStockBooks.length,
                " book",
                outOfStockBooks.length > 1 ? "s are" : " is",
                " out of stock — SVGA will procure",
                " ",
                outOfStockBooks.length > 1 ? "them" : "it",
                " for you."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl border border-dashed border-border bg-muted/30 p-4",
                "data-ocid": "books.manual_request.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Request a Book Not in Library" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "SVGA will purchase the book and deliver it to you" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: () => setShowManualForm((v) => !v),
                        "data-ocid": "books.manual_request.toggle_button",
                        className: "gap-1.5 text-xs",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-3.5 w-3.5" }),
                          showManualForm ? "Cancel" : "Add Book"
                        ]
                      }
                    )
                  ] }),
                  showManualForm && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 pt-3 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ManualBookForm,
                    {
                      onAdd: (entry) => {
                        setManualRequests((prev) => [...prev, entry]);
                        setShowManualForm(false);
                      }
                    }
                  ) }),
                  manualRequests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "mt-3 space-y-2",
                      "data-ocid": "books.manual_request.list",
                      children: manualRequests.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          "data-ocid": `books.manual_request.item.${idx + 1}`,
                          className: "flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-card border border-border",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: entry.title }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                                entry.author,
                                entry.edition ? ` · ${entry.edition}` : "",
                                entry.publisher ? ` · ${entry.publisher}` : ""
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "shrink-0 bg-amber-100 text-amber-700 border-amber-200 text-xs", children: "To procure" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => handleRemoveManual(idx),
                                "data-ocid": `books.manual_request.delete_button.${idx + 1}`,
                                className: "p-1 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-smooth",
                                "aria-label": `Remove ${entry.title}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                              }
                            )
                          ]
                        },
                        `manual-${entry.title}-${idx}`
                      ))
                    }
                  ),
                  !showManualForm && manualRequests.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    EmptyState,
                    {
                      icon: BookOpen,
                      title: "No manual requests yet",
                      description: "Use the form above if you need a book that isn't in our library.",
                      className: "py-6"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky bottom-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl shadow-elevated px-5 py-4 flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: canGenerateChallan ? `${selectedBooks.length + manualRequests.length} book${selectedBooks.length + manualRequests.length !== 1 ? "s" : ""} in request` : "Add at least one book" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: canGenerateChallan ? `${selectedBooks.length} from library · ${manualRequests.length} to procure` : "Search above or add a manual request" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleGenerateChallan,
                  disabled: !canGenerateChallan || createRequest.isPending || createChallan.isPending,
                  className: "gap-2 shrink-0",
                  "data-ocid": "books.generate_challan_button",
                  children: [
                    createRequest.isPending || createChallan.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }),
                    "Generate Challan"
                  ]
                }
              )
            ] }) })
          ] })
        ]
      }
    ) })
  ] });
}
export {
  BooksPage
};
