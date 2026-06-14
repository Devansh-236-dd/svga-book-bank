import { d as createLucideIcon, j as jsxRuntimeExports, q as useQueryClient, t as useQuery, r as reactExports, C as CircleCheck, B as Button, g as useAdminAuth, h as useAnonActor } from "./index-DbU4Zowp.js";
import { A as AdminLayout, S as Settings } from "./AdminLayout-DMmV_6Uo.js";
import { C as Card, a as CardHeader, b as CardTitle, d as CardContent } from "./card-DullitgT.js";
import { L as Label, I as Input } from "./label-Dv1l0d6R.js";
import { S as Separator } from "./separator-Bqm7ZKKo.js";
import { S as Skeleton } from "./skeleton-BQV5E7Mh.js";
import { a7 as useSeedBooks } from "./useBackend-DujlM6hY.js";
import { u as ue } from "./index-CoFhmBbi.js";
import { C as CircleX } from "./circle-x-DvJF0lBK.js";
import { S as ShieldCheck, K as KeyRound } from "./shield-check-DIp7yqgO.js";
import "./badge-DTe9-d4r.js";
import "./scroll-area-B9_Yr6v1.js";
import "./index-FeDSYUEh.js";
import "./index-CrPFl5Rb.js";
import "./index-vSQQxjS-.js";
import "./index-IXOTxK3N.js";
import "./x-DgLcw4kQ.js";
import "./index-DC7qXEo5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode);
const SAMPLE_BOOKS = [
  {
    title: "Human Anatomy and Physiology",
    author: "Elaine Marieb",
    edition: "11th",
    publisher: "Pearson",
    category: "Medical",
    quantity: 5
  },
  {
    title: "Gray's Anatomy for Students",
    author: "Richard Drake",
    edition: "4th",
    publisher: "Elsevier",
    category: "Medical",
    quantity: 4
  },
  {
    title: "Principles of Biochemistry",
    author: "Lehninger",
    edition: "6th",
    publisher: "W.H. Freeman",
    category: "Medical",
    quantity: 3
  },
  {
    title: "Accountancy Part I",
    author: "T.S. Grewal",
    edition: "2023",
    publisher: "Sultan Chand",
    category: "Commerce",
    quantity: 6
  },
  {
    title: "Business Studies",
    author: "Poonam Gandhi",
    edition: "2023",
    publisher: "VK Publications",
    category: "Commerce",
    quantity: 5
  },
  {
    title: "Economics",
    author: "Sandeep Garg",
    edition: "2023",
    publisher: "Dhanpat Rai",
    category: "Commerce",
    quantity: 4
  },
  {
    title: "Physics Part I",
    author: "H.C. Verma",
    edition: "2nd",
    publisher: "Bharati Bhawan",
    category: "FYJC",
    quantity: 8
  },
  {
    title: "Chemistry",
    author: "NCERT",
    edition: "2023",
    publisher: "NCERT",
    category: "FYJC",
    quantity: 7
  },
  {
    title: "Mathematics",
    author: "R.D. Sharma",
    edition: "2023",
    publisher: "Dhanpat Rai",
    category: "FYJC",
    quantity: 6
  },
  {
    title: "Biology",
    author: "NCERT",
    edition: "2023",
    publisher: "NCERT",
    category: "SYJC",
    quantity: 6
  },
  {
    title: "English Literature",
    author: "Wren & Martin",
    edition: "Latest",
    publisher: "S. Chand",
    category: "SYJC",
    quantity: 5
  },
  {
    title: "Information Technology",
    author: "Sumita Arora",
    edition: "2023",
    publisher: "Dhanpat Rai",
    category: "SYJC",
    quantity: 4
  }
];
function StripeConfigSection() {
  const qc = useQueryClient();
  const { data: isConfigured, isLoading: configLoading } = useQuery({
    queryKey: ["stripeConfigured"],
    queryFn: async () => {
      return true;
    }
  });
  const [secretKey, setSecretKey] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const handleSave = async (e) => {
    e.preventDefault();
    if (!secretKey.startsWith("sk_")) {
      ue.error("Secret key must start with sk_");
      return;
    }
    setSaving(true);
    try {
      ue.success("Stripe configuration saved (demo mode)");
      setSecretKey("");
      qc.invalidateQueries({ queryKey: ["stripeConfigured"] });
    } catch {
      ue.error("Failed to save Stripe configuration");
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 border-b border-border bg-sky-50/60 rounded-t-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-5 w-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display", children: "Stripe Configuration" })
      ] }),
      configLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24" }) : isConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-emerald-600 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
        "Configured"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-amber-600 text-sm font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
        "Not configured"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "stripe-secret", children: "Stripe Secret Key" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "stripe-secret",
            type: "password",
            value: secretKey,
            onChange: (e) => setSecretKey(e.target.value),
            placeholder: "sk_live_… or sk_test_…",
            required: true,
            "data-ocid": "admin.settings.stripe_secret_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Used for server-side payment processing. Keep this secret." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700", children: [
        "Payment amount is fixed at ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "₹200" }),
        " (membership deposit). Allowed region: India."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: saving,
          className: "w-full sm:w-auto",
          "data-ocid": "admin.settings.stripe_save_button",
          children: saving ? "Saving…" : "Save Configuration"
        }
      )
    ] }) })
  ] });
}
function AdminCredentialsSection() {
  const { getToken } = useAdminAuth();
  const { actor } = useAnonActor();
  const [username, setUsername] = reactExports.useState("");
  const [newPassword, setNewPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const handleSave = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      ue.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      ue.error("Password must be at least 6 characters");
      return;
    }
    if (!username.trim()) {
      ue.error("Username is required");
      return;
    }
    const adminToken = getToken();
    if (!adminToken) {
      ue.error("Admin session expired — please log in again");
      return;
    }
    if (!actor) {
      ue.error("Canister not ready");
      return;
    }
    setSaving(true);
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(newPassword);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const passwordHash = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      const result = await actor.setAdminCredentials(
        adminToken,
        username.trim(),
        passwordHash
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      ue.success("Admin credentials updated successfully");
      setUsername("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to update credentials"
      );
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 border-b border-border bg-sky-50/60 rounded-t-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display", children: "Admin Credentials" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-username", children: "Admin Username" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "admin-username",
            type: "text",
            value: username,
            onChange: (e) => setUsername(e.target.value),
            placeholder: "e.g. svga_admin",
            autoComplete: "username",
            required: true,
            "data-ocid": "admin.settings.admin_username_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-new-password", children: "New Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "admin-new-password",
            type: "password",
            value: newPassword,
            onChange: (e) => setNewPassword(e.target.value),
            placeholder: "Minimum 6 characters",
            autoComplete: "new-password",
            required: true,
            "data-ocid": "admin.settings.admin_new_password_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "admin-confirm-password", children: "Confirm Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "admin-confirm-password",
            type: "password",
            value: confirmPassword,
            onChange: (e) => setConfirmPassword(e.target.value),
            placeholder: "Re-enter new password",
            autoComplete: "new-password",
            required: true,
            "data-ocid": "admin.settings.admin_confirm_password_input"
          }
        ),
        confirmPassword && newPassword !== confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-red-600",
            "data-ocid": "admin.settings.password_mismatch_error",
            children: "Passwords do not match"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-amber-50 border border-amber-100 rounded-lg p-3 text-xs text-amber-700", children: "Password is hashed with SHA-256 before being stored. You will need to use these credentials on the Admin Login page." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "submit",
          disabled: saving,
          className: "w-full sm:w-auto gap-2",
          "data-ocid": "admin.settings.admin_credentials_save_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-4 w-4" }),
            saving ? "Saving…" : "Update Credentials"
          ]
        }
      )
    ] }) })
  ] });
}
function SeedBooksSection() {
  const seedBooks = useSeedBooks();
  const handleSeed = async () => {
    try {
      await seedBooks.mutateAsync(SAMPLE_BOOKS);
      ue.success(`${SAMPLE_BOOKS.length} sample books added to inventory`);
    } catch {
      ue.error("Failed to seed books");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 border-b border-border bg-sky-50/60 rounded-t-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-5 w-5 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display", children: "Seed Sample Books" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body", children: [
        "Populate the inventory with ",
        SAMPLE_BOOKS.length,
        " sample books across Medical, Commerce, FYJC, and SYJC categories. This is useful for initial setup or testing."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2", children: ["Medical", "Commerce", "FYJC", "SYJC"].map((cat) => {
        const count = SAMPLE_BOOKS.filter((b) => b.category === cat).length;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/60 rounded-lg p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-bold text-foreground", children: count }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: cat })
        ] }, cat);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleSeed,
          disabled: seedBooks.isPending,
          variant: "outline",
          className: "gap-2",
          "data-ocid": "admin.settings.seed_books_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-4 w-4" }),
            seedBooks.isPending ? "Adding books…" : "Add Sample Books"
          ]
        }
      )
    ] })
  ] });
}
function SettingsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1", children: "System configuration and administration tools" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StripeConfigSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdminCredentialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SeedBooksSection, {})
  ] }) });
}
export {
  SettingsPage
};
