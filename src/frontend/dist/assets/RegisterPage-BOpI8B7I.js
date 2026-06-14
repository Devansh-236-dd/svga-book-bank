import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, C as CircleCheck, Z as Zap, e as useStudentAuth, b as useNavigate, h as useAnonActor, f as Shield, B as Button, A as ArrowRight, c as BrandingFooter, S as SVGALogo } from "./index-DbU4Zowp.js";
import { A as AnimatePresence } from "./index-FeDSYUEh.js";
import { X } from "./x-DgLcw4kQ.js";
import { S as Smartphone } from "./smartphone-Dmxc1GJe.js";
import { C as CreditCard } from "./credit-card-Io6YVLT6.js";
import { S as StepIndicator } from "./StepIndicator-DNoOfj0Z.js";
import { B as Badge } from "./badge-DTe9-d4r.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent } from "./card-DullitgT.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { e as useStudentSignupAndPay } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { M as Mail } from "./mail-C1OZAbK0.js";
import { L as Lock } from "./lock-CEy-c8NJ.js";
import { C as Camera } from "./camera-DEWaLSyv.js";
import { U as Upload } from "./upload-DH4Uz6fG.js";
import { A as ArrowLeft } from "./arrow-left-cZFZ4qac.js";
import { I as IndianRupee } from "./indian-rupee-CxfQFA8R.js";
import "./index-DC7qXEo5.js";
import "./index-IXOTxK3N.js";
import "./index-CFF2REo2.js";
import "./index-vSQQxjS-.js";
import "./Combination-wTiW6gph.js";
import "./chevron-up-E37zpbIo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
];
const CircleUser = createLucideIcon("circle-user", __iconNode);
function PaymentModal({
  isOpen,
  onClose,
  onSuccess,
  amount,
  studentName
}) {
  const [tab, setTab] = reactExports.useState("upi");
  const [upiId, setUpiId] = reactExports.useState("demo@razorpay");
  const [card, setCard] = reactExports.useState({
    number: "4242 4242 4242 4242",
    expiry: "12/28",
    cvv: "123",
    name: ""
  });
  const [processing, setProcessing] = reactExports.useState(false);
  const [succeeded, setSucceeded] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isOpen) {
      setTab("upi");
      setProcessing(false);
      setSucceeded(false);
    }
  }, [isOpen]);
  reactExports.useEffect(() => {
    if (succeeded) {
      const t = setTimeout(() => onSuccess(), 1500);
      return () => clearTimeout(t);
    }
  }, [succeeded, onSuccess]);
  const handlePay = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1400));
    setProcessing(false);
    setSucceeded(true);
  };
  if (!isOpen) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm",
        onClick: !succeeded ? onClose : void 0
      },
      "overlay"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.92, y: 24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.94, y: 16 },
        transition: { type: "spring", stiffness: 340, damping: 30 },
        className: "fixed inset-0 z-50 flex items-center justify-center px-4",
        "aria-modal": "true",
        "aria-label": "Complete Payment",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border overflow-hidden",
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: succeeded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                className: "flex flex-col items-center justify-center py-14 px-8 text-center",
                "data-ocid": "payment_modal.success_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { scale: 0, rotate: -20 },
                      animate: { scale: 1, rotate: 0 },
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                        delay: 0.05
                      },
                      className: "mb-5",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-20 w-20 text-emerald-500" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.h2,
                    {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.2 },
                      className: "text-2xl font-display font-bold text-foreground mb-2",
                      children: "Payment Successful!"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.p,
                    {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.3 },
                      className: "text-muted-foreground text-sm",
                      children: [
                        "₹",
                        amount,
                        " paid for SVGA Book Bank Membership"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, scaleX: 0 },
                      animate: { opacity: 1, scaleX: 1 },
                      transition: { delay: 0.45 },
                      className: "mt-6 h-1 w-32 rounded-full bg-emerald-400"
                    }
                  )
                ]
              },
              "success"
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border bg-gradient-to-r from-[#0f172a] to-[#1e3a5f]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-md bg-[#528ff5] flex items-center justify-center text-white font-bold text-sm select-none", children: "R" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold text-sm tracking-wide", children: "Complete Payment" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "text-white/60 hover:text-white transition-colors rounded-full p-1",
                        "aria-label": "Close payment modal",
                        "data-ocid": "payment_modal.close_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pt-5 pb-3 border-b border-border bg-[#f8fbff]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-0.5", children: [
                        "Paying for:",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: studentName || "Student" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "SVGA Book Bank Membership" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-display font-bold text-foreground", children: [
                        "₹",
                        amount
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600 font-medium", children: "Refundable deposit" })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border", children: [
                    { id: "upi", label: "UPI", icon: Smartphone },
                    {
                      id: "card",
                      label: "Card",
                      icon: CreditCard
                    },
                    {
                      id: "netbanking",
                      label: "Net Banking",
                      icon: Zap
                    }
                  ].map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setTab(id),
                      className: `flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold transition-colors relative ${tab === id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
                      "data-ocid": `payment_modal.${id}_tab`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
                        label,
                        tab === id && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            layoutId: "tab-indicator",
                            className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                          }
                        )
                      ]
                    },
                    id
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-5 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
                    tab === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: -8 },
                        animate: { opacity: 1, x: 0 },
                        exit: { opacity: 0, x: 8 },
                        className: "space-y-4",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-40 h-40 rounded-xl overflow-hidden border-2 border-dashed border-[#bae6fd] bg-[#f0f9ff] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrPlaceholder, {}) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Scan with any UPI app to pay" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-full border-t border-border" }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 bg-card text-muted-foreground", children: "or enter UPI ID" }) })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              value: upiId,
                              onChange: (e) => setUpiId(e.target.value),
                              className: "flex-1 h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                              placeholder: "yourname@upi",
                              "data-ocid": "payment_modal.upi_input"
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handlePay,
                              disabled: processing,
                              className: "w-full h-11 rounded-xl bg-[#528ff5] hover:bg-[#3b7de8] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70",
                              "data-ocid": "payment_modal.upi_pay_button",
                              children: processing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" }),
                                "Verifying..."
                              ] }) : `Verify & Pay ₹${amount}`
                            }
                          )
                        ]
                      },
                      "upi"
                    ),
                    tab === "card" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: -8 },
                        animate: { opacity: 1, x: 0 },
                        exit: { opacity: 0, x: 8 },
                        className: "space-y-3",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "label",
                              {
                                htmlFor: "card-number",
                                className: "text-xs font-medium text-muted-foreground block mb-1",
                                children: "Card Number"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                id: "card-number",
                                value: card.number,
                                onChange: (e) => setCard((c) => ({
                                  ...c,
                                  number: e.target.value
                                })),
                                className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                                placeholder: "4242 4242 4242 4242",
                                "data-ocid": "payment_modal.card_number_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "label",
                                {
                                  htmlFor: "card-expiry",
                                  className: "text-xs font-medium text-muted-foreground block mb-1",
                                  children: "Expiry"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "input",
                                {
                                  id: "card-expiry",
                                  value: card.expiry,
                                  onChange: (e) => setCard((c) => ({
                                    ...c,
                                    expiry: e.target.value
                                  })),
                                  className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                                  placeholder: "MM/YY",
                                  "data-ocid": "payment_modal.card_expiry_input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "label",
                                {
                                  htmlFor: "card-cvv",
                                  className: "text-xs font-medium text-muted-foreground block mb-1",
                                  children: "CVV"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "input",
                                {
                                  id: "card-cvv",
                                  type: "password",
                                  value: card.cvv,
                                  onChange: (e) => setCard((c) => ({
                                    ...c,
                                    cvv: e.target.value
                                  })),
                                  maxLength: 4,
                                  className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                                  placeholder: "•••",
                                  "data-ocid": "payment_modal.card_cvv_input"
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "label",
                              {
                                htmlFor: "card-name",
                                className: "text-xs font-medium text-muted-foreground block mb-1",
                                children: "Cardholder Name"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                id: "card-name",
                                value: card.name,
                                onChange: (e) => setCard((c) => ({
                                  ...c,
                                  name: e.target.value
                                })),
                                className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                                placeholder: "Name on card",
                                "data-ocid": "payment_modal.card_name_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handlePay,
                              disabled: processing,
                              className: "w-full h-11 rounded-xl bg-[#528ff5] hover:bg-[#3b7de8] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70",
                              "data-ocid": "payment_modal.card_pay_button",
                              children: processing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" }),
                                "Processing..."
                              ] }) : `Pay ₹${amount}`
                            }
                          )
                        ]
                      },
                      "card"
                    ),
                    tab === "netbanking" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, x: -8 },
                        animate: { opacity: 1, x: 0 },
                        exit: { opacity: 0, x: 8 },
                        className: "space-y-4",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
                            "SBI",
                            "HDFC",
                            "ICICI",
                            "Axis",
                            "Kotak",
                            "Other"
                          ].map((bank) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handlePay,
                              disabled: processing,
                              className: "h-14 rounded-xl border border-border bg-background hover:bg-secondary/60 hover:border-primary/40 text-xs font-semibold text-foreground transition-all disabled:opacity-60",
                              "data-ocid": `payment_modal.bank_${bank.toLowerCase()}_button`,
                              children: bank
                            },
                            bank
                          )) }),
                          processing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 border-2 border-primary/40 border-t-primary rounded-full animate-spin" }),
                            "Redirecting to bank..."
                          ] })
                        ]
                      },
                      "netbanking"
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4 flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "text-xs text-muted-foreground hover:text-foreground transition-colors",
                        "data-ocid": "payment_modal.cancel_button",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-3 w-3 rounded-full bg-emerald-400" }),
                      "Demo mode — no real charge"
                    ] })
                  ] })
                ]
              },
              "form"
            ) })
          }
        )
      },
      "modal"
    )
  ] }) });
}
function QrPlaceholder() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: "112",
      height: "112",
      viewBox: "0 0 112 112",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "8", width: "28", height: "28", rx: "3", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13", y: "13", width: "18", height: "18", rx: "1.5", fill: "white" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "17", y: "17", width: "10", height: "10", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "76", y: "8", width: "28", height: "28", rx: "3", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "81", y: "13", width: "18", height: "18", rx: "1.5", fill: "white" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "85", y: "17", width: "10", height: "10", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "76", width: "28", height: "28", rx: "3", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13", y: "81", width: "18", height: "18", rx: "1.5", fill: "white" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "17", y: "85", width: "10", height: "10", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "8", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "8", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "8", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "18", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "18", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "28", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "18", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "28", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "28", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "18", y: "62", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "72", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "82", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "98", y: "42", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "82", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "98", y: "52", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "62", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "62", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "72", y: "62", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "88", y: "62", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "62", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "72", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "88", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "98", y: "76", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "86", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "72", y: "86", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "82", y: "86", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "42", y: "96", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "52", y: "96", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "72", y: "96", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "88", y: "96", width: "6", height: "6", rx: "1", fill: "#0f172a" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "98", y: "96", width: "6", height: "6", rx: "1", fill: "#0f172a" })
      ]
    }
  );
}
const SURNAMES = [
  "Bauva",
  "Buricha",
  "Charla",
  "Chhadwa",
  "Chheda",
  "Dagha",
  "Dedhia",
  "Furiya",
  "Gada",
  "Gala",
  "Gindra",
  "Gogri",
  "Karia",
  "Khirani-Gala",
  "Khuthia",
  "Mamania",
  "Mota",
  "Nandu",
  "Nisar",
  "Rambhia",
  "Rita",
  "Satra",
  "Savla",
  "Shah",
  "Vadhan",
  "Visaria",
  "Vora"
];
const VILLAGES = [
  "Adhoi",
  "Bhachau",
  "Bharudia",
  "Gagodar",
  "Ghanithar",
  "Halra",
  "Kakrava",
  "Kharoi",
  "Lakadiya",
  "Manafra",
  "Nandasar",
  "N. Trambo",
  "Rav",
  "Samkhiyari",
  "Shivlakha",
  "Suvai",
  "Thoriyari",
  "Trambo",
  "Vanoi"
];
const EDUCATION_LEVELS = [
  "Secondary (10th)",
  "Higher Secondary (11th/12th)",
  "Junior College (FYJC/SYJC)",
  "Undergraduate (Bachelor's)",
  "Postgraduate (Master's)",
  "Diploma",
  "ITI",
  "Professional Degree",
  "Other"
];
const OCCUPATIONS = [
  "Student",
  "Part-time Job",
  "Freelancer",
  "Business",
  "Service / Employment",
  "Other"
];
const COURSES = [
  "FYJC Science",
  "SYJC Science",
  "FYJC Commerce",
  "SYJC Commerce",
  "FYJC Arts",
  "SYJC Arts",
  "B.Com",
  "B.Sc",
  "BA",
  "BBA",
  "BCA",
  "MBBS",
  "BDS",
  "B.Pharm",
  "Engineering",
  "Diploma",
  "Other"
];
const steps = [
  { id: 1, label: "Personal Details" },
  { id: 2, label: "Profile Photo" },
  { id: 3, label: "Payment" }
];
function RegisterPage() {
  const { isAuthenticated, membershipPaid, loginWithSession } = useStudentAuth();
  const signupMutation = useStudentSignupAndPay();
  const navigate = useNavigate();
  const { actor } = useAnonActor();
  const [isProcessing, setIsProcessing] = reactExports.useState(false);
  reactExports.useEffect(() => {
    var _a, _b;
    if (!isAuthenticated) return;
    const stored = localStorage.getItem("svga_student_session");
    let alreadyPaid = membershipPaid;
    if (!alreadyPaid && stored) {
      try {
        const s = JSON.parse(stored);
        alreadyPaid = ((_a = s.user) == null ? void 0 : _a.membershipStatus) === "PAID" || ((_b = s.user) == null ? void 0 : _b.paymentStatus) === "SUCCESS";
      } catch {
      }
    }
    if (alreadyPaid) {
      navigate({ to: "/student/dashboard" });
    }
  }, [isAuthenticated, membershipPaid, navigate]);
  reactExports.useEffect(() => {
    var _a, _b, _c;
    try {
      const raw = localStorage.getItem("svga_student_session");
      if (raw) {
        const session = JSON.parse(raw);
        const aadhaar = session.aadhaarNumber || ((_a = session.user) == null ? void 0 : _a.aadhaarNumber) || "";
        const mobile = session.phone || ((_b = session.user) == null ? void 0 : _b.phone) || "";
        const emailVal = session.email || ((_c = session.user) == null ? void 0 : _c.email) || "";
        if (aadhaar || mobile || emailVal) {
          setForm((f) => ({
            ...f,
            aadhaarNumber: aadhaar || f.aadhaarNumber,
            phone: mobile || f.phone,
            email: emailVal || f.email
          }));
        }
      }
    } catch {
    }
  }, []);
  const [paymentModalOpen, setPaymentModalOpen] = reactExports.useState(false);
  const [step, setStep] = reactExports.useState(1);
  const [form, setForm] = reactExports.useState({
    email: "",
    firstName: "",
    middleName: "",
    grandFatherName: "",
    surnameChoice: "",
    customSurname: "",
    surname: "",
    officialSurnameIfDifferent: "",
    aadhaarNumber: "",
    phone: "",
    course: "",
    customCourse: "",
    college: "",
    standard: "",
    villageChoice: "",
    customVillage: "",
    birthDate: "",
    parentsContact: "",
    currentResidence: "",
    educationLevel: "",
    educationSpecialization: "",
    occupation: "",
    occupationOther: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [profileFile, setProfileFile] = reactExports.useState(null);
  const [profilePreview, setProfilePreview] = reactExports.useState("");
  const fileInputRef = reactExports.useRef(null);
  const effectiveSurname = form.surnameChoice === "NOT_IN_LIST" ? form.customSurname : form.surnameChoice;
  const effectiveCourse = form.course === "Other" ? form.customCourse : form.course;
  const handleFileChange = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Please select an image file");
      return;
    }
    setProfileFile(file);
    setProfilePreview(URL.createObjectURL(file));
  };
  const fullName = `${form.firstName} ${form.middleName} ${form.grandFatherName} ${effectiveSurname}`.trim();
  const validateStep1 = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Enter a valid email address";
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.middleName.trim()) errs.middleName = "Father's name is required";
    if (!form.grandFatherName.trim())
      errs.grandFatherName = "Grandfather's name is required";
    if (!form.surnameChoice) errs.surnameChoice = "Please select a surname";
    if (form.surnameChoice === "NOT_IN_LIST" && !form.customSurname.trim())
      errs.customSurname = "Surname is required";
    if (!form.aadhaarNumber.trim() || !/^\d{12}$/.test(form.aadhaarNumber.replace(/[- ]/g, "")))
      errs.aadhaarNumber = "Enter a valid 12-digit Aadhaar number";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, "")))
      errs.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.college.trim()) errs.college = "College name is required";
    if (!form.course) errs.course = "Please select your course";
    if (form.course === "Other" && !form.customCourse.trim())
      errs.customCourse = 'Course name is required when "Other" is selected';
    if (!form.standard.trim()) errs.standard = "Standard / Year is required";
    if (!form.birthDate) errs.birthDate = "Birth date is required";
    else {
      const bd = new Date(form.birthDate);
      if (Number.isNaN(bd.getTime())) errs.birthDate = "Enter a valid date";
      else if (bd > /* @__PURE__ */ new Date())
        errs.birthDate = "Birth date cannot be in the future";
    }
    if (!form.parentsContact.trim())
      errs.parentsContact = "Parent's contact number is required";
    else if (!/^[6-9]\d{9}$/.test(form.parentsContact.replace(/\s/g, "")))
      errs.parentsContact = "Enter a valid 10-digit Indian mobile number";
    if (!form.currentResidence.trim())
      errs.currentResidence = "Current residence is required";
    if (!form.educationLevel)
      errs.educationLevel = "Please select education level";
    if (!form.occupation) errs.occupation = "Please select occupation";
    if (form.occupation === "Other" && !form.occupationOther.trim())
      errs.occupationOther = "Please specify your occupation";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };
  const handleStep1Next = () => {
    if (validateStep1()) {
      setForm((f) => ({ ...f, surname: effectiveSurname }));
      setStep(2);
    }
  };
  const handleStep2Next = () => {
    if (!profileFile) {
      ue.error("Please upload a profile photo to continue");
      return;
    }
    setStep(3);
  };
  const handleOpenPayment = () => setPaymentModalOpen(true);
  const handlePaymentSuccess = async () => {
    setPaymentModalOpen(false);
    setIsProcessing(true);
    const resolvedSurname = form.surnameChoice === "NOT_IN_LIST" ? form.customSurname : form.surnameChoice;
    const resolvedCourse = form.course === "Other" ? form.customCourse : form.course;
    const tempUserId = `temp_${Date.now()}`;
    const prebuiltUser = {
      _id: tempUserId,
      name: fullName,
      firstName: form.firstName,
      middleName: form.middleName,
      grandFatherName: form.grandFatherName,
      surname: resolvedSurname,
      email: form.email ?? "",
      aadhaarNumber: form.aadhaarNumber,
      phone: form.phone,
      course: resolvedCourse,
      college: form.college,
      studentId: tempUserId,
      membershipStatus: "PAID",
      paymentStatus: "SUCCESS",
      role: "student",
      issuedBooks: [],
      issuedBooksInfo: [],
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const tempToken = `temp_paid_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    loginWithSession(tempToken, prebuiltUser);
    ue.success("Welcome to SVGA Book Bank!");
    navigate({ to: "/student/dashboard" });
    setIsProcessing(false);
    (async () => {
      try {
        let profileImageUrl = "";
        if (profileFile) {
          profileImageUrl = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = () => resolve("");
            reader.readAsDataURL(profileFile);
          }).catch(() => "");
        }
        const signupPromise = signupMutation.mutateAsync({
          aadhaarNumber: form.aadhaarNumber.replace(/[- ]/g, ""),
          otp: "000000",
          name: fullName,
          email: form.email,
          firstName: form.firstName,
          middleName: form.middleName,
          grandFatherName: form.grandFatherName,
          surname: resolvedSurname,
          birthDate: form.birthDate,
          parentsContact: form.parentsContact,
          nativePlace: form.villageChoice === "Other" ? form.customVillage : form.villageChoice,
          educationLevel: form.educationLevel,
          educationSpecialization: form.educationSpecialization,
          occupation: form.occupation,
          occupationOther: form.occupationOther,
          officialSurname: form.officialSurnameIfDifferent,
          academicYear: form.standard,
          currentLocation: form.currentResidence,
          courseName: resolvedCourse,
          phone: form.phone,
          course: resolvedCourse,
          college: form.college,
          profileImageUrl
        });
        const timeoutPromise = new Promise(
          (_, reject) => setTimeout(() => reject(new Error("timeout")), 8e3)
        );
        const registerRes = await Promise.race([signupPromise, timeoutPromise]);
        const realUser = {
          ...registerRes.user,
          membershipStatus: "PAID",
          paymentStatus: "SUCCESS"
        };
        localStorage.setItem("svga_token", registerRes.token);
        const realSession = {
          token: registerRes.token,
          userId: realUser._id,
          user: realUser,
          expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1e3
        };
        localStorage.setItem(
          "svga_student_session",
          JSON.stringify(realSession)
        );
        localStorage.setItem("svga_user", JSON.stringify(realUser));
        loginWithSession(registerRes.token, realUser);
        if (actor && registerRes.token) {
          actor.recordPayment(registerRes.token, `demo_${Date.now()}`, BigInt(200)).catch(() => {
          });
        }
      } catch {
      }
    })();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-gradient-to-b from-[#e0f2fe] to-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 max-w-2xl mx-auto w-full px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground mb-1", children: "Student Registration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Complete all steps to activate your SVGA Book Bank membership." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { steps, currentStep: step, className: "mb-8" }),
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "border border-border shadow-elevated",
          "data-ocid": "register.step1_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl", children: "Personal Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Fill in your details exactly as they appear on your college ID." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "email", children: [
                  "Email Address ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      type: "email",
                      placeholder: "devansh@example.com",
                      value: form.email,
                      onChange: (e) => setForm((f) => ({ ...f, email: e.target.value.trim() })),
                      className: `pl-9 ${errors.email ? "border-destructive" : ""}`,
                      "data-ocid": "register.email_input"
                    }
                  )
                ] }),
                errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "register.email_input.field_error",
                    children: errors.email
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Used for account notifications, challans, and reminders." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "firstName", children: [
                    "First Name ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "firstName",
                      placeholder: "Devansh",
                      value: form.firstName,
                      onChange: (e) => setForm((f) => ({ ...f, firstName: e.target.value })),
                      className: errors.firstName ? "border-destructive" : "",
                      "data-ocid": "register.first_name_input"
                    }
                  ),
                  errors.firstName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.first_name_input.field_error",
                      children: errors.firstName
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "middleName", children: [
                    "Father's Name ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "middleName",
                      placeholder: "Rajesh",
                      value: form.middleName,
                      onChange: (e) => setForm((f) => ({ ...f, middleName: e.target.value })),
                      className: errors.middleName ? "border-destructive" : "",
                      "data-ocid": "register.middle_name_input"
                    }
                  ),
                  errors.middleName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.middle_name_input.field_error",
                      children: errors.middleName
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "grandFatherName", children: [
                    "Grandfather's Name",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "grandFatherName",
                      placeholder: "Harish",
                      value: form.grandFatherName,
                      onChange: (e) => setForm((f) => ({
                        ...f,
                        grandFatherName: e.target.value
                      })),
                      className: errors.grandFatherName ? "border-destructive" : "",
                      "data-ocid": "register.grandfather_name_input"
                    }
                  ),
                  errors.grandFatherName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.grandfather_name_input.field_error",
                      children: errors.grandFatherName
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                    "Surname ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.surnameChoice,
                      onValueChange: (v) => {
                        setForm((f) => ({
                          ...f,
                          surnameChoice: v,
                          customSurname: v === "NOT_IN_LIST" ? f.customSurname : ""
                        }));
                        setErrors((e) => ({
                          ...e,
                          surnameChoice: void 0,
                          customSurname: void 0
                        }));
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: errors.surnameChoice ? "border-destructive" : "",
                            "data-ocid": "register.surname_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select surname" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "max-h-56 overflow-y-auto", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "NOT_IN_LIST", children: "Not In The List" }),
                          SURNAMES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
                        ] })
                      ]
                    }
                  ),
                  errors.surnameChoice && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.surname_select.field_error",
                      children: errors.surnameChoice
                    }
                  )
                ] })
              ] }),
              form.surnameChoice === "NOT_IN_LIST" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "customSurname", children: [
                  "Surname ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "customSurname",
                    placeholder: "Enter your surname",
                    value: form.customSurname,
                    autoFocus: true,
                    onChange: (e) => setForm((f) => ({ ...f, customSurname: e.target.value })),
                    className: errors.customSurname ? "border-destructive" : "",
                    "data-ocid": "register.custom_surname_input"
                  }
                ),
                errors.customSurname && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "register.custom_surname_input.field_error",
                    children: errors.customSurname
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "officialSurname", children: [
                  "Official Surname If Different",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "officialSurname",
                    placeholder: "As on official documents",
                    value: form.officialSurnameIfDifferent,
                    onChange: (e) => setForm((f) => ({
                      ...f,
                      officialSurnameIfDifferent: e.target.value
                    })),
                    "data-ocid": "register.official_surname_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "aadhaar", children: [
                    "Aadhaar Number ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "aadhaar",
                        placeholder: "1234 5678 9012",
                        value: form.aadhaarNumber,
                        maxLength: 14,
                        readOnly: !!form.aadhaarNumber,
                        onChange: form.aadhaarNumber ? void 0 : (e) => setForm((f) => ({
                          ...f,
                          aadhaarNumber: e.target.value.replace(/[^\d ]/g, "").slice(0, 14)
                        })),
                        className: `pr-8 ${form.aadhaarNumber ? "bg-muted/50 cursor-not-allowed" : ""} ${errors.aadhaarNumber ? "border-destructive" : ""}`,
                        "data-ocid": "register.aadhaar_input"
                      }
                    ),
                    form.aadhaarNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-emerald-500" })
                  ] }),
                  errors.aadhaarNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.aadhaar_input.field_error",
                      children: errors.aadhaarNumber
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "phone", children: [
                    "Mobile Number ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "phone",
                        placeholder: "9876543210",
                        value: form.phone,
                        readOnly: !!form.phone,
                        onChange: form.phone ? void 0 : (e) => setForm((f) => ({
                          ...f,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                        })),
                        className: `pr-8 ${form.phone ? "bg-muted/50 cursor-not-allowed" : ""} ${errors.phone ? "border-destructive" : ""}`,
                        "data-ocid": "register.phone_input"
                      }
                    ),
                    form.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-emerald-500" })
                  ] }),
                  errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.phone_input.field_error",
                      children: errors.phone
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "college", children: [
                  "College / Institution",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "college",
                    placeholder: "SVGA College, Mumbai",
                    value: form.college,
                    onChange: (e) => setForm((f) => ({ ...f, college: e.target.value })),
                    className: errors.college ? "border-destructive" : "",
                    "data-ocid": "register.college_input"
                  }
                ),
                errors.college && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "register.college_input.field_error",
                    children: errors.college
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                    "Course / Stream ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.course,
                      onValueChange: (v) => {
                        setForm((f) => ({
                          ...f,
                          course: v,
                          customCourse: v === "Other" ? f.customCourse : ""
                        }));
                        setErrors((e) => ({
                          ...e,
                          course: void 0,
                          customCourse: void 0
                        }));
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: errors.course ? "border-destructive" : "",
                            "data-ocid": "register.course_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select your course" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-56 overflow-y-auto", children: COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                      ]
                    }
                  ),
                  errors.course && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.course_select.field_error",
                      children: errors.course
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "standard", children: [
                    "Standard / Year ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "standard",
                      placeholder: "e.g. FY, SY, TY or 11th, 12th",
                      value: form.standard,
                      onChange: (e) => setForm((f) => ({ ...f, standard: e.target.value })),
                      className: errors.standard ? "border-destructive" : "",
                      "data-ocid": "register.standard_input"
                    }
                  ),
                  errors.standard && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "register.standard_input.field_error",
                      children: errors.standard
                    }
                  )
                ] })
              ] }),
              form.course === "Other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "customCourse", children: [
                  "Course Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "customCourse",
                    placeholder: "e.g. Bachelor of Design",
                    value: form.customCourse,
                    autoFocus: true,
                    onChange: (e) => setForm((f) => ({ ...f, customCourse: e.target.value })),
                    className: errors.customCourse ? "border-destructive" : "",
                    "data-ocid": "register.custom_course_input"
                  }
                ),
                errors.customCourse && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "register.custom_course_input.field_error",
                    children: errors.customCourse
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: "Additional Information" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                        "Native Place / Village",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Select,
                        {
                          value: form.villageChoice,
                          onValueChange: (v) => {
                            setForm((f) => ({
                              ...f,
                              villageChoice: v,
                              customVillage: v === "Other" ? f.customVillage : ""
                            }));
                            setErrors((e) => ({
                              ...e,
                              villageChoice: void 0,
                              customVillage: void 0
                            }));
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              SelectTrigger,
                              {
                                className: errors.villageChoice ? "border-destructive" : "",
                                "data-ocid": "register.village_select",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select village" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "max-h-56 overflow-y-auto", children: [
                              VILLAGES.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: v, children: v }, v)),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Other", children: "Other" })
                            ] })
                          ]
                        }
                      ),
                      errors.villageChoice && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "register.village_select.field_error",
                          children: errors.villageChoice
                        }
                      ),
                      form.villageChoice === "Other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "customVillage", children: [
                          "Village Name",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "customVillage",
                            placeholder: "Enter your village/town",
                            value: form.customVillage,
                            autoFocus: true,
                            onChange: (e) => setForm((f) => ({
                              ...f,
                              customVillage: e.target.value
                            })),
                            className: errors.customVillage ? "border-destructive" : "",
                            "data-ocid": "register.custom_village_input"
                          }
                        ),
                        errors.customVillage && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs text-destructive",
                            "data-ocid": "register.custom_village_input.field_error",
                            children: errors.customVillage
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "birthDate", children: [
                        "Birth Date ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "birthDate",
                          type: "date",
                          value: form.birthDate,
                          max: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                          onChange: (e) => setForm((f) => ({ ...f, birthDate: e.target.value })),
                          className: errors.birthDate ? "border-destructive" : "",
                          "data-ocid": "register.birth_date_input"
                        }
                      ),
                      errors.birthDate && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "register.birth_date_input.field_error",
                          children: errors.birthDate
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "parentsContact", children: [
                      "Parents Contact Number",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "parentsContact",
                        placeholder: "10-digit mobile number",
                        inputMode: "numeric",
                        value: form.parentsContact,
                        maxLength: 10,
                        onChange: (e) => setForm((f) => ({
                          ...f,
                          parentsContact: e.target.value.replace(/\D/g, "").slice(0, 10)
                        })),
                        className: errors.parentsContact ? "border-destructive" : "",
                        "data-ocid": "register.parents_contact_input"
                      }
                    ),
                    errors.parentsContact && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "register.parents_contact_input.field_error",
                        children: errors.parentsContact
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "currentResidence", children: [
                      "Where Do You Currently Live?",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "currentResidence",
                        placeholder: "e.g. Ghatkopar, Mumbai",
                        value: form.currentResidence,
                        onChange: (e) => setForm((f) => ({
                          ...f,
                          currentResidence: e.target.value
                        })),
                        className: errors.currentResidence ? "border-destructive" : "",
                        "data-ocid": "register.current_residence_input"
                      }
                    ),
                    errors.currentResidence && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "register.current_residence_input.field_error",
                        children: errors.currentResidence
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                        "Education Level",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Select,
                        {
                          value: form.educationLevel,
                          onValueChange: (v) => {
                            setForm((f) => ({ ...f, educationLevel: v }));
                            setErrors((e) => ({
                              ...e,
                              educationLevel: void 0
                            }));
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              SelectTrigger,
                              {
                                className: errors.educationLevel ? "border-destructive" : "",
                                "data-ocid": "register.education_level_select",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select level" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-56 overflow-y-auto", children: EDUCATION_LEVELS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: l, children: l }, l)) })
                          ]
                        }
                      ),
                      errors.educationLevel && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs text-destructive",
                          "data-ocid": "register.education_level_select.field_error",
                          children: errors.educationLevel
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "educationSpecialization", children: [
                        "Education Specialization",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "educationSpecialization",
                          placeholder: "e.g. Computer Science",
                          value: form.educationSpecialization,
                          onChange: (e) => setForm((f) => ({
                            ...f,
                            educationSpecialization: e.target.value
                          })),
                          "data-ocid": "register.education_spec_input"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                      "Occupation ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: form.occupation,
                        onValueChange: (v) => {
                          setForm((f) => ({
                            ...f,
                            occupation: v,
                            occupationOther: v === "Other" ? f.occupationOther : ""
                          }));
                          setErrors((e) => ({
                            ...e,
                            occupation: void 0,
                            occupationOther: void 0
                          }));
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            SelectTrigger,
                            {
                              className: errors.occupation ? "border-destructive" : "",
                              "data-ocid": "register.occupation_select",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select occupation" })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-56 overflow-y-auto", children: OCCUPATIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o, children: o }, o)) })
                        ]
                      }
                    ),
                    errors.occupation && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "register.occupation_select.field_error",
                        children: errors.occupation
                      }
                    )
                  ] }),
                  form.occupation === "Other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "occupationOther", children: [
                      "Specify Occupation",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "occupationOther",
                        placeholder: "Please specify your occupation",
                        value: form.occupationOther,
                        autoFocus: true,
                        onChange: (e) => setForm((f) => ({
                          ...f,
                          occupationOther: e.target.value
                        })),
                        className: errors.occupationOther ? "border-destructive" : "",
                        "data-ocid": "register.occupation_other_input"
                      }
                    ),
                    errors.occupationOther && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "register.occupation_other_input.field_error",
                        children: errors.occupationOther
                      }
                    )
                  ] })
                ] })
              ] }),
              form.aadhaarNumber && form.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-500 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Aadhaar and Mobile Number verified via OTP and locked." })
              ] }),
              (!form.aadhaarNumber || !form.phone) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-sky-50 border border-sky-200 p-3 flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-sky-500 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Already verified your Aadhaar?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/student/login",
                      className: "text-primary underline underline-offset-2",
                      children: "Go back to login"
                    }
                  ),
                  " ",
                  "to complete OTP verification first."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "w-full gap-2 h-11",
                  onClick: handleStep1Next,
                  "data-ocid": "register.step1_next_button",
                  children: [
                    "Continue ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ] })
          ]
        }
      ),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "border border-border shadow-elevated",
          "data-ocid": "register.step2_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl", children: "Profile Photo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Upload a clear photo of your face. This will appear on your student ID card." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "relative w-36 h-36 rounded-full border-4 border-dashed border-[#bae6fd] bg-[#f0f9ff] flex items-center justify-center overflow-hidden cursor-pointer hover:border-primary transition-smooth group",
                    onClick: () => {
                      var _a;
                      return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                    },
                    "aria-label": "Upload profile photo",
                    children: profilePreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: profilePreview,
                          alt: "Profile preview",
                          className: "w-full h-full object-cover"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-8 w-8 text-white" }) })
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-center p-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { className: "h-12 w-12 text-[#93c5fd]" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Click to upload" })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: fileInputRef,
                    type: "file",
                    accept: "image/*",
                    className: "hidden",
                    onChange: handleFileChange,
                    "data-ocid": "register.photo_upload"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      className: "gap-2",
                      onClick: () => {
                        var _a;
                        return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                      },
                      "data-ocid": "register.photo_upload_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
                        profileFile ? "Change Photo" : "Choose Photo"
                      ]
                    }
                  ),
                  profileFile && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: profileFile.name })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-[#f0f9ff] border border-[#bae6fd] p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Photo requirements:" }),
                " ",
                "Clear face photo, JPG or PNG format, minimum 200x200 pixels."
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "flex-1 gap-2",
                    onClick: () => setStep(1),
                    "data-ocid": "register.step2_back_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                      " Back"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "flex-1 gap-2 h-11",
                    onClick: handleStep2Next,
                    "data-ocid": "register.step2_next_button",
                    children: [
                      "Continue ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "border border-border shadow-elevated overflow-hidden",
          "data-ocid": "register.step3_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4 bg-gradient-to-r from-primary/5 to-accent/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl", children: "Membership Payment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Pay the \\u20b9200 refundable deposit to activate your account." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-100 text-amber-700 border-amber-200 font-semibold gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3 fill-amber-500" }),
                " DEMO MODE"
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5 pt-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-secondary/50 border border-border overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "SVGA Membership Deposit" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-primary flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-5 w-5" }),
                      "200"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
                    "Access to 2,000+ textbooks across all streams",
                    "Valid for your entire course duration",
                    "Fully refundable on book return at course end",
                    "Book procurement service for unlisted books"
                  ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }),
                    item
                  ] }, item)) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border px-4 py-2.5 bg-muted/30 flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "Registering as:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: fullName }),
                    " ",
                    "\\u00b7 ",
                    effectiveCourse
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[#f0f9ff] border border-[#bae6fd] p-4 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-[#528ff5] flex items-center justify-center text-white font-bold text-sm select-none", children: "R" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Razorpay Payment Gateway" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "UPI \\u00b7 Cards \\u00b7 Net Banking" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-display font-bold text-primary", children: "\\u20b9200" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full gap-2 h-12 text-base font-semibold bg-[#528ff5] hover:bg-[#3b7de8] text-white transition-colors",
                  onClick: handleOpenPayment,
                  disabled: isProcessing,
                  "data-ocid": "register.pay_button",
                  children: isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" }),
                    " ",
                    "Creating your account..."
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 fill-white" }),
                    " Pay \\u20b9200 \\u2014 Complete Registration"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  className: "w-full",
                  onClick: () => setStep(2),
                  "data-ocid": "register.step3_back_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
                    " Back"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3 inline mr-1" }),
                "DEMO MODE \\u2014 No real payment is processed."
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PaymentModal,
        {
          isOpen: paymentModalOpen,
          onClose: () => setPaymentModalOpen(false),
          onSuccess: handlePaymentSuccess,
          amount: 200,
          studentName: fullName
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BrandingFooter, {})
  ] });
}
function PageHeader() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:opacity-80 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SVGALogo, { size: "md" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground hidden sm:block", children: "Student Registration" })
  ] }) });
}
export {
  RegisterPage
};
