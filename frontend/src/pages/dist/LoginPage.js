"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var react_1 = require("react");
var react_router_dom_1 = require("react-router-dom");
var auth_1 = require("../state/auth");
function LoginPage() {
    var _this = this;
    var auth = auth_1.useAuth();
    var navigate = react_router_dom_1.useNavigate();
    var _a = react_1.useState(''), email = _a[0], setEmail = _a[1];
    var _b = react_1.useState(''), password = _b[0], setPassword = _b[1];
    var _c = react_1.useState(''), error = _c[0], setError = _c[1];
    var handleSubmit = function (event) { return __awaiter(_this, void 0, void 0, function () {
        var user, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    event.preventDefault();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, auth.login(email, password)];
                case 2:
                    user = _a.sent();
                    if (user.role === 'ADMIN') {
                        navigate('/admin');
                    }
                    else {
                        navigate('/client/welcome');
                    }
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _a.sent();
                    setError('Login failed. Check your credentials.');
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement("div", { className: "flex min-h-screen items-center justify-center bg-slate-900 text-slate-100 px-4 py-12" },
        React.createElement("div", { className: "w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/60 p-10 shadow-2xl backdrop-blur-sm" },
            React.createElement("div", { className: "mb-8 text-center" },
                React.createElement("span", { className: "text-2xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent" }, "Finance App v.2"),
                React.createElement("p", { className: "mt-3 text-sm text-slate-400" }, "Sign in to continue to your financial intake workflow.")),
            React.createElement("form", { onSubmit: handleSubmit, className: "space-y-6" },
                error && (React.createElement("div", { className: "rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-300" }, error)),
                React.createElement("label", { className: "block" },
                    React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Email Address"),
                    React.createElement("input", { type: "email", value: email, onChange: function (event) { return setEmail(event.target.value); }, placeholder: "name@company.com", className: "mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-600 focus:border-cyan-500 focus:outline-none", required: true })),
                React.createElement("label", { className: "block" },
                    React.createElement("span", { className: "text-sm font-medium text-slate-300" }, "Password"),
                    React.createElement("input", { type: "password", value: password, onChange: function (event) { return setPassword(event.target.value); }, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: "mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-slate-100 placeholder-slate-700 focus:border-cyan-500 focus:outline-none", required: true })),
                React.createElement("button", { type: "submit", className: "w-full rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold px-5 py-3 text-sm transition-all transform hover:-translate-y-0.5" }, "Sign in")))));
}
exports["default"] = LoginPage;
