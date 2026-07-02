"use strict";
exports.__esModule = true;
var react_router_dom_1 = require("react-router-dom");
var auth_1 = require("../state/auth");
function ClientWelcomePage() {
    var _a;
    var auth = auth_1.useAuth();
    var navigate = react_router_dom_1.useNavigate();
    return (React.createElement("div", { className: "flex min-h-screen flex-col items-center justify-center bg-slate-900 text-slate-100 px-4 py-8" },
        React.createElement("div", { className: "w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-2xl backdrop-blur-sm" },
            React.createElement("div", { className: "text-center" },
                React.createElement("p", { className: "text-xs uppercase tracking-[0.22em] text-cyan-400 font-extrabold" }, "Welcome back"),
                React.createElement("h1", { className: "mt-4 text-3xl font-black text-white bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent" },
                    "Hello, ", (_a = auth.user) === null || _a === void 0 ? void 0 :
                    _a.email),
                React.createElement("p", { className: "mt-3 text-sm text-slate-400 leading-relaxed" }, "Authorized session established. Access your comprehensive multi-step digital ledger sheets to create or continue audit submissions under your Data Entry Clerk credentials.")),
            React.createElement("div", { className: "mt-10 grid gap-4 sm:grid-cols-2" },
                React.createElement("button", { type: "button", onClick: function () { return navigate('/client/intake'); }, className: "rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-6 py-4 transition-all transform hover:-translate-y-0.5" }, "Start / Continue Audit Sheets"),
                React.createElement("button", { type: "button", onClick: function () { return auth.logout(); }, className: "rounded-2xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold px-6 py-4 transition" }, "Sign out")))));
}
exports["default"] = ClientWelcomePage;
