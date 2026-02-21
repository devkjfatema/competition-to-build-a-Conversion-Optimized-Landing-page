var vh = e => {
    throw TypeError(e)
}
;
var Ul = (e, t, n) => t.has(e) || vh("Cannot " + n);
var A = (e, t, n) => (Ul(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , J = (e, t, n) => t.has(e) ? vh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , H = (e, t, n, r) => (Ul(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , Le = (e, t, n) => (Ul(e, t, "access private method"),
n);
var Ss = (e, t, n, r) => ({
    set _(o) {
        H(e, t, o, n)
    },
    get _() {
        return A(e, t, r)
    }
});
function q1(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const o in r)
                if (o !== "default" && !(o in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, o);
                    i && Object.defineProperty(e, o, i.get ? i : {
                        enumerable: !0,
                        get: () => r[o]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        r(o);
    new MutationObserver(o => {
        for (const i of o)
            if (i.type === "childList")
                for (const s of i.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(o) {
        const i = {};
        return o.integrity && (i.integrity = o.integrity),
        o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? i.credentials = "include" : o.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const i = n(o);
        fetch(o.href, i)
    }
}
)();
function Og(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Ig = {
    exports: {}
}
  , nl = {}
  , _g = {
    exports: {}
}
  , q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ss = Symbol.for("react.element")
  , X1 = Symbol.for("react.portal")
  , Z1 = Symbol.for("react.fragment")
  , J1 = Symbol.for("react.strict_mode")
  , eS = Symbol.for("react.profiler")
  , tS = Symbol.for("react.provider")
  , nS = Symbol.for("react.context")
  , rS = Symbol.for("react.forward_ref")
  , oS = Symbol.for("react.suspense")
  , iS = Symbol.for("react.memo")
  , sS = Symbol.for("react.lazy")
  , xh = Symbol.iterator;
function aS(e) {
    return e === null || typeof e != "object" ? null : (e = xh && e[xh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Vg = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Fg = Object.assign
  , zg = {};
function Wo(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = zg,
    this.updater = n || Vg
}
Wo.prototype.isReactComponent = {};
Wo.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Wo.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function Bg() {}
Bg.prototype = Wo.prototype;
function wd(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = zg,
    this.updater = n || Vg
}
var Sd = wd.prototype = new Bg;
Sd.constructor = wd;
Fg(Sd, Wo.prototype);
Sd.isPureReactComponent = !0;
var wh = Array.isArray
  , $g = Object.prototype.hasOwnProperty
  , bd = {
    current: null
}
  , Ug = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Wg(e, t, n) {
    var r, o = {}, i = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            $g.call(t, r) && !Ug.hasOwnProperty(r) && (o[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        o.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        o.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            o[r] === void 0 && (o[r] = a[r]);
    return {
        $$typeof: ss,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: bd.current
    }
}
function lS(e, t) {
    return {
        $$typeof: ss,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Cd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ss
}
function uS(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Sh = /\/+/g;
function Wl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? uS("" + e.key) : t.toString(36)
}
function Gs(e, t, n, r, o) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (i) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case ss:
            case X1:
                s = !0
            }
        }
    if (s)
        return s = e,
        o = o(s),
        e = r === "" ? "." + Wl(s, 0) : r,
        wh(o) ? (n = "",
        e != null && (n = e.replace(Sh, "$&/") + "/"),
        Gs(o, t, n, "", function(u) {
            return u
        })) : o != null && (Cd(o) && (o = lS(o, n + (!o.key || s && s.key === o.key ? "" : ("" + o.key).replace(Sh, "$&/") + "/") + e)),
        t.push(o)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    wh(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var l = r + Wl(i, a);
            s += Gs(i, t, n, l, o)
        }
    else if (l = aS(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(i = e.next()).done; )
            i = i.value,
            l = r + Wl(i, a++),
            s += Gs(i, t, n, l, o);
    else if (i === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function bs(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , o = 0;
    return Gs(e, r, "", "", function(i) {
        return t.call(n, i, o++)
    }),
    r
}
function cS(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Qe = {
    current: null
}
  , Qs = {
    transition: null
}
  , dS = {
    ReactCurrentDispatcher: Qe,
    ReactCurrentBatchConfig: Qs,
    ReactCurrentOwner: bd
};
function Hg() {
    throw Error("act(...) is not supported in production builds of React.")
}
q.Children = {
    map: bs,
    forEach: function(e, t, n) {
        bs(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return bs(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return bs(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Cd(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = Wo;
q.Fragment = Z1;
q.Profiler = eS;
q.PureComponent = wd;
q.StrictMode = J1;
q.Suspense = oS;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dS;
q.act = Hg;
q.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Fg({}, e.props)
      , o = e.key
      , i = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        s = bd.current),
        t.key !== void 0 && (o = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            $g.call(t, l) && !Ug.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: ss,
        type: e.type,
        key: o,
        ref: i,
        props: r,
        _owner: s
    }
}
;
q.createContext = function(e) {
    return e = {
        $$typeof: nS,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: tS,
        _context: e
    },
    e.Consumer = e
}
;
q.createElement = Wg;
q.createFactory = function(e) {
    var t = Wg.bind(null, e);
    return t.type = e,
    t
}
;
q.createRef = function() {
    return {
        current: null
    }
}
;
q.forwardRef = function(e) {
    return {
        $$typeof: rS,
        render: e
    }
}
;
q.isValidElement = Cd;
q.lazy = function(e) {
    return {
        $$typeof: sS,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: cS
    }
}
;
q.memo = function(e, t) {
    return {
        $$typeof: iS,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
q.startTransition = function(e) {
    var t = Qs.transition;
    Qs.transition = {};
    try {
        e()
    } finally {
        Qs.transition = t
    }
}
;
q.unstable_act = Hg;
q.useCallback = function(e, t) {
    return Qe.current.useCallback(e, t)
}
;
q.useContext = function(e) {
    return Qe.current.useContext(e)
}
;
q.useDebugValue = function() {}
;
q.useDeferredValue = function(e) {
    return Qe.current.useDeferredValue(e)
}
;
q.useEffect = function(e, t) {
    return Qe.current.useEffect(e, t)
}
;
q.useId = function() {
    return Qe.current.useId()
}
;
q.useImperativeHandle = function(e, t, n) {
    return Qe.current.useImperativeHandle(e, t, n)
}
;
q.useInsertionEffect = function(e, t) {
    return Qe.current.useInsertionEffect(e, t)
}
;
q.useLayoutEffect = function(e, t) {
    return Qe.current.useLayoutEffect(e, t)
}
;
q.useMemo = function(e, t) {
    return Qe.current.useMemo(e, t)
}
;
q.useReducer = function(e, t, n) {
    return Qe.current.useReducer(e, t, n)
}
;
q.useRef = function(e) {
    return Qe.current.useRef(e)
}
;
q.useState = function(e) {
    return Qe.current.useState(e)
}
;
q.useSyncExternalStore = function(e, t, n) {
    return Qe.current.useSyncExternalStore(e, t, n)
}
;
q.useTransition = function() {
    return Qe.current.useTransition()
}
;
q.version = "18.3.1";
_g.exports = q;
var S = _g.exports;
const R = Og(S)
  , Ed = q1({
    __proto__: null,
    default: R
}, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fS = S
  , hS = Symbol.for("react.element")
  , pS = Symbol.for("react.fragment")
  , mS = Object.prototype.hasOwnProperty
  , gS = fS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , yS = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Kg(e, t, n) {
    var r, o = {}, i = null, s = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        mS.call(t, r) && !yS.hasOwnProperty(r) && (o[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            o[r] === void 0 && (o[r] = t[r]);
    return {
        $$typeof: hS,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: gS.current
    }
}
nl.Fragment = pS;
nl.jsx = Kg;
nl.jsxs = Kg;
Ig.exports = nl;
var v = Ig.exports
  , Gg = {
    exports: {}
}
  , dt = {}
  , Qg = {
    exports: {}
}
  , Yg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, N) {
        var O = k.length;
        k.push(N);
        e: for (; 0 < O; ) {
            var U = O - 1 >>> 1
              , B = k[U];
            if (0 < o(B, N))
                k[U] = N,
                k[O] = B,
                O = U;
            else
                break e
        }
    }
    function n(k) {
        return k.length === 0 ? null : k[0]
    }
    function r(k) {
        if (k.length === 0)
            return null;
        var N = k[0]
          , O = k.pop();
        if (O !== N) {
            k[0] = O;
            e: for (var U = 0, B = k.length, Y = B >>> 1; U < Y; ) {
                var X = 2 * (U + 1) - 1
                  , we = k[X]
                  , De = X + 1
                  , ee = k[De];
                if (0 > o(we, O))
                    De < B && 0 > o(ee, we) ? (k[U] = ee,
                    k[De] = O,
                    U = De) : (k[U] = we,
                    k[X] = O,
                    U = X);
                else if (De < B && 0 > o(ee, O))
                    k[U] = ee,
                    k[De] = O,
                    U = De;
                else
                    break e
            }
        }
        return N
    }
    function o(k, N) {
        var O = k.sortIndex - N.sortIndex;
        return O !== 0 ? O : k.id - N.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var s = Date
          , a = s.now();
        e.unstable_now = function() {
            return s.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , d = null
      , f = 3
      , h = !1
      , x = !1
      , g = !1
      , w = typeof setTimeout == "function" ? setTimeout : null
      , m = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(k) {
        for (var N = n(u); N !== null; ) {
            if (N.callback === null)
                r(u);
            else if (N.startTime <= k)
                r(u),
                N.sortIndex = N.expirationTime,
                t(l, N);
            else
                break;
            N = n(u)
        }
    }
    function b(k) {
        if (g = !1,
        y(k),
        !x)
            if (n(l) !== null)
                x = !0,
                $(C);
            else {
                var N = n(u);
                N !== null && F(b, N.startTime - k)
            }
    }
    function C(k, N) {
        x = !1,
        g && (g = !1,
        m(P),
        P = -1),
        h = !0;
        var O = f;
        try {
            for (y(N),
            d = n(l); d !== null && (!(d.expirationTime > N) || k && !z()); ) {
                var U = d.callback;
                if (typeof U == "function") {
                    d.callback = null,
                    f = d.priorityLevel;
                    var B = U(d.expirationTime <= N);
                    N = e.unstable_now(),
                    typeof B == "function" ? d.callback = B : d === n(l) && r(l),
                    y(N)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var Y = !0;
            else {
                var X = n(u);
                X !== null && F(b, X.startTime - N),
                Y = !1
            }
            return Y
        } finally {
            d = null,
            f = O,
            h = !1
        }
    }
    var E = !1
      , T = null
      , P = -1
      , M = 5
      , j = -1;
    function z() {
        return !(e.unstable_now() - j < M)
    }
    function I() {
        if (T !== null) {
            var k = e.unstable_now();
            j = k;
            var N = !0;
            try {
                N = T(!0, k)
            } finally {
                N ? G() : (E = !1,
                T = null)
            }
        } else
            E = !1
    }
    var G;
    if (typeof p == "function")
        G = function() {
            p(I)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var L = new MessageChannel
          , Q = L.port2;
        L.port1.onmessage = I,
        G = function() {
            Q.postMessage(null)
        }
    } else
        G = function() {
            w(I, 0)
        }
        ;
    function $(k) {
        T = k,
        E || (E = !0,
        G())
    }
    function F(k, N) {
        P = w(function() {
            k(e.unstable_now())
        }, N)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(k) {
        k.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        x || h || (x = !0,
        $(C))
    }
    ,
    e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < k ? Math.floor(1e3 / k) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(k) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var N = 3;
            break;
        default:
            N = f
        }
        var O = f;
        f = N;
        try {
            return k()
        } finally {
            f = O
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(k, N) {
        switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            k = 3
        }
        var O = f;
        f = k;
        try {
            return N()
        } finally {
            f = O
        }
    }
    ,
    e.unstable_scheduleCallback = function(k, N, O) {
        var U = e.unstable_now();
        switch (typeof O == "object" && O !== null ? (O = O.delay,
        O = typeof O == "number" && 0 < O ? U + O : U) : O = U,
        k) {
        case 1:
            var B = -1;
            break;
        case 2:
            B = 250;
            break;
        case 5:
            B = 1073741823;
            break;
        case 4:
            B = 1e4;
            break;
        default:
            B = 5e3
        }
        return B = O + B,
        k = {
            id: c++,
            callback: N,
            priorityLevel: k,
            startTime: O,
            expirationTime: B,
            sortIndex: -1
        },
        O > U ? (k.sortIndex = O,
        t(u, k),
        n(l) === null && k === n(u) && (g ? (m(P),
        P = -1) : g = !0,
        F(b, O - U))) : (k.sortIndex = B,
        t(l, k),
        x || h || (x = !0,
        $(C))),
        k
    }
    ,
    e.unstable_shouldYield = z,
    e.unstable_wrapCallback = function(k) {
        var N = f;
        return function() {
            var O = f;
            f = N;
            try {
                return k.apply(this, arguments)
            } finally {
                f = O
            }
        }
    }
}
)(Yg);
Qg.exports = Yg;
var vS = Qg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xS = S
  , ut = vS;
function D(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var qg = new Set
  , ji = {};
function Br(e, t) {
    Do(e, t),
    Do(e + "Capture", t)
}
function Do(e, t) {
    for (ji[e] = t,
    e = 0; e < t.length; e++)
        qg.add(t[e])
}
var pn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , zu = Object.prototype.hasOwnProperty
  , wS = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , bh = {}
  , Ch = {};
function SS(e) {
    return zu.call(Ch, e) ? !0 : zu.call(bh, e) ? !1 : wS.test(e) ? Ch[e] = !0 : (bh[e] = !0,
    !1)
}
function bS(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function CS(e, t, n, r) {
    if (t === null || typeof t > "u" || bS(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ye(e, t, n, r, o, i, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = o,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = s
}
var je = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    je[e] = new Ye(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    je[t] = new Ye(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    je[e] = new Ye(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    je[e] = new Ye(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    je[e] = new Ye(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    je[e] = new Ye(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    je[e] = new Ye(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    je[e] = new Ye(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    je[e] = new Ye(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Td = /[\-:]([a-z])/g;
function Pd(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Td, Pd);
    je[t] = new Ye(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Td, Pd);
    je[t] = new Ye(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Td, Pd);
    je[t] = new Ye(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    je[e] = new Ye(e,1,!1,e.toLowerCase(),null,!1,!1)
});
je.xlinkHref = new Ye("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    je[e] = new Ye(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function kd(e, t, n, r) {
    var o = je.hasOwnProperty(t) ? je[t] : null;
    (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (CS(t, n, o, r) && (n = null),
    r || o === null ? SS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
    r = o.attributeNamespace,
    n === null ? e.removeAttribute(t) : (o = o.type,
    n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var Sn = xS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Cs = Symbol.for("react.element")
  , Xr = Symbol.for("react.portal")
  , Zr = Symbol.for("react.fragment")
  , Ad = Symbol.for("react.strict_mode")
  , Bu = Symbol.for("react.profiler")
  , Xg = Symbol.for("react.provider")
  , Zg = Symbol.for("react.context")
  , Nd = Symbol.for("react.forward_ref")
  , $u = Symbol.for("react.suspense")
  , Uu = Symbol.for("react.suspense_list")
  , Rd = Symbol.for("react.memo")
  , Ln = Symbol.for("react.lazy")
  , Jg = Symbol.for("react.offscreen")
  , Eh = Symbol.iterator;
function ni(e) {
    return e === null || typeof e != "object" ? null : (e = Eh && e[Eh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var pe = Object.assign, Hl;
function hi(e) {
    if (Hl === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Hl = t && t[1] || ""
        }
    return `
` + Hl + e
}
var Kl = !1;
function Gl(e, t) {
    if (!e || Kl)
        return "";
    Kl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var o = u.stack.split(`
`), i = r.stack.split(`
`), s = o.length - 1, a = i.length - 1; 1 <= s && 0 <= a && o[s] !== i[a]; )
                a--;
            for (; 1 <= s && 0 <= a; s--,
            a--)
                if (o[s] !== i[a]) {
                    if (s !== 1 || a !== 1)
                        do
                            if (s--,
                            a--,
                            0 > a || o[s] !== i[a]) {
                                var l = `
` + o[s].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= s && 0 <= a);
                    break
                }
        }
    } finally {
        Kl = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? hi(e) : ""
}
function ES(e) {
    switch (e.tag) {
    case 5:
        return hi(e.type);
    case 16:
        return hi("Lazy");
    case 13:
        return hi("Suspense");
    case 19:
        return hi("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Gl(e.type, !1),
        e;
    case 11:
        return e = Gl(e.type.render, !1),
        e;
    case 1:
        return e = Gl(e.type, !0),
        e;
    default:
        return ""
    }
}
function Wu(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case Zr:
        return "Fragment";
    case Xr:
        return "Portal";
    case Bu:
        return "Profiler";
    case Ad:
        return "StrictMode";
    case $u:
        return "Suspense";
    case Uu:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Zg:
            return (e.displayName || "Context") + ".Consumer";
        case Xg:
            return (e._context.displayName || "Context") + ".Provider";
        case Nd:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Rd:
            return t = e.displayName || null,
            t !== null ? t : Wu(e.type) || "Memo";
        case Ln:
            t = e._payload,
            e = e._init;
            try {
                return Wu(e(t))
            } catch {}
        }
    return null
}
function TS(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return Wu(t);
    case 8:
        return t === Ad ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function nr(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function ey(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function PS(e) {
    var t = ey(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var o = n.get
          , i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return o.call(this)
            },
            set: function(s) {
                r = "" + s,
                i.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function Es(e) {
    e._valueTracker || (e._valueTracker = PS(e))
}
function ty(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = ey(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function pa(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Hu(e, t) {
    var n = t.checked;
    return pe({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Th(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = nr(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function ny(e, t) {
    t = t.checked,
    t != null && kd(e, "checked", t, !1)
}
function Ku(e, t) {
    ny(e, t);
    var n = nr(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Gu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Gu(e, t.type, nr(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function Ph(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function Gu(e, t, n) {
    (t !== "number" || pa(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var pi = Array.isArray;
function mo(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var o = 0; o < n.length; o++)
            t["$" + n[o]] = !0;
        for (n = 0; n < e.length; n++)
            o = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== o && (e[n].selected = o),
            o && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + nr(n),
        t = null,
        o = 0; o < e.length; o++) {
            if (e[o].value === n) {
                e[o].selected = !0,
                r && (e[o].defaultSelected = !0);
                return
            }
            t !== null || e[o].disabled || (t = e[o])
        }
        t !== null && (t.selected = !0)
    }
}
function Qu(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(D(91));
    return pe({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function kh(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(D(92));
            if (pi(n)) {
                if (1 < n.length)
                    throw Error(D(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: nr(n)
    }
}
function ry(e, t) {
    var n = nr(t.value)
      , r = nr(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Ah(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function oy(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Yu(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? oy(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Ts, iy = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, o)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Ts = Ts || document.createElement("div"),
        Ts.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Ts.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Di(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var vi = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , kS = ["Webkit", "ms", "Moz", "O"];
Object.keys(vi).forEach(function(e) {
    kS.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        vi[t] = vi[e]
    })
});
function sy(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || vi.hasOwnProperty(e) && vi[e] ? ("" + t).trim() : t + "px"
}
function ay(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , o = sy(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, o) : e[n] = o
        }
}
var AS = pe({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function qu(e, t) {
    if (t) {
        if (AS[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(D(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(D(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(D(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(D(62))
    }
}
function Xu(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var Zu = null;
function Md(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Ju = null
  , go = null
  , yo = null;
function Nh(e) {
    if (e = us(e)) {
        if (typeof Ju != "function")
            throw Error(D(280));
        var t = e.stateNode;
        t && (t = al(t),
        Ju(e.stateNode, e.type, t))
    }
}
function ly(e) {
    go ? yo ? yo.push(e) : yo = [e] : go = e
}
function uy() {
    if (go) {
        var e = go
          , t = yo;
        if (yo = go = null,
        Nh(e),
        t)
            for (e = 0; e < t.length; e++)
                Nh(t[e])
    }
}
function cy(e, t) {
    return e(t)
}
function dy() {}
var Ql = !1;
function fy(e, t, n) {
    if (Ql)
        return e(t, n);
    Ql = !0;
    try {
        return cy(e, t, n)
    } finally {
        Ql = !1,
        (go !== null || yo !== null) && (dy(),
        uy())
    }
}
function Li(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = al(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(D(231, t, typeof n));
    return n
}
var ec = !1;
if (pn)
    try {
        var ri = {};
        Object.defineProperty(ri, "passive", {
            get: function() {
                ec = !0
            }
        }),
        window.addEventListener("test", ri, ri),
        window.removeEventListener("test", ri, ri)
    } catch {
        ec = !1
    }
function NS(e, t, n, r, o, i, s, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var xi = !1
  , ma = null
  , ga = !1
  , tc = null
  , RS = {
    onError: function(e) {
        xi = !0,
        ma = e
    }
};
function MS(e, t, n, r, o, i, s, a, l) {
    xi = !1,
    ma = null,
    NS.apply(RS, arguments)
}
function jS(e, t, n, r, o, i, s, a, l) {
    if (MS.apply(this, arguments),
    xi) {
        if (xi) {
            var u = ma;
            xi = !1,
            ma = null
        } else
            throw Error(D(198));
        ga || (ga = !0,
        tc = u)
    }
}
function $r(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function hy(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Rh(e) {
    if ($r(e) !== e)
        throw Error(D(188))
}
function DS(e) {
    var t = e.alternate;
    if (!t) {
        if (t = $r(e),
        t === null)
            throw Error(D(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var o = n.return;
        if (o === null)
            break;
        var i = o.alternate;
        if (i === null) {
            if (r = o.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (o.child === i.child) {
            for (i = o.child; i; ) {
                if (i === n)
                    return Rh(o),
                    e;
                if (i === r)
                    return Rh(o),
                    t;
                i = i.sibling
            }
            throw Error(D(188))
        }
        if (n.return !== r.return)
            n = o,
            r = i;
        else {
            for (var s = !1, a = o.child; a; ) {
                if (a === n) {
                    s = !0,
                    n = o,
                    r = i;
                    break
                }
                if (a === r) {
                    s = !0,
                    r = o,
                    n = i;
                    break
                }
                a = a.sibling
            }
            if (!s) {
                for (a = i.child; a; ) {
                    if (a === n) {
                        s = !0,
                        n = i,
                        r = o;
                        break
                    }
                    if (a === r) {
                        s = !0,
                        r = i,
                        n = o;
                        break
                    }
                    a = a.sibling
                }
                if (!s)
                    throw Error(D(189))
            }
        }
        if (n.alternate !== r)
            throw Error(D(190))
    }
    if (n.tag !== 3)
        throw Error(D(188));
    return n.stateNode.current === n ? e : t
}
function py(e) {
    return e = DS(e),
    e !== null ? my(e) : null
}
function my(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = my(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var gy = ut.unstable_scheduleCallback
  , Mh = ut.unstable_cancelCallback
  , LS = ut.unstable_shouldYield
  , OS = ut.unstable_requestPaint
  , ve = ut.unstable_now
  , IS = ut.unstable_getCurrentPriorityLevel
  , jd = ut.unstable_ImmediatePriority
  , yy = ut.unstable_UserBlockingPriority
  , ya = ut.unstable_NormalPriority
  , _S = ut.unstable_LowPriority
  , vy = ut.unstable_IdlePriority
  , rl = null
  , Zt = null;
function VS(e) {
    if (Zt && typeof Zt.onCommitFiberRoot == "function")
        try {
            Zt.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Vt = Math.clz32 ? Math.clz32 : BS
  , FS = Math.log
  , zS = Math.LN2;
function BS(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (FS(e) / zS | 0) | 0
}
var Ps = 64
  , ks = 4194304;
function mi(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function va(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , o = e.suspendedLanes
      , i = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var a = s & ~o;
        a !== 0 ? r = mi(a) : (i &= s,
        i !== 0 && (r = mi(i)))
    } else
        s = n & ~o,
        s !== 0 ? r = mi(s) : i !== 0 && (r = mi(i));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
    i = t & -t,
    o >= i || o === 16 && (i & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Vt(t),
            o = 1 << n,
            r |= e[n],
            t &= ~o;
    return r
}
function $S(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function US(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var s = 31 - Vt(i)
          , a = 1 << s
          , l = o[s];
        l === -1 ? (!(a & n) || a & r) && (o[s] = $S(a, t)) : l <= t && (e.expiredLanes |= a),
        i &= ~a
    }
}
function nc(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function xy() {
    var e = Ps;
    return Ps <<= 1,
    !(Ps & 4194240) && (Ps = 64),
    e
}
function Yl(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function as(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Vt(t),
    e[t] = n
}
function WS(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var o = 31 - Vt(n)
          , i = 1 << o;
        t[o] = 0,
        r[o] = -1,
        e[o] = -1,
        n &= ~i
    }
}
function Dd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Vt(n)
          , o = 1 << r;
        o & t | e[r] & t && (e[r] |= t),
        n &= ~o
    }
}
var te = 0;
function wy(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Sy, Ld, by, Cy, Ey, rc = !1, As = [], Gn = null, Qn = null, Yn = null, Oi = new Map, Ii = new Map, In = [], HS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function jh(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Gn = null;
        break;
    case "dragenter":
    case "dragleave":
        Qn = null;
        break;
    case "mouseover":
    case "mouseout":
        Yn = null;
        break;
    case "pointerover":
    case "pointerout":
        Oi.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Ii.delete(t.pointerId)
    }
}
function oi(e, t, n, r, o, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [o]
    },
    t !== null && (t = us(t),
    t !== null && Ld(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    o !== null && t.indexOf(o) === -1 && t.push(o),
    e)
}
function KS(e, t, n, r, o) {
    switch (t) {
    case "focusin":
        return Gn = oi(Gn, e, t, n, r, o),
        !0;
    case "dragenter":
        return Qn = oi(Qn, e, t, n, r, o),
        !0;
    case "mouseover":
        return Yn = oi(Yn, e, t, n, r, o),
        !0;
    case "pointerover":
        var i = o.pointerId;
        return Oi.set(i, oi(Oi.get(i) || null, e, t, n, r, o)),
        !0;
    case "gotpointercapture":
        return i = o.pointerId,
        Ii.set(i, oi(Ii.get(i) || null, e, t, n, r, o)),
        !0
    }
    return !1
}
function Ty(e) {
    var t = Sr(e.target);
    if (t !== null) {
        var n = $r(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = hy(n),
                t !== null) {
                    e.blockedOn = t,
                    Ey(e.priority, function() {
                        by(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ys(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = oc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Zu = r,
            n.target.dispatchEvent(r),
            Zu = null
        } else
            return t = us(n),
            t !== null && Ld(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Dh(e, t, n) {
    Ys(e) && n.delete(t)
}
function GS() {
    rc = !1,
    Gn !== null && Ys(Gn) && (Gn = null),
    Qn !== null && Ys(Qn) && (Qn = null),
    Yn !== null && Ys(Yn) && (Yn = null),
    Oi.forEach(Dh),
    Ii.forEach(Dh)
}
function ii(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    rc || (rc = !0,
    ut.unstable_scheduleCallback(ut.unstable_NormalPriority, GS)))
}
function _i(e) {
    function t(o) {
        return ii(o, e)
    }
    if (0 < As.length) {
        ii(As[0], e);
        for (var n = 1; n < As.length; n++) {
            var r = As[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Gn !== null && ii(Gn, e),
    Qn !== null && ii(Qn, e),
    Yn !== null && ii(Yn, e),
    Oi.forEach(t),
    Ii.forEach(t),
    n = 0; n < In.length; n++)
        r = In[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < In.length && (n = In[0],
    n.blockedOn === null); )
        Ty(n),
        n.blockedOn === null && In.shift()
}
var vo = Sn.ReactCurrentBatchConfig
  , xa = !0;
function QS(e, t, n, r) {
    var o = te
      , i = vo.transition;
    vo.transition = null;
    try {
        te = 1,
        Od(e, t, n, r)
    } finally {
        te = o,
        vo.transition = i
    }
}
function YS(e, t, n, r) {
    var o = te
      , i = vo.transition;
    vo.transition = null;
    try {
        te = 4,
        Od(e, t, n, r)
    } finally {
        te = o,
        vo.transition = i
    }
}
function Od(e, t, n, r) {
    if (xa) {
        var o = oc(e, t, n, r);
        if (o === null)
            iu(e, t, r, wa, n),
            jh(e, r);
        else if (KS(o, e, t, n, r))
            r.stopPropagation();
        else if (jh(e, r),
        t & 4 && -1 < HS.indexOf(e)) {
            for (; o !== null; ) {
                var i = us(o);
                if (i !== null && Sy(i),
                i = oc(e, t, n, r),
                i === null && iu(e, t, r, wa, n),
                i === o)
                    break;
                o = i
            }
            o !== null && r.stopPropagation()
        } else
            iu(e, t, r, null, n)
    }
}
var wa = null;
function oc(e, t, n, r) {
    if (wa = null,
    e = Md(r),
    e = Sr(e),
    e !== null)
        if (t = $r(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = hy(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return wa = e,
    null
}
function Py(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (IS()) {
        case jd:
            return 1;
        case yy:
            return 4;
        case ya:
        case _S:
            return 16;
        case vy:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Un = null
  , Id = null
  , qs = null;
function ky() {
    if (qs)
        return qs;
    var e, t = Id, n = t.length, r, o = "value"in Un ? Un.value : Un.textContent, i = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === o[i - r]; r++)
        ;
    return qs = o.slice(e, 1 < r ? 1 - r : void 0)
}
function Xs(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Ns() {
    return !0
}
function Lh() {
    return !1
}
function ft(e) {
    function t(n, r, o, i, s) {
        this._reactName = n,
        this._targetInst = o,
        this.type = r,
        this.nativeEvent = i,
        this.target = s,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(i) : i[a]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Ns : Lh,
        this.isPropagationStopped = Lh,
        this
    }
    return pe(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Ns)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Ns)
        },
        persist: function() {},
        isPersistent: Ns
    }),
    t
}
var Ho = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, _d = ft(Ho), ls = pe({}, Ho, {
    view: 0,
    detail: 0
}), qS = ft(ls), ql, Xl, si, ol = pe({}, ls, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Vd,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== si && (si && e.type === "mousemove" ? (ql = e.screenX - si.screenX,
        Xl = e.screenY - si.screenY) : Xl = ql = 0,
        si = e),
        ql)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Xl
    }
}), Oh = ft(ol), XS = pe({}, ol, {
    dataTransfer: 0
}), ZS = ft(XS), JS = pe({}, ls, {
    relatedTarget: 0
}), Zl = ft(JS), eb = pe({}, Ho, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), tb = ft(eb), nb = pe({}, Ho, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), rb = ft(nb), ob = pe({}, Ho, {
    data: 0
}), Ih = ft(ob), ib = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, sb = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, ab = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function lb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ab[e]) ? !!t[e] : !1
}
function Vd() {
    return lb
}
var ub = pe({}, ls, {
    key: function(e) {
        if (e.key) {
            var t = ib[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = Xs(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? sb[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vd,
    charCode: function(e) {
        return e.type === "keypress" ? Xs(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? Xs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , cb = ft(ub)
  , db = pe({}, ol, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , _h = ft(db)
  , fb = pe({}, ls, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vd
})
  , hb = ft(fb)
  , pb = pe({}, Ho, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , mb = ft(pb)
  , gb = pe({}, ol, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , yb = ft(gb)
  , vb = [9, 13, 27, 32]
  , Fd = pn && "CompositionEvent"in window
  , wi = null;
pn && "documentMode"in document && (wi = document.documentMode);
var xb = pn && "TextEvent"in window && !wi
  , Ay = pn && (!Fd || wi && 8 < wi && 11 >= wi)
  , Vh = " "
  , Fh = !1;
function Ny(e, t) {
    switch (e) {
    case "keyup":
        return vb.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Ry(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Jr = !1;
function wb(e, t) {
    switch (e) {
    case "compositionend":
        return Ry(t);
    case "keypress":
        return t.which !== 32 ? null : (Fh = !0,
        Vh);
    case "textInput":
        return e = t.data,
        e === Vh && Fh ? null : e;
    default:
        return null
    }
}
function Sb(e, t) {
    if (Jr)
        return e === "compositionend" || !Fd && Ny(e, t) ? (e = ky(),
        qs = Id = Un = null,
        Jr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Ay && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var bb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function zh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!bb[e.type] : t === "textarea"
}
function My(e, t, n, r) {
    ly(r),
    t = Sa(t, "onChange"),
    0 < t.length && (n = new _d("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Si = null
  , Vi = null;
function Cb(e) {
    $y(e, 0)
}
function il(e) {
    var t = no(e);
    if (ty(t))
        return e
}
function Eb(e, t) {
    if (e === "change")
        return t
}
var jy = !1;
if (pn) {
    var Jl;
    if (pn) {
        var eu = "oninput"in document;
        if (!eu) {
            var Bh = document.createElement("div");
            Bh.setAttribute("oninput", "return;"),
            eu = typeof Bh.oninput == "function"
        }
        Jl = eu
    } else
        Jl = !1;
    jy = Jl && (!document.documentMode || 9 < document.documentMode)
}
function $h() {
    Si && (Si.detachEvent("onpropertychange", Dy),
    Vi = Si = null)
}
function Dy(e) {
    if (e.propertyName === "value" && il(Vi)) {
        var t = [];
        My(t, Vi, e, Md(e)),
        fy(Cb, t)
    }
}
function Tb(e, t, n) {
    e === "focusin" ? ($h(),
    Si = t,
    Vi = n,
    Si.attachEvent("onpropertychange", Dy)) : e === "focusout" && $h()
}
function Pb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return il(Vi)
}
function kb(e, t) {
    if (e === "click")
        return il(t)
}
function Ab(e, t) {
    if (e === "input" || e === "change")
        return il(t)
}
function Nb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Bt = typeof Object.is == "function" ? Object.is : Nb;
function Fi(e, t) {
    if (Bt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var o = n[r];
        if (!zu.call(t, o) || !Bt(e[o], t[o]))
            return !1
    }
    return !0
}
function Uh(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function Wh(e, t) {
    var n = Uh(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Uh(n)
    }
}
function Ly(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ly(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Oy() {
    for (var e = window, t = pa(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = pa(e.document)
    }
    return t
}
function zd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Rb(e) {
    var t = Oy()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ly(n.ownerDocument.documentElement, n)) {
        if (r !== null && zd(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var o = n.textContent.length
                  , i = Math.min(r.start, o);
                r = r.end === void 0 ? i : Math.min(r.end, o),
                !e.extend && i > r && (o = r,
                r = i,
                i = o),
                o = Wh(n, i);
                var s = Wh(n, r);
                o && s && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(o.node, o.offset),
                e.removeAllRanges(),
                i > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Mb = pn && "documentMode"in document && 11 >= document.documentMode
  , eo = null
  , ic = null
  , bi = null
  , sc = !1;
function Hh(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sc || eo == null || eo !== pa(r) || (r = eo,
    "selectionStart"in r && zd(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    bi && Fi(bi, r) || (bi = r,
    r = Sa(ic, "onSelect"),
    0 < r.length && (t = new _d("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = eo)))
}
function Rs(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var to = {
    animationend: Rs("Animation", "AnimationEnd"),
    animationiteration: Rs("Animation", "AnimationIteration"),
    animationstart: Rs("Animation", "AnimationStart"),
    transitionend: Rs("Transition", "TransitionEnd")
}
  , tu = {}
  , Iy = {};
pn && (Iy = document.createElement("div").style,
"AnimationEvent"in window || (delete to.animationend.animation,
delete to.animationiteration.animation,
delete to.animationstart.animation),
"TransitionEvent"in window || delete to.transitionend.transition);
function sl(e) {
    if (tu[e])
        return tu[e];
    if (!to[e])
        return e;
    var t = to[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Iy)
            return tu[e] = t[n];
    return e
}
var _y = sl("animationend")
  , Vy = sl("animationiteration")
  , Fy = sl("animationstart")
  , zy = sl("transitionend")
  , By = new Map
  , Kh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function cr(e, t) {
    By.set(e, t),
    Br(t, [e])
}
for (var nu = 0; nu < Kh.length; nu++) {
    var ru = Kh[nu]
      , jb = ru.toLowerCase()
      , Db = ru[0].toUpperCase() + ru.slice(1);
    cr(jb, "on" + Db)
}
cr(_y, "onAnimationEnd");
cr(Vy, "onAnimationIteration");
cr(Fy, "onAnimationStart");
cr("dblclick", "onDoubleClick");
cr("focusin", "onFocus");
cr("focusout", "onBlur");
cr(zy, "onTransitionEnd");
Do("onMouseEnter", ["mouseout", "mouseover"]);
Do("onMouseLeave", ["mouseout", "mouseover"]);
Do("onPointerEnter", ["pointerout", "pointerover"]);
Do("onPointerLeave", ["pointerout", "pointerover"]);
Br("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Br("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Br("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Br("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Br("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Br("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var gi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , Lb = new Set("cancel close invalid load scroll toggle".split(" ").concat(gi));
function Gh(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    jS(r, t, void 0, e),
    e.currentTarget = null
}
function $y(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , o = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var a = r[s]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== i && o.isPropagationStopped())
                        break e;
                    Gh(o, a, u),
                    i = l
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (a = r[s],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== i && o.isPropagationStopped())
                        break e;
                    Gh(o, a, u),
                    i = l
                }
        }
    }
    if (ga)
        throw e = tc,
        ga = !1,
        tc = null,
        e
}
function se(e, t) {
    var n = t[dc];
    n === void 0 && (n = t[dc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Uy(t, e, 2, !1),
    n.add(r))
}
function ou(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Uy(n, e, r, t)
}
var Ms = "_reactListening" + Math.random().toString(36).slice(2);
function zi(e) {
    if (!e[Ms]) {
        e[Ms] = !0,
        qg.forEach(function(n) {
            n !== "selectionchange" && (Lb.has(n) || ou(n, !1, e),
            ou(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Ms] || (t[Ms] = !0,
        ou("selectionchange", !1, t))
    }
}
function Uy(e, t, n, r) {
    switch (Py(t)) {
    case 1:
        var o = QS;
        break;
    case 4:
        o = YS;
        break;
    default:
        o = Od
    }
    n = o.bind(null, t, n, e),
    o = void 0,
    !ec || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
    r ? o !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
        passive: o
    }) : e.addEventListener(t, n, !1)
}
function iu(e, t, n, r, o) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var a = r.stateNode.containerInfo;
                if (a === o || a.nodeType === 8 && a.parentNode === o)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var l = s.tag;
                        if ((l === 3 || l === 4) && (l = s.stateNode.containerInfo,
                        l === o || l.nodeType === 8 && l.parentNode === o))
                            return;
                        s = s.return
                    }
                for (; a !== null; ) {
                    if (s = Sr(a),
                    s === null)
                        return;
                    if (l = s.tag,
                    l === 5 || l === 6) {
                        r = i = s;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    fy(function() {
        var u = i
          , c = Md(n)
          , d = [];
        e: {
            var f = By.get(e);
            if (f !== void 0) {
                var h = _d
                  , x = e;
                switch (e) {
                case "keypress":
                    if (Xs(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    h = cb;
                    break;
                case "focusin":
                    x = "focus",
                    h = Zl;
                    break;
                case "focusout":
                    x = "blur",
                    h = Zl;
                    break;
                case "beforeblur":
                case "afterblur":
                    h = Zl;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    h = Oh;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    h = ZS;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    h = hb;
                    break;
                case _y:
                case Vy:
                case Fy:
                    h = tb;
                    break;
                case zy:
                    h = mb;
                    break;
                case "scroll":
                    h = qS;
                    break;
                case "wheel":
                    h = yb;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    h = rb;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    h = _h
                }
                var g = (t & 4) !== 0
                  , w = !g && e === "scroll"
                  , m = g ? f !== null ? f + "Capture" : null : f;
                g = [];
                for (var p = u, y; p !== null; ) {
                    y = p;
                    var b = y.stateNode;
                    if (y.tag === 5 && b !== null && (y = b,
                    m !== null && (b = Li(p, m),
                    b != null && g.push(Bi(p, b, y)))),
                    w)
                        break;
                    p = p.return
                }
                0 < g.length && (f = new h(f,x,null,n,c),
                d.push({
                    event: f,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                h = e === "mouseout" || e === "pointerout",
                f && n !== Zu && (x = n.relatedTarget || n.fromElement) && (Sr(x) || x[mn]))
                    break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window,
                h ? (x = n.relatedTarget || n.toElement,
                h = u,
                x = x ? Sr(x) : null,
                x !== null && (w = $r(x),
                x !== w || x.tag !== 5 && x.tag !== 6) && (x = null)) : (h = null,
                x = u),
                h !== x)) {
                    if (g = Oh,
                    b = "onMouseLeave",
                    m = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = _h,
                    b = "onPointerLeave",
                    m = "onPointerEnter",
                    p = "pointer"),
                    w = h == null ? f : no(h),
                    y = x == null ? f : no(x),
                    f = new g(b,p + "leave",h,n,c),
                    f.target = w,
                    f.relatedTarget = y,
                    b = null,
                    Sr(c) === u && (g = new g(m,p + "enter",x,n,c),
                    g.target = y,
                    g.relatedTarget = w,
                    b = g),
                    w = b,
                    h && x)
                        t: {
                            for (g = h,
                            m = x,
                            p = 0,
                            y = g; y; y = Yr(y))
                                p++;
                            for (y = 0,
                            b = m; b; b = Yr(b))
                                y++;
                            for (; 0 < p - y; )
                                g = Yr(g),
                                p--;
                            for (; 0 < y - p; )
                                m = Yr(m),
                                y--;
                            for (; p--; ) {
                                if (g === m || m !== null && g === m.alternate)
                                    break t;
                                g = Yr(g),
                                m = Yr(m)
                            }
                            g = null
                        }
                    else
                        g = null;
                    h !== null && Qh(d, f, h, g, !1),
                    x !== null && w !== null && Qh(d, w, x, g, !0)
                }
            }
            e: {
                if (f = u ? no(u) : window,
                h = f.nodeName && f.nodeName.toLowerCase(),
                h === "select" || h === "input" && f.type === "file")
                    var C = Eb;
                else if (zh(f))
                    if (jy)
                        C = Ab;
                    else {
                        C = Pb;
                        var E = Tb
                    }
                else
                    (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = kb);
                if (C && (C = C(e, u))) {
                    My(d, C, n, c);
                    break e
                }
                E && E(e, f, u),
                e === "focusout" && (E = f._wrapperState) && E.controlled && f.type === "number" && Gu(f, "number", f.value)
            }
            switch (E = u ? no(u) : window,
            e) {
            case "focusin":
                (zh(E) || E.contentEditable === "true") && (eo = E,
                ic = u,
                bi = null);
                break;
            case "focusout":
                bi = ic = eo = null;
                break;
            case "mousedown":
                sc = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                sc = !1,
                Hh(d, n, c);
                break;
            case "selectionchange":
                if (Mb)
                    break;
            case "keydown":
            case "keyup":
                Hh(d, n, c)
            }
            var T;
            if (Fd)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var P = "onCompositionStart";
                        break e;
                    case "compositionend":
                        P = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        P = "onCompositionUpdate";
                        break e
                    }
                    P = void 0
                }
            else
                Jr ? Ny(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
            P && (Ay && n.locale !== "ko" && (Jr || P !== "onCompositionStart" ? P === "onCompositionEnd" && Jr && (T = ky()) : (Un = c,
            Id = "value"in Un ? Un.value : Un.textContent,
            Jr = !0)),
            E = Sa(u, P),
            0 < E.length && (P = new Ih(P,e,null,n,c),
            d.push({
                event: P,
                listeners: E
            }),
            T ? P.data = T : (T = Ry(n),
            T !== null && (P.data = T)))),
            (T = xb ? wb(e, n) : Sb(e, n)) && (u = Sa(u, "onBeforeInput"),
            0 < u.length && (c = new Ih("onBeforeInput","beforeinput",null,n,c),
            d.push({
                event: c,
                listeners: u
            }),
            c.data = T))
        }
        $y(d, t)
    })
}
function Bi(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Sa(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var o = e
          , i = o.stateNode;
        o.tag === 5 && i !== null && (o = i,
        i = Li(e, n),
        i != null && r.unshift(Bi(e, i, o)),
        i = Li(e, t),
        i != null && r.push(Bi(e, i, o))),
        e = e.return
    }
    return r
}
function Yr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Qh(e, t, n, r, o) {
    for (var i = t._reactName, s = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        o ? (l = Li(n, i),
        l != null && s.unshift(Bi(n, l, a))) : o || (l = Li(n, i),
        l != null && s.push(Bi(n, l, a)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var Ob = /\r\n?/g
  , Ib = /\u0000|\uFFFD/g;
function Yh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ob, `
`).replace(Ib, "")
}
function js(e, t, n) {
    if (t = Yh(t),
    Yh(e) !== t && n)
        throw Error(D(425))
}
function ba() {}
var ac = null
  , lc = null;
function uc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var cc = typeof setTimeout == "function" ? setTimeout : void 0
  , _b = typeof clearTimeout == "function" ? clearTimeout : void 0
  , qh = typeof Promise == "function" ? Promise : void 0
  , Vb = typeof queueMicrotask == "function" ? queueMicrotask : typeof qh < "u" ? function(e) {
    return qh.resolve(null).then(e).catch(Fb)
}
: cc;
function Fb(e) {
    setTimeout(function() {
        throw e
    })
}
function su(e, t) {
    var n = t
      , r = 0;
    do {
        var o = n.nextSibling;
        if (e.removeChild(n),
        o && o.nodeType === 8)
            if (n = o.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(o),
                    _i(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = o
    } while (n);
    _i(t)
}
function qn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Xh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Ko = Math.random().toString(36).slice(2)
  , Xt = "__reactFiber$" + Ko
  , $i = "__reactProps$" + Ko
  , mn = "__reactContainer$" + Ko
  , dc = "__reactEvents$" + Ko
  , zb = "__reactListeners$" + Ko
  , Bb = "__reactHandles$" + Ko;
function Sr(e) {
    var t = e[Xt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[mn] || n[Xt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Xh(e); e !== null; ) {
                    if (n = e[Xt])
                        return n;
                    e = Xh(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function us(e) {
    return e = e[Xt] || e[mn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function no(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(D(33))
}
function al(e) {
    return e[$i] || null
}
var fc = []
  , ro = -1;
function dr(e) {
    return {
        current: e
    }
}
function ae(e) {
    0 > ro || (e.current = fc[ro],
    fc[ro] = null,
    ro--)
}
function re(e, t) {
    ro++,
    fc[ro] = e.current,
    e.current = t
}
var rr = {}
  , Be = dr(rr)
  , Je = dr(!1)
  , Or = rr;
function Lo(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return rr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var o = {}, i;
    for (i in n)
        o[i] = t[i];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = o),
    o
}
function et(e) {
    return e = e.childContextTypes,
    e != null
}
function Ca() {
    ae(Je),
    ae(Be)
}
function Zh(e, t, n) {
    if (Be.current !== rr)
        throw Error(D(168));
    re(Be, t),
    re(Je, n)
}
function Wy(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var o in r)
        if (!(o in t))
            throw Error(D(108, TS(e) || "Unknown", o));
    return pe({}, n, r)
}
function Ea(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || rr,
    Or = Be.current,
    re(Be, e),
    re(Je, Je.current),
    !0
}
function Jh(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(D(169));
    n ? (e = Wy(e, t, Or),
    r.__reactInternalMemoizedMergedChildContext = e,
    ae(Je),
    ae(Be),
    re(Be, e)) : ae(Je),
    re(Je, n)
}
var un = null
  , ll = !1
  , au = !1;
function Hy(e) {
    un === null ? un = [e] : un.push(e)
}
function $b(e) {
    ll = !0,
    Hy(e)
}
function fr() {
    if (!au && un !== null) {
        au = !0;
        var e = 0
          , t = te;
        try {
            var n = un;
            for (te = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            un = null,
            ll = !1
        } catch (o) {
            throw un !== null && (un = un.slice(e + 1)),
            gy(jd, fr),
            o
        } finally {
            te = t,
            au = !1
        }
    }
    return null
}
var oo = []
  , io = 0
  , Ta = null
  , Pa = 0
  , gt = []
  , yt = 0
  , Ir = null
  , dn = 1
  , fn = "";
function vr(e, t) {
    oo[io++] = Pa,
    oo[io++] = Ta,
    Ta = e,
    Pa = t
}
function Ky(e, t, n) {
    gt[yt++] = dn,
    gt[yt++] = fn,
    gt[yt++] = Ir,
    Ir = e;
    var r = dn;
    e = fn;
    var o = 32 - Vt(r) - 1;
    r &= ~(1 << o),
    n += 1;
    var i = 32 - Vt(t) + o;
    if (30 < i) {
        var s = o - o % 5;
        i = (r & (1 << s) - 1).toString(32),
        r >>= s,
        o -= s,
        dn = 1 << 32 - Vt(t) + o | n << o | r,
        fn = i + e
    } else
        dn = 1 << i | n << o | r,
        fn = e
}
function Bd(e) {
    e.return !== null && (vr(e, 1),
    Ky(e, 1, 0))
}
function $d(e) {
    for (; e === Ta; )
        Ta = oo[--io],
        oo[io] = null,
        Pa = oo[--io],
        oo[io] = null;
    for (; e === Ir; )
        Ir = gt[--yt],
        gt[yt] = null,
        fn = gt[--yt],
        gt[yt] = null,
        dn = gt[--yt],
        gt[yt] = null
}
var at = null
  , st = null
  , ue = !1
  , _t = null;
function Gy(e, t) {
    var n = vt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function ep(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = qn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Ir !== null ? {
            id: dn,
            overflow: fn
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = vt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        at = e,
        st = null,
        !0) : !1;
    default:
        return !1
    }
}
function hc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function pc(e) {
    if (ue) {
        var t = st;
        if (t) {
            var n = t;
            if (!ep(e, t)) {
                if (hc(e))
                    throw Error(D(418));
                t = qn(n.nextSibling);
                var r = at;
                t && ep(e, t) ? Gy(r, n) : (e.flags = e.flags & -4097 | 2,
                ue = !1,
                at = e)
            }
        } else {
            if (hc(e))
                throw Error(D(418));
            e.flags = e.flags & -4097 | 2,
            ue = !1,
            at = e
        }
    }
}
function tp(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    at = e
}
function Ds(e) {
    if (e !== at)
        return !1;
    if (!ue)
        return tp(e),
        ue = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !uc(e.type, e.memoizedProps)),
    t && (t = st)) {
        if (hc(e))
            throw Qy(),
            Error(D(418));
        for (; t; )
            Gy(e, t),
            t = qn(t.nextSibling)
    }
    if (tp(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(D(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            st = qn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            st = null
        }
    } else
        st = at ? qn(e.stateNode.nextSibling) : null;
    return !0
}
function Qy() {
    for (var e = st; e; )
        e = qn(e.nextSibling)
}
function Oo() {
    st = at = null,
    ue = !1
}
function Ud(e) {
    _t === null ? _t = [e] : _t.push(e)
}
var Ub = Sn.ReactCurrentBatchConfig;
function ai(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(D(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(D(147, e));
            var o = r
              , i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(s) {
                var a = o.refs;
                s === null ? delete a[i] : a[i] = s
            }
            ,
            t._stringRef = i,
            t)
        }
        if (typeof e != "string")
            throw Error(D(284));
        if (!n._owner)
            throw Error(D(290, e))
    }
    return e
}
function Ls(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(D(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function np(e) {
    var t = e._init;
    return t(e._payload)
}
function Yy(e) {
    function t(m, p) {
        if (e) {
            var y = m.deletions;
            y === null ? (m.deletions = [p],
            m.flags |= 16) : y.push(p)
        }
    }
    function n(m, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(m, p),
            p = p.sibling;
        return null
    }
    function r(m, p) {
        for (m = new Map; p !== null; )
            p.key !== null ? m.set(p.key, p) : m.set(p.index, p),
            p = p.sibling;
        return m
    }
    function o(m, p) {
        return m = er(m, p),
        m.index = 0,
        m.sibling = null,
        m
    }
    function i(m, p, y) {
        return m.index = y,
        e ? (y = m.alternate,
        y !== null ? (y = y.index,
        y < p ? (m.flags |= 2,
        p) : y) : (m.flags |= 2,
        p)) : (m.flags |= 1048576,
        p)
    }
    function s(m) {
        return e && m.alternate === null && (m.flags |= 2),
        m
    }
    function a(m, p, y, b) {
        return p === null || p.tag !== 6 ? (p = pu(y, m.mode, b),
        p.return = m,
        p) : (p = o(p, y),
        p.return = m,
        p)
    }
    function l(m, p, y, b) {
        var C = y.type;
        return C === Zr ? c(m, p, y.props.children, b, y.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Ln && np(C) === p.type) ? (b = o(p, y.props),
        b.ref = ai(m, p, y),
        b.return = m,
        b) : (b = oa(y.type, y.key, y.props, null, m.mode, b),
        b.ref = ai(m, p, y),
        b.return = m,
        b)
    }
    function u(m, p, y, b) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation ? (p = mu(y, m.mode, b),
        p.return = m,
        p) : (p = o(p, y.children || []),
        p.return = m,
        p)
    }
    function c(m, p, y, b, C) {
        return p === null || p.tag !== 7 ? (p = Dr(y, m.mode, b, C),
        p.return = m,
        p) : (p = o(p, y),
        p.return = m,
        p)
    }
    function d(m, p, y) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = pu("" + p, m.mode, y),
            p.return = m,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case Cs:
                return y = oa(p.type, p.key, p.props, null, m.mode, y),
                y.ref = ai(m, null, p),
                y.return = m,
                y;
            case Xr:
                return p = mu(p, m.mode, y),
                p.return = m,
                p;
            case Ln:
                var b = p._init;
                return d(m, b(p._payload), y)
            }
            if (pi(p) || ni(p))
                return p = Dr(p, m.mode, y, null),
                p.return = m,
                p;
            Ls(m, p)
        }
        return null
    }
    function f(m, p, y, b) {
        var C = p !== null ? p.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number")
            return C !== null ? null : a(m, p, "" + y, b);
        if (typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case Cs:
                return y.key === C ? l(m, p, y, b) : null;
            case Xr:
                return y.key === C ? u(m, p, y, b) : null;
            case Ln:
                return C = y._init,
                f(m, p, C(y._payload), b)
            }
            if (pi(y) || ni(y))
                return C !== null ? null : c(m, p, y, b, null);
            Ls(m, y)
        }
        return null
    }
    function h(m, p, y, b, C) {
        if (typeof b == "string" && b !== "" || typeof b == "number")
            return m = m.get(y) || null,
            a(p, m, "" + b, C);
        if (typeof b == "object" && b !== null) {
            switch (b.$$typeof) {
            case Cs:
                return m = m.get(b.key === null ? y : b.key) || null,
                l(p, m, b, C);
            case Xr:
                return m = m.get(b.key === null ? y : b.key) || null,
                u(p, m, b, C);
            case Ln:
                var E = b._init;
                return h(m, p, y, E(b._payload), C)
            }
            if (pi(b) || ni(b))
                return m = m.get(y) || null,
                c(p, m, b, C, null);
            Ls(p, b)
        }
        return null
    }
    function x(m, p, y, b) {
        for (var C = null, E = null, T = p, P = p = 0, M = null; T !== null && P < y.length; P++) {
            T.index > P ? (M = T,
            T = null) : M = T.sibling;
            var j = f(m, T, y[P], b);
            if (j === null) {
                T === null && (T = M);
                break
            }
            e && T && j.alternate === null && t(m, T),
            p = i(j, p, P),
            E === null ? C = j : E.sibling = j,
            E = j,
            T = M
        }
        if (P === y.length)
            return n(m, T),
            ue && vr(m, P),
            C;
        if (T === null) {
            for (; P < y.length; P++)
                T = d(m, y[P], b),
                T !== null && (p = i(T, p, P),
                E === null ? C = T : E.sibling = T,
                E = T);
            return ue && vr(m, P),
            C
        }
        for (T = r(m, T); P < y.length; P++)
            M = h(T, m, P, y[P], b),
            M !== null && (e && M.alternate !== null && T.delete(M.key === null ? P : M.key),
            p = i(M, p, P),
            E === null ? C = M : E.sibling = M,
            E = M);
        return e && T.forEach(function(z) {
            return t(m, z)
        }),
        ue && vr(m, P),
        C
    }
    function g(m, p, y, b) {
        var C = ni(y);
        if (typeof C != "function")
            throw Error(D(150));
        if (y = C.call(y),
        y == null)
            throw Error(D(151));
        for (var E = C = null, T = p, P = p = 0, M = null, j = y.next(); T !== null && !j.done; P++,
        j = y.next()) {
            T.index > P ? (M = T,
            T = null) : M = T.sibling;
            var z = f(m, T, j.value, b);
            if (z === null) {
                T === null && (T = M);
                break
            }
            e && T && z.alternate === null && t(m, T),
            p = i(z, p, P),
            E === null ? C = z : E.sibling = z,
            E = z,
            T = M
        }
        if (j.done)
            return n(m, T),
            ue && vr(m, P),
            C;
        if (T === null) {
            for (; !j.done; P++,
            j = y.next())
                j = d(m, j.value, b),
                j !== null && (p = i(j, p, P),
                E === null ? C = j : E.sibling = j,
                E = j);
            return ue && vr(m, P),
            C
        }
        for (T = r(m, T); !j.done; P++,
        j = y.next())
            j = h(T, m, P, j.value, b),
            j !== null && (e && j.alternate !== null && T.delete(j.key === null ? P : j.key),
            p = i(j, p, P),
            E === null ? C = j : E.sibling = j,
            E = j);
        return e && T.forEach(function(I) {
            return t(m, I)
        }),
        ue && vr(m, P),
        C
    }
    function w(m, p, y, b) {
        if (typeof y == "object" && y !== null && y.type === Zr && y.key === null && (y = y.props.children),
        typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case Cs:
                e: {
                    for (var C = y.key, E = p; E !== null; ) {
                        if (E.key === C) {
                            if (C = y.type,
                            C === Zr) {
                                if (E.tag === 7) {
                                    n(m, E.sibling),
                                    p = o(E, y.props.children),
                                    p.return = m,
                                    m = p;
                                    break e
                                }
                            } else if (E.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Ln && np(C) === E.type) {
                                n(m, E.sibling),
                                p = o(E, y.props),
                                p.ref = ai(m, E, y),
                                p.return = m,
                                m = p;
                                break e
                            }
                            n(m, E);
                            break
                        } else
                            t(m, E);
                        E = E.sibling
                    }
                    y.type === Zr ? (p = Dr(y.props.children, m.mode, b, y.key),
                    p.return = m,
                    m = p) : (b = oa(y.type, y.key, y.props, null, m.mode, b),
                    b.ref = ai(m, p, y),
                    b.return = m,
                    m = b)
                }
                return s(m);
            case Xr:
                e: {
                    for (E = y.key; p !== null; ) {
                        if (p.key === E)
                            if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                                n(m, p.sibling),
                                p = o(p, y.children || []),
                                p.return = m,
                                m = p;
                                break e
                            } else {
                                n(m, p);
                                break
                            }
                        else
                            t(m, p);
                        p = p.sibling
                    }
                    p = mu(y, m.mode, b),
                    p.return = m,
                    m = p
                }
                return s(m);
            case Ln:
                return E = y._init,
                w(m, p, E(y._payload), b)
            }
            if (pi(y))
                return x(m, p, y, b);
            if (ni(y))
                return g(m, p, y, b);
            Ls(m, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y,
        p !== null && p.tag === 6 ? (n(m, p.sibling),
        p = o(p, y),
        p.return = m,
        m = p) : (n(m, p),
        p = pu(y, m.mode, b),
        p.return = m,
        m = p),
        s(m)) : n(m, p)
    }
    return w
}
var Io = Yy(!0)
  , qy = Yy(!1)
  , ka = dr(null)
  , Aa = null
  , so = null
  , Wd = null;
function Hd() {
    Wd = so = Aa = null
}
function Kd(e) {
    var t = ka.current;
    ae(ka),
    e._currentValue = t
}
function mc(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function xo(e, t) {
    Aa = e,
    Wd = so = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Ze = !0),
    e.firstContext = null)
}
function Ct(e) {
    var t = e._currentValue;
    if (Wd !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        so === null) {
            if (Aa === null)
                throw Error(D(308));
            so = e,
            Aa.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            so = so.next = e;
    return t
}
var br = null;
function Gd(e) {
    br === null ? br = [e] : br.push(e)
}
function Xy(e, t, n, r) {
    var o = t.interleaved;
    return o === null ? (n.next = n,
    Gd(t)) : (n.next = o.next,
    o.next = n),
    t.interleaved = n,
    gn(e, r)
}
function gn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var On = !1;
function Qd(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Zy(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function hn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Xn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    Z & 2) {
        var o = r.pending;
        return o === null ? t.next = t : (t.next = o.next,
        o.next = t),
        r.pending = t,
        gn(e, n)
    }
    return o = r.interleaved,
    o === null ? (t.next = t,
    Gd(r)) : (t.next = o.next,
    o.next = t),
    r.interleaved = t,
    gn(e, n)
}
function Zs(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Dd(e, n)
    }
}
function rp(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var o = null
          , i = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? o = i = s : i = i.next = s,
                n = n.next
            } while (n !== null);
            i === null ? o = i = t : i = i.next = t
        } else
            o = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function Na(e, t, n, r) {
    var o = e.updateQueue;
    On = !1;
    var i = o.firstBaseUpdate
      , s = o.lastBaseUpdate
      , a = o.shared.pending;
    if (a !== null) {
        o.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        s === null ? i = u : s.next = u,
        s = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== s && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (i !== null) {
        var d = o.baseState;
        s = 0,
        c = u = l = null,
        a = i;
        do {
            var f = a.lane
              , h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var x = e
                      , g = a;
                    switch (f = t,
                    h = n,
                    g.tag) {
                    case 1:
                        if (x = g.payload,
                        typeof x == "function") {
                            d = x.call(h, d, f);
                            break e
                        }
                        d = x;
                        break e;
                    case 3:
                        x.flags = x.flags & -65537 | 128;
                    case 0:
                        if (x = g.payload,
                        f = typeof x == "function" ? x.call(h, d, f) : x,
                        f == null)
                            break e;
                        d = pe({}, d, f);
                        break e;
                    case 2:
                        On = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                f = o.effects,
                f === null ? o.effects = [a] : f.push(a))
            } else
                h = {
                    eventTime: h,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = h,
                l = d) : c = c.next = h,
                s |= f;
            if (a = a.next,
            a === null) {
                if (a = o.shared.pending,
                a === null)
                    break;
                f = a,
                a = f.next,
                f.next = null,
                o.lastBaseUpdate = f,
                o.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d),
        o.baseState = l,
        o.firstBaseUpdate = u,
        o.lastBaseUpdate = c,
        t = o.shared.interleaved,
        t !== null) {
            o = t;
            do
                s |= o.lane,
                o = o.next;
            while (o !== t)
        } else
            i === null && (o.shared.lanes = 0);
        Vr |= s,
        e.lanes = s,
        e.memoizedState = d
    }
}
function op(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , o = r.callback;
            if (o !== null) {
                if (r.callback = null,
                r = n,
                typeof o != "function")
                    throw Error(D(191, o));
                o.call(r)
            }
        }
}
var cs = {}
  , Jt = dr(cs)
  , Ui = dr(cs)
  , Wi = dr(cs);
function Cr(e) {
    if (e === cs)
        throw Error(D(174));
    return e
}
function Yd(e, t) {
    switch (re(Wi, t),
    re(Ui, e),
    re(Jt, cs),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Yu(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Yu(t, e)
    }
    ae(Jt),
    re(Jt, t)
}
function _o() {
    ae(Jt),
    ae(Ui),
    ae(Wi)
}
function Jy(e) {
    Cr(Wi.current);
    var t = Cr(Jt.current)
      , n = Yu(t, e.type);
    t !== n && (re(Ui, e),
    re(Jt, n))
}
function qd(e) {
    Ui.current === e && (ae(Jt),
    ae(Ui))
}
var de = dr(0);
function Ra(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var lu = [];
function Xd() {
    for (var e = 0; e < lu.length; e++)
        lu[e]._workInProgressVersionPrimary = null;
    lu.length = 0
}
var Js = Sn.ReactCurrentDispatcher
  , uu = Sn.ReactCurrentBatchConfig
  , _r = 0
  , he = null
  , Ee = null
  , ke = null
  , Ma = !1
  , Ci = !1
  , Hi = 0
  , Wb = 0;
function Oe() {
    throw Error(D(321))
}
function Zd(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Bt(e[n], t[n]))
            return !1;
    return !0
}
function Jd(e, t, n, r, o, i) {
    if (_r = i,
    he = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Js.current = e === null || e.memoizedState === null ? Qb : Yb,
    e = n(r, o),
    Ci) {
        i = 0;
        do {
            if (Ci = !1,
            Hi = 0,
            25 <= i)
                throw Error(D(301));
            i += 1,
            ke = Ee = null,
            t.updateQueue = null,
            Js.current = qb,
            e = n(r, o)
        } while (Ci)
    }
    if (Js.current = ja,
    t = Ee !== null && Ee.next !== null,
    _r = 0,
    ke = Ee = he = null,
    Ma = !1,
    t)
        throw Error(D(300));
    return e
}
function ef() {
    var e = Hi !== 0;
    return Hi = 0,
    e
}
function Kt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return ke === null ? he.memoizedState = ke = e : ke = ke.next = e,
    ke
}
function Et() {
    if (Ee === null) {
        var e = he.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Ee.next;
    var t = ke === null ? he.memoizedState : ke.next;
    if (t !== null)
        ke = t,
        Ee = e;
    else {
        if (e === null)
            throw Error(D(310));
        Ee = e,
        e = {
            memoizedState: Ee.memoizedState,
            baseState: Ee.baseState,
            baseQueue: Ee.baseQueue,
            queue: Ee.queue,
            next: null
        },
        ke === null ? he.memoizedState = ke = e : ke = ke.next = e
    }
    return ke
}
function Ki(e, t) {
    return typeof t == "function" ? t(e) : t
}
function cu(e) {
    var t = Et()
      , n = t.queue;
    if (n === null)
        throw Error(D(311));
    n.lastRenderedReducer = e;
    var r = Ee
      , o = r.baseQueue
      , i = n.pending;
    if (i !== null) {
        if (o !== null) {
            var s = o.next;
            o.next = i.next,
            i.next = s
        }
        r.baseQueue = o = i,
        n.pending = null
    }
    if (o !== null) {
        i = o.next,
        r = r.baseState;
        var a = s = null
          , l = null
          , u = i;
        do {
            var c = u.lane;
            if ((_r & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                s = r) : l = l.next = d,
                he.lanes |= c,
                Vr |= c
            }
            u = u.next
        } while (u !== null && u !== i);
        l === null ? s = r : l.next = a,
        Bt(r, t.memoizedState) || (Ze = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        o = e;
        do
            i = o.lane,
            he.lanes |= i,
            Vr |= i,
            o = o.next;
        while (o !== e)
    } else
        o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function du(e) {
    var t = Et()
      , n = t.queue;
    if (n === null)
        throw Error(D(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , o = n.pending
      , i = t.memoizedState;
    if (o !== null) {
        n.pending = null;
        var s = o = o.next;
        do
            i = e(i, s.action),
            s = s.next;
        while (s !== o);
        Bt(i, t.memoizedState) || (Ze = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function ev() {}
function tv(e, t) {
    var n = he
      , r = Et()
      , o = t()
      , i = !Bt(r.memoizedState, o);
    if (i && (r.memoizedState = o,
    Ze = !0),
    r = r.queue,
    tf(ov.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || ke !== null && ke.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Gi(9, rv.bind(null, n, r, o, t), void 0, null),
        Ae === null)
            throw Error(D(349));
        _r & 30 || nv(n, t, o)
    }
    return o
}
function nv(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = he.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    he.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function rv(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    iv(t) && sv(e)
}
function ov(e, t, n) {
    return n(function() {
        iv(t) && sv(e)
    })
}
function iv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Bt(e, n)
    } catch {
        return !0
    }
}
function sv(e) {
    var t = gn(e, 1);
    t !== null && Ft(t, e, 1, -1)
}
function ip(e) {
    var t = Kt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ki,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Gb.bind(null, he, e),
    [t.memoizedState, e]
}
function Gi(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = he.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    he.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function av() {
    return Et().memoizedState
}
function ea(e, t, n, r) {
    var o = Kt();
    he.flags |= e,
    o.memoizedState = Gi(1 | t, n, void 0, r === void 0 ? null : r)
}
function ul(e, t, n, r) {
    var o = Et();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ee !== null) {
        var s = Ee.memoizedState;
        if (i = s.destroy,
        r !== null && Zd(r, s.deps)) {
            o.memoizedState = Gi(t, n, i, r);
            return
        }
    }
    he.flags |= e,
    o.memoizedState = Gi(1 | t, n, i, r)
}
function sp(e, t) {
    return ea(8390656, 8, e, t)
}
function tf(e, t) {
    return ul(2048, 8, e, t)
}
function lv(e, t) {
    return ul(4, 2, e, t)
}
function uv(e, t) {
    return ul(4, 4, e, t)
}
function cv(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function dv(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    ul(4, 4, cv.bind(null, t, e), n)
}
function nf() {}
function fv(e, t) {
    var n = Et();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zd(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function hv(e, t) {
    var n = Et();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zd(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function pv(e, t, n) {
    return _r & 21 ? (Bt(n, t) || (n = xy(),
    he.lanes |= n,
    Vr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Ze = !0),
    e.memoizedState = n)
}
function Hb(e, t) {
    var n = te;
    te = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = uu.transition;
    uu.transition = {};
    try {
        e(!1),
        t()
    } finally {
        te = n,
        uu.transition = r
    }
}
function mv() {
    return Et().memoizedState
}
function Kb(e, t, n) {
    var r = Jn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    gv(e))
        yv(t, n);
    else if (n = Xy(e, t, n, r),
    n !== null) {
        var o = Ge();
        Ft(n, e, r, o),
        vv(n, t, r)
    }
}
function Gb(e, t, n) {
    var r = Jn(e)
      , o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (gv(e))
        yv(t, o);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
        i !== null))
            try {
                var s = t.lastRenderedState
                  , a = i(s, n);
                if (o.hasEagerState = !0,
                o.eagerState = a,
                Bt(a, s)) {
                    var l = t.interleaved;
                    l === null ? (o.next = o,
                    Gd(t)) : (o.next = l.next,
                    l.next = o),
                    t.interleaved = o;
                    return
                }
            } catch {} finally {}
        n = Xy(e, t, o, r),
        n !== null && (o = Ge(),
        Ft(n, e, r, o),
        vv(n, t, r))
    }
}
function gv(e) {
    var t = e.alternate;
    return e === he || t !== null && t === he
}
function yv(e, t) {
    Ci = Ma = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function vv(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Dd(e, n)
    }
}
var ja = {
    readContext: Ct,
    useCallback: Oe,
    useContext: Oe,
    useEffect: Oe,
    useImperativeHandle: Oe,
    useInsertionEffect: Oe,
    useLayoutEffect: Oe,
    useMemo: Oe,
    useReducer: Oe,
    useRef: Oe,
    useState: Oe,
    useDebugValue: Oe,
    useDeferredValue: Oe,
    useTransition: Oe,
    useMutableSource: Oe,
    useSyncExternalStore: Oe,
    useId: Oe,
    unstable_isNewReconciler: !1
}
  , Qb = {
    readContext: Ct,
    useCallback: function(e, t) {
        return Kt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: Ct,
    useEffect: sp,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        ea(4194308, 4, cv.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return ea(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return ea(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Kt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Kt();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Kb.bind(null, he, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Kt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: ip,
    useDebugValue: nf,
    useDeferredValue: function(e) {
        return Kt().memoizedState = e
    },
    useTransition: function() {
        var e = ip(!1)
          , t = e[0];
        return e = Hb.bind(null, e[1]),
        Kt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = he
          , o = Kt();
        if (ue) {
            if (n === void 0)
                throw Error(D(407));
            n = n()
        } else {
            if (n = t(),
            Ae === null)
                throw Error(D(349));
            _r & 30 || nv(r, t, n)
        }
        o.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return o.queue = i,
        sp(ov.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        Gi(9, rv.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Kt()
          , t = Ae.identifierPrefix;
        if (ue) {
            var n = fn
              , r = dn;
            n = (r & ~(1 << 32 - Vt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = Hi++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = Wb++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , Yb = {
    readContext: Ct,
    useCallback: fv,
    useContext: Ct,
    useEffect: tf,
    useImperativeHandle: dv,
    useInsertionEffect: lv,
    useLayoutEffect: uv,
    useMemo: hv,
    useReducer: cu,
    useRef: av,
    useState: function() {
        return cu(Ki)
    },
    useDebugValue: nf,
    useDeferredValue: function(e) {
        var t = Et();
        return pv(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = cu(Ki)[0]
          , t = Et().memoizedState;
        return [e, t]
    },
    useMutableSource: ev,
    useSyncExternalStore: tv,
    useId: mv,
    unstable_isNewReconciler: !1
}
  , qb = {
    readContext: Ct,
    useCallback: fv,
    useContext: Ct,
    useEffect: tf,
    useImperativeHandle: dv,
    useInsertionEffect: lv,
    useLayoutEffect: uv,
    useMemo: hv,
    useReducer: du,
    useRef: av,
    useState: function() {
        return du(Ki)
    },
    useDebugValue: nf,
    useDeferredValue: function(e) {
        var t = Et();
        return Ee === null ? t.memoizedState = e : pv(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = du(Ki)[0]
          , t = Et().memoizedState;
        return [e, t]
    },
    useMutableSource: ev,
    useSyncExternalStore: tv,
    useId: mv,
    unstable_isNewReconciler: !1
};
function jt(e, t) {
    if (e && e.defaultProps) {
        t = pe({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function gc(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : pe({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var cl = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? $r(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ge()
          , o = Jn(e)
          , i = hn(r, o);
        i.payload = t,
        n != null && (i.callback = n),
        t = Xn(e, i, o),
        t !== null && (Ft(t, e, o, r),
        Zs(t, e, o))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ge()
          , o = Jn(e)
          , i = hn(r, o);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = Xn(e, i, o),
        t !== null && (Ft(t, e, o, r),
        Zs(t, e, o))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ge()
          , r = Jn(e)
          , o = hn(n, r);
        o.tag = 2,
        t != null && (o.callback = t),
        t = Xn(e, o, r),
        t !== null && (Ft(t, e, r, n),
        Zs(t, e, r))
    }
};
function ap(e, t, n, r, o, i, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Fi(n, r) || !Fi(o, i) : !0
}
function xv(e, t, n) {
    var r = !1
      , o = rr
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = Ct(i) : (o = et(t) ? Or : Be.current,
    r = t.contextTypes,
    i = (r = r != null) ? Lo(e, o) : rr),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = cl,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = o,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function lp(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && cl.enqueueReplaceState(t, t.state, null)
}
function yc(e, t, n, r) {
    var o = e.stateNode;
    o.props = n,
    o.state = e.memoizedState,
    o.refs = {},
    Qd(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? o.context = Ct(i) : (i = et(t) ? Or : Be.current,
    o.context = Lo(e, i)),
    o.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (gc(e, t, i, n),
    o.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
    typeof o.componentWillMount == "function" && o.componentWillMount(),
    typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
    t !== o.state && cl.enqueueReplaceState(o, o.state, null),
    Na(e, n, o, r),
    o.state = e.memoizedState),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function Vo(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += ES(r),
            r = r.return;
        while (r);
        var o = n
    } catch (i) {
        o = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: o,
        digest: null
    }
}
function fu(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function vc(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var Xb = typeof WeakMap == "function" ? WeakMap : Map;
function wv(e, t, n) {
    n = hn(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        La || (La = !0,
        Ac = r),
        vc(e, t)
    }
    ,
    n
}
function Sv(e, t, n) {
    n = hn(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var o = t.value;
        n.payload = function() {
            return r(o)
        }
        ,
        n.callback = function() {
            vc(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        vc(e, t),
        typeof r != "function" && (Zn === null ? Zn = new Set([this]) : Zn.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function up(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new Xb;
        var o = new Set;
        r.set(t, o)
    } else
        o = r.get(t),
        o === void 0 && (o = new Set,
        r.set(t, o));
    o.has(n) || (o.add(n),
    e = dC.bind(null, e, t, n),
    t.then(e, e))
}
function cp(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function dp(e, t, n, r, o) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = o,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = hn(-1, 1),
    t.tag = 2,
    Xn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var Zb = Sn.ReactCurrentOwner
  , Ze = !1;
function Ue(e, t, n, r) {
    t.child = e === null ? qy(t, null, n, r) : Io(t, e.child, n, r)
}
function fp(e, t, n, r, o) {
    n = n.render;
    var i = t.ref;
    return xo(t, o),
    r = Jd(e, t, n, r, i, o),
    n = ef(),
    e !== null && !Ze ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    yn(e, t, o)) : (ue && n && Bd(t),
    t.flags |= 1,
    Ue(e, t, r, o),
    t.child)
}
function hp(e, t, n, r, o) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !df(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        bv(e, t, i, r, o)) : (e = oa(n.type, null, r, t, t.mode, o),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & o)) {
        var s = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Fi,
        n(s, r) && e.ref === t.ref)
            return yn(e, t, o)
    }
    return t.flags |= 1,
    e = er(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function bv(e, t, n, r, o) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Fi(i, r) && e.ref === t.ref)
            if (Ze = !1,
            t.pendingProps = r = i,
            (e.lanes & o) !== 0)
                e.flags & 131072 && (Ze = !0);
            else
                return t.lanes = e.lanes,
                yn(e, t, o)
    }
    return xc(e, t, n, r, o)
}
function Cv(e, t, n) {
    var r = t.pendingProps
      , o = r.children
      , i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            re(lo, ot),
            ot |= n;
        else {
            if (!(n & 1073741824))
                return e = i !== null ? i.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                re(lo, ot),
                ot |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            re(lo, ot),
            ot |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        re(lo, ot),
        ot |= r;
    return Ue(e, t, o, n),
    t.child
}
function Ev(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function xc(e, t, n, r, o) {
    var i = et(n) ? Or : Be.current;
    return i = Lo(t, i),
    xo(t, o),
    n = Jd(e, t, n, r, i, o),
    r = ef(),
    e !== null && !Ze ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    yn(e, t, o)) : (ue && r && Bd(t),
    t.flags |= 1,
    Ue(e, t, n, o),
    t.child)
}
function pp(e, t, n, r, o) {
    if (et(n)) {
        var i = !0;
        Ea(t)
    } else
        i = !1;
    if (xo(t, o),
    t.stateNode === null)
        ta(e, t),
        xv(t, n, r),
        yc(t, n, r, o),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , a = t.memoizedProps;
        s.props = a;
        var l = s.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = Ct(u) : (u = et(n) ? Or : Be.current,
        u = Lo(t, u));
        var c = n.getDerivedStateFromProps
          , d = typeof c == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        d || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== r || l !== u) && lp(t, s, r, u),
        On = !1;
        var f = t.memoizedState;
        s.state = f,
        Na(t, r, s, o),
        l = t.memoizedState,
        a !== r || f !== l || Je.current || On ? (typeof c == "function" && (gc(t, n, c, r),
        l = t.memoizedState),
        (a = On || ap(t, n, a, r, f, l, u)) ? (d || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        s.props = r,
        s.state = l,
        s.context = u,
        r = a) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        Zy(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : jt(t.type, a),
        s.props = u,
        d = t.pendingProps,
        f = s.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = Ct(l) : (l = et(n) ? Or : Be.current,
        l = Lo(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== d || f !== l) && lp(t, s, r, l),
        On = !1,
        f = t.memoizedState,
        s.state = f,
        Na(t, r, s, o);
        var x = t.memoizedState;
        a !== d || f !== x || Je.current || On ? (typeof h == "function" && (gc(t, n, h, r),
        x = t.memoizedState),
        (u = On || ap(t, n, u, r, f, x, l) || !1) ? (c || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, x, l),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, x, l)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = x),
        s.props = r,
        s.state = x,
        s.context = l,
        r = u) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return wc(e, t, n, r, i, o)
}
function wc(e, t, n, r, o, i) {
    Ev(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return o && Jh(t, n, !1),
        yn(e, t, i);
    r = t.stateNode,
    Zb.current = t;
    var a = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = Io(t, e.child, null, i),
    t.child = Io(t, null, a, i)) : Ue(e, t, a, i),
    t.memoizedState = r.state,
    o && Jh(t, n, !0),
    t.child
}
function Tv(e) {
    var t = e.stateNode;
    t.pendingContext ? Zh(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Zh(e, t.context, !1),
    Yd(e, t.containerInfo)
}
function mp(e, t, n, r, o) {
    return Oo(),
    Ud(o),
    t.flags |= 256,
    Ue(e, t, n, r),
    t.child
}
var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function bc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Pv(e, t, n) {
    var r = t.pendingProps, o = de.current, i = !1, s = (t.flags & 128) !== 0, a;
    if ((a = s) || (a = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    a ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
    re(de, o & 1),
    e === null)
        return pc(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        i ? (r = t.mode,
        i = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = s) : i = hl(s, r, 0, null),
        e = Dr(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = bc(n),
        t.memoizedState = Sc,
        e) : rf(t, s));
    if (o = e.memoizedState,
    o !== null && (a = o.dehydrated,
    a !== null))
        return Jb(e, t, s, r, a, o, n);
    if (i) {
        i = r.fallback,
        s = t.mode,
        o = e.child,
        a = o.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== o ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = er(o, l),
        r.subtreeFlags = o.subtreeFlags & 14680064),
        a !== null ? i = er(a, i) : (i = Dr(i, s, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        s = e.child.memoizedState,
        s = s === null ? bc(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        i.memoizedState = s,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = Sc,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = er(i, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function rf(e, t) {
    return t = hl({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Os(e, t, n, r) {
    return r !== null && Ud(r),
    Io(t, e.child, null, n),
    e = rf(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function Jb(e, t, n, r, o, i, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = fu(Error(D(422))),
        Os(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        o = t.mode,
        r = hl({
            mode: "visible",
            children: r.children
        }, o, 0, null),
        i = Dr(i, o, s, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && Io(t, e.child, null, s),
        t.child.memoizedState = bc(s),
        t.memoizedState = Sc,
        i);
    if (!(t.mode & 1))
        return Os(e, t, s, null);
    if (o.data === "$!") {
        if (r = o.nextSibling && o.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        i = Error(D(419)),
        r = fu(i, r, void 0),
        Os(e, t, s, r)
    }
    if (a = (s & e.childLanes) !== 0,
    Ze || a) {
        if (r = Ae,
        r !== null) {
            switch (s & -s) {
            case 4:
                o = 2;
                break;
            case 16:
                o = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                o = 32;
                break;
            case 536870912:
                o = 268435456;
                break;
            default:
                o = 0
            }
            o = o & (r.suspendedLanes | s) ? 0 : o,
            o !== 0 && o !== i.retryLane && (i.retryLane = o,
            gn(e, o),
            Ft(r, e, o, -1))
        }
        return cf(),
        r = fu(Error(D(421))),
        Os(e, t, s, r)
    }
    return o.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = fC.bind(null, e),
    o._reactRetry = t,
    null) : (e = i.treeContext,
    st = qn(o.nextSibling),
    at = t,
    ue = !0,
    _t = null,
    e !== null && (gt[yt++] = dn,
    gt[yt++] = fn,
    gt[yt++] = Ir,
    dn = e.id,
    fn = e.overflow,
    Ir = t),
    t = rf(t, r.children),
    t.flags |= 4096,
    t)
}
function gp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    mc(e.return, t, n)
}
function hu(e, t, n, r, o) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o
    } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = o)
}
function kv(e, t, n) {
    var r = t.pendingProps
      , o = r.revealOrder
      , i = r.tail;
    if (Ue(e, t, r.children, n),
    r = de.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && gp(e, n, t);
                else if (e.tag === 19)
                    gp(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (re(de, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (o) {
        case "forwards":
            for (n = t.child,
            o = null; n !== null; )
                e = n.alternate,
                e !== null && Ra(e) === null && (o = n),
                n = n.sibling;
            n = o,
            n === null ? (o = t.child,
            t.child = null) : (o = n.sibling,
            n.sibling = null),
            hu(t, !1, o, n, i);
            break;
        case "backwards":
            for (n = null,
            o = t.child,
            t.child = null; o !== null; ) {
                if (e = o.alternate,
                e !== null && Ra(e) === null) {
                    t.child = o;
                    break
                }
                e = o.sibling,
                o.sibling = n,
                n = o,
                o = e
            }
            hu(t, !0, n, null, i);
            break;
        case "together":
            hu(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function ta(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function yn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    Vr |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(D(153));
    if (t.child !== null) {
        for (e = t.child,
        n = er(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = er(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function eC(e, t, n) {
    switch (t.tag) {
    case 3:
        Tv(t),
        Oo();
        break;
    case 5:
        Jy(t);
        break;
    case 1:
        et(t.type) && Ea(t);
        break;
    case 4:
        Yd(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , o = t.memoizedProps.value;
        re(ka, r._currentValue),
        r._currentValue = o;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (re(de, de.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? Pv(e, t, n) : (re(de, de.current & 1),
            e = yn(e, t, n),
            e !== null ? e.sibling : null);
        re(de, de.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return kv(e, t, n);
            t.flags |= 128
        }
        if (o = t.memoizedState,
        o !== null && (o.rendering = null,
        o.tail = null,
        o.lastEffect = null),
        re(de, de.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        Cv(e, t, n)
    }
    return yn(e, t, n)
}
var Av, Cc, Nv, Rv;
Av = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Cc = function() {}
;
Nv = function(e, t, n, r) {
    var o = e.memoizedProps;
    if (o !== r) {
        e = t.stateNode,
        Cr(Jt.current);
        var i = null;
        switch (n) {
        case "input":
            o = Hu(e, o),
            r = Hu(e, r),
            i = [];
            break;
        case "select":
            o = pe({}, o, {
                value: void 0
            }),
            r = pe({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            o = Qu(e, o),
            r = Qu(e, r),
            i = [];
            break;
        default:
            typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ba)
        }
        qu(n, r);
        var s;
        n = null;
        for (u in o)
            if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
                if (u === "style") {
                    var a = o[u];
                    for (s in a)
                        a.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (ji.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = o != null ? o[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (s in a)
                            !a.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in l)
                            l.hasOwnProperty(s) && a[s] !== l[s] && (n || (n = {}),
                            n[s] = l[s])
                    } else
                        n || (i || (i = []),
                        i.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (i = i || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (i = i || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (ji.hasOwnProperty(u) ? (l != null && u === "onScroll" && se("scroll", e),
                    i || a === l || (i = [])) : (i = i || []).push(u, l))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
Rv = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function li(e, t) {
    if (!ue)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function Ie(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags & 14680064,
            r |= o.flags & 14680064,
            o.return = e,
            o = o.sibling;
    else
        for (o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags,
            r |= o.flags,
            o.return = e,
            o = o.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function tC(e, t, n) {
    var r = t.pendingProps;
    switch ($d(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return Ie(t),
        null;
    case 1:
        return et(t.type) && Ca(),
        Ie(t),
        null;
    case 3:
        return r = t.stateNode,
        _o(),
        ae(Je),
        ae(Be),
        Xd(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Ds(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        _t !== null && (Mc(_t),
        _t = null))),
        Cc(e, t),
        Ie(t),
        null;
    case 5:
        qd(t);
        var o = Cr(Wi.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            Nv(e, t, n, r, o),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(D(166));
                return Ie(t),
                null
            }
            if (e = Cr(Jt.current),
            Ds(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[Xt] = t,
                r[$i] = i,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    se("cancel", r),
                    se("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    se("load", r);
                    break;
                case "video":
                case "audio":
                    for (o = 0; o < gi.length; o++)
                        se(gi[o], r);
                    break;
                case "source":
                    se("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    se("error", r),
                    se("load", r);
                    break;
                case "details":
                    se("toggle", r);
                    break;
                case "input":
                    Th(r, i),
                    se("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    se("invalid", r);
                    break;
                case "textarea":
                    kh(r, i),
                    se("invalid", r)
                }
                qu(n, i),
                o = null;
                for (var s in i)
                    if (i.hasOwnProperty(s)) {
                        var a = i[s];
                        s === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && js(r.textContent, a, e),
                        o = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && js(r.textContent, a, e),
                        o = ["children", "" + a]) : ji.hasOwnProperty(s) && a != null && s === "onScroll" && se("scroll", r)
                    }
                switch (n) {
                case "input":
                    Es(r),
                    Ph(r, i, !0);
                    break;
                case "textarea":
                    Es(r),
                    Ah(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = ba)
                }
                r = o,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = o.nodeType === 9 ? o : o.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = oy(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[Xt] = t,
                e[$i] = r,
                Av(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = Xu(n, r),
                    n) {
                    case "dialog":
                        se("cancel", e),
                        se("close", e),
                        o = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        se("load", e),
                        o = r;
                        break;
                    case "video":
                    case "audio":
                        for (o = 0; o < gi.length; o++)
                            se(gi[o], e);
                        o = r;
                        break;
                    case "source":
                        se("error", e),
                        o = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        se("error", e),
                        se("load", e),
                        o = r;
                        break;
                    case "details":
                        se("toggle", e),
                        o = r;
                        break;
                    case "input":
                        Th(e, r),
                        o = Hu(e, r),
                        se("invalid", e);
                        break;
                    case "option":
                        o = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        o = pe({}, r, {
                            value: void 0
                        }),
                        se("invalid", e);
                        break;
                    case "textarea":
                        kh(e, r),
                        o = Qu(e, r),
                        se("invalid", e);
                        break;
                    default:
                        o = r
                    }
                    qu(n, o),
                    a = o;
                    for (i in a)
                        if (a.hasOwnProperty(i)) {
                            var l = a[i];
                            i === "style" ? ay(e, l) : i === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && iy(e, l)) : i === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Di(e, l) : typeof l == "number" && Di(e, "" + l) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (ji.hasOwnProperty(i) ? l != null && i === "onScroll" && se("scroll", e) : l != null && kd(e, i, l, s))
                        }
                    switch (n) {
                    case "input":
                        Es(e),
                        Ph(e, r, !1);
                        break;
                    case "textarea":
                        Es(e),
                        Ah(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + nr(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? mo(e, !!r.multiple, i, !1) : r.defaultValue != null && mo(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof o.onClick == "function" && (e.onclick = ba)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return Ie(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Rv(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(D(166));
            if (n = Cr(Wi.current),
            Cr(Jt.current),
            Ds(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Xt] = t,
                (i = r.nodeValue !== n) && (e = at,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        js(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && js(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Xt] = t,
                t.stateNode = r
        }
        return Ie(t),
        null;
    case 13:
        if (ae(de),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ue && st !== null && t.mode & 1 && !(t.flags & 128))
                Qy(),
                Oo(),
                t.flags |= 98560,
                i = !1;
            else if (i = Ds(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(D(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(D(317));
                    i[Xt] = t
                } else
                    Oo(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Ie(t),
                i = !1
            } else
                _t !== null && (Mc(_t),
                _t = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || de.current & 1 ? Te === 0 && (Te = 3) : cf())),
        t.updateQueue !== null && (t.flags |= 4),
        Ie(t),
        null);
    case 4:
        return _o(),
        Cc(e, t),
        e === null && zi(t.stateNode.containerInfo),
        Ie(t),
        null;
    case 10:
        return Kd(t.type._context),
        Ie(t),
        null;
    case 17:
        return et(t.type) && Ca(),
        Ie(t),
        null;
    case 19:
        if (ae(de),
        i = t.memoizedState,
        i === null)
            return Ie(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = i.rendering,
        s === null)
            if (r)
                li(i, !1);
            else {
                if (Te !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = Ra(e),
                        s !== null) {
                            for (t.flags |= 128,
                            li(i, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                i = n,
                                e = r,
                                i.flags &= 14680066,
                                s = i.alternate,
                                s === null ? (i.childLanes = 0,
                                i.lanes = e,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = s.childLanes,
                                i.lanes = s.lanes,
                                i.child = s.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = s.memoizedProps,
                                i.memoizedState = s.memoizedState,
                                i.updateQueue = s.updateQueue,
                                i.type = s.type,
                                e = s.dependencies,
                                i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return re(de, de.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                i.tail !== null && ve() > Fo && (t.flags |= 128,
                r = !0,
                li(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = Ra(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    li(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !s.alternate && !ue)
                        return Ie(t),
                        null
                } else
                    2 * ve() - i.renderingStartTime > Fo && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    li(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = i.last,
            n !== null ? n.sibling = s : t.child = s,
            i.last = s)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = ve(),
        t.sibling = null,
        n = de.current,
        re(de, r ? n & 1 | 2 : n & 1),
        t) : (Ie(t),
        null);
    case 22:
    case 23:
        return uf(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? ot & 1073741824 && (Ie(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Ie(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(D(156, t.tag))
}
function nC(e, t) {
    switch ($d(t),
    t.tag) {
    case 1:
        return et(t.type) && Ca(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return _o(),
        ae(Je),
        ae(Be),
        Xd(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return qd(t),
        null;
    case 13:
        if (ae(de),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(D(340));
            Oo()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ae(de),
        null;
    case 4:
        return _o(),
        null;
    case 10:
        return Kd(t.type._context),
        null;
    case 22:
    case 23:
        return uf(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Is = !1
  , Ve = !1
  , rC = typeof WeakSet == "function" ? WeakSet : Set
  , _ = null;
function ao(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                ye(e, t, r)
            }
        else
            n.current = null
}
function Ec(e, t, n) {
    try {
        n()
    } catch (r) {
        ye(e, t, r)
    }
}
var yp = !1;
function oC(e, t) {
    if (ac = xa,
    e = Oy(),
    zd(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var o = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , d = e
                      , f = null;
                    t: for (; ; ) {
                        for (var h; d !== n || o !== 0 && d.nodeType !== 3 || (a = s + o),
                        d !== i || r !== 0 && d.nodeType !== 3 || (l = s + r),
                        d.nodeType === 3 && (s += d.nodeValue.length),
                        (h = d.firstChild) !== null; )
                            f = d,
                            d = h;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (f === n && ++u === o && (a = s),
                            f === i && ++c === r && (l = s),
                            (h = d.nextSibling) !== null)
                                break;
                            d = f,
                            f = d.parentNode
                        }
                        d = h
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (lc = {
        focusedElem: e,
        selectionRange: n
    },
    xa = !1,
    _ = t; _ !== null; )
        if (t = _,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            _ = e;
        else
            for (; _ !== null; ) {
                t = _;
                try {
                    var x = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (x !== null) {
                                var g = x.memoizedProps
                                  , w = x.memoizedState
                                  , m = t.stateNode
                                  , p = m.getSnapshotBeforeUpdate(t.elementType === t.type ? g : jt(t.type, g), w);
                                m.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var y = t.stateNode.containerInfo;
                            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(D(163))
                        }
                } catch (b) {
                    ye(t, t.return, b)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    _ = e;
                    break
                }
                _ = t.return
            }
    return x = yp,
    yp = !1,
    x
}
function Ei(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var o = r = r.next;
        do {
            if ((o.tag & e) === e) {
                var i = o.destroy;
                o.destroy = void 0,
                i !== void 0 && Ec(t, n, i)
            }
            o = o.next
        } while (o !== r)
    }
}
function dl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Tc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Mv(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Mv(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Xt],
    delete t[$i],
    delete t[dc],
    delete t[zb],
    delete t[Bb])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function jv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function vp(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || jv(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Pc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = ba));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Pc(e, t, n),
        e = e.sibling; e !== null; )
            Pc(e, t, n),
            e = e.sibling
}
function kc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (kc(e, t, n),
        e = e.sibling; e !== null; )
            kc(e, t, n),
            e = e.sibling
}
var Ne = null
  , It = !1;
function An(e, t, n) {
    for (n = n.child; n !== null; )
        Dv(e, t, n),
        n = n.sibling
}
function Dv(e, t, n) {
    if (Zt && typeof Zt.onCommitFiberUnmount == "function")
        try {
            Zt.onCommitFiberUnmount(rl, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Ve || ao(n, t);
    case 6:
        var r = Ne
          , o = It;
        Ne = null,
        An(e, t, n),
        Ne = r,
        It = o,
        Ne !== null && (It ? (e = Ne,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ne.removeChild(n.stateNode));
        break;
    case 18:
        Ne !== null && (It ? (e = Ne,
        n = n.stateNode,
        e.nodeType === 8 ? su(e.parentNode, n) : e.nodeType === 1 && su(e, n),
        _i(e)) : su(Ne, n.stateNode));
        break;
    case 4:
        r = Ne,
        o = It,
        Ne = n.stateNode.containerInfo,
        It = !0,
        An(e, t, n),
        Ne = r,
        It = o;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ve && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            o = r = r.next;
            do {
                var i = o
                  , s = i.destroy;
                i = i.tag,
                s !== void 0 && (i & 2 || i & 4) && Ec(n, t, s),
                o = o.next
            } while (o !== r)
        }
        An(e, t, n);
        break;
    case 1:
        if (!Ve && (ao(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                ye(n, t, a)
            }
        An(e, t, n);
        break;
    case 21:
        An(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Ve = (r = Ve) || n.memoizedState !== null,
        An(e, t, n),
        Ve = r) : An(e, t, n);
        break;
    default:
        An(e, t, n)
    }
}
function xp(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new rC),
        t.forEach(function(r) {
            var o = hC.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(o, o))
        })
    }
}
function At(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var o = n[r];
            try {
                var i = e
                  , s = t
                  , a = s;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        Ne = a.stateNode,
                        It = !1;
                        break e;
                    case 3:
                        Ne = a.stateNode.containerInfo,
                        It = !0;
                        break e;
                    case 4:
                        Ne = a.stateNode.containerInfo,
                        It = !0;
                        break e
                    }
                    a = a.return
                }
                if (Ne === null)
                    throw Error(D(160));
                Dv(i, s, o),
                Ne = null,
                It = !1;
                var l = o.alternate;
                l !== null && (l.return = null),
                o.return = null
            } catch (u) {
                ye(o, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            Lv(t, e),
            t = t.sibling
}
function Lv(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (At(t, e),
        Ht(e),
        r & 4) {
            try {
                Ei(3, e, e.return),
                dl(3, e)
            } catch (g) {
                ye(e, e.return, g)
            }
            try {
                Ei(5, e, e.return)
            } catch (g) {
                ye(e, e.return, g)
            }
        }
        break;
    case 1:
        At(t, e),
        Ht(e),
        r & 512 && n !== null && ao(n, n.return);
        break;
    case 5:
        if (At(t, e),
        Ht(e),
        r & 512 && n !== null && ao(n, n.return),
        e.flags & 32) {
            var o = e.stateNode;
            try {
                Di(o, "")
            } catch (g) {
                ye(e, e.return, g)
            }
        }
        if (r & 4 && (o = e.stateNode,
        o != null)) {
            var i = e.memoizedProps
              , s = n !== null ? n.memoizedProps : i
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && i.type === "radio" && i.name != null && ny(o, i),
                    Xu(a, s);
                    var u = Xu(a, i);
                    for (s = 0; s < l.length; s += 2) {
                        var c = l[s]
                          , d = l[s + 1];
                        c === "style" ? ay(o, d) : c === "dangerouslySetInnerHTML" ? iy(o, d) : c === "children" ? Di(o, d) : kd(o, c, d, u)
                    }
                    switch (a) {
                    case "input":
                        Ku(o, i);
                        break;
                    case "textarea":
                        ry(o, i);
                        break;
                    case "select":
                        var f = o._wrapperState.wasMultiple;
                        o._wrapperState.wasMultiple = !!i.multiple;
                        var h = i.value;
                        h != null ? mo(o, !!i.multiple, h, !1) : f !== !!i.multiple && (i.defaultValue != null ? mo(o, !!i.multiple, i.defaultValue, !0) : mo(o, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    o[$i] = i
                } catch (g) {
                    ye(e, e.return, g)
                }
        }
        break;
    case 6:
        if (At(t, e),
        Ht(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(D(162));
            o = e.stateNode,
            i = e.memoizedProps;
            try {
                o.nodeValue = i
            } catch (g) {
                ye(e, e.return, g)
            }
        }
        break;
    case 3:
        if (At(t, e),
        Ht(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                _i(t.containerInfo)
            } catch (g) {
                ye(e, e.return, g)
            }
        break;
    case 4:
        At(t, e),
        Ht(e);
        break;
    case 13:
        At(t, e),
        Ht(e),
        o = e.child,
        o.flags & 8192 && (i = o.memoizedState !== null,
        o.stateNode.isHidden = i,
        !i || o.alternate !== null && o.alternate.memoizedState !== null || (af = ve())),
        r & 4 && xp(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Ve = (u = Ve) || c,
        At(t, e),
        Ve = u) : At(t, e),
        Ht(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (_ = e,
                c = e.child; c !== null; ) {
                    for (d = _ = c; _ !== null; ) {
                        switch (f = _,
                        h = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Ei(4, f, f.return);
                            break;
                        case 1:
                            ao(f, f.return);
                            var x = f.stateNode;
                            if (typeof x.componentWillUnmount == "function") {
                                r = f,
                                n = f.return;
                                try {
                                    t = r,
                                    x.props = t.memoizedProps,
                                    x.state = t.memoizedState,
                                    x.componentWillUnmount()
                                } catch (g) {
                                    ye(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            ao(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                Sp(d);
                                continue
                            }
                        }
                        h !== null ? (h.return = f,
                        _ = h) : Sp(d)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (c === null) {
                        c = d;
                        try {
                            o = d.stateNode,
                            u ? (i = o.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            s = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = sy("display", s))
                        } catch (g) {
                            ye(e, e.return, g)
                        }
                    }
                } else if (d.tag === 6) {
                    if (c === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (g) {
                            ye(e, e.return, g)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    c === d && (c = null),
                    d = d.return
                }
                c === d && (c = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        At(t, e),
        Ht(e),
        r & 4 && xp(e);
        break;
    case 21:
        break;
    default:
        At(t, e),
        Ht(e)
    }
}
function Ht(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (jv(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(D(160))
            }
            switch (r.tag) {
            case 5:
                var o = r.stateNode;
                r.flags & 32 && (Di(o, ""),
                r.flags &= -33);
                var i = vp(e);
                kc(e, i, o);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , a = vp(e);
                Pc(e, a, s);
                break;
            default:
                throw Error(D(161))
            }
        } catch (l) {
            ye(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function iC(e, t, n) {
    _ = e,
    Ov(e)
}
function Ov(e, t, n) {
    for (var r = (e.mode & 1) !== 0; _ !== null; ) {
        var o = _
          , i = o.child;
        if (o.tag === 22 && r) {
            var s = o.memoizedState !== null || Is;
            if (!s) {
                var a = o.alternate
                  , l = a !== null && a.memoizedState !== null || Ve;
                a = Is;
                var u = Ve;
                if (Is = s,
                (Ve = l) && !u)
                    for (_ = o; _ !== null; )
                        s = _,
                        l = s.child,
                        s.tag === 22 && s.memoizedState !== null ? bp(o) : l !== null ? (l.return = s,
                        _ = l) : bp(o);
                for (; i !== null; )
                    _ = i,
                    Ov(i),
                    i = i.sibling;
                _ = o,
                Is = a,
                Ve = u
            }
            wp(e)
        } else
            o.subtreeFlags & 8772 && i !== null ? (i.return = o,
            _ = i) : wp(e)
    }
}
function wp(e) {
    for (; _ !== null; ) {
        var t = _;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ve || dl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ve)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var o = t.elementType === t.type ? n.memoizedProps : jt(t.type, n.memoizedProps);
                                r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && op(t, i, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            op(t, s, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && _i(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(D(163))
                    }
                Ve || t.flags & 512 && Tc(t)
            } catch (f) {
                ye(t, t.return, f)
            }
        }
        if (t === e) {
            _ = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            _ = n;
            break
        }
        _ = t.return
    }
}
function Sp(e) {
    for (; _ !== null; ) {
        var t = _;
        if (t === e) {
            _ = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            _ = n;
            break
        }
        _ = t.return
    }
}
function bp(e) {
    for (; _ !== null; ) {
        var t = _;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    dl(4, t)
                } catch (l) {
                    ye(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var o = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        ye(t, o, l)
                    }
                }
                var i = t.return;
                try {
                    Tc(t)
                } catch (l) {
                    ye(t, i, l)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    Tc(t)
                } catch (l) {
                    ye(t, s, l)
                }
            }
        } catch (l) {
            ye(t, t.return, l)
        }
        if (t === e) {
            _ = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            _ = a;
            break
        }
        _ = t.return
    }
}
var sC = Math.ceil
  , Da = Sn.ReactCurrentDispatcher
  , of = Sn.ReactCurrentOwner
  , wt = Sn.ReactCurrentBatchConfig
  , Z = 0
  , Ae = null
  , be = null
  , Me = 0
  , ot = 0
  , lo = dr(0)
  , Te = 0
  , Qi = null
  , Vr = 0
  , fl = 0
  , sf = 0
  , Ti = null
  , Xe = null
  , af = 0
  , Fo = 1 / 0
  , ln = null
  , La = !1
  , Ac = null
  , Zn = null
  , _s = !1
  , Wn = null
  , Oa = 0
  , Pi = 0
  , Nc = null
  , na = -1
  , ra = 0;
function Ge() {
    return Z & 6 ? ve() : na !== -1 ? na : na = ve()
}
function Jn(e) {
    return e.mode & 1 ? Z & 2 && Me !== 0 ? Me & -Me : Ub.transition !== null ? (ra === 0 && (ra = xy()),
    ra) : (e = te,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Py(e.type)),
    e) : 1
}
function Ft(e, t, n, r) {
    if (50 < Pi)
        throw Pi = 0,
        Nc = null,
        Error(D(185));
    as(e, n, r),
    (!(Z & 2) || e !== Ae) && (e === Ae && (!(Z & 2) && (fl |= n),
    Te === 4 && _n(e, Me)),
    tt(e, r),
    n === 1 && Z === 0 && !(t.mode & 1) && (Fo = ve() + 500,
    ll && fr()))
}
function tt(e, t) {
    var n = e.callbackNode;
    US(e, t);
    var r = va(e, e === Ae ? Me : 0);
    if (r === 0)
        n !== null && Mh(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && Mh(n),
        t === 1)
            e.tag === 0 ? $b(Cp.bind(null, e)) : Hy(Cp.bind(null, e)),
            Vb(function() {
                !(Z & 6) && fr()
            }),
            n = null;
        else {
            switch (wy(r)) {
            case 1:
                n = jd;
                break;
            case 4:
                n = yy;
                break;
            case 16:
                n = ya;
                break;
            case 536870912:
                n = vy;
                break;
            default:
                n = ya
            }
            n = Uv(n, Iv.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function Iv(e, t) {
    if (na = -1,
    ra = 0,
    Z & 6)
        throw Error(D(327));
    var n = e.callbackNode;
    if (wo() && e.callbackNode !== n)
        return null;
    var r = va(e, e === Ae ? Me : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Ia(e, r);
    else {
        t = r;
        var o = Z;
        Z |= 2;
        var i = Vv();
        (Ae !== e || Me !== t) && (ln = null,
        Fo = ve() + 500,
        jr(e, t));
        do
            try {
                uC();
                break
            } catch (a) {
                _v(e, a)
            }
        while (!0);
        Hd(),
        Da.current = i,
        Z = o,
        be !== null ? t = 0 : (Ae = null,
        Me = 0,
        t = Te)
    }
    if (t !== 0) {
        if (t === 2 && (o = nc(e),
        o !== 0 && (r = o,
        t = Rc(e, o))),
        t === 1)
            throw n = Qi,
            jr(e, 0),
            _n(e, r),
            tt(e, ve()),
            n;
        if (t === 6)
            _n(e, r);
        else {
            if (o = e.current.alternate,
            !(r & 30) && !aC(o) && (t = Ia(e, r),
            t === 2 && (i = nc(e),
            i !== 0 && (r = i,
            t = Rc(e, i))),
            t === 1))
                throw n = Qi,
                jr(e, 0),
                _n(e, r),
                tt(e, ve()),
                n;
            switch (e.finishedWork = o,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(D(345));
            case 2:
                xr(e, Xe, ln);
                break;
            case 3:
                if (_n(e, r),
                (r & 130023424) === r && (t = af + 500 - ve(),
                10 < t)) {
                    if (va(e, 0) !== 0)
                        break;
                    if (o = e.suspendedLanes,
                    (o & r) !== r) {
                        Ge(),
                        e.pingedLanes |= e.suspendedLanes & o;
                        break
                    }
                    e.timeoutHandle = cc(xr.bind(null, e, Xe, ln), t);
                    break
                }
                xr(e, Xe, ln);
                break;
            case 4:
                if (_n(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                o = -1; 0 < r; ) {
                    var s = 31 - Vt(r);
                    i = 1 << s,
                    s = t[s],
                    s > o && (o = s),
                    r &= ~i
                }
                if (r = o,
                r = ve() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * sC(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = cc(xr.bind(null, e, Xe, ln), r);
                    break
                }
                xr(e, Xe, ln);
                break;
            case 5:
                xr(e, Xe, ln);
                break;
            default:
                throw Error(D(329))
            }
        }
    }
    return tt(e, ve()),
    e.callbackNode === n ? Iv.bind(null, e) : null
}
function Rc(e, t) {
    var n = Ti;
    return e.current.memoizedState.isDehydrated && (jr(e, t).flags |= 256),
    e = Ia(e, t),
    e !== 2 && (t = Xe,
    Xe = n,
    t !== null && Mc(t)),
    e
}
function Mc(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e)
}
function aC(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var o = n[r]
                      , i = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!Bt(i(), o))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function _n(e, t) {
    for (t &= ~sf,
    t &= ~fl,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Vt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Cp(e) {
    if (Z & 6)
        throw Error(D(327));
    wo();
    var t = va(e, 0);
    if (!(t & 1))
        return tt(e, ve()),
        null;
    var n = Ia(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = nc(e);
        r !== 0 && (t = r,
        n = Rc(e, r))
    }
    if (n === 1)
        throw n = Qi,
        jr(e, 0),
        _n(e, t),
        tt(e, ve()),
        n;
    if (n === 6)
        throw Error(D(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    xr(e, Xe, ln),
    tt(e, ve()),
    null
}
function lf(e, t) {
    var n = Z;
    Z |= 1;
    try {
        return e(t)
    } finally {
        Z = n,
        Z === 0 && (Fo = ve() + 500,
        ll && fr())
    }
}
function Fr(e) {
    Wn !== null && Wn.tag === 0 && !(Z & 6) && wo();
    var t = Z;
    Z |= 1;
    var n = wt.transition
      , r = te;
    try {
        if (wt.transition = null,
        te = 1,
        e)
            return e()
    } finally {
        te = r,
        wt.transition = n,
        Z = t,
        !(Z & 6) && fr()
    }
}
function uf() {
    ot = lo.current,
    ae(lo)
}
function jr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    _b(n)),
    be !== null)
        for (n = be.return; n !== null; ) {
            var r = n;
            switch ($d(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && Ca();
                break;
            case 3:
                _o(),
                ae(Je),
                ae(Be),
                Xd();
                break;
            case 5:
                qd(r);
                break;
            case 4:
                _o();
                break;
            case 13:
                ae(de);
                break;
            case 19:
                ae(de);
                break;
            case 10:
                Kd(r.type._context);
                break;
            case 22:
            case 23:
                uf()
            }
            n = n.return
        }
    if (Ae = e,
    be = e = er(e.current, null),
    Me = ot = t,
    Te = 0,
    Qi = null,
    sf = fl = Vr = 0,
    Xe = Ti = null,
    br !== null) {
        for (t = 0; t < br.length; t++)
            if (n = br[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var o = r.next
                  , i = n.pending;
                if (i !== null) {
                    var s = i.next;
                    i.next = o,
                    r.next = s
                }
                n.pending = r
            }
        br = null
    }
    return e
}
function _v(e, t) {
    do {
        var n = be;
        try {
            if (Hd(),
            Js.current = ja,
            Ma) {
                for (var r = he.memoizedState; r !== null; ) {
                    var o = r.queue;
                    o !== null && (o.pending = null),
                    r = r.next
                }
                Ma = !1
            }
            if (_r = 0,
            ke = Ee = he = null,
            Ci = !1,
            Hi = 0,
            of.current = null,
            n === null || n.return === null) {
                Te = 1,
                Qi = t,
                be = null;
                break
            }
            e: {
                var i = e
                  , s = n.return
                  , a = n
                  , l = t;
                if (t = Me,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue,
                        c.memoizedState = f.memoizedState,
                        c.lanes = f.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var h = cp(s);
                    if (h !== null) {
                        h.flags &= -257,
                        dp(h, s, a, i, t),
                        h.mode & 1 && up(i, u, t),
                        t = h,
                        l = u;
                        var x = t.updateQueue;
                        if (x === null) {
                            var g = new Set;
                            g.add(l),
                            t.updateQueue = g
                        } else
                            x.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            up(i, u, t),
                            cf();
                            break e
                        }
                        l = Error(D(426))
                    }
                } else if (ue && a.mode & 1) {
                    var w = cp(s);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256),
                        dp(w, s, a, i, t),
                        Ud(Vo(l, a));
                        break e
                    }
                }
                i = l = Vo(l, a),
                Te !== 4 && (Te = 2),
                Ti === null ? Ti = [i] : Ti.push(i),
                i = s;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var m = wv(i, l, t);
                        rp(i, m);
                        break e;
                    case 1:
                        a = l;
                        var p = i.type
                          , y = i.stateNode;
                        if (!(i.flags & 128) && (typeof p.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (Zn === null || !Zn.has(y)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var b = Sv(i, a, t);
                            rp(i, b);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            zv(n)
        } catch (C) {
            t = C,
            be === n && n !== null && (be = n = n.return);
            continue
        }
        break
    } while (!0)
}
function Vv() {
    var e = Da.current;
    return Da.current = ja,
    e === null ? ja : e
}
function cf() {
    (Te === 0 || Te === 3 || Te === 2) && (Te = 4),
    Ae === null || !(Vr & 268435455) && !(fl & 268435455) || _n(Ae, Me)
}
function Ia(e, t) {
    var n = Z;
    Z |= 2;
    var r = Vv();
    (Ae !== e || Me !== t) && (ln = null,
    jr(e, t));
    do
        try {
            lC();
            break
        } catch (o) {
            _v(e, o)
        }
    while (!0);
    if (Hd(),
    Z = n,
    Da.current = r,
    be !== null)
        throw Error(D(261));
    return Ae = null,
    Me = 0,
    Te
}
function lC() {
    for (; be !== null; )
        Fv(be)
}
function uC() {
    for (; be !== null && !LS(); )
        Fv(be)
}
function Fv(e) {
    var t = $v(e.alternate, e, ot);
    e.memoizedProps = e.pendingProps,
    t === null ? zv(e) : be = t,
    of.current = null
}
function zv(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = nC(n, t),
            n !== null) {
                n.flags &= 32767,
                be = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                Te = 6,
                be = null;
                return
            }
        } else if (n = tC(n, t, ot),
        n !== null) {
            be = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            be = t;
            return
        }
        be = t = e
    } while (t !== null);
    Te === 0 && (Te = 5)
}
function xr(e, t, n) {
    var r = te
      , o = wt.transition;
    try {
        wt.transition = null,
        te = 1,
        cC(e, t, n, r)
    } finally {
        wt.transition = o,
        te = r
    }
    return null
}
function cC(e, t, n, r) {
    do
        wo();
    while (Wn !== null);
    if (Z & 6)
        throw Error(D(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(D(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (WS(e, i),
    e === Ae && (be = Ae = null,
    Me = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || _s || (_s = !0,
    Uv(ya, function() {
        return wo(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = wt.transition,
        wt.transition = null;
        var s = te;
        te = 1;
        var a = Z;
        Z |= 4,
        of.current = null,
        oC(e, n),
        Lv(n, e),
        Rb(lc),
        xa = !!ac,
        lc = ac = null,
        e.current = n,
        iC(n),
        OS(),
        Z = a,
        te = s,
        wt.transition = i
    } else
        e.current = n;
    if (_s && (_s = !1,
    Wn = e,
    Oa = o),
    i = e.pendingLanes,
    i === 0 && (Zn = null),
    VS(n.stateNode),
    tt(e, ve()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            o = t[n],
            r(o.value, {
                componentStack: o.stack,
                digest: o.digest
            });
    if (La)
        throw La = !1,
        e = Ac,
        Ac = null,
        e;
    return Oa & 1 && e.tag !== 0 && wo(),
    i = e.pendingLanes,
    i & 1 ? e === Nc ? Pi++ : (Pi = 0,
    Nc = e) : Pi = 0,
    fr(),
    null
}
function wo() {
    if (Wn !== null) {
        var e = wy(Oa)
          , t = wt.transition
          , n = te;
        try {
            if (wt.transition = null,
            te = 16 > e ? 16 : e,
            Wn === null)
                var r = !1;
            else {
                if (e = Wn,
                Wn = null,
                Oa = 0,
                Z & 6)
                    throw Error(D(331));
                var o = Z;
                for (Z |= 4,
                _ = e.current; _ !== null; ) {
                    var i = _
                      , s = i.child;
                    if (_.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (_ = u; _ !== null; ) {
                                    var c = _;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Ei(8, c, i)
                                    }
                                    var d = c.child;
                                    if (d !== null)
                                        d.return = c,
                                        _ = d;
                                    else
                                        for (; _ !== null; ) {
                                            c = _;
                                            var f = c.sibling
                                              , h = c.return;
                                            if (Mv(c),
                                            c === u) {
                                                _ = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h,
                                                _ = f;
                                                break
                                            }
                                            _ = h
                                        }
                                }
                            }
                            var x = i.alternate;
                            if (x !== null) {
                                var g = x.child;
                                if (g !== null) {
                                    x.child = null;
                                    do {
                                        var w = g.sibling;
                                        g.sibling = null,
                                        g = w
                                    } while (g !== null)
                                }
                            }
                            _ = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && s !== null)
                        s.return = i,
                        _ = s;
                    else
                        e: for (; _ !== null; ) {
                            if (i = _,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Ei(9, i, i.return)
                                }
                            var m = i.sibling;
                            if (m !== null) {
                                m.return = i.return,
                                _ = m;
                                break e
                            }
                            _ = i.return
                        }
                }
                var p = e.current;
                for (_ = p; _ !== null; ) {
                    s = _;
                    var y = s.child;
                    if (s.subtreeFlags & 2064 && y !== null)
                        y.return = s,
                        _ = y;
                    else
                        e: for (s = p; _ !== null; ) {
                            if (a = _,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        dl(9, a)
                                    }
                                } catch (C) {
                                    ye(a, a.return, C)
                                }
                            if (a === s) {
                                _ = null;
                                break e
                            }
                            var b = a.sibling;
                            if (b !== null) {
                                b.return = a.return,
                                _ = b;
                                break e
                            }
                            _ = a.return
                        }
                }
                if (Z = o,
                fr(),
                Zt && typeof Zt.onPostCommitFiberRoot == "function")
                    try {
                        Zt.onPostCommitFiberRoot(rl, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            te = n,
            wt.transition = t
        }
    }
    return !1
}
function Ep(e, t, n) {
    t = Vo(n, t),
    t = wv(e, t, 1),
    e = Xn(e, t, 1),
    t = Ge(),
    e !== null && (as(e, 1, t),
    tt(e, t))
}
function ye(e, t, n) {
    if (e.tag === 3)
        Ep(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Ep(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Zn === null || !Zn.has(r))) {
                    e = Vo(n, e),
                    e = Sv(t, e, 1),
                    t = Xn(t, e, 1),
                    e = Ge(),
                    t !== null && (as(t, 1, e),
                    tt(t, e));
                    break
                }
            }
            t = t.return
        }
}
function dC(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Ge(),
    e.pingedLanes |= e.suspendedLanes & n,
    Ae === e && (Me & n) === n && (Te === 4 || Te === 3 && (Me & 130023424) === Me && 500 > ve() - af ? jr(e, 0) : sf |= n),
    tt(e, t)
}
function Bv(e, t) {
    t === 0 && (e.mode & 1 ? (t = ks,
    ks <<= 1,
    !(ks & 130023424) && (ks = 4194304)) : t = 1);
    var n = Ge();
    e = gn(e, t),
    e !== null && (as(e, t, n),
    tt(e, n))
}
function fC(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    Bv(e, n)
}
function hC(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(D(314))
    }
    r !== null && r.delete(t),
    Bv(e, n)
}
var $v;
$v = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Je.current)
            Ze = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Ze = !1,
                eC(e, t, n);
            Ze = !!(e.flags & 131072)
        }
    else
        Ze = !1,
        ue && t.flags & 1048576 && Ky(t, Pa, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        ta(e, t),
        e = t.pendingProps;
        var o = Lo(t, Be.current);
        xo(t, n),
        o = Jd(null, t, r, e, o, n);
        var i = ef();
        return t.flags |= 1,
        typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        et(r) ? (i = !0,
        Ea(t)) : i = !1,
        t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
        Qd(t),
        o.updater = cl,
        t.stateNode = o,
        o._reactInternals = t,
        yc(t, r, e, n),
        t = wc(null, t, r, !0, i, n)) : (t.tag = 0,
        ue && i && Bd(t),
        Ue(null, t, o, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (ta(e, t),
            e = t.pendingProps,
            o = r._init,
            r = o(r._payload),
            t.type = r,
            o = t.tag = mC(r),
            e = jt(r, e),
            o) {
            case 0:
                t = xc(null, t, r, e, n);
                break e;
            case 1:
                t = pp(null, t, r, e, n);
                break e;
            case 11:
                t = fp(null, t, r, e, n);
                break e;
            case 14:
                t = hp(null, t, r, jt(r.type, e), n);
                break e
            }
            throw Error(D(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : jt(r, o),
        xc(e, t, r, o, n);
    case 1:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : jt(r, o),
        pp(e, t, r, o, n);
    case 3:
        e: {
            if (Tv(t),
            e === null)
                throw Error(D(387));
            r = t.pendingProps,
            i = t.memoizedState,
            o = i.element,
            Zy(e, t),
            Na(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = i,
                t.memoizedState = i,
                t.flags & 256) {
                    o = Vo(Error(D(423)), t),
                    t = mp(e, t, r, n, o);
                    break e
                } else if (r !== o) {
                    o = Vo(Error(D(424)), t),
                    t = mp(e, t, r, n, o);
                    break e
                } else
                    for (st = qn(t.stateNode.containerInfo.firstChild),
                    at = t,
                    ue = !0,
                    _t = null,
                    n = qy(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Oo(),
                r === o) {
                    t = yn(e, t, n);
                    break e
                }
                Ue(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Jy(t),
        e === null && pc(t),
        r = t.type,
        o = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        s = o.children,
        uc(r, o) ? s = null : i !== null && uc(r, i) && (t.flags |= 32),
        Ev(e, t),
        Ue(e, t, s, n),
        t.child;
    case 6:
        return e === null && pc(t),
        null;
    case 13:
        return Pv(e, t, n);
    case 4:
        return Yd(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Io(t, null, r, n) : Ue(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : jt(r, o),
        fp(e, t, r, o, n);
    case 7:
        return Ue(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return Ue(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return Ue(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            o = t.pendingProps,
            i = t.memoizedProps,
            s = o.value,
            re(ka, r._currentValue),
            r._currentValue = s,
            i !== null)
                if (Bt(i.value, s)) {
                    if (i.children === o.children && !Je.current) {
                        t = yn(e, t, n);
                        break e
                    }
                } else
                    for (i = t.child,
                    i !== null && (i.return = t); i !== null; ) {
                        var a = i.dependencies;
                        if (a !== null) {
                            s = i.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (i.tag === 1) {
                                        l = hn(-1, n & -n),
                                        l.tag = 2;
                                        var u = i.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    i.lanes |= n,
                                    l = i.alternate,
                                    l !== null && (l.lanes |= n),
                                    mc(i.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (i.tag === 10)
                            s = i.type === t.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (s = i.return,
                            s === null)
                                throw Error(D(341));
                            s.lanes |= n,
                            a = s.alternate,
                            a !== null && (a.lanes |= n),
                            mc(s, n, t),
                            s = i.sibling
                        } else
                            s = i.child;
                        if (s !== null)
                            s.return = i;
                        else
                            for (s = i; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (i = s.sibling,
                                i !== null) {
                                    i.return = s.return,
                                    s = i;
                                    break
                                }
                                s = s.return
                            }
                        i = s
                    }
            Ue(e, t, o.children, n),
            t = t.child
        }
        return t;
    case 9:
        return o = t.type,
        r = t.pendingProps.children,
        xo(t, n),
        o = Ct(o),
        r = r(o),
        t.flags |= 1,
        Ue(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        o = jt(r, t.pendingProps),
        o = jt(r.type, o),
        hp(e, t, r, o, n);
    case 15:
        return bv(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : jt(r, o),
        ta(e, t),
        t.tag = 1,
        et(r) ? (e = !0,
        Ea(t)) : e = !1,
        xo(t, n),
        xv(t, r, o),
        yc(t, r, o, n),
        wc(null, t, r, !0, e, n);
    case 19:
        return kv(e, t, n);
    case 22:
        return Cv(e, t, n)
    }
    throw Error(D(156, t.tag))
}
;
function Uv(e, t) {
    return gy(e, t)
}
function pC(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function vt(e, t, n, r) {
    return new pC(e,t,n,r)
}
function df(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function mC(e) {
    if (typeof e == "function")
        return df(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Nd)
            return 11;
        if (e === Rd)
            return 14
    }
    return 2
}
function er(e, t) {
    var n = e.alternate;
    return n === null ? (n = vt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function oa(e, t, n, r, o, i) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        df(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case Zr:
            return Dr(n.children, o, i, t);
        case Ad:
            s = 8,
            o |= 8;
            break;
        case Bu:
            return e = vt(12, n, t, o | 2),
            e.elementType = Bu,
            e.lanes = i,
            e;
        case $u:
            return e = vt(13, n, t, o),
            e.elementType = $u,
            e.lanes = i,
            e;
        case Uu:
            return e = vt(19, n, t, o),
            e.elementType = Uu,
            e.lanes = i,
            e;
        case Jg:
            return hl(n, o, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Xg:
                    s = 10;
                    break e;
                case Zg:
                    s = 9;
                    break e;
                case Nd:
                    s = 11;
                    break e;
                case Rd:
                    s = 14;
                    break e;
                case Ln:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(D(130, e == null ? e : typeof e, ""))
        }
    return t = vt(s, n, t, o),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function Dr(e, t, n, r) {
    return e = vt(7, e, r, t),
    e.lanes = n,
    e
}
function hl(e, t, n, r) {
    return e = vt(22, e, r, t),
    e.elementType = Jg,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function pu(e, t, n) {
    return e = vt(6, e, null, t),
    e.lanes = n,
    e
}
function mu(e, t, n) {
    return t = vt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function gC(e, t, n, r, o) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Yl(0),
    this.expirationTimes = Yl(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Yl(0),
    this.identifierPrefix = r,
    this.onRecoverableError = o,
    this.mutableSourceEagerHydrationData = null
}
function ff(e, t, n, r, o, i, s, a, l) {
    return e = new gC(e,t,n,a,l),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = vt(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Qd(i),
    e
}
function yC(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Xr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function Wv(e) {
    if (!e)
        return rr;
    e = e._reactInternals;
    e: {
        if ($r(e) !== e || e.tag !== 1)
            throw Error(D(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (et(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(D(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (et(n))
            return Wy(e, n, t)
    }
    return t
}
function Hv(e, t, n, r, o, i, s, a, l) {
    return e = ff(n, r, !0, e, o, i, s, a, l),
    e.context = Wv(null),
    n = e.current,
    r = Ge(),
    o = Jn(n),
    i = hn(r, o),
    i.callback = t ?? null,
    Xn(n, i, o),
    e.current.lanes = o,
    as(e, o, r),
    tt(e, r),
    e
}
function pl(e, t, n, r) {
    var o = t.current
      , i = Ge()
      , s = Jn(o);
    return n = Wv(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = hn(i, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = Xn(o, t, s),
    e !== null && (Ft(e, o, s, i),
    Zs(e, o, s)),
    s
}
function _a(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Tp(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function hf(e, t) {
    Tp(e, t),
    (e = e.alternate) && Tp(e, t)
}
function vC() {
    return null
}
var Kv = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function pf(e) {
    this._internalRoot = e
}
ml.prototype.render = pf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(D(409));
    pl(e, t, null, null)
}
;
ml.prototype.unmount = pf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Fr(function() {
            pl(null, e, null, null)
        }),
        t[mn] = null
    }
}
;
function ml(e) {
    this._internalRoot = e
}
ml.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Cy();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < In.length && t !== 0 && t < In[n].priority; n++)
            ;
        In.splice(n, 0, e),
        n === 0 && Ty(e)
    }
}
;
function mf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function gl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function Pp() {}
function xC(e, t, n, r, o) {
    if (o) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = _a(s);
                i.call(u)
            }
        }
        var s = Hv(t, r, e, 0, null, !1, !1, "", Pp);
        return e._reactRootContainer = s,
        e[mn] = s.current,
        zi(e.nodeType === 8 ? e.parentNode : e),
        Fr(),
        s
    }
    for (; o = e.lastChild; )
        e.removeChild(o);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = _a(l);
            a.call(u)
        }
    }
    var l = ff(e, 0, !1, null, null, !1, !1, "", Pp);
    return e._reactRootContainer = l,
    e[mn] = l.current,
    zi(e.nodeType === 8 ? e.parentNode : e),
    Fr(function() {
        pl(t, l, n, r)
    }),
    l
}
function yl(e, t, n, r, o) {
    var i = n._reactRootContainer;
    if (i) {
        var s = i;
        if (typeof o == "function") {
            var a = o;
            o = function() {
                var l = _a(s);
                a.call(l)
            }
        }
        pl(t, s, e, o)
    } else
        s = xC(n, t, e, o, r);
    return _a(s)
}
Sy = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = mi(t.pendingLanes);
            n !== 0 && (Dd(t, n | 1),
            tt(t, ve()),
            !(Z & 6) && (Fo = ve() + 500,
            fr()))
        }
        break;
    case 13:
        Fr(function() {
            var r = gn(e, 1);
            if (r !== null) {
                var o = Ge();
                Ft(r, e, 1, o)
            }
        }),
        hf(e, 1)
    }
}
;
Ld = function(e) {
    if (e.tag === 13) {
        var t = gn(e, 134217728);
        if (t !== null) {
            var n = Ge();
            Ft(t, e, 134217728, n)
        }
        hf(e, 134217728)
    }
}
;
by = function(e) {
    if (e.tag === 13) {
        var t = Jn(e)
          , n = gn(e, t);
        if (n !== null) {
            var r = Ge();
            Ft(n, e, t, r)
        }
        hf(e, t)
    }
}
;
Cy = function() {
    return te
}
;
Ey = function(e, t) {
    var n = te;
    try {
        return te = e,
        t()
    } finally {
        te = n
    }
}
;
Ju = function(e, t, n) {
    switch (t) {
    case "input":
        if (Ku(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var o = al(r);
                    if (!o)
                        throw Error(D(90));
                    ty(r),
                    Ku(r, o)
                }
            }
        }
        break;
    case "textarea":
        ry(e, n);
        break;
    case "select":
        t = n.value,
        t != null && mo(e, !!n.multiple, t, !1)
    }
}
;
cy = lf;
dy = Fr;
var wC = {
    usingClientEntryPoint: !1,
    Events: [us, no, al, ly, uy, lf]
}
  , ui = {
    findFiberByHostInstance: Sr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , SC = {
    bundleType: ui.bundleType,
    version: ui.version,
    rendererPackageName: ui.rendererPackageName,
    rendererConfig: ui.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Sn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = py(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: ui.findFiberByHostInstance || vC,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Vs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Vs.isDisabled && Vs.supportsFiber)
        try {
            rl = Vs.inject(SC),
            Zt = Vs
        } catch {}
}
dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = wC;
dt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!mf(t))
        throw Error(D(200));
    return yC(e, t, null, n)
}
;
dt.createRoot = function(e, t) {
    if (!mf(e))
        throw Error(D(299));
    var n = !1
      , r = ""
      , o = Kv;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    t = ff(e, 1, !1, null, null, n, !1, r, o),
    e[mn] = t.current,
    zi(e.nodeType === 8 ? e.parentNode : e),
    new pf(t)
}
;
dt.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(D(188)) : (e = Object.keys(e).join(","),
        Error(D(268, e)));
    return e = py(t),
    e = e === null ? null : e.stateNode,
    e
}
;
dt.flushSync = function(e) {
    return Fr(e)
}
;
dt.hydrate = function(e, t, n) {
    if (!gl(t))
        throw Error(D(200));
    return yl(null, e, t, !0, n)
}
;
dt.hydrateRoot = function(e, t, n) {
    if (!mf(e))
        throw Error(D(405));
    var r = n != null && n.hydratedSources || null
      , o = !1
      , i = ""
      , s = Kv;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = Hv(t, null, e, 1, n ?? null, o, !1, i, s),
    e[mn] = t.current,
    zi(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            o = n._getVersion,
            o = o(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
    return new ml(t)
}
;
dt.render = function(e, t, n) {
    if (!gl(t))
        throw Error(D(200));
    return yl(null, e, t, !1, n)
}
;
dt.unmountComponentAtNode = function(e) {
    if (!gl(e))
        throw Error(D(40));
    return e._reactRootContainer ? (Fr(function() {
        yl(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[mn] = null
        })
    }),
    !0) : !1
}
;
dt.unstable_batchedUpdates = lf;
dt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!gl(n))
        throw Error(D(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(D(38));
    return yl(e, t, n, !1, r)
}
;
dt.version = "18.3.1-next-f1338f8080-20240426";
function Gv() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gv)
        } catch (e) {
            console.error(e)
        }
}
Gv(),
Gg.exports = dt;
var ds = Gg.exports;
const Qv = Og(ds);
var Yv, kp = ds;
Yv = kp.createRoot,
kp.hydrateRoot;
const bC = 1
  , CC = 1e6;
let gu = 0;
function EC() {
    return gu = (gu + 1) % Number.MAX_SAFE_INTEGER,
    gu.toString()
}
const yu = new Map
  , Ap = e => {
    if (yu.has(e))
        return;
    const t = setTimeout( () => {
        yu.delete(e),
        ki({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , CC);
    yu.set(e, t)
}
  , TC = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, bC)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Ap(n) : e.toasts.forEach(r => {
                Ap(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , ia = [];
let sa = {
    toasts: []
};
function ki(e) {
    sa = TC(sa, e),
    ia.forEach(t => {
        t(sa)
    }
    )
}
function PC({...e}) {
    const t = EC()
      , n = o => ki({
        type: "UPDATE_TOAST",
        toast: {
            ...o,
            id: t
        }
    })
      , r = () => ki({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return ki({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: o => {
                o || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function qv() {
    const [e,t] = S.useState(sa);
    return S.useEffect( () => (ia.push(t),
    () => {
        const n = ia.indexOf(t);
        n > -1 && ia.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: PC,
        dismiss: n => ki({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function xe(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(o) {
        if (e == null || e(o),
        n === !1 || !o.defaultPrevented)
            return t == null ? void 0 : t(o)
    }
}
function Np(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function Xv(...e) {
    return t => {
        let n = !1;
        const r = e.map(o => {
            const i = Np(o, t);
            return !n && typeof i == "function" && (n = !0),
            i
        }
        );
        if (n)
            return () => {
                for (let o = 0; o < r.length; o++) {
                    const i = r[o];
                    typeof i == "function" ? i() : Np(e[o], null)
                }
            }
    }
}
function ct(...e) {
    return S.useCallback(Xv(...e), e)
}
function Go(e, t=[]) {
    let n = [];
    function r(i, s) {
        const a = S.createContext(s)
          , l = n.length;
        n = [...n, s];
        const u = d => {
            var m;
            const {scope: f, children: h, ...x} = d
              , g = ((m = f == null ? void 0 : f[e]) == null ? void 0 : m[l]) || a
              , w = S.useMemo( () => x, Object.values(x));
            return v.jsx(g.Provider, {
                value: w,
                children: h
            })
        }
        ;
        u.displayName = i + "Provider";
        function c(d, f) {
            var g;
            const h = ((g = f == null ? void 0 : f[e]) == null ? void 0 : g[l]) || a
              , x = S.useContext(h);
            if (x)
                return x;
            if (s !== void 0)
                return s;
            throw new Error(`\`${d}\` must be used within \`${i}\``)
        }
        return [u, c]
    }
    const o = () => {
        const i = n.map(s => S.createContext(s));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || i;
            return S.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return o.scopeName = e,
    [r, kC(o, ...t)]
}
function kC(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(i) {
            const s = r.reduce( (a, {useScope: l, scopeName: u}) => {
                const d = l(i)[`__scope${u}`];
                return {
                    ...a,
                    ...d
                }
            }
            , {});
            return S.useMemo( () => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Va(e) {
    const t = NC(e)
      , n = S.forwardRef( (r, o) => {
        const {children: i, ...s} = r
          , a = S.Children.toArray(i)
          , l = a.find(MC);
        if (l) {
            const u = l.props.children
              , c = a.map(d => d === l ? S.Children.count(u) > 1 ? S.Children.only(null) : S.isValidElement(u) ? u.props.children : null : d);
            return v.jsx(t, {
                ...s,
                ref: o,
                children: S.isValidElement(u) ? S.cloneElement(u, void 0, c) : null
            })
        }
        return v.jsx(t, {
            ...s,
            ref: o,
            children: i
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
var AC = Va("Slot");
function NC(e) {
    const t = S.forwardRef( (n, r) => {
        const {children: o, ...i} = n;
        if (S.isValidElement(o)) {
            const s = DC(o)
              , a = jC(i, o.props);
            return o.type !== S.Fragment && (a.ref = r ? Xv(r, s) : s),
            S.cloneElement(o, a)
        }
        return S.Children.count(o) > 1 ? S.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var Zv = Symbol("radix.slottable");
function RC(e) {
    const t = ({children: n}) => v.jsx(v.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = Zv,
    t
}
function MC(e) {
    return S.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === Zv
}
function jC(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const o = e[r]
          , i = t[r];
        /^on[A-Z]/.test(r) ? o && i ? n[r] = (...a) => {
            const l = i(...a);
            return o(...a),
            l
        }
        : o && (n[r] = o) : r === "style" ? n[r] = {
            ...o,
            ...i
        } : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function DC(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function Jv(e) {
    const t = e + "CollectionProvider"
      , [n,r] = Go(t)
      , [o,i] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , s = g => {
        const {scope: w, children: m} = g
          , p = R.useRef(null)
          , y = R.useRef(new Map).current;
        return v.jsx(o, {
            scope: w,
            itemMap: y,
            collectionRef: p,
            children: m
        })
    }
    ;
    s.displayName = t;
    const a = e + "CollectionSlot"
      , l = Va(a)
      , u = R.forwardRef( (g, w) => {
        const {scope: m, children: p} = g
          , y = i(a, m)
          , b = ct(w, y.collectionRef);
        return v.jsx(l, {
            ref: b,
            children: p
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , d = "data-radix-collection-item"
      , f = Va(c)
      , h = R.forwardRef( (g, w) => {
        const {scope: m, children: p, ...y} = g
          , b = R.useRef(null)
          , C = ct(w, b)
          , E = i(c, m);
        return R.useEffect( () => (E.itemMap.set(b, {
            ref: b,
            ...y
        }),
        () => void E.itemMap.delete(b))),
        v.jsx(f, {
            [d]: "",
            ref: C,
            children: p
        })
    }
    );
    h.displayName = c;
    function x(g) {
        const w = i(e + "CollectionConsumer", g);
        return R.useCallback( () => {
            const p = w.collectionRef.current;
            if (!p)
                return [];
            const y = Array.from(p.querySelectorAll(`[${d}]`));
            return Array.from(w.itemMap.values()).sort( (E, T) => y.indexOf(E.ref.current) - y.indexOf(T.ref.current))
        }
        , [w.collectionRef, w.itemMap])
    }
    return [{
        Provider: s,
        Slot: u,
        ItemSlot: h
    }, x, r]
}
var LC = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , Pe = LC.reduce( (e, t) => {
    const n = Va(`Primitive.${t}`)
      , r = S.forwardRef( (o, i) => {
        const {asChild: s, ...a} = o
          , l = s ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        v.jsx(l, {
            ...a,
            ref: i
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function e0(e, t) {
    e && ds.flushSync( () => e.dispatchEvent(t))
}
function or(e) {
    const t = S.useRef(e);
    return S.useEffect( () => {
        t.current = e
    }
    ),
    S.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function OC(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = or(e);
    S.useEffect( () => {
        const r = o => {
            o.key === "Escape" && n(o)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var IC = "DismissableLayer", jc = "dismissableLayer.update", _C = "dismissableLayer.pointerDownOutside", VC = "dismissableLayer.focusOutside", Rp, t0 = S.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), gf = S.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: o, onFocusOutside: i, onInteractOutside: s, onDismiss: a, ...l} = e
      , u = S.useContext(t0)
      , [c,d] = S.useState(null)
      , f = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,h] = S.useState({})
      , x = ct(t, T => d(T))
      , g = Array.from(u.layers)
      , [w] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , m = g.indexOf(w)
      , p = c ? g.indexOf(c) : -1
      , y = u.layersWithOutsidePointerEventsDisabled.size > 0
      , b = p >= m
      , C = zC(T => {
        const P = T.target
          , M = [...u.branches].some(j => j.contains(P));
        !b || M || (o == null || o(T),
        s == null || s(T),
        T.defaultPrevented || a == null || a())
    }
    , f)
      , E = BC(T => {
        const P = T.target;
        [...u.branches].some(j => j.contains(P)) || (i == null || i(T),
        s == null || s(T),
        T.defaultPrevented || a == null || a())
    }
    , f);
    return OC(T => {
        p === u.layers.size - 1 && (r == null || r(T),
        !T.defaultPrevented && a && (T.preventDefault(),
        a()))
    }
    , f),
    S.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Rp = f.body.style.pointerEvents,
            f.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            Mp(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = Rp)
            }
    }
    , [c, f, n, u]),
    S.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        Mp())
    }
    , [c, u]),
    S.useEffect( () => {
        const T = () => h({});
        return document.addEventListener(jc, T),
        () => document.removeEventListener(jc, T)
    }
    , []),
    v.jsx(Pe.div, {
        ...l,
        ref: x,
        style: {
            pointerEvents: y ? b ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: xe(e.onFocusCapture, E.onFocusCapture),
        onBlurCapture: xe(e.onBlurCapture, E.onBlurCapture),
        onPointerDownCapture: xe(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
gf.displayName = IC;
var FC = "DismissableLayerBranch"
  , n0 = S.forwardRef( (e, t) => {
    const n = S.useContext(t0)
      , r = S.useRef(null)
      , o = ct(t, r);
    return S.useEffect( () => {
        const i = r.current;
        if (i)
            return n.branches.add(i),
            () => {
                n.branches.delete(i)
            }
    }
    , [n.branches]),
    v.jsx(Pe.div, {
        ...e,
        ref: o
    })
}
);
n0.displayName = FC;
function zC(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = or(e)
      , r = S.useRef(!1)
      , o = S.useRef( () => {}
    );
    return S.useEffect( () => {
        const i = a => {
            if (a.target && !r.current) {
                let l = function() {
                    r0(_C, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", o.current),
                o.current = l,
                t.addEventListener("click", o.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", o.current);
            r.current = !1
        }
          , s = window.setTimeout( () => {
            t.addEventListener("pointerdown", i)
        }
        , 0);
        return () => {
            window.clearTimeout(s),
            t.removeEventListener("pointerdown", i),
            t.removeEventListener("click", o.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function BC(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = or(e)
      , r = S.useRef(!1);
    return S.useEffect( () => {
        const o = i => {
            i.target && !r.current && r0(VC, n, {
                originalEvent: i
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function Mp() {
    const e = new CustomEvent(jc);
    document.dispatchEvent(e)
}
function r0(e, t, n, {discrete: r}) {
    const o = n.originalEvent.target
      , i = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? e0(o, i) : o.dispatchEvent(i)
}
var $C = gf
  , UC = n0
  , tn = globalThis != null && globalThis.document ? S.useLayoutEffect : () => {}
  , WC = "Portal"
  , o0 = S.forwardRef( (e, t) => {
    var a;
    const {container: n, ...r} = e
      , [o,i] = S.useState(!1);
    tn( () => i(!0), []);
    const s = n || o && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return s ? Qv.createPortal(v.jsx(Pe.div, {
        ...r,
        ref: t
    }), s) : null
}
);
o0.displayName = WC;
function HC(e, t) {
    return S.useReducer( (n, r) => t[n][r] ?? n, e)
}
var vl = e => {
    const {present: t, children: n} = e
      , r = KC(t)
      , o = typeof n == "function" ? n({
        present: r.isPresent
    }) : S.Children.only(n)
      , i = ct(r.ref, GC(o));
    return typeof n == "function" || r.isPresent ? S.cloneElement(o, {
        ref: i
    }) : null
}
;
vl.displayName = "Presence";
function KC(e) {
    const [t,n] = S.useState()
      , r = S.useRef(null)
      , o = S.useRef(e)
      , i = S.useRef("none")
      , s = e ? "mounted" : "unmounted"
      , [a,l] = HC(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return S.useEffect( () => {
        const u = Fs(r.current);
        i.current = a === "mounted" ? u : "none"
    }
    , [a]),
    tn( () => {
        const u = r.current
          , c = o.current;
        if (c !== e) {
            const f = i.current
              , h = Fs(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            o.current = e
        }
    }
    , [e, l]),
    tn( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , d = h => {
                const g = Fs(r.current).includes(h.animationName);
                if (h.target === t && g && (l("ANIMATION_END"),
                !o.current)) {
                    const w = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
                    }
                    )
                }
            }
              , f = h => {
                h.target === t && (i.current = Fs(r.current))
            }
            ;
            return t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: S.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Fs(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function GC(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var QC = Ed[" useInsertionEffect ".trim().toString()] || tn;
function xl({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [o,i,s] = YC({
        defaultProp: t,
        onChange: n
    })
      , a = e !== void 0
      , l = a ? e : o;
    {
        const c = S.useRef(e !== void 0);
        S.useEffect( () => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, r])
    }
    const u = S.useCallback(c => {
        var d;
        if (a) {
            const f = qC(c) ? c(e) : c;
            f !== e && ((d = s.current) == null || d.call(s, f))
        } else
            i(c)
    }
    , [a, e, i, s]);
    return [l, u]
}
function YC({defaultProp: e, onChange: t}) {
    const [n,r] = S.useState(e)
      , o = S.useRef(n)
      , i = S.useRef(t);
    return QC( () => {
        i.current = t
    }
    , [t]),
    S.useEffect( () => {
        var s;
        o.current !== n && ((s = i.current) == null || s.call(i, n),
        o.current = n)
    }
    , [n, o]),
    [n, r, i]
}
function qC(e) {
    return typeof e == "function"
}
var XC = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , ZC = "VisuallyHidden"
  , wl = S.forwardRef( (e, t) => v.jsx(Pe.span, {
    ...e,
    ref: t,
    style: {
        ...XC,
        ...e.style
    }
}));
wl.displayName = ZC;
var JC = wl
  , yf = "ToastProvider"
  , [vf,eE,tE] = Jv("Toast")
  , [i0,pD] = Go("Toast", [tE])
  , [nE,Sl] = i0(yf)
  , s0 = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: o="right", swipeThreshold: i=50, children: s} = e
      , [a,l] = S.useState(null)
      , [u,c] = S.useState(0)
      , d = S.useRef(!1)
      , f = S.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${yf}\`. Expected non-empty \`string\`.`),
    v.jsx(vf.Provider, {
        scope: t,
        children: v.jsx(nE, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: o,
            swipeThreshold: i,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: S.useCallback( () => c(h => h + 1), []),
            onToastRemove: S.useCallback( () => c(h => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: s
        })
    })
}
;
s0.displayName = yf;
var a0 = "ToastViewport"
  , rE = ["F8"]
  , Dc = "toast.viewportPause"
  , Lc = "toast.viewportResume"
  , l0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=rE, label: o="Notifications ({hotkey})", ...i} = e
      , s = Sl(a0, n)
      , a = eE(n)
      , l = S.useRef(null)
      , u = S.useRef(null)
      , c = S.useRef(null)
      , d = S.useRef(null)
      , f = ct(t, d, s.onViewportChange)
      , h = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , x = s.toastCount > 0;
    S.useEffect( () => {
        const w = m => {
            var y;
            r.length !== 0 && r.every(b => m[b] || m.code === b) && ((y = d.current) == null || y.focus())
        }
        ;
        return document.addEventListener("keydown", w),
        () => document.removeEventListener("keydown", w)
    }
    , [r]),
    S.useEffect( () => {
        const w = l.current
          , m = d.current;
        if (x && w && m) {
            const p = () => {
                if (!s.isClosePausedRef.current) {
                    const E = new CustomEvent(Dc);
                    m.dispatchEvent(E),
                    s.isClosePausedRef.current = !0
                }
            }
              , y = () => {
                if (s.isClosePausedRef.current) {
                    const E = new CustomEvent(Lc);
                    m.dispatchEvent(E),
                    s.isClosePausedRef.current = !1
                }
            }
              , b = E => {
                !w.contains(E.relatedTarget) && y()
            }
              , C = () => {
                w.contains(document.activeElement) || y()
            }
            ;
            return w.addEventListener("focusin", p),
            w.addEventListener("focusout", b),
            w.addEventListener("pointermove", p),
            w.addEventListener("pointerleave", C),
            window.addEventListener("blur", p),
            window.addEventListener("focus", y),
            () => {
                w.removeEventListener("focusin", p),
                w.removeEventListener("focusout", b),
                w.removeEventListener("pointermove", p),
                w.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", y)
            }
        }
    }
    , [x, s.isClosePausedRef]);
    const g = S.useCallback( ({tabbingDirection: w}) => {
        const p = a().map(y => {
            const b = y.ref.current
              , C = [b, ...gE(b)];
            return w === "forwards" ? C : C.reverse()
        }
        );
        return (w === "forwards" ? p.reverse() : p).flat()
    }
    , [a]);
    return S.useEffect( () => {
        const w = d.current;
        if (w) {
            const m = p => {
                var C, E, T;
                const y = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !y) {
                    const P = document.activeElement
                      , M = p.shiftKey;
                    if (p.target === w && M) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const I = g({
                        tabbingDirection: M ? "backwards" : "forwards"
                    })
                      , G = I.findIndex(L => L === P);
                    vu(I.slice(G + 1)) ? p.preventDefault() : M ? (E = u.current) == null || E.focus() : (T = c.current) == null || T.focus()
                }
            }
            ;
            return w.addEventListener("keydown", m),
            () => w.removeEventListener("keydown", m)
        }
    }
    , [a, g]),
    v.jsxs(UC, {
        ref: l,
        role: "region",
        "aria-label": o.replace("{hotkey}", h),
        tabIndex: -1,
        style: {
            pointerEvents: x ? void 0 : "none"
        },
        children: [x && v.jsx(Oc, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "forwards"
                });
                vu(w)
            }
        }), v.jsx(vf.Slot, {
            scope: n,
            children: v.jsx(Pe.ol, {
                tabIndex: -1,
                ...i,
                ref: f
            })
        }), x && v.jsx(Oc, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const w = g({
                    tabbingDirection: "backwards"
                });
                vu(w)
            }
        })]
    })
}
);
l0.displayName = a0;
var u0 = "ToastFocusProxy"
  , Oc = S.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...o} = e
      , i = Sl(u0, n);
    return v.jsx(wl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...o,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: s => {
            var u;
            const a = s.relatedTarget;
            !((u = i.viewport) != null && u.contains(a)) && r()
        }
    })
}
);
Oc.displayName = u0;
var fs = "Toast"
  , oE = "toast.swipeStart"
  , iE = "toast.swipeMove"
  , sE = "toast.swipeCancel"
  , aE = "toast.swipeEnd"
  , c0 = S.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: o, onOpenChange: i, ...s} = e
      , [a,l] = xl({
        prop: r,
        defaultProp: o ?? !0,
        onChange: i,
        caller: fs
    });
    return v.jsx(vl, {
        present: n || a,
        children: v.jsx(cE, {
            open: a,
            ...s,
            ref: t,
            onClose: () => l(!1),
            onPause: or(e.onPause),
            onResume: or(e.onResume),
            onSwipeStart: xe(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: xe(e.onSwipeMove, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
            }
            ),
            onSwipeCancel: xe(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: xe(e.onSwipeEnd, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`),
                l(!1)
            }
            )
        })
    })
}
);
c0.displayName = fs;
var [lE,uE] = i0(fs, {
    onClose() {}
})
  , cE = S.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: o, open: i, onClose: s, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: d, onSwipeCancel: f, onSwipeEnd: h, ...x} = e
      , g = Sl(fs, n)
      , [w,m] = S.useState(null)
      , p = ct(t, L => m(L))
      , y = S.useRef(null)
      , b = S.useRef(null)
      , C = o || g.duration
      , E = S.useRef(0)
      , T = S.useRef(C)
      , P = S.useRef(0)
      , {onToastAdd: M, onToastRemove: j} = g
      , z = or( () => {
        var Q;
        (w == null ? void 0 : w.contains(document.activeElement)) && ((Q = g.viewport) == null || Q.focus()),
        s()
    }
    )
      , I = S.useCallback(L => {
        !L || L === 1 / 0 || (window.clearTimeout(P.current),
        E.current = new Date().getTime(),
        P.current = window.setTimeout(z, L))
    }
    , [z]);
    S.useEffect( () => {
        const L = g.viewport;
        if (L) {
            const Q = () => {
                I(T.current),
                u == null || u()
            }
              , $ = () => {
                const F = new Date().getTime() - E.current;
                T.current = T.current - F,
                window.clearTimeout(P.current),
                l == null || l()
            }
            ;
            return L.addEventListener(Dc, $),
            L.addEventListener(Lc, Q),
            () => {
                L.removeEventListener(Dc, $),
                L.removeEventListener(Lc, Q)
            }
        }
    }
    , [g.viewport, C, l, u, I]),
    S.useEffect( () => {
        i && !g.isClosePausedRef.current && I(C)
    }
    , [i, C, g.isClosePausedRef, I]),
    S.useEffect( () => (M(),
    () => j()), [M, j]);
    const G = S.useMemo( () => w ? y0(w) : null, [w]);
    return g.viewport ? v.jsxs(v.Fragment, {
        children: [G && v.jsx(dE, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: G
        }), v.jsx(lE, {
            scope: n,
            onClose: z,
            children: ds.createPortal(v.jsx(vf.ItemSlot, {
                scope: n,
                children: v.jsx($C, {
                    asChild: !0,
                    onEscapeKeyDown: xe(a, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || z(),
                        g.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: v.jsx(Pe.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": i ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...x,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: xe(e.onKeyDown, L => {
                            L.key === "Escape" && (a == null || a(L.nativeEvent),
                            L.nativeEvent.defaultPrevented || (g.isFocusedToastEscapeKeyDownRef.current = !0,
                            z()))
                        }
                        ),
                        onPointerDown: xe(e.onPointerDown, L => {
                            L.button === 0 && (y.current = {
                                x: L.clientX,
                                y: L.clientY
                            })
                        }
                        ),
                        onPointerMove: xe(e.onPointerMove, L => {
                            if (!y.current)
                                return;
                            const Q = L.clientX - y.current.x
                              , $ = L.clientY - y.current.y
                              , F = !!b.current
                              , k = ["left", "right"].includes(g.swipeDirection)
                              , N = ["left", "up"].includes(g.swipeDirection) ? Math.min : Math.max
                              , O = k ? N(0, Q) : 0
                              , U = k ? 0 : N(0, $)
                              , B = L.pointerType === "touch" ? 10 : 2
                              , Y = {
                                x: O,
                                y: U
                            }
                              , X = {
                                originalEvent: L,
                                delta: Y
                            };
                            F ? (b.current = Y,
                            zs(iE, d, X, {
                                discrete: !1
                            })) : jp(Y, g.swipeDirection, B) ? (b.current = Y,
                            zs(oE, c, X, {
                                discrete: !1
                            }),
                            L.target.setPointerCapture(L.pointerId)) : (Math.abs(Q) > B || Math.abs($) > B) && (y.current = null)
                        }
                        ),
                        onPointerUp: xe(e.onPointerUp, L => {
                            const Q = b.current
                              , $ = L.target;
                            if ($.hasPointerCapture(L.pointerId) && $.releasePointerCapture(L.pointerId),
                            b.current = null,
                            y.current = null,
                            Q) {
                                const F = L.currentTarget
                                  , k = {
                                    originalEvent: L,
                                    delta: Q
                                };
                                jp(Q, g.swipeDirection, g.swipeThreshold) ? zs(aE, h, k, {
                                    discrete: !0
                                }) : zs(sE, f, k, {
                                    discrete: !0
                                }),
                                F.addEventListener("click", N => N.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), g.viewport)
        })]
    }) : null
}
)
  , dE = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , o = Sl(fs, t)
      , [i,s] = S.useState(!1)
      , [a,l] = S.useState(!1);
    return pE( () => s(!0)),
    S.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : v.jsx(o0, {
        asChild: !0,
        children: v.jsx(wl, {
            ...r,
            children: i && v.jsxs(v.Fragment, {
                children: [o.label, " ", n]
            })
        })
    })
}
  , fE = "ToastTitle"
  , d0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return v.jsx(Pe.div, {
        ...r,
        ref: t
    })
}
);
d0.displayName = fE;
var hE = "ToastDescription"
  , f0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return v.jsx(Pe.div, {
        ...r,
        ref: t
    })
}
);
f0.displayName = hE;
var h0 = "ToastAction"
  , p0 = S.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? v.jsx(g0, {
        altText: n,
        asChild: !0,
        children: v.jsx(xf, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${h0}\`. Expected non-empty \`string\`.`),
    null)
}
);
p0.displayName = h0;
var m0 = "ToastClose"
  , xf = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , o = uE(m0, n);
    return v.jsx(g0, {
        asChild: !0,
        children: v.jsx(Pe.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: xe(e.onClick, o.onClose)
        })
    })
}
);
xf.displayName = m0;
var g0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...o} = e;
    return v.jsx(Pe.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...o,
        ref: t
    })
}
);
function y0(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        mE(r)) {
            const o = r.ariaHidden || r.hidden || r.style.display === "none"
              , i = r.dataset.radixToastAnnounceExclude === "";
            if (!o)
                if (i) {
                    const s = r.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else
                    t.push(...y0(r))
        }
    }
    ),
    t
}
function zs(e, t, n, {discrete: r}) {
    const o = n.originalEvent.currentTarget
      , i = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? e0(o, i) : o.dispatchEvent(i)
}
var jp = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , o = Math.abs(e.y)
      , i = r > o;
    return t === "left" || t === "right" ? i && r > n : !i && o > n
}
;
function pE(e= () => {}
) {
    const t = or(e);
    tn( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function mE(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function gE(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const o = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function vu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var yE = s0
  , v0 = l0
  , x0 = c0
  , w0 = d0
  , S0 = f0
  , b0 = p0
  , C0 = xf;
function E0(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var o = e.length;
            for (t = 0; t < o; t++)
                e[t] && (n = E0(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function T0() {
    for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
        (e = arguments[n]) && (t = E0(e)) && (r && (r += " "),
        r += t);
    return r
}
const Dp = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Lp = T0
  , P0 = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Lp(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: o, defaultVariants: i} = t
      , s = Object.keys(o).map(u => {
        const c = n == null ? void 0 : n[u]
          , d = i == null ? void 0 : i[u];
        if (c === null)
            return null;
        const f = Dp(c) || Dp(d);
        return o[u][f]
    }
    )
      , a = n && Object.entries(n).reduce( (u, c) => {
        let[d,f] = c;
        return f === void 0 || (u[d] = f),
        u
    }
    , {})
      , l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: d, className: f, ...h} = c;
        return Object.entries(h).every(x => {
            let[g,w] = x;
            return Array.isArray(w) ? w.includes({
                ...i,
                ...a
            }[g]) : {
                ...i,
                ...a
            }[g] === w
        }
        ) ? [...u, d, f] : u
    }
    , []);
    return Lp(e, s, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vE = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , k0 = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var xE = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wE = S.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: o="", children: i, iconNode: s, ...a}, l) => S.createElement("svg", {
    ref: l,
    ...xE,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: k0("lucide", o),
    ...a
}, [...s.map( ([u,c]) => S.createElement(u, c)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = (e, t) => {
    const n = S.forwardRef( ({className: r, ...o}, i) => S.createElement(wE, {
        ref: i,
        iconNode: t,
        className: k0(`lucide-${vE(e)}`, r),
        ...o
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SE = me("ArrowLeftRight", [["path", {
    d: "M8 3 4 7l4 4",
    key: "9rb6wj"
}], ["path", {
    d: "M4 7h16",
    key: "6tx8e3"
}], ["path", {
    d: "m16 21 4-4-4-4",
    key: "siv7j2"
}], ["path", {
    d: "M20 17H4",
    key: "h6l3hr"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A0 = me("Bell", [["path", {
    d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
    key: "1qo2s2"
}], ["path", {
    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
    key: "qgo35s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bE = me("Building2", [["path", {
    d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
    key: "1b4qmf"
}], ["path", {
    d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
    key: "i71pzd"
}], ["path", {
    d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
    key: "10jefs"
}], ["path", {
    d: "M10 6h4",
    key: "1itunk"
}], ["path", {
    d: "M10 10h4",
    key: "tcdvrf"
}], ["path", {
    d: "M10 14h4",
    key: "kelpxr"
}], ["path", {
    d: "M10 18h4",
    key: "1ulq68"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CE = me("ChartColumn", [["path", {
    d: "M3 3v16a2 2 0 0 0 2 2h16",
    key: "c24i48"
}], ["path", {
    d: "M18 17V9",
    key: "2bz60n"
}], ["path", {
    d: "M13 17V5",
    key: "1frdt8"
}], ["path", {
    d: "M8 17v-3",
    key: "17ska0"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const EE = me("ChartNoAxesColumn", [["line", {
    x1: "18",
    x2: "18",
    y1: "20",
    y2: "10",
    key: "1xfpm4"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "20",
    y2: "4",
    key: "be30l9"
}], ["line", {
    x1: "6",
    x2: "6",
    y1: "20",
    y2: "14",
    key: "1r4le6"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TE = me("ChevronDown", [["path", {
    d: "m6 9 6 6 6-6",
    key: "qrunsl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fa = me("CircleCheckBig", [["path", {
    d: "M21.801 10A10 10 0 1 1 17 3.335",
    key: "yps3ct"
}], ["path", {
    d: "m9 11 3 3L22 4",
    key: "1pflzl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Op = me("CircleX", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m15 9-6 6",
    key: "1uzhvr"
}], ["path", {
    d: "m9 9 6 6",
    key: "z0biqf"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const PE = me("DollarSign", [["line", {
    x1: "12",
    x2: "12",
    y1: "2",
    y2: "22",
    key: "7eqyqh"
}], ["path", {
    d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    key: "1b0p4s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N0 = me("Eye", [["path", {
    d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
    key: "1nclc0"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "1v7zrd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kE = me("FileCheck", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "m9 15 2 2 4-4",
    key: "1grp1n"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ip = me("Handshake", [["path", {
    d: "m11 17 2 2a1 1 0 1 0 3-3",
    key: "efffak"
}], ["path", {
    d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    key: "9pr0kb"
}], ["path", {
    d: "m21 3 1 11h-2",
    key: "1tisrp"
}], ["path", {
    d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
    key: "1uvwmv"
}], ["path", {
    d: "M3 4h8",
    key: "1ep09j"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AE = me("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NE = me("Percent", [["line", {
    x1: "19",
    x2: "5",
    y1: "5",
    y2: "19",
    key: "1x9vlm"
}], ["circle", {
    cx: "6.5",
    cy: "6.5",
    r: "2.5",
    key: "4mh3h7"
}], ["circle", {
    cx: "17.5",
    cy: "17.5",
    r: "2.5",
    key: "1mdrzq"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RE = me("Phone", [["path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
    key: "foiqr5"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ic = me("ShieldCheck", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ME = me("ShoppingCart", [["circle", {
    cx: "8",
    cy: "21",
    r: "1",
    key: "jimo8o"
}], ["circle", {
    cx: "19",
    cy: "21",
    r: "1",
    key: "13723u"
}], ["path", {
    d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
    key: "9zh506"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jE = me("Star", [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DE = me("TrendingDown", [["polyline", {
    points: "22 17 13.5 8.5 8.5 13.5 2 7",
    key: "1r2t7k"
}], ["polyline", {
    points: "16 17 22 17 22 11",
    key: "11uiuu"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R0 = me("TrendingUp", [["polyline", {
    points: "22 7 13.5 15.5 8.5 10.5 2 17",
    key: "126l90"
}], ["polyline", {
    points: "16 7 22 7 22 13",
    key: "kwv8wd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const LE = me("UserPlus", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["line", {
    x1: "19",
    x2: "19",
    y1: "8",
    y2: "14",
    key: "1bvyxn"
}], ["line", {
    x1: "22",
    x2: "16",
    y1: "11",
    y2: "11",
    key: "1shjgl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M0 = me("Users", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j0 = me("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , wf = "-"
  , OE = e => {
    const t = _E(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: s => {
            const a = s.split(wf);
            return a[0] === "" && a.length !== 1 && a.shift(),
            D0(a, t) || IE(s)
        }
        ,
        getConflictingClassGroupIds: (s, a) => {
            const l = n[s] || [];
            return a && r[s] ? [...l, ...r[s]] : l
        }
    }
}
  , D0 = (e, t) => {
    var s;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , o = r ? D0(e.slice(1), r) : void 0;
    if (o)
        return o;
    if (t.validators.length === 0)
        return;
    const i = e.join(wf);
    return (s = t.validators.find( ({validator: a}) => a(i))) == null ? void 0 : s.classGroupId
}
  , _p = /^\[(.+)\]$/
  , IE = e => {
    if (_p.test(e)) {
        const t = _p.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , _E = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return FE(Object.entries(e.classGroups), n).forEach( ([i,s]) => {
        _c(s, r, i, t)
    }
    ),
    r
}
  , _c = (e, t, n, r) => {
    e.forEach(o => {
        if (typeof o == "string") {
            const i = o === "" ? t : Vp(t, o);
            i.classGroupId = n;
            return
        }
        if (typeof o == "function") {
            if (VE(o)) {
                _c(o(r), t, n, r);
                return
            }
            t.validators.push({
                validator: o,
                classGroupId: n
            });
            return
        }
        Object.entries(o).forEach( ([i,s]) => {
            _c(s, Vp(t, i), n, r)
        }
        )
    }
    )
}
  , Vp = (e, t) => {
    let n = e;
    return t.split(wf).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , VE = e => e.isThemeGetter
  , FE = (e, t) => t ? e.map( ([n,r]) => {
    const o = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map( ([s,a]) => [t + s, a])) : i);
    return [n, o]
}
) : e
  , zE = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const o = (i, s) => {
        n.set(i, s),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(i) {
            let s = n.get(i);
            if (s !== void 0)
                return s;
            if ((s = r.get(i)) !== void 0)
                return o(i, s),
                s
        },
        set(i, s) {
            n.has(i) ? n.set(i, s) : o(i, s)
        }
    }
}
  , L0 = "!"
  , BE = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , o = t[0]
      , i = t.length
      , s = a => {
        const l = [];
        let u = 0, c = 0, d;
        for (let w = 0; w < a.length; w++) {
            let m = a[w];
            if (u === 0) {
                if (m === o && (r || a.slice(w, w + i) === t)) {
                    l.push(a.slice(c, w)),
                    c = w + i;
                    continue
                }
                if (m === "/") {
                    d = w;
                    continue
                }
            }
            m === "[" ? u++ : m === "]" && u--
        }
        const f = l.length === 0 ? a : a.substring(c)
          , h = f.startsWith(L0)
          , x = h ? f.substring(1) : f
          , g = d && d > c ? d - c : void 0;
        return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: x,
            maybePostfixModifierPosition: g
        }
    }
    ;
    return n ? a => n({
        className: a,
        parseClassName: s
    }) : s
}
  , $E = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , UE = e => ({
    cache: zE(e.cacheSize),
    parseClassName: BE(e),
    ...OE(e)
})
  , WE = /\s+/
  , HE = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: o} = t
      , i = []
      , s = e.trim().split(WE);
    let a = "";
    for (let l = s.length - 1; l >= 0; l -= 1) {
        const u = s[l]
          , {modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: h} = n(u);
        let x = !!h
          , g = r(x ? f.substring(0, h) : f);
        if (!g) {
            if (!x) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            if (g = r(f),
            !g) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            x = !1
        }
        const w = $E(c).join(":")
          , m = d ? w + L0 : w
          , p = m + g;
        if (i.includes(p))
            continue;
        i.push(p);
        const y = o(g, x);
        for (let b = 0; b < y.length; ++b) {
            const C = y[b];
            i.push(m + C)
        }
        a = u + (a.length > 0 ? " " + a : a)
    }
    return a
}
;
function KE() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = O0(t)) && (r && (r += " "),
        r += n);
    return r
}
const O0 = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = O0(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function GE(e, ...t) {
    let n, r, o, i = s;
    function s(l) {
        const u = t.reduce( (c, d) => d(c), e());
        return n = UE(u),
        r = n.cache.get,
        o = n.cache.set,
        i = a,
        a(l)
    }
    function a(l) {
        const u = r(l);
        if (u)
            return u;
        const c = HE(l, n);
        return o(l, c),
        c
    }
    return function() {
        return i(KE.apply(null, arguments))
    }
}
const ie = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , I0 = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , QE = /^\d+\/\d+$/
  , YE = new Set(["px", "full", "screen"])
  , qE = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , XE = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , ZE = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , JE = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , eT = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , sn = e => So(e) || YE.has(e) || QE.test(e)
  , Nn = e => Qo(e, "length", lT)
  , So = e => !!e && !Number.isNaN(Number(e))
  , xu = e => Qo(e, "number", So)
  , ci = e => !!e && Number.isInteger(Number(e))
  , tT = e => e.endsWith("%") && So(e.slice(0, -1))
  , K = e => I0.test(e)
  , Rn = e => qE.test(e)
  , nT = new Set(["length", "size", "percentage"])
  , rT = e => Qo(e, nT, _0)
  , oT = e => Qo(e, "position", _0)
  , iT = new Set(["image", "url"])
  , sT = e => Qo(e, iT, cT)
  , aT = e => Qo(e, "", uT)
  , di = () => !0
  , Qo = (e, t, n) => {
    const r = I0.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , lT = e => XE.test(e) && !ZE.test(e)
  , _0 = () => !1
  , uT = e => JE.test(e)
  , cT = e => eT.test(e)
  , dT = () => {
    const e = ie("colors")
      , t = ie("spacing")
      , n = ie("blur")
      , r = ie("brightness")
      , o = ie("borderColor")
      , i = ie("borderRadius")
      , s = ie("borderSpacing")
      , a = ie("borderWidth")
      , l = ie("contrast")
      , u = ie("grayscale")
      , c = ie("hueRotate")
      , d = ie("invert")
      , f = ie("gap")
      , h = ie("gradientColorStops")
      , x = ie("gradientColorStopPositions")
      , g = ie("inset")
      , w = ie("margin")
      , m = ie("opacity")
      , p = ie("padding")
      , y = ie("saturate")
      , b = ie("scale")
      , C = ie("sepia")
      , E = ie("skew")
      , T = ie("space")
      , P = ie("translate")
      , M = () => ["auto", "contain", "none"]
      , j = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , z = () => ["auto", K, t]
      , I = () => [K, t]
      , G = () => ["", sn, Nn]
      , L = () => ["auto", So, K]
      , Q = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , $ = () => ["solid", "dashed", "dotted", "double", "none"]
      , F = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , N = () => ["", "0", K]
      , O = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , U = () => [So, K];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [di],
            spacing: [sn, Nn],
            blur: ["none", "", Rn, K],
            brightness: U(),
            borderColor: [e],
            borderRadius: ["none", "", "full", Rn, K],
            borderSpacing: I(),
            borderWidth: G(),
            contrast: U(),
            grayscale: N(),
            hueRotate: U(),
            invert: N(),
            gap: I(),
            gradientColorStops: [e],
            gradientColorStopPositions: [tT, Nn],
            inset: z(),
            margin: z(),
            opacity: U(),
            padding: I(),
            saturate: U(),
            scale: U(),
            sepia: N(),
            skew: U(),
            space: I(),
            translate: I()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", K]
            }],
            container: ["container"],
            columns: [{
                columns: [Rn]
            }],
            "break-after": [{
                "break-after": O()
            }],
            "break-before": [{
                "break-before": O()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...Q(), K]
            }],
            overflow: [{
                overflow: j()
            }],
            "overflow-x": [{
                "overflow-x": j()
            }],
            "overflow-y": [{
                "overflow-y": j()
            }],
            overscroll: [{
                overscroll: M()
            }],
            "overscroll-x": [{
                "overscroll-x": M()
            }],
            "overscroll-y": [{
                "overscroll-y": M()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [g]
            }],
            "inset-x": [{
                "inset-x": [g]
            }],
            "inset-y": [{
                "inset-y": [g]
            }],
            start: [{
                start: [g]
            }],
            end: [{
                end: [g]
            }],
            top: [{
                top: [g]
            }],
            right: [{
                right: [g]
            }],
            bottom: [{
                bottom: [g]
            }],
            left: [{
                left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", ci, K]
            }],
            basis: [{
                basis: z()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", K]
            }],
            grow: [{
                grow: N()
            }],
            shrink: [{
                shrink: N()
            }],
            order: [{
                order: ["first", "last", "none", ci, K]
            }],
            "grid-cols": [{
                "grid-cols": [di]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", ci, K]
                }, K]
            }],
            "col-start": [{
                "col-start": L()
            }],
            "col-end": [{
                "col-end": L()
            }],
            "grid-rows": [{
                "grid-rows": [di]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [ci, K]
                }, K]
            }],
            "row-start": [{
                "row-start": L()
            }],
            "row-end": [{
                "row-end": L()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", K]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", K]
            }],
            gap: [{
                gap: [f]
            }],
            "gap-x": [{
                "gap-x": [f]
            }],
            "gap-y": [{
                "gap-y": [f]
            }],
            "justify-content": [{
                justify: ["normal", ...k()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...k(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...k(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [p]
            }],
            px: [{
                px: [p]
            }],
            py: [{
                py: [p]
            }],
            ps: [{
                ps: [p]
            }],
            pe: [{
                pe: [p]
            }],
            pt: [{
                pt: [p]
            }],
            pr: [{
                pr: [p]
            }],
            pb: [{
                pb: [p]
            }],
            pl: [{
                pl: [p]
            }],
            m: [{
                m: [w]
            }],
            mx: [{
                mx: [w]
            }],
            my: [{
                my: [w]
            }],
            ms: [{
                ms: [w]
            }],
            me: [{
                me: [w]
            }],
            mt: [{
                mt: [w]
            }],
            mr: [{
                mr: [w]
            }],
            mb: [{
                mb: [w]
            }],
            ml: [{
                ml: [w]
            }],
            "space-x": [{
                "space-x": [T]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [T]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", K, t]
            }],
            "min-w": [{
                "min-w": [K, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [K, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [Rn]
                }, Rn]
            }],
            h: [{
                h: [K, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [K, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [K, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [K, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", Rn, Nn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", xu]
            }],
            "font-family": [{
                font: [di]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", K]
            }],
            "line-clamp": [{
                "line-clamp": ["none", So, xu]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", sn, K]
            }],
            "list-image": [{
                "list-image": ["none", K]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", K]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [m]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [m]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...$(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", sn, Nn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", sn, K]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: I()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", K]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", K]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [m]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...Q(), oT]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", rT]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, sT]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [x]
            }],
            "gradient-via-pos": [{
                via: [x]
            }],
            "gradient-to-pos": [{
                to: [x]
            }],
            "gradient-from": [{
                from: [h]
            }],
            "gradient-via": [{
                via: [h]
            }],
            "gradient-to": [{
                to: [h]
            }],
            rounded: [{
                rounded: [i]
            }],
            "rounded-s": [{
                "rounded-s": [i]
            }],
            "rounded-e": [{
                "rounded-e": [i]
            }],
            "rounded-t": [{
                "rounded-t": [i]
            }],
            "rounded-r": [{
                "rounded-r": [i]
            }],
            "rounded-b": [{
                "rounded-b": [i]
            }],
            "rounded-l": [{
                "rounded-l": [i]
            }],
            "rounded-ss": [{
                "rounded-ss": [i]
            }],
            "rounded-se": [{
                "rounded-se": [i]
            }],
            "rounded-ee": [{
                "rounded-ee": [i]
            }],
            "rounded-es": [{
                "rounded-es": [i]
            }],
            "rounded-tl": [{
                "rounded-tl": [i]
            }],
            "rounded-tr": [{
                "rounded-tr": [i]
            }],
            "rounded-br": [{
                "rounded-br": [i]
            }],
            "rounded-bl": [{
                "rounded-bl": [i]
            }],
            "border-w": [{
                border: [a]
            }],
            "border-w-x": [{
                "border-x": [a]
            }],
            "border-w-y": [{
                "border-y": [a]
            }],
            "border-w-s": [{
                "border-s": [a]
            }],
            "border-w-e": [{
                "border-e": [a]
            }],
            "border-w-t": [{
                "border-t": [a]
            }],
            "border-w-r": [{
                "border-r": [a]
            }],
            "border-w-b": [{
                "border-b": [a]
            }],
            "border-w-l": [{
                "border-l": [a]
            }],
            "border-opacity": [{
                "border-opacity": [m]
            }],
            "border-style": [{
                border: [...$(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [m]
            }],
            "divide-style": [{
                divide: $()
            }],
            "border-color": [{
                border: [o]
            }],
            "border-color-x": [{
                "border-x": [o]
            }],
            "border-color-y": [{
                "border-y": [o]
            }],
            "border-color-s": [{
                "border-s": [o]
            }],
            "border-color-e": [{
                "border-e": [o]
            }],
            "border-color-t": [{
                "border-t": [o]
            }],
            "border-color-r": [{
                "border-r": [o]
            }],
            "border-color-b": [{
                "border-b": [o]
            }],
            "border-color-l": [{
                "border-l": [o]
            }],
            "divide-color": [{
                divide: [o]
            }],
            "outline-style": [{
                outline: ["", ...$()]
            }],
            "outline-offset": [{
                "outline-offset": [sn, K]
            }],
            "outline-w": [{
                outline: [sn, Nn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: G()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [m]
            }],
            "ring-offset-w": [{
                "ring-offset": [sn, Nn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", Rn, aT]
            }],
            "shadow-color": [{
                shadow: [di]
            }],
            opacity: [{
                opacity: [m]
            }],
            "mix-blend": [{
                "mix-blend": [...F(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": F()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [l]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", Rn, K]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [d]
            }],
            saturate: [{
                saturate: [y]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [m]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [y]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [s]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [s]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [s]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", K]
            }],
            duration: [{
                duration: U()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", K]
            }],
            delay: [{
                delay: U()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", K]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [b]
            }],
            "scale-x": [{
                "scale-x": [b]
            }],
            "scale-y": [{
                "scale-y": [b]
            }],
            rotate: [{
                rotate: [ci, K]
            }],
            "translate-x": [{
                "translate-x": [P]
            }],
            "translate-y": [{
                "translate-y": [P]
            }],
            "skew-x": [{
                "skew-x": [E]
            }],
            "skew-y": [{
                "skew-y": [E]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", K]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", K]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": I()
            }],
            "scroll-mx": [{
                "scroll-mx": I()
            }],
            "scroll-my": [{
                "scroll-my": I()
            }],
            "scroll-ms": [{
                "scroll-ms": I()
            }],
            "scroll-me": [{
                "scroll-me": I()
            }],
            "scroll-mt": [{
                "scroll-mt": I()
            }],
            "scroll-mr": [{
                "scroll-mr": I()
            }],
            "scroll-mb": [{
                "scroll-mb": I()
            }],
            "scroll-ml": [{
                "scroll-ml": I()
            }],
            "scroll-p": [{
                "scroll-p": I()
            }],
            "scroll-px": [{
                "scroll-px": I()
            }],
            "scroll-py": [{
                "scroll-py": I()
            }],
            "scroll-ps": [{
                "scroll-ps": I()
            }],
            "scroll-pe": [{
                "scroll-pe": I()
            }],
            "scroll-pt": [{
                "scroll-pt": I()
            }],
            "scroll-pr": [{
                "scroll-pr": I()
            }],
            "scroll-pb": [{
                "scroll-pb": I()
            }],
            "scroll-pl": [{
                "scroll-pl": I()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", K]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [sn, Nn, xu]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , fT = GE(dT);
function ht(...e) {
    return fT(T0(e))
}
const hT = yE
  , V0 = S.forwardRef( ({className: e, ...t}, n) => v.jsx(v0, {
    ref: n,
    className: ht("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
V0.displayName = v0.displayName;
const pT = P0("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , F0 = S.forwardRef( ({className: e, variant: t, ...n}, r) => v.jsx(x0, {
    ref: r,
    className: ht(pT({
        variant: t
    }), e),
    ...n
}));
F0.displayName = x0.displayName;
const mT = S.forwardRef( ({className: e, ...t}, n) => v.jsx(b0, {
    ref: n,
    className: ht("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
mT.displayName = b0.displayName;
const z0 = S.forwardRef( ({className: e, ...t}, n) => v.jsx(C0, {
    ref: n,
    className: ht("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: v.jsx(j0, {
        className: "h-4 w-4"
    })
}));
z0.displayName = C0.displayName;
const B0 = S.forwardRef( ({className: e, ...t}, n) => v.jsx(w0, {
    ref: n,
    className: ht("text-sm font-semibold", e),
    ...t
}));
B0.displayName = w0.displayName;
const $0 = S.forwardRef( ({className: e, ...t}, n) => v.jsx(S0, {
    ref: n,
    className: ht("text-sm opacity-90", e),
    ...t
}));
$0.displayName = S0.displayName;
function gT() {
    const {toasts: e} = qv();
    return v.jsxs(hT, {
        children: [e.map(function({id: t, title: n, description: r, action: o, ...i}) {
            return v.jsxs(F0, {
                ...i,
                children: [v.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && v.jsx(B0, {
                        children: n
                    }), r && v.jsx($0, {
                        children: r
                    })]
                }), o, v.jsx(z0, {})]
            }, t)
        }), v.jsx(V0, {})]
    })
}
var Fp = ["light", "dark"]
  , yT = "(prefers-color-scheme: dark)"
  , vT = S.createContext(void 0)
  , xT = {
    setTheme: e => {}
    ,
    themes: []
}
  , wT = () => {
    var e;
    return (e = S.useContext(vT)) != null ? e : xT
}
;
S.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: o, defaultTheme: i, value: s, attrs: a, nonce: l}) => {
    let u = i === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(x => `'${x}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , d = o ? Fp.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , f = (x, g=!1, w=!0) => {
        let m = s ? s[x] : x
          , p = g ? x + "|| ''" : `'${m}'`
          , y = "";
        return o && w && !g && Fp.includes(x) && (y += `d.style.colorScheme = '${x}';`),
        n === "class" ? g || m ? y += `c.add(${p})` : y += "null" : m && (y += `d[s](n,${p})`),
        y
    }
      , h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${yT}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + f(i, !1, !1) + "}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}else{${f(i, !1, !1)};}${d}}catch(t){}}();`;
    return S.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
}
);
var ST = e => {
    switch (e) {
    case "success":
        return ET;
    case "info":
        return PT;
    case "warning":
        return TT;
    case "error":
        return kT;
    default:
        return null
    }
}
  , bT = Array(12).fill(0)
  , CT = ({visible: e, className: t}) => R.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, R.createElement("div", {
    className: "sonner-spinner"
}, bT.map( (n, r) => R.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , ET = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , TT = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , PT = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , kT = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , AT = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, R.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), R.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , NT = () => {
    let[e,t] = R.useState(document.hidden);
    return R.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , Vc = 1
  , RT = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , o = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : Vc++
              , i = this.toasts.find(a => a.id === o)
              , s = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(o) && this.dismissedToasts.delete(o),
            i ? this.toasts = this.toasts.map(a => a.id === o ? (this.publish({
                ...a,
                ...e,
                id: o,
                title: n
            }),
            {
                ...a,
                ...e,
                id: o,
                dismissible: s,
                title: n
            }) : a) : this.addToast({
                title: n,
                ...r,
                dismissible: s,
                id: o
            }),
            o
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), o = n !== void 0, i, s = r.then(async l => {
                if (i = ["resolve", l],
                R.isValidElement(l))
                    o = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: l
                    });
                else if (jT(l) && !l.ok) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    o = !1;
                    let u = typeof t.success == "function" ? await t.success(l) : t.success
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async l => {
                if (i = ["reject", l],
                t.error !== void 0) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(l) : t.error
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var l;
                o && (this.dismiss(n),
                n = void 0),
                (l = t.finally) == null || l.call(t)
            }
            ), a = () => new Promise( (l, u) => s.then( () => i[0] === "reject" ? u(i[1]) : l(i[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: a
            } : Object.assign(n, {
                unwrap: a
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || Vc++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , qe = new RT
  , MT = (e, t) => {
    let n = (t == null ? void 0 : t.id) || Vc++;
    return qe.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , jT = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , DT = MT
  , LT = () => qe.toasts
  , OT = () => qe.getActiveToasts();
Object.assign(DT, {
    success: qe.success,
    info: qe.info,
    warning: qe.warning,
    error: qe.error,
    custom: qe.custom,
    message: qe.message,
    promise: qe.promise,
    dismiss: qe.dismiss,
    loading: qe.loading
}, {
    getHistory: LT,
    getToasts: OT
});
function IT(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
IT(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Bs(e) {
    return e.label !== void 0
}
var _T = 3
  , VT = "32px"
  , FT = "16px"
  , zp = 4e3
  , zT = 356
  , BT = 14
  , $T = 20
  , UT = 200;
function Nt(...e) {
    return e.filter(Boolean).join(" ")
}
function WT(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var HT = e => {
    var t, n, r, o, i, s, a, l, u, c, d;
    let {invert: f, toast: h, unstyled: x, interacting: g, setHeights: w, visibleToasts: m, heights: p, index: y, toasts: b, expanded: C, removeToast: E, defaultRichColors: T, closeButton: P, style: M, cancelButtonStyle: j, actionButtonStyle: z, className: I="", descriptionClassName: G="", duration: L, position: Q, gap: $, loadingIcon: F, expandByDefault: k, classNames: N, icons: O, closeButtonAriaLabel: U="Close toast", pauseWhenPageIsHidden: B} = e
      , [Y,X] = R.useState(null)
      , [we,De] = R.useState(null)
      , [ee,Ur] = R.useState(!1)
      , [bn,pr] = R.useState(!1)
      , [Cn,Wr] = R.useState(!1)
      , [En,vs] = R.useState(!1)
      , [Fl,xs] = R.useState(!1)
      , [zl,ei] = R.useState(0)
      , [Hr,fh] = R.useState(0)
      , ti = R.useRef(h.duration || L || zp)
      , hh = R.useRef(null)
      , mr = R.useRef(null)
      , B1 = y === 0
      , $1 = y + 1 <= m
      , pt = h.type
      , Kr = h.dismissible !== !1
      , U1 = h.className || ""
      , W1 = h.descriptionClassName || ""
      , ws = R.useMemo( () => p.findIndex(W => W.toastId === h.id) || 0, [p, h.id])
      , H1 = R.useMemo( () => {
        var W;
        return (W = h.closeButton) != null ? W : P
    }
    , [h.closeButton, P])
      , ph = R.useMemo( () => h.duration || L || zp, [h.duration, L])
      , Bl = R.useRef(0)
      , Gr = R.useRef(0)
      , mh = R.useRef(0)
      , Qr = R.useRef(null)
      , [K1,G1] = Q.split("-")
      , gh = R.useMemo( () => p.reduce( (W, ne, le) => le >= ws ? W : W + ne.height, 0), [p, ws])
      , yh = NT()
      , Q1 = h.invert || f
      , $l = pt === "loading";
    Gr.current = R.useMemo( () => ws * $ + gh, [ws, gh]),
    R.useEffect( () => {
        ti.current = ph
    }
    , [ph]),
    R.useEffect( () => {
        Ur(!0)
    }
    , []),
    R.useEffect( () => {
        let W = mr.current;
        if (W) {
            let ne = W.getBoundingClientRect().height;
            return fh(ne),
            w(le => [{
                toastId: h.id,
                height: ne,
                position: h.position
            }, ...le]),
            () => w(le => le.filter(Tt => Tt.toastId !== h.id))
        }
    }
    , [w, h.id]),
    R.useLayoutEffect( () => {
        if (!ee)
            return;
        let W = mr.current
          , ne = W.style.height;
        W.style.height = "auto";
        let le = W.getBoundingClientRect().height;
        W.style.height = ne,
        fh(le),
        w(Tt => Tt.find(Pt => Pt.toastId === h.id) ? Tt.map(Pt => Pt.toastId === h.id ? {
            ...Pt,
            height: le
        } : Pt) : [{
            toastId: h.id,
            height: le,
            position: h.position
        }, ...Tt])
    }
    , [ee, h.title, h.description, w, h.id]);
    let Tn = R.useCallback( () => {
        pr(!0),
        ei(Gr.current),
        w(W => W.filter(ne => ne.toastId !== h.id)),
        setTimeout( () => {
            E(h)
        }
        , UT)
    }
    , [h, E, w, Gr]);
    R.useEffect( () => {
        if (h.promise && pt === "loading" || h.duration === 1 / 0 || h.type === "loading")
            return;
        let W;
        return C || g || B && yh ? ( () => {
            if (mh.current < Bl.current) {
                let ne = new Date().getTime() - Bl.current;
                ti.current = ti.current - ne
            }
            mh.current = new Date().getTime()
        }
        )() : ti.current !== 1 / 0 && (Bl.current = new Date().getTime(),
        W = setTimeout( () => {
            var ne;
            (ne = h.onAutoClose) == null || ne.call(h, h),
            Tn()
        }
        , ti.current)),
        () => clearTimeout(W)
    }
    , [C, g, h, pt, B, yh, Tn]),
    R.useEffect( () => {
        h.delete && Tn()
    }
    , [Tn, h.delete]);
    function Y1() {
        var W, ne, le;
        return O != null && O.loading ? R.createElement("div", {
            className: Nt(N == null ? void 0 : N.loader, (W = h == null ? void 0 : h.classNames) == null ? void 0 : W.loader, "sonner-loader"),
            "data-visible": pt === "loading"
        }, O.loading) : F ? R.createElement("div", {
            className: Nt(N == null ? void 0 : N.loader, (ne = h == null ? void 0 : h.classNames) == null ? void 0 : ne.loader, "sonner-loader"),
            "data-visible": pt === "loading"
        }, F) : R.createElement(CT, {
            className: Nt(N == null ? void 0 : N.loader, (le = h == null ? void 0 : h.classNames) == null ? void 0 : le.loader),
            visible: pt === "loading"
        })
    }
    return R.createElement("li", {
        tabIndex: 0,
        ref: mr,
        className: Nt(I, U1, N == null ? void 0 : N.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, N == null ? void 0 : N.default, N == null ? void 0 : N[pt], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[pt]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : T,
        "data-styled": !(h.jsx || h.unstyled || x),
        "data-mounted": ee,
        "data-promise": !!h.promise,
        "data-swiped": Fl,
        "data-removed": bn,
        "data-visible": $1,
        "data-y-position": K1,
        "data-x-position": G1,
        "data-index": y,
        "data-front": B1,
        "data-swiping": Cn,
        "data-dismissible": Kr,
        "data-type": pt,
        "data-invert": Q1,
        "data-swipe-out": En,
        "data-swipe-direction": we,
        "data-expanded": !!(C || k && ee),
        style: {
            "--index": y,
            "--toasts-before": y,
            "--z-index": b.length - y,
            "--offset": `${bn ? zl : Gr.current}px`,
            "--initial-height": k ? "auto" : `${Hr}px`,
            ...M,
            ...h.style
        },
        onDragEnd: () => {
            Wr(!1),
            X(null),
            Qr.current = null
        }
        ,
        onPointerDown: W => {
            $l || !Kr || (hh.current = new Date,
            ei(Gr.current),
            W.target.setPointerCapture(W.pointerId),
            W.target.tagName !== "BUTTON" && (Wr(!0),
            Qr.current = {
                x: W.clientX,
                y: W.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var W, ne, le, Tt;
            if (En || !Kr)
                return;
            Qr.current = null;
            let Pt = Number(((W = mr.current) == null ? void 0 : W.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , Pn = Number(((ne = mr.current) == null ? void 0 : ne.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , gr = new Date().getTime() - ((le = hh.current) == null ? void 0 : le.getTime())
              , kt = Y === "x" ? Pt : Pn
              , kn = Math.abs(kt) / gr;
            if (Math.abs(kt) >= $T || kn > .11) {
                ei(Gr.current),
                (Tt = h.onDismiss) == null || Tt.call(h, h),
                De(Y === "x" ? Pt > 0 ? "right" : "left" : Pn > 0 ? "down" : "up"),
                Tn(),
                vs(!0),
                xs(!1);
                return
            }
            Wr(!1),
            X(null)
        }
        ,
        onPointerMove: W => {
            var ne, le, Tt, Pt;
            if (!Qr.current || !Kr || ((ne = window.getSelection()) == null ? void 0 : ne.toString().length) > 0)
                return;
            let Pn = W.clientY - Qr.current.y
              , gr = W.clientX - Qr.current.x
              , kt = (le = e.swipeDirections) != null ? le : WT(Q);
            !Y && (Math.abs(gr) > 1 || Math.abs(Pn) > 1) && X(Math.abs(gr) > Math.abs(Pn) ? "x" : "y");
            let kn = {
                x: 0,
                y: 0
            };
            Y === "y" ? (kt.includes("top") || kt.includes("bottom")) && (kt.includes("top") && Pn < 0 || kt.includes("bottom") && Pn > 0) && (kn.y = Pn) : Y === "x" && (kt.includes("left") || kt.includes("right")) && (kt.includes("left") && gr < 0 || kt.includes("right") && gr > 0) && (kn.x = gr),
            (Math.abs(kn.x) > 0 || Math.abs(kn.y) > 0) && xs(!0),
            (Tt = mr.current) == null || Tt.style.setProperty("--swipe-amount-x", `${kn.x}px`),
            (Pt = mr.current) == null || Pt.style.setProperty("--swipe-amount-y", `${kn.y}px`)
        }
    }, H1 && !h.jsx ? R.createElement("button", {
        "aria-label": U,
        "data-disabled": $l,
        "data-close-button": !0,
        onClick: $l || !Kr ? () => {}
        : () => {
            var W;
            Tn(),
            (W = h.onDismiss) == null || W.call(h, h)
        }
        ,
        className: Nt(N == null ? void 0 : N.closeButton, (o = h == null ? void 0 : h.classNames) == null ? void 0 : o.closeButton)
    }, (i = O == null ? void 0 : O.close) != null ? i : AT) : null, h.jsx || S.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : R.createElement(R.Fragment, null, pt || h.icon || h.promise ? R.createElement("div", {
        "data-icon": "",
        className: Nt(N == null ? void 0 : N.icon, (s = h == null ? void 0 : h.classNames) == null ? void 0 : s.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || Y1() : null, h.type !== "loading" ? h.icon || (O == null ? void 0 : O[pt]) || ST(pt) : null) : null, R.createElement("div", {
        "data-content": "",
        className: Nt(N == null ? void 0 : N.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, R.createElement("div", {
        "data-title": "",
        className: Nt(N == null ? void 0 : N.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? R.createElement("div", {
        "data-description": "",
        className: Nt(G, W1, N == null ? void 0 : N.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), S.isValidElement(h.cancel) ? h.cancel : h.cancel && Bs(h.cancel) ? R.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || j,
        onClick: W => {
            var ne, le;
            Bs(h.cancel) && Kr && ((le = (ne = h.cancel).onClick) == null || le.call(ne, W),
            Tn())
        }
        ,
        className: Nt(N == null ? void 0 : N.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, S.isValidElement(h.action) ? h.action : h.action && Bs(h.action) ? R.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || z,
        onClick: W => {
            var ne, le;
            Bs(h.action) && ((le = (ne = h.action).onClick) == null || le.call(ne, W),
            !W.defaultPrevented && Tn())
        }
        ,
        className: Nt(N == null ? void 0 : N.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
}
;
function Bp() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function KT(e, t) {
    let n = {};
    return [e, t].forEach( (r, o) => {
        let i = o === 1
          , s = i ? "--mobile-offset" : "--offset"
          , a = i ? FT : VT;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${s}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${s}-${u}`] = a : n[`${s}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
var GT = S.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: o=["altKey", "KeyT"], expand: i, closeButton: s, className: a, offset: l, mobileOffset: u, theme: c="light", richColors: d, duration: f, style: h, visibleToasts: x=_T, toastOptions: g, dir: w=Bp(), gap: m=BT, loadingIcon: p, icons: y, containerAriaLabel: b="Notifications", pauseWhenPageIsHidden: C} = e
      , [E,T] = R.useState([])
      , P = R.useMemo( () => Array.from(new Set([r].concat(E.filter(B => B.position).map(B => B.position)))), [E, r])
      , [M,j] = R.useState([])
      , [z,I] = R.useState(!1)
      , [G,L] = R.useState(!1)
      , [Q,$] = R.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , F = R.useRef(null)
      , k = o.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , N = R.useRef(null)
      , O = R.useRef(!1)
      , U = R.useCallback(B => {
        T(Y => {
            var X;
            return (X = Y.find(we => we.id === B.id)) != null && X.delete || qe.dismiss(B.id),
            Y.filter( ({id: we}) => we !== B.id)
        }
        )
    }
    , []);
    return R.useEffect( () => qe.subscribe(B => {
        if (B.dismiss) {
            T(Y => Y.map(X => X.id === B.id ? {
                ...X,
                delete: !0
            } : X));
            return
        }
        setTimeout( () => {
            Qv.flushSync( () => {
                T(Y => {
                    let X = Y.findIndex(we => we.id === B.id);
                    return X !== -1 ? [...Y.slice(0, X), {
                        ...Y[X],
                        ...B
                    }, ...Y.slice(X + 1)] : [B, ...Y]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    R.useEffect( () => {
        if (c !== "system") {
            $(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? $("dark") : $("light")),
        typeof window > "u")
            return;
        let B = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            B.addEventListener("change", ({matches: Y}) => {
                $(Y ? "dark" : "light")
            }
            )
        } catch {
            B.addListener( ({matches: X}) => {
                try {
                    $(X ? "dark" : "light")
                } catch (we) {
                    console.error(we)
                }
            }
            )
        }
    }
    , [c]),
    R.useEffect( () => {
        E.length <= 1 && I(!1)
    }
    , [E]),
    R.useEffect( () => {
        let B = Y => {
            var X, we;
            o.every(De => Y[De] || Y.code === De) && (I(!0),
            (X = F.current) == null || X.focus()),
            Y.code === "Escape" && (document.activeElement === F.current || (we = F.current) != null && we.contains(document.activeElement)) && I(!1)
        }
        ;
        return document.addEventListener("keydown", B),
        () => document.removeEventListener("keydown", B)
    }
    , [o]),
    R.useEffect( () => {
        if (F.current)
            return () => {
                N.current && (N.current.focus({
                    preventScroll: !0
                }),
                N.current = null,
                O.current = !1)
            }
    }
    , [F.current]),
    R.createElement("section", {
        ref: t,
        "aria-label": `${b} ${k}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, P.map( (B, Y) => {
        var X;
        let[we,De] = B.split("-");
        return E.length ? R.createElement("ol", {
            key: B,
            dir: w === "auto" ? Bp() : w,
            tabIndex: -1,
            ref: F,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": Q,
            "data-y-position": we,
            "data-lifted": z && E.length > 1 && !i,
            "data-x-position": De,
            style: {
                "--front-toast-height": `${((X = M[0]) == null ? void 0 : X.height) || 0}px`,
                "--width": `${zT}px`,
                "--gap": `${m}px`,
                ...h,
                ...KT(l, u)
            },
            onBlur: ee => {
                O.current && !ee.currentTarget.contains(ee.relatedTarget) && (O.current = !1,
                N.current && (N.current.focus({
                    preventScroll: !0
                }),
                N.current = null))
            }
            ,
            onFocus: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || O.current || (O.current = !0,
                N.current = ee.relatedTarget)
            }
            ,
            onMouseEnter: () => I(!0),
            onMouseMove: () => I(!0),
            onMouseLeave: () => {
                G || I(!1)
            }
            ,
            onDragEnd: () => I(!1),
            onPointerDown: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || L(!0)
            }
            ,
            onPointerUp: () => L(!1)
        }, E.filter(ee => !ee.position && Y === 0 || ee.position === B).map( (ee, Ur) => {
            var bn, pr;
            return R.createElement(HT, {
                key: ee.id,
                icons: y,
                index: Ur,
                toast: ee,
                defaultRichColors: d,
                duration: (bn = g == null ? void 0 : g.duration) != null ? bn : f,
                className: g == null ? void 0 : g.className,
                descriptionClassName: g == null ? void 0 : g.descriptionClassName,
                invert: n,
                visibleToasts: x,
                closeButton: (pr = g == null ? void 0 : g.closeButton) != null ? pr : s,
                interacting: G,
                position: B,
                style: g == null ? void 0 : g.style,
                unstyled: g == null ? void 0 : g.unstyled,
                classNames: g == null ? void 0 : g.classNames,
                cancelButtonStyle: g == null ? void 0 : g.cancelButtonStyle,
                actionButtonStyle: g == null ? void 0 : g.actionButtonStyle,
                removeToast: U,
                toasts: E.filter(Cn => Cn.position == ee.position),
                heights: M.filter(Cn => Cn.position == ee.position),
                setHeights: j,
                expandByDefault: i,
                gap: m,
                loadingIcon: p,
                expanded: z,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const QT = ({...e}) => {
    const {theme: t="system"} = wT();
    return v.jsx(GT, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
;
var YT = Ed[" useId ".trim().toString()] || ( () => {}
)
  , qT = 0;
function U0(e) {
    const [t,n] = S.useState(YT());
    return tn( () => {
        n(r => r ?? String(qT++))
    }
    , [e]),
    t ? `radix-${t}` : ""
}
const XT = ["top", "right", "bottom", "left"]
  , ir = Math.min
  , it = Math.max
  , za = Math.round
  , $s = Math.floor
  , sr = e => ({
    x: e,
    y: e
})
  , ZT = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , JT = {
    start: "end",
    end: "start"
};
function Fc(e, t, n) {
    return it(e, ir(t, n))
}
function vn(e, t) {
    return typeof e == "function" ? e(t) : e
}
function xn(e) {
    return e.split("-")[0]
}
function Yo(e) {
    return e.split("-")[1]
}
function Sf(e) {
    return e === "x" ? "y" : "x"
}
function bf(e) {
    return e === "y" ? "height" : "width"
}
function ar(e) {
    return ["top", "bottom"].includes(xn(e)) ? "y" : "x"
}
function Cf(e) {
    return Sf(ar(e))
}
function eP(e, t, n) {
    n === void 0 && (n = !1);
    const r = Yo(e)
      , o = Cf(e)
      , i = bf(o);
    let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[i] > t.floating[i] && (s = Ba(s)),
    [s, Ba(s)]
}
function tP(e) {
    const t = Ba(e);
    return [zc(e), t, zc(t)]
}
function zc(e) {
    return e.replace(/start|end/g, t => JT[t])
}
function nP(e, t, n) {
    const r = ["left", "right"]
      , o = ["right", "left"]
      , i = ["top", "bottom"]
      , s = ["bottom", "top"];
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? o : r : t ? r : o;
    case "left":
    case "right":
        return t ? i : s;
    default:
        return []
    }
}
function rP(e, t, n, r) {
    const o = Yo(e);
    let i = nP(xn(e), n === "start", r);
    return o && (i = i.map(s => s + "-" + o),
    t && (i = i.concat(i.map(zc)))),
    i
}
function Ba(e) {
    return e.replace(/left|right|bottom|top/g, t => ZT[t])
}
function oP(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function W0(e) {
    return typeof e != "number" ? oP(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function $a(e) {
    const {x: t, y: n, width: r, height: o} = e;
    return {
        width: r,
        height: o,
        top: n,
        left: t,
        right: t + r,
        bottom: n + o,
        x: t,
        y: n
    }
}
function $p(e, t, n) {
    let {reference: r, floating: o} = e;
    const i = ar(t)
      , s = Cf(t)
      , a = bf(s)
      , l = xn(t)
      , u = i === "y"
      , c = r.x + r.width / 2 - o.width / 2
      , d = r.y + r.height / 2 - o.height / 2
      , f = r[a] / 2 - o[a] / 2;
    let h;
    switch (l) {
    case "top":
        h = {
            x: c,
            y: r.y - o.height
        };
        break;
    case "bottom":
        h = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        h = {
            x: r.x + r.width,
            y: d
        };
        break;
    case "left":
        h = {
            x: r.x - o.width,
            y: d
        };
        break;
    default:
        h = {
            x: r.x,
            y: r.y
        }
    }
    switch (Yo(t)) {
    case "start":
        h[s] -= f * (n && u ? -1 : 1);
        break;
    case "end":
        h[s] += f * (n && u ? -1 : 1);
        break
    }
    return h
}
const iP = async (e, t, n) => {
    const {placement: r="bottom", strategy: o="absolute", middleware: i=[], platform: s} = n
      , a = i.filter(Boolean)
      , l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({
        reference: e,
        floating: t,
        strategy: o
    })
      , {x: c, y: d} = $p(u, r, l)
      , f = r
      , h = {}
      , x = 0;
    for (let g = 0; g < a.length; g++) {
        const {name: w, fn: m} = a[g]
          , {x: p, y, data: b, reset: C} = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: o,
            middlewareData: h,
            rects: u,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = p ?? c,
        d = y ?? d,
        h = {
            ...h,
            [w]: {
                ...h[w],
                ...b
            }
        },
        C && x <= 50 && (x++,
        typeof C == "object" && (C.placement && (f = C.placement),
        C.rects && (u = C.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: o
        }) : C.rects),
        {x: c, y: d} = $p(u, f, l)),
        g = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: o,
        middlewareData: h
    }
}
;
async function Yi(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: o, platform: i, rects: s, elements: a, strategy: l} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: d="floating", altBoundary: f=!1, padding: h=0} = vn(t, e)
      , x = W0(h)
      , w = a[f ? d === "floating" ? "reference" : "floating" : d]
      , m = $a(await i.getClippingRect({
        element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    }))
      , p = d === "floating" ? {
        x: r,
        y: o,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference
      , y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating))
      , b = await (i.isElement == null ? void 0 : i.isElement(y)) ? await (i.getScale == null ? void 0 : i.getScale(y)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = $a(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: p,
        offsetParent: y,
        strategy: l
    }) : p);
    return {
        top: (m.top - C.top + x.top) / b.y,
        bottom: (C.bottom - m.bottom + x.bottom) / b.y,
        left: (m.left - C.left + x.left) / b.x,
        right: (C.right - m.right + x.right) / b.x
    }
}
const sP = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: o, rects: i, platform: s, elements: a, middlewareData: l} = t
          , {element: u, padding: c=0} = vn(e, t) || {};
        if (u == null)
            return {};
        const d = W0(c)
          , f = {
            x: n,
            y: r
        }
          , h = Cf(o)
          , x = bf(h)
          , g = await s.getDimensions(u)
          , w = h === "y"
          , m = w ? "top" : "left"
          , p = w ? "bottom" : "right"
          , y = w ? "clientHeight" : "clientWidth"
          , b = i.reference[x] + i.reference[h] - f[h] - i.floating[x]
          , C = f[h] - i.reference[h]
          , E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let T = E ? E[y] : 0;
        (!T || !await (s.isElement == null ? void 0 : s.isElement(E))) && (T = a.floating[y] || i.floating[x]);
        const P = b / 2 - C / 2
          , M = T / 2 - g[x] / 2 - 1
          , j = ir(d[m], M)
          , z = ir(d[p], M)
          , I = j
          , G = T - g[x] - z
          , L = T / 2 - g[x] / 2 + P
          , Q = Fc(I, L, G)
          , $ = !l.arrow && Yo(o) != null && L !== Q && i.reference[x] / 2 - (L < I ? j : z) - g[x] / 2 < 0
          , F = $ ? L < I ? L - I : L - G : 0;
        return {
            [h]: f[h] + F,
            data: {
                [h]: Q,
                centerOffset: L - Q - F,
                ...$ && {
                    alignmentOffset: F
                }
            },
            reset: $
        }
    }
})
  , aP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, middlewareData: i, rects: s, initialPlacement: a, platform: l, elements: u} = t
              , {mainAxis: c=!0, crossAxis: d=!0, fallbackPlacements: f, fallbackStrategy: h="bestFit", fallbackAxisSideDirection: x="none", flipAlignment: g=!0, ...w} = vn(e, t);
            if ((n = i.arrow) != null && n.alignmentOffset)
                return {};
            const m = xn(o)
              , p = ar(a)
              , y = xn(a) === a
              , b = await (l.isRTL == null ? void 0 : l.isRTL(u.floating))
              , C = f || (y || !g ? [Ba(a)] : tP(a))
              , E = x !== "none";
            !f && E && C.push(...rP(a, g, x, b));
            const T = [a, ...C]
              , P = await Yi(t, w)
              , M = [];
            let j = ((r = i.flip) == null ? void 0 : r.overflows) || [];
            if (c && M.push(P[m]),
            d) {
                const L = eP(o, s, b);
                M.push(P[L[0]], P[L[1]])
            }
            if (j = [...j, {
                placement: o,
                overflows: M
            }],
            !M.every(L => L <= 0)) {
                var z, I;
                const L = (((z = i.flip) == null ? void 0 : z.index) || 0) + 1
                  , Q = T[L];
                if (Q)
                    return {
                        data: {
                            index: L,
                            overflows: j
                        },
                        reset: {
                            placement: Q
                        }
                    };
                let $ = (I = j.filter(F => F.overflows[0] <= 0).sort( (F, k) => F.overflows[1] - k.overflows[1])[0]) == null ? void 0 : I.placement;
                if (!$)
                    switch (h) {
                    case "bestFit":
                        {
                            var G;
                            const F = (G = j.filter(k => {
                                if (E) {
                                    const N = ar(k.placement);
                                    return N === p || N === "y"
                                }
                                return !0
                            }
                            ).map(k => [k.placement, k.overflows.filter(N => N > 0).reduce( (N, O) => N + O, 0)]).sort( (k, N) => k[1] - N[1])[0]) == null ? void 0 : G[0];
                            F && ($ = F);
                            break
                        }
                    case "initialPlacement":
                        $ = a;
                        break
                    }
                if (o !== $)
                    return {
                        reset: {
                            placement: $
                        }
                    }
            }
            return {}
        }
    }
};
function Up(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function Wp(e) {
    return XT.some(t => e[t] >= 0)
}
const lP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...o} = vn(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const i = await Yi(t, {
                        ...o,
                        elementContext: "reference"
                    })
                      , s = Up(i, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: s,
                            referenceHidden: Wp(s)
                        }
                    }
                }
            case "escaped":
                {
                    const i = await Yi(t, {
                        ...o,
                        altBoundary: !0
                    })
                      , s = Up(i, n.floating);
                    return {
                        data: {
                            escapedOffsets: s,
                            escaped: Wp(s)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
};
async function uP(e, t) {
    const {placement: n, platform: r, elements: o} = e
      , i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating))
      , s = xn(n)
      , a = Yo(n)
      , l = ar(n) === "y"
      , u = ["left", "top"].includes(s) ? -1 : 1
      , c = i && l ? -1 : 1
      , d = vn(t, e);
    let {mainAxis: f, crossAxis: h, alignmentAxis: x} = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof x == "number" && (h = a === "end" ? x * -1 : x),
    l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const cP = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: o, y: i, placement: s, middlewareData: a} = t
              , l = await uP(t, e);
            return s === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                x: o + l.x,
                y: i + l.y,
                data: {
                    ...l,
                    placement: s
                }
            }
        }
    }
}
  , dP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: o} = t
              , {mainAxis: i=!0, crossAxis: s=!1, limiter: a={
                fn: w => {
                    let {x: m, y: p} = w;
                    return {
                        x: m,
                        y: p
                    }
                }
            }, ...l} = vn(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await Yi(t, l)
              , d = ar(xn(o))
              , f = Sf(d);
            let h = u[f]
              , x = u[d];
            if (i) {
                const w = f === "y" ? "top" : "left"
                  , m = f === "y" ? "bottom" : "right"
                  , p = h + c[w]
                  , y = h - c[m];
                h = Fc(p, h, y)
            }
            if (s) {
                const w = d === "y" ? "top" : "left"
                  , m = d === "y" ? "bottom" : "right"
                  , p = x + c[w]
                  , y = x - c[m];
                x = Fc(p, x, y)
            }
            const g = a.fn({
                ...t,
                [f]: h,
                [d]: x
            });
            return {
                ...g,
                data: {
                    x: g.x - n,
                    y: g.y - r,
                    enabled: {
                        [f]: i,
                        [d]: s
                    }
                }
            }
        }
    }
}
  , fP = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: o, rects: i, middlewareData: s} = t
              , {offset: a=0, mainAxis: l=!0, crossAxis: u=!0} = vn(e, t)
              , c = {
                x: n,
                y: r
            }
              , d = ar(o)
              , f = Sf(d);
            let h = c[f]
              , x = c[d];
            const g = vn(a, t)
              , w = typeof g == "number" ? {
                mainAxis: g,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...g
            };
            if (l) {
                const y = f === "y" ? "height" : "width"
                  , b = i.reference[f] - i.floating[y] + w.mainAxis
                  , C = i.reference[f] + i.reference[y] - w.mainAxis;
                h < b ? h = b : h > C && (h = C)
            }
            if (u) {
                var m, p;
                const y = f === "y" ? "width" : "height"
                  , b = ["top", "left"].includes(xn(o))
                  , C = i.reference[d] - i.floating[y] + (b && ((m = s.offset) == null ? void 0 : m[d]) || 0) + (b ? 0 : w.crossAxis)
                  , E = i.reference[d] + i.reference[y] + (b ? 0 : ((p = s.offset) == null ? void 0 : p[d]) || 0) - (b ? w.crossAxis : 0);
                x < C ? x = C : x > E && (x = E)
            }
            return {
                [f]: h,
                [d]: x
            }
        }
    }
}
  , hP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, rects: i, platform: s, elements: a} = t
              , {apply: l= () => {}
            , ...u} = vn(e, t)
              , c = await Yi(t, u)
              , d = xn(o)
              , f = Yo(o)
              , h = ar(o) === "y"
              , {width: x, height: g} = i.floating;
            let w, m;
            d === "top" || d === "bottom" ? (w = d,
            m = f === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d,
            w = f === "end" ? "top" : "bottom");
            const p = g - c.top - c.bottom
              , y = x - c.left - c.right
              , b = ir(g - c[w], p)
              , C = ir(x - c[m], y)
              , E = !t.middlewareData.shift;
            let T = b
              , P = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (P = y),
            (r = t.middlewareData.shift) != null && r.enabled.y && (T = p),
            E && !f) {
                const j = it(c.left, 0)
                  , z = it(c.right, 0)
                  , I = it(c.top, 0)
                  , G = it(c.bottom, 0);
                h ? P = x - 2 * (j !== 0 || z !== 0 ? j + z : it(c.left, c.right)) : T = g - 2 * (I !== 0 || G !== 0 ? I + G : it(c.top, c.bottom))
            }
            await l({
                ...t,
                availableWidth: P,
                availableHeight: T
            });
            const M = await s.getDimensions(a.floating);
            return x !== M.width || g !== M.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function bl() {
    return typeof window < "u"
}
function qo(e) {
    return H0(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function lt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function on(e) {
    var t;
    return (t = (H0(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function H0(e) {
    return bl() ? e instanceof Node || e instanceof lt(e).Node : !1
}
function $t(e) {
    return bl() ? e instanceof Element || e instanceof lt(e).Element : !1
}
function nn(e) {
    return bl() ? e instanceof HTMLElement || e instanceof lt(e).HTMLElement : !1
}
function Hp(e) {
    return !bl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof lt(e).ShadowRoot
}
function hs(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: o} = Ut(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
}
function pP(e) {
    return ["table", "td", "th"].includes(qo(e))
}
function Cl(e) {
    return [":popover-open", ":modal"].some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
function Ef(e) {
    const t = Tf()
      , n = $t(e) ? Ut(e) : e;
    return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(r => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some(r => (n.contain || "").includes(r))
}
function mP(e) {
    let t = lr(e);
    for (; nn(t) && !zo(t); ) {
        if (Ef(t))
            return t;
        if (Cl(t))
            return null;
        t = lr(t)
    }
    return null
}
function Tf() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
function zo(e) {
    return ["html", "body", "#document"].includes(qo(e))
}
function Ut(e) {
    return lt(e).getComputedStyle(e)
}
function El(e) {
    return $t(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function lr(e) {
    if (qo(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || Hp(e) && e.host || on(e);
    return Hp(t) ? t.host : t
}
function K0(e) {
    const t = lr(e);
    return zo(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : nn(t) && hs(t) ? t : K0(t)
}
function qi(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const o = K0(e)
      , i = o === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , s = lt(o);
    if (i) {
        const a = Bc(s);
        return t.concat(s, s.visualViewport || [], hs(o) ? o : [], a && n ? qi(a) : [])
    }
    return t.concat(o, qi(o, [], n))
}
function Bc(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function G0(e) {
    const t = Ut(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const o = nn(e)
      , i = o ? e.offsetWidth : n
      , s = o ? e.offsetHeight : r
      , a = za(n) !== i || za(r) !== s;
    return a && (n = i,
    r = s),
    {
        width: n,
        height: r,
        $: a
    }
}
function Pf(e) {
    return $t(e) ? e : e.contextElement
}
function bo(e) {
    const t = Pf(e);
    if (!nn(t))
        return sr(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: o, $: i} = G0(t);
    let s = (i ? za(n.width) : n.width) / r
      , a = (i ? za(n.height) : n.height) / o;
    return (!s || !Number.isFinite(s)) && (s = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    {
        x: s,
        y: a
    }
}
const gP = sr(0);
function Q0(e) {
    const t = lt(e);
    return !Tf() || !t.visualViewport ? gP : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function yP(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== lt(e) ? !1 : t
}
function zr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const o = e.getBoundingClientRect()
      , i = Pf(e);
    let s = sr(1);
    t && (r ? $t(r) && (s = bo(r)) : s = bo(e));
    const a = yP(i, n, r) ? Q0(i) : sr(0);
    let l = (o.left + a.x) / s.x
      , u = (o.top + a.y) / s.y
      , c = o.width / s.x
      , d = o.height / s.y;
    if (i) {
        const f = lt(i)
          , h = r && $t(r) ? lt(r) : r;
        let x = f
          , g = Bc(x);
        for (; g && r && h !== x; ) {
            const w = bo(g)
              , m = g.getBoundingClientRect()
              , p = Ut(g)
              , y = m.left + (g.clientLeft + parseFloat(p.paddingLeft)) * w.x
              , b = m.top + (g.clientTop + parseFloat(p.paddingTop)) * w.y;
            l *= w.x,
            u *= w.y,
            c *= w.x,
            d *= w.y,
            l += y,
            u += b,
            x = lt(g),
            g = Bc(x)
        }
    }
    return $a({
        width: c,
        height: d,
        x: l,
        y: u
    })
}
function vP(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: o} = e;
    const i = o === "fixed"
      , s = on(r)
      , a = t ? Cl(t.floating) : !1;
    if (r === s || a && i)
        return n;
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = sr(1);
    const c = sr(0)
      , d = nn(r);
    if ((d || !d && !i) && ((qo(r) !== "body" || hs(s)) && (l = El(r)),
    nn(r))) {
        const f = zr(r);
        u = bo(r),
        c.x = f.x + r.clientLeft,
        c.y = f.y + r.clientTop
    }
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y
    }
}
function xP(e) {
    return Array.from(e.getClientRects())
}
function $c(e, t) {
    const n = El(e).scrollLeft;
    return t ? t.left + n : zr(on(e)).left + n
}
function wP(e) {
    const t = on(e)
      , n = El(e)
      , r = e.ownerDocument.body
      , o = it(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , i = it(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + $c(e);
    const a = -n.scrollTop;
    return Ut(r).direction === "rtl" && (s += it(t.clientWidth, r.clientWidth) - o),
    {
        width: o,
        height: i,
        x: s,
        y: a
    }
}
function SP(e, t) {
    const n = lt(e)
      , r = on(e)
      , o = n.visualViewport;
    let i = r.clientWidth
      , s = r.clientHeight
      , a = 0
      , l = 0;
    if (o) {
        i = o.width,
        s = o.height;
        const u = Tf();
        (!u || u && t === "fixed") && (a = o.offsetLeft,
        l = o.offsetTop)
    }
    return {
        width: i,
        height: s,
        x: a,
        y: l
    }
}
function bP(e, t) {
    const n = zr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , o = n.left + e.clientLeft
      , i = nn(e) ? bo(e) : sr(1)
      , s = e.clientWidth * i.x
      , a = e.clientHeight * i.y
      , l = o * i.x
      , u = r * i.y;
    return {
        width: s,
        height: a,
        x: l,
        y: u
    }
}
function Kp(e, t, n) {
    let r;
    if (t === "viewport")
        r = SP(e, n);
    else if (t === "document")
        r = wP(on(e));
    else if ($t(t))
        r = bP(t, n);
    else {
        const o = Q0(e);
        r = {
            ...t,
            x: t.x - o.x,
            y: t.y - o.y
        }
    }
    return $a(r)
}
function Y0(e, t) {
    const n = lr(e);
    return n === t || !$t(n) || zo(n) ? !1 : Ut(n).position === "fixed" || Y0(n, t)
}
function CP(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = qi(e, [], !1).filter(a => $t(a) && qo(a) !== "body")
      , o = null;
    const i = Ut(e).position === "fixed";
    let s = i ? lr(e) : e;
    for (; $t(s) && !zo(s); ) {
        const a = Ut(s)
          , l = Ef(s);
        !l && a.position === "fixed" && (o = null),
        (i ? !l && !o : !l && a.position === "static" && !!o && ["absolute", "fixed"].includes(o.position) || hs(s) && !l && Y0(e, s)) ? r = r.filter(c => c !== s) : o = a,
        s = lr(s)
    }
    return t.set(e, r),
    r
}
function EP(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: o} = e;
    const s = [...n === "clippingAncestors" ? Cl(t) ? [] : CP(t, this._c) : [].concat(n), r]
      , a = s[0]
      , l = s.reduce( (u, c) => {
        const d = Kp(t, c, o);
        return u.top = it(d.top, u.top),
        u.right = ir(d.right, u.right),
        u.bottom = ir(d.bottom, u.bottom),
        u.left = it(d.left, u.left),
        u
    }
    , Kp(t, a, o));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}
function TP(e) {
    const {width: t, height: n} = G0(e);
    return {
        width: t,
        height: n
    }
}
function PP(e, t, n) {
    const r = nn(t)
      , o = on(t)
      , i = n === "fixed"
      , s = zr(e, !0, i, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = sr(0);
    if (r || !r && !i)
        if ((qo(t) !== "body" || hs(o)) && (a = El(t)),
        r) {
            const h = zr(t, !0, i, t);
            l.x = h.x + t.clientLeft,
            l.y = h.y + t.clientTop
        } else
            o && (l.x = $c(o));
    let u = 0
      , c = 0;
    if (o && !r && !i) {
        const h = o.getBoundingClientRect();
        c = h.top + a.scrollTop,
        u = h.left + a.scrollLeft - $c(o, h)
    }
    const d = s.left + a.scrollLeft - l.x - u
      , f = s.top + a.scrollTop - l.y - c;
    return {
        x: d,
        y: f,
        width: s.width,
        height: s.height
    }
}
function wu(e) {
    return Ut(e).position === "static"
}
function Gp(e, t) {
    if (!nn(e) || Ut(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return on(e) === n && (n = n.ownerDocument.body),
    n
}
function q0(e, t) {
    const n = lt(e);
    if (Cl(e))
        return n;
    if (!nn(e)) {
        let o = lr(e);
        for (; o && !zo(o); ) {
            if ($t(o) && !wu(o))
                return o;
            o = lr(o)
        }
        return n
    }
    let r = Gp(e, t);
    for (; r && pP(r) && wu(r); )
        r = Gp(r, t);
    return r && zo(r) && wu(r) && !Ef(r) ? n : r || mP(e) || n
}
const kP = async function(e) {
    const t = this.getOffsetParent || q0
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: PP(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function AP(e) {
    return Ut(e).direction === "rtl"
}
const NP = {
    convertOffsetParentRelativeRectToViewportRelativeRect: vP,
    getDocumentElement: on,
    getClippingRect: EP,
    getOffsetParent: q0,
    getElementRects: kP,
    getClientRects: xP,
    getDimensions: TP,
    getScale: bo,
    isElement: $t,
    isRTL: AP
};
function RP(e, t) {
    let n = null, r;
    const o = on(e);
    function i() {
        var a;
        clearTimeout(r),
        (a = n) == null || a.disconnect(),
        n = null
    }
    function s(a, l) {
        a === void 0 && (a = !1),
        l === void 0 && (l = 1),
        i();
        const {left: u, top: c, width: d, height: f} = e.getBoundingClientRect();
        if (a || t(),
        !d || !f)
            return;
        const h = $s(c)
          , x = $s(o.clientWidth - (u + d))
          , g = $s(o.clientHeight - (c + f))
          , w = $s(u)
          , p = {
            rootMargin: -h + "px " + -x + "px " + -g + "px " + -w + "px",
            threshold: it(0, ir(1, l)) || 1
        };
        let y = !0;
        function b(C) {
            const E = C[0].intersectionRatio;
            if (E !== l) {
                if (!y)
                    return s();
                E ? s(!1, E) : r = setTimeout( () => {
                    s(!1, 1e-7)
                }
                , 1e3)
            }
            y = !1
        }
        try {
            n = new IntersectionObserver(b,{
                ...p,
                root: o.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(b,p)
        }
        n.observe(e)
    }
    return s(!0),
    i
}
function MP(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: o=!0, ancestorResize: i=!0, elementResize: s=typeof ResizeObserver == "function", layoutShift: a=typeof IntersectionObserver == "function", animationFrame: l=!1} = r
      , u = Pf(e)
      , c = o || i ? [...u ? qi(u) : [], ...qi(t)] : [];
    c.forEach(m => {
        o && m.addEventListener("scroll", n, {
            passive: !0
        }),
        i && m.addEventListener("resize", n)
    }
    );
    const d = u && a ? RP(u, n) : null;
    let f = -1
      , h = null;
    s && (h = new ResizeObserver(m => {
        let[p] = m;
        p && p.target === u && h && (h.unobserve(t),
        cancelAnimationFrame(f),
        f = requestAnimationFrame( () => {
            var y;
            (y = h) == null || y.observe(t)
        }
        )),
        n()
    }
    ),
    u && !l && h.observe(u),
    h.observe(t));
    let x, g = l ? zr(e) : null;
    l && w();
    function w() {
        const m = zr(e);
        g && (m.x !== g.x || m.y !== g.y || m.width !== g.width || m.height !== g.height) && n(),
        g = m,
        x = requestAnimationFrame(w)
    }
    return n(),
    () => {
        var m;
        c.forEach(p => {
            o && p.removeEventListener("scroll", n),
            i && p.removeEventListener("resize", n)
        }
        ),
        d == null || d(),
        (m = h) == null || m.disconnect(),
        h = null,
        l && cancelAnimationFrame(x)
    }
}
const jP = cP
  , DP = dP
  , LP = aP
  , OP = hP
  , IP = lP
  , Qp = sP
  , _P = fP
  , VP = (e, t, n) => {
    const r = new Map
      , o = {
        platform: NP,
        ...n
    }
      , i = {
        ...o.platform,
        _c: r
    };
    return iP(e, t, {
        ...o,
        platform: i
    })
}
;
var aa = typeof document < "u" ? S.useLayoutEffect : S.useEffect;
function Ua(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, o;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!Ua(e[r], t[r]))
                    return !1;
            return !0
        }
        if (o = Object.keys(e),
        n = o.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, o[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const i = o[r];
            if (!(i === "_owner" && e.$$typeof) && !Ua(e[i], t[i]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function X0(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function Yp(e, t) {
    const n = X0(e);
    return Math.round(t * n) / n
}
function Su(e) {
    const t = S.useRef(e);
    return aa( () => {
        t.current = e
    }
    ),
    t
}
function FP(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: o, elements: {reference: i, floating: s}={}, transform: a=!0, whileElementsMounted: l, open: u} = e
      , [c,d] = S.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [f,h] = S.useState(r);
    Ua(f, r) || h(r);
    const [x,g] = S.useState(null)
      , [w,m] = S.useState(null)
      , p = S.useCallback(k => {
        k !== E.current && (E.current = k,
        g(k))
    }
    , [])
      , y = S.useCallback(k => {
        k !== T.current && (T.current = k,
        m(k))
    }
    , [])
      , b = i || x
      , C = s || w
      , E = S.useRef(null)
      , T = S.useRef(null)
      , P = S.useRef(c)
      , M = l != null
      , j = Su(l)
      , z = Su(o)
      , I = Su(u)
      , G = S.useCallback( () => {
        if (!E.current || !T.current)
            return;
        const k = {
            placement: t,
            strategy: n,
            middleware: f
        };
        z.current && (k.platform = z.current),
        VP(E.current, T.current, k).then(N => {
            const O = {
                ...N,
                isPositioned: I.current !== !1
            };
            L.current && !Ua(P.current, O) && (P.current = O,
            ds.flushSync( () => {
                d(O)
            }
            ))
        }
        )
    }
    , [f, t, n, z, I]);
    aa( () => {
        u === !1 && P.current.isPositioned && (P.current.isPositioned = !1,
        d(k => ({
            ...k,
            isPositioned: !1
        })))
    }
    , [u]);
    const L = S.useRef(!1);
    aa( () => (L.current = !0,
    () => {
        L.current = !1
    }
    ), []),
    aa( () => {
        if (b && (E.current = b),
        C && (T.current = C),
        b && C) {
            if (j.current)
                return j.current(b, C, G);
            G()
        }
    }
    , [b, C, G, j, M]);
    const Q = S.useMemo( () => ({
        reference: E,
        floating: T,
        setReference: p,
        setFloating: y
    }), [p, y])
      , $ = S.useMemo( () => ({
        reference: b,
        floating: C
    }), [b, C])
      , F = S.useMemo( () => {
        const k = {
            position: n,
            left: 0,
            top: 0
        };
        if (!$.floating)
            return k;
        const N = Yp($.floating, c.x)
          , O = Yp($.floating, c.y);
        return a ? {
            ...k,
            transform: "translate(" + N + "px, " + O + "px)",
            ...X0($.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: N,
            top: O
        }
    }
    , [n, a, $.floating, c.x, c.y]);
    return S.useMemo( () => ({
        ...c,
        update: G,
        refs: Q,
        elements: $,
        floatingStyles: F
    }), [c, G, Q, $, F])
}
const zP = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: o} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? Qp({
                element: r.current,
                padding: o
            }).fn(n) : {} : r ? Qp({
                element: r,
                padding: o
            }).fn(n) : {}
        }
    }
}
  , BP = (e, t) => ({
    ...jP(e),
    options: [e, t]
})
  , $P = (e, t) => ({
    ...DP(e),
    options: [e, t]
})
  , UP = (e, t) => ({
    ..._P(e),
    options: [e, t]
})
  , WP = (e, t) => ({
    ...LP(e),
    options: [e, t]
})
  , HP = (e, t) => ({
    ...OP(e),
    options: [e, t]
})
  , KP = (e, t) => ({
    ...IP(e),
    options: [e, t]
})
  , GP = (e, t) => ({
    ...zP(e),
    options: [e, t]
});
var QP = "Arrow"
  , Z0 = S.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: o=5, ...i} = e;
    return v.jsx(Pe.svg, {
        ...i,
        ref: t,
        width: r,
        height: o,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : v.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
Z0.displayName = QP;
var YP = Z0;
function qP(e) {
    const [t,n] = S.useState(void 0);
    return tn( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(o => {
                if (!Array.isArray(o) || !o.length)
                    return;
                const i = o[0];
                let s, a;
                if ("borderBoxSize"in i) {
                    const l = i.borderBoxSize
                      , u = Array.isArray(l) ? l[0] : l;
                    s = u.inlineSize,
                    a = u.blockSize
                } else
                    s = e.offsetWidth,
                    a = e.offsetHeight;
                n({
                    width: s,
                    height: a
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var J0 = "Popper"
  , [ex,tx] = Go(J0)
  , [mD,nx] = ex(J0)
  , rx = "PopperAnchor"
  , ox = S.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...o} = e
      , i = nx(rx, n)
      , s = S.useRef(null)
      , a = ct(t, s);
    return S.useEffect( () => {
        i.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
    r ? null : v.jsx(Pe.div, {
        ...o,
        ref: a
    })
}
);
ox.displayName = rx;
var kf = "PopperContent"
  , [XP,ZP] = ex(kf)
  , ix = S.forwardRef( (e, t) => {
    var ee, Ur, bn, pr, Cn, Wr;
    const {__scopePopper: n, side: r="bottom", sideOffset: o=0, align: i="center", alignOffset: s=0, arrowPadding: a=0, avoidCollisions: l=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: d="partial", hideWhenDetached: f=!1, updatePositionStrategy: h="optimized", onPlaced: x, ...g} = e
      , w = nx(kf, n)
      , [m,p] = S.useState(null)
      , y = ct(t, En => p(En))
      , [b,C] = S.useState(null)
      , E = qP(b)
      , T = (E == null ? void 0 : E.width) ?? 0
      , P = (E == null ? void 0 : E.height) ?? 0
      , M = r + (i !== "center" ? "-" + i : "")
      , j = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , z = Array.isArray(u) ? u : [u]
      , I = z.length > 0
      , G = {
        padding: j,
        boundary: z.filter(ek),
        altBoundary: I
    }
      , {refs: L, floatingStyles: Q, placement: $, isPositioned: F, middlewareData: k} = FP({
        strategy: "fixed",
        placement: M,
        whileElementsMounted: (...En) => MP(...En, {
            animationFrame: h === "always"
        }),
        elements: {
            reference: w.anchor
        },
        middleware: [BP({
            mainAxis: o + P,
            alignmentAxis: s
        }), l && $P({
            mainAxis: !0,
            crossAxis: !1,
            limiter: d === "partial" ? UP() : void 0,
            ...G
        }), l && WP({
            ...G
        }), HP({
            ...G,
            apply: ({elements: En, rects: vs, availableWidth: Fl, availableHeight: xs}) => {
                const {width: zl, height: ei} = vs.reference
                  , Hr = En.floating.style;
                Hr.setProperty("--radix-popper-available-width", `${Fl}px`),
                Hr.setProperty("--radix-popper-available-height", `${xs}px`),
                Hr.setProperty("--radix-popper-anchor-width", `${zl}px`),
                Hr.setProperty("--radix-popper-anchor-height", `${ei}px`)
            }
        }), b && GP({
            element: b,
            padding: a
        }), tk({
            arrowWidth: T,
            arrowHeight: P
        }), f && KP({
            strategy: "referenceHidden",
            ...G
        })]
    })
      , [N,O] = lx($)
      , U = or(x);
    tn( () => {
        F && (U == null || U())
    }
    , [F, U]);
    const B = (ee = k.arrow) == null ? void 0 : ee.x
      , Y = (Ur = k.arrow) == null ? void 0 : Ur.y
      , X = ((bn = k.arrow) == null ? void 0 : bn.centerOffset) !== 0
      , [we,De] = S.useState();
    return tn( () => {
        m && De(window.getComputedStyle(m).zIndex)
    }
    , [m]),
    v.jsx("div", {
        ref: L.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...Q,
            transform: F ? Q.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: we,
            "--radix-popper-transform-origin": [(pr = k.transformOrigin) == null ? void 0 : pr.x, (Cn = k.transformOrigin) == null ? void 0 : Cn.y].join(" "),
            ...((Wr = k.hide) == null ? void 0 : Wr.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: v.jsx(XP, {
            scope: n,
            placedSide: N,
            onArrowChange: C,
            arrowX: B,
            arrowY: Y,
            shouldHideArrow: X,
            children: v.jsx(Pe.div, {
                "data-side": N,
                "data-align": O,
                ...g,
                ref: y,
                style: {
                    ...g.style,
                    animation: F ? void 0 : "none"
                }
            })
        })
    })
}
);
ix.displayName = kf;
var sx = "PopperArrow"
  , JP = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , ax = S.forwardRef(function(t, n) {
    const {__scopePopper: r, ...o} = t
      , i = ZP(sx, r)
      , s = JP[i.placedSide];
    return v.jsx("span", {
        ref: i.onArrowChange,
        style: {
            position: "absolute",
            left: i.arrowX,
            top: i.arrowY,
            [s]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[i.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[i.placedSide],
            visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: v.jsx(YP, {
            ...o,
            ref: n,
            style: {
                ...o.style,
                display: "block"
            }
        })
    })
});
ax.displayName = sx;
function ek(e) {
    return e !== null
}
var tk = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var w, m, p;
        const {placement: n, rects: r, middlewareData: o} = t
          , s = ((w = o.arrow) == null ? void 0 : w.centerOffset) !== 0
          , a = s ? 0 : e.arrowWidth
          , l = s ? 0 : e.arrowHeight
          , [u,c] = lx(n)
          , d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , f = (((m = o.arrow) == null ? void 0 : m.x) ?? 0) + a / 2
          , h = (((p = o.arrow) == null ? void 0 : p.y) ?? 0) + l / 2;
        let x = ""
          , g = "";
        return u === "bottom" ? (x = s ? d : `${f}px`,
        g = `${-l}px`) : u === "top" ? (x = s ? d : `${f}px`,
        g = `${r.floating.height + l}px`) : u === "right" ? (x = `${-l}px`,
        g = s ? d : `${h}px`) : u === "left" && (x = `${r.floating.width + l}px`,
        g = s ? d : `${h}px`),
        {
            data: {
                x,
                y: g
            }
        }
    }
});
function lx(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var nk = ox
  , rk = ix
  , ok = ax
  , [Tl,gD] = Go("Tooltip", [tx])
  , Af = tx()
  , ux = "TooltipProvider"
  , ik = 700
  , qp = "tooltip.open"
  , [sk,cx] = Tl(ux)
  , dx = e => {
    const {__scopeTooltip: t, delayDuration: n=ik, skipDelayDuration: r=300, disableHoverableContent: o=!1, children: i} = e
      , s = S.useRef(!0)
      , a = S.useRef(!1)
      , l = S.useRef(0);
    return S.useEffect( () => {
        const u = l.current;
        return () => window.clearTimeout(u)
    }
    , []),
    v.jsx(sk, {
        scope: t,
        isOpenDelayedRef: s,
        delayDuration: n,
        onOpen: S.useCallback( () => {
            window.clearTimeout(l.current),
            s.current = !1
        }
        , []),
        onClose: S.useCallback( () => {
            window.clearTimeout(l.current),
            l.current = window.setTimeout( () => s.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: S.useCallback(u => {
            a.current = u
        }
        , []),
        disableHoverableContent: o,
        children: i
    })
}
;
dx.displayName = ux;
var fx = "Tooltip"
  , [yD,Pl] = Tl(fx)
  , Uc = "TooltipTrigger"
  , ak = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = Pl(Uc, n)
      , i = cx(Uc, n)
      , s = Af(n)
      , a = S.useRef(null)
      , l = ct(t, a, o.onTriggerChange)
      , u = S.useRef(!1)
      , c = S.useRef(!1)
      , d = S.useCallback( () => u.current = !1, []);
    return S.useEffect( () => () => document.removeEventListener("pointerup", d), [d]),
    v.jsx(nk, {
        asChild: !0,
        ...s,
        children: v.jsx(Pe.button, {
            "aria-describedby": o.open ? o.contentId : void 0,
            "data-state": o.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: xe(e.onPointerMove, f => {
                f.pointerType !== "touch" && !c.current && !i.isPointerInTransitRef.current && (o.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: xe(e.onPointerLeave, () => {
                o.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: xe(e.onPointerDown, () => {
                o.open && o.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", d, {
                    once: !0
                })
            }
            ),
            onFocus: xe(e.onFocus, () => {
                u.current || o.onOpen()
            }
            ),
            onBlur: xe(e.onBlur, o.onClose),
            onClick: xe(e.onClick, o.onClose)
        })
    })
}
);
ak.displayName = Uc;
var lk = "TooltipPortal"
  , [vD,uk] = Tl(lk, {
    forceMount: void 0
})
  , Bo = "TooltipContent"
  , hx = S.forwardRef( (e, t) => {
    const n = uk(Bo, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: o="top", ...i} = e
      , s = Pl(Bo, e.__scopeTooltip);
    return v.jsx(vl, {
        present: r || s.open,
        children: s.disableHoverableContent ? v.jsx(px, {
            side: o,
            ...i,
            ref: t
        }) : v.jsx(ck, {
            side: o,
            ...i,
            ref: t
        })
    })
}
)
  , ck = S.forwardRef( (e, t) => {
    const n = Pl(Bo, e.__scopeTooltip)
      , r = cx(Bo, e.__scopeTooltip)
      , o = S.useRef(null)
      , i = ct(t, o)
      , [s,a] = S.useState(null)
      , {trigger: l, onClose: u} = n
      , c = o.current
      , {onPointerInTransitChange: d} = r
      , f = S.useCallback( () => {
        a(null),
        d(!1)
    }
    , [d])
      , h = S.useCallback( (x, g) => {
        const w = x.currentTarget
          , m = {
            x: x.clientX,
            y: x.clientY
        }
          , p = mk(m, w.getBoundingClientRect())
          , y = gk(m, p)
          , b = yk(g.getBoundingClientRect())
          , C = xk([...y, ...b]);
        a(C),
        d(!0)
    }
    , [d]);
    return S.useEffect( () => () => f(), [f]),
    S.useEffect( () => {
        if (l && c) {
            const x = w => h(w, c)
              , g = w => h(w, l);
            return l.addEventListener("pointerleave", x),
            c.addEventListener("pointerleave", g),
            () => {
                l.removeEventListener("pointerleave", x),
                c.removeEventListener("pointerleave", g)
            }
        }
    }
    , [l, c, h, f]),
    S.useEffect( () => {
        if (s) {
            const x = g => {
                const w = g.target
                  , m = {
                    x: g.clientX,
                    y: g.clientY
                }
                  , p = (l == null ? void 0 : l.contains(w)) || (c == null ? void 0 : c.contains(w))
                  , y = !vk(m, s);
                p ? f() : y && (f(),
                u())
            }
            ;
            return document.addEventListener("pointermove", x),
            () => document.removeEventListener("pointermove", x)
        }
    }
    , [l, c, s, u, f]),
    v.jsx(px, {
        ...e,
        ref: i
    })
}
)
  , [dk,fk] = Tl(fx, {
    isInside: !1
})
  , hk = RC("TooltipContent")
  , px = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": o, onEscapeKeyDown: i, onPointerDownOutside: s, ...a} = e
      , l = Pl(Bo, n)
      , u = Af(n)
      , {onClose: c} = l;
    return S.useEffect( () => (document.addEventListener(qp, c),
    () => document.removeEventListener(qp, c)), [c]),
    S.useEffect( () => {
        if (l.trigger) {
            const d = f => {
                const h = f.target;
                h != null && h.contains(l.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", d, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", d, {
                capture: !0
            })
        }
    }
    , [l.trigger, c]),
    v.jsx(gf, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: d => d.preventDefault(),
        onDismiss: c,
        children: v.jsxs(rk, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
                ...a.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [v.jsx(hk, {
                children: r
            }), v.jsx(dk, {
                scope: n,
                isInside: !0,
                children: v.jsx(JC, {
                    id: l.contentId,
                    role: "tooltip",
                    children: o || r
                })
            })]
        })
    })
}
);
hx.displayName = Bo;
var mx = "TooltipArrow"
  , pk = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = Af(n);
    return fk(mx, n).isInside ? null : v.jsx(ok, {
        ...o,
        ...r,
        ref: t
    })
}
);
pk.displayName = mx;
function mk(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , o = Math.abs(t.right - e.x)
      , i = Math.abs(t.left - e.x);
    switch (Math.min(n, r, o, i)) {
    case i:
        return "left";
    case o:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function gk(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function yk(e) {
    const {top: t, right: n, bottom: r, left: o} = e;
    return [{
        x: o,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: o,
        y: r
    }]
}
function vk(e, t) {
    const {x: n, y: r} = e;
    let o = !1;
    for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
        const a = t[i]
          , l = t[s]
          , u = a.x
          , c = a.y
          , d = l.x
          , f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (o = !o)
    }
    return o
}
function xk(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    wk(t)
}
function wk(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const o = e[r];
        for (; t.length >= 2; ) {
            const i = t[t.length - 1]
              , s = t[t.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                t.pop();
            else
                break
        }
        t.push(o)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const o = e[r];
        for (; n.length >= 2; ) {
            const i = n[n.length - 1]
              , s = n[n.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                n.pop();
            else
                break
        }
        n.push(o)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var Sk = dx
  , gx = hx;
const bk = Sk
  , Ck = S.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => v.jsx(gx, {
    ref: r,
    sideOffset: t,
    className: ht("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
Ck.displayName = gx.displayName;
var kl = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , Al = typeof window > "u" || "Deno"in globalThis;
function Dt() {}
function Ek(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Tk(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function Pk(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function Wc(e, t) {
    return typeof e == "function" ? e(t) : e
}
function kk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Xp(e, t) {
    const {type: n="all", exact: r, fetchStatus: o, predicate: i, queryKey: s, stale: a} = e;
    if (s) {
        if (r) {
            if (t.queryHash !== Nf(s, t.options))
                return !1
        } else if (!Zi(t.queryKey, s))
            return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l)
            return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || o && o !== t.state.fetchStatus || i && !i(t))
}
function Zp(e, t) {
    const {exact: n, status: r, predicate: o, mutationKey: i} = e;
    if (i) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (Xi(t.options.mutationKey) !== Xi(i))
                return !1
        } else if (!Zi(t.options.mutationKey, i))
            return !1
    }
    return !(r && t.state.status !== r || o && !o(t))
}
function Nf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Xi)(e)
}
function Xi(e) {
    return JSON.stringify(e, (t, n) => Hc(n) ? Object.keys(n).sort().reduce( (r, o) => (r[o] = n[o],
    r), {}) : n)
}
function Zi(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Zi(e[n], t[n])) : !1
}
function yx(e, t) {
    if (e === t)
        return e;
    const n = Jp(e) && Jp(t);
    if (n || Hc(e) && Hc(t)) {
        const r = n ? e : Object.keys(e)
          , o = r.length
          , i = n ? t : Object.keys(t)
          , s = i.length
          , a = n ? [] : {}
          , l = new Set(r);
        let u = 0;
        for (let c = 0; c < s; c++) {
            const d = n ? c : i[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0,
            u++) : (a[d] = yx(e[d], t[d]),
            a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return o === s && u === o ? e : a
    }
    return t
}
function Jp(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function Hc(e) {
    if (!em(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!em(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function em(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Ak(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function Nk(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? yx(e, t) : t
}
function Rk(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function Mk(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Rf = Symbol();
function vx(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Rf ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Pr, Vn, To, kg, jk = (kg = class extends kl {
    constructor() {
        super();
        J(this, Pr);
        J(this, Vn);
        J(this, To);
        H(this, To, t => {
            if (!Al && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        A(this, Vn) || this.setEventListener(A(this, To))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = A(this, Vn)) == null || t.call(this),
        H(this, Vn, void 0))
    }
    setEventListener(t) {
        var n;
        H(this, To, t),
        (n = A(this, Vn)) == null || n.call(this),
        H(this, Vn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        A(this, Pr) !== t && (H(this, Pr, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof A(this, Pr) == "boolean" ? A(this, Pr) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Pr = new WeakMap,
Vn = new WeakMap,
To = new WeakMap,
kg), xx = new jk, Po, Fn, ko, Ag, Dk = (Ag = class extends kl {
    constructor() {
        super();
        J(this, Po, !0);
        J(this, Fn);
        J(this, ko);
        H(this, ko, t => {
            if (!Al && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        A(this, Fn) || this.setEventListener(A(this, ko))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = A(this, Fn)) == null || t.call(this),
        H(this, Fn, void 0))
    }
    setEventListener(t) {
        var n;
        H(this, ko, t),
        (n = A(this, Fn)) == null || n.call(this),
        H(this, Fn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        A(this, Po) !== t && (H(this, Po, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return A(this, Po)
    }
}
,
Po = new WeakMap,
Fn = new WeakMap,
ko = new WeakMap,
Ag), Wa = new Dk;
function Lk() {
    let e, t;
    const n = new Promise( (o, i) => {
        e = o,
        t = i
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(o) {
        Object.assign(n, o),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = o => {
        r({
            status: "fulfilled",
            value: o
        }),
        e(o)
    }
    ,
    n.reject = o => {
        r({
            status: "rejected",
            reason: o
        }),
        t(o)
    }
    ,
    n
}
function Ok(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function wx(e) {
    return (e ?? "online") === "online" ? Wa.isOnline() : !0
}
var Sx = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function bu(e) {
    return e instanceof Sx
}
function bx(e) {
    let t = !1, n = 0, r = !1, o;
    const i = Lk()
      , s = g => {
        var w;
        r || (f(new Sx(g)),
        (w = e.abort) == null || w.call(e))
    }
      , a = () => {
        t = !0
    }
      , l = () => {
        t = !1
    }
      , u = () => xx.isFocused() && (e.networkMode === "always" || Wa.isOnline()) && e.canRun()
      , c = () => wx(e.networkMode) && e.canRun()
      , d = g => {
        var w;
        r || (r = !0,
        (w = e.onSuccess) == null || w.call(e, g),
        o == null || o(),
        i.resolve(g))
    }
      , f = g => {
        var w;
        r || (r = !0,
        (w = e.onError) == null || w.call(e, g),
        o == null || o(),
        i.reject(g))
    }
      , h = () => new Promise(g => {
        var w;
        o = m => {
            (r || u()) && g(m)
        }
        ,
        (w = e.onPause) == null || w.call(e)
    }
    ).then( () => {
        var g;
        o = void 0,
        r || (g = e.onContinue) == null || g.call(e)
    }
    )
      , x = () => {
        if (r)
            return;
        let g;
        const w = n === 0 ? e.initialPromise : void 0;
        try {
            g = w ?? e.fn()
        } catch (m) {
            g = Promise.reject(m)
        }
        Promise.resolve(g).then(d).catch(m => {
            var E;
            if (r)
                return;
            const p = e.retry ?? (Al ? 0 : 3)
              , y = e.retryDelay ?? Ok
              , b = typeof y == "function" ? y(n, m) : y
              , C = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, m);
            if (t || !C) {
                f(m);
                return
            }
            n++,
            (E = e.onFail) == null || E.call(e, n, m),
            Ak(b).then( () => u() ? void 0 : h()).then( () => {
                t ? f(m) : x()
            }
            )
        }
        )
    }
    ;
    return {
        promise: i,
        cancel: s,
        continue: () => (o == null || o(),
        i),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? x() : h().then(x),
        i)
    }
}
var Ik = e => setTimeout(e, 0);
function _k() {
    let e = []
      , t = 0
      , n = a => {
        a()
    }
      , r = a => {
        a()
    }
      , o = Ik;
    const i = a => {
        t ? e.push(a) : o( () => {
            n(a)
        }
        )
    }
      , s = () => {
        const a = e;
        e = [],
        a.length && o( () => {
            r( () => {
                a.forEach(l => {
                    n(l)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--,
                t || s()
            }
            return l
        }
        ,
        batchCalls: a => (...l) => {
            i( () => {
                a(...l)
            }
            )
        }
        ,
        schedule: i,
        setNotifyFunction: a => {
            n = a
        }
        ,
        setBatchNotifyFunction: a => {
            r = a
        }
        ,
        setScheduler: a => {
            o = a
        }
    }
}
var We = _k(), kr, Ng, Cx = (Ng = class {
    constructor() {
        J(this, kr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        Tk(this.gcTime) && H(this, kr, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (Al ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        A(this, kr) && (clearTimeout(A(this, kr)),
        H(this, kr, void 0))
    }
}
,
kr = new WeakMap,
Ng), Ao, Ar, mt, Nr, _e, os, Rr, Lt, an, Rg, Vk = (Rg = class extends Cx {
    constructor(t) {
        super();
        J(this, Lt);
        J(this, Ao);
        J(this, Ar);
        J(this, mt);
        J(this, Nr);
        J(this, _e);
        J(this, os);
        J(this, Rr);
        H(this, Rr, !1),
        H(this, os, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        H(this, Nr, t.client),
        H(this, mt, A(this, Nr).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        H(this, Ao, zk(this.options)),
        this.state = t.state ?? A(this, Ao),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = A(this, _e)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...A(this, os),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && A(this, mt).remove(this)
    }
    setData(t, n) {
        const r = Nk(this.state.data, t, this.options);
        return Le(this, Lt, an).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        Le(this, Lt, an).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, o;
        const n = (r = A(this, _e)) == null ? void 0 : r.promise;
        return (o = A(this, _e)) == null || o.cancel(t),
        n ? n.then(Dt).catch(Dt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(A(this, Ao))
    }
    isActive() {
        return this.observers.some(t => kk(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Rf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => Wc(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Pk(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = A(this, _e)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = A(this, _e)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        A(this, mt).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (A(this, _e) && (A(this, Rr) ? A(this, _e).cancel({
            revert: !0
        }) : A(this, _e).cancelRetry()),
        this.scheduleGc()),
        A(this, mt).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Le(this, Lt, an).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, d;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (A(this, _e))
                return A(this, _e).continueRetry(),
                A(this, _e).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(h => h.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , o = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (H(this, Rr, !0),
                r.signal)
            })
        }
          , i = () => {
            const f = vx(this.options, n)
              , x = ( () => {
                const g = {
                    client: A(this, Nr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return o(g),
                g
            }
            )();
            return H(this, Rr, !1),
            this.options.persister ? this.options.persister(f, x, this) : f(x)
        }
          , a = ( () => {
            const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: A(this, Nr),
                state: this.state,
                fetchFn: i
            };
            return o(f),
            f
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(a, this),
        H(this, Ar, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Le(this, Lt, an).call(this, {
            type: "fetch",
            meta: (d = a.fetchOptions) == null ? void 0 : d.meta
        });
        const l = f => {
            var h, x, g, w;
            bu(f) && f.silent || Le(this, Lt, an).call(this, {
                type: "error",
                error: f
            }),
            bu(f) || ((x = (h = A(this, mt).config).onError) == null || x.call(h, f, this),
            (w = (g = A(this, mt).config).onSettled) == null || w.call(g, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return H(this, _e, bx({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: a.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var h, x, g, w;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (m) {
                    l(m);
                    return
                }
                (x = (h = A(this, mt).config).onSuccess) == null || x.call(h, f, this),
                (w = (g = A(this, mt).config).onSettled) == null || w.call(g, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, h) => {
                Le(this, Lt, an).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h
                })
            }
            ,
            onPause: () => {
                Le(this, Lt, an).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Le(this, Lt, an).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        })),
        A(this, _e).start()
    }
}
,
Ao = new WeakMap,
Ar = new WeakMap,
mt = new WeakMap,
Nr = new WeakMap,
_e = new WeakMap,
os = new WeakMap,
Rr = new WeakMap,
Lt = new WeakSet,
an = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...Fk(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return H(this, Ar, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const o = t.error;
            return bu(o) && o.revert && A(this, Ar) ? {
                ...A(this, Ar),
                fetchStatus: "idle"
            } : {
                ...r,
                error: o,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: o,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        A(this, mt).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Rg);
function Fk(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: wx(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function zk(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Qt, Mg, Bk = (Mg = class extends kl {
    constructor(t={}) {
        super();
        J(this, Qt);
        this.config = t,
        H(this, Qt, new Map)
    }
    build(t, n, r) {
        const o = n.queryKey
          , i = n.queryHash ?? Nf(o, n);
        let s = this.get(i);
        return s || (s = new Vk({
            client: t,
            queryKey: o,
            queryHash: i,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(o)
        }),
        this.add(s)),
        s
    }
    add(t) {
        A(this, Qt).has(t.queryHash) || (A(this, Qt).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = A(this, Qt).get(t.queryHash);
        n && (t.destroy(),
        n === t && A(this, Qt).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        We.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return A(this, Qt).get(t)
    }
    getAll() {
        return [...A(this, Qt).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Xp(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => Xp(t, r)) : n
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
Qt = new WeakMap,
Mg), Yt, $e, Mr, qt, Mn, jg, $k = (jg = class extends Cx {
    constructor(t) {
        super();
        J(this, qt);
        J(this, Yt);
        J(this, $e);
        J(this, Mr);
        this.mutationId = t.mutationId,
        H(this, $e, t.mutationCache),
        H(this, Yt, []),
        this.state = t.state || Uk(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        A(this, Yt).includes(t) || (A(this, Yt).push(t),
        this.clearGcTimeout(),
        A(this, $e).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        H(this, Yt, A(this, Yt).filter(n => n !== t)),
        this.scheduleGc(),
        A(this, $e).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        A(this, Yt).length || (this.state.status === "pending" ? this.scheduleGc() : A(this, $e).remove(this))
    }
    continue() {
        var t;
        return ((t = A(this, Mr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var i, s, a, l, u, c, d, f, h, x, g, w, m, p, y, b, C, E, T, P;
        const n = () => {
            Le(this, qt, Mn).call(this, {
                type: "continue"
            })
        }
        ;
        H(this, Mr, bx({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (M, j) => {
                Le(this, qt, Mn).call(this, {
                    type: "failed",
                    failureCount: M,
                    error: j
                })
            }
            ,
            onPause: () => {
                Le(this, qt, Mn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => A(this, $e).canRun(this)
        }));
        const r = this.state.status === "pending"
          , o = !A(this, Mr).canStart();
        try {
            if (r)
                n();
            else {
                Le(this, qt, Mn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: o
                }),
                await ((s = (i = A(this, $e).config).onMutate) == null ? void 0 : s.call(i, t, this));
                const j = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                j !== this.state.context && Le(this, qt, Mn).call(this, {
                    type: "pending",
                    context: j,
                    variables: t,
                    isPaused: o
                })
            }
            const M = await A(this, Mr).start();
            return await ((c = (u = A(this, $e).config).onSuccess) == null ? void 0 : c.call(u, M, t, this.state.context, this)),
            await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, M, t, this.state.context)),
            await ((x = (h = A(this, $e).config).onSettled) == null ? void 0 : x.call(h, M, null, this.state.variables, this.state.context, this)),
            await ((w = (g = this.options).onSettled) == null ? void 0 : w.call(g, M, null, t, this.state.context)),
            Le(this, qt, Mn).call(this, {
                type: "success",
                data: M
            }),
            M
        } catch (M) {
            try {
                throw await ((p = (m = A(this, $e).config).onError) == null ? void 0 : p.call(m, M, t, this.state.context, this)),
                await ((b = (y = this.options).onError) == null ? void 0 : b.call(y, M, t, this.state.context)),
                await ((E = (C = A(this, $e).config).onSettled) == null ? void 0 : E.call(C, void 0, M, this.state.variables, this.state.context, this)),
                await ((P = (T = this.options).onSettled) == null ? void 0 : P.call(T, void 0, M, t, this.state.context)),
                M
            } finally {
                Le(this, qt, Mn).call(this, {
                    type: "error",
                    error: M
                })
            }
        } finally {
            A(this, $e).runNext(this)
        }
    }
}
,
Yt = new WeakMap,
$e = new WeakMap,
Mr = new WeakMap,
qt = new WeakSet,
Mn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        A(this, Yt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        A(this, $e).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
jg);
function Uk() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var cn, Ot, is, Dg, Wk = (Dg = class extends kl {
    constructor(t={}) {
        super();
        J(this, cn);
        J(this, Ot);
        J(this, is);
        this.config = t,
        H(this, cn, new Set),
        H(this, Ot, new Map),
        H(this, is, 0)
    }
    build(t, n, r) {
        const o = new $k({
            mutationCache: this,
            mutationId: ++Ss(this, is)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(o),
        o
    }
    add(t) {
        A(this, cn).add(t);
        const n = Us(t);
        if (typeof n == "string") {
            const r = A(this, Ot).get(n);
            r ? r.push(t) : A(this, Ot).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (A(this, cn).delete(t)) {
            const n = Us(t);
            if (typeof n == "string") {
                const r = A(this, Ot).get(n);
                if (r)
                    if (r.length > 1) {
                        const o = r.indexOf(t);
                        o !== -1 && r.splice(o, 1)
                    } else
                        r[0] === t && A(this, Ot).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = Us(t);
        if (typeof n == "string") {
            const r = A(this, Ot).get(n)
              , o = r == null ? void 0 : r.find(i => i.state.status === "pending");
            return !o || o === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = Us(t);
        if (typeof n == "string") {
            const o = (r = A(this, Ot).get(n)) == null ? void 0 : r.find(i => i !== t && i.state.isPaused);
            return (o == null ? void 0 : o.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        We.batch( () => {
            A(this, cn).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            A(this, cn).clear(),
            A(this, Ot).clear()
        }
        )
    }
    getAll() {
        return Array.from(A(this, cn))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Zp(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => Zp(t, n))
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return We.batch( () => Promise.all(t.map(n => n.continue().catch(Dt))))
    }
}
,
cn = new WeakMap,
Ot = new WeakMap,
is = new WeakMap,
Dg);
function Us(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function tm(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, x;
            const r = t.options
              , o = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction
              , i = ((h = t.state.data) == null ? void 0 : h.pages) || []
              , s = ((x = t.state.data) == null ? void 0 : x.pageParams) || [];
            let a = {
                pages: [],
                pageParams: []
            }
              , l = 0;
            const u = async () => {
                let g = !1;
                const w = y => {
                    Object.defineProperty(y, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? g = !0 : t.signal.addEventListener("abort", () => {
                            g = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , m = vx(t.options, t.fetchOptions)
                  , p = async (y, b, C) => {
                    if (g)
                        return Promise.reject();
                    if (b == null && y.pages.length)
                        return Promise.resolve(y);
                    const T = ( () => {
                        const z = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: b,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return w(z),
                        z
                    }
                    )()
                      , P = await m(T)
                      , {maxPages: M} = t.options
                      , j = C ? Mk : Rk;
                    return {
                        pages: j(y.pages, P, M),
                        pageParams: j(y.pageParams, b, M)
                    }
                }
                ;
                if (o && i.length) {
                    const y = o === "backward"
                      , b = y ? Hk : nm
                      , C = {
                        pages: i,
                        pageParams: s
                    }
                      , E = b(r, C);
                    a = await p(C, E, y)
                } else {
                    const y = e ?? i.length;
                    do {
                        const b = l === 0 ? s[0] ?? r.initialPageParam : nm(r, a);
                        if (l > 0 && b == null)
                            break;
                        a = await p(a, b),
                        l++
                    } while (l < y)
                }
                return a
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var g, w;
                return (w = (g = t.options).persister) == null ? void 0 : w.call(g, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function nm(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function Hk(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ge, zn, Bn, No, Ro, $n, Mo, jo, Lg, Kk = (Lg = class {
    constructor(e={}) {
        J(this, ge);
        J(this, zn);
        J(this, Bn);
        J(this, No);
        J(this, Ro);
        J(this, $n);
        J(this, Mo);
        J(this, jo);
        H(this, ge, e.queryCache || new Bk),
        H(this, zn, e.mutationCache || new Wk),
        H(this, Bn, e.defaultOptions || {}),
        H(this, No, new Map),
        H(this, Ro, new Map),
        H(this, $n, 0)
    }
    mount() {
        Ss(this, $n)._++,
        A(this, $n) === 1 && (H(this, Mo, xx.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            A(this, ge).onFocus())
        }
        )),
        H(this, jo, Wa.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            A(this, ge).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        Ss(this, $n)._--,
        A(this, $n) === 0 && ((e = A(this, Mo)) == null || e.call(this),
        H(this, Mo, void 0),
        (t = A(this, jo)) == null || t.call(this),
        H(this, jo, void 0))
    }
    isFetching(e) {
        return A(this, ge).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return A(this, zn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = A(this, ge).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = A(this, ge).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(Wc(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return A(this, ge).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , o = A(this, ge).get(r.queryHash)
          , i = o == null ? void 0 : o.state.data
          , s = Ek(t, i);
        if (s !== void 0)
            return A(this, ge).build(this, r).setData(s, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return We.batch( () => A(this, ge).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = A(this, ge).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = A(this, ge);
        We.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = A(this, ge);
        return We.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = We.batch( () => A(this, ge).findAll(e).map(o => o.cancel(n)));
        return Promise.all(r).then(Dt).catch(Dt)
    }
    invalidateQueries(e, t={}) {
        return We.batch( () => (A(this, ge).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = We.batch( () => A(this, ge).findAll(e).filter(o => !o.isDisabled() && !o.isStatic()).map(o => {
            let i = o.fetch(void 0, n);
            return n.throwOnError || (i = i.catch(Dt)),
            o.state.fetchStatus === "paused" ? Promise.resolve() : i
        }
        ));
        return Promise.all(r).then(Dt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = A(this, ge).build(this, t);
        return n.isStaleByTime(Wc(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(Dt).catch(Dt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = tm(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Dt).catch(Dt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = tm(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return Wa.isOnline() ? A(this, zn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return A(this, ge)
    }
    getMutationCache() {
        return A(this, zn)
    }
    getDefaultOptions() {
        return A(this, Bn)
    }
    setDefaultOptions(e) {
        H(this, Bn, e)
    }
    setQueryDefaults(e, t) {
        A(this, No).set(Xi(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...A(this, No).values()]
          , n = {};
        return t.forEach(r => {
            Zi(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        A(this, Ro).set(Xi(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...A(this, Ro).values()]
          , n = {};
        return t.forEach(r => {
            Zi(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...A(this, Bn).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = Nf(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === Rf && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...A(this, Bn).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        A(this, ge).clear(),
        A(this, zn).clear()
    }
}
,
ge = new WeakMap,
zn = new WeakMap,
Bn = new WeakMap,
No = new WeakMap,
Ro = new WeakMap,
$n = new WeakMap,
Mo = new WeakMap,
jo = new WeakMap,
Lg), Gk = S.createContext(void 0), Qk = ({client: e, children: t}) => (S.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
v.jsx(Gk.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ha() {
    return Ha = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ha.apply(this, arguments)
}
var Hn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(Hn || (Hn = {}));
const rm = "popstate";
function Yk(e) {
    e === void 0 && (e = {});
    function t(r, o) {
        let {pathname: i, search: s, hash: a} = r.location;
        return Kc("", {
            pathname: i,
            search: s,
            hash: a
        }, o.state && o.state.usr || null, o.state && o.state.key || "default")
    }
    function n(r, o) {
        return typeof o == "string" ? o : Tx(o)
    }
    return Xk(t, n, null, e)
}
function nt(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Ex(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function qk() {
    return Math.random().toString(36).substr(2, 8)
}
function om(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function Kc(e, t, n, r) {
    return n === void 0 && (n = null),
    Ha({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? Nl(t) : t, {
        state: n,
        key: t && t.key || r || qk()
    })
}
function Tx(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function Nl(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Xk(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: o=document.defaultView, v5Compat: i=!1} = r
      , s = o.history
      , a = Hn.Pop
      , l = null
      , u = c();
    u == null && (u = 0,
    s.replaceState(Ha({}, s.state, {
        idx: u
    }), ""));
    function c() {
        return (s.state || {
            idx: null
        }).idx
    }
    function d() {
        a = Hn.Pop;
        let w = c()
          , m = w == null ? null : w - u;
        u = w,
        l && l({
            action: a,
            location: g.location,
            delta: m
        })
    }
    function f(w, m) {
        a = Hn.Push;
        let p = Kc(g.location, w, m);
        u = c() + 1;
        let y = om(p, u)
          , b = g.createHref(p);
        try {
            s.pushState(y, "", b)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            o.location.assign(b)
        }
        i && l && l({
            action: a,
            location: g.location,
            delta: 1
        })
    }
    function h(w, m) {
        a = Hn.Replace;
        let p = Kc(g.location, w, m);
        u = c();
        let y = om(p, u)
          , b = g.createHref(p);
        s.replaceState(y, "", b),
        i && l && l({
            action: a,
            location: g.location,
            delta: 0
        })
    }
    function x(w) {
        let m = o.location.origin !== "null" ? o.location.origin : o.location.href
          , p = typeof w == "string" ? w : Tx(w);
        return p = p.replace(/ $/, "%20"),
        nt(m, "No window.location.(origin|href) available to create URL for href: " + p),
        new URL(p,m)
    }
    let g = {
        get action() {
            return a
        },
        get location() {
            return e(o, s)
        },
        listen(w) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return o.addEventListener(rm, d),
            l = w,
            () => {
                o.removeEventListener(rm, d),
                l = null
            }
        },
        createHref(w) {
            return t(o, w)
        },
        createURL: x,
        encodeLocation(w) {
            let m = x(w);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: h,
        go(w) {
            return s.go(w)
        }
    };
    return g
}
var im;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(im || (im = {}));
function Zk(e, t, n) {
    return n === void 0 && (n = "/"),
    Jk(e, t, n, !1)
}
function Jk(e, t, n, r) {
    let o = typeof t == "string" ? Nl(t) : t
      , i = Ax(o.pathname || "/", n);
    if (i == null)
        return null;
    let s = Px(e);
    e2(s);
    let a = null;
    for (let l = 0; a == null && l < s.length; ++l) {
        let u = d2(i);
        a = u2(s[l], u, r)
    }
    return a
}
function Px(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let o = (i, s, a) => {
        let l = {
            relativePath: a === void 0 ? i.path || "" : a,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: s,
            route: i
        };
        l.relativePath.startsWith("/") && (nt(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = Co([r, l.relativePath])
          , c = n.concat(l);
        i.children && i.children.length > 0 && (nt(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Px(i.children, t, c, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: a2(u, i.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (i, s) => {
        var a;
        if (i.path === "" || !((a = i.path) != null && a.includes("?")))
            o(i, s);
        else
            for (let l of kx(i.path))
                o(i, s, l)
    }
    ),
    t
}
function kx(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , o = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return o ? [i, ""] : [i];
    let s = kx(r.join("/"))
      , a = [];
    return a.push(...s.map(l => l === "" ? i : [i, l].join("/"))),
    o && a.push(...s),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function e2(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : l2(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const t2 = /^:[\w-]+$/
  , n2 = 3
  , r2 = 2
  , o2 = 1
  , i2 = 10
  , s2 = -2
  , sm = e => e === "*";
function a2(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(sm) && (r += s2),
    t && (r += r2),
    n.filter(o => !sm(o)).reduce( (o, i) => o + (t2.test(i) ? n2 : i === "" ? o2 : i2), r)
}
function l2(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, o) => r === t[o]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function u2(e, t, n) {
    let {routesMeta: r} = e
      , o = {}
      , i = "/"
      , s = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , c = i === "/" ? t : t.slice(i.length) || "/"
          , d = am({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = am({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !d)
            return null;
        Object.assign(o, d.params),
        s.push({
            params: o,
            pathname: Co([i, d.pathname]),
            pathnameBase: f2(Co([i, d.pathnameBase])),
            route: f
        }),
        d.pathnameBase !== "/" && (i = Co([i, d.pathnameBase]))
    }
    return s
}
function am(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = c2(e.path, e.caseSensitive, e.end)
      , o = t.match(n);
    if (!o)
        return null;
    let i = o[0]
      , s = i.replace(/(.)\/+$/, "$1")
      , a = o.slice(1);
    return {
        params: r.reduce( (u, c, d) => {
            let {paramName: f, isOptional: h} = c;
            if (f === "*") {
                let g = a[d] || "";
                s = i.slice(0, i.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const x = a[d];
            return h && !x ? u[f] = void 0 : u[f] = (x || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: s,
        pattern: e
    }
}
function c2(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Ex(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? o += "\\/*$" : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o,t ? void 0 : "i"), r]
}
function d2(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Ex(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Ax(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const Co = e => e.join("/").replace(/\/\/+/g, "/")
  , f2 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function h2(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Nx = ["post", "put", "patch", "delete"];
new Set(Nx);
const p2 = ["get", ...Nx];
new Set(p2);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ka() {
    return Ka = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ka.apply(this, arguments)
}
const m2 = S.createContext(null)
  , g2 = S.createContext(null)
  , Rx = S.createContext(null)
  , Rl = S.createContext(null)
  , Ml = S.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Mx = S.createContext(null);
function Mf() {
    return S.useContext(Rl) != null
}
function jx() {
    return Mf() || nt(!1),
    S.useContext(Rl).location
}
function y2(e, t) {
    return v2(e, t)
}
function v2(e, t, n, r) {
    Mf() || nt(!1);
    let {navigator: o} = S.useContext(Rx)
      , {matches: i} = S.useContext(Ml)
      , s = i[i.length - 1]
      , a = s ? s.params : {};
    s && s.pathname;
    let l = s ? s.pathnameBase : "/";
    s && s.route;
    let u = jx(), c;
    if (t) {
        var d;
        let w = typeof t == "string" ? Nl(t) : t;
        l === "/" || (d = w.pathname) != null && d.startsWith(l) || nt(!1),
        c = w
    } else
        c = u;
    let f = c.pathname || "/"
      , h = f;
    if (l !== "/") {
        let w = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let x = Zk(e, {
        pathname: h
    })
      , g = C2(x && x.map(w => Object.assign({}, w, {
        params: Object.assign({}, a, w.params),
        pathname: Co([l, o.encodeLocation ? o.encodeLocation(w.pathname).pathname : w.pathname]),
        pathnameBase: w.pathnameBase === "/" ? l : Co([l, o.encodeLocation ? o.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), i, n, r);
    return t && g ? S.createElement(Rl.Provider, {
        value: {
            location: Ka({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: Hn.Pop
        }
    }, g) : g
}
function x2() {
    let e = k2()
      , t = h2(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , o = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return S.createElement(S.Fragment, null, S.createElement("h2", null, "Unexpected Application Error!"), S.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? S.createElement("pre", {
        style: o
    }, n) : null, null)
}
const w2 = S.createElement(x2, null);
class S2 extends S.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? S.createElement(Ml.Provider, {
            value: this.props.routeContext
        }, S.createElement(Mx.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function b2(e) {
    let {routeContext: t, match: n, children: r} = e
      , o = S.useContext(m2);
    return o && o.static && o.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(Ml.Provider, {
        value: t
    }, r)
}
function C2(e, t, n, r) {
    var o;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let s = e
      , a = (o = n) == null ? void 0 : o.errors;
    if (a != null) {
        let c = s.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || nt(!1),
        s = s.slice(0, Math.min(s.length, c + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < s.length; c++) {
            let d = s[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c),
            d.route.id) {
                let {loaderData: f, errors: h} = n
                  , x = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || x) {
                    l = !0,
                    u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight( (c, d, f) => {
        let h, x = !1, g = null, w = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0,
        g = d.route.errorElement || w2,
        l && (u < 0 && f === 0 ? (x = !0,
        w = null) : u === f && (x = !0,
        w = d.route.hydrateFallbackElement || null)));
        let m = t.concat(s.slice(0, f + 1))
          , p = () => {
            let y;
            return h ? y = g : x ? y = w : d.route.Component ? y = S.createElement(d.route.Component, null) : d.route.element ? y = d.route.element : y = c,
            S.createElement(b2, {
                match: d,
                routeContext: {
                    outlet: c,
                    matches: m,
                    isDataRoute: n != null
                },
                children: y
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? S.createElement(S2, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: h,
            children: p(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : p()
    }
    , null)
}
var Gc = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(Gc || {});
function E2(e) {
    let t = S.useContext(g2);
    return t || nt(!1),
    t
}
function T2(e) {
    let t = S.useContext(Ml);
    return t || nt(!1),
    t
}
function P2(e) {
    let t = T2()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || nt(!1),
    n.route.id
}
function k2() {
    var e;
    let t = S.useContext(Mx)
      , n = E2(Gc.UseRouteError)
      , r = P2(Gc.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function A2(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function Qc(e) {
    nt(!1)
}
function N2(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: o=Hn.Pop, navigator: i, static: s=!1, future: a} = e;
    Mf() && nt(!1);
    let l = t.replace(/^\/*/, "/")
      , u = S.useMemo( () => ({
        basename: l,
        navigator: i,
        static: s,
        future: Ka({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, i, s]);
    typeof r == "string" && (r = Nl(r));
    let {pathname: c="/", search: d="", hash: f="", state: h=null, key: x="default"} = r
      , g = S.useMemo( () => {
        let w = Ax(c, l);
        return w == null ? null : {
            location: {
                pathname: w,
                search: d,
                hash: f,
                state: h,
                key: x
            },
            navigationType: o
        }
    }
    , [l, c, d, f, h, x, o]);
    return g == null ? null : S.createElement(Rx.Provider, {
        value: u
    }, S.createElement(Rl.Provider, {
        children: n,
        value: g
    }))
}
function R2(e) {
    let {children: t, location: n} = e;
    return y2(Yc(t), n)
}
new Promise( () => {}
);
function Yc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return S.Children.forEach(e, (r, o) => {
        if (!S.isValidElement(r))
            return;
        let i = [...t, o];
        if (r.type === S.Fragment) {
            n.push.apply(n, Yc(r.props.children, i));
            return
        }
        r.type !== Qc && nt(!1),
        !r.props.index || !r.props.children || nt(!1);
        let s = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (s.children = Yc(r.props.children, i)),
        n.push(s)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const M2 = "6";
try {
    window.__reactRouterVersion = M2
} catch {}
const j2 = "startTransition"
  , lm = Ed[j2];
function D2(e) {
    let {basename: t, children: n, future: r, window: o} = e
      , i = S.useRef();
    i.current == null && (i.current = Yk({
        window: o,
        v5Compat: !0
    }));
    let s = i.current
      , [a,l] = S.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = r || {}
      , c = S.useCallback(d => {
        u && lm ? lm( () => l(d)) : l(d)
    }
    , [l, u]);
    return S.useLayoutEffect( () => s.listen(c), [s, c]),
    S.useEffect( () => A2(r), [r]),
    S.createElement(N2, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: s,
        future: r
    })
}
var um;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(um || (um = {}));
var cm;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(cm || (cm = {}));
const L2 = P0("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , tr = S.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...o}, i) => {
    const s = r ? AC : "button";
    return v.jsx(s, {
        className: ht(L2({
            variant: t,
            size: n,
            className: e
        })),
        ref: i,
        ...o
    })
}
);
tr.displayName = "Button";
const O2 = () => {
    const [e,t] = S.useState(!1)
      , n = [{
        label: "How It Works",
        href: "#how-it-works"
    }, {
        label: "Price Tracking",
        href: "#price-tracking"
    }, {
        label: "Fees",
        href: "#fees"
    }, {
        label: "FAQ",
        href: "#faq"
    }, {
        label: "For Wholesalers",
        href: "#wholesalers"
    }];
    return v.jsxs("nav", {
        className: "fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/90 backdrop-blur-md",
        children: [v.jsxs("div", {
            className: "container-narrow flex h-16 items-center justify-between px-4",
            children: [v.jsxs("a", {
                href: "#",
                className: "font-display text-xl font-bold text-foreground",
                children: ["Affiliate", v.jsx("span", {
                    className: "text-accent",
                    children: "Warehouse"
                })]
            }), v.jsxs("div", {
                className: "hidden items-center gap-6 md:flex",
                children: [n.map(r => v.jsx("a", {
                    href: r.href,
                    className: "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                    children: r.label
                }, r.href)), v.jsx(tr, {
                    asChild: !0,
                    className: "bg-accent text-accent-foreground hover:bg-amber-dark",
                    children: v.jsx("a", {
                        href: "#apply",
                        children: "Apply Now"
                    })
                })]
            }), v.jsx("button", {
                className: "md:hidden text-foreground",
                onClick: () => t(!e),
                "aria-label": "Toggle menu",
                children: e ? v.jsx(j0, {
                    size: 24
                }) : v.jsx(AE, {
                    size: 24
                })
            })]
        }), e && v.jsxs("div", {
            className: "border-t border-border bg-card px-4 pb-4 md:hidden",
            children: [n.map(r => v.jsx("a", {
                href: r.href,
                onClick: () => t(!1),
                className: "block py-3 text-sm font-medium text-muted-foreground",
                children: r.label
            }, r.href)), v.jsx(tr, {
                asChild: !0,
                className: "mt-2 w-full bg-accent text-accent-foreground hover:bg-amber-dark",
                children: v.jsx("a", {
                    href: "#apply",
                    onClick: () => t(!1),
                    children: "Apply Now"
                })
            })]
        })]
    })
}
  , Dx = S.createContext({});
function I2(e) {
    const t = S.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const Lx = typeof window < "u"
  , _2 = Lx ? S.useLayoutEffect : S.useEffect
  , jf = S.createContext(null);
function Df(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Ga(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const rn = (e, t, n) => n > t ? t : n < e ? e : n;
let jl = () => {}
  , $o = () => {}
;
const wn = {}
  , Ox = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Ix(e) {
    return typeof e == "object" && e !== null
}
const _x = e => /^0[^.\s]+$/u.test(e);
function Vx(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const St = e => e
  , V2 = (e, t) => n => t(e(n))
  , ps = (...e) => e.reduce(V2)
  , Ji = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
;
class Lf {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Df(this.subscriptions, t),
        () => Ga(this.subscriptions, t)
    }
    notify(t, n, r) {
        const o = this.subscriptions.length;
        if (o)
            if (o === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < o; i++) {
                    const s = this.subscriptions[i];
                    s && s(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const bt = e => e * 1e3
  , xt = e => e / 1e3;
function Fx(e, t) {
    return t ? e * (1e3 / t) : 0
}
const zx = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , F2 = 1e-7
  , z2 = 12;
function B2(e, t, n, r, o) {
    let i, s, a = 0;
    do
        s = t + (n - t) / 2,
        i = zx(s, r, o) - e,
        i > 0 ? n = s : t = s;
    while (Math.abs(i) > F2 && ++a < z2);
    return s
}
function ms(e, t, n, r) {
    if (e === t && n === r)
        return St;
    const o = i => B2(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : zx(o(i), t, r)
}
const Bx = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , $x = e => t => 1 - e(1 - t)
  , Ux = ms(.33, 1.53, .69, .99)
  , Of = $x(Ux)
  , Wx = Bx(Of)
  , Hx = e => (e *= 2) < 1 ? .5 * Of(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , If = e => 1 - Math.sin(Math.acos(e))
  , Kx = $x(If)
  , Gx = Bx(If)
  , $2 = ms(.42, 0, 1, 1)
  , U2 = ms(0, 0, .58, 1)
  , Qx = ms(.42, 0, .58, 1)
  , W2 = e => Array.isArray(e) && typeof e[0] != "number"
  , Yx = e => Array.isArray(e) && typeof e[0] == "number"
  , dm = {
    linear: St,
    easeIn: $2,
    easeInOut: Qx,
    easeOut: U2,
    circIn: If,
    circInOut: Gx,
    circOut: Kx,
    backIn: Of,
    backInOut: Wx,
    backOut: Ux,
    anticipate: Hx
}
  , H2 = e => typeof e == "string"
  , fm = e => {
    if (Yx(e)) {
        $o(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
        const [t,n,r,o] = e;
        return ms(t, n, r, o)
    } else if (H2(e))
        return $o(dm[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"),
        dm[e];
    return e
}
  , Ws = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"]
  , hm = {
    value: null,
    addProjectionMetrics: null
};
function K2(e, t) {
    let n = new Set
      , r = new Set
      , o = !1
      , i = !1;
    const s = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , l = 0;
    function u(d) {
        s.has(d) && (c.schedule(d),
        e()),
        l++,
        d(a)
    }
    const c = {
        schedule: (d, f=!1, h=!1) => {
            const g = h && o ? n : r;
            return f && s.add(d),
            g.has(d) || g.add(d),
            d
        }
        ,
        cancel: d => {
            r.delete(d),
            s.delete(d)
        }
        ,
        process: d => {
            if (a = d,
            o) {
                i = !0;
                return
            }
            o = !0,
            [n,r] = [r, n],
            n.forEach(u),
            t && hm.value && hm.value.frameloop[t].push(l),
            l = 0,
            n.clear(),
            o = !1,
            i && (i = !1,
            c.process(d))
        }
    };
    return c
}
const G2 = 40;
function qx(e, t) {
    let n = !1
      , r = !0;
    const o = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , i = () => n = !0
      , s = Ws.reduce( (y, b) => (y[b] = K2(i, t ? b : void 0),
    y), {})
      , {setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: h, postRender: x} = s
      , g = () => {
        const y = wn.useManualTiming ? o.timestamp : performance.now();
        n = !1,
        wn.useManualTiming || (o.delta = r ? 1e3 / 60 : Math.max(Math.min(y - o.timestamp, G2), 1)),
        o.timestamp = y,
        o.isProcessing = !0,
        a.process(o),
        l.process(o),
        u.process(o),
        c.process(o),
        d.process(o),
        f.process(o),
        h.process(o),
        x.process(o),
        o.isProcessing = !1,
        n && t && (r = !1,
        e(g))
    }
      , w = () => {
        n = !0,
        r = !0,
        o.isProcessing || e(g)
    }
    ;
    return {
        schedule: Ws.reduce( (y, b) => {
            const C = s[b];
            return y[b] = (E, T=!1, P=!1) => (n || w(),
            C.schedule(E, T, P)),
            y
        }
        , {}),
        cancel: y => {
            for (let b = 0; b < Ws.length; b++)
                s[Ws[b]].cancel(y)
        }
        ,
        state: o,
        steps: s
    }
}
const {schedule: oe, cancel: ur, state: Re, steps: Cu} = qx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let la;
function Q2() {
    la = void 0
}
const He = {
    now: () => (la === void 0 && He.set(Re.isProcessing || wn.useManualTiming ? Re.timestamp : performance.now()),
    la),
    set: e => {
        la = e,
        queueMicrotask(Q2)
    }
}
  , Xx = e => t => typeof t == "string" && t.startsWith(e)
  , Zx = Xx("--")
  , Y2 = Xx("var(--")
  , _f = e => Y2(e) ? q2.test(e.split("/*")[0].trim()) : !1
  , q2 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function pm(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const Xo = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , es = {
    ...Xo,
    transform: e => rn(0, 1, e)
}
  , Hs = {
    ...Xo,
    default: 1
}
  , Ai = e => Math.round(e * 1e5) / 1e5
  , Vf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function X2(e) {
    return e == null
}
const Z2 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Ff = (e, t) => n => !!(typeof n == "string" && Z2.test(n) && n.startsWith(e) || t && !X2(n) && Object.prototype.hasOwnProperty.call(n, t))
  , Jx = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [o,i,s,a] = r.match(Vf);
    return {
        [e]: parseFloat(o),
        [t]: parseFloat(i),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , J2 = e => rn(0, 255, e)
  , Eu = {
    ...Xo,
    transform: e => Math.round(J2(e))
}
  , Er = {
    test: Ff("rgb", "red"),
    parse: Jx("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + Eu.transform(e) + ", " + Eu.transform(t) + ", " + Eu.transform(n) + ", " + Ai(es.transform(r)) + ")"
};
function eA(e) {
    let t = ""
      , n = ""
      , r = ""
      , o = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    o = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    o = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    o += o),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: o ? parseInt(o, 16) / 255 : 1
    }
}
const qc = {
    test: Ff("#"),
    parse: eA,
    transform: Er.transform
}
  , gs = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , jn = gs("deg")
  , en = gs("%")
  , V = gs("px")
  , tA = gs("vh")
  , nA = gs("vw")
  , mm = {
    ...en,
    parse: e => en.parse(e) / 100,
    transform: e => en.transform(e * 100)
}
  , uo = {
    test: Ff("hsl", "hue"),
    parse: Jx("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + en.transform(Ai(t)) + ", " + en.transform(Ai(n)) + ", " + Ai(es.transform(r)) + ")"
}
  , Se = {
    test: e => Er.test(e) || qc.test(e) || uo.test(e),
    parse: e => Er.test(e) ? Er.parse(e) : uo.test(e) ? uo.parse(e) : qc.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Er.transform(e) : uo.transform(e),
    getAnimatableNone: e => {
        const t = Se.parse(e);
        return t.alpha = 0,
        Se.transform(t)
    }
}
  , rA = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function oA(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(Vf)) == null ? void 0 : t.length) || 0) + (((n = e.match(rA)) == null ? void 0 : n.length) || 0) > 0
}
const ew = "number"
  , tw = "color"
  , iA = "var"
  , sA = "var("
  , gm = "${}"
  , aA = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ts(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , o = [];
    let i = 0;
    const a = t.replace(aA, l => (Se.test(l) ? (r.color.push(i),
    o.push(tw),
    n.push(Se.parse(l))) : l.startsWith(sA) ? (r.var.push(i),
    o.push(iA),
    n.push(l)) : (r.number.push(i),
    o.push(ew),
    n.push(parseFloat(l))),
    ++i,
    gm)).split(gm);
    return {
        values: n,
        split: a,
        indexes: r,
        types: o
    }
}
function nw(e) {
    return ts(e).values
}
function rw(e) {
    const {split: t, types: n} = ts(e)
      , r = t.length;
    return o => {
        let i = "";
        for (let s = 0; s < r; s++)
            if (i += t[s],
            o[s] !== void 0) {
                const a = n[s];
                a === ew ? i += Ai(o[s]) : a === tw ? i += Se.transform(o[s]) : i += o[s]
            }
        return i
    }
}
const lA = e => typeof e == "number" ? 0 : Se.test(e) ? Se.getAnimatableNone(e) : e;
function uA(e) {
    const t = nw(e);
    return rw(e)(t.map(lA))
}
const zt = {
    test: oA,
    parse: nw,
    createTransformer: rw,
    getAnimatableNone: uA
};
function Tu(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function cA({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let o = 0
      , i = 0
      , s = 0;
    if (!t)
        o = i = s = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        o = Tu(l, a, e + 1 / 3),
        i = Tu(l, a, e),
        s = Tu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(o * 255),
        green: Math.round(i * 255),
        blue: Math.round(s * 255),
        alpha: r
    }
}
function Qa(e, t) {
    return n => n > 0 ? t : e
}
const fe = (e, t, n) => e + (t - e) * n
  , Pu = (e, t, n) => {
    const r = e * e
      , o = n * (t * t - r) + r;
    return o < 0 ? 0 : Math.sqrt(o)
}
  , dA = [qc, Er, uo]
  , fA = e => dA.find(t => t.test(e));
function ym(e) {
    const t = fA(e);
    if (jl(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"),
    !t)
        return !1;
    let n = t.parse(e);
    return t === uo && (n = cA(n)),
    n
}
const vm = (e, t) => {
    const n = ym(e)
      , r = ym(t);
    if (!n || !r)
        return Qa(e, t);
    const o = {
        ...n
    };
    return i => (o.red = Pu(n.red, r.red, i),
    o.green = Pu(n.green, r.green, i),
    o.blue = Pu(n.blue, r.blue, i),
    o.alpha = fe(n.alpha, r.alpha, i),
    Er.transform(o))
}
  , Xc = new Set(["none", "hidden"]);
function hA(e, t) {
    return Xc.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function pA(e, t) {
    return n => fe(e, t, n)
}
function zf(e) {
    return typeof e == "number" ? pA : typeof e == "string" ? _f(e) ? Qa : Se.test(e) ? vm : yA : Array.isArray(e) ? ow : typeof e == "object" ? Se.test(e) ? vm : mA : Qa
}
function ow(e, t) {
    const n = [...e]
      , r = n.length
      , o = e.map( (i, s) => zf(i)(i, t[s]));
    return i => {
        for (let s = 0; s < r; s++)
            n[s] = o[s](i);
        return n
    }
}
function mA(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const o in n)
        e[o] !== void 0 && t[o] !== void 0 && (r[o] = zf(e[o])(e[o], t[o]));
    return o => {
        for (const i in r)
            n[i] = r[i](o);
        return n
    }
}
function gA(e, t) {
    const n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let o = 0; o < t.values.length; o++) {
        const i = t.types[o]
          , s = e.indexes[i][r[i]]
          , a = e.values[s] ?? 0;
        n[o] = a,
        r[i]++
    }
    return n
}
const yA = (e, t) => {
    const n = zt.createTransformer(t)
      , r = ts(e)
      , o = ts(t);
    return r.indexes.var.length === o.indexes.var.length && r.indexes.color.length === o.indexes.color.length && r.indexes.number.length >= o.indexes.number.length ? Xc.has(e) && !o.values.length || Xc.has(t) && !r.values.length ? hA(e, t) : ps(ow(gA(r, o), o.values), n) : (jl(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"),
    Qa(e, t))
}
;
function iw(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? fe(e, t, n) : zf(e)(e, t)
}
const vA = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: (n=!0) => oe.update(t, n),
        stop: () => ur(t),
        now: () => Re.isProcessing ? Re.timestamp : He.now()
    }
}
  , sw = (e, t, n=10) => {
    let r = "";
    const o = Math.max(Math.round(t / n), 2);
    for (let i = 0; i < o; i++)
        r += Math.round(e(i / (o - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Ya = 2e4;
function Bf(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Ya; )
        t += n,
        r = e.next(t);
    return t >= Ya ? 1 / 0 : t
}
function xA(e, t=100, n) {
    const r = n({
        ...e,
        keyframes: [0, t]
    })
      , o = Math.min(Bf(r), Ya);
    return {
        type: "keyframes",
        ease: i => r.next(o * i).value / t,
        duration: xt(o)
    }
}
const wA = 5;
function aw(e, t, n) {
    const r = Math.max(t - wA, 0);
    return Fx(n - e(r), t - r)
}
const ce = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , ku = .001;
function SA({duration: e=ce.duration, bounce: t=ce.bounce, velocity: n=ce.velocity, mass: r=ce.mass}) {
    let o, i;
    jl(e <= bt(ce.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let s = 1 - t;
    s = rn(ce.minDamping, ce.maxDamping, s),
    e = rn(ce.minDuration, ce.maxDuration, xt(e)),
    s < 1 ? (o = u => {
        const c = u * s
          , d = c * e
          , f = c - n
          , h = Zc(u, s)
          , x = Math.exp(-d);
        return ku - f / h * x
    }
    ,
    i = u => {
        const d = u * s * e
          , f = d * n + n
          , h = Math.pow(s, 2) * Math.pow(u, 2) * e
          , x = Math.exp(-d)
          , g = Zc(Math.pow(u, 2), s);
        return (-o(u) + ku > 0 ? -1 : 1) * ((f - h) * x) / g
    }
    ) : (o = u => {
        const c = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -ku + c * d
    }
    ,
    i = u => {
        const c = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return c * d
    }
    );
    const a = 5 / e
      , l = CA(o, i, a);
    if (e = bt(e),
    isNaN(l))
        return {
            stiffness: ce.stiffness,
            damping: ce.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: s * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const bA = 12;
function CA(e, t, n) {
    let r = n;
    for (let o = 1; o < bA; o++)
        r = r - e(r) / t(r);
    return r
}
function Zc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const EA = ["duration", "bounce"]
  , TA = ["stiffness", "damping", "mass"];
function xm(e, t) {
    return t.some(n => e[n] !== void 0)
}
function PA(e) {
    let t = {
        velocity: ce.velocity,
        stiffness: ce.stiffness,
        damping: ce.damping,
        mass: ce.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!xm(e, TA) && xm(e, EA))
        if (t.velocity = 0,
        e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , o = r * r
              , i = 2 * rn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(o);
            t = {
                ...t,
                mass: ce.mass,
                stiffness: o,
                damping: i
            }
        } else {
            const n = SA({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: ce.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function qa(e=ce.visualDuration, t=ce.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: o} = n;
    const i = n.keyframes[0]
      , s = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: i
    }
      , {stiffness: l, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: h} = PA({
        ...n,
        velocity: -xt(n.velocity || 0)
    })
      , x = f || 0
      , g = u / (2 * Math.sqrt(l * c))
      , w = s - i
      , m = xt(Math.sqrt(l / c))
      , p = Math.abs(w) < 5;
    r || (r = p ? ce.restSpeed.granular : ce.restSpeed.default),
    o || (o = p ? ce.restDelta.granular : ce.restDelta.default);
    let y;
    if (g < 1) {
        const C = Zc(m, g);
        y = E => {
            const T = Math.exp(-g * m * E);
            return s - T * ((x + g * m * w) / C * Math.sin(C * E) + w * Math.cos(C * E))
        }
    } else if (g === 1)
        y = C => s - Math.exp(-m * C) * (w + (x + m * w) * C);
    else {
        const C = m * Math.sqrt(g * g - 1);
        y = E => {
            const T = Math.exp(-g * m * E)
              , P = Math.min(C * E, 300);
            return s - T * ((x + g * m * w) * Math.sinh(P) + C * w * Math.cosh(P)) / C
        }
    }
    const b = {
        calculatedDuration: h && d || null,
        next: C => {
            const E = y(C);
            if (h)
                a.done = C >= d;
            else {
                let T = C === 0 ? x : 0;
                g < 1 && (T = C === 0 ? bt(x) : aw(y, C, E));
                const P = Math.abs(T) <= r
                  , M = Math.abs(s - E) <= o;
                a.done = P && M
            }
            return a.value = a.done ? s : E,
            a
        }
        ,
        toString: () => {
            const C = Math.min(Bf(b), Ya)
              , E = sw(T => b.next(C * T).value, C, 30);
            return C + "ms " + E
        }
        ,
        toTransition: () => {}
    };
    return b
}
qa.applyToOptions = e => {
    const t = xA(e, 100, qa);
    return e.ease = t.ease,
    e.duration = bt(t.duration),
    e.type = "keyframes",
    e
}
;
function Jc({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: o=10, bounceStiffness: i=500, modifyTarget: s, min: a, max: l, restDelta: u=.5, restSpeed: c}) {
    const d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , h = P => a !== void 0 && P < a || l !== void 0 && P > l
      , x = P => a === void 0 ? l : l === void 0 || Math.abs(a - P) < Math.abs(l - P) ? a : l;
    let g = n * t;
    const w = d + g
      , m = s === void 0 ? w : s(w);
    m !== w && (g = m - d);
    const p = P => -g * Math.exp(-P / r)
      , y = P => m + p(P)
      , b = P => {
        const M = p(P)
          , j = y(P);
        f.done = Math.abs(M) <= u,
        f.value = f.done ? m : j
    }
    ;
    let C, E;
    const T = P => {
        h(f.value) && (C = P,
        E = qa({
            keyframes: [f.value, x(f.value)],
            velocity: aw(y, P, f.value),
            damping: o,
            stiffness: i,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return T(0),
    {
        calculatedDuration: null,
        next: P => {
            let M = !1;
            return !E && C === void 0 && (M = !0,
            b(P),
            T(P)),
            C !== void 0 && P >= C ? E.next(P - C) : (!M && b(P),
            f)
        }
    }
}
function kA(e, t, n) {
    const r = []
      , o = n || wn.mix || iw
      , i = e.length - 1;
    for (let s = 0; s < i; s++) {
        let a = o(e[s], e[s + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[s] || St : t;
            a = ps(l, a)
        }
        r.push(a)
    }
    return r
}
function AA(e, t, {clamp: n=!0, ease: r, mixer: o}={}) {
    const i = e.length;
    if ($o(i === t.length, "Both input and output ranges must be the same length", "range-length"),
    i === 1)
        return () => t[0];
    if (i === 2 && t[0] === t[1])
        return () => t[1];
    const s = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = kA(t, r, o)
      , l = a.length
      , u = c => {
        if (s && c < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(c < e[d + 1]); d++)
                ;
        const f = Ji(e[d], e[d + 1], c);
        return a[d](f)
    }
    ;
    return n ? c => u(rn(e[0], e[i - 1], c)) : u
}
function NA(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const o = Ji(0, t, r);
        e.push(fe(n, 1, o))
    }
}
function RA(e) {
    const t = [0];
    return NA(t, e.length - 1),
    t
}
function MA(e, t) {
    return e.map(n => n * t)
}
function jA(e, t) {
    return e.map( () => t || Qx).splice(0, e.length - 1)
}
function Ni({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const o = W2(r) ? r.map(fm) : fm(r)
      , i = {
        done: !1,
        value: t[0]
    }
      , s = MA(n && n.length === t.length ? n : RA(t), e)
      , a = AA(s, t, {
        ease: Array.isArray(o) ? o : jA(t, o)
    });
    return {
        calculatedDuration: e,
        next: l => (i.value = a(l),
        i.done = l >= e,
        i)
    }
}
const DA = e => e !== null;
function $f(e, {repeat: t, repeatType: n="loop"}, r, o=1) {
    const i = e.filter(DA)
      , a = o < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
const LA = {
    decay: Jc,
    inertia: Jc,
    tween: Ni,
    keyframes: Ni,
    spring: qa
};
function lw(e) {
    typeof e.type == "string" && (e.type = LA[e.type])
}
class Uf {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const OA = e => e / 100;
class Wf extends Uf {
    constructor(t) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            var r, o;
            const {motionValue: n} = this.options;
            n && n.updatedAt !== He.now() && this.tick(He.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            (o = (r = this.options).onStop) == null || o.call(r))
        }
        ,
        this.options = t,
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: t} = this;
        lw(t);
        const {type: n=Ni, repeat: r=0, repeatDelay: o=0, repeatType: i, velocity: s=0} = t;
        let {keyframes: a} = t;
        const l = n || Ni;
        l !== Ni && typeof a[0] != "number" && (this.mixKeyframes = ps(OA, iw(a[0], a[1])),
        a = [0, 100]);
        const u = l({
            ...t,
            keyframes: a
        });
        i === "mirror" && (this.mirroredGenerator = l({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -s
        })),
        u.calculatedDuration === null && (u.calculatedDuration = Bf(u));
        const {calculatedDuration: c} = u;
        this.calculatedDuration = c,
        this.resolvedDuration = c + o,
        this.totalDuration = this.resolvedDuration * (r + 1) - o,
        this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n=!1) {
        const {generator: r, totalDuration: o, mixKeyframes: i, mirroredGenerator: s, resolvedDuration: a, calculatedDuration: l} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: u=0, keyframes: c, repeat: d, repeatType: f, repeatDelay: h, type: x, onUpdate: g, finalKeyframe: w} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - o / this.speed, this.startTime)),
        n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1)
          , p = this.playbackSpeed >= 0 ? m < 0 : m > o;
        this.currentTime = Math.max(m, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = o);
        let y = this.currentTime
          , b = r;
        if (d) {
            const P = Math.min(this.currentTime, o) / a;
            let M = Math.floor(P)
              , j = P % 1;
            !j && P >= 1 && (j = 1),
            j === 1 && M--,
            M = Math.min(M, d + 1),
            !!(M % 2) && (f === "reverse" ? (j = 1 - j,
            h && (j -= h / a)) : f === "mirror" && (b = s)),
            y = rn(0, 1, j) * a
        }
        const C = p ? {
            done: !1,
            value: c[0]
        } : b.next(y);
        i && (C.value = i(C.value));
        let {done: E} = C;
        !p && l !== null && (E = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
        const T = this.holdTime === null && (this.state === "finished" || this.state === "running" && E);
        return T && x !== Jc && (C.value = $f(c, this.options, w, this.speed)),
        g && g(C.value),
        T && this.finish(),
        C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return xt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + xt(t)
    }
    get time() {
        return xt(this.currentTime)
    }
    set time(t) {
        var n;
        t = bt(t),
        this.currentTime = t,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        (n = this.driver) == null || n.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        this.updateTime(He.now());
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t,
        n && (this.time = xt(this.currentTime))
    }
    play() {
        var o, i;
        if (this.isStopped)
            return;
        const {driver: t=vA, startTime: n} = this.options;
        this.driver || (this.driver = t(s => this.tick(s))),
        (i = (o = this.options).onPlay) == null || i.call(o);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime(He.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
    }
}
function IA(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
const Tr = e => e * 180 / Math.PI
  , ed = e => {
    const t = Tr(Math.atan2(e[1], e[0]));
    return td(t)
}
  , _A = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: ed,
    rotateZ: ed,
    skewX: e => Tr(Math.atan(e[1])),
    skewY: e => Tr(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , td = e => (e = e % 360,
e < 0 && (e += 360),
e)
  , wm = ed
  , Sm = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , bm = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , VA = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Sm,
    scaleY: bm,
    scale: e => (Sm(e) + bm(e)) / 2,
    rotateX: e => td(Tr(Math.atan2(e[6], e[5]))),
    rotateY: e => td(Tr(Math.atan2(-e[2], e[0]))),
    rotateZ: wm,
    rotate: wm,
    skewX: e => Tr(Math.atan(e[4])),
    skewY: e => Tr(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function nd(e) {
    return e.includes("scale") ? 1 : 0
}
function rd(e, t) {
    if (!e || e === "none")
        return nd(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, o;
    if (n)
        r = VA,
        o = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = _A,
        o = a
    }
    if (!o)
        return nd(t);
    const i = r[t]
      , s = o[1].split(",").map(zA);
    return typeof i == "function" ? i(s) : s[i]
}
const FA = (e, t) => {
    const {transform: n="none"} = getComputedStyle(e);
    return rd(n, t)
}
;
function zA(e) {
    return parseFloat(e.trim())
}
const Zo = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , Jo = new Set(Zo)
  , Cm = e => e === Xo || e === V
  , BA = new Set(["x", "y", "z"])
  , $A = Zo.filter(e => !BA.has(e));
function UA(e) {
    const t = [];
    return $A.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Kn = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => rd(t, "x"),
    y: (e, {transform: t}) => rd(t, "y")
};
Kn.translateX = Kn.x;
Kn.translateY = Kn.y;
const Lr = new Set;
let od = !1
  , id = !1
  , sd = !1;
function uw() {
    if (id) {
        const e = Array.from(Lr).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const o = UA(r);
            o.length && (n.set(r, o),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const o = n.get(r);
            o && o.forEach( ([i,s]) => {
                var a;
                (a = r.getValue(i)) == null || a.set(s)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    id = !1,
    od = !1,
    Lr.forEach(e => e.complete(sd)),
    Lr.clear()
}
function cw() {
    Lr.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (id = !0)
    }
    )
}
function WA() {
    sd = !0,
    cw(),
    uw(),
    sd = !1
}
class Hf {
    constructor(t, n, r, o, i, s=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = o,
        this.element = i,
        this.isAsync = s
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (Lr.add(this),
        od || (od = !0,
        oe.read(cw),
        oe.resolveKeyframes(uw))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: o} = this;
        if (t[0] === null) {
            const i = o == null ? void 0 : o.get()
              , s = t[t.length - 1];
            if (i !== void 0)
                t[0] = i;
            else if (r && n) {
                const a = r.readValue(n, s);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = s),
            o && i === void 0 && o.set(t[0])
        }
        IA(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        Lr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Lr.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const HA = e => e.startsWith("--");
function KA(e, t, n) {
    HA(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const GA = {};
function dw(e, t) {
    const n = Vx(e);
    return () => GA[t] ?? n()
}
const QA = dw( () => window.ScrollTimeline !== void 0, "scrollTimeline")
  , fw = dw( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , yi = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , Em = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: yi([0, .65, .55, 1]),
    circOut: yi([.55, 0, 1, .45]),
    backIn: yi([.31, .01, .66, -.59]),
    backOut: yi([.33, 1.53, .69, .99])
};
function hw(e, t) {
    if (e)
        return typeof e == "function" ? fw() ? sw(e, t) : "ease-out" : Yx(e) ? yi(e) : Array.isArray(e) ? e.map(n => hw(n, t) || Em.easeOut) : Em[e]
}
function YA(e, t, n, {delay: r=0, duration: o=300, repeat: i=0, repeatType: s="loop", ease: a="easeOut", times: l}={}, u=void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = hw(a, o);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: o,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: i + 1,
        direction: s === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u),
    e.animate(c, f)
}
function pw(e) {
    return typeof e == "function" && "applyToOptions"in e
}
function qA({type: e, ...t}) {
    return pw(e) && fw() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300),
    t.ease ?? (t.ease = "easeOut"),
    t)
}
class mw extends Uf {
    constructor(t) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !t)
            return;
        const {element: n, name: r, keyframes: o, pseudoElement: i, allowFlatten: s=!1, finalKeyframe: a, onComplete: l} = t;
        this.isPseudoElement = !!i,
        this.allowFlatten = s,
        this.options = t,
        $o(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = qA(t);
        this.animation = YA(n, r, o, u, i),
        u.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !i) {
                const c = $f(o, this.options, a, this.speed);
                this.updateMotionValue ? this.updateMotionValue(c) : KA(n, r, c),
                this.animation.cancel()
            }
            l == null || l(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: t} = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, o;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((o = (r = this.animation).commitStyles) == null || o.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return xt(Number(t))
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + xt(t)
    }
    get time() {
        return xt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = bt(t)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null),
        this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({timeline: t, observe: n}) {
        var r;
        return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({
            easing: "linear"
        })),
        this.animation.onfinish = null,
        t && QA() ? (this.animation.timeline = t,
        St) : n(this)
    }
}
const gw = {
    anticipate: Hx,
    backInOut: Wx,
    circInOut: Gx
};
function XA(e) {
    return e in gw
}
function ZA(e) {
    typeof e.ease == "string" && XA(e.ease) && (e.ease = gw[e.ease])
}
const Au = 10;
class JA extends mw {
    constructor(t) {
        ZA(t),
        lw(t),
        super(t),
        t.startTime !== void 0 && (this.startTime = t.startTime),
        this.options = t
    }
    updateMotionValue(t) {
        const {motionValue: n, onUpdate: r, onComplete: o, element: i, ...s} = this.options;
        if (!n)
            return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Wf({
            ...s,
            autoplay: !1
        })
          , l = Math.max(Au, He.now() - this.startTime)
          , u = rn(0, Au, l - Au);
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, a.sample(l).value, u),
        a.stop()
    }
}
const Tm = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (zt.test(e) || e === "0") && !e.startsWith("url("));
function eN(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function tN(e, t, n, r) {
    const o = e[0];
    if (o === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const i = e[e.length - 1]
      , s = Tm(o, t)
      , a = Tm(i, t);
    return jl(s === a, `You are trying to animate ${t} from "${o}" to "${i}". "${s ? i : o}" is not an animatable value.`, "value-not-animatable"),
    !s || !a ? !1 : eN(e) || (n === "spring" || pw(n)) && r
}
function ad(e) {
    e.duration = 0,
    e.type = "keyframes"
}
const nN = new Set(["opacity", "clipPath", "filter", "transform"])
  , rN = Vx( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function oN(e) {
    var c;
    const {motionValue: t, name: n, repeatDelay: r, repeatType: o, damping: i, type: s} = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current)instanceof HTMLElement))
        return !1;
    const {onUpdate: l, transformTemplate: u} = t.owner.getProps();
    return rN() && n && nN.has(n) && (n !== "transform" || !u) && !l && !r && o !== "mirror" && i !== 0 && s !== "inertia"
}
const iN = 40;
class sN extends Uf {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: o=0, repeatDelay: i=0, repeatType: s="loop", keyframes: a, name: l, motionValue: u, element: c, ...d}) {
        var x;
        super(),
        this.stop = () => {
            var g, w;
            this._animation && (this._animation.stop(),
            (g = this.stopTimeline) == null || g.call(this)),
            (w = this.keyframeResolver) == null || w.cancel()
        }
        ,
        this.createdAt = He.now();
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: o,
            repeatDelay: i,
            repeatType: s,
            name: l,
            motionValue: u,
            element: c,
            ...d
        }
          , h = (c == null ? void 0 : c.KeyframeResolver) || Hf;
        this.keyframeResolver = new h(a, (g, w, m) => this.onKeyframesResolved(g, w, f, !m),l,u,c),
        (x = this.keyframeResolver) == null || x.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, o) {
        var w, m;
        this.keyframeResolver = void 0;
        const {name: i, type: s, velocity: a, delay: l, isHandoff: u, onUpdate: c} = r;
        this.resolvedAt = He.now(),
        tN(t, i, s, a) || ((wn.instantAnimations || !l) && (c == null || c($f(t, r, n))),
        t[0] = t[t.length - 1],
        ad(r),
        r.repeat = 0);
        const f = {
            startTime: o ? this.resolvedAt ? this.resolvedAt - this.createdAt > iN ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t
        }
          , h = !u && oN(f)
          , x = (m = (w = f.motionValue) == null ? void 0 : w.owner) == null ? void 0 : m.current
          , g = h ? new JA({
            ...f,
            element: x
        }) : new Wf(f);
        g.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(St),
        this.pendingTimeline && (this.stopTimeline = g.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = g
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then( () => {}
        )
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(),
        WA()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel()
    }
}
function yw(e, t, n, r=0, o=1) {
    const i = Array.from(e).sort( (u, c) => u.sortNodePosition(c)).indexOf(t)
      , s = e.size
      , a = (s - 1) * r;
    return typeof n == "function" ? n(i, s) : o === 1 ? i * r : a - i * r
}
const aN = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function lN(e) {
    const t = aN.exec(e);
    if (!t)
        return [, ];
    const [,n,r,o] = t;
    return [`--${n ?? r}`, o]
}
const uN = 4;
function vw(e, t, n=1) {
    $o(n <= uN, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r,o] = lN(e);
    if (!r)
        return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const s = i.trim();
        return Ox(s) ? parseFloat(s) : s
    }
    return _f(o) ? vw(o, t, n + 1) : o
}
const cN = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , dN = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , fN = {
    type: "keyframes",
    duration: .8
}
  , hN = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , pN = (e, {keyframes: t}) => t.length > 2 ? fN : Jo.has(e) ? e.startsWith("scale") ? dN(t[1]) : cN : hN
  , mN = e => e !== null;
function gN(e, {repeat: t, repeatType: n="loop"}, r) {
    const o = e.filter(mN)
      , i = t && n !== "loop" && t % 2 === 1 ? 0 : o.length - 1;
    return !i || r === void 0 ? o[i] : r
}
function xw(e, t) {
    if (e != null && e.inherit && t) {
        const {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function Kf(e, t) {
    const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? xw(n, e) : n
}
function yN({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: o, repeat: i, repeatType: s, repeatDelay: a, from: l, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const Gf = (e, t, n, r={}, o, i) => s => {
    const a = Kf(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - bt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f),
            a.onUpdate && a.onUpdate(f)
        }
        ,
        onComplete: () => {
            s(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: i ? void 0 : o
    };
    yN(a) || Object.assign(c, pN(e, c)),
    c.duration && (c.duration = bt(c.duration)),
    c.repeatDelay && (c.repeatDelay = bt(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (ad(c),
    c.delay === 0 && (d = !0)),
    (wn.instantAnimations || wn.skipAnimations || o != null && o.shouldSkipAnimations) && (d = !0,
    ad(c),
    c.delay = 0),
    c.allowFlatten = !a.type && !a.ease,
    d && !i && t.get() !== void 0) {
        const f = gN(c.keyframes, a);
        if (f !== void 0) {
            oe.update( () => {
                c.onUpdate(f),
                c.onComplete()
            }
            );
            return
        }
    }
    return a.isSync ? new Wf(c) : new sN(c)
}
;
function Pm(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Qf(e, t, n, r) {
    if (typeof t == "function") {
        const [o,i] = Pm(r);
        t = t(n !== void 0 ? n : e.custom, o, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [o,i] = Pm(r);
        t = t(n !== void 0 ? n : e.custom, o, i)
    }
    return t
}
function Eo(e, t, n) {
    const r = e.getProps();
    return Qf(r, t, n !== void 0 ? n : r.custom, e)
}
const ww = new Set(["width", "height", "top", "left", "right", "bottom", ...Zo])
  , km = 30
  , vN = e => !isNaN(parseFloat(e));
class xN {
    constructor(t, n={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            var i;
            const o = He.now();
            if (this.updatedAt !== o && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && ((i = this.events.change) == null || i.notify(this.current),
            this.dependents))
                for (const s of this.dependents)
                    s.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = He.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = vN(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new Lf);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            oe.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = He.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > km)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, km);
        return Fx(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function Uo(e, t) {
    return new xN(e,t)
}
const ld = e => Array.isArray(e);
function wN(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Uo(n))
}
function SN(e) {
    return ld(e) ? e[e.length - 1] || 0 : e
}
function bN(e, t) {
    const n = Eo(e, t);
    let {transitionEnd: r={}, transition: o={}, ...i} = n || {};
    i = {
        ...i,
        ...r
    };
    for (const s in i) {
        const a = SN(i[s]);
        wN(e, s, a)
    }
}
const Fe = e => !!(e && e.getVelocity);
function CN(e) {
    return !!(Fe(e) && e.add)
}
function ud(e, t) {
    const n = e.getValue("willChange");
    if (CN(n))
        return n.add(t);
    if (!n && wn.WillChange) {
        const r = new wn.WillChange("auto");
        e.addValue("willChange", r),
        r.add(t)
    }
}
function Yf(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const EN = "framerAppearId"
  , Sw = "data-" + Yf(EN);
function bw(e) {
    return e.props[Sw]
}
function TN({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Cw(e, t, {delay: n=0, transitionOverride: r, type: o}={}) {
    let {transition: i, transitionEnd: s, ...a} = t;
    const l = e.getDefaultTransition();
    i = i ? xw(i, l) : l;
    const u = i == null ? void 0 : i.reduceMotion;
    r && (i = r);
    const c = []
      , d = o && e.animationState && e.animationState.getState()[o];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ?? null)
          , x = a[f];
        if (x === void 0 || d && TN(d, f))
            continue;
        const g = {
            delay: n,
            ...Kf(i || {}, f)
        }
          , w = h.get();
        if (w !== void 0 && !h.isAnimating && !Array.isArray(x) && x === w && !g.velocity)
            continue;
        let m = !1;
        if (window.MotionHandoffAnimation) {
            const b = bw(e);
            if (b) {
                const C = window.MotionHandoffAnimation(b, f, oe);
                C !== null && (g.startTime = C,
                m = !0)
            }
        }
        ud(e, f);
        const p = u ?? e.shouldReduceMotion;
        h.start(Gf(f, h, x, p && ww.has(f) ? {
            type: !1
        } : g, e, m));
        const y = h.animation;
        y && c.push(y)
    }
    if (s) {
        const f = () => oe.update( () => {
            s && bN(e, s)
        }
        );
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}
function cd(e, t, n={}) {
    var l;
    const r = Eo(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {transition: o=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (o = n.transitionOverride);
    const i = r ? () => Promise.all(Cw(e, r, n)) : () => Promise.resolve()
      , s = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: d, staggerDirection: f} = o;
        return PN(e, t, u, c, d, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = o;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [i, s] : [s, i];
        return u().then( () => c())
    } else
        return Promise.all([i(), s(n.delay)])
}
function PN(e, t, n=0, r=0, o=0, i=1, s) {
    const a = [];
    for (const l of e.variantChildren)
        l.notify("AnimationStart", t),
        a.push(cd(l, t, {
            ...s,
            delay: n + (typeof r == "function" ? 0 : r) + yw(e.variantChildren, l, r, o, i)
        }).then( () => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}
function kN(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const o = t.map(i => cd(e, i, n));
        r = Promise.all(o)
    } else if (typeof t == "string")
        r = cd(e, t, n);
    else {
        const o = typeof t == "function" ? Eo(e, t, n.custom) : t;
        r = Promise.all(Cw(e, o, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const AN = {
    test: e => e === "auto",
    parse: e => e
}
  , Ew = e => t => t.test(e)
  , Tw = [Xo, V, en, jn, nA, tA, AN]
  , Am = e => Tw.find(Ew(e));
function NN(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || _x(e) : !0
}
const RN = new Set(["brightness", "contrast", "saturate", "opacity"]);
function MN(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(Vf) || [];
    if (!r)
        return e;
    const o = n.replace(r, "");
    let i = RN.has(t) ? 1 : 0;
    return r !== n && (i *= 100),
    t + "(" + i + o + ")"
}
const jN = /\b([a-z-]*)\(.*?\)/gu
  , dd = {
    ...zt,
    getAnimatableNone: e => {
        const t = e.match(jN);
        return t ? t.map(MN).join(" ") : e
    }
}
  , fd = {
    ...zt,
    getAnimatableNone: e => {
        const t = zt.parse(e);
        return zt.createTransformer(e)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? {
            ...r,
            alpha: 1
        } : r))
    }
}
  , Nm = {
    ...Xo,
    transform: Math.round
}
  , DN = {
    rotate: jn,
    rotateX: jn,
    rotateY: jn,
    rotateZ: jn,
    scale: Hs,
    scaleX: Hs,
    scaleY: Hs,
    scaleZ: Hs,
    skew: jn,
    skewX: jn,
    skewY: jn,
    distance: V,
    translateX: V,
    translateY: V,
    translateZ: V,
    x: V,
    y: V,
    z: V,
    perspective: V,
    transformPerspective: V,
    opacity: es,
    originX: mm,
    originY: mm,
    originZ: V
}
  , qf = {
    borderWidth: V,
    borderTopWidth: V,
    borderRightWidth: V,
    borderBottomWidth: V,
    borderLeftWidth: V,
    borderRadius: V,
    borderTopLeftRadius: V,
    borderTopRightRadius: V,
    borderBottomRightRadius: V,
    borderBottomLeftRadius: V,
    width: V,
    maxWidth: V,
    height: V,
    maxHeight: V,
    top: V,
    right: V,
    bottom: V,
    left: V,
    inset: V,
    insetBlock: V,
    insetBlockStart: V,
    insetBlockEnd: V,
    insetInline: V,
    insetInlineStart: V,
    insetInlineEnd: V,
    padding: V,
    paddingTop: V,
    paddingRight: V,
    paddingBottom: V,
    paddingLeft: V,
    paddingBlock: V,
    paddingBlockStart: V,
    paddingBlockEnd: V,
    paddingInline: V,
    paddingInlineStart: V,
    paddingInlineEnd: V,
    margin: V,
    marginTop: V,
    marginRight: V,
    marginBottom: V,
    marginLeft: V,
    marginBlock: V,
    marginBlockStart: V,
    marginBlockEnd: V,
    marginInline: V,
    marginInlineStart: V,
    marginInlineEnd: V,
    fontSize: V,
    backgroundPositionX: V,
    backgroundPositionY: V,
    ...DN,
    zIndex: Nm,
    fillOpacity: es,
    strokeOpacity: es,
    numOctaves: Nm
}
  , LN = {
    ...qf,
    color: Se,
    backgroundColor: Se,
    outlineColor: Se,
    fill: Se,
    stroke: Se,
    borderColor: Se,
    borderTopColor: Se,
    borderRightColor: Se,
    borderBottomColor: Se,
    borderLeftColor: Se,
    filter: dd,
    WebkitFilter: dd,
    mask: fd,
    WebkitMask: fd
}
  , Pw = e => LN[e]
  , ON = new Set([dd, fd]);
function kw(e, t) {
    let n = Pw(e);
    return ON.has(n) || (n = zt),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const IN = new Set(["auto", "none", "0"]);
function _N(e, t, n) {
    let r = 0, o;
    for (; r < e.length && !o; ) {
        const i = e[r];
        typeof i == "string" && !IN.has(i) && ts(i).values.length && (o = e[r]),
        r++
    }
    if (o && n)
        for (const i of t)
            e[i] = kw(n, o)
}
class VN extends Hf {
    constructor(t, n, r, o, i) {
        super(t, n, r, o, i, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(),
            _f(d))) {
                const f = vw(d, n.current);
                f !== void 0 && (t[c] = f),
                c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(),
        !ww.has(r) || t.length !== 2)
            return;
        const [o,i] = t
          , s = Am(o)
          , a = Am(i)
          , l = pm(o)
          , u = pm(i);
        if (l !== u && Kn[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (s !== a)
            if (Cm(s) && Cm(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                }
            else
                Kn[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let o = 0; o < t.length; o++)
            (t[o] === null || NN(t[o])) && r.push(o);
        r.length && _N(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Kn[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const o = n[n.length - 1];
        o !== void 0 && t.getValue(r, o).jump(o, !1)
    }
    measureEndState() {
        var a;
        const {element: t, name: n, unresolvedKeyframes: r} = this;
        if (!t || !t.current)
            return;
        const o = t.getValue(n);
        o && o.jump(this.measuredOrigin, !1);
        const i = r.length - 1
          , s = r[i];
        r[i] = Kn[n](t.measureViewportBox(), window.getComputedStyle(t.current)),
        s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s),
        (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach( ([l,u]) => {
            t.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const FN = new Set(["opacity", "clipPath", "filter", "transform"]);
function Aw(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == "string") {
        const o = document.querySelectorAll(e);
        return o ? Array.from(o) : []
    }
    return Array.from(e).filter(r => r != null)
}
const Nw = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function zN(e) {
    return Ix(e) && "offsetHeight"in e
}
const {schedule: Xf, cancel: xD} = qx(queueMicrotask, !1)
  , Mt = {
    x: !1,
    y: !1
};
function Rw() {
    return Mt.x || Mt.y
}
function BN(e) {
    return e === "x" || e === "y" ? Mt[e] ? null : (Mt[e] = !0,
    () => {
        Mt[e] = !1
    }
    ) : Mt.x || Mt.y ? null : (Mt.x = Mt.y = !0,
    () => {
        Mt.x = Mt.y = !1
    }
    )
}
function Mw(e, t) {
    const n = Aw(e)
      , r = new AbortController
      , o = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, o, () => r.abort()]
}
function $N(e) {
    return !(e.pointerType === "touch" || Rw())
}
function UN(e, t, n={}) {
    const [r,o,i] = Mw(e, n);
    return r.forEach(s => {
        let a = !1, l = !1, u;
        const c = () => {
            s.removeEventListener("pointerleave", x)
        }
          , d = w => {
            u && (u(w),
            u = void 0),
            c()
        }
          , f = w => {
            a = !1,
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", f),
            l && (l = !1,
            d(w))
        }
          , h = () => {
            a = !0,
            window.addEventListener("pointerup", f, o),
            window.addEventListener("pointercancel", f, o)
        }
          , x = w => {
            if (w.pointerType !== "touch") {
                if (a) {
                    l = !0;
                    return
                }
                d(w)
            }
        }
          , g = w => {
            if (!$N(w))
                return;
            l = !1;
            const m = t(s, w);
            typeof m == "function" && (u = m,
            s.addEventListener("pointerleave", x, o))
        }
        ;
        s.addEventListener("pointerenter", g, o),
        s.addEventListener("pointerdown", h, o)
    }
    ),
    i
}
const jw = (e, t) => t ? e === t ? !0 : jw(e, t.parentElement) : !1
  , Zf = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , WN = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function HN(e) {
    return WN.has(e.tagName) || e.isContentEditable === !0
}
const KN = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function GN(e) {
    return KN.has(e.tagName) || e.isContentEditable === !0
}
const ua = new WeakSet;
function Rm(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function Nu(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const QN = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = Rm( () => {
        if (ua.has(n))
            return;
        Nu(n, "down");
        const o = Rm( () => {
            Nu(n, "up")
        }
        )
          , i = () => Nu(n, "cancel");
        n.addEventListener("keyup", o, t),
        n.addEventListener("blur", i, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function Mm(e) {
    return Zf(e) && !Rw()
}
const jm = new WeakSet;
function YN(e, t, n={}) {
    const [r,o,i] = Mw(e, n)
      , s = a => {
        const l = a.currentTarget;
        if (!Mm(a) || jm.has(a))
            return;
        ua.add(l),
        n.stopPropagation && jm.add(a);
        const u = t(l, a)
          , c = (h, x) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            ua.has(l) && ua.delete(l),
            Mm(h) && typeof u == "function" && u(h, {
                success: x
            })
        }
          , d = h => {
            c(h, l === window || l === document || n.useGlobalTarget || jw(l, h.target))
        }
          , f = h => {
            c(h, !1)
        }
        ;
        window.addEventListener("pointerup", d, o),
        window.addEventListener("pointercancel", f, o)
    }
    ;
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", s, o),
        zN(a) && (a.addEventListener("focus", u => QN(u, o)),
        !HN(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }
    ),
    i
}
function Jf(e) {
    return Ix(e) && "ownerSVGElement"in e
}
const ca = new WeakMap;
let Dn;
const Dw = (e, t, n) => (r, o) => o && o[0] ? o[0][e + "Size"] : Jf(r) && "getBBox"in r ? r.getBBox()[t] : r[n]
  , qN = Dw("inline", "width", "offsetWidth")
  , XN = Dw("block", "height", "offsetHeight");
function ZN({target: e, borderBoxSize: t}) {
    var n;
    (n = ca.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return qN(e, t)
            },
            get height() {
                return XN(e, t)
            }
        })
    }
    )
}
function JN(e) {
    e.forEach(ZN)
}
function eR() {
    typeof ResizeObserver > "u" || (Dn = new ResizeObserver(JN))
}
function tR(e, t) {
    Dn || eR();
    const n = Aw(e);
    return n.forEach(r => {
        let o = ca.get(r);
        o || (o = new Set,
        ca.set(r, o)),
        o.add(t),
        Dn == null || Dn.observe(r)
    }
    ),
    () => {
        n.forEach(r => {
            const o = ca.get(r);
            o == null || o.delete(t),
            o != null && o.size || Dn == null || Dn.unobserve(r)
        }
        )
    }
}
const da = new Set;
let co;
function nR() {
    co = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        da.forEach(t => t(e))
    }
    ,
    window.addEventListener("resize", co)
}
function rR(e) {
    return da.add(e),
    co || nR(),
    () => {
        da.delete(e),
        !da.size && typeof co == "function" && (window.removeEventListener("resize", co),
        co = void 0)
    }
}
function Dm(e, t) {
    return typeof e == "function" ? rR(e) : tR(e, t)
}
function oR(e) {
    return Jf(e) && e.tagName === "svg"
}
const iR = [...Tw, Se, zt]
  , sR = e => iR.find(Ew(e))
  , Lm = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , fo = () => ({
    x: Lm(),
    y: Lm()
})
  , Om = () => ({
    min: 0,
    max: 0
})
  , Ce = () => ({
    x: Om(),
    y: Om()
})
  , aR = new WeakMap;
function Dl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
function ns(e) {
    return typeof e == "string" || Array.isArray(e)
}
const eh = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , th = ["initial", ...eh];
function Ll(e) {
    return Dl(e.animate) || th.some(t => ns(e[t]))
}
function Lw(e) {
    return !!(Ll(e) || e.variants)
}
function lR(e, t, n) {
    for (const r in t) {
        const o = t[r]
          , i = n[r];
        if (Fe(o))
            e.addValue(r, o);
        else if (Fe(i))
            e.addValue(r, Uo(o, {
                owner: e
            }));
        else if (i !== o)
            if (e.hasValue(r)) {
                const s = e.getValue(r);
                s.liveStyle === !0 ? s.jump(o) : s.hasAnimated || s.set(o)
            } else {
                const s = e.getStaticValue(r);
                e.addValue(r, Uo(s !== void 0 ? s : o, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const hd = {
    current: null
}
  , Ow = {
    current: !1
}
  , uR = typeof window < "u";
function cR() {
    if (Ow.current = !0,
    !!uR)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => hd.current = e.matches;
            e.addEventListener("change", t),
            t()
        } else
            hd.current = !1
}
const Im = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Xa = {};
function Iw(e) {
    Xa = e
}
function dR() {
    return Xa
}
class fR {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: o, skipAnimations: i, blockInitialAnimation: s, visualState: a}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.shouldSkipAnimations = !1,
        this.values = new Map,
        this.KeyframeResolver = Hf,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.hasBeenMounted = !1,
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const h = He.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h,
            oe.render(this.render, !1, !0))
        }
        ;
        const {latestValues: u, renderState: c} = a;
        this.latestValues = u,
        this.baseTarget = {
            ...u
        },
        this.initialValues = n.initial ? {
            ...u
        } : {},
        this.renderState = c,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = o,
        this.skipAnimationsConfig = i,
        this.options = l,
        this.blockInitialAnimation = !!s,
        this.isControllingVariants = Ll(n),
        this.isVariantNode = Lw(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...f} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const x = f[h];
            u[h] !== void 0 && Fe(x) && x.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const o in this.initialValues)
                (n = this.values.get(o)) == null || n.jump(this.initialValues[o]),
                this.latestValues[o] = this.initialValues[o];
        this.current = t,
        aR.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (o, i) => this.bindToMotionValue(i, o)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Ow.current || cR(),
        this.shouldReduceMotion = hd.current),
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1,
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(),
        ur(this.notifyUpdate),
        ur(this.render),
        this.valueSubscriptions.forEach(n => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events)
            this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && FN.has(t) && this.current instanceof HTMLElement) {
            const {factory: s, keyframes: a, times: l, ease: u, duration: c} = n.accelerate
              , d = new mw({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: bt(c)
            })
              , f = s(d);
            this.valueSubscriptions.set(t, () => {
                f(),
                d.cancel()
            }
            );
            return
        }
        const r = Jo.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const o = n.on("change", s => {
            this.latestValues[t] = s,
            this.props.onUpdate && oe.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let i;
        typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            o(),
            i && i(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Xa) {
            const n = Xa[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: o} = n;
            if (!this.features[t] && o && r(this.props) && (this.features[t] = new o(this)),
            this.features[t]) {
                const i = this.features[t];
                i.isMounted ? i.update() : (i.mount(),
                i.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ce()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < Im.length; r++) {
            const o = Im[r];
            this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](),
            delete this.propEventSubscriptions[o]);
            const i = "on" + o
              , s = t[i];
            s && (this.propEventSubscriptions[o] = this.on(o, s))
        }
        this.prevMotionValues = lR(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = Uo(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (Ox(r) || _x(r)) ? r = parseFloat(r) : !sR(r) && zt.test(n) && (r = kw(t, n)),
        this.setBaseTarget(t, Fe(r) ? r.get() : r)),
        Fe(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var i;
        const {initial: n} = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const s = Qf(this.props, n, (i = this.presenceContext) == null ? void 0 : i.custom);
            s && (r = s[t])
        }
        if (n && r !== void 0)
            return r;
        const o = this.getBaseTargetFromProps(this.props, t);
        return o !== void 0 && !Fe(o) ? o : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new Lf),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        Xf.render(this.render)
    }
}
class _w extends fR {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = VN
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        Fe(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
class hr {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
function Vw({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function hR({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function pR(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function Ru(e) {
    return e === void 0 || e === 1
}
function pd({scale: e, scaleX: t, scaleY: n}) {
    return !Ru(e) || !Ru(t) || !Ru(n)
}
function wr(e) {
    return pd(e) || Fw(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function Fw(e) {
    return _m(e.x) || _m(e.y)
}
function _m(e) {
    return e && e !== "0%"
}
function Za(e, t, n) {
    const r = e - n
      , o = t * r;
    return n + o
}
function Vm(e, t, n, r, o) {
    return o !== void 0 && (e = Za(e, o, r)),
    Za(e, n, r) + t
}
function md(e, t=0, n=1, r, o) {
    e.min = Vm(e.min, t, n, r, o),
    e.max = Vm(e.max, t, n, r, o)
}
function zw(e, {x: t, y: n}) {
    md(e.x, t.translate, t.scale, t.originPoint),
    md(e.y, n.translate, n.scale, n.originPoint)
}
const Fm = .999999999999
  , zm = 1.0000000000001;
function mR(e, t, n, r=!1) {
    const o = n.length;
    if (!o)
        return;
    t.x = t.y = 1;
    let i, s;
    for (let a = 0; a < o; a++) {
        i = n[a],
        s = i.projectionDelta;
        const {visualElement: l} = i.options;
        l && l.props.style && l.props.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && po(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }),
        s && (t.x *= s.x.scale,
        t.y *= s.y.scale,
        zw(e, s)),
        r && wr(i.latestValues) && po(e, i.latestValues))
    }
    t.x < zm && t.x > Fm && (t.x = 1),
    t.y < zm && t.y > Fm && (t.y = 1)
}
function ho(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function Bm(e, t, n, r, o=.5) {
    const i = fe(e.min, e.max, o);
    md(e, t, n, i, r)
}
function po(e, t) {
    Bm(e.x, t.x, t.scaleX, t.scale, t.originX),
    Bm(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function Bw(e, t) {
    return Vw(pR(e.getBoundingClientRect(), t))
}
function gR(e, t, n) {
    const r = Bw(e, n)
      , {scroll: o} = t;
    return o && (ho(r.x, o.offset.x),
    ho(r.y, o.offset.y)),
    r
}
const yR = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , vR = Zo.length;
function xR(e, t, n) {
    let r = ""
      , o = !0;
    for (let i = 0; i < vR; i++) {
        const s = Zo[i]
          , a = e[s];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number")
            l = a === (s.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = s.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = Nw(a, qf[s]);
            if (!l) {
                o = !1;
                const c = yR[s] || s;
                r += `${c}(${u}) `
            }
            n && (t[s] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, o ? "" : r) : o && (r = "none"),
    r
}
function nh(e, t, n) {
    const {style: r, vars: o, transformOrigin: i} = e;
    let s = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (Jo.has(l)) {
            s = !0;
            continue
        } else if (Zx(l)) {
            o[l] = u;
            continue
        } else {
            const c = Nw(u, qf[l]);
            l.startsWith("origin") ? (a = !0,
            i[l] = c) : r[l] = c
        }
    }
    if (t.transform || (s || n ? r.transform = xR(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: c=0} = i;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}
function $w(e, {style: t, vars: n}, r, o) {
    const i = e.style;
    let s;
    for (s in t)
        i[s] = t[s];
    o == null || o.applyProjectionStyles(i, r);
    for (s in n)
        i.setProperty(s, n[s])
}
function $m(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const fi = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (V.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = $m(e, t.target.x)
          , r = $m(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , wR = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , o = zt.parse(e);
        if (o.length > 5)
            return r;
        const i = zt.createTransformer(e)
          , s = typeof o[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        o[0 + s] /= a,
        o[1 + s] /= l;
        const u = fe(a, l, .5);
        return typeof o[2 + s] == "number" && (o[2 + s] /= u),
        typeof o[3 + s] == "number" && (o[3 + s] /= u),
        i(o)
    }
}
  , gd = {
    borderRadius: {
        ...fi,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: fi,
    borderTopRightRadius: fi,
    borderBottomLeftRadius: fi,
    borderBottomRightRadius: fi,
    boxShadow: wR
};
function Uw(e, {layout: t, layoutId: n}) {
    return Jo.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!gd[e] || e === "opacity")
}
function rh(e, t, n) {
    var s;
    const r = e.style
      , o = t == null ? void 0 : t.style
      , i = {};
    if (!r)
        return i;
    for (const a in r)
        (Fe(r[a]) || o && Fe(o[a]) || Uw(a, e) || ((s = n == null ? void 0 : n.getValue(a)) == null ? void 0 : s.liveStyle) !== void 0) && (i[a] = r[a]);
    return i
}
function SR(e) {
    return window.getComputedStyle(e)
}
class bR extends _w {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = $w
    }
    readValueFromInstance(t, n) {
        var r;
        if (Jo.has(n))
            return (r = this.projection) != null && r.isProjecting ? nd(n) : FA(t, n);
        {
            const o = SR(t)
              , i = (Zx(n) ? o.getPropertyValue(n) : o[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return Bw(t, n)
    }
    build(t, n, r) {
        nh(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return rh(t, n, r)
    }
}
const CR = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , ER = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function TR(e, t, n=1, r=0, o=!0) {
    e.pathLength = 1;
    const i = o ? CR : ER;
    e[i.offset] = `${-r}`,
    e[i.array] = `${t} ${n}`
}
const PR = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function Ww(e, {attrX: t, attrY: n, attrScale: r, pathLength: o, pathSpacing: i=1, pathOffset: s=0, ...a}, l, u, c) {
    if (nh(e, a, u),
    l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%",
    delete d.transformOrigin),
    f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box",
    delete d.transformBox);
    for (const h of PR)
        d[h] !== void 0 && (f[h] = d[h],
        delete d[h]);
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    o !== void 0 && TR(d, o, i, s, !1)
}
const Hw = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
  , Kw = e => typeof e == "string" && e.toLowerCase() === "svg";
function kR(e, t, n, r) {
    $w(e, t, void 0, r);
    for (const o in t.attrs)
        e.setAttribute(Hw.has(o) ? o : Yf(o), t.attrs[o])
}
function Gw(e, t, n) {
    const r = rh(e, t, n);
    for (const o in e)
        if (Fe(e[o]) || Fe(t[o])) {
            const i = Zo.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
            r[i] = e[o]
        }
    return r
}
class AR extends _w {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Ce
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Jo.has(n)) {
            const r = Pw(n);
            return r && r.default || 0
        }
        return n = Hw.has(n) ? n : Yf(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Gw(t, n, r)
    }
    build(t, n, r) {
        Ww(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, o) {
        kR(t, n, r, o)
    }
    mount(t) {
        this.isSVGTag = Kw(t.tagName),
        super.mount(t)
    }
}
const NR = th.length;
function Qw(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? Qw(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < NR; n++) {
        const r = th[n]
          , o = e.props[r];
        (ns(o) || o === !1) && (t[r] = o)
    }
    return t
}
function Yw(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
const RR = [...eh].reverse()
  , MR = eh.length;
function jR(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => kN(e, n, r)))
}
function DR(e) {
    let t = jR(e)
      , n = Um()
      , r = !0;
    const o = l => (u, c) => {
        var f;
        const d = Eo(e, c, l === "exit" ? (f = e.presenceContext) == null ? void 0 : f.custom : void 0);
        if (d) {
            const {transition: h, transitionEnd: x, ...g} = d;
            u = {
                ...u,
                ...g,
                ...x
            }
        }
        return u
    }
    ;
    function i(l) {
        t = l(e)
    }
    function s(l) {
        const {props: u} = e
          , c = Qw(e.parent) || {}
          , d = []
          , f = new Set;
        let h = {}
          , x = 1 / 0;
        for (let w = 0; w < MR; w++) {
            const m = RR[w]
              , p = n[m]
              , y = u[m] !== void 0 ? u[m] : c[m]
              , b = ns(y)
              , C = m === l ? p.isActive : null;
            C === !1 && (x = w);
            let E = y === c[m] && y !== u[m] && b;
            if (E && r && e.manuallyAnimateOnMount && (E = !1),
            p.protectedKeys = {
                ...h
            },
            !p.isActive && C === null || !y && !p.prevProp || Dl(y) || typeof y == "boolean")
                continue;
            if (m === "exit" && p.isActive && C !== !0) {
                p.prevResolvedValues && (h = {
                    ...h,
                    ...p.prevResolvedValues
                });
                continue
            }
            const T = LR(p.prevProp, y);
            let P = T || m === l && p.isActive && !E && b || w > x && b
              , M = !1;
            const j = Array.isArray(y) ? y : [y];
            let z = j.reduce(o(m), {});
            C === !1 && (z = {});
            const {prevResolvedValues: I={}} = p
              , G = {
                ...I,
                ...z
            }
              , L = F => {
                P = !0,
                f.has(F) && (M = !0,
                f.delete(F)),
                p.needsAnimating[F] = !0;
                const k = e.getValue(F);
                k && (k.liveStyle = !1)
            }
            ;
            for (const F in G) {
                const k = z[F]
                  , N = I[F];
                if (h.hasOwnProperty(F))
                    continue;
                let O = !1;
                ld(k) && ld(N) ? O = !Yw(k, N) : O = k !== N,
                O ? k != null ? L(F) : f.add(F) : k !== void 0 && f.has(F) ? L(F) : p.protectedKeys[F] = !0
            }
            p.prevProp = y,
            p.prevResolvedValues = z,
            p.isActive && (h = {
                ...h,
                ...z
            }),
            r && e.blockInitialAnimation && (P = !1);
            const Q = E && T;
            P && (!Q || M) && d.push(...j.map(F => {
                const k = {
                    type: m
                };
                if (typeof F == "string" && r && !Q && e.manuallyAnimateOnMount && e.parent) {
                    const {parent: N} = e
                      , O = Eo(N, F);
                    if (N.enteringChildren && O) {
                        const {delayChildren: U} = O.transition || {};
                        k.delay = yw(N.enteringChildren, e, U)
                    }
                }
                return {
                    animation: F,
                    options: k
                }
            }
            ))
        }
        if (f.size) {
            const w = {};
            if (typeof u.initial != "boolean") {
                const m = Eo(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
                m && m.transition && (w.transition = m.transition)
            }
            f.forEach(m => {
                const p = e.getBaseTarget(m)
                  , y = e.getValue(m);
                y && (y.liveStyle = !0),
                w[m] = p ?? null
            }
            ),
            d.push({
                animation: w
            })
        }
        let g = !!d.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (g = !1),
        r = !1,
        g ? t(d) : Promise.resolve()
    }
    function a(l, u) {
        var d;
        if (n[l].isActive === u)
            return Promise.resolve();
        (d = e.variantChildren) == null || d.forEach(f => {
            var h;
            return (h = f.animationState) == null ? void 0 : h.setActive(l, u)
        }
        ),
        n[l].isActive = u;
        const c = s(l);
        for (const f in n)
            n[f].protectedKeys = {};
        return c
    }
    return {
        animateChanges: s,
        setActive: a,
        setAnimateFunction: i,
        getState: () => n,
        reset: () => {
            n = Um()
        }
    }
}
function LR(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !Yw(t, e) : !1
}
function yr(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Um() {
    return {
        animate: yr(!0),
        whileInView: yr(),
        whileHover: yr(),
        whileTap: yr(),
        whileDrag: yr(),
        whileFocus: yr(),
        exit: yr()
    }
}
function Wm(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Rt(e, t) {
    Wm(e.x, t.x),
    Wm(e.y, t.y)
}
function Hm(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
const qw = 1e-4
  , OR = 1 - qw
  , IR = 1 + qw
  , Xw = .01
  , _R = 0 - Xw
  , VR = 0 + Xw;
function Ke(e) {
    return e.max - e.min
}
function FR(e, t, n) {
    return Math.abs(e - t) <= n
}
function Km(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = fe(t.min, t.max, e.origin),
    e.scale = Ke(n) / Ke(t),
    e.translate = fe(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= OR && e.scale <= IR || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= _R && e.translate <= VR || isNaN(e.translate)) && (e.translate = 0)
}
function Ri(e, t, n, r) {
    Km(e.x, t.x, n.x, r ? r.originX : void 0),
    Km(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Gm(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Ke(t)
}
function zR(e, t, n) {
    Gm(e.x, t.x, n.x),
    Gm(e.y, t.y, n.y)
}
function Qm(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Ke(t)
}
function Ja(e, t, n) {
    Qm(e.x, t.x, n.x),
    Qm(e.y, t.y, n.y)
}
function Ym(e, t, n, r, o) {
    return e -= t,
    e = Za(e, 1 / n, r),
    o !== void 0 && (e = Za(e, 1 / o, r)),
    e
}
function BR(e, t=0, n=1, r=.5, o, i=e, s=e) {
    if (en.test(t) && (t = parseFloat(t),
    t = fe(s.min, s.max, t / 100) - s.min),
    typeof t != "number")
        return;
    let a = fe(i.min, i.max, r);
    e === i && (a -= t),
    e.min = Ym(e.min, t, n, a, o),
    e.max = Ym(e.max, t, n, a, o)
}
function qm(e, t, [n,r,o], i, s) {
    BR(e, t[n], t[r], t[o], t.scale, i, s)
}
const $R = ["x", "scaleX", "originX"]
  , UR = ["y", "scaleY", "originY"];
function Xm(e, t, n, r) {
    qm(e.x, t, $R, n ? n.x : void 0, r ? r.x : void 0),
    qm(e.y, t, UR, n ? n.y : void 0, r ? r.y : void 0)
}
function Zm(e) {
    return e.translate === 0 && e.scale === 1
}
function Zw(e) {
    return Zm(e.x) && Zm(e.y)
}
function Jm(e, t) {
    return e.min === t.min && e.max === t.max
}
function WR(e, t) {
    return Jm(e.x, t.x) && Jm(e.y, t.y)
}
function eg(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function Jw(e, t) {
    return eg(e.x, t.x) && eg(e.y, t.y)
}
function tg(e) {
    return Ke(e.x) / Ke(e.y)
}
function ng(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
function Gt(e) {
    return [e("x"), e("y")]
}
function HR(e, t, n) {
    let r = "";
    const o = e.x.translate / t.x
      , i = e.y.translate / t.y
      , s = (n == null ? void 0 : n.z) || 0;
    if ((o || i || s) && (r = `translate3d(${o}px, ${i}px, ${s}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: h, skewY: x} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        x && (r += `skewY(${x}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const e1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , KR = e1.length
  , rg = e => typeof e == "string" ? parseFloat(e) : e
  , og = e => typeof e == "number" || V.test(e);
function GR(e, t, n, r, o, i) {
    o ? (e.opacity = fe(0, n.opacity ?? 1, QR(r)),
    e.opacityExit = fe(t.opacity ?? 1, 0, YR(r))) : i && (e.opacity = fe(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let s = 0; s < KR; s++) {
        const a = `border${e1[s]}Radius`;
        let l = ig(t, a)
          , u = ig(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || og(l) === og(u) ? (e[a] = Math.max(fe(rg(l), rg(u), r), 0),
        (en.test(u) || en.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = fe(t.rotate || 0, n.rotate || 0, r))
}
function ig(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const QR = t1(0, .5, Kx)
  , YR = t1(.5, .95, St);
function t1(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Ji(e, t, r))
}
function qR(e, t, n) {
    const r = Fe(e) ? e : Uo(e);
    return r.start(Gf("", r, t, n)),
    r.animation
}
function rs(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const XR = (e, t) => e.depth - t.depth;
class ZR {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        Df(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        Ga(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(XR),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function JR(e, t) {
    const n = He.now()
      , r = ({timestamp: o}) => {
        const i = o - n;
        i >= t && (ur(r),
        e(i - t))
    }
    ;
    return oe.setup(r, !0),
    () => ur(r)
}
function fa(e) {
    return Fe(e) ? e.get() : e
}
class eM {
    constructor() {
        this.members = []
    }
    add(t) {
        Df(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead)
                continue;
            const o = r.instance;
            o && o.isConnected === !1 && r.isPresent !== !1 && !r.snapshot && Ga(this.members, r)
        }
        t.scheduleRender()
    }
    remove(t) {
        if (Ga(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(o => t === o);
        if (n === 0)
            return !1;
        let r;
        for (let o = n; o >= 0; o--) {
            const i = this.members[o]
              , s = i.instance;
            if (i.isPresent !== !1 && (!s || s.isConnected !== !1)) {
                r = i;
                break
            }
        }
        return r ? (this.promote(r),
        !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.instance && r.scheduleRender(),
            t.scheduleRender();
            const o = r.options.layoutDependency
              , i = t.options.layoutDependency;
            if (!(o !== void 0 && i !== void 0 && o === i)) {
                const l = r.instance;
                l && l.isConnected === !1 && !r.snapshot || (t.resumeFrom = r,
                n && (t.resumeFrom.preserveOpacity = !0),
                r.snapshot && (t.snapshot = r.snapshot,
                t.snapshot.latestValues = r.animationValues || r.latestValues),
                t.root && t.root.isUpdating && (t.isLayoutDirty = !0))
            }
            const {crossfade: a} = t.options;
            a === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {options: n, resumingFrom: r} = t;
            n.onExitComplete && n.onExitComplete(),
            r && r.options.onExitComplete && r.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
const ha = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
}
  , Mu = ["", "X", "Y", "Z"]
  , tM = 1e3;
let nM = 0;
function ju(e, t, n, r) {
    const {latestValues: o} = t;
    o[e] && (n[e] = o[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function n1(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = bw(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: o, layoutId: i} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", oe, !(o || i))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && n1(r)
}
function r1({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: o}) {
    return class {
        constructor(s={}, a=t == null ? void 0 : t()) {
            this.id = nM++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(iM),
                this.nodes.forEach(uM),
                this.nodes.forEach(cM),
                this.nodes.forEach(sM)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = s,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new ZR)
        }
        addEventListener(s, a) {
            return this.eventHandlers.has(s) || this.eventHandlers.set(s, new Lf),
            this.eventHandlers.get(s).add(a)
        }
        notifyListeners(s, ...a) {
            const l = this.eventHandlers.get(s);
            l && l.notify(...a)
        }
        hasListeners(s) {
            return this.eventHandlers.has(s)
        }
        mount(s) {
            if (this.instance)
                return;
            this.isSVG = Jf(s) && !oR(s),
            this.instance = s;
            const {layoutId: a, layout: l, visualElement: u} = this.options;
            if (u && !u.current && u.mount(s),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
            e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                oe.read( () => {
                    d = window.innerWidth
                }
                ),
                e(s, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h,
                    this.root.updateBlockedByResize = !0,
                    c && c(),
                    c = JR(f, 250),
                    ha.hasAnimatedSinceResize && (ha.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(lg)))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: h}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || u.getDefaultTransition() || mM
                  , {onLayoutAnimationStart: g, onLayoutAnimationComplete: w} = u.getProps()
                  , m = !this.targetLayout || !Jw(this.targetLayout, h)
                  , p = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || p || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const y = {
                        ...Kf(x, "layout"),
                        onPlay: g,
                        onComplete: w
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0,
                    y.type = !1),
                    this.startAnimation(y),
                    this.setAnimationOrigin(c, p)
                } else
                    d || lg(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const s = this.getStack();
            s && s.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            ur(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(dM),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: s} = this.options;
            return s && s.getProps().transformTemplate
        }
        willUpdate(s=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && n1(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0,
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            s && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(sg);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(ag);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(lM),
            this.nodes.forEach(rM),
            this.nodes.forEach(oM)) : this.nodes.forEach(ag),
            this.clearAllSnapshots();
            const a = He.now();
            Re.delta = rn(0, 1e3 / 60, a - Re.timestamp),
            Re.timestamp = a,
            Re.isProcessing = !0,
            Cu.update.process(Re),
            Cu.preRender.process(Re),
            Cu.render.process(Re),
            Re.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Xf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(aM),
            this.sharedNodes.forEach(fM)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            oe.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            oe.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !Ke(this.snapshot.measuredBox.x) && !Ke(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const s = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = Ce(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, s ? s.layoutBox : void 0)
        }
        updateScroll(s="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === s && (a = !1),
            a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: s,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!o)
                return;
            const s = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !Zw(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            s && this.instance && (a || wr(this.latestValues) || c) && (o(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(s=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return s && (l = this.removeTransform(l)),
            gM(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {visualElement: s} = this.options;
            if (!s)
                return Ce();
            const a = s.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(yM))) {
                const {scroll: c} = this.root;
                c && (ho(a.x, c.offset.x),
                ho(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(s) {
            var l;
            const a = Ce();
            if (Rt(a, s),
            (l = this.scroll) != null && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: d, options: f} = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && Rt(a, s),
                ho(a.x, d.offset.x),
                ho(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(s, a=!1) {
            const l = Ce();
            Rt(l, s);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && po(l, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }),
                wr(c.latestValues) && po(l, c.latestValues)
            }
            return wr(this.latestValues) && po(l, this.latestValues),
            l
        }
        removeTransform(s) {
            const a = Ce();
            Rt(a, s);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !wr(u.latestValues))
                    continue;
                pd(u.latestValues) && u.updateSnapshot();
                const c = Ce()
                  , d = u.measurePageBox();
                Rt(c, d),
                Xm(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return wr(this.latestValues) && Xm(a, this.latestValues),
            a
        }
        setTargetDelta(s) {
            this.targetDelta = s,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(s) {
            this.options = {
                ...this.options,
                ...s,
                crossfade: s.crossfade !== void 0 ? s.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Re.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(s=!1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(s || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: c, layoutId: d} = this.options;
            if (!this.layout || !(c || d))
                return;
            this.resolvedRelativeTargetAt = Re.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ce(),
            this.targetWithTransforms = Ce()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            zR(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Rt(this.target, this.layout.layoutBox),
            zw(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || pd(this.parent.latestValues) || Fw(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(s, a, l) {
            this.relativeParent = s,
            this.linkedParentVersion = s.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = Ce(),
            this.relativeTargetOrigin = Ce(),
            Ja(this.relativeTargetOrigin, a, l),
            Rt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var x;
            const s = this.getLead()
              , a = !!this.resumingFrom || this !== s;
            let l = !0;
            if ((this.isProjectionDirty || (x = this.parent) != null && x.isProjectionDirty) && (l = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === Re.timestamp && (l = !1),
            l)
                return;
            const {layout: u, layoutId: c} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(u || c))
                return;
            Rt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , f = this.treeScale.y;
            mR(this.layoutCorrected, this.treeScale, this.path, a),
            s.layout && !s.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (s.target = s.layout.layoutBox,
            s.targetWithTransforms = Ce());
            const {target: h} = s;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Hm(this.prevProjectionDelta.x, this.projectionDelta.x),
            Hm(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Ri(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== f || !ng(this.projectionDelta.x, this.prevProjectionDelta.x) || !ng(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(s=!0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(),
            s) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = fo(),
            this.projectionDelta = fo(),
            this.projectionDeltaWithTransform = fo()
        }
        setAnimationOrigin(s, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , d = fo();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const f = Ce()
              , h = l ? l.source : void 0
              , x = this.layout ? this.layout.source : void 0
              , g = h !== x
              , w = this.getStack()
              , m = !w || w.members.length <= 1
              , p = !!(g && !m && this.options.crossfade === !0 && !this.path.some(pM));
            this.animationProgress = 0;
            let y;
            this.mixTargetDelta = b => {
                const C = b / 1e3;
                ug(d.x, s.x, C),
                ug(d.y, s.y, C),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Ja(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                hM(this.relativeTarget, this.relativeTargetOrigin, f, C),
                y && WR(this.relativeTarget, y) && (this.isProjectionDirty = !1),
                y || (y = Ce()),
                Rt(y, this.relativeTarget)),
                g && (this.animationValues = c,
                GR(c, u, this.latestValues, C, p, m)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = C
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(s) {
            var a, l, u;
            this.notifyListeners("animationStart"),
            (a = this.currentAnimation) == null || a.stop(),
            (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(),
            this.pendingAnimation && (ur(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = oe.update( () => {
                ha.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = Uo(0)),
                this.motionValue.jump(0, !1),
                this.currentAnimation = qR(this.motionValue, [0, 1e3], {
                    ...s,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c),
                        s.onUpdate && s.onUpdate(c)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        s.onComplete && s.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const s = this.getStack();
            s && s.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(tM),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const s = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: c} = s;
            if (!(!a || !l || !u)) {
                if (this !== s && this.layout && u && o1(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Ce();
                    const d = Ke(this.layout.layoutBox.x);
                    l.x.min = s.target.x.min,
                    l.x.max = l.x.min + d;
                    const f = Ke(this.layout.layoutBox.y);
                    l.y.min = s.target.y.min,
                    l.y.max = l.y.min + f
                }
                Rt(a, l),
                po(a, c),
                Ri(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(s, a) {
            this.sharedNodes.has(s) || this.sharedNodes.set(s, new eM),
            this.sharedNodes.get(s).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const s = this.getStack();
            return s ? s.lead === this : !0
        }
        getLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {layoutId: s} = this.options;
            if (s)
                return this.root.sharedNodes.get(s)
        }
        promote({needsReset: s, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            s && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const s = this.getStack();
            return s ? s.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: s} = this.options;
            if (!s)
                return;
            let a = !1;
            const {latestValues: l} = s;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && ju("z", s, u, this.animationValues);
            for (let c = 0; c < Mu.length; c++)
                ju(`rotate${Mu[c]}`, s, u, this.animationValues),
                ju(`skew${Mu[c]}`, s, u, this.animationValues);
            s.render();
            for (const c in u)
                s.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            s.scheduleRender()
        }
        applyProjectionStyles(s, a) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                s.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                s.visibility = "",
                s.opacity = "",
                s.pointerEvents = fa(a == null ? void 0 : a.pointerEvents) || "",
                s.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (s.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                s.pointerEvents = fa(a == null ? void 0 : a.pointerEvents) || ""),
                this.hasProjected && !wr(this.latestValues) && (s.transform = l ? l({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            s.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = HR(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)),
            s.transform = d;
            const {x: f, y: h} = this.projectionDelta;
            s.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`,
            u.animationValues ? s.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : s.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const x in gd) {
                if (c[x] === void 0)
                    continue;
                const {correct: g, applyTo: w, isCSSVariable: m} = gd[x]
                  , p = d === "none" ? c[x] : g(c[x], u);
                if (w) {
                    const y = w.length;
                    for (let b = 0; b < y; b++)
                        s[w[b]] = p
                } else
                    m ? this.options.visualElement.renderState.vars[x] = p : s[x] = p
            }
            this.options.layoutId && (s.pointerEvents = u === this ? fa(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(s => {
                var a;
                return (a = s.currentAnimation) == null ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(sg),
            this.root.sharedNodes.clear()
        }
    }
}
function rM(e) {
    e.updateLayout()
}
function oM(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: o} = e.layout
          , {animationType: i} = e.options
          , s = t.source !== e.layout.source;
        i === "size" ? Gt(d => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d]
              , h = Ke(f);
            f.min = r[d].min,
            f.max = f.min + h
        }
        ) : o1(i, t.layoutBox, r) && Gt(d => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d]
              , h = Ke(r[d]);
            f.max = f.min + h,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[d].max = e.relativeTarget[d].min + h)
        }
        );
        const a = fo();
        Ri(a, r, t.layoutBox);
        const l = fo();
        s ? Ri(l, e.applyTransform(o, !0), t.measuredBox) : Ri(l, r, t.layoutBox);
        const u = !Zw(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: f, layout: h} = d;
                if (f && h) {
                    const x = Ce();
                    Ja(x, t.layoutBox, f.layoutBox);
                    const g = Ce();
                    Ja(g, r, h.layoutBox),
                    Jw(x, g) || (c = !0),
                    d.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = x,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function iM(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function sM(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function aM(e) {
    e.clearSnapshot()
}
function sg(e) {
    e.clearMeasurements()
}
function ag(e) {
    e.isLayoutDirty = !1
}
function lM(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function lg(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function uM(e) {
    e.resolveTargetDelta()
}
function cM(e) {
    e.calcProjection()
}
function dM(e) {
    e.resetSkewAndRotation()
}
function fM(e) {
    e.removeLeadSnapshot()
}
function ug(e, t, n) {
    e.translate = fe(t.translate, 0, n),
    e.scale = fe(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function cg(e, t, n, r) {
    e.min = fe(t.min, n.min, r),
    e.max = fe(t.max, n.max, r)
}
function hM(e, t, n, r) {
    cg(e.x, t.x, n.x, r),
    cg(e.y, t.y, n.y, r)
}
function pM(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const mM = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , dg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , fg = dg("applewebkit/") && !dg("chrome/") ? Math.round : St;
function hg(e) {
    e.min = fg(e.min),
    e.max = fg(e.max)
}
function gM(e) {
    hg(e.x),
    hg(e.y)
}
function o1(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !FR(tg(t), tg(n), .2)
}
function yM(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const vM = r1({
    attachResizeListener: (e, t) => rs(e, "resize", t),
    measureScroll: () => {
        var e, t;
        return {
            x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
            y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
        }
    }
    ,
    checkIsScrollRoot: () => !0
})
  , Du = {
    current: void 0
}
  , i1 = r1({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!Du.current) {
            const e = new vM({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            Du.current = e
        }
        return Du.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , s1 = S.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function xM(e=!0) {
    const t = S.useContext(jf);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: o} = t
      , i = S.useId();
    S.useEffect( () => {
        if (e)
            return o(i)
    }
    , [e]);
    const s = S.useCallback( () => e && r && r(i), [i, r, e]);
    return !n && r ? [!1, s] : [!0]
}
const a1 = S.createContext({
    strict: !1
})
  , pg = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
};
let mg = !1;
function wM() {
    if (mg)
        return;
    const e = {};
    for (const t in pg)
        e[t] = {
            isEnabled: n => pg[t].some(r => !!n[r])
        };
    Iw(e),
    mg = !0
}
function l1() {
    return wM(),
    dR()
}
function SM(e) {
    const t = l1();
    for (const n in e)
        t[n] = {
            ...t[n],
            ...e[n]
        };
    Iw(t)
}
const bM = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function el(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || bM.has(e)
}
let u1 = e => !el(e);
function CM(e) {
    typeof e == "function" && (u1 = t => t.startsWith("on") ? !el(t) : e(t))
}
try {
    CM(require("@emotion/is-prop-valid").default)
} catch {}
function EM(e, t, n) {
    const r = {};
    for (const o in e)
        o === "values" && typeof e.values == "object" || (u1(o) || n === !0 && el(o) || !t && !el(o) || e.draggable && o.startsWith("onDrag")) && (r[o] = e[o]);
    return r
}
const Ol = S.createContext({});
function TM(e, t) {
    if (Ll(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || ns(n) ? n : void 0,
            animate: ns(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function PM(e) {
    const {initial: t, animate: n} = TM(e, S.useContext(Ol));
    return S.useMemo( () => ({
        initial: t,
        animate: n
    }), [gg(t), gg(n)])
}
function gg(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const oh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function c1(e, t, n) {
    for (const r in t)
        !Fe(t[r]) && !Uw(r, n) && (e[r] = t[r])
}
function kM({transformTemplate: e}, t) {
    return S.useMemo( () => {
        const n = oh();
        return nh(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function AM(e, t) {
    const n = e.style || {}
      , r = {};
    return c1(r, n, e),
    Object.assign(r, kM(e, t)),
    r
}
function NM(e, t) {
    const n = {}
      , r = AM(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
const d1 = () => ({
    ...oh(),
    attrs: {}
});
function RM(e, t, n, r) {
    const o = S.useMemo( () => {
        const i = d1();
        return Ww(i, t, Kw(r), e.transformTemplate, e.style),
        {
            ...i.attrs,
            style: {
                ...i.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const i = {};
        c1(i, e.style, e),
        o.style = {
            ...i,
            ...o.style
        }
    }
    return o
}
const MM = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function ih(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(MM.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function jM(e, t, n, {latestValues: r}, o, i=!1, s) {
    const l = (s ?? ih(e) ? RM : NM)(t, r, o, e)
      , u = EM(t, typeof e == "string", i)
      , c = e !== S.Fragment ? {
        ...u,
        ...l,
        ref: n
    } : {}
      , {children: d} = t
      , f = S.useMemo( () => Fe(d) ? d.get() : d, [d]);
    return S.createElement(e, {
        ...c,
        children: f
    })
}
function DM({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, o) {
    return {
        latestValues: LM(n, r, o, e),
        renderState: t()
    }
}
function LM(e, t, n, r) {
    const o = {}
      , i = r(e, {});
    for (const f in i)
        o[f] = fa(i[f]);
    let {initial: s, animate: a} = e;
    const l = Ll(e)
      , u = Lw(e);
    t && u && !l && e.inherit !== !1 && (s === void 0 && (s = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    const d = c ? a : s;
    if (d && typeof d != "boolean" && !Dl(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const x = Qf(e, f[h]);
            if (x) {
                const {transitionEnd: g, transition: w, ...m} = x;
                for (const p in m) {
                    let y = m[p];
                    if (Array.isArray(y)) {
                        const b = c ? y.length - 1 : 0;
                        y = y[b]
                    }
                    y !== null && (o[p] = y)
                }
                for (const p in g)
                    o[p] = g[p]
            }
        }
    }
    return o
}
const f1 = e => (t, n) => {
    const r = S.useContext(Ol)
      , o = S.useContext(jf)
      , i = () => DM(e, t, r, o);
    return n ? i() : I2(i)
}
  , OM = f1({
    scrapeMotionValuesFromProps: rh,
    createRenderState: oh
})
  , IM = f1({
    scrapeMotionValuesFromProps: Gw,
    createRenderState: d1
})
  , _M = Symbol.for("motionComponentSymbol");
function VM(e, t, n) {
    const r = S.useRef(n);
    S.useInsertionEffect( () => {
        r.current = n
    }
    );
    const o = S.useRef(null);
    return S.useCallback(i => {
        var a;
        i && ((a = e.onMount) == null || a.call(e, i)),
        t && (i ? t.mount(i) : t.unmount());
        const s = r.current;
        if (typeof s == "function")
            if (i) {
                const l = s(i);
                typeof l == "function" && (o.current = l)
            } else
                o.current ? (o.current(),
                o.current = null) : s(i);
        else
            s && (s.current = i)
    }
    , [t])
}
const h1 = S.createContext({});
function qr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function FM(e, t, n, r, o, i) {
    var y, b;
    const {visualElement: s} = S.useContext(Ol)
      , a = S.useContext(a1)
      , l = S.useContext(jf)
      , u = S.useContext(s1)
      , c = u.reducedMotion
      , d = u.skipAnimations
      , f = S.useRef(null)
      , h = S.useRef(!1);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: s,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: i
    }),
    h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const x = f.current
      , g = S.useContext(h1);
    x && !x.projection && o && (x.type === "html" || x.type === "svg") && zM(f.current, n, o, g);
    const w = S.useRef(!1);
    S.useInsertionEffect( () => {
        x && w.current && x.update(n, l)
    }
    );
    const m = n[Sw]
      , p = S.useRef(!!m && !((y = window.MotionHandoffIsComplete) != null && y.call(window, m)) && ((b = window.MotionHasOptimisedAnimation) == null ? void 0 : b.call(window, m)));
    return _2( () => {
        h.current = !0,
        x && (w.current = !0,
        window.MotionIsMounted = !0,
        x.updateFeatures(),
        x.scheduleRenderMicrotask(),
        p.current && x.animationState && x.animationState.animateChanges())
    }
    ),
    S.useEffect( () => {
        x && (!p.current && x.animationState && x.animationState.animateChanges(),
        p.current && (queueMicrotask( () => {
            var C;
            (C = window.MotionHandoffMarkAsComplete) == null || C.call(window, m)
        }
        ),
        p.current = !1),
        x.enteringChildren = void 0)
    }
    ),
    x
}
function zM(e, t, n, r) {
    const {layoutId: o, layout: i, drag: s, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutCrossfade: c} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : p1(e.parent)),
    e.projection.setOptions({
        layoutId: o,
        layout: i,
        alwaysMeasureLayout: !!s || a && qr(a),
        visualElement: e,
        animationType: typeof i == "string" ? i : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}
function p1(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : p1(e.parent)
}
function Lu(e, {forwardMotionProps: t=!1, type: n}={}, r, o) {
    r && SM(r);
    const i = n ? n === "svg" : ih(e)
      , s = i ? IM : OM;
    function a(u, c) {
        let d;
        const f = {
            ...S.useContext(s1),
            ...u,
            layoutId: BM(u)
        }
          , {isStatic: h} = f
          , x = PM(u)
          , g = s(u, h);
        if (!h && Lx) {
            $M();
            const w = UM(f);
            d = w.MeasureLayout,
            x.visualElement = FM(e, g, f, o, w.ProjectionNode, i)
        }
        return v.jsxs(Ol.Provider, {
            value: x,
            children: [d && x.visualElement ? v.jsx(d, {
                visualElement: x.visualElement,
                ...f
            }) : null, jM(e, u, VM(g, x.visualElement, c), g, h, t, i)]
        })
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    const l = S.forwardRef(a);
    return l[_M] = e,
    l
}
function BM({layoutId: e}) {
    const t = S.useContext(Dx).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function $M(e, t) {
    S.useContext(a1).strict
}
function UM(e) {
    const t = l1()
      , {drag: n, layout: r} = t;
    if (!n && !r)
        return {};
    const o = {
        ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? o.MeasureLayout : void 0,
        ProjectionNode: o.ProjectionNode
    }
}
function WM(e, t) {
    if (typeof Proxy > "u")
        return Lu;
    const n = new Map
      , r = (i, s) => Lu(i, s, e, t)
      , o = (i, s) => r(i, s);
    return new Proxy(o,{
        get: (i, s) => s === "create" ? r : (n.has(s) || n.set(s, Lu(s, void 0, e, t)),
        n.get(s))
    })
}
const HM = (e, t) => t.isSVG ?? ih(e) ? new AR(t) : new bR(t,{
    allowProjection: e !== S.Fragment
});
class KM extends hr {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = DR(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        Dl(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this)
    }
}
let GM = 0;
class QM extends hr {
    constructor() {
        super(...arguments),
        this.id = GM++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        const o = this.node.animationState.setActive("exit", !t);
        n && !t && o.then( () => {
            n(this.id)
        }
        )
    }
    mount() {
        const {register: t, onExitComplete: n} = this.node.presenceContext || {};
        n && n(this.id),
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const YM = {
    animation: {
        Feature: KM
    },
    exit: {
        Feature: QM
    }
};
function ys(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const qM = e => t => Zf(t) && e(t, ys(t));
function Mi(e, t, n, r) {
    return rs(e, t, qM(n), r)
}
const m1 = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , yg = (e, t) => Math.abs(e - t);
function XM(e, t) {
    const n = yg(e.x, t.x)
      , r = yg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const vg = new Set(["auto", "scroll"]);
class g1 {
    constructor(t, n, {transformPagePoint: r, contextWindow: o=window, dragSnapToOrigin: i=!1, distanceThreshold: s=3, element: a}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = h => {
            this.handleScroll(h.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const h = Iu(this.lastMoveEventInfo, this.history)
              , x = this.startEvent !== null
              , g = XM(h.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!x && !g)
                return;
            const {point: w} = h
              , {timestamp: m} = Re;
            this.history.push({
                ...w,
                timestamp: m
            });
            const {onStart: p, onMove: y} = this.handlers;
            x || (p && p(this.lastMoveEvent, h),
            this.startEvent = this.lastMoveEvent),
            y && y(this.lastMoveEvent, h)
        }
        ,
        this.handlePointerMove = (h, x) => {
            this.lastMoveEvent = h,
            this.lastMoveEventInfo = Ou(x, this.transformPagePoint),
            oe.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (h, x) => {
            this.end();
            const {onEnd: g, onSessionEnd: w, resumeAnimation: m} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && m && m(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const p = Iu(h.type === "pointercancel" ? this.lastMoveEventInfo : Ou(x, this.transformPagePoint), this.history);
            this.startEvent && g && g(h, p),
            w && w(h, p)
        }
        ,
        !Zf(t))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = n,
        this.transformPagePoint = r,
        this.distanceThreshold = s,
        this.contextWindow = o || window;
        const l = ys(t)
          , u = Ou(l, this.transformPagePoint)
          , {point: c} = u
          , {timestamp: d} = Re;
        this.history = [{
            ...c,
            timestamp: d
        }];
        const {onSessionStart: f} = n;
        f && f(t, Iu(u, this.history)),
        this.removeListeners = ps(Mi(this.contextWindow, "pointermove", this.handlePointerMove), Mi(this.contextWindow, "pointerup", this.handlePointerUp), Mi(this.contextWindow, "pointercancel", this.handlePointerUp)),
        a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n; ) {
            const r = getComputedStyle(n);
            (vg.has(r.overflowX) || vg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }),
            n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n)
            return;
        const r = t === window
          , o = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: t.scrollLeft,
            y: t.scrollTop
        }
          , i = {
            x: o.x - n.x,
            y: o.y - n.y
        };
        i.x === 0 && i.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x,
        this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x,
        this.history[0].y -= i.y),
        this.scrollPositions.set(t, o),
        oe.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        ur(this.updatePoint)
    }
}
function Ou(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function xg(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function Iu({point: e}, t) {
    return {
        point: e,
        delta: xg(e, y1(t)),
        offset: xg(e, ZM(t)),
        velocity: JM(t, .1)
    }
}
function ZM(e) {
    return e[0]
}
function y1(e) {
    return e[e.length - 1]
}
function JM(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const o = y1(e);
    for (; n >= 0 && (r = e[n],
    !(o.timestamp - r.timestamp > bt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    r === e[0] && e.length > 2 && o.timestamp - r.timestamp > bt(t) * 2 && (r = e[1]);
    const i = xt(o.timestamp - r.timestamp);
    if (i === 0)
        return {
            x: 0,
            y: 0
        };
    const s = {
        x: (o.x - r.x) / i,
        y: (o.y - r.y) / i
    };
    return s.x === 1 / 0 && (s.x = 0),
    s.y === 1 / 0 && (s.y = 0),
    s
}
function ej(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? fe(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? fe(n, e, r.max) : Math.min(e, n)),
    e
}
function wg(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function tj(e, {top: t, left: n, bottom: r, right: o}) {
    return {
        x: wg(e.x, n, o),
        y: wg(e.y, t, r)
    }
}
function Sg(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function nj(e, t) {
    return {
        x: Sg(e.x, t.x),
        y: Sg(e.y, t.y)
    }
}
function rj(e, t) {
    let n = .5;
    const r = Ke(e)
      , o = Ke(t);
    return o > r ? n = Ji(t.min, t.max - r, e.min) : r > o && (n = Ji(e.min, e.max - o, t.min)),
    rn(0, 1, n)
}
function oj(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const yd = .35;
function ij(e=yd) {
    return e === !1 ? e = 0 : e === !0 && (e = yd),
    {
        x: bg(e, "left", "right"),
        y: bg(e, "top", "bottom")
    }
}
function bg(e, t, n) {
    return {
        min: Cg(e, t),
        max: Cg(e, n)
    }
}
function Cg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const sj = new WeakMap;
class aj {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Ce(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1, distanceThreshold: r}={}) {
        const {presenceContext: o} = this.visualElement;
        if (o && o.isPresent === !1)
            return;
        const i = d => {
            n && this.snapToCursor(ys(d).point),
            this.stopAnimation()
        }
          , s = (d, f) => {
            const {drag: h, dragPropagation: x, onDragStart: g} = this.getProps();
            if (h && !x && (this.openDragLock && this.openDragLock(),
            this.openDragLock = BN(h),
            !this.openDragLock))
                return;
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Gt(m => {
                let p = this.getAxisMotionValue(m).get() || 0;
                if (en.test(p)) {
                    const {projection: y} = this.visualElement;
                    if (y && y.layout) {
                        const b = y.layout.layoutBox[m];
                        b && (p = Ke(b) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[m] = p
            }
            ),
            g && oe.update( () => g(d, f), !1, !0),
            ud(this.visualElement, "transform");
            const {animationState: w} = this.visualElement;
            w && w.setActive("whileDrag", !0)
        }
          , a = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f;
            const {dragPropagation: h, dragDirectionLock: x, onDirectionLock: g, onDrag: w} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: m} = f;
            if (x && this.currentDirection === null) {
                this.currentDirection = uj(m),
                this.currentDirection !== null && g && g(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, m),
            this.updateAxis("y", f.point, m),
            this.visualElement.render(),
            w && oe.update( () => w(d, f), !1, !0)
        }
          , l = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.stop(d, f),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , u = () => {
            const {dragSnapToOrigin: d} = this.getProps();
            (d || this.constraints) && this.startAnimation({
                x: 0,
                y: 0
            })
        }
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new g1(t,{
            onSessionStart: i,
            onStart: s,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: m1(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent
          , o = n || this.latestPanInfo
          , i = this.isDragging;
        if (this.cancel(),
        !i || !o || !r)
            return;
        const {velocity: s} = o;
        this.startAnimation(s);
        const {onDragEnd: a} = this.getProps();
        a && oe.postRender( () => a(r, o))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.endPanSession();
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(),
        this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {drag: o} = this.getProps();
        if (!r || !Ks(t, o, this.currentDirection))
            return;
        const i = this.getAxisMotionValue(t);
        let s = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (s = ej(s, this.constraints[t], this.elastic[t])),
        i.set(s)
    }
    resolveConstraints() {
        var i;
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (i = this.visualElement.projection) == null ? void 0 : i.layout
          , o = this.constraints;
        t && qr(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = tj(r.layoutBox, t) : this.constraints = !1,
        this.elastic = ij(n),
        o !== this.constraints && !qr(t) && r && this.constraints && !this.hasMutatedConstraints && Gt(s => {
            this.constraints !== !1 && this.getAxisMotionValue(s) && (this.constraints[s] = oj(r.layoutBox[s], this.constraints[s]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !qr(t))
            return !1;
        const r = t.current;
        $o(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {projection: o} = this.visualElement;
        if (!o || !o.layout)
            return !1;
        const i = gR(r, o.root, this.visualElement.getTransformPagePoint());
        let s = nj(o.layout.layoutBox, i);
        if (n) {
            const a = n(hR(s));
            this.hasMutatedConstraints = !!a,
            a && (s = Vw(a))
        }
        return s
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: o, dragTransition: i, dragSnapToOrigin: s, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = Gt(c => {
            if (!Ks(c, n, this.currentDirection))
                return;
            let d = l && l[c] || {};
            s && (d = {
                min: 0,
                max: 0
            });
            const f = o ? 200 : 1e6
              , h = o ? 40 : 1e7
              , x = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: f,
                bounceDamping: h,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...d
            };
            return this.startAxisValueAnimation(c, x)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return ud(this.visualElement, t),
        r.start(Gf(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        Gt(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , o = r[n];
        return o || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        Gt(n => {
            const {drag: r} = this.getProps();
            if (!Ks(n, r, this.currentDirection))
                return;
            const {projection: o} = this.visualElement
              , i = this.getAxisMotionValue(n);
            if (o && o.layout) {
                const {min: s, max: a} = o.layout.layoutBox[n]
                  , l = i.get() || 0;
                i.set(t[n] - fe(s, a, .5) + l)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!qr(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const o = {
            x: 0,
            y: 0
        };
        Gt(s => {
            const a = this.getAxisMotionValue(s);
            if (a && this.constraints !== !1) {
                const l = a.get();
                o[s] = rj({
                    min: l,
                    max: l
                }, this.constraints[s])
            }
        }
        );
        const {transformTemplate: i} = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.constraints = !1,
        this.resolveConstraints(),
        Gt(s => {
            if (!Ks(s, t, null))
                return;
            const a = this.getAxisMotionValue(s)
              , {min: l, max: u} = this.constraints[s];
            a.set(fe(l, u, o[s]))
        }
        ),
        this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        sj.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Mi(t, "pointerdown", u => {
            const {drag: c, dragListener: d=!0} = this.getProps()
              , f = u.target
              , h = f !== t && GN(f);
            c && d && !h && this.start(u)
        }
        );
        let r;
        const o = () => {
            const {dragConstraints: u} = this.getProps();
            qr(u) && u.current && (this.constraints = this.resolveRefConstraints(),
            r || (r = lj(t, u.current, () => this.scalePositionWithinConstraints())))
        }
          , {projection: i} = this.visualElement
          , s = i.addEventListener("measure", o);
        i && !i.layout && (i.root && i.root.updateScroll(),
        i.updateLayout()),
        oe.read(o);
        const a = rs(window, "resize", () => this.scalePositionWithinConstraints())
          , l = i.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: c}) => {
            this.isDragging && c && (Gt(d => {
                const f = this.getAxisMotionValue(d);
                f && (this.originPoint[d] += u[d].translate,
                f.set(f.get() + u[d].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            a(),
            n(),
            s(),
            l && l(),
            r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: o=!1, dragConstraints: i=!1, dragElastic: s=yd, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: o,
            dragConstraints: i,
            dragElastic: s,
            dragMomentum: a
        }
    }
}
function Eg(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}
function lj(e, t, n) {
    const r = Dm(e, Eg(n))
      , o = Dm(t, Eg(n));
    return () => {
        r(),
        o()
    }
}
function Ks(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function uj(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class cj extends hr {
    constructor(t) {
        super(t),
        this.removeGroupControls = St,
        this.removeListeners = St,
        this.controls = new aj(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || St
    }
    update() {
        const {dragControls: t} = this.node.getProps()
          , {dragControls: n} = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession()
    }
}
const _u = e => (t, n) => {
    e && oe.update( () => e(t, n), !1, !0)
}
;
class dj extends hr {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = St
    }
    onPointerDown(t) {
        this.session = new g1(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: m1(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: o} = this.node.getProps();
        return {
            onSessionStart: _u(t),
            onStart: _u(n),
            onMove: _u(r),
            onEnd: (i, s) => {
                delete this.session,
                o && oe.postRender( () => o(i, s))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Mi(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
let Vu = !1;
class fj extends S.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: o} = this.props
          , {projection: i} = t;
        i && (n.group && n.group.add(i),
        r && r.register && o && r.register(i),
        Vu && i.root.didUpdate(),
        i.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        i.setOptions({
            ...i.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })),
        ha.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: o, isPresent: i} = this.props
          , {projection: s} = r;
        return s && (s.isPresent = i,
        t.layoutDependency !== n && s.setOptions({
            ...s.options,
            layoutDependency: n
        }),
        Vu = !0,
        o || t.layoutDependency !== n || n === void 0 || t.isPresent !== i ? s.willUpdate() : this.safeToRemove(),
        t.isPresent !== i && (i ? s.promote() : s.relegate() || oe.postRender( () => {
            const a = s.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        Xf.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: o} = t;
        Vu = !0,
        o && (o.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(o),
        r && r.deregister && r.deregister(o))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function v1(e) {
    const [t,n] = xM()
      , r = S.useContext(Dx);
    return v.jsx(fj, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: S.useContext(h1),
        isPresent: t,
        safeToRemove: n
    })
}
const hj = {
    pan: {
        Feature: dj
    },
    drag: {
        Feature: cj,
        ProjectionNode: i1,
        MeasureLayout: v1
    }
};
function Tg(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const o = "onHover" + n
      , i = r[o];
    i && oe.postRender( () => i(t, ys(t)))
}
class pj extends hr {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = UN(t, (n, r) => (Tg(this.node, r, "Start"),
        o => Tg(this.node, o, "End"))))
    }
    unmount() {}
}
class mj extends hr {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = ps(rs(this.node.current, "focus", () => this.onFocus()), rs(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function Pg(e, t, n) {
    const {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const o = "onTap" + (n === "End" ? "" : n)
      , i = r[o];
    i && oe.postRender( () => i(t, ys(t)))
}
class gj extends hr {
    mount() {
        const {current: t} = this.node;
        if (!t)
            return;
        const {globalTapTarget: n, propagate: r} = this.node.props;
        this.unmount = YN(t, (o, i) => (Pg(this.node, i, "Start"),
        (s, {success: a}) => Pg(this.node, s, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const vd = new WeakMap
  , Fu = new WeakMap
  , yj = e => {
    const t = vd.get(e.target);
    t && t(e)
}
  , vj = e => {
    e.forEach(yj)
}
;
function xj({root: e, ...t}) {
    const n = e || document;
    Fu.has(n) || Fu.set(n, {});
    const r = Fu.get(n)
      , o = JSON.stringify(t);
    return r[o] || (r[o] = new IntersectionObserver(vj,{
        root: e,
        ...t
    })),
    r[o]
}
function wj(e, t, n) {
    const r = xj(t);
    return vd.set(e, n),
    r.observe(e),
    () => {
        vd.delete(e),
        r.unobserve(e)
    }
}
const Sj = {
    some: 0,
    all: 1
};
class bj extends hr {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: o="some", once: i} = t
          , s = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof o == "number" ? o : Sj[o]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            i && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: d} = this.node.getProps()
              , f = u ? c : d;
            f && f(l)
        }
        ;
        return wj(this.node.current, s, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(Cj(t, n)) && this.startObserver()
    }
    unmount() {}
}
function Cj({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const Ej = {
    inView: {
        Feature: bj
    },
    tap: {
        Feature: gj
    },
    focus: {
        Feature: mj
    },
    hover: {
        Feature: pj
    }
}
  , Tj = {
    layout: {
        ProjectionNode: i1,
        MeasureLayout: v1
    }
}
  , Pj = {
    ...YM,
    ...Ej,
    ...hj,
    ...Tj
}
  , ze = WM(Pj, HM)
  , kj = "/assets/hero-bg-ep61Awfw.jpg"
  , Aj = () => v.jsxs("section", {
    className: "relative min-h-[90vh] flex items-center overflow-hidden pt-16",
    children: [v.jsxs("div", {
        className: "absolute inset-0",
        children: [v.jsx("img", {
            src: kj,
            alt: "",
            className: "h-full w-full object-cover"
        }), v.jsx("div", {
            className: "absolute inset-0 bg-navy-dark/80"
        })]
    }), v.jsx("div", {
        className: "container-narrow relative z-10 px-4 py-20 md:py-32",
        children: v.jsxs(ze.div, {
            initial: {
                opacity: 0,
                y: 30
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: .7
            },
            className: "max-w-3xl",
            children: [v.jsxs("h1", {
                className: "font-display text-4xl font-extrabold leading-tight text-primary-foreground md:text-5xl lg:text-6xl",
                children: ["We Help Our Preferred Contractors Access Better Pricing —", " ", v.jsx("span", {
                    className: "text-gradient",
                    children: "Transparently"
                })]
            }), v.jsx("p", {
                className: "mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 md:text-xl",
                children: "Collective buying power, price tracking, and corporate-level trade accounts — without lock-ins or obligations."
            }), v.jsxs("div", {
                className: "mt-8 flex flex-col gap-4 sm:flex-row",
                children: [v.jsx(tr, {
                    asChild: !0,
                    size: "lg",
                    className: "bg-accent text-accent-foreground text-base font-semibold hover:bg-amber-dark",
                    children: v.jsx("a", {
                        href: "#apply",
                        children: "Apply to Become a Preferred Contractor"
                    })
                }), v.jsx(tr, {
                    asChild: !0,
                    size: "lg",
                    variant: "outline",
                    className: "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
                    children: v.jsx("a", {
                        href: "#info",
                        children: "Request a Call-Back"
                    })
                })]
            }), v.jsxs("div", {
                className: "mt-10 flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70",
                children: [v.jsxs("span", {
                    className: "flex items-center gap-2",
                    children: [v.jsx(Ic, {
                        size: 16,
                        className: "text-accent"
                    }), " No lock-ins"]
                }), v.jsxs("span", {
                    className: "flex items-center gap-2",
                    children: [v.jsx(PE, {
                        size: 16,
                        className: "text-accent"
                    }), " No discount = no charge"]
                }), v.jsxs("span", {
                    className: "flex items-center gap-2",
                    children: [v.jsx(A0, {
                        size: 16,
                        className: "text-accent"
                    }), " Optional price-change alerts"]
                })]
            })]
        })
    })]
})
  , Nj = [{
    icon: M0,
    title: "Join as a Preferred Contractor",
    desc: "Independent contractors choose to participate together, pooling purchasing volume nationally."
}, {
    icon: ME,
    title: "Order Through National Accounts",
    desc: "Purchase through Affiliate Warehouse-enabled wholesaler accounts. Aggregated volumes may unlock pricing typically available to larger operators."
}, {
    icon: CE,
    title: "Compare Pricing Anytime",
    desc: "Compare your Affiliate Warehouse pricing against your original trade accounts at any time — full transparency."
}, {
    icon: A0,
    title: "Get Price-Change Alerts",
    desc: "Optional email notifications when prices increase or decrease compared to prior purchases."
}, {
    icon: Fa,
    title: "Only Pay When You Save",
    desc: "No discount, no charge. Fees apply only on verified savings — your interests are always aligned."
}]
  , Rj = () => v.jsx("section", {
    id: "how-it-works",
    className: "section-padding bg-background",
    children: v.jsxs("div", {
        className: "container-narrow",
        children: [v.jsxs(ze.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            className: "text-center",
            children: [v.jsx("h2", {
                className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                children: "How It Works"
            }), v.jsx("p", {
                className: "mx-auto mt-4 max-w-2xl text-muted-foreground",
                children: "A straightforward process designed to save you money without changing how you work."
            })]
        }), v.jsx("div", {
            className: "mt-14 grid gap-8 md:grid-cols-5",
            children: Nj.map( (e, t) => v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    delay: t * .1
                },
                className: "card-elevated text-center",
                children: [v.jsx("div", {
                    className: "mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/15",
                    children: v.jsx(e.icon, {
                        size: 24,
                        className: "text-accent"
                    })
                }), v.jsxs("div", {
                    className: "mb-1 text-xs font-semibold text-accent",
                    children: ["Step ", t + 1]
                }), v.jsx("h3", {
                    className: "font-display text-base font-bold text-foreground",
                    children: e.title
                }), v.jsx("p", {
                    className: "mt-2 text-sm text-muted-foreground",
                    children: e.desc
                })]
            }, t))
        })]
    })
})
  , Mj = [{
    icon: EE,
    title: "Pricing Monitored Over Time",
    desc: "Our system tracks pricing on your repeat purchases so you always know where things stand."
}, {
    icon: DE,
    title: "Price Decrease Notifications",
    desc: "Get notified when prices drop — so you can lock in better rates for upcoming jobs."
}, {
    icon: R0,
    title: "Price Increase Alerts",
    desc: "Know when prices are going up so you can adjust quotes and protect your margins."
}, {
    icon: N0,
    title: "Improved Visibility",
    desc: "Supports quoting accuracy and cost control across repeat purchases."
}]
  , jj = () => v.jsx("section", {
    id: "price-tracking",
    className: "section-padding bg-surface",
    children: v.jsxs("div", {
        className: "container-narrow",
        children: [v.jsxs(ze.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            className: "text-center",
            children: [v.jsx("h2", {
                className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                children: "Price Tracking & Notifications"
            }), v.jsx("p", {
                className: "mx-auto mt-4 max-w-2xl text-muted-foreground",
                children: "Stay informed on every purchase. Optional alerts keep you ahead of market movements."
            })]
        }), v.jsx("div", {
            className: "mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4",
            children: Mj.map( (e, t) => v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    delay: t * .1
                },
                className: "card-elevated",
                children: [v.jsx("div", {
                    className: "mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15",
                    children: v.jsx(e.icon, {
                        size: 20,
                        className: "text-accent"
                    })
                }), v.jsx("h3", {
                    className: "font-display text-base font-bold text-foreground",
                    children: e.title
                }), v.jsx("p", {
                    className: "mt-2 text-sm text-muted-foreground",
                    children: e.desc
                })]
            }, t))
        })]
    })
})
  , Dj = () => v.jsxs(v.Fragment, {
    children: [v.jsx("section", {
        className: "section-padding bg-background",
        children: v.jsx("div", {
            className: "container-narrow",
            children: v.jsx(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                children: v.jsxs("div", {
                    className: "grid items-center gap-12 md:grid-cols-2",
                    children: [v.jsxs("div", {
                        children: [v.jsx("h2", {
                            className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                            children: "Pricing Transparency & Comparison"
                        }), v.jsx("p", {
                            className: "mt-4 text-muted-foreground leading-relaxed",
                            children: "As a preferred contractor, you can do a side-by-side comparison with your existing trade accounts at any time. Same products, same suppliers — but with group leverage."
                        }), v.jsx("p", {
                            className: "mt-3 text-muted-foreground leading-relaxed",
                            children: "No obligation to use Affiliate Warehouse pricing if it's not better. You're in control."
                        })]
                    }), v.jsx("div", {
                        className: "grid gap-4 sm:grid-cols-2",
                        children: [{
                            icon: SE,
                            label: "Side-by-side comparison"
                        }, {
                            icon: Fa,
                            label: "Same products & suppliers"
                        }, {
                            icon: NE,
                            label: "Group leverage pricing"
                        }, {
                            icon: Op,
                            label: "No obligation if not better"
                        }].map( (e, t) => v.jsxs("div", {
                            className: "card-elevated flex items-start gap-3",
                            children: [v.jsx(e.icon, {
                                size: 20,
                                className: "mt-0.5 shrink-0 text-accent"
                            }), v.jsx("span", {
                                className: "text-sm font-medium text-foreground",
                                children: e.label
                            })]
                        }, t))
                    })]
                })
            })
        })
    }), v.jsx("section", {
        id: "fees",
        className: "section-padding bg-surface",
        children: v.jsxs("div", {
            className: "container-narrow",
            children: [v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center",
                children: [v.jsx("h2", {
                    className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                    children: "Fees & Aligned Incentives"
                }), v.jsx("p", {
                    className: "mx-auto mt-4 max-w-2xl text-muted-foreground",
                    children: "Our fee structure is designed so we only succeed when you do."
                })]
            }), v.jsxs("div", {
                className: "mx-auto mt-12 max-w-xl rounded-2xl border-2 border-accent/30 bg-card p-8 text-center shadow-sm",
                children: [v.jsx("div", {
                    className: "text-sm font-semibold text-accent uppercase tracking-wider",
                    children: "When a Discount Is Achieved"
                }), v.jsx("div", {
                    className: "mt-4 font-display text-5xl font-extrabold text-foreground",
                    children: "1.1%"
                }), v.jsx("div", {
                    className: "mt-1 text-muted-foreground",
                    children: "of verified discount retained by Affiliate Warehouse"
                }), v.jsxs("div", {
                    className: "mt-6 rounded-lg bg-muted p-4 text-sm text-foreground",
                    children: [v.jsx("strong", {
                        children: "You keep the remainder."
                    }), " Fees billed monthly only on verified savings."]
                }), v.jsxs("div", {
                    className: "mt-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent",
                    children: [v.jsx(Op, {
                        size: 16
                    }), " No discount = No charge"]
                })]
            })]
        })
    }), v.jsx("section", {
        className: "section-padding bg-background",
        children: v.jsxs("div", {
            className: "container-narrow",
            children: [v.jsx(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center",
                children: v.jsx("h2", {
                    className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                    children: "No Lock-Ins. Ever."
                })
            }), v.jsx("div", {
                className: "mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2 md:grid-cols-4",
                children: ["No contracts", "No minimum spend", "No exclusivity", "Stop using at any time"].map( (e, t) => v.jsxs(ze.div, {
                    initial: {
                        opacity: 0,
                        y: 10
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .08
                    },
                    className: "card-elevated text-center",
                    children: [v.jsx(Fa, {
                        size: 28,
                        className: "mx-auto mb-3 text-accent"
                    }), v.jsx("span", {
                        className: "font-display text-sm font-bold text-foreground",
                        children: e
                    })]
                }, t))
            })]
        })
    })]
})
  , Lj = () => v.jsxs(v.Fragment, {
    children: [v.jsx("section", {
        id: "wholesalers",
        className: "section-padding bg-primary text-primary-foreground",
        children: v.jsxs("div", {
            className: "container-narrow",
            children: [v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center",
                children: [v.jsx("h2", {
                    className: "font-display text-3xl font-bold md:text-4xl",
                    children: "Wholesaler Alignment & Industry-Safe Positioning"
                }), v.jsx("p", {
                    className: "mx-auto mt-4 max-w-2xl text-primary-foreground/75",
                    children: "This is collaboration and efficiency — not disruption. Affiliate Warehouse operates within existing wholesaler systems and terms."
                })]
            }), v.jsx("div", {
                className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
                children: [{
                    icon: Ic,
                    title: "Within Existing Systems",
                    desc: "Pricing and availability are set solely by wholesalers. No circumvention or alteration of supplier terms."
                }, {
                    icon: kE,
                    title: "Fully Traceable",
                    desc: "All purchases remain job-coded, fully traceable, and processed through normal wholesaler channels."
                }, {
                    icon: Ip,
                    title: "Voluntary & Non-Exclusive",
                    desc: "Participation is voluntary. No reselling of goods. No forced discounts. Complete supplier autonomy."
                }].map( (e, t) => v.jsxs(ze.div, {
                    initial: {
                        opacity: 0,
                        y: 15
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .1
                    },
                    className: "rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6",
                    children: [v.jsx(e.icon, {
                        size: 24,
                        className: "mb-3 text-accent"
                    }), v.jsx("h3", {
                        className: "font-display text-base font-bold",
                        children: e.title
                    }), v.jsx("p", {
                        className: "mt-2 text-sm text-primary-foreground/70",
                        children: e.desc
                    })]
                }, t))
            })]
        })
    }), v.jsx("section", {
        className: "section-padding bg-surface",
        children: v.jsx("div", {
            className: "container-narrow",
            children: v.jsx(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                children: v.jsxs("div", {
                    className: "grid items-center gap-12 md:grid-cols-2",
                    children: [v.jsxs("div", {
                        children: [v.jsx("h2", {
                            className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                            children: "Collective Buying, Explained"
                        }), v.jsx("p", {
                            className: "mt-4 text-muted-foreground leading-relaxed",
                            children: "Independent preferred contractors choosing to buy together. Not a co-op, not a reseller — just smart, efficient procurement that benefits both contractors and suppliers."
                        }), v.jsx("ul", {
                            className: "mt-6 space-y-3",
                            children: [{
                                icon: M0,
                                text: "Independent contractors, unified volume"
                            }, {
                                icon: N0,
                                text: "Improved efficiency and visibility"
                            }, {
                                icon: R0,
                                text: "Access to pricing tiers via volume and consistency"
                            }, {
                                icon: Ip,
                                text: "Benefits both contractors and suppliers"
                            }].map( (e, t) => v.jsxs("li", {
                                className: "flex items-center gap-3 text-sm text-foreground",
                                children: [v.jsx(e.icon, {
                                    size: 18,
                                    className: "shrink-0 text-accent"
                                }), e.text]
                            }, t))
                        })]
                    }), v.jsxs("div", {
                        className: "rounded-xl border border-accent/20 bg-surface-alt p-8",
                        children: [v.jsx("h3", {
                            className: "font-display text-lg font-bold text-foreground",
                            children: "Compliance & Ethics"
                        }), v.jsx("ul", {
                            className: "mt-4 space-y-3 text-sm text-muted-foreground",
                            children: ["Procurement support and price-monitoring service", "No resale of goods", "No alteration of wholesaler terms", "Voluntary participation", "Transparent comparison encouraged"].map( (e, t) => v.jsxs("li", {
                                className: "flex items-start gap-2",
                                children: [v.jsx(Ic, {
                                    size: 16,
                                    className: "mt-0.5 shrink-0 text-accent"
                                }), e]
                            }, t))
                        })]
                    })]
                })
            })
        })
    })]
})
  , Oj = [{
    name: "Mark T.",
    business: "Sparks Electrical Services",
    rating: 5,
    text: "Saved us over $4,000 in the first quarter. No hassle, no changes to how we order. Just better pricing."
}, {
    name: "Sarah K.",
    business: "CoolAir HVAC Solutions",
    rating: 5,
    text: "The price tracking alone is worth it. We know exactly where our margins stand before quoting now."
}, {
    name: "James R.",
    business: "SunPower Solar Installations",
    rating: 4,
    text: "Simple onboarding, great support team. The fact that there's no lock-in made it an easy decision."
}, {
    name: "Dave L.",
    business: "Wired Up Electrical",
    rating: 5,
    text: "We were skeptical at first, but the side-by-side comparison spoke for itself. Genuine savings."
}]
  , Ij = () => v.jsx("section", {
    className: "section-padding bg-background",
    children: v.jsxs("div", {
        className: "container-narrow",
        children: [v.jsxs(ze.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            className: "text-center",
            children: [v.jsx("h2", {
                className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                children: "What Contractors Are Saying"
            }), v.jsx("p", {
                className: "mx-auto mt-4 max-w-xl text-muted-foreground",
                children: "Real feedback from trade businesses using Affiliate Warehouse."
            })]
        }), v.jsx("div", {
            className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
            children: Oj.map( (e, t) => v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 15
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    delay: t * .08
                },
                className: "card-elevated",
                children: [v.jsx("div", {
                    className: "flex gap-0.5",
                    children: Array.from({
                        length: 5
                    }).map( (n, r) => v.jsx(jE, {
                        size: 16,
                        className: r < e.rating ? "fill-accent text-accent" : "text-border"
                    }, r))
                }), v.jsxs("p", {
                    className: "mt-3 text-sm text-muted-foreground leading-relaxed",
                    children: ['"', e.text, '"']
                }), v.jsxs("div", {
                    className: "mt-4 border-t border-border pt-3",
                    children: [v.jsx("div", {
                        className: "text-sm font-semibold text-foreground",
                        children: e.name
                    }), v.jsx("div", {
                        className: "text-xs text-muted-foreground",
                        children: e.business
                    })]
                })]
            }, t))
        })]
    })
});
var Il = "Collapsible"
  , [_j,x1] = Go(Il)
  , [Vj,sh] = _j(Il)
  , w1 = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, open: r, defaultOpen: o, disabled: i, onOpenChange: s, ...a} = e
      , [l,u] = xl({
        prop: r,
        defaultProp: o ?? !1,
        onChange: s,
        caller: Il
    });
    return v.jsx(Vj, {
        scope: n,
        disabled: i,
        contentId: U0(),
        open: l,
        onOpenToggle: S.useCallback( () => u(c => !c), [u]),
        children: v.jsx(Pe.div, {
            "data-state": lh(l),
            "data-disabled": i ? "" : void 0,
            ...a,
            ref: t
        })
    })
}
);
w1.displayName = Il;
var S1 = "CollapsibleTrigger"
  , b1 = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, ...r} = e
      , o = sh(S1, n);
    return v.jsx(Pe.button, {
        type: "button",
        "aria-controls": o.contentId,
        "aria-expanded": o.open || !1,
        "data-state": lh(o.open),
        "data-disabled": o.disabled ? "" : void 0,
        disabled: o.disabled,
        ...r,
        ref: t,
        onClick: xe(e.onClick, o.onOpenToggle)
    })
}
);
b1.displayName = S1;
var ah = "CollapsibleContent"
  , C1 = S.forwardRef( (e, t) => {
    const {forceMount: n, ...r} = e
      , o = sh(ah, e.__scopeCollapsible);
    return v.jsx(vl, {
        present: n || o.open,
        children: ({present: i}) => v.jsx(Fj, {
            ...r,
            ref: t,
            present: i
        })
    })
}
);
C1.displayName = ah;
var Fj = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, present: r, children: o, ...i} = e
      , s = sh(ah, n)
      , [a,l] = S.useState(r)
      , u = S.useRef(null)
      , c = ct(t, u)
      , d = S.useRef(0)
      , f = d.current
      , h = S.useRef(0)
      , x = h.current
      , g = s.open || a
      , w = S.useRef(g)
      , m = S.useRef(void 0);
    return S.useEffect( () => {
        const p = requestAnimationFrame( () => w.current = !1);
        return () => cancelAnimationFrame(p)
    }
    , []),
    tn( () => {
        const p = u.current;
        if (p) {
            m.current = m.current || {
                transitionDuration: p.style.transitionDuration,
                animationName: p.style.animationName
            },
            p.style.transitionDuration = "0s",
            p.style.animationName = "none";
            const y = p.getBoundingClientRect();
            d.current = y.height,
            h.current = y.width,
            w.current || (p.style.transitionDuration = m.current.transitionDuration,
            p.style.animationName = m.current.animationName),
            l(r)
        }
    }
    , [s.open, r]),
    v.jsx(Pe.div, {
        "data-state": lh(s.open),
        "data-disabled": s.disabled ? "" : void 0,
        id: s.contentId,
        hidden: !g,
        ...i,
        ref: c,
        style: {
            "--radix-collapsible-content-height": f ? `${f}px` : void 0,
            "--radix-collapsible-content-width": x ? `${x}px` : void 0,
            ...e.style
        },
        children: g && o
    })
}
);
function lh(e) {
    return e ? "open" : "closed"
}
var zj = w1
  , Bj = b1
  , $j = C1
  , Uj = S.createContext(void 0);
function Wj(e) {
    const t = S.useContext(Uj);
    return e || t || "ltr"
}
var Wt = "Accordion"
  , Hj = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"]
  , [uh,Kj,Gj] = Jv(Wt)
  , [_l,SD] = Go(Wt, [Gj, x1])
  , ch = x1()
  , E1 = R.forwardRef( (e, t) => {
    const {type: n, ...r} = e
      , o = r
      , i = r;
    return v.jsx(uh.Provider, {
        scope: e.__scopeAccordion,
        children: n === "multiple" ? v.jsx(Xj, {
            ...i,
            ref: t
        }) : v.jsx(qj, {
            ...o,
            ref: t
        })
    })
}
);
E1.displayName = Wt;
var [T1,Qj] = _l(Wt)
  , [P1,Yj] = _l(Wt, {
    collapsible: !1
})
  , qj = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: o= () => {}
    , collapsible: i=!1, ...s} = e
      , [a,l] = xl({
        prop: n,
        defaultProp: r ?? "",
        onChange: o,
        caller: Wt
    });
    return v.jsx(T1, {
        scope: e.__scopeAccordion,
        value: R.useMemo( () => a ? [a] : [], [a]),
        onItemOpen: l,
        onItemClose: R.useCallback( () => i && l(""), [i, l]),
        children: v.jsx(P1, {
            scope: e.__scopeAccordion,
            collapsible: i,
            children: v.jsx(k1, {
                ...s,
                ref: t
            })
        })
    })
}
)
  , Xj = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: o= () => {}
    , ...i} = e
      , [s,a] = xl({
        prop: n,
        defaultProp: r ?? [],
        onChange: o,
        caller: Wt
    })
      , l = R.useCallback(c => a( (d=[]) => [...d, c]), [a])
      , u = R.useCallback(c => a( (d=[]) => d.filter(f => f !== c)), [a]);
    return v.jsx(T1, {
        scope: e.__scopeAccordion,
        value: s,
        onItemOpen: l,
        onItemClose: u,
        children: v.jsx(P1, {
            scope: e.__scopeAccordion,
            collapsible: !0,
            children: v.jsx(k1, {
                ...i,
                ref: t
            })
        })
    })
}
)
  , [Zj,Vl] = _l(Wt)
  , k1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, disabled: r, dir: o, orientation: i="vertical", ...s} = e
      , a = R.useRef(null)
      , l = ct(a, t)
      , u = Kj(n)
      , d = Wj(o) === "ltr"
      , f = xe(e.onKeyDown, h => {
        var P;
        if (!Hj.includes(h.key))
            return;
        const x = h.target
          , g = u().filter(M => {
            var j;
            return !((j = M.ref.current) != null && j.disabled)
        }
        )
          , w = g.findIndex(M => M.ref.current === x)
          , m = g.length;
        if (w === -1)
            return;
        h.preventDefault();
        let p = w;
        const y = 0
          , b = m - 1
          , C = () => {
            p = w + 1,
            p > b && (p = y)
        }
          , E = () => {
            p = w - 1,
            p < y && (p = b)
        }
        ;
        switch (h.key) {
        case "Home":
            p = y;
            break;
        case "End":
            p = b;
            break;
        case "ArrowRight":
            i === "horizontal" && (d ? C() : E());
            break;
        case "ArrowDown":
            i === "vertical" && C();
            break;
        case "ArrowLeft":
            i === "horizontal" && (d ? E() : C());
            break;
        case "ArrowUp":
            i === "vertical" && E();
            break
        }
        const T = p % m;
        (P = g[T].ref.current) == null || P.focus()
    }
    );
    return v.jsx(Zj, {
        scope: n,
        disabled: r,
        direction: o,
        orientation: i,
        children: v.jsx(uh.Slot, {
            scope: n,
            children: v.jsx(Pe.div, {
                ...s,
                "data-orientation": i,
                ref: l,
                onKeyDown: r ? void 0 : f
            })
        })
    })
}
)
  , tl = "AccordionItem"
  , [Jj,dh] = _l(tl)
  , A1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, value: r, ...o} = e
      , i = Vl(tl, n)
      , s = Qj(tl, n)
      , a = ch(n)
      , l = U0()
      , u = r && s.value.includes(r) || !1
      , c = i.disabled || e.disabled;
    return v.jsx(Jj, {
        scope: n,
        open: u,
        disabled: c,
        triggerId: l,
        children: v.jsx(zj, {
            "data-orientation": i.orientation,
            "data-state": L1(u),
            ...a,
            ...o,
            ref: t,
            disabled: c,
            open: u,
            onOpenChange: d => {
                d ? s.onItemOpen(r) : s.onItemClose(r)
            }
        })
    })
}
);
A1.displayName = tl;
var N1 = "AccordionHeader"
  , R1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = Vl(Wt, n)
      , i = dh(N1, n);
    return v.jsx(Pe.h3, {
        "data-orientation": o.orientation,
        "data-state": L1(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        ...r,
        ref: t
    })
}
);
R1.displayName = N1;
var xd = "AccordionTrigger"
  , M1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = Vl(Wt, n)
      , i = dh(xd, n)
      , s = Yj(xd, n)
      , a = ch(n);
    return v.jsx(uh.ItemSlot, {
        scope: n,
        children: v.jsx(Bj, {
            "aria-disabled": i.open && !s.collapsible || void 0,
            "data-orientation": o.orientation,
            id: i.triggerId,
            ...a,
            ...r,
            ref: t
        })
    })
}
);
M1.displayName = xd;
var j1 = "AccordionContent"
  , D1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = Vl(Wt, n)
      , i = dh(j1, n)
      , s = ch(n);
    return v.jsx($j, {
        role: "region",
        "aria-labelledby": i.triggerId,
        "data-orientation": o.orientation,
        ...s,
        ...r,
        ref: t,
        style: {
            "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
            "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
            ...e.style
        }
    })
}
);
D1.displayName = j1;
function L1(e) {
    return e ? "open" : "closed"
}
var eD = E1
  , tD = A1
  , nD = R1
  , O1 = M1
  , I1 = D1;
const rD = eD
  , _1 = S.forwardRef( ({className: e, ...t}, n) => v.jsx(tD, {
    ref: n,
    className: ht("border-b", e),
    ...t
}));
_1.displayName = "AccordionItem";
const V1 = S.forwardRef( ({className: e, children: t, ...n}, r) => v.jsx(nD, {
    className: "flex",
    children: v.jsxs(O1, {
        ref: r,
        className: ht("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", e),
        ...n,
        children: [t, v.jsx(TE, {
            className: "h-4 w-4 shrink-0 transition-transform duration-200"
        })]
    })
}));
V1.displayName = O1.displayName;
const F1 = S.forwardRef( ({className: e, children: t, ...n}, r) => v.jsx(I1, {
    ref: r,
    className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...n,
    children: v.jsx("div", {
        className: ht("pb-4 pt-0", e),
        children: t
    })
}));
F1.displayName = I1.displayName;
const oD = [{
    q: "What wholesaler accounts do I get access to?",
    a: "TradeZone, Ideal Electrical, and Voltex."
}, {
    q: "How does Affiliate Warehouse make money?",
    a: "We retain 1.1% of the verified discount only. No discount, no charge."
}, {
    q: "Am I locked in?",
    a: "No. There are no contracts, no minimum spend, no exclusivity. You can stop using the service at any time."
}, {
    q: "How do I know pricing is improving?",
    a: "You can compare your Affiliate Warehouse pricing against your original trade accounts at any time. Full transparency."
}, {
    q: "Is this compliant with supplier systems?",
    a: "Yes — all purchases are processed through existing wholesaler systems with full traceability. Same backend access, same job-coding, same channels."
}, {
    q: "What if it stops being useful?",
    a: "Stop using it at any time. No contracts, no penalties, no lock-ins."
}, {
    q: "How are better prices achieved?",
    a: "Aggregated purchasing volume across our independent preferred contractors nationally. By narrowing where we buy as a group, we can collaboratively achieve better pricing structures."
}]
  , iD = () => v.jsx("section", {
    id: "faq",
    className: "section-padding bg-surface",
    children: v.jsxs("div", {
        className: "container-narrow",
        children: [v.jsx(ze.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            className: "text-center",
            children: v.jsx("h2", {
                className: "font-display text-3xl font-bold text-foreground md:text-4xl",
                children: "Frequently Asked Questions"
            })
        }), v.jsx("div", {
            className: "mx-auto mt-10 max-w-3xl",
            children: v.jsx(rD, {
                type: "single",
                collapsible: !0,
                className: "space-y-3",
                children: oD.map( (e, t) => v.jsxs(_1, {
                    value: `faq-${t}`,
                    className: "rounded-lg border border-border bg-card px-5",
                    children: [v.jsx(V1, {
                        className: "font-display text-sm font-semibold text-foreground hover:no-underline md:text-base",
                        children: e.q
                    }), v.jsx(F1, {
                        className: "text-sm text-muted-foreground leading-relaxed",
                        children: e.a
                    })]
                }, t))
            })
        })]
    })
})
  , rt = S.forwardRef( ({className: e, type: t, ...n}, r) => v.jsx("input", {
    type: t,
    className: ht("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
    ref: r,
    ...n
}));
rt.displayName = "Input";
const z1 = S.forwardRef( ({className: e, ...t}, n) => v.jsx("textarea", {
    className: ht("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
    ref: n,
    ...t
}));
z1.displayName = "Textarea";
const sD = () => {
    const [e,t] = S.useState("contractor")
      , [n,r] = S.useState(null)
      , {toast: o} = qv()
      , i = (l, u) => {
        l.preventDefault(),
        r(u),
        o({
            title: "Submission received",
            description: "We'll be in touch shortly."
        })
    }
      , s = [{
        id: "contractor",
        label: "Preferred Contractor",
        icon: LE
    }, {
        id: "info",
        label: "Request a Call-Back",
        icon: RE
    }, {
        id: "wholesaler",
        label: "Wholesaler Interest",
        icon: bE
    }]
      , a = {
        contractor: "Thanks — your details have been received. We'll review your application and call you at your scheduled time to walk through the Affiliate Warehouse onboarding process and answer any questions.",
        info: "Thanks for booking in. We'll review your details and give you a call at your selected time to walk you through how Affiliate Warehouse works and answer any questions.",
        wholesaler: "Thanks — we've received your details. We'll review the information provided and call you at your scheduled time to discuss the Affiliate Warehouse model and next steps."
    };
    return v.jsx("section", {
        id: "apply",
        className: "section-padding bg-primary text-primary-foreground",
        children: v.jsxs("div", {
            className: "container-narrow",
            children: [v.jsxs(ze.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center",
                children: [v.jsx("h2", {
                    className: "font-display text-3xl font-bold md:text-4xl",
                    children: "Get Started Today"
                }), v.jsx("p", {
                    className: "mx-auto mt-4 max-w-xl text-primary-foreground/75",
                    children: "Choose the pathway that suits you. No discount, no charge."
                })]
            }), v.jsxs("div", {
                className: "mx-auto mt-10 max-w-2xl",
                children: [v.jsx("div", {
                    className: "flex flex-col gap-2 sm:flex-row sm:gap-0 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-1",
                    children: s.map(l => v.jsxs("button", {
                        onClick: () => {
                            t(l.id),
                            r(null)
                        }
                        ,
                        className: `flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${e === l.id ? "bg-accent text-accent-foreground" : "text-primary-foreground/70 hover:text-primary-foreground"}`,
                        children: [v.jsx(l.icon, {
                            size: 16
                        }), l.label]
                    }, l.id))
                }), v.jsx("div", {
                    className: "mt-8 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 md:p-8",
                    children: n === e ? v.jsxs("div", {
                        className: "py-8 text-center",
                        children: [v.jsx(Fa, {
                            size: 48,
                            className: "mx-auto mb-4 text-accent"
                        }), v.jsx("p", {
                            className: "text-primary-foreground/90 leading-relaxed max-w-md mx-auto",
                            children: a[e]
                        })]
                    }) : v.jsxs(v.Fragment, {
                        children: [e === "contractor" && v.jsxs("form", {
                            onSubmit: l => i(l, "contractor"),
                            className: "space-y-4",
                            children: [v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    placeholder: "Business Name",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    placeholder: "Contact Name",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    type: "tel",
                                    placeholder: "Mobile",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    type: "email",
                                    placeholder: "Email",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsx("p", {
                                className: "text-xs text-primary-foreground/50",
                                children: "No discount, no charge. Compare pricing with your existing accounts anytime."
                            }), v.jsx(tr, {
                                type: "submit",
                                className: "w-full bg-accent text-accent-foreground hover:bg-amber-dark text-base font-semibold",
                                children: "Submit Application"
                            })]
                        }), e === "info" && v.jsxs("form", {
                            onSubmit: l => i(l, "info"),
                            className: "space-y-4",
                            id: "info",
                            children: [v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    placeholder: "Name",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    placeholder: "Business",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    type: "tel",
                                    placeholder: "Phone",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    type: "email",
                                    placeholder: "Email",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsx("p", {
                                className: "text-xs text-primary-foreground/50",
                                children: "No discount, no charge. You're free to compare pricing against your current suppliers."
                            }), v.jsx(tr, {
                                type: "submit",
                                className: "w-full bg-accent text-accent-foreground hover:bg-amber-dark text-base font-semibold",
                                children: "Request a Call-Back"
                            })]
                        }), e === "wholesaler" && v.jsxs("form", {
                            onSubmit: l => i(l, "wholesaler"),
                            className: "space-y-4",
                            children: [v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    placeholder: "Company Name",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    placeholder: "Contact Name",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsxs("div", {
                                className: "grid gap-4 sm:grid-cols-2",
                                children: [v.jsx(rt, {
                                    type: "email",
                                    placeholder: "Email",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                }), v.jsx(rt, {
                                    type: "tel",
                                    placeholder: "Phone",
                                    required: !0,
                                    className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                                })]
                            }), v.jsx(z1, {
                                placeholder: "Optional message",
                                rows: 3,
                                className: "bg-primary-foreground/10 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/40"
                            }), v.jsx(tr, {
                                type: "submit",
                                className: "w-full bg-accent text-accent-foreground hover:bg-amber-dark text-base font-semibold",
                                children: "Submit Expression of Interest"
                            })]
                        })]
                    })
                })]
            })]
        })
    })
}
  , aD = () => v.jsx("section", {
    className: "bg-muted px-4 py-10",
    children: v.jsxs("div", {
        className: "container-narrow",
        children: [v.jsx("h3", {
            className: "font-display text-sm font-bold text-foreground mb-3",
            children: "Disclaimer"
        }), v.jsx("p", {
            className: "text-xs text-muted-foreground leading-relaxed max-w-4xl",
            children: "Pricing and discounts are set by wholesalers and subject to change. No guaranteed savings on all products. Larger or high-volume items typically see stronger results. Savings vary by product, supplier, and market conditions. Fees only apply where verifiable savings occur. Participation is non-exclusive and voluntary. Affiliate Warehouse is a procurement support and price-monitoring service. Subject to supplier approval and terms."
        })]
    })
})
  , lD = () => v.jsxs("footer", {
    className: "bg-primary px-4 py-10 text-primary-foreground",
    children: [v.jsxs("div", {
        className: "container-narrow flex flex-col items-center justify-between gap-6 md:flex-row",
        children: [v.jsxs("div", {
            children: [v.jsxs("span", {
                className: "font-display text-lg font-bold",
                children: ["Affiliate", v.jsx("span", {
                    className: "text-accent",
                    children: "Warehouse"
                })]
            }), v.jsx("p", {
                className: "mt-1 text-xs text-primary-foreground/60",
                children: "Procurement support for Australian trade businesses."
            })]
        }), v.jsxs("div", {
            className: "flex gap-6 text-sm text-primary-foreground/60",
            children: [v.jsx("a", {
                href: "#how-it-works",
                className: "hover:text-primary-foreground transition-colors",
                children: "How It Works"
            }), v.jsx("a", {
                href: "#fees",
                className: "hover:text-primary-foreground transition-colors",
                children: "Fees"
            }), v.jsx("a", {
                href: "#faq",
                className: "hover:text-primary-foreground transition-colors",
                children: "FAQ"
            }), v.jsx("a", {
                href: "#apply",
                className: "hover:text-primary-foreground transition-colors",
                children: "Apply"
            })]
        })]
    }), v.jsxs("div", {
        className: "container-narrow mt-8 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40",
        children: ["© ", new Date().getFullYear(), " Affiliate Warehouse. All rights reserved."]
    })]
})
  , uD = () => v.jsxs(v.Fragment, {
    children: [v.jsx(O2, {}), v.jsxs("main", {
        children: [v.jsx(Aj, {}), v.jsx(Rj, {}), v.jsx(jj, {}), v.jsx(Dj, {}), v.jsx(Lj, {}), v.jsx(Ij, {}), v.jsx(iD, {}), v.jsx(sD, {})]
    }), v.jsx(aD, {}), v.jsx(lD, {})]
})
  , cD = () => {
    const e = jx();
    return S.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    v.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: v.jsxs("div", {
            className: "text-center",
            children: [v.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), v.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), v.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , dD = new Kk
  , fD = () => v.jsx(Qk, {
    client: dD,
    children: v.jsxs(bk, {
        children: [v.jsx(gT, {}), v.jsx(QT, {}), v.jsx(D2, {
            children: v.jsxs(R2, {
                children: [v.jsx(Qc, {
                    path: "/",
                    element: v.jsx(uD, {})
                }), v.jsx(Qc, {
                    path: "*",
                    element: v.jsx(cD, {})
                })]
            })
        })]
    })
});
Yv(document.getElementById("root")).render(v.jsx(fD, {}));
