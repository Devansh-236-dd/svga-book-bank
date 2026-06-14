import { d as createLucideIcon, r as reactExports, o as useComposedRefs, j as jsxRuntimeExports, p as cn, b as useNavigate, k as useSearch, m as motion, B as Button, A as ArrowRight } from "./index-DbU4Zowp.js";
import { A as AdminLayout, U as Users } from "./AdminLayout-DMmV_6Uo.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BmqJMm0B.js";
import { I as Input, L as Label } from "./label-Dv1l0d6R.js";
import { u as usePrevious, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { P as Primitive, a as composeEventHandlers, c as createContextScope } from "./index-FeDSYUEh.js";
import { u as useControllableState } from "./Combination-wTiW6gph.js";
import { u as useSize } from "./index-CFF2REo2.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-DVVIJTKS.js";
import { W as useSearchInventory, X as useGetInventoryLifecycle, M as useGetBookLifecycleFlow, Y as useAddBook, Z as useUpdateBook, _ as useDeleteBook, $ as useGetBooksReturningByDate, a0 as useGetTransferHistory, a1 as useImportBooksFromCsv, a2 as useTransferBook } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { P as Package } from "./package-3TYPrODO.js";
import { C as Clock } from "./clock-Dy5sqgyK.js";
import { S as Search } from "./search-DXu4Gz0t.js";
import { S as SlidersHorizontal, T as Trash2 } from "./trash-2-B0gSzwmJ.js";
import { C as ChevronRight } from "./chevron-right-Dn5WsgP2.js";
import { X } from "./x-DgLcw4kQ.js";
import { a as ChevronDown } from "./chevron-up-E37zpbIo.js";
import { C as CircleCheckBig } from "./circle-check-big-ROzjGNSV.js";
import { D as Download } from "./download-C-KoxhbO.js";
import { U as Upload } from "./upload-DH4Uz6fG.js";
import { T as TriangleAlert } from "./triangle-alert-Cl4poAEi.js";
import "./scroll-area-B9_Yr6v1.js";
import "./index-CrPFl5Rb.js";
import "./index-vSQQxjS-.js";
import "./index-IXOTxK3N.js";
import "./index-CSP2-I4u.js";
import "./index-DC7qXEo5.js";
import "./index-DL0AmOVA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "m12 16 4-4-4-4", key: "1i9zcv" }]
];
const CircleArrowRight = createLucideIcon("circle-arrow-right", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
];
const FileUp = createLucideIcon("file-up", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const CATEGORY_OPTIONS = [
  "All",
  "Science",
  "Commerce",
  "Medical",
  "Engineering",
  "Arts",
  "Mathematics",
  "Language",
  "Other"
];
const AVAILABILITY_OPTIONS = ["All", "Available", "Out of Stock"];
const SORT_OPTIONS = [
  { value: "title-asc", label: "Title A→Z" },
  { value: "title-desc", label: "Title Z→A" },
  { value: "author-asc", label: "Author A→Z" },
  { value: "newest", label: "Newest First" }
];
const CSV_TEMPLATE = "title,author,edition,publisher,totalCopies,availableCopies,category\nPhysics Part 1,H.C. Verma,1st,Bharati Bhawan,10,10,Science\nBusiness Studies,Poonam Gandhi,3rd,VK Publications,5,5,Commerce";
const emptyForm = {
  title: "",
  author: "",
  edition: "",
  publisher: "",
  category: "",
  quantity: "1",
  availableCount: "1"
};
function BookFormDialog({
  open,
  onOpenChange,
  initial,
  onSubmit,
  title,
  submitting
}) {
  const [form, setForm] = reactExports.useState(initial);
  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-lg",
      "data-ocid": "admin.inventory.book_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: title }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: (e) => {
              e.preventDefault();
              onSubmit(form);
            },
            className: "space-y-4 pt-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-title", children: "Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-title",
                      value: form.title,
                      onChange: set("title"),
                      required: true,
                      placeholder: "Book title",
                      "data-ocid": "admin.inventory.title_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-author", children: "Author" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-author",
                      value: form.author,
                      onChange: set("author"),
                      required: true,
                      placeholder: "Author name",
                      "data-ocid": "admin.inventory.author_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-edition", children: "Edition" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-edition",
                      value: form.edition,
                      onChange: set("edition"),
                      required: true,
                      placeholder: "e.g. 3rd",
                      "data-ocid": "admin.inventory.edition_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-publisher", children: "Publisher" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-publisher",
                      value: form.publisher,
                      onChange: set("publisher"),
                      required: true,
                      placeholder: "Publisher",
                      "data-ocid": "admin.inventory.publisher_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-category", children: "Category" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-category",
                      value: form.category,
                      onChange: set("category"),
                      required: true,
                      placeholder: "e.g. Science",
                      "data-ocid": "admin.inventory.category_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-qty", children: "Total Qty" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-qty",
                      type: "number",
                      min: "0",
                      value: form.quantity,
                      onChange: set("quantity"),
                      required: true,
                      "data-ocid": "admin.inventory.quantity_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-avail", children: "Available" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "inv-avail",
                      type: "number",
                      min: "0",
                      value: form.availableCount,
                      onChange: set("availableCount"),
                      required: true,
                      "data-ocid": "admin.inventory.available_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => onOpenChange(false),
                    "data-ocid": "admin.inventory.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: submitting,
                    "data-ocid": "admin.inventory.submit_button",
                    children: submitting ? "Saving…" : "Save Book"
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  ) });
}
function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  isDeleting
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-sm",
      "data-ocid": "admin.inventory.delete_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Delete Book?" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This action cannot be undone. The book will be removed from the inventory." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => onOpenChange(false),
              "data-ocid": "admin.inventory.delete_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "destructive",
              onClick: onConfirm,
              disabled: isDeleting,
              "data-ocid": "admin.inventory.delete_confirm_button",
              children: isDeleting ? "Deleting…" : "Delete"
            }
          )
        ] })
      ]
    }
  ) });
}
function parseCsv(text) {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return { rows: [], error: "CSV has no data rows" };
  const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const required = [
    "title",
    "author",
    "edition",
    "publisher",
    "totalcopies",
    "availablecopies",
    "category"
  ];
  for (const r of required) {
    if (!header.includes(r)) return { rows: [], error: `Missing column: ${r}` };
  }
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    if (cols.length < header.length) continue;
    const get = (key) => cols[header.indexOf(key)] ?? "";
    rows.push({
      _rowNum: i,
      title: get("title"),
      author: get("author"),
      edition: get("edition"),
      publisher: get("publisher"),
      totalCopies: Number(get("totalcopies")) || 0,
      availableCopies: Number(get("availablecopies")) || 0,
      category: get("category")
    });
  }
  return { rows };
}
function CsvImportModal({
  open,
  onOpenChange
}) {
  const [csvRows, setCsvRows] = reactExports.useState([]);
  const [parseError, setParseError] = reactExports.useState("");
  const [isDragOver, setIsDragOver] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const importMutation = useImportBooksFromCsv();
  const fileRef = reactExports.useRef(null);
  const handleFile = (file) => {
    setResult(null);
    setParseError("");
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const { rows, error } = parseCsv((_a = e.target) == null ? void 0 : _a.result);
      if (error) {
        setParseError(error);
        setCsvRows([]);
      } else {
        setCsvRows(rows);
      }
    };
    reader.readAsText(file);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };
  const handleFileInput = (e) => {
    var _a;
    const f = (_a = e.target.files) == null ? void 0 : _a[0];
    if (f) handleFile(f);
  };
  const handleImport = async () => {
    try {
      const rows = csvRows.map(
        ({ _rowNum: _r, ...rest }) => rest
      );
      const res = await importMutation.mutateAsync(rows);
      setResult(res);
      setCsvRows([]);
      ue.success(
        `Import complete: ${Number(res.inserted)} inserted, ${Number(res.skipped)} skipped`
      );
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Import failed");
    }
  };
  const downloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "svga_books_template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const reset = () => {
    setCsvRows([]);
    setParseError("");
    setResult(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) reset();
        onOpenChange(v);
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        DialogContent,
        {
          className: "sm:max-w-2xl max-h-[85vh] overflow-y-auto",
          "data-ocid": "admin.inventory.csv_dialog",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Import Books from CSV" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5 text-primary border-primary/40",
                  onClick: downloadTemplate,
                  "data-ocid": "admin.inventory.csv_template_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                    " Download CSV Template"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: `w-full border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${isDragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-sky-50/40"}`,
                  onDragOver: (e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  },
                  onDragLeave: () => setIsDragOver(false),
                  onDrop: handleDrop,
                  onClick: () => {
                    var _a;
                    return (_a = fileRef.current) == null ? void 0 : _a.click();
                  },
                  onKeyDown: (e) => {
                    var _a;
                    return e.key === "Enter" && ((_a = fileRef.current) == null ? void 0 : _a.click());
                  },
                  "data-ocid": "admin.inventory.csv_dropzone",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-8 w-8 mx-auto mb-2 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Drag & drop a CSV file here" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "or click to browse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        ref: fileRef,
                        type: "file",
                        accept: ".csv,text/csv",
                        className: "hidden",
                        onChange: handleFileInput,
                        "data-ocid": "admin.inventory.csv_file_input"
                      }
                    )
                  ]
                }
              ),
              parseError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-destructive flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4" }),
                " ",
                parseError
              ] }),
              csvRows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                    "Preview — ",
                    csvRows.length,
                    " rows"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 text-xs",
                      onClick: reset,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3 mr-1" }),
                        " Clear"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border rounded-lg overflow-x-auto max-h-52", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-blue-50 sticky top-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
                    "#",
                    "Title",
                    "Author",
                    "Edition",
                    "Publisher",
                    "Category",
                    "Total",
                    "Avail"
                  ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "text-left px-3 py-2 font-medium text-foreground whitespace-nowrap",
                      children: h
                    },
                    h
                  )) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: csvRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row._rowNum }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 max-w-[140px] truncate font-medium", children: row.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.author }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.edition }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.publisher }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: row.category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: String(row.totalCopies) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-mono", children: String(row.availableCopies) })
                  ] }, row._rowNum)) })
                ] }) })
              ] }),
              result && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-emerald-800", children: "Import Complete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Processed:" }),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-emerald-700", children: Number(result.inserted) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Skipped:" }),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-amber-600", children: Number(result.skipped) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Errors:" }),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-red-600", children: result.errors.length })
                  ] })
                ] }),
                result.errors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1", children: result.errors.map((err) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-700", children: [
                  "• ",
                  err
                ] }, err)) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => {
                    reset();
                    onOpenChange(false);
                  },
                  "data-ocid": "admin.inventory.csv_cancel_button",
                  children: "Close"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  disabled: csvRows.length === 0 || importMutation.isPending,
                  onClick: handleImport,
                  "data-ocid": "admin.inventory.csv_import_button",
                  children: importMutation.isPending ? "Importing…" : `Import ${csvRows.length} Books`
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function TransferModal({
  open,
  onOpenChange,
  entry
}) {
  var _a;
  const transfer = useTransferBook();
  const [notes, setNotes] = reactExports.useState("");
  if (!entry) return null;
  const hasNext = !!entry.nextReservedStudent;
  const handleTransfer = async () => {
    if (!hasNext) return;
    try {
      await transfer.mutateAsync({
        fromStudentId: entry.studentId,
        toStudentId: entry.nextReservedStudent.studentId,
        bookId: entry.bookId,
        adminNotes: notes || void 0
      });
      ue.success("Book transferred successfully");
      onOpenChange(false);
      setNotes("");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Transfer failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-md",
      "data-ocid": "admin.inventory.transfer_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5 text-primary" }),
          " Transfer Book"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-sky-50 rounded-xl p-4 border border-sky-100 space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Book:" }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: entry.bookTitle })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-white rounded-lg border border-border p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "From" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: entry.studentName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-white rounded-lg border border-emerald-200 p-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "To" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: ((_a = entry.nextReservedStudent) == null ? void 0 : _a.studentName) ?? "—" })
              ] })
            ] })
          ] }),
          !hasNext && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3", children: "No waiting student for this book. Transfer not available." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "transfer-notes", children: "Admin Notes (optional)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "transfer-notes",
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                placeholder: "e.g. Book condition note",
                "data-ocid": "admin.inventory.transfer_notes_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: () => onOpenChange(false),
              "data-ocid": "admin.inventory.transfer_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              disabled: !hasNext || transfer.isPending,
              onClick: handleTransfer,
              "data-ocid": "admin.inventory.transfer_confirm_button",
              children: transfer.isPending ? "Transferring…" : "Confirm Transfer"
            }
          )
        ] })
      ]
    }
  ) });
}
function LifecycleCard({ item }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const isAvail = item.availableCount > 0;
  const isOverdue = item.currentHolders.some(
    (h) => new Date(h.expectedReturnDate) < /* @__PURE__ */ new Date()
  );
  const statusColor = isAvail ? "border-l-emerald-400 bg-emerald-50/30" : isOverdue ? "border-l-red-400 bg-red-50/30" : "border-l-amber-400 bg-amber-50/30";
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `border border-border rounded-xl overflow-hidden border-l-4 ${statusColor}`,
      "data-ocid": "admin.inventory.lifecycle_card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between p-4 text-left hover:bg-black/[0.02] transition-colors",
            onClick: () => setExpanded((v) => !v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `mt-0.5 h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${isAvail ? "bg-emerald-100 text-emerald-700" : isOverdue ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm truncate", children: item.bookTitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    item.author,
                    " · ",
                    item.edition
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0 ml-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Avail / Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: `text-sm font-bold ${isAvail ? "text-emerald-700" : "text-red-700"}`,
                      children: [
                        item.availableCount,
                        " / ",
                        item.totalQuantity
                      ]
                    }
                  )
                ] }),
                item.waitingQueue.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "bg-amber-50 text-amber-700 border-amber-200 text-xs",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3 mr-1" }),
                      item.waitingQueue.length,
                      " waiting"
                    ]
                  }
                ),
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
              ] })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border px-4 pb-4 pt-3 space-y-4 bg-white/60", children: [
          item.currentHolders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Current Holders" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: item.currentHolders.map((h) => {
              const overdue = new Date(h.expectedReturnDate) < /* @__PURE__ */ new Date();
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center justify-between text-sm px-3 py-2 rounded-lg border ${overdue ? "bg-red-50 border-red-200" : "bg-sky-50 border-sky-100"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: h.studentName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        "Issued: ",
                        fmtDate(h.issueDate)
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `text-xs font-semibold ${overdue ? "text-red-600" : "text-amber-600"}`,
                          children: overdue ? "! Overdue" : "Return by:"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: fmtDate(h.expectedReturnDate) })
                    ] })
                  ]
                },
                h.studentId
              );
            }) })
          ] }),
          item.waitingQueue.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Waiting Queue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: item.waitingQueue.map((w, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-amber-50 border border-amber-100",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-5 w-5 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center shrink-0", children: idx + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: w.studentName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
                    "Reserved: ",
                    fmtDate(w.reservationDate)
                  ] })
                ]
              },
              w.studentId
            )) })
          ] }),
          item.currentHolders.length === 0 && item.waitingQueue.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-emerald-500" }),
            " All copies available — no active holders or waiting queue."
          ] })
        ] })
      ]
    }
  );
}
function BooksReturningSoon({
  onTransfer
}) {
  const { data: entries, isLoading } = useGetBooksReturningByDate(14);
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  const urgencyClass = (days) => {
    if (days < 0) return "border-l-red-500 bg-red-50/60";
    if (days <= 2) return "border-l-red-400 bg-red-50/40";
    if (days <= 5) return "border-l-amber-400 bg-amber-50/40";
    return "border-l-green-400 bg-green-50/30";
  };
  const urgencyBadge = (days) => {
    if (days < 0)
      return { text: "Overdue", cls: "bg-red-100 text-red-700 border-red-200" };
    if (days <= 2)
      return {
        text: `Due in ${days}d`,
        cls: "bg-red-100 text-red-700 border-red-200"
      };
    if (days <= 5)
      return {
        text: `Due in ${days}d`,
        cls: "bg-amber-100 text-amber-700 border-amber-200"
      };
    return {
      text: `${days}d left`,
      cls: "bg-green-100 text-green-700 border-green-200"
    };
  };
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) });
  if (!entries || entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-8 text-center",
        "data-ocid": "admin.inventory.returning_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-8 w-8 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No books returning in the next 14 days." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [...entries].sort((a, b) => a.daysUntilReturn - b.daysUntilReturn).map((entry, i) => {
    const badge = urgencyBadge(entry.daysUntilReturn);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `border border-border border-l-4 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3 ${urgencyClass(entry.daysUntilReturn)}`,
        "data-ocid": `admin.inventory.returning_item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: entry.bookTitle }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-semibold px-2 py-0.5 rounded-full border ${badge.cls}`,
                  children: badge.text
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Held by:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: entry.studentName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Return: ",
                fmtDate(entry.returnDate)
              ] }),
              entry.nextReservedStudent && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-700", children: [
                "→ Next:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: entry.nextReservedStudent.studentName })
              ] })
            ] })
          ] }),
          entry.nextReservedStudent && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "gap-1.5 shrink-0 border-primary/40 text-primary hover:bg-primary/5",
              onClick: () => onTransfer(entry),
              "data-ocid": `admin.inventory.transfer_button.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" }),
                " Transfer to Next"
              ]
            }
          )
        ]
      },
      `${entry.requestId}-${i}`
    );
  }) });
}
function TransferHistory() {
  const { data: transfers, isLoading } = useGetTransferHistory();
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) });
  if (!transfers || transfers.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-2 py-8 text-center",
        "data-ocid": "admin.inventory.transfers_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-8 w-8 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No book transfers recorded yet." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[560px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-blue-50 border-b border-border", children: ["Date", "Book ID", "From Student", "To Student", "Notes"].map(
      (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "text-left px-4 py-3 font-semibold text-foreground whitespace-nowrap",
          children: h
        },
        h
      )
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: transfers.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "border-b border-border last:border-0 hover:bg-sky-50/30",
        "data-ocid": `admin.inventory.transfer_history.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground whitespace-nowrap", children: fmtDate(t.transferDate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: [
            t.bookId.slice(0, 12),
            "…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-medium", children: [
            t.fromStudentId.slice(0, 12),
            "…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-medium text-emerald-700", children: [
            t.toStudentId.slice(0, 12),
            "…"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs italic", children: t.adminNotes ?? "—" })
        ]
      },
      t.id
    )) })
  ] }) });
}
function FilterTag({
  label,
  onRemove,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-sky-100 text-sky-800 border border-sky-200",
      "data-ocid": ocid,
      children: [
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
      ]
    }
  );
}
function InventoryPage() {
  const navigate = useNavigate({ from: "/admin/inventory" });
  const searchParams = useSearch({ from: "/admin/inventory" });
  const search = searchParams.search ?? "";
  const categoryFilter = searchParams.category ?? "All";
  const availabilityFilter = searchParams.availability ?? "All";
  const editionFilter = searchParams.edition ?? "All";
  const sortBy = searchParams.sort ?? "title-asc";
  const [searchInput, setSearchInput] = reactExports.useState(search);
  const debounceRef = reactExports.useRef(null);
  const handleSearchChange = reactExports.useCallback(
    (value) => {
      setSearchInput(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        navigate({
          to: "/admin/inventory",
          search: (prev) => ({ ...prev, search: value })
        });
      }, 300);
    },
    [navigate]
  );
  const setFilter = reactExports.useCallback(
    (key, value) => {
      navigate({
        to: "/admin/inventory",
        search: (prev) => ({ ...prev, [key]: value })
      });
    },
    [navigate]
  );
  const clearAllFilters = reactExports.useCallback(() => {
    setSearchInput("");
    navigate({
      to: "/admin/inventory",
      search: () => ({
        search: "",
        category: "All",
        availability: "All",
        edition: "All",
        sort: "title-asc"
      })
    });
  }, [navigate]);
  const { data: books, isLoading } = useSearchInventory(
    search,
    categoryFilter !== "All" ? categoryFilter : null,
    availabilityFilter !== "All" ? availabilityFilter : null,
    editionFilter !== "All" ? editionFilter : null,
    sortBy
  );
  const { data: allBooks } = useSearchInventory("", null, null, null, null);
  const { data: lifecycle, isLoading: lifecycleLoading } = useGetInventoryLifecycle();
  const { data: bookFlow, isLoading: bookFlowLoading } = useGetBookLifecycleFlow();
  const uniqueEditions = reactExports.useMemo(() => {
    if (!allBooks) return [];
    return [
      ...new Set(
        allBooks.map((b) => b.edition).filter((e) => !!e)
      )
    ].sort();
  }, [allBooks]);
  const uniqueCategories = reactExports.useMemo(() => {
    if (!allBooks) return CATEGORY_OPTIONS.slice(1);
    const cats = [
      ...new Set(allBooks.map((b) => b.category).filter(Boolean))
    ].sort();
    return cats.length > 0 ? cats : CATEGORY_OPTIONS.slice(1);
  }, [allBooks]);
  const addBook = useAddBook();
  const updateBook = useUpdateBook();
  const deleteBook = useDeleteBook();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [csvOpen, setCsvOpen] = reactExports.useState(false);
  const [editBook, setEditBook] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const [transferEntry, setTransferEntry] = reactExports.useState(
    null
  );
  const [transferOpen, setTransferOpen] = reactExports.useState(false);
  const [inventoryTab, setInventoryTab] = reactExports.useState("books");
  const filtered = reactExports.useMemo(() => books ?? [], [books]);
  const activeFilters = reactExports.useMemo(() => {
    const tags = [];
    if (search) tags.push({ key: "search", label: `Search: "${search}"` });
    if (categoryFilter !== "All")
      tags.push({ key: "category", label: `Category: ${categoryFilter}` });
    if (availabilityFilter !== "All")
      tags.push({
        key: "availability",
        label: `Availability: ${availabilityFilter}`
      });
    if (editionFilter !== "All")
      tags.push({ key: "edition", label: `Edition: ${editionFilter}` });
    if (sortBy !== "title-asc") {
      const s = SORT_OPTIONS.find((o) => o.value === sortBy);
      if (s) tags.push({ key: "sort", label: `Sort: ${s.label}` });
    }
    return tags;
  }, [search, categoryFilter, availabilityFilter, editionFilter, sortBy]);
  const handleAdd = async (data) => {
    try {
      await addBook.mutateAsync({
        title: data.title,
        author: data.author,
        edition: data.edition,
        publisher: data.publisher,
        category: data.category,
        quantity: Number(data.quantity)
      });
      ue.success("Book added successfully");
      setAddOpen(false);
    } catch {
      ue.error("Failed to add book");
    }
  };
  const handleEdit = async (data) => {
    if (!editBook) return;
    try {
      await updateBook.mutateAsync({
        bookId: editBook.bookId ?? editBook._id,
        title: data.title,
        author: data.author,
        edition: data.edition,
        publisher: data.publisher,
        category: data.category,
        quantity: Number(data.quantity),
        availableCount: Number(data.availableCount)
      });
      ue.success("Book updated");
      setEditBook(null);
    } catch {
      ue.error("Failed to update book");
    }
  };
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteBook.mutateAsync(deleteId);
      ue.success("Book deleted");
      setDeleteId(null);
    } catch {
      ue.error("Failed to delete book");
    }
  };
  const editForm = editBook ? {
    title: editBook.title,
    author: editBook.author,
    edition: editBook.edition ?? "",
    publisher: editBook.publisher ?? "",
    category: editBook.category,
    quantity: String(editBook.quantity),
    availableCount: String(
      editBook.availableCount ?? editBook.availableQuantity ?? 0
    )
  } : emptyForm;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Book Inventory" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 inline-block" }) : `${filtered.length} book${filtered.length !== 1 ? "s" : ""} found` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "gap-2",
                  onClick: () => setCsvOpen(true),
                  "data-ocid": "admin.inventory.import_csv_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { className: "h-4 w-4" }),
                    " Import CSV"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: () => setAddOpen(true),
                  className: "gap-2",
                  "data-ocid": "admin.inventory.add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                    " Add Book"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: inventoryTab, onValueChange: setInventoryTab, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full sm:w-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "books",
                  className: "gap-1.5",
                  "data-ocid": "admin.inventory.books_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4" }),
                    " Books"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "lifecycle",
                  className: "gap-1.5",
                  "data-ocid": "admin.inventory.lifecycle_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
                    " Lifecycle"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "returning",
                  className: "gap-1.5",
                  "data-ocid": "admin.inventory.returning_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
                    " Returning Soon"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "transfers",
                  className: "gap-1.5",
                  "data-ocid": "admin.inventory.transfers_tab",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-4 w-4" }),
                    " Transfer History"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "books", className: "space-y-4 mt-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "Search by title, author, category…",
                      className: "pl-9",
                      value: searchInput,
                      onChange: (e) => handleSearchChange(e.target.value),
                      "data-ocid": "admin.inventory.search_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: `gap-2 ${showFilters || activeFilters.length > 0 ? "border-sky-400 text-sky-700 bg-sky-50" : ""}`,
                    onClick: () => setShowFilters((v) => !v),
                    "data-ocid": "admin.inventory.filter_toggle",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4" }),
                      " Filters",
                      activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 bg-sky-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center", children: activeFilters.length })
                    ]
                  }
                )
              ] }),
              showFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-sky-50/60 border border-sky-200 rounded-xl p-4 space-y-4",
                  "data-ocid": "admin.inventory.filter_panel",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-semibold text-sky-800", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4" }),
                        "Advanced Filters"
                      ] }),
                      activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: clearAllFilters,
                          className: "text-xs text-sky-600 hover:text-sky-800 underline transition-colors",
                          "data-ocid": "admin.inventory.clear_all_filters",
                          children: "Clear all"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Category" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: categoryFilter,
                            onValueChange: (v) => setFilter("category", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-sm",
                                  "data-ocid": "admin.inventory.category_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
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
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Edition" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: editionFilter,
                            onValueChange: (v) => setFilter("edition", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-sm",
                                  "data-ocid": "admin.inventory.edition_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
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
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Availability" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: availabilityFilter,
                            onValueChange: (v) => setFilter("availability", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-sm",
                                  "data-ocid": "admin.inventory.availability_filter",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: AVAILABILITY_OPTIONS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a, children: a }, a)) })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Sort by" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Select,
                          {
                            value: sortBy,
                            onValueChange: (v) => setFilter("sort", v),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                SelectTrigger,
                                {
                                  className: "h-8 text-sm",
                                  "data-ocid": "admin.inventory.sort_select",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o.value, children: o.label }, o.value)) })
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 pt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          id: "available-only",
                          checked: availabilityFilter === "Available",
                          onCheckedChange: (checked) => setFilter("availability", checked ? "Available" : "All"),
                          "data-ocid": "admin.inventory.available_only_toggle"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "available-only",
                          className: "text-sm cursor-pointer",
                          children: "Available books only"
                        }
                      )
                    ] })
                  ]
                }
              ),
              activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-wrap gap-2 items-center",
                  "data-ocid": "admin.inventory.active_filters",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Active filters:" }),
                    activeFilters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FilterTag,
                      {
                        label: f.label,
                        ocid: `admin.inventory.filter_tag.${f.key}`,
                        onRemove: () => {
                          if (f.key === "search") {
                            setSearchInput("");
                            setFilter("search", "");
                          } else if (f.key === "sort") {
                            setFilter("sort", "title-asc");
                          } else {
                            setFilter(f.key, "All");
                          }
                        }
                      },
                      f.key
                    )),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: clearAllFilters,
                        className: "text-xs text-muted-foreground hover:text-foreground underline transition-colors",
                        "data-ocid": "admin.inventory.clear_all_tags",
                        children: "Clear all"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-blue-50 border-b border-border", children: [
                  "Title",
                  "Author",
                  "Edition",
                  "Publisher",
                  "Category",
                  "Qty",
                  "Available",
                  "Actions"
                ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "text-left px-4 py-3 font-semibold text-foreground whitespace-nowrap",
                    children: h
                  },
                  h
                )) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [1, 2, 3, 4, 5, 6, 7, 8].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)) }, i)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 8,
                    className: "px-4 py-14 text-center",
                    "data-ocid": "admin.inventory.empty_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-8 w-8 text-muted-foreground/40" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No books found" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: activeFilters.length > 0 ? "No books match your filters." : "No books in inventory yet." }),
                      activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: clearAllFilters,
                          className: "mt-1 text-xs text-primary hover:underline",
                          children: "Clear all filters"
                        }
                      )
                    ] })
                  }
                ) }) : filtered.map((book, i) => {
                  const isLowStock = Number(book.availableCount) < 2 && Number(book.availableCount) >= 0;
                  const isOutOfStock = Number(book.availableCount) === 0;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border last:border-0 hover:bg-sky-50/30 transition-colors",
                      "data-ocid": `admin.inventory.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: "px-4 py-3 font-medium max-w-[180px]",
                            title: book.title,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: book.title }),
                              isLowStock && !isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Badge,
                                {
                                  variant: "outline",
                                  className: "text-amber-700 border-amber-300 bg-amber-50 whitespace-nowrap text-[10px] px-1.5",
                                  children: "Low"
                                }
                              ),
                              isOutOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Badge,
                                {
                                  variant: "outline",
                                  className: "text-red-700 border-red-300 bg-red-50 whitespace-nowrap text-[10px] px-1.5",
                                  children: "Out"
                                }
                              )
                            ] })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: book.author }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: book.edition }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: book.publisher }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full text-xs bg-sky-100 text-sky-700 border border-sky-200", children: book.category }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: String(book.quantity) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: isOutOfStock ? "text-red-600 font-semibold" : isLowStock ? "text-amber-600 font-semibold" : "text-emerald-600",
                            children: String(book.availableCount)
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              variant: "ghost",
                              size: "icon",
                              className: "h-7 w-7 text-muted-foreground hover:text-primary",
                              onClick: () => setEditBook(book),
                              "data-ocid": `admin.inventory.edit_button.${i + 1}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "h-3.5 w-3.5" })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              variant: "ghost",
                              size: "icon",
                              className: "h-7 w-7 text-muted-foreground hover:text-destructive",
                              onClick: () => setDeleteId(book.bookId ?? book._id),
                              "data-ocid": `admin.inventory.delete_button.${i + 1}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                            }
                          )
                        ] }) })
                      ]
                    },
                    book.bookId ?? book._id
                  );
                }) })
              ] }) }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "lifecycle", className: "mt-4 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm",
                  "data-ocid": "admin.inventory.transfer_flow.section",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border bg-sky-50/60 flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-display font-semibold text-foreground flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleArrowRight, { className: "h-4 w-4 text-primary" }),
                        " Book Transfer Flow"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                        (bookFlow == null ? void 0 : bookFlow.length) ?? 0,
                        " active"
                      ] })
                    ] }),
                    bookFlowLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : !bookFlow || bookFlow.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm text-muted-foreground text-center py-6",
                        "data-ocid": "admin.inventory.transfer_flow.empty_state",
                        children: "No active book assignments."
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[560px]", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/30 border-b border-border", children: [
                        "Book Title",
                        "Currently With",
                        "Return Date",
                        "Next Reserved Student"
                      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          className: "text-left px-4 py-2.5 font-semibold text-foreground whitespace-nowrap text-xs",
                          children: h
                        },
                        h
                      )) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: bookFlow.map((item, i) => {
                        var _a;
                        const returnIso = (_a = item.currentHolder) == null ? void 0 : _a.returnDate;
                        const days = returnIso ? Math.round(
                          (new Date(returnIso).getTime() - Date.now()) / 864e5
                        ) : null;
                        const dateCls = days === null ? "" : days < 0 ? "text-red-600 font-semibold" : days <= 2 ? "text-red-500 font-semibold" : days <= 5 ? "text-amber-600" : "text-emerald-600";
                        const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        }) : "—";
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "tr",
                          {
                            className: "border-b border-border last:border-0 hover:bg-sky-50/20 transition-colors",
                            "data-ocid": `admin.inventory.transfer_flow.item.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "line-clamp-1", children: item.bookTitle }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: item.currentHolder ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-foreground", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5 text-sky-500 shrink-0" }),
                                item.currentHolder.name
                              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Available" }) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-4 py-3 ${dateCls}`, children: fmtDate(returnIso) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: item.nextReservedStudent ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-amber-700", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 shrink-0" }),
                                item.nextReservedStudent.name
                              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "None" }) })
                            ]
                          },
                          item.bookId
                        );
                      }) })
                    ] }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-foreground", children: "Inventory Lifecycle" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Per-book holder tracking, waiting queues, and procurement requests." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                  (lifecycle == null ? void 0 : lifecycle.length) ?? 0,
                  " books tracked"
                ] })
              ] }),
              lifecycleLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) }) : !lifecycle || lifecycle.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center gap-2 py-12 text-center",
                  "data-ocid": "admin.inventory.lifecycle_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-10 w-10 text-muted-foreground/40" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No lifecycle data yet." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Books with active holders or waiting queues will appear here." })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: lifecycle.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(LifecycleCard, { item }, item.bookId)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "returning", className: "mt-4 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-foreground", children: "Books Returning Soon" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: 'Sorted by nearest return date. Use "Transfer to Next" to assign to the waiting student.' })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 text-center", children: [
                {
                  label: "Overdue / ≤2 days",
                  color: "bg-red-50 border-red-200 text-red-700"
                },
                {
                  label: "≤5 days",
                  color: "bg-amber-50 border-amber-200 text-amber-700"
                },
                {
                  label: ">5 days",
                  color: "bg-green-50 border-green-200 text-green-700"
                }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `rounded-xl border p-3 text-xs font-semibold ${item.color}`,
                  children: item.label
                },
                item.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                BooksReturningSoon,
                {
                  onTransfer: (entry) => {
                    setTransferEntry(entry);
                    setTransferOpen(true);
                  }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "transfers", className: "mt-4 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-foreground", children: "Transfer History" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "All book transfers between students recorded by admins." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TransferHistory, {}) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookFormDialog,
      {
        open: addOpen,
        onOpenChange: setAddOpen,
        initial: emptyForm,
        onSubmit: handleAdd,
        title: "Add New Book",
        submitting: addBook.isPending
      }
    ),
    editBook && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookFormDialog,
      {
        open: !!editBook,
        onOpenChange: (v) => !v && setEditBook(null),
        initial: editForm,
        onSubmit: handleEdit,
        title: "Edit Book",
        submitting: updateBook.isPending
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirmDialog,
      {
        open: !!deleteId,
        onOpenChange: (v) => !v && setDeleteId(null),
        onConfirm: handleDelete,
        isDeleting: deleteBook.isPending
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CsvImportModal, { open: csvOpen, onOpenChange: setCsvOpen }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TransferModal,
      {
        open: transferOpen,
        onOpenChange: (v) => {
          setTransferOpen(v);
          if (!v) setTransferEntry(null);
        },
        entry: transferEntry
      }
    )
  ] });
}
export {
  InventoryPage
};
