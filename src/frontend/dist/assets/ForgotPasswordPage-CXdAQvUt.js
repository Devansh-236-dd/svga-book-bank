import { b as useNavigate, r as reactExports, j as jsxRuntimeExports, S as SVGALogo, B as Button, L as LoaderCircle, c as BrandingFooter } from "./index-DbU4Zowp.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent } from "./card-DullitgT.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { a as useForgotPassword, b as useResetPassword } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { K as KeyRound, S as ShieldCheck } from "./shield-check-DIp7yqgO.js";
import { M as Mail } from "./mail-C1OZAbK0.js";
import { A as ArrowLeft } from "./arrow-left-cZFZ4qac.js";
import "./index-DC7qXEo5.js";
function ForgotPasswordPage() {
  const navigate = useNavigate();
  const forgotMutation = useForgotPassword();
  const resetMutation = useResetPassword();
  const [step, setStep] = reactExports.useState("email");
  const [email, setEmail] = reactExports.useState("");
  const [resetToken, setResetToken] = reactExports.useState("");
  const [newPassword, setNewPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [emailError, setEmailError] = reactExports.useState("");
  const handleSendToken = async () => {
    if (!email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      setEmailError("Enter a valid email address");
      return;
    }
    setEmailError("");
    try {
      await forgotMutation.mutateAsync(email.trim().toLowerCase());
      ue.success(
        "Reset token sent! Check your registered email or contact admin."
      );
      setStep("reset");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to send reset token"
      );
    }
  };
  const handleReset = async () => {
    if (!resetToken.trim()) {
      ue.error("Please enter the reset token");
      return;
    }
    if (newPassword.length < 6) {
      ue.error("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      ue.error("Passwords do not match");
      return;
    }
    try {
      await resetMutation.mutateAsync({
        email: email.trim().toLowerCase(),
        resetToken: resetToken.trim(),
        newPassword
      });
      ue.success("Password reset successfully!");
      setStep("done");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Reset failed. Check your token."
      );
    }
  };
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "relative z-10 bg-card/80 backdrop-blur-md border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "hover:opacity-80 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SVGALogo, { size: "md" }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex-1 flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center pb-2 animate-fade-in-down", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 ring-4 ring-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-8 w-8 text-primary" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold text-foreground mb-1", children: "Reset Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: step === "email" ? "Enter your registered email to receive a reset token" : step === "reset" ? "Enter the reset token and your new password" : "Your password has been reset" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border border-border shadow-elevated animate-fade-in-up delay-100", children: [
        step === "email" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-display", children: "Forgot Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "We'll send a reset token to your email." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-email", children: "Email Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fp-email",
                  type: "email",
                  placeholder: "your@email.com",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleSendToken(),
                  className: emailError ? "border-destructive" : "",
                  "data-ocid": "forgot_password.email_input"
                }
              ),
              emailError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "forgot_password.email_input.field_error",
                  children: emailError
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full gap-2 h-11",
                onClick: handleSendToken,
                disabled: forgotMutation.isPending,
                "data-ocid": "forgot_password.send_button",
                children: forgotMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  " Sending..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" }),
                  " Send Reset Token"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                className: "w-full gap-2",
                onClick: () => navigate({ to: "/student/login" }),
                "data-ocid": "forgot_password.back_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                  " Back to Login"
                ]
              }
            )
          ] })
        ] }),
        step === "reset" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-display", children: "Enter New Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardDescription, { children: [
              "Enter the token sent to ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: email })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-token", children: "Reset Token" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fp-token",
                  placeholder: "Paste your reset token here",
                  value: resetToken,
                  onChange: (e) => setResetToken(e.target.value),
                  "data-ocid": "forgot_password.token_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-newpw", children: "New Password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fp-newpw",
                  type: "password",
                  placeholder: "At least 6 characters",
                  value: newPassword,
                  onChange: (e) => setNewPassword(e.target.value),
                  "data-ocid": "forgot_password.new_password_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fp-confirmpw", children: "Confirm Password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fp-confirmpw",
                  type: "password",
                  placeholder: "Repeat new password",
                  value: confirmPassword,
                  onChange: (e) => setConfirmPassword(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleReset(),
                  "data-ocid": "forgot_password.confirm_password_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full gap-2 h-11",
                onClick: handleReset,
                disabled: resetMutation.isPending,
                "data-ocid": "forgot_password.reset_button",
                children: resetMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  " ",
                  "Resetting..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" }),
                  " Reset Password"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                className: "w-full",
                onClick: () => setStep("email"),
                "data-ocid": "forgot_password.back_to_email_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-1" }),
                  " Back"
                ]
              }
            )
          ] })
        ] }),
        step === "done" && /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 text-center space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-8 w-8 text-emerald-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-display font-bold text-foreground", children: "Password Reset!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "You can now sign in with your new password." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "w-full h-11",
              onClick: () => navigate({ to: "/student/login" }),
              "data-ocid": "forgot_password.go_login_button",
              children: "Go to Login"
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrandingFooter, {}) })
  ] });
}
export {
  ForgotPasswordPage
};
