import { d as createLucideIcon, e as useStudentAuth, b as useNavigate, r as reactExports, j as jsxRuntimeExports, S as SVGALogo, m as motion, f as Shield, B as Button, L as LoaderCircle, c as BrandingFooter, s as setAadhaarSession } from "./index-DbU4Zowp.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent } from "./card-DullitgT.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DiIfJ_cp.js";
import { c as useSendOtp, d as useVerifyOtpAndLogin, e as useStudentSignupAndPay } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { A as AnimatePresence } from "./index-FeDSYUEh.js";
import { P as Phone } from "./phone-BrBWco4p.js";
import { C as ChevronRight } from "./chevron-right-Dn5WsgP2.js";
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
const __iconNode$1 = [
  ["path", { d: "m16 6 4 14", key: "ji33uf" }],
  ["path", { d: "M12 6v14", key: "1n7gus" }],
  ["path", { d: "M8 8v12", key: "1gg7y9" }],
  ["path", { d: "M4 4v16", key: "6qkkli" }]
];
const Library = createLucideIcon("library", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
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
function LoginPage() {
  const { isAuthenticated, membershipPaid } = useStudentAuth();
  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtpAndLogin();
  const signupMutation = useStudentSignupAndPay();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState("aadhaar");
  const [aadhaar, setAadhaar] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [otp, setOtp] = reactExports.useState("");
  const [demoOtp, setDemoOtp] = reactExports.useState(null);
  const [isNewUser, setIsNewUser] = reactExports.useState(false);
  const [name, setName] = reactExports.useState("");
  const [course, setCourse] = reactExports.useState("");
  const [college, setCollege] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({
    aadhaar: "",
    phone: "",
    otp: "",
    name: "",
    course: ""
  });
  reactExports.useEffect(() => {
    if (!isAuthenticated) return;
    if (membershipPaid) navigate({ to: "/student/dashboard" });
    else navigate({ to: "/student/register" });
  }, [isAuthenticated, membershipPaid, navigate]);
  const validateAadhaar = () => {
    const errs = { aadhaar: "", phone: "", otp: "", name: "", course: "" };
    if (!aadhaar.trim() || !/^\d{12}$/.test(aadhaar.replace(/[- ]/g, "")))
      errs.aadhaar = "Enter a valid 12-digit Aadhaar number";
    if (!phone.trim() || !/^\d{10}$/.test(phone.replace(/[- ]/g, "")))
      errs.phone = "Enter a valid 10-digit mobile number";
    setErrors(errs);
    return !errs.aadhaar && !errs.phone;
  };
  const handleSendOtp = async () => {
    if (!validateAadhaar()) return;
    try {
      const cleanAadhaar = aadhaar.replace(/[- ]/g, "");
      const cleanPhone = phone.replace(/[- ]/g, "");
      const result = await sendOtpMutation.mutateAsync({
        aadhaarNumber: cleanAadhaar,
        phone: cleanPhone
      });
      setStep("otp");
      if (result.demo) {
        setDemoOtp(result.otp);
        ue.info(`Demo OTP: ${result.otp}`, { duration: 3e4 });
      } else {
        ue.success("OTP sent to your registered mobile number");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.toLowerCase().includes("not found") || msg.toLowerCase().includes("not registered")) {
        setIsNewUser(true);
        setStep("otp");
        ue.info(
          "New student detected — please complete your profile below."
        );
      } else {
        ue.error(msg || "Failed to send OTP");
      }
    }
  };
  const validateOtpStep = () => {
    const errs = { aadhaar: "", phone: "", otp: "", name: "", course: "" };
    if (!otp.trim() || otp.length < 4) errs.otp = "Enter the OTP";
    if (isNewUser) {
      if (!name.trim()) errs.name = "Enter your full name";
      if (!course) errs.course = "Select your course";
    }
    setErrors(errs);
    return !errs.otp && !errs.name && !errs.course;
  };
  const handleVerifyOtp = async () => {
    if (!validateOtpStep()) return;
    const cleanAadhaar = aadhaar.replace(/[- ]/g, "");
    const cleanPhone = phone.replace(/[- ]/g, "");
    try {
      if (isNewUser) {
        const result = await signupMutation.mutateAsync({
          aadhaarNumber: cleanAadhaar,
          otp: otp.trim(),
          name: name.trim(),
          phone: cleanPhone,
          course,
          college: college.trim()
        });
        setAadhaarSession(result.token, result.user);
        ue.success(`Welcome to SVGA Book Bank, ${result.user.name}! 🎉`);
        navigate({ to: "/student/dashboard" });
      } else {
        const result = await verifyOtpMutation.mutateAsync({
          aadhaarNumber: cleanAadhaar,
          otp: otp.trim(),
          phone: cleanPhone
        });
        setAadhaarSession(result.token, result.user);
        ue.success(`Welcome back, ${result.user.name}!`);
        if (result.user.membershipStatus === "PAID") {
          navigate({ to: "/student/dashboard" });
        } else {
          navigate({ to: "/student/register" });
        }
      }
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "OTP verification failed"
      );
    }
  };
  const isPending = sendOtpMutation.isPending || verifyOtpMutation.isPending || signupMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-0",
        style: {
          background: "linear-gradient(160deg, #EFF6FF 0%, #F0F9FF 50%, #E0F2FE 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-0 opacity-30",
        style: {
          backgroundImage: "radial-gradient(circle, #7DD3FC 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "relative z-10 navbar-bg border-b border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SVGALogo, { size: "sm", variant: "navbar" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex items-start justify-center px-4 py-10 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.8 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.4 },
            className: "flex justify-center mb-4",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-8 w-8 text-primary" }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: isNewUser ? "Create Your Account" : "Student Login" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: step === "aadhaar" ? "Enter your Aadhaar number to receive an OTP" : isNewUser ? "Complete your profile and verify your OTP" : "Enter the OTP sent to your mobile" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: step === "aadhaar" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 20 },
          transition: { duration: 0.25 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-warm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Aadhaar Verification" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Secure login using your Aadhaar-linked mobile number" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "aadhaar", children: "Aadhaar Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "aadhaar",
                    placeholder: "1234 5678 9012",
                    value: aadhaar,
                    maxLength: 14,
                    onChange: (e) => {
                      setAadhaar(e.target.value.replace(/[^\d ]/g, ""));
                      if (errors.aadhaar)
                        setErrors((er) => ({ ...er, aadhaar: "" }));
                    },
                    onKeyDown: (e) => e.key === "Enter" && handleSendOtp(),
                    "data-ocid": "student.login.aadhaar_input",
                    className: errors.aadhaar ? "border-destructive" : ""
                  }
                ),
                errors.aadhaar && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "student.login.aadhaar_error",
                    children: errors.aadhaar
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Mobile Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm", children: "+91" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      placeholder: "9876543210",
                      value: phone,
                      maxLength: 10,
                      onChange: (e) => {
                        setPhone(e.target.value.replace(/\D/g, ""));
                        if (errors.phone)
                          setErrors((er) => ({ ...er, phone: "" }));
                      },
                      onKeyDown: (e) => e.key === "Enter" && handleSendOtp(),
                      "data-ocid": "student.login.phone_input",
                      className: `rounded-l-none ${errors.phone ? "border-destructive" : ""}`
                    }
                  )
                ] }),
                errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "student.login.phone_error",
                    children: errors.phone
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full",
                  onClick: handleSendOtp,
                  disabled: isPending,
                  "data-ocid": "student.login.send_otp_button",
                  children: sendOtpMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
                    " ",
                    "Sending OTP…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mr-2 h-4 w-4" }),
                    " Send OTP"
                  ] })
                }
              )
            ] })
          ] })
        },
        "aadhaar-step"
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.25 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-warm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: isNewUser ? "Complete Registration" : "OTP Verification" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: isNewUser ? "Fill in your details and enter the OTP to create your account" : `OTP sent to mobile ending in …${phone.slice(-4)}` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              demoOtp && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: -8 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-800",
                  "data-ocid": "student.login.demo_otp_box",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold mb-1", children: "✅ OTP Sent (Demo Mode)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      "Your verification code:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-emerald-900 text-lg tracking-[0.3em]", children: demoOtp })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-700 mt-1", children: "In production this would be sent via SMS." })
                  ]
                }
              ),
              isNewUser && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  transition: { duration: 0.3 },
                  className: "space-y-4 pt-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-sky-50 border border-sky-200 px-3 py-2 text-xs text-sky-800 flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-3.5 w-3.5 shrink-0" }),
                      "New student detected — please complete your profile"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-name", children: [
                        "Full Name",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "reg-name",
                          placeholder: "Your full name",
                          value: name,
                          onChange: (e) => {
                            setName(e.target.value);
                            if (errors.name)
                              setErrors((er) => ({ ...er, name: "" }));
                          },
                          "data-ocid": "student.login.name_input",
                          className: errors.name ? "border-destructive" : ""
                        }
                      ),
                      errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.name })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-course", children: [
                        "Course ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Select,
                        {
                          value: course,
                          onValueChange: (v) => {
                            setCourse(v);
                            if (errors.course)
                              setErrors((er) => ({ ...er, course: "" }));
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              SelectTrigger,
                              {
                                id: "reg-course",
                                "data-ocid": "student.login.course_select",
                                className: errors.course ? "border-destructive" : "",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select your course…" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: COURSES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                          ]
                        }
                      ),
                      errors.course && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.course })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reg-college", children: "College" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "reg-college",
                          placeholder: "Your college name (optional)",
                          value: college,
                          onChange: (e) => setCollege(e.target.value),
                          "data-ocid": "student.login.college_input"
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "otp", children: "Enter OTP" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "otp",
                    placeholder: "123456",
                    value: otp,
                    maxLength: 6,
                    onChange: (e) => {
                      setOtp(e.target.value.replace(/\D/g, ""));
                      if (errors.otp)
                        setErrors((er) => ({ ...er, otp: "" }));
                    },
                    onKeyDown: (e) => e.key === "Enter" && handleVerifyOtp(),
                    "data-ocid": "student.login.otp_input",
                    className: `text-center tracking-[0.5em] font-mono text-lg ${errors.otp ? "border-destructive" : ""}`
                  }
                ),
                errors.otp && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "student.login.otp_error",
                    children: errors.otp
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full",
                  onClick: handleVerifyOtp,
                  disabled: isPending,
                  "data-ocid": "student.login.verify_otp_button",
                  children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
                    isNewUser ? "Creating Account…" : "Verifying…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "mr-2 h-4 w-4" }),
                    isNewUser ? "Create Account & Continue" : "Verify & Login"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setStep("aadhaar");
                    setOtp("");
                    setDemoOtp(null);
                    setIsNewUser(false);
                    setName("");
                    setCourse("");
                    setCollege("");
                  },
                  className: "w-full text-sm text-muted-foreground hover:text-foreground transition-smooth",
                  "data-ocid": "student.login.back_button",
                  children: "← Change Aadhaar / mobile number"
                }
              )
            ] })
          ] })
        },
        "otp-step"
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mt-2", children: [
        { icon: Library, text: "Free Books" },
        { icon: Shield, text: "Secure OTP" },
        { icon: IndianRupee, text: "₹200 Deposit" }
      ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white/70 border border-sky-100",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "h-5 w-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: f.text })
          ]
        },
        f.text
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BrandingFooter, {})
  ] });
}
export {
  LoginPage
};
