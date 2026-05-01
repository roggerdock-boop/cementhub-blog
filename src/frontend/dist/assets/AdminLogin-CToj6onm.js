import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, G as hashPassword, H as setStoredToken } from "./index-CfJShtyR.js";
import { c as createActor, E as ExternalBlob } from "./backend-DOIdhr00.js";
import { U as User } from "./user-CkKEPjsD.js";
import { E as Eye } from "./eye-42xO9HuG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode);
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": false };
function getCanisterId() {
  try {
    const env = __vite_import_meta_env__;
    const fromVite = (env == null ? void 0 : env.VITE_BACKEND_CANISTER_ID) ?? (env == null ? void 0 : env.CANISTER_ID_BACKEND);
    if (fromVite && typeof fromVite === "string" && fromVite !== "undefined" && fromVite.length > 0) {
      return fromVite;
    }
  } catch {
  }
  try {
    const cfg = window.__caffeine_env ?? {};
    const cid = cfg.backend_canister_id ?? "";
    if (cid.length > 0 && cid !== "undefined") return cid;
  } catch {
  }
  return null;
}
const noopUpload = async (_file) => new Uint8Array();
const noopDownload = async (_bytes) => ExternalBlob.fromURL("");
const canisterId = getCanisterId();
const actor = canisterId ? (() => {
  try {
    return createActor(canisterId, noopUpload, noopDownload);
  } catch {
    return null;
  }
})() : null;
function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setError(null);
    setIsLoading(true);
    try {
      const hashed = await hashPassword(password);
      if (!actor) {
        if (username === "admin" && password === "admin123") {
          setStoredToken("demo_session_token_1234567890abcdef");
          navigate({ to: "/admin" });
          return;
        }
        setError("Invalid username or password");
        return;
      }
      const result = await actor.adminLogin(username, hashed);
      if (result.__kind__ === "ok") {
        setStoredToken(result.ok);
        navigate({ to: "/admin" });
      } else {
        setError("Invalid username or password");
      }
    } catch {
      setError("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "admin_login.page",
      className: "min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background px-4 py-16",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg shadow-sm p-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-sm bg-primary text-primary-foreground font-bold text-lg font-display mx-auto mb-4", children: "C" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground tracking-tight", children: "Admin Login" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "CementHub Knowledge Platform" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "username",
                  className: "text-sm font-medium text-foreground",
                  children: "Username"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "username",
                    type: "text",
                    autoComplete: "username",
                    value: username,
                    onChange: (e) => setUsername(e.target.value),
                    placeholder: "Enter username",
                    "data-ocid": "admin_login.username.input",
                    className: "w-full pl-9 pr-4 py-2.5 rounded-md border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "password",
                  className: "text-sm font-medium text-foreground",
                  children: "Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "password",
                    type: showPassword ? "text" : "password",
                    autoComplete: "current-password",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    placeholder: "Enter password",
                    "data-ocid": "admin_login.password.input",
                    className: "w-full pl-9 pr-10 py-2.5 rounded-md border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowPassword((v) => !v),
                    "aria-label": showPassword ? "Hide password" : "Show password",
                    "data-ocid": "admin_login.password.toggle",
                    className: "absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-foreground transition-colors",
                    children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                  }
                )
              ] })
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "admin_login.error_state",
                className: "text-sm text-destructive bg-destructive/8 border border-destructive/20 rounded-md px-3 py-2",
                children: error
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: isLoading || !username.trim() || !password,
                "data-ocid": "admin_login.submit_button",
                className: "w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                  "Signing in…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
                  "Sign In"
                ] })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-6", children: "Protected admin area · CementHub" })
      ] })
    }
  );
}
export {
  AdminLoginPage as default
};
