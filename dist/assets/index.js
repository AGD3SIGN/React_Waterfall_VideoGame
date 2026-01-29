(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) s(l);
  new MutationObserver((l) => {
    for (const u of l)
      if (u.type === "childList")
        for (const c of u.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && s(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(l) {
    const u = {};
    return (
      l.integrity && (u.integrity = l.integrity),
      l.referrerPolicy && (u.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (u.credentials = "include")
        : l.crossOrigin === "anonymous"
          ? (u.credentials = "omit")
          : (u.credentials = "same-origin"),
      u
    );
  }
  function s(l) {
    if (l.ep) return;
    l.ep = !0;
    const u = i(l);
    fetch(l.href, u);
  }
})();
function xi(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
    ? t.default
    : t;
}
var mu = { exports: {} },
  yo = {},
  gu = { exports: {} },
  ye = {};
var Kh;
function s0() {
  if (Kh) return ye;
  Kh = 1;
  var t = Symbol.for("react.element"),
    r = Symbol.for("react.portal"),
    i = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    l = Symbol.for("react.profiler"),
    u = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    y = Symbol.for("react.lazy"),
    x = Symbol.iterator;
  function S(j) {
    return j === null || typeof j != "object"
      ? null
      : ((j = (x && j[x]) || j["@@iterator"]),
        typeof j == "function" ? j : null);
  }
  var w = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    R = Object.assign,
    P = {};
  function E(j, O, Y) {
    ((this.props = j),
      (this.context = O),
      (this.refs = P),
      (this.updater = Y || w));
  }
  ((E.prototype.isReactComponent = {}),
    (E.prototype.setState = function (j, O) {
      if (typeof j != "object" && typeof j != "function" && j != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, j, O, "setState");
    }),
    (E.prototype.forceUpdate = function (j) {
      this.updater.enqueueForceUpdate(this, j, "forceUpdate");
    }));
  function I() {}
  I.prototype = E.prototype;
  function D(j, O, Y) {
    ((this.props = j),
      (this.context = O),
      (this.refs = P),
      (this.updater = Y || w));
  }
  var V = (D.prototype = new I());
  ((V.constructor = D), R(V, E.prototype), (V.isPureReactComponent = !0));
  var $ = Array.isArray,
    W = Object.prototype.hasOwnProperty,
    q = { current: null },
    le = { key: !0, ref: !0, __self: !0, __source: !0 };
  function _(j, O, Y) {
    var X,
      ue = {},
      me = null,
      Z = null;
    if (O != null)
      for (X in (O.ref !== void 0 && (Z = O.ref),
      O.key !== void 0 && (me = "" + O.key),
      O))
        W.call(O, X) && !le.hasOwnProperty(X) && (ue[X] = O[X]);
    var ve = arguments.length - 2;
    if (ve === 1) ue.children = Y;
    else if (1 < ve) {
      for (var xe = Array(ve), _e = 0; _e < ve; _e++)
        xe[_e] = arguments[_e + 2];
      ue.children = xe;
    }
    if (j && j.defaultProps)
      for (X in ((ve = j.defaultProps), ve))
        ue[X] === void 0 && (ue[X] = ve[X]);
    return {
      $$typeof: t,
      type: j,
      key: me,
      ref: Z,
      props: ue,
      _owner: q.current,
    };
  }
  function ie(j, O) {
    return {
      $$typeof: t,
      type: j.type,
      key: O,
      ref: j.ref,
      props: j.props,
      _owner: j._owner,
    };
  }
  function pe(j) {
    return typeof j == "object" && j !== null && j.$$typeof === t;
  }
  function Pe(j) {
    var O = { "=": "=0", ":": "=2" };
    return (
      "$" +
      j.replace(/[=:]/g, function (Y) {
        return O[Y];
      })
    );
  }
  var be = /\/+/g;
  function Ne(j, O) {
    return typeof j == "object" && j !== null && j.key != null
      ? Pe("" + j.key)
      : O.toString(36);
  }
  function Re(j, O, Y, X, ue) {
    var me = typeof j;
    (me === "undefined" || me === "boolean") && (j = null);
    var Z = !1;
    if (j === null) Z = !0;
    else
      switch (me) {
        case "string":
        case "number":
          Z = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case t:
            case r:
              Z = !0;
          }
      }
    if (Z)
      return (
        (Z = j),
        (ue = ue(Z)),
        (j = X === "" ? "." + Ne(Z, 0) : X),
        $(ue)
          ? ((Y = ""),
            j != null && (Y = j.replace(be, "$&/") + "/"),
            Re(ue, O, Y, "", function (_e) {
              return _e;
            }))
          : ue != null &&
            (pe(ue) &&
              (ue = ie(
                ue,
                Y +
                  (!ue.key || (Z && Z.key === ue.key)
                    ? ""
                    : ("" + ue.key).replace(be, "$&/") + "/") +
                  j,
              )),
            O.push(ue)),
        1
      );
    if (((Z = 0), (X = X === "" ? "." : X + ":"), $(j)))
      for (var ve = 0; ve < j.length; ve++) {
        me = j[ve];
        var xe = X + Ne(me, ve);
        Z += Re(me, O, Y, xe, ue);
      }
    else if (((xe = S(j)), typeof xe == "function"))
      for (j = xe.call(j), ve = 0; !(me = j.next()).done; )
        ((me = me.value), (xe = X + Ne(me, ve++)), (Z += Re(me, O, Y, xe, ue)));
    else if (me === "object")
      throw (
        (O = String(j)),
        Error(
          "Objects are not valid as a React child (found: " +
            (O === "[object Object]"
              ? "object with keys {" + Object.keys(j).join(", ") + "}"
              : O) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return Z;
  }
  function Ae(j, O, Y) {
    if (j == null) return j;
    var X = [],
      ue = 0;
    return (
      Re(j, X, "", "", function (me) {
        return O.call(Y, me, ue++);
      }),
      X
    );
  }
  function we(j) {
    if (j._status === -1) {
      var O = j._result;
      ((O = O()),
        O.then(
          function (Y) {
            (j._status === 0 || j._status === -1) &&
              ((j._status = 1), (j._result = Y));
          },
          function (Y) {
            (j._status === 0 || j._status === -1) &&
              ((j._status = 2), (j._result = Y));
          },
        ),
        j._status === -1 && ((j._status = 0), (j._result = O)));
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var ae = { current: null },
    L = { transition: null },
    U = {
      ReactCurrentDispatcher: ae,
      ReactCurrentBatchConfig: L,
      ReactCurrentOwner: q,
    };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (ye.Children = {
      map: Ae,
      forEach: function (j, O, Y) {
        Ae(
          j,
          function () {
            O.apply(this, arguments);
          },
          Y,
        );
      },
      count: function (j) {
        var O = 0;
        return (
          Ae(j, function () {
            O++;
          }),
          O
        );
      },
      toArray: function (j) {
        return (
          Ae(j, function (O) {
            return O;
          }) || []
        );
      },
      only: function (j) {
        if (!pe(j))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return j;
      },
    }),
    (ye.Component = E),
    (ye.Fragment = i),
    (ye.Profiler = l),
    (ye.PureComponent = D),
    (ye.StrictMode = s),
    (ye.Suspense = p),
    (ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = U),
    (ye.act = H),
    (ye.cloneElement = function (j, O, Y) {
      if (j == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            j +
            ".",
        );
      var X = R({}, j.props),
        ue = j.key,
        me = j.ref,
        Z = j._owner;
      if (O != null) {
        if (
          (O.ref !== void 0 && ((me = O.ref), (Z = q.current)),
          O.key !== void 0 && (ue = "" + O.key),
          j.type && j.type.defaultProps)
        )
          var ve = j.type.defaultProps;
        for (xe in O)
          W.call(O, xe) &&
            !le.hasOwnProperty(xe) &&
            (X[xe] = O[xe] === void 0 && ve !== void 0 ? ve[xe] : O[xe]);
      }
      var xe = arguments.length - 2;
      if (xe === 1) X.children = Y;
      else if (1 < xe) {
        ve = Array(xe);
        for (var _e = 0; _e < xe; _e++) ve[_e] = arguments[_e + 2];
        X.children = ve;
      }
      return {
        $$typeof: t,
        type: j.type,
        key: ue,
        ref: me,
        props: X,
        _owner: Z,
      };
    }),
    (ye.createContext = function (j) {
      return (
        (j = {
          $$typeof: c,
          _currentValue: j,
          _currentValue2: j,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (j.Provider = { $$typeof: u, _context: j }),
        (j.Consumer = j)
      );
    }),
    (ye.createElement = _),
    (ye.createFactory = function (j) {
      var O = _.bind(null, j);
      return ((O.type = j), O);
    }),
    (ye.createRef = function () {
      return { current: null };
    }),
    (ye.forwardRef = function (j) {
      return { $$typeof: h, render: j };
    }),
    (ye.isValidElement = pe),
    (ye.lazy = function (j) {
      return { $$typeof: y, _payload: { _status: -1, _result: j }, _init: we };
    }),
    (ye.memo = function (j, O) {
      return { $$typeof: m, type: j, compare: O === void 0 ? null : O };
    }),
    (ye.startTransition = function (j) {
      var O = L.transition;
      L.transition = {};
      try {
        j();
      } finally {
        L.transition = O;
      }
    }),
    (ye.unstable_act = H),
    (ye.useCallback = function (j, O) {
      return ae.current.useCallback(j, O);
    }),
    (ye.useContext = function (j) {
      return ae.current.useContext(j);
    }),
    (ye.useDebugValue = function () {}),
    (ye.useDeferredValue = function (j) {
      return ae.current.useDeferredValue(j);
    }),
    (ye.useEffect = function (j, O) {
      return ae.current.useEffect(j, O);
    }),
    (ye.useId = function () {
      return ae.current.useId();
    }),
    (ye.useImperativeHandle = function (j, O, Y) {
      return ae.current.useImperativeHandle(j, O, Y);
    }),
    (ye.useInsertionEffect = function (j, O) {
      return ae.current.useInsertionEffect(j, O);
    }),
    (ye.useLayoutEffect = function (j, O) {
      return ae.current.useLayoutEffect(j, O);
    }),
    (ye.useMemo = function (j, O) {
      return ae.current.useMemo(j, O);
    }),
    (ye.useReducer = function (j, O, Y) {
      return ae.current.useReducer(j, O, Y);
    }),
    (ye.useRef = function (j) {
      return ae.current.useRef(j);
    }),
    (ye.useState = function (j) {
      return ae.current.useState(j);
    }),
    (ye.useSyncExternalStore = function (j, O, Y) {
      return ae.current.useSyncExternalStore(j, O, Y);
    }),
    (ye.useTransition = function () {
      return ae.current.useTransition();
    }),
    (ye.version = "18.3.1"),
    ye
  );
}
var Gh;
function Tc() {
  return (Gh || ((Gh = 1), (gu.exports = s0())), gu.exports);
}
var Yh;
function a0() {
  if (Yh) return yo;
  Yh = 1;
  var t = Tc(),
    r = Symbol.for("react.element"),
    i = Symbol.for("react.fragment"),
    s = Object.prototype.hasOwnProperty,
    l = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    u = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(h, p, m) {
    var y,
      x = {},
      S = null,
      w = null;
    (m !== void 0 && (S = "" + m),
      p.key !== void 0 && (S = "" + p.key),
      p.ref !== void 0 && (w = p.ref));
    for (y in p) s.call(p, y) && !u.hasOwnProperty(y) && (x[y] = p[y]);
    if (h && h.defaultProps)
      for (y in ((p = h.defaultProps), p)) x[y] === void 0 && (x[y] = p[y]);
    return {
      $$typeof: r,
      type: h,
      key: S,
      ref: w,
      props: x,
      _owner: l.current,
    };
  }
  return ((yo.Fragment = i), (yo.jsx = c), (yo.jsxs = c), yo);
}
var Xh;
function l0() {
  return (Xh || ((Xh = 1), (mu.exports = a0())), mu.exports);
}
var g = l0(),
  b = Tc();
const G = xi(b);
var ta = {},
  yu = { exports: {} },
  Et = {},
  vu = { exports: {} },
  xu = {};
var qh;
function u0() {
  return (
    qh ||
      ((qh = 1),
      (function (t) {
        function r(L, U) {
          var H = L.length;
          L.push(U);
          e: for (; 0 < H; ) {
            var j = (H - 1) >>> 1,
              O = L[j];
            if (0 < l(O, U)) ((L[j] = U), (L[H] = O), (H = j));
            else break e;
          }
        }
        function i(L) {
          return L.length === 0 ? null : L[0];
        }
        function s(L) {
          if (L.length === 0) return null;
          var U = L[0],
            H = L.pop();
          if (H !== U) {
            L[0] = H;
            e: for (var j = 0, O = L.length, Y = O >>> 1; j < Y; ) {
              var X = 2 * (j + 1) - 1,
                ue = L[X],
                me = X + 1,
                Z = L[me];
              if (0 > l(ue, H))
                me < O && 0 > l(Z, ue)
                  ? ((L[j] = Z), (L[me] = H), (j = me))
                  : ((L[j] = ue), (L[X] = H), (j = X));
              else if (me < O && 0 > l(Z, H))
                ((L[j] = Z), (L[me] = H), (j = me));
              else break e;
            }
          }
          return U;
        }
        function l(L, U) {
          var H = L.sortIndex - U.sortIndex;
          return H !== 0 ? H : L.id - U.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var u = performance;
          t.unstable_now = function () {
            return u.now();
          };
        } else {
          var c = Date,
            h = c.now();
          t.unstable_now = function () {
            return c.now() - h;
          };
        }
        var p = [],
          m = [],
          y = 1,
          x = null,
          S = 3,
          w = !1,
          R = !1,
          P = !1,
          E = typeof setTimeout == "function" ? setTimeout : null,
          I = typeof clearTimeout == "function" ? clearTimeout : null,
          D = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function V(L) {
          for (var U = i(m); U !== null; ) {
            if (U.callback === null) s(m);
            else if (U.startTime <= L)
              (s(m), (U.sortIndex = U.expirationTime), r(p, U));
            else break;
            U = i(m);
          }
        }
        function $(L) {
          if (((P = !1), V(L), !R))
            if (i(p) !== null) ((R = !0), we(W));
            else {
              var U = i(m);
              U !== null && ae($, U.startTime - L);
            }
        }
        function W(L, U) {
          ((R = !1), P && ((P = !1), I(_), (_ = -1)), (w = !0));
          var H = S;
          try {
            for (
              V(U), x = i(p);
              x !== null && (!(x.expirationTime > U) || (L && !Pe()));
            ) {
              var j = x.callback;
              if (typeof j == "function") {
                ((x.callback = null), (S = x.priorityLevel));
                var O = j(x.expirationTime <= U);
                ((U = t.unstable_now()),
                  typeof O == "function"
                    ? (x.callback = O)
                    : x === i(p) && s(p),
                  V(U));
              } else s(p);
              x = i(p);
            }
            if (x !== null) var Y = !0;
            else {
              var X = i(m);
              (X !== null && ae($, X.startTime - U), (Y = !1));
            }
            return Y;
          } finally {
            ((x = null), (S = H), (w = !1));
          }
        }
        var q = !1,
          le = null,
          _ = -1,
          ie = 5,
          pe = -1;
        function Pe() {
          return !(t.unstable_now() - pe < ie);
        }
        function be() {
          if (le !== null) {
            var L = t.unstable_now();
            pe = L;
            var U = !0;
            try {
              U = le(!0, L);
            } finally {
              U ? Ne() : ((q = !1), (le = null));
            }
          } else q = !1;
        }
        var Ne;
        if (typeof D == "function")
          Ne = function () {
            D(be);
          };
        else if (typeof MessageChannel < "u") {
          var Re = new MessageChannel(),
            Ae = Re.port2;
          ((Re.port1.onmessage = be),
            (Ne = function () {
              Ae.postMessage(null);
            }));
        } else
          Ne = function () {
            E(be, 0);
          };
        function we(L) {
          ((le = L), q || ((q = !0), Ne()));
        }
        function ae(L, U) {
          _ = E(function () {
            L(t.unstable_now());
          }, U);
        }
        ((t.unstable_IdlePriority = 5),
          (t.unstable_ImmediatePriority = 1),
          (t.unstable_LowPriority = 4),
          (t.unstable_NormalPriority = 3),
          (t.unstable_Profiling = null),
          (t.unstable_UserBlockingPriority = 2),
          (t.unstable_cancelCallback = function (L) {
            L.callback = null;
          }),
          (t.unstable_continueExecution = function () {
            R || w || ((R = !0), we(W));
          }),
          (t.unstable_forceFrameRate = function (L) {
            0 > L || 125 < L
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ie = 0 < L ? Math.floor(1e3 / L) : 5);
          }),
          (t.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (t.unstable_getFirstCallbackNode = function () {
            return i(p);
          }),
          (t.unstable_next = function (L) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var U = 3;
                break;
              default:
                U = S;
            }
            var H = S;
            S = U;
            try {
              return L();
            } finally {
              S = H;
            }
          }),
          (t.unstable_pauseExecution = function () {}),
          (t.unstable_requestPaint = function () {}),
          (t.unstable_runWithPriority = function (L, U) {
            switch (L) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                L = 3;
            }
            var H = S;
            S = L;
            try {
              return U();
            } finally {
              S = H;
            }
          }),
          (t.unstable_scheduleCallback = function (L, U, H) {
            var j = t.unstable_now();
            switch (
              (typeof H == "object" && H !== null
                ? ((H = H.delay),
                  (H = typeof H == "number" && 0 < H ? j + H : j))
                : (H = j),
              L)
            ) {
              case 1:
                var O = -1;
                break;
              case 2:
                O = 250;
                break;
              case 5:
                O = 1073741823;
                break;
              case 4:
                O = 1e4;
                break;
              default:
                O = 5e3;
            }
            return (
              (O = H + O),
              (L = {
                id: y++,
                callback: U,
                priorityLevel: L,
                startTime: H,
                expirationTime: O,
                sortIndex: -1,
              }),
              H > j
                ? ((L.sortIndex = H),
                  r(m, L),
                  i(p) === null &&
                    L === i(m) &&
                    (P ? (I(_), (_ = -1)) : (P = !0), ae($, H - j)))
                : ((L.sortIndex = O), r(p, L), R || w || ((R = !0), we(W))),
              L
            );
          }),
          (t.unstable_shouldYield = Pe),
          (t.unstable_wrapCallback = function (L) {
            var U = S;
            return function () {
              var H = S;
              S = U;
              try {
                return L.apply(this, arguments);
              } finally {
                S = H;
              }
            };
          }));
      })(xu)),
    xu
  );
}
var Qh;
function c0() {
  return (Qh || ((Qh = 1), (vu.exports = u0())), vu.exports);
}
var Zh;
function d0() {
  if (Zh) return Et;
  Zh = 1;
  var t = Tc(),
    r = c0();
  function i(e) {
    for (
      var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        o = 1;
      o < arguments.length;
      o++
    )
      n += "&args[]=" + encodeURIComponent(arguments[o]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      n +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var s = new Set(),
    l = {};
  function u(e, n) {
    (c(e, n), c(e + "Capture", n));
  }
  function c(e, n) {
    for (l[e] = n, e = 0; e < n.length; e++) s.add(n[e]);
  }
  var h = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    p = Object.prototype.hasOwnProperty,
    m =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    y = {},
    x = {};
  function S(e) {
    return p.call(x, e)
      ? !0
      : p.call(y, e)
        ? !1
        : m.test(e)
          ? (x[e] = !0)
          : ((y[e] = !0), !1);
  }
  function w(e, n, o, a) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof n) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return a
          ? !1
          : o !== null
            ? !o.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function R(e, n, o, a) {
    if (n === null || typeof n > "u" || w(e, n, o, a)) return !0;
    if (a) return !1;
    if (o !== null)
      switch (o.type) {
        case 3:
          return !n;
        case 4:
          return n === !1;
        case 5:
          return isNaN(n);
        case 6:
          return isNaN(n) || 1 > n;
      }
    return !1;
  }
  function P(e, n, o, a, d, f, v) {
    ((this.acceptsBooleans = n === 2 || n === 3 || n === 4),
      (this.attributeName = a),
      (this.attributeNamespace = d),
      (this.mustUseProperty = o),
      (this.propertyName = e),
      (this.type = n),
      (this.sanitizeURL = f),
      (this.removeEmptyString = v));
  }
  var E = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      E[e] = new P(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var n = e[0];
      E[n] = new P(n, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        E[e] = new P(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      E[e] = new P(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        E[e] = new P(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      E[e] = new P(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      E[e] = new P(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      E[e] = new P(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      E[e] = new P(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var I = /[\-:]([a-z])/g;
  function D(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var n = e.replace(I, D);
      E[n] = new P(n, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var n = e.replace(I, D);
        E[n] = new P(n, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var n = e.replace(I, D);
      E[n] = new P(n, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      E[e] = new P(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (E.xlinkHref = new P(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      E[e] = new P(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function V(e, n, o, a) {
    var d = E.hasOwnProperty(n) ? E[n] : null;
    (d !== null
      ? d.type !== 0
      : a ||
        !(2 < n.length) ||
        (n[0] !== "o" && n[0] !== "O") ||
        (n[1] !== "n" && n[1] !== "N")) &&
      (R(n, o, d, a) && (o = null),
      a || d === null
        ? S(n) &&
          (o === null ? e.removeAttribute(n) : e.setAttribute(n, "" + o))
        : d.mustUseProperty
          ? (e[d.propertyName] = o === null ? (d.type === 3 ? !1 : "") : o)
          : ((n = d.attributeName),
            (a = d.attributeNamespace),
            o === null
              ? e.removeAttribute(n)
              : ((d = d.type),
                (o = d === 3 || (d === 4 && o === !0) ? "" : "" + o),
                a ? e.setAttributeNS(a, n, o) : e.setAttribute(n, o))));
  }
  var $ = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    W = Symbol.for("react.element"),
    q = Symbol.for("react.portal"),
    le = Symbol.for("react.fragment"),
    _ = Symbol.for("react.strict_mode"),
    ie = Symbol.for("react.profiler"),
    pe = Symbol.for("react.provider"),
    Pe = Symbol.for("react.context"),
    be = Symbol.for("react.forward_ref"),
    Ne = Symbol.for("react.suspense"),
    Re = Symbol.for("react.suspense_list"),
    Ae = Symbol.for("react.memo"),
    we = Symbol.for("react.lazy"),
    ae = Symbol.for("react.offscreen"),
    L = Symbol.iterator;
  function U(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (L && e[L]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var H = Object.assign,
    j;
  function O(e) {
    if (j === void 0)
      try {
        throw Error();
      } catch (o) {
        var n = o.stack.trim().match(/\n( *(at )?)/);
        j = (n && n[1]) || "";
      }
    return (
      `
` +
      j +
      e
    );
  }
  var Y = !1;
  function X(e, n) {
    if (!e || Y) return "";
    Y = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n)
        if (
          ((n = function () {
            throw Error();
          }),
          Object.defineProperty(n.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(n, []);
          } catch (M) {
            var a = M;
          }
          Reflect.construct(e, [], n);
        } else {
          try {
            n.call();
          } catch (M) {
            a = M;
          }
          e.call(n.prototype);
        }
      else {
        try {
          throw Error();
        } catch (M) {
          a = M;
        }
        e();
      }
    } catch (M) {
      if (M && a && typeof M.stack == "string") {
        for (
          var d = M.stack.split(`
`),
            f = a.stack.split(`
`),
            v = d.length - 1,
            k = f.length - 1;
          1 <= v && 0 <= k && d[v] !== f[k];
        )
          k--;
        for (; 1 <= v && 0 <= k; v--, k--)
          if (d[v] !== f[k]) {
            if (v !== 1 || k !== 1)
              do
                if ((v--, k--, 0 > k || d[v] !== f[k])) {
                  var C =
                    `
` + d[v].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      C.includes("<anonymous>") &&
                      (C = C.replace("<anonymous>", e.displayName)),
                    C
                  );
                }
              while (1 <= v && 0 <= k);
            break;
          }
      }
    } finally {
      ((Y = !1), (Error.prepareStackTrace = o));
    }
    return (e = e ? e.displayName || e.name : "") ? O(e) : "";
  }
  function ue(e) {
    switch (e.tag) {
      case 5:
        return O(e.type);
      case 16:
        return O("Lazy");
      case 13:
        return O("Suspense");
      case 19:
        return O("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = X(e.type, !1)), e);
      case 11:
        return ((e = X(e.type.render, !1)), e);
      case 1:
        return ((e = X(e.type, !0)), e);
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case q:
        return "Portal";
      case ie:
        return "Profiler";
      case _:
        return "StrictMode";
      case Ne:
        return "Suspense";
      case Re:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Pe:
          return (e.displayName || "Context") + ".Consumer";
        case pe:
          return (e._context.displayName || "Context") + ".Provider";
        case be:
          var n = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = n.displayName || n.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Ae:
          return (
            (n = e.displayName || null),
            n !== null ? n : me(e.type) || "Memo"
          );
        case we:
          ((n = e._payload), (e = e._init));
          try {
            return me(e(n));
          } catch {}
      }
    return null;
  }
  function Z(e) {
    var n = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n.displayName || "Context") + ".Consumer";
      case 10:
        return (n._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = n.render),
          (e = e.displayName || e.name || ""),
          n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return n;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return me(n);
      case 8:
        return n === _ ? "StrictMode" : "Mode";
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
        if (typeof n == "function") return n.displayName || n.name || null;
        if (typeof n == "string") return n;
    }
    return null;
  }
  function ve(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function xe(e) {
    var n = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (n === "checkbox" || n === "radio")
    );
  }
  function _e(e) {
    var n = xe(e) ? "checked" : "value",
      o = Object.getOwnPropertyDescriptor(e.constructor.prototype, n),
      a = "" + e[n];
    if (
      !e.hasOwnProperty(n) &&
      typeof o < "u" &&
      typeof o.get == "function" &&
      typeof o.set == "function"
    ) {
      var d = o.get,
        f = o.set;
      return (
        Object.defineProperty(e, n, {
          configurable: !0,
          get: function () {
            return d.call(this);
          },
          set: function (v) {
            ((a = "" + v), f.call(this, v));
          },
        }),
        Object.defineProperty(e, n, { enumerable: o.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (v) {
            a = "" + v;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[n]);
          },
        }
      );
    }
  }
  function vt(e) {
    e._valueTracker || (e._valueTracker = _e(e));
  }
  function Ht(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var o = n.getValue(),
      a = "";
    return (
      e && (a = xe(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== o ? (n.setValue(e), !0) : !1
    );
  }
  function dr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ri(e, n) {
    var o = n.checked;
    return H({}, n, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: o ?? e._wrapperState.initialChecked,
    });
  }
  function Bo(e, n) {
    var o = n.defaultValue == null ? "" : n.defaultValue,
      a = n.checked != null ? n.checked : n.defaultChecked;
    ((o = ve(n.value != null ? n.value : o)),
      (e._wrapperState = {
        initialChecked: a,
        initialValue: o,
        controlled:
          n.type === "checkbox" || n.type === "radio"
            ? n.checked != null
            : n.value != null,
      }));
  }
  function Ai(e, n) {
    ((n = n.checked), n != null && V(e, "checked", n, !1));
  }
  function Mi(e, n) {
    Ai(e, n);
    var o = ve(n.value),
      a = n.type;
    if (o != null)
      a === "number"
        ? ((o === 0 && e.value === "") || e.value != o) && (e.value = "" + o)
        : e.value !== "" + o && (e.value = "" + o);
    else if (a === "submit" || a === "reset") {
      e.removeAttribute("value");
      return;
    }
    (n.hasOwnProperty("value")
      ? Di(e, n.type, o)
      : n.hasOwnProperty("defaultValue") && Di(e, n.type, ve(n.defaultValue)),
      n.checked == null &&
        n.defaultChecked != null &&
        (e.defaultChecked = !!n.defaultChecked));
  }
  function Ir(e, n, o) {
    if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
      var a = n.type;
      if (
        !(
          (a !== "submit" && a !== "reset") ||
          (n.value !== void 0 && n.value !== null)
        )
      )
        return;
      ((n = "" + e._wrapperState.initialValue),
        o || n === e.value || (e.value = n),
        (e.defaultValue = n));
    }
    ((o = e.name),
      o !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      o !== "" && (e.name = o));
  }
  function Di(e, n, o) {
    (n !== "number" || dr(e.ownerDocument) !== e) &&
      (o == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var In = Array.isArray;
  function Dt(e, n, o, a) {
    if (((e = e.options), n)) {
      n = {};
      for (var d = 0; d < o.length; d++) n["$" + o[d]] = !0;
      for (o = 0; o < e.length; o++)
        ((d = n.hasOwnProperty("$" + e[o].value)),
          e[o].selected !== d && (e[o].selected = d),
          d && a && (e[o].defaultSelected = !0));
    } else {
      for (o = "" + ve(o), n = null, d = 0; d < e.length; d++) {
        if (e[d].value === o) {
          ((e[d].selected = !0), a && (e[d].defaultSelected = !0));
          return;
        }
        n !== null || e[d].disabled || (n = e[d]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Vr(e, n) {
    if (n.dangerouslySetInnerHTML != null) throw Error(i(91));
    return H({}, n, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function ln(e, n) {
    var o = n.value;
    if (o == null) {
      if (((o = n.children), (n = n.defaultValue), o != null)) {
        if (n != null) throw Error(i(92));
        if (In(o)) {
          if (1 < o.length) throw Error(i(93));
          o = o[0];
        }
        n = o;
      }
      (n == null && (n = ""), (o = n));
    }
    e._wrapperState = { initialValue: ve(o) };
  }
  function Uo(e, n) {
    var o = ve(n.value),
      a = ve(n.defaultValue);
    (o != null &&
      ((o = "" + o),
      o !== e.value && (e.value = o),
      n.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)),
      a != null && (e.defaultValue = "" + a));
  }
  function Wo(e) {
    var n = e.textContent;
    n === e._wrapperState.initialValue &&
      n !== "" &&
      n !== null &&
      (e.value = n);
  }
  function ft(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function un(e, n) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? ft(n)
      : e === "http://www.w3.org/2000/svg" && n === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var Or,
    $o = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (n, o, a, d) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(n, o, a, d);
            });
          }
        : e;
    })(function (e, n) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = n;
      else {
        for (
          Or = Or || document.createElement("div"),
            Or.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>",
            n = Or.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; n.firstChild; ) e.appendChild(n.firstChild);
      }
    });
  function cn(e, n) {
    if (n) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var fr = {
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
      strokeWidth: !0,
    },
    Ho = ["Webkit", "ms", "Moz", "O"];
  Object.keys(fr).forEach(function (e) {
    Ho.forEach(function (n) {
      ((n = n + e.charAt(0).toUpperCase() + e.substring(1)), (fr[n] = fr[e]));
    });
  });
  function _r(e, n, o) {
    return n == null || typeof n == "boolean" || n === ""
      ? ""
      : o || typeof n != "number" || n === 0 || (fr.hasOwnProperty(e) && fr[e])
        ? ("" + n).trim()
        : n + "px";
  }
  function Sn(e, n) {
    e = e.style;
    for (var o in n)
      if (n.hasOwnProperty(o)) {
        var a = o.indexOf("--") === 0,
          d = _r(o, n[o], a);
        (o === "float" && (o = "cssFloat"),
          a ? e.setProperty(o, d) : (e[o] = d));
      }
  }
  var Ko = H(
    { menuitem: !0 },
    {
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
      wbr: !0,
    },
  );
  function dn(e, n) {
    if (n) {
      if (Ko[e] && (n.children != null || n.dangerouslySetInnerHTML != null))
        throw Error(i(137, e));
      if (n.dangerouslySetInnerHTML != null) {
        if (n.children != null) throw Error(i(60));
        if (
          typeof n.dangerouslySetInnerHTML != "object" ||
          !("__html" in n.dangerouslySetInnerHTML)
        )
          throw Error(i(61));
      }
      if (n.style != null && typeof n.style != "object") throw Error(i(62));
    }
  }
  function Li(e, n) {
    if (e.indexOf("-") === -1) return typeof n.is == "string";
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
        return !0;
    }
  }
  var Ii = null;
  function Fr(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var zr = null,
    Vn = null,
    fn = null;
  function Kt(e) {
    if ((e = to(e))) {
      if (typeof zr != "function") throw Error(i(280));
      var n = e.stateNode;
      n && ((n = gs(n)), zr(e.stateNode, e.type, n));
    }
  }
  function Go(e) {
    Vn ? (fn ? fn.push(e) : (fn = [e])) : (Vn = e);
  }
  function he() {
    if (Vn) {
      var e = Vn,
        n = fn;
      if (((fn = Vn = null), Kt(e), n)) for (e = 0; e < n.length; e++) Kt(n[e]);
    }
  }
  function Ce(e, n) {
    return e(n);
  }
  function Ee() {}
  var ht = !1;
  function xt(e, n, o) {
    if (ht) return e(n, o);
    ht = !0;
    try {
      return Ce(e, n, o);
    } finally {
      ((ht = !1), (Vn !== null || fn !== null) && (Ee(), he()));
    }
  }
  function wt(e, n) {
    var o = e.stateNode;
    if (o === null) return null;
    var a = gs(o);
    if (a === null) return null;
    o = a[n];
    e: switch (n) {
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
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function") throw Error(i(231, n, typeof o));
    return o;
  }
  var Gt = !1;
  if (h)
    try {
      var nt = {};
      (Object.defineProperty(nt, "passive", {
        get: function () {
          Gt = !0;
        },
      }),
        window.addEventListener("test", nt, nt),
        window.removeEventListener("test", nt, nt));
    } catch {
      Gt = !1;
    }
  function hn(e, n, o, a, d, f, v, k, C) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      n.apply(o, M);
    } catch (z) {
      this.onError(z);
    }
  }
  var Vi = !1,
    Yo = null,
    Xo = !1,
    La = null,
    hv = {
      onError: function (e) {
        ((Vi = !0), (Yo = e));
      },
    };
  function pv(e, n, o, a, d, f, v, k, C) {
    ((Vi = !1), (Yo = null), hn.apply(hv, arguments));
  }
  function mv(e, n, o, a, d, f, v, k, C) {
    if ((pv.apply(this, arguments), Vi)) {
      if (Vi) {
        var M = Yo;
        ((Vi = !1), (Yo = null));
      } else throw Error(i(198));
      Xo || ((Xo = !0), (La = M));
    }
  }
  function hr(e) {
    var n = e,
      o = e;
    if (e.alternate) for (; n.return; ) n = n.return;
    else {
      e = n;
      do ((n = e), (n.flags & 4098) !== 0 && (o = n.return), (e = n.return));
      while (e);
    }
    return n.tag === 3 ? o : null;
  }
  function pd(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (
        (n === null && ((e = e.alternate), e !== null && (n = e.memoizedState)),
        n !== null)
      )
        return n.dehydrated;
    }
    return null;
  }
  function md(e) {
    if (hr(e) !== e) throw Error(i(188));
  }
  function gv(e) {
    var n = e.alternate;
    if (!n) {
      if (((n = hr(e)), n === null)) throw Error(i(188));
      return n !== e ? null : e;
    }
    for (var o = e, a = n; ; ) {
      var d = o.return;
      if (d === null) break;
      var f = d.alternate;
      if (f === null) {
        if (((a = d.return), a !== null)) {
          o = a;
          continue;
        }
        break;
      }
      if (d.child === f.child) {
        for (f = d.child; f; ) {
          if (f === o) return (md(d), e);
          if (f === a) return (md(d), n);
          f = f.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== a.return) ((o = d), (a = f));
      else {
        for (var v = !1, k = d.child; k; ) {
          if (k === o) {
            ((v = !0), (o = d), (a = f));
            break;
          }
          if (k === a) {
            ((v = !0), (a = d), (o = f));
            break;
          }
          k = k.sibling;
        }
        if (!v) {
          for (k = f.child; k; ) {
            if (k === o) {
              ((v = !0), (o = f), (a = d));
              break;
            }
            if (k === a) {
              ((v = !0), (a = f), (o = d));
              break;
            }
            k = k.sibling;
          }
          if (!v) throw Error(i(189));
        }
      }
      if (o.alternate !== a) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? e : n;
  }
  function gd(e) {
    return ((e = gv(e)), e !== null ? yd(e) : null);
  }
  function yd(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var n = yd(e);
      if (n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  var vd = r.unstable_scheduleCallback,
    xd = r.unstable_cancelCallback,
    yv = r.unstable_shouldYield,
    vv = r.unstable_requestPaint,
    He = r.unstable_now,
    xv = r.unstable_getCurrentPriorityLevel,
    Ia = r.unstable_ImmediatePriority,
    wd = r.unstable_UserBlockingPriority,
    qo = r.unstable_NormalPriority,
    wv = r.unstable_LowPriority,
    Sd = r.unstable_IdlePriority,
    Qo = null,
    pn = null;
  function Sv(e) {
    if (pn && typeof pn.onCommitFiberRoot == "function")
      try {
        pn.onCommitFiberRoot(Qo, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Yt = Math.clz32 ? Math.clz32 : Cv,
    kv = Math.log,
    bv = Math.LN2;
  function Cv(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((kv(e) / bv) | 0)) | 0);
  }
  var Zo = 64,
    Jo = 4194304;
  function Oi(e) {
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
        return e;
    }
  }
  function es(e, n) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var a = 0,
      d = e.suspendedLanes,
      f = e.pingedLanes,
      v = o & 268435455;
    if (v !== 0) {
      var k = v & ~d;
      k !== 0 ? (a = Oi(k)) : ((f &= v), f !== 0 && (a = Oi(f)));
    } else ((v = o & ~d), v !== 0 ? (a = Oi(v)) : f !== 0 && (a = Oi(f)));
    if (a === 0) return 0;
    if (
      n !== 0 &&
      n !== a &&
      (n & d) === 0 &&
      ((d = a & -a), (f = n & -n), d >= f || (d === 16 && (f & 4194240) !== 0))
    )
      return n;
    if (((a & 4) !== 0 && (a |= o & 16), (n = e.entangledLanes), n !== 0))
      for (e = e.entanglements, n &= a; 0 < n; )
        ((o = 31 - Yt(n)), (d = 1 << o), (a |= e[o]), (n &= ~d));
    return a;
  }
  function Tv(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return n + 250;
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
        return n + 5e3;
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
        return -1;
    }
  }
  function Ev(e, n) {
    for (
      var o = e.suspendedLanes,
        a = e.pingedLanes,
        d = e.expirationTimes,
        f = e.pendingLanes;
      0 < f;
    ) {
      var v = 31 - Yt(f),
        k = 1 << v,
        C = d[v];
      (C === -1
        ? ((k & o) === 0 || (k & a) !== 0) && (d[v] = Tv(k, n))
        : C <= n && (e.expiredLanes |= k),
        (f &= ~k));
    }
  }
  function Va(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function kd() {
    var e = Zo;
    return ((Zo <<= 1), (Zo & 4194240) === 0 && (Zo = 64), e);
  }
  function Oa(e) {
    for (var n = [], o = 0; 31 > o; o++) n.push(e);
    return n;
  }
  function _i(e, n, o) {
    ((e.pendingLanes |= n),
      n !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (n = 31 - Yt(n)),
      (e[n] = o));
  }
  function Pv(e, n) {
    var o = e.pendingLanes & ~n;
    ((e.pendingLanes = n),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= n),
      (e.mutableReadLanes &= n),
      (e.entangledLanes &= n),
      (n = e.entanglements));
    var a = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var d = 31 - Yt(o),
        f = 1 << d;
      ((n[d] = 0), (a[d] = -1), (e[d] = -1), (o &= ~f));
    }
  }
  function _a(e, n) {
    var o = (e.entangledLanes |= n);
    for (e = e.entanglements; o; ) {
      var a = 31 - Yt(o),
        d = 1 << a;
      ((d & n) | (e[a] & n) && (e[a] |= n), (o &= ~d));
    }
  }
  var Te = 0;
  function bd(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Cd,
    Fa,
    Td,
    Ed,
    Pd,
    za = !1,
    ts = [],
    On = null,
    _n = null,
    Fn = null,
    Fi = new Map(),
    zi = new Map(),
    zn = [],
    jv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function jd(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        On = null;
        break;
      case "dragenter":
      case "dragleave":
        _n = null;
        break;
      case "mouseover":
      case "mouseout":
        Fn = null;
        break;
      case "pointerover":
      case "pointerout":
        Fi.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        zi.delete(n.pointerId);
    }
  }
  function Bi(e, n, o, a, d, f) {
    return e === null || e.nativeEvent !== f
      ? ((e = {
          blockedOn: n,
          domEventName: o,
          eventSystemFlags: a,
          nativeEvent: f,
          targetContainers: [d],
        }),
        n !== null && ((n = to(n)), n !== null && Fa(n)),
        e)
      : ((e.eventSystemFlags |= a),
        (n = e.targetContainers),
        d !== null && n.indexOf(d) === -1 && n.push(d),
        e);
  }
  function Nv(e, n, o, a, d) {
    switch (n) {
      case "focusin":
        return ((On = Bi(On, e, n, o, a, d)), !0);
      case "dragenter":
        return ((_n = Bi(_n, e, n, o, a, d)), !0);
      case "mouseover":
        return ((Fn = Bi(Fn, e, n, o, a, d)), !0);
      case "pointerover":
        var f = d.pointerId;
        return (Fi.set(f, Bi(Fi.get(f) || null, e, n, o, a, d)), !0);
      case "gotpointercapture":
        return (
          (f = d.pointerId),
          zi.set(f, Bi(zi.get(f) || null, e, n, o, a, d)),
          !0
        );
    }
    return !1;
  }
  function Nd(e) {
    var n = pr(e.target);
    if (n !== null) {
      var o = hr(n);
      if (o !== null) {
        if (((n = o.tag), n === 13)) {
          if (((n = pd(o)), n !== null)) {
            ((e.blockedOn = n),
              Pd(e.priority, function () {
                Td(o);
              }));
            return;
          }
        } else if (n === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var o = Ua(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var a = new o.constructor(o.type, o);
        ((Ii = a), o.target.dispatchEvent(a), (Ii = null));
      } else return ((n = to(o)), n !== null && Fa(n), (e.blockedOn = o), !1);
      n.shift();
    }
    return !0;
  }
  function Rd(e, n, o) {
    ns(e) && o.delete(n);
  }
  function Rv() {
    ((za = !1),
      On !== null && ns(On) && (On = null),
      _n !== null && ns(_n) && (_n = null),
      Fn !== null && ns(Fn) && (Fn = null),
      Fi.forEach(Rd),
      zi.forEach(Rd));
  }
  function Ui(e, n) {
    e.blockedOn === n &&
      ((e.blockedOn = null),
      za ||
        ((za = !0),
        r.unstable_scheduleCallback(r.unstable_NormalPriority, Rv)));
  }
  function Wi(e) {
    function n(d) {
      return Ui(d, e);
    }
    if (0 < ts.length) {
      Ui(ts[0], e);
      for (var o = 1; o < ts.length; o++) {
        var a = ts[o];
        a.blockedOn === e && (a.blockedOn = null);
      }
    }
    for (
      On !== null && Ui(On, e),
        _n !== null && Ui(_n, e),
        Fn !== null && Ui(Fn, e),
        Fi.forEach(n),
        zi.forEach(n),
        o = 0;
      o < zn.length;
      o++
    )
      ((a = zn[o]), a.blockedOn === e && (a.blockedOn = null));
    for (; 0 < zn.length && ((o = zn[0]), o.blockedOn === null); )
      (Nd(o), o.blockedOn === null && zn.shift());
  }
  var Br = $.ReactCurrentBatchConfig,
    rs = !0;
  function Av(e, n, o, a) {
    var d = Te,
      f = Br.transition;
    Br.transition = null;
    try {
      ((Te = 1), Ba(e, n, o, a));
    } finally {
      ((Te = d), (Br.transition = f));
    }
  }
  function Mv(e, n, o, a) {
    var d = Te,
      f = Br.transition;
    Br.transition = null;
    try {
      ((Te = 4), Ba(e, n, o, a));
    } finally {
      ((Te = d), (Br.transition = f));
    }
  }
  function Ba(e, n, o, a) {
    if (rs) {
      var d = Ua(e, n, o, a);
      if (d === null) (ol(e, n, a, is, o), jd(e, a));
      else if (Nv(d, e, n, o, a)) a.stopPropagation();
      else if ((jd(e, a), n & 4 && -1 < jv.indexOf(e))) {
        for (; d !== null; ) {
          var f = to(d);
          if (
            (f !== null && Cd(f),
            (f = Ua(e, n, o, a)),
            f === null && ol(e, n, a, is, o),
            f === d)
          )
            break;
          d = f;
        }
        d !== null && a.stopPropagation();
      } else ol(e, n, a, null, o);
    }
  }
  var is = null;
  function Ua(e, n, o, a) {
    if (((is = null), (e = Fr(a)), (e = pr(e)), e !== null))
      if (((n = hr(e)), n === null)) e = null;
      else if (((o = n.tag), o === 13)) {
        if (((e = pd(n)), e !== null)) return e;
        e = null;
      } else if (o === 3) {
        if (n.stateNode.current.memoizedState.isDehydrated)
          return n.tag === 3 ? n.stateNode.containerInfo : null;
        e = null;
      } else n !== e && (e = null);
    return ((is = e), null);
  }
  function Ad(e) {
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
        switch (xv()) {
          case Ia:
            return 1;
          case wd:
            return 4;
          case qo:
          case wv:
            return 16;
          case Sd:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Bn = null,
    Wa = null,
    os = null;
  function Md() {
    if (os) return os;
    var e,
      n = Wa,
      o = n.length,
      a,
      d = "value" in Bn ? Bn.value : Bn.textContent,
      f = d.length;
    for (e = 0; e < o && n[e] === d[e]; e++);
    var v = o - e;
    for (a = 1; a <= v && n[o - a] === d[f - a]; a++);
    return (os = d.slice(e, 1 < a ? 1 - a : void 0));
  }
  function ss(e) {
    var n = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && n === 13 && (e = 13))
        : (e = n),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function as() {
    return !0;
  }
  function Dd() {
    return !1;
  }
  function jt(e) {
    function n(o, a, d, f, v) {
      ((this._reactName = o),
        (this._targetInst = d),
        (this.type = a),
        (this.nativeEvent = f),
        (this.target = v),
        (this.currentTarget = null));
      for (var k in e)
        e.hasOwnProperty(k) && ((o = e[k]), (this[k] = o ? o(f) : f[k]));
      return (
        (this.isDefaultPrevented = (
          f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1
        )
          ? as
          : Dd),
        (this.isPropagationStopped = Dd),
        this
      );
    }
    return (
      H(n.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var o = this.nativeEvent;
          o &&
            (o.preventDefault
              ? o.preventDefault()
              : typeof o.returnValue != "unknown" && (o.returnValue = !1),
            (this.isDefaultPrevented = as));
        },
        stopPropagation: function () {
          var o = this.nativeEvent;
          o &&
            (o.stopPropagation
              ? o.stopPropagation()
              : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0),
            (this.isPropagationStopped = as));
        },
        persist: function () {},
        isPersistent: as,
      }),
      n
    );
  }
  var Ur = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    $a = jt(Ur),
    $i = H({}, Ur, { view: 0, detail: 0 }),
    Dv = jt($i),
    Ha,
    Ka,
    Hi,
    ls = H({}, $i, {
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
      getModifierState: Ya,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Hi &&
              (Hi && e.type === "mousemove"
                ? ((Ha = e.screenX - Hi.screenX), (Ka = e.screenY - Hi.screenY))
                : (Ka = Ha = 0),
              (Hi = e)),
            Ha);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Ka;
      },
    }),
    Ld = jt(ls),
    Lv = H({}, ls, { dataTransfer: 0 }),
    Iv = jt(Lv),
    Vv = H({}, $i, { relatedTarget: 0 }),
    Ga = jt(Vv),
    Ov = H({}, Ur, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    _v = jt(Ov),
    Fv = H({}, Ur, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    zv = jt(Fv),
    Bv = H({}, Ur, { data: 0 }),
    Id = jt(Bv),
    Uv = {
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
      MozPrintableKey: "Unidentified",
    },
    Wv = {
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
      224: "Meta",
    },
    $v = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Hv(e) {
    var n = this.nativeEvent;
    return n.getModifierState
      ? n.getModifierState(e)
      : (e = $v[e])
        ? !!n[e]
        : !1;
  }
  function Ya() {
    return Hv;
  }
  var Kv = H({}, $i, {
      key: function (e) {
        if (e.key) {
          var n = Uv[e.key] || e.key;
          if (n !== "Unidentified") return n;
        }
        return e.type === "keypress"
          ? ((e = ss(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? Wv[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ya,
      charCode: function (e) {
        return e.type === "keypress" ? ss(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? ss(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Gv = jt(Kv),
    Yv = H({}, ls, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Vd = jt(Yv),
    Xv = H({}, $i, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ya,
    }),
    qv = jt(Xv),
    Qv = H({}, Ur, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Zv = jt(Qv),
    Jv = H({}, ls, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    ex = jt(Jv),
    tx = [9, 13, 27, 32],
    Xa = h && "CompositionEvent" in window,
    Ki = null;
  h && "documentMode" in document && (Ki = document.documentMode);
  var nx = h && "TextEvent" in window && !Ki,
    Od = h && (!Xa || (Ki && 8 < Ki && 11 >= Ki)),
    _d = " ",
    Fd = !1;
  function zd(e, n) {
    switch (e) {
      case "keyup":
        return tx.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Bd(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Wr = !1;
  function rx(e, n) {
    switch (e) {
      case "compositionend":
        return Bd(n);
      case "keypress":
        return n.which !== 32 ? null : ((Fd = !0), _d);
      case "textInput":
        return ((e = n.data), e === _d && Fd ? null : e);
      default:
        return null;
    }
  }
  function ix(e, n) {
    if (Wr)
      return e === "compositionend" || (!Xa && zd(e, n))
        ? ((e = Md()), (os = Wa = Bn = null), (Wr = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Od && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var ox = {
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
    week: !0,
  };
  function Ud(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!ox[e.type] : n === "textarea";
  }
  function Wd(e, n, o, a) {
    (Go(a),
      (n = hs(n, "onChange")),
      0 < n.length &&
        ((o = new $a("onChange", "change", null, o, a)),
        e.push({ event: o, listeners: n })));
  }
  var Gi = null,
    Yi = null;
  function sx(e) {
    lf(e, 0);
  }
  function us(e) {
    var n = Yr(e);
    if (Ht(n)) return e;
  }
  function ax(e, n) {
    if (e === "change") return n;
  }
  var $d = !1;
  if (h) {
    var qa;
    if (h) {
      var Qa = "oninput" in document;
      if (!Qa) {
        var Hd = document.createElement("div");
        (Hd.setAttribute("oninput", "return;"),
          (Qa = typeof Hd.oninput == "function"));
      }
      qa = Qa;
    } else qa = !1;
    $d = qa && (!document.documentMode || 9 < document.documentMode);
  }
  function Kd() {
    Gi && (Gi.detachEvent("onpropertychange", Gd), (Yi = Gi = null));
  }
  function Gd(e) {
    if (e.propertyName === "value" && us(Yi)) {
      var n = [];
      (Wd(n, Yi, e, Fr(e)), xt(sx, n));
    }
  }
  function lx(e, n, o) {
    e === "focusin"
      ? (Kd(), (Gi = n), (Yi = o), Gi.attachEvent("onpropertychange", Gd))
      : e === "focusout" && Kd();
  }
  function ux(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return us(Yi);
  }
  function cx(e, n) {
    if (e === "click") return us(n);
  }
  function dx(e, n) {
    if (e === "input" || e === "change") return us(n);
  }
  function fx(e, n) {
    return (e === n && (e !== 0 || 1 / e === 1 / n)) || (e !== e && n !== n);
  }
  var Xt = typeof Object.is == "function" ? Object.is : fx;
  function Xi(e, n) {
    if (Xt(e, n)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof n != "object" ||
      n === null
    )
      return !1;
    var o = Object.keys(e),
      a = Object.keys(n);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var d = o[a];
      if (!p.call(n, d) || !Xt(e[d], n[d])) return !1;
    }
    return !0;
  }
  function Yd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Xd(e, n) {
    var o = Yd(e);
    e = 0;
    for (var a; o; ) {
      if (o.nodeType === 3) {
        if (((a = e + o.textContent.length), e <= n && a >= n))
          return { node: o, offset: n - e };
        e = a;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Yd(o);
    }
  }
  function qd(e, n) {
    return e && n
      ? e === n
        ? !0
        : e && e.nodeType === 3
          ? !1
          : n && n.nodeType === 3
            ? qd(e, n.parentNode)
            : "contains" in e
              ? e.contains(n)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(n) & 16)
                : !1
      : !1;
  }
  function Qd() {
    for (var e = window, n = dr(); n instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof n.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = n.contentWindow;
      else break;
      n = dr(e.document);
    }
    return n;
  }
  function Za(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      n &&
      ((n === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        n === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function hx(e) {
    var n = Qd(),
      o = e.focusedElem,
      a = e.selectionRange;
    if (
      n !== o &&
      o &&
      o.ownerDocument &&
      qd(o.ownerDocument.documentElement, o)
    ) {
      if (a !== null && Za(o)) {
        if (
          ((n = a.start),
          (e = a.end),
          e === void 0 && (e = n),
          "selectionStart" in o)
        )
          ((o.selectionStart = n),
            (o.selectionEnd = Math.min(e, o.value.length)));
        else if (
          ((e = ((n = o.ownerDocument || document) && n.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var d = o.textContent.length,
            f = Math.min(a.start, d);
          ((a = a.end === void 0 ? f : Math.min(a.end, d)),
            !e.extend && f > a && ((d = a), (a = f), (f = d)),
            (d = Xd(o, f)));
          var v = Xd(o, a);
          d &&
            v &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== d.node ||
              e.anchorOffset !== d.offset ||
              e.focusNode !== v.node ||
              e.focusOffset !== v.offset) &&
            ((n = n.createRange()),
            n.setStart(d.node, d.offset),
            e.removeAllRanges(),
            f > a
              ? (e.addRange(n), e.extend(v.node, v.offset))
              : (n.setEnd(v.node, v.offset), e.addRange(n)));
        }
      }
      for (n = [], e = o; (e = e.parentNode); )
        e.nodeType === 1 &&
          n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < n.length; o++)
        ((e = n[o]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var px = h && "documentMode" in document && 11 >= document.documentMode,
    $r = null,
    Ja = null,
    qi = null,
    el = !1;
  function Zd(e, n, o) {
    var a =
      o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    el ||
      $r == null ||
      $r !== dr(a) ||
      ((a = $r),
      "selectionStart" in a && Za(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (qi && Xi(qi, a)) ||
        ((qi = a),
        (a = hs(Ja, "onSelect")),
        0 < a.length &&
          ((n = new $a("onSelect", "select", null, n, o)),
          e.push({ event: n, listeners: a }),
          (n.target = $r))));
  }
  function cs(e, n) {
    var o = {};
    return (
      (o[e.toLowerCase()] = n.toLowerCase()),
      (o["Webkit" + e] = "webkit" + n),
      (o["Moz" + e] = "moz" + n),
      o
    );
  }
  var Hr = {
      animationend: cs("Animation", "AnimationEnd"),
      animationiteration: cs("Animation", "AnimationIteration"),
      animationstart: cs("Animation", "AnimationStart"),
      transitionend: cs("Transition", "TransitionEnd"),
    },
    tl = {},
    Jd = {};
  h &&
    ((Jd = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Hr.animationend.animation,
      delete Hr.animationiteration.animation,
      delete Hr.animationstart.animation),
    "TransitionEvent" in window || delete Hr.transitionend.transition);
  function ds(e) {
    if (tl[e]) return tl[e];
    if (!Hr[e]) return e;
    var n = Hr[e],
      o;
    for (o in n) if (n.hasOwnProperty(o) && o in Jd) return (tl[e] = n[o]);
    return e;
  }
  var ef = ds("animationend"),
    tf = ds("animationiteration"),
    nf = ds("animationstart"),
    rf = ds("transitionend"),
    of = new Map(),
    sf =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Un(e, n) {
    (of.set(e, n), u(n, [e]));
  }
  for (var nl = 0; nl < sf.length; nl++) {
    var rl = sf[nl],
      mx = rl.toLowerCase(),
      gx = rl[0].toUpperCase() + rl.slice(1);
    Un(mx, "on" + gx);
  }
  (Un(ef, "onAnimationEnd"),
    Un(tf, "onAnimationIteration"),
    Un(nf, "onAnimationStart"),
    Un("dblclick", "onDoubleClick"),
    Un("focusin", "onFocus"),
    Un("focusout", "onBlur"),
    Un(rf, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    u(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    u(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    u(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    u(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    u(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Qi =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    yx = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Qi),
    );
  function af(e, n, o) {
    var a = e.type || "unknown-event";
    ((e.currentTarget = o), mv(a, n, void 0, e), (e.currentTarget = null));
  }
  function lf(e, n) {
    n = (n & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var a = e[o],
        d = a.event;
      a = a.listeners;
      e: {
        var f = void 0;
        if (n)
          for (var v = a.length - 1; 0 <= v; v--) {
            var k = a[v],
              C = k.instance,
              M = k.currentTarget;
            if (((k = k.listener), C !== f && d.isPropagationStopped()))
              break e;
            (af(d, k, M), (f = C));
          }
        else
          for (v = 0; v < a.length; v++) {
            if (
              ((k = a[v]),
              (C = k.instance),
              (M = k.currentTarget),
              (k = k.listener),
              C !== f && d.isPropagationStopped())
            )
              break e;
            (af(d, k, M), (f = C));
          }
      }
    }
    if (Xo) throw ((e = La), (Xo = !1), (La = null), e);
  }
  function Me(e, n) {
    var o = n[dl];
    o === void 0 && (o = n[dl] = new Set());
    var a = e + "__bubble";
    o.has(a) || (uf(n, e, 2, !1), o.add(a));
  }
  function il(e, n, o) {
    var a = 0;
    (n && (a |= 4), uf(o, e, a, n));
  }
  var fs = "_reactListening" + Math.random().toString(36).slice(2);
  function Zi(e) {
    if (!e[fs]) {
      ((e[fs] = !0),
        s.forEach(function (o) {
          o !== "selectionchange" && (yx.has(o) || il(o, !1, e), il(o, !0, e));
        }));
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[fs] || ((n[fs] = !0), il("selectionchange", !1, n));
    }
  }
  function uf(e, n, o, a) {
    switch (Ad(n)) {
      case 1:
        var d = Av;
        break;
      case 4:
        d = Mv;
        break;
      default:
        d = Ba;
    }
    ((o = d.bind(null, n, o, e)),
      (d = void 0),
      !Gt ||
        (n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
        (d = !0),
      a
        ? d !== void 0
          ? e.addEventListener(n, o, { capture: !0, passive: d })
          : e.addEventListener(n, o, !0)
        : d !== void 0
          ? e.addEventListener(n, o, { passive: d })
          : e.addEventListener(n, o, !1));
  }
  function ol(e, n, o, a, d) {
    var f = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var v = a.tag;
        if (v === 3 || v === 4) {
          var k = a.stateNode.containerInfo;
          if (k === d || (k.nodeType === 8 && k.parentNode === d)) break;
          if (v === 4)
            for (v = a.return; v !== null; ) {
              var C = v.tag;
              if (
                (C === 3 || C === 4) &&
                ((C = v.stateNode.containerInfo),
                C === d || (C.nodeType === 8 && C.parentNode === d))
              )
                return;
              v = v.return;
            }
          for (; k !== null; ) {
            if (((v = pr(k)), v === null)) return;
            if (((C = v.tag), C === 5 || C === 6)) {
              a = f = v;
              continue e;
            }
            k = k.parentNode;
          }
        }
        a = a.return;
      }
    xt(function () {
      var M = f,
        z = Fr(o),
        B = [];
      e: {
        var F = of.get(e);
        if (F !== void 0) {
          var Q = $a,
            ee = e;
          switch (e) {
            case "keypress":
              if (ss(o) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Gv;
              break;
            case "focusin":
              ((ee = "focus"), (Q = Ga));
              break;
            case "focusout":
              ((ee = "blur"), (Q = Ga));
              break;
            case "beforeblur":
            case "afterblur":
              Q = Ga;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Q = Ld;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = Iv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = qv;
              break;
            case ef:
            case tf:
            case nf:
              Q = _v;
              break;
            case rf:
              Q = Zv;
              break;
            case "scroll":
              Q = Dv;
              break;
            case "wheel":
              Q = ex;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = zv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = Vd;
          }
          var oe = (n & 4) !== 0,
            Ke = !oe && e === "scroll",
            N = oe ? (F !== null ? F + "Capture" : null) : F;
          oe = [];
          for (var T = M, A; T !== null; ) {
            A = T;
            var K = A.stateNode;
            if (
              (A.tag === 5 &&
                K !== null &&
                ((A = K),
                N !== null &&
                  ((K = wt(T, N)), K != null && oe.push(Ji(T, K, A)))),
              Ke)
            )
              break;
            T = T.return;
          }
          0 < oe.length &&
            ((F = new Q(F, ee, null, o, z)),
            B.push({ event: F, listeners: oe }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (
            ((F = e === "mouseover" || e === "pointerover"),
            (Q = e === "mouseout" || e === "pointerout"),
            F &&
              o !== Ii &&
              (ee = o.relatedTarget || o.fromElement) &&
              (pr(ee) || ee[kn]))
          )
            break e;
          if (
            (Q || F) &&
            ((F =
              z.window === z
                ? z
                : (F = z.ownerDocument)
                  ? F.defaultView || F.parentWindow
                  : window),
            Q
              ? ((ee = o.relatedTarget || o.toElement),
                (Q = M),
                (ee = ee ? pr(ee) : null),
                ee !== null &&
                  ((Ke = hr(ee)),
                  ee !== Ke || (ee.tag !== 5 && ee.tag !== 6)) &&
                  (ee = null))
              : ((Q = null), (ee = M)),
            Q !== ee)
          ) {
            if (
              ((oe = Ld),
              (K = "onMouseLeave"),
              (N = "onMouseEnter"),
              (T = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((oe = Vd),
                (K = "onPointerLeave"),
                (N = "onPointerEnter"),
                (T = "pointer")),
              (Ke = Q == null ? F : Yr(Q)),
              (A = ee == null ? F : Yr(ee)),
              (F = new oe(K, T + "leave", Q, o, z)),
              (F.target = Ke),
              (F.relatedTarget = A),
              (K = null),
              pr(z) === M &&
                ((oe = new oe(N, T + "enter", ee, o, z)),
                (oe.target = A),
                (oe.relatedTarget = Ke),
                (K = oe)),
              (Ke = K),
              Q && ee)
            )
              t: {
                for (oe = Q, N = ee, T = 0, A = oe; A; A = Kr(A)) T++;
                for (A = 0, K = N; K; K = Kr(K)) A++;
                for (; 0 < T - A; ) ((oe = Kr(oe)), T--);
                for (; 0 < A - T; ) ((N = Kr(N)), A--);
                for (; T--; ) {
                  if (oe === N || (N !== null && oe === N.alternate)) break t;
                  ((oe = Kr(oe)), (N = Kr(N)));
                }
                oe = null;
              }
            else oe = null;
            (Q !== null && cf(B, F, Q, oe, !1),
              ee !== null && Ke !== null && cf(B, Ke, ee, oe, !0));
          }
        }
        e: {
          if (
            ((F = M ? Yr(M) : window),
            (Q = F.nodeName && F.nodeName.toLowerCase()),
            Q === "select" || (Q === "input" && F.type === "file"))
          )
            var se = ax;
          else if (Ud(F))
            if ($d) se = dx;
            else {
              se = ux;
              var ce = lx;
            }
          else
            (Q = F.nodeName) &&
              Q.toLowerCase() === "input" &&
              (F.type === "checkbox" || F.type === "radio") &&
              (se = cx);
          if (se && (se = se(e, M))) {
            Wd(B, se, o, z);
            break e;
          }
          (ce && ce(e, F, M),
            e === "focusout" &&
              (ce = F._wrapperState) &&
              ce.controlled &&
              F.type === "number" &&
              Di(F, "number", F.value));
        }
        switch (((ce = M ? Yr(M) : window), e)) {
          case "focusin":
            (Ud(ce) || ce.contentEditable === "true") &&
              (($r = ce), (Ja = M), (qi = null));
            break;
          case "focusout":
            qi = Ja = $r = null;
            break;
          case "mousedown":
            el = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((el = !1), Zd(B, o, z));
            break;
          case "selectionchange":
            if (px) break;
          case "keydown":
          case "keyup":
            Zd(B, o, z);
        }
        var de;
        if (Xa)
          e: {
            switch (e) {
              case "compositionstart":
                var fe = "onCompositionStart";
                break e;
              case "compositionend":
                fe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                fe = "onCompositionUpdate";
                break e;
            }
            fe = void 0;
          }
        else
          Wr
            ? zd(e, o) && (fe = "onCompositionEnd")
            : e === "keydown" &&
              o.keyCode === 229 &&
              (fe = "onCompositionStart");
        (fe &&
          (Od &&
            o.locale !== "ko" &&
            (Wr || fe !== "onCompositionStart"
              ? fe === "onCompositionEnd" && Wr && (de = Md())
              : ((Bn = z),
                (Wa = "value" in Bn ? Bn.value : Bn.textContent),
                (Wr = !0))),
          (ce = hs(M, fe)),
          0 < ce.length &&
            ((fe = new Id(fe, e, null, o, z)),
            B.push({ event: fe, listeners: ce }),
            de
              ? (fe.data = de)
              : ((de = Bd(o)), de !== null && (fe.data = de)))),
          (de = nx ? rx(e, o) : ix(e, o)) &&
            ((M = hs(M, "onBeforeInput")),
            0 < M.length &&
              ((z = new Id("onBeforeInput", "beforeinput", null, o, z)),
              B.push({ event: z, listeners: M }),
              (z.data = de))));
      }
      lf(B, n);
    });
  }
  function Ji(e, n, o) {
    return { instance: e, listener: n, currentTarget: o };
  }
  function hs(e, n) {
    for (var o = n + "Capture", a = []; e !== null; ) {
      var d = e,
        f = d.stateNode;
      (d.tag === 5 &&
        f !== null &&
        ((d = f),
        (f = wt(e, o)),
        f != null && a.unshift(Ji(e, f, d)),
        (f = wt(e, n)),
        f != null && a.push(Ji(e, f, d))),
        (e = e.return));
    }
    return a;
  }
  function Kr(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function cf(e, n, o, a, d) {
    for (var f = n._reactName, v = []; o !== null && o !== a; ) {
      var k = o,
        C = k.alternate,
        M = k.stateNode;
      if (C !== null && C === a) break;
      (k.tag === 5 &&
        M !== null &&
        ((k = M),
        d
          ? ((C = wt(o, f)), C != null && v.unshift(Ji(o, C, k)))
          : d || ((C = wt(o, f)), C != null && v.push(Ji(o, C, k)))),
        (o = o.return));
    }
    v.length !== 0 && e.push({ event: n, listeners: v });
  }
  var vx = /\r\n?/g,
    xx = /\u0000|\uFFFD/g;
  function df(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        vx,
        `
`,
      )
      .replace(xx, "");
  }
  function ps(e, n, o) {
    if (((n = df(n)), df(e) !== n && o)) throw Error(i(425));
  }
  function ms() {}
  var sl = null,
    al = null;
  function ll(e, n) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof n.children == "string" ||
      typeof n.children == "number" ||
      (typeof n.dangerouslySetInnerHTML == "object" &&
        n.dangerouslySetInnerHTML !== null &&
        n.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ul = typeof setTimeout == "function" ? setTimeout : void 0,
    wx = typeof clearTimeout == "function" ? clearTimeout : void 0,
    ff = typeof Promise == "function" ? Promise : void 0,
    Sx =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof ff < "u"
          ? function (e) {
              return ff.resolve(null).then(e).catch(kx);
            }
          : ul;
  function kx(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function cl(e, n) {
    var o = n,
      a = 0;
    do {
      var d = o.nextSibling;
      if ((e.removeChild(o), d && d.nodeType === 8))
        if (((o = d.data), o === "/$")) {
          if (a === 0) {
            (e.removeChild(d), Wi(n));
            return;
          }
          a--;
        } else (o !== "$" && o !== "$?" && o !== "$!") || a++;
      o = d;
    } while (o);
    Wi(n);
  }
  function Wn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (((n = e.data), n === "$" || n === "$!" || n === "$?")) break;
        if (n === "/$") return null;
      }
    }
    return e;
  }
  function hf(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (n === 0) return e;
          n--;
        } else o === "/$" && n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Gr = Math.random().toString(36).slice(2),
    mn = "__reactFiber$" + Gr,
    eo = "__reactProps$" + Gr,
    kn = "__reactContainer$" + Gr,
    dl = "__reactEvents$" + Gr,
    bx = "__reactListeners$" + Gr,
    Cx = "__reactHandles$" + Gr;
  function pr(e) {
    var n = e[mn];
    if (n) return n;
    for (var o = e.parentNode; o; ) {
      if ((n = o[kn] || o[mn])) {
        if (
          ((o = n.alternate),
          n.child !== null || (o !== null && o.child !== null))
        )
          for (e = hf(e); e !== null; ) {
            if ((o = e[mn])) return o;
            e = hf(e);
          }
        return n;
      }
      ((e = o), (o = e.parentNode));
    }
    return null;
  }
  function to(e) {
    return (
      (e = e[mn] || e[kn]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Yr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(i(33));
  }
  function gs(e) {
    return e[eo] || null;
  }
  var fl = [],
    Xr = -1;
  function $n(e) {
    return { current: e };
  }
  function De(e) {
    0 > Xr || ((e.current = fl[Xr]), (fl[Xr] = null), Xr--);
  }
  function je(e, n) {
    (Xr++, (fl[Xr] = e.current), (e.current = n));
  }
  var Hn = {},
    at = $n(Hn),
    St = $n(!1),
    mr = Hn;
  function qr(e, n) {
    var o = e.type.contextTypes;
    if (!o) return Hn;
    var a = e.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === n)
      return a.__reactInternalMemoizedMaskedChildContext;
    var d = {},
      f;
    for (f in o) d[f] = n[f];
    return (
      a &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = n),
        (e.__reactInternalMemoizedMaskedChildContext = d)),
      d
    );
  }
  function kt(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function ys() {
    (De(St), De(at));
  }
  function pf(e, n, o) {
    if (at.current !== Hn) throw Error(i(168));
    (je(at, n), je(St, o));
  }
  function mf(e, n, o) {
    var a = e.stateNode;
    if (((n = n.childContextTypes), typeof a.getChildContext != "function"))
      return o;
    a = a.getChildContext();
    for (var d in a) if (!(d in n)) throw Error(i(108, Z(e) || "Unknown", d));
    return H({}, o, a);
  }
  function vs(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Hn),
      (mr = at.current),
      je(at, e),
      je(St, St.current),
      !0
    );
  }
  function gf(e, n, o) {
    var a = e.stateNode;
    if (!a) throw Error(i(169));
    (o
      ? ((e = mf(e, n, mr)),
        (a.__reactInternalMemoizedMergedChildContext = e),
        De(St),
        De(at),
        je(at, e))
      : De(St),
      je(St, o));
  }
  var bn = null,
    xs = !1,
    hl = !1;
  function yf(e) {
    bn === null ? (bn = [e]) : bn.push(e);
  }
  function Tx(e) {
    ((xs = !0), yf(e));
  }
  function Kn() {
    if (!hl && bn !== null) {
      hl = !0;
      var e = 0,
        n = Te;
      try {
        var o = bn;
        for (Te = 1; e < o.length; e++) {
          var a = o[e];
          do a = a(!0);
          while (a !== null);
        }
        ((bn = null), (xs = !1));
      } catch (d) {
        throw (bn !== null && (bn = bn.slice(e + 1)), vd(Ia, Kn), d);
      } finally {
        ((Te = n), (hl = !1));
      }
    }
    return null;
  }
  var Qr = [],
    Zr = 0,
    ws = null,
    Ss = 0,
    Lt = [],
    It = 0,
    gr = null,
    Cn = 1,
    Tn = "";
  function yr(e, n) {
    ((Qr[Zr++] = Ss), (Qr[Zr++] = ws), (ws = e), (Ss = n));
  }
  function vf(e, n, o) {
    ((Lt[It++] = Cn), (Lt[It++] = Tn), (Lt[It++] = gr), (gr = e));
    var a = Cn;
    e = Tn;
    var d = 32 - Yt(a) - 1;
    ((a &= ~(1 << d)), (o += 1));
    var f = 32 - Yt(n) + d;
    if (30 < f) {
      var v = d - (d % 5);
      ((f = (a & ((1 << v) - 1)).toString(32)),
        (a >>= v),
        (d -= v),
        (Cn = (1 << (32 - Yt(n) + d)) | (o << d) | a),
        (Tn = f + e));
    } else ((Cn = (1 << f) | (o << d) | a), (Tn = e));
  }
  function pl(e) {
    e.return !== null && (yr(e, 1), vf(e, 1, 0));
  }
  function ml(e) {
    for (; e === ws; )
      ((ws = Qr[--Zr]), (Qr[Zr] = null), (Ss = Qr[--Zr]), (Qr[Zr] = null));
    for (; e === gr; )
      ((gr = Lt[--It]),
        (Lt[It] = null),
        (Tn = Lt[--It]),
        (Lt[It] = null),
        (Cn = Lt[--It]),
        (Lt[It] = null));
  }
  var Nt = null,
    Rt = null,
    Ve = !1,
    qt = null;
  function xf(e, n) {
    var o = Ft(5, null, null, 0);
    ((o.elementType = "DELETED"),
      (o.stateNode = n),
      (o.return = e),
      (n = e.deletions),
      n === null ? ((e.deletions = [o]), (e.flags |= 16)) : n.push(o));
  }
  function wf(e, n) {
    switch (e.tag) {
      case 5:
        var o = e.type;
        return (
          (n =
            n.nodeType !== 1 || o.toLowerCase() !== n.nodeName.toLowerCase()
              ? null
              : n),
          n !== null
            ? ((e.stateNode = n), (Nt = e), (Rt = Wn(n.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (n = e.pendingProps === "" || n.nodeType !== 3 ? null : n),
          n !== null ? ((e.stateNode = n), (Nt = e), (Rt = null), !0) : !1
        );
      case 13:
        return (
          (n = n.nodeType !== 8 ? null : n),
          n !== null
            ? ((o = gr !== null ? { id: Cn, overflow: Tn } : null),
              (e.memoizedState = {
                dehydrated: n,
                treeContext: o,
                retryLane: 1073741824,
              }),
              (o = Ft(18, null, null, 0)),
              (o.stateNode = n),
              (o.return = e),
              (e.child = o),
              (Nt = e),
              (Rt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function gl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function yl(e) {
    if (Ve) {
      var n = Rt;
      if (n) {
        var o = n;
        if (!wf(e, n)) {
          if (gl(e)) throw Error(i(418));
          n = Wn(o.nextSibling);
          var a = Nt;
          n && wf(e, n)
            ? xf(a, o)
            : ((e.flags = (e.flags & -4097) | 2), (Ve = !1), (Nt = e));
        }
      } else {
        if (gl(e)) throw Error(i(418));
        ((e.flags = (e.flags & -4097) | 2), (Ve = !1), (Nt = e));
      }
    }
  }
  function Sf(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    Nt = e;
  }
  function ks(e) {
    if (e !== Nt) return !1;
    if (!Ve) return (Sf(e), (Ve = !0), !1);
    var n;
    if (
      ((n = e.tag !== 3) &&
        !(n = e.tag !== 5) &&
        ((n = e.type),
        (n = n !== "head" && n !== "body" && !ll(e.type, e.memoizedProps))),
      n && (n = Rt))
    ) {
      if (gl(e)) throw (kf(), Error(i(418)));
      for (; n; ) (xf(e, n), (n = Wn(n.nextSibling)));
    }
    if ((Sf(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(i(317));
      e: {
        for (e = e.nextSibling, n = 0; e; ) {
          if (e.nodeType === 8) {
            var o = e.data;
            if (o === "/$") {
              if (n === 0) {
                Rt = Wn(e.nextSibling);
                break e;
              }
              n--;
            } else (o !== "$" && o !== "$!" && o !== "$?") || n++;
          }
          e = e.nextSibling;
        }
        Rt = null;
      }
    } else Rt = Nt ? Wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function kf() {
    for (var e = Rt; e; ) e = Wn(e.nextSibling);
  }
  function Jr() {
    ((Rt = Nt = null), (Ve = !1));
  }
  function vl(e) {
    qt === null ? (qt = [e]) : qt.push(e);
  }
  var Ex = $.ReactCurrentBatchConfig;
  function no(e, n, o) {
    if (
      ((e = o.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (o._owner) {
        if (((o = o._owner), o)) {
          if (o.tag !== 1) throw Error(i(309));
          var a = o.stateNode;
        }
        if (!a) throw Error(i(147, e));
        var d = a,
          f = "" + e;
        return n !== null &&
          n.ref !== null &&
          typeof n.ref == "function" &&
          n.ref._stringRef === f
          ? n.ref
          : ((n = function (v) {
              var k = d.refs;
              v === null ? delete k[f] : (k[f] = v);
            }),
            (n._stringRef = f),
            n);
      }
      if (typeof e != "string") throw Error(i(284));
      if (!o._owner) throw Error(i(290, e));
    }
    return e;
  }
  function bs(e, n) {
    throw (
      (e = Object.prototype.toString.call(n)),
      Error(
        i(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(n).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function bf(e) {
    var n = e._init;
    return n(e._payload);
  }
  function Cf(e) {
    function n(N, T) {
      if (e) {
        var A = N.deletions;
        A === null ? ((N.deletions = [T]), (N.flags |= 16)) : A.push(T);
      }
    }
    function o(N, T) {
      if (!e) return null;
      for (; T !== null; ) (n(N, T), (T = T.sibling));
      return null;
    }
    function a(N, T) {
      for (N = new Map(); T !== null; )
        (T.key !== null ? N.set(T.key, T) : N.set(T.index, T), (T = T.sibling));
      return N;
    }
    function d(N, T) {
      return ((N = er(N, T)), (N.index = 0), (N.sibling = null), N);
    }
    function f(N, T, A) {
      return (
        (N.index = A),
        e
          ? ((A = N.alternate),
            A !== null
              ? ((A = A.index), A < T ? ((N.flags |= 2), T) : A)
              : ((N.flags |= 2), T))
          : ((N.flags |= 1048576), T)
      );
    }
    function v(N) {
      return (e && N.alternate === null && (N.flags |= 2), N);
    }
    function k(N, T, A, K) {
      return T === null || T.tag !== 6
        ? ((T = uu(A, N.mode, K)), (T.return = N), T)
        : ((T = d(T, A)), (T.return = N), T);
    }
    function C(N, T, A, K) {
      var se = A.type;
      return se === le
        ? z(N, T, A.props.children, K, A.key)
        : T !== null &&
            (T.elementType === se ||
              (typeof se == "object" &&
                se !== null &&
                se.$$typeof === we &&
                bf(se) === T.type))
          ? ((K = d(T, A.props)), (K.ref = no(N, T, A)), (K.return = N), K)
          : ((K = Gs(A.type, A.key, A.props, null, N.mode, K)),
            (K.ref = no(N, T, A)),
            (K.return = N),
            K);
    }
    function M(N, T, A, K) {
      return T === null ||
        T.tag !== 4 ||
        T.stateNode.containerInfo !== A.containerInfo ||
        T.stateNode.implementation !== A.implementation
        ? ((T = cu(A, N.mode, K)), (T.return = N), T)
        : ((T = d(T, A.children || [])), (T.return = N), T);
    }
    function z(N, T, A, K, se) {
      return T === null || T.tag !== 7
        ? ((T = Tr(A, N.mode, K, se)), (T.return = N), T)
        : ((T = d(T, A)), (T.return = N), T);
    }
    function B(N, T, A) {
      if ((typeof T == "string" && T !== "") || typeof T == "number")
        return ((T = uu("" + T, N.mode, A)), (T.return = N), T);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case W:
            return (
              (A = Gs(T.type, T.key, T.props, null, N.mode, A)),
              (A.ref = no(N, null, T)),
              (A.return = N),
              A
            );
          case q:
            return ((T = cu(T, N.mode, A)), (T.return = N), T);
          case we:
            var K = T._init;
            return B(N, K(T._payload), A);
        }
        if (In(T) || U(T))
          return ((T = Tr(T, N.mode, A, null)), (T.return = N), T);
        bs(N, T);
      }
      return null;
    }
    function F(N, T, A, K) {
      var se = T !== null ? T.key : null;
      if ((typeof A == "string" && A !== "") || typeof A == "number")
        return se !== null ? null : k(N, T, "" + A, K);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case W:
            return A.key === se ? C(N, T, A, K) : null;
          case q:
            return A.key === se ? M(N, T, A, K) : null;
          case we:
            return ((se = A._init), F(N, T, se(A._payload), K));
        }
        if (In(A) || U(A)) return se !== null ? null : z(N, T, A, K, null);
        bs(N, A);
      }
      return null;
    }
    function Q(N, T, A, K, se) {
      if ((typeof K == "string" && K !== "") || typeof K == "number")
        return ((N = N.get(A) || null), k(T, N, "" + K, se));
      if (typeof K == "object" && K !== null) {
        switch (K.$$typeof) {
          case W:
            return (
              (N = N.get(K.key === null ? A : K.key) || null),
              C(T, N, K, se)
            );
          case q:
            return (
              (N = N.get(K.key === null ? A : K.key) || null),
              M(T, N, K, se)
            );
          case we:
            var ce = K._init;
            return Q(N, T, A, ce(K._payload), se);
        }
        if (In(K) || U(K))
          return ((N = N.get(A) || null), z(T, N, K, se, null));
        bs(T, K);
      }
      return null;
    }
    function ee(N, T, A, K) {
      for (
        var se = null, ce = null, de = T, fe = (T = 0), tt = null;
        de !== null && fe < A.length;
        fe++
      ) {
        de.index > fe ? ((tt = de), (de = null)) : (tt = de.sibling);
        var ke = F(N, de, A[fe], K);
        if (ke === null) {
          de === null && (de = tt);
          break;
        }
        (e && de && ke.alternate === null && n(N, de),
          (T = f(ke, T, fe)),
          ce === null ? (se = ke) : (ce.sibling = ke),
          (ce = ke),
          (de = tt));
      }
      if (fe === A.length) return (o(N, de), Ve && yr(N, fe), se);
      if (de === null) {
        for (; fe < A.length; fe++)
          ((de = B(N, A[fe], K)),
            de !== null &&
              ((T = f(de, T, fe)),
              ce === null ? (se = de) : (ce.sibling = de),
              (ce = de)));
        return (Ve && yr(N, fe), se);
      }
      for (de = a(N, de); fe < A.length; fe++)
        ((tt = Q(de, N, fe, A[fe], K)),
          tt !== null &&
            (e &&
              tt.alternate !== null &&
              de.delete(tt.key === null ? fe : tt.key),
            (T = f(tt, T, fe)),
            ce === null ? (se = tt) : (ce.sibling = tt),
            (ce = tt)));
      return (
        e &&
          de.forEach(function (tr) {
            return n(N, tr);
          }),
        Ve && yr(N, fe),
        se
      );
    }
    function oe(N, T, A, K) {
      var se = U(A);
      if (typeof se != "function") throw Error(i(150));
      if (((A = se.call(A)), A == null)) throw Error(i(151));
      for (
        var ce = (se = null), de = T, fe = (T = 0), tt = null, ke = A.next();
        de !== null && !ke.done;
        fe++, ke = A.next()
      ) {
        de.index > fe ? ((tt = de), (de = null)) : (tt = de.sibling);
        var tr = F(N, de, ke.value, K);
        if (tr === null) {
          de === null && (de = tt);
          break;
        }
        (e && de && tr.alternate === null && n(N, de),
          (T = f(tr, T, fe)),
          ce === null ? (se = tr) : (ce.sibling = tr),
          (ce = tr),
          (de = tt));
      }
      if (ke.done) return (o(N, de), Ve && yr(N, fe), se);
      if (de === null) {
        for (; !ke.done; fe++, ke = A.next())
          ((ke = B(N, ke.value, K)),
            ke !== null &&
              ((T = f(ke, T, fe)),
              ce === null ? (se = ke) : (ce.sibling = ke),
              (ce = ke)));
        return (Ve && yr(N, fe), se);
      }
      for (de = a(N, de); !ke.done; fe++, ke = A.next())
        ((ke = Q(de, N, fe, ke.value, K)),
          ke !== null &&
            (e &&
              ke.alternate !== null &&
              de.delete(ke.key === null ? fe : ke.key),
            (T = f(ke, T, fe)),
            ce === null ? (se = ke) : (ce.sibling = ke),
            (ce = ke)));
      return (
        e &&
          de.forEach(function (o0) {
            return n(N, o0);
          }),
        Ve && yr(N, fe),
        se
      );
    }
    function Ke(N, T, A, K) {
      if (
        (typeof A == "object" &&
          A !== null &&
          A.type === le &&
          A.key === null &&
          (A = A.props.children),
        typeof A == "object" && A !== null)
      ) {
        switch (A.$$typeof) {
          case W:
            e: {
              for (var se = A.key, ce = T; ce !== null; ) {
                if (ce.key === se) {
                  if (((se = A.type), se === le)) {
                    if (ce.tag === 7) {
                      (o(N, ce.sibling),
                        (T = d(ce, A.props.children)),
                        (T.return = N),
                        (N = T));
                      break e;
                    }
                  } else if (
                    ce.elementType === se ||
                    (typeof se == "object" &&
                      se !== null &&
                      se.$$typeof === we &&
                      bf(se) === ce.type)
                  ) {
                    (o(N, ce.sibling),
                      (T = d(ce, A.props)),
                      (T.ref = no(N, ce, A)),
                      (T.return = N),
                      (N = T));
                    break e;
                  }
                  o(N, ce);
                  break;
                } else n(N, ce);
                ce = ce.sibling;
              }
              A.type === le
                ? ((T = Tr(A.props.children, N.mode, K, A.key)),
                  (T.return = N),
                  (N = T))
                : ((K = Gs(A.type, A.key, A.props, null, N.mode, K)),
                  (K.ref = no(N, T, A)),
                  (K.return = N),
                  (N = K));
            }
            return v(N);
          case q:
            e: {
              for (ce = A.key; T !== null; ) {
                if (T.key === ce)
                  if (
                    T.tag === 4 &&
                    T.stateNode.containerInfo === A.containerInfo &&
                    T.stateNode.implementation === A.implementation
                  ) {
                    (o(N, T.sibling),
                      (T = d(T, A.children || [])),
                      (T.return = N),
                      (N = T));
                    break e;
                  } else {
                    o(N, T);
                    break;
                  }
                else n(N, T);
                T = T.sibling;
              }
              ((T = cu(A, N.mode, K)), (T.return = N), (N = T));
            }
            return v(N);
          case we:
            return ((ce = A._init), Ke(N, T, ce(A._payload), K));
        }
        if (In(A)) return ee(N, T, A, K);
        if (U(A)) return oe(N, T, A, K);
        bs(N, A);
      }
      return (typeof A == "string" && A !== "") || typeof A == "number"
        ? ((A = "" + A),
          T !== null && T.tag === 6
            ? (o(N, T.sibling), (T = d(T, A)), (T.return = N), (N = T))
            : (o(N, T), (T = uu(A, N.mode, K)), (T.return = N), (N = T)),
          v(N))
        : o(N, T);
    }
    return Ke;
  }
  var ei = Cf(!0),
    Tf = Cf(!1),
    Cs = $n(null),
    Ts = null,
    ti = null,
    xl = null;
  function wl() {
    xl = ti = Ts = null;
  }
  function Sl(e) {
    var n = Cs.current;
    (De(Cs), (e._currentValue = n));
  }
  function kl(e, n, o) {
    for (; e !== null; ) {
      var a = e.alternate;
      if (
        ((e.childLanes & n) !== n
          ? ((e.childLanes |= n), a !== null && (a.childLanes |= n))
          : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n),
        e === o)
      )
        break;
      e = e.return;
    }
  }
  function ni(e, n) {
    ((Ts = e),
      (xl = ti = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & n) !== 0 && (bt = !0), (e.firstContext = null)));
  }
  function Vt(e) {
    var n = e._currentValue;
    if (xl !== e)
      if (((e = { context: e, memoizedValue: n, next: null }), ti === null)) {
        if (Ts === null) throw Error(i(308));
        ((ti = e), (Ts.dependencies = { lanes: 0, firstContext: e }));
      } else ti = ti.next = e;
    return n;
  }
  var vr = null;
  function bl(e) {
    vr === null ? (vr = [e]) : vr.push(e);
  }
  function Ef(e, n, o, a) {
    var d = n.interleaved;
    return (
      d === null ? ((o.next = o), bl(n)) : ((o.next = d.next), (d.next = o)),
      (n.interleaved = o),
      En(e, a)
    );
  }
  function En(e, n) {
    e.lanes |= n;
    var o = e.alternate;
    for (o !== null && (o.lanes |= n), o = e, e = e.return; e !== null; )
      ((e.childLanes |= n),
        (o = e.alternate),
        o !== null && (o.childLanes |= n),
        (o = e),
        (e = e.return));
    return o.tag === 3 ? o.stateNode : null;
  }
  var Gn = !1;
  function Cl(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Pf(e, n) {
    ((e = e.updateQueue),
      n.updateQueue === e &&
        (n.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function Pn(e, n) {
    return {
      eventTime: e,
      lane: n,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Yn(e, n, o) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (Se & 2) !== 0)) {
      var d = a.pending;
      return (
        d === null ? (n.next = n) : ((n.next = d.next), (d.next = n)),
        (a.pending = n),
        En(e, o)
      );
    }
    return (
      (d = a.interleaved),
      d === null ? ((n.next = n), bl(a)) : ((n.next = d.next), (d.next = n)),
      (a.interleaved = n),
      En(e, o)
    );
  }
  function Es(e, n, o) {
    if (
      ((n = n.updateQueue), n !== null && ((n = n.shared), (o & 4194240) !== 0))
    ) {
      var a = n.lanes;
      ((a &= e.pendingLanes), (o |= a), (n.lanes = o), _a(e, o));
    }
  }
  function jf(e, n) {
    var o = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), o === a)) {
      var d = null,
        f = null;
      if (((o = o.firstBaseUpdate), o !== null)) {
        do {
          var v = {
            eventTime: o.eventTime,
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null,
          };
          (f === null ? (d = f = v) : (f = f.next = v), (o = o.next));
        } while (o !== null);
        f === null ? (d = f = n) : (f = f.next = n);
      } else d = f = n;
      ((o = {
        baseState: a.baseState,
        firstBaseUpdate: d,
        lastBaseUpdate: f,
        shared: a.shared,
        effects: a.effects,
      }),
        (e.updateQueue = o));
      return;
    }
    ((e = o.lastBaseUpdate),
      e === null ? (o.firstBaseUpdate = n) : (e.next = n),
      (o.lastBaseUpdate = n));
  }
  function Ps(e, n, o, a) {
    var d = e.updateQueue;
    Gn = !1;
    var f = d.firstBaseUpdate,
      v = d.lastBaseUpdate,
      k = d.shared.pending;
    if (k !== null) {
      d.shared.pending = null;
      var C = k,
        M = C.next;
      ((C.next = null), v === null ? (f = M) : (v.next = M), (v = C));
      var z = e.alternate;
      z !== null &&
        ((z = z.updateQueue),
        (k = z.lastBaseUpdate),
        k !== v &&
          (k === null ? (z.firstBaseUpdate = M) : (k.next = M),
          (z.lastBaseUpdate = C)));
    }
    if (f !== null) {
      var B = d.baseState;
      ((v = 0), (z = M = C = null), (k = f));
      do {
        var F = k.lane,
          Q = k.eventTime;
        if ((a & F) === F) {
          z !== null &&
            (z = z.next =
              {
                eventTime: Q,
                lane: 0,
                tag: k.tag,
                payload: k.payload,
                callback: k.callback,
                next: null,
              });
          e: {
            var ee = e,
              oe = k;
            switch (((F = n), (Q = o), oe.tag)) {
              case 1:
                if (((ee = oe.payload), typeof ee == "function")) {
                  B = ee.call(Q, B, F);
                  break e;
                }
                B = ee;
                break e;
              case 3:
                ee.flags = (ee.flags & -65537) | 128;
              case 0:
                if (
                  ((ee = oe.payload),
                  (F = typeof ee == "function" ? ee.call(Q, B, F) : ee),
                  F == null)
                )
                  break e;
                B = H({}, B, F);
                break e;
              case 2:
                Gn = !0;
            }
          }
          k.callback !== null &&
            k.lane !== 0 &&
            ((e.flags |= 64),
            (F = d.effects),
            F === null ? (d.effects = [k]) : F.push(k));
        } else
          ((Q = {
            eventTime: Q,
            lane: F,
            tag: k.tag,
            payload: k.payload,
            callback: k.callback,
            next: null,
          }),
            z === null ? ((M = z = Q), (C = B)) : (z = z.next = Q),
            (v |= F));
        if (((k = k.next), k === null)) {
          if (((k = d.shared.pending), k === null)) break;
          ((F = k),
            (k = F.next),
            (F.next = null),
            (d.lastBaseUpdate = F),
            (d.shared.pending = null));
        }
      } while (!0);
      if (
        (z === null && (C = B),
        (d.baseState = C),
        (d.firstBaseUpdate = M),
        (d.lastBaseUpdate = z),
        (n = d.shared.interleaved),
        n !== null)
      ) {
        d = n;
        do ((v |= d.lane), (d = d.next));
        while (d !== n);
      } else f === null && (d.shared.lanes = 0);
      ((Sr |= v), (e.lanes = v), (e.memoizedState = B));
    }
  }
  function Nf(e, n, o) {
    if (((e = n.effects), (n.effects = null), e !== null))
      for (n = 0; n < e.length; n++) {
        var a = e[n],
          d = a.callback;
        if (d !== null) {
          if (((a.callback = null), (a = o), typeof d != "function"))
            throw Error(i(191, d));
          d.call(a);
        }
      }
  }
  var ro = {},
    gn = $n(ro),
    io = $n(ro),
    oo = $n(ro);
  function xr(e) {
    if (e === ro) throw Error(i(174));
    return e;
  }
  function Tl(e, n) {
    switch ((je(oo, n), je(io, e), je(gn, ro), (e = n.nodeType), e)) {
      case 9:
      case 11:
        n = (n = n.documentElement) ? n.namespaceURI : un(null, "");
        break;
      default:
        ((e = e === 8 ? n.parentNode : n),
          (n = e.namespaceURI || null),
          (e = e.tagName),
          (n = un(n, e)));
    }
    (De(gn), je(gn, n));
  }
  function ri() {
    (De(gn), De(io), De(oo));
  }
  function Rf(e) {
    xr(oo.current);
    var n = xr(gn.current),
      o = un(n, e.type);
    n !== o && (je(io, e), je(gn, o));
  }
  function El(e) {
    io.current === e && (De(gn), De(io));
  }
  var Fe = $n(0);
  function js(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var o = n.memoizedState;
        if (
          o !== null &&
          ((o = o.dehydrated), o === null || o.data === "$?" || o.data === "$!")
        )
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
    return null;
  }
  var Pl = [];
  function jl() {
    for (var e = 0; e < Pl.length; e++)
      Pl[e]._workInProgressVersionPrimary = null;
    Pl.length = 0;
  }
  var Ns = $.ReactCurrentDispatcher,
    Nl = $.ReactCurrentBatchConfig,
    wr = 0,
    ze = null,
    Xe = null,
    Je = null,
    Rs = !1,
    so = !1,
    ao = 0,
    Px = 0;
  function lt() {
    throw Error(i(321));
  }
  function Rl(e, n) {
    if (n === null) return !1;
    for (var o = 0; o < n.length && o < e.length; o++)
      if (!Xt(e[o], n[o])) return !1;
    return !0;
  }
  function Al(e, n, o, a, d, f) {
    if (
      ((wr = f),
      (ze = n),
      (n.memoizedState = null),
      (n.updateQueue = null),
      (n.lanes = 0),
      (Ns.current = e === null || e.memoizedState === null ? Ax : Mx),
      (e = o(a, d)),
      so)
    ) {
      f = 0;
      do {
        if (((so = !1), (ao = 0), 25 <= f)) throw Error(i(301));
        ((f += 1),
          (Je = Xe = null),
          (n.updateQueue = null),
          (Ns.current = Dx),
          (e = o(a, d)));
      } while (so);
    }
    if (
      ((Ns.current = Ds),
      (n = Xe !== null && Xe.next !== null),
      (wr = 0),
      (Je = Xe = ze = null),
      (Rs = !1),
      n)
    )
      throw Error(i(300));
    return e;
  }
  function Ml() {
    var e = ao !== 0;
    return ((ao = 0), e);
  }
  function yn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Je === null ? (ze.memoizedState = Je = e) : (Je = Je.next = e), Je);
  }
  function Ot() {
    if (Xe === null) {
      var e = ze.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Xe.next;
    var n = Je === null ? ze.memoizedState : Je.next;
    if (n !== null) ((Je = n), (Xe = e));
    else {
      if (e === null) throw Error(i(310));
      ((Xe = e),
        (e = {
          memoizedState: Xe.memoizedState,
          baseState: Xe.baseState,
          baseQueue: Xe.baseQueue,
          queue: Xe.queue,
          next: null,
        }),
        Je === null ? (ze.memoizedState = Je = e) : (Je = Je.next = e));
    }
    return Je;
  }
  function lo(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Dl(e) {
    var n = Ot(),
      o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var a = Xe,
      d = a.baseQueue,
      f = o.pending;
    if (f !== null) {
      if (d !== null) {
        var v = d.next;
        ((d.next = f.next), (f.next = v));
      }
      ((a.baseQueue = d = f), (o.pending = null));
    }
    if (d !== null) {
      ((f = d.next), (a = a.baseState));
      var k = (v = null),
        C = null,
        M = f;
      do {
        var z = M.lane;
        if ((wr & z) === z)
          (C !== null &&
            (C = C.next =
              {
                lane: 0,
                action: M.action,
                hasEagerState: M.hasEagerState,
                eagerState: M.eagerState,
                next: null,
              }),
            (a = M.hasEagerState ? M.eagerState : e(a, M.action)));
        else {
          var B = {
            lane: z,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          };
          (C === null ? ((k = C = B), (v = a)) : (C = C.next = B),
            (ze.lanes |= z),
            (Sr |= z));
        }
        M = M.next;
      } while (M !== null && M !== f);
      (C === null ? (v = a) : (C.next = k),
        Xt(a, n.memoizedState) || (bt = !0),
        (n.memoizedState = a),
        (n.baseState = v),
        (n.baseQueue = C),
        (o.lastRenderedState = a));
    }
    if (((e = o.interleaved), e !== null)) {
      d = e;
      do ((f = d.lane), (ze.lanes |= f), (Sr |= f), (d = d.next));
      while (d !== e);
    } else d === null && (o.lanes = 0);
    return [n.memoizedState, o.dispatch];
  }
  function Ll(e) {
    var n = Ot(),
      o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var a = o.dispatch,
      d = o.pending,
      f = n.memoizedState;
    if (d !== null) {
      o.pending = null;
      var v = (d = d.next);
      do ((f = e(f, v.action)), (v = v.next));
      while (v !== d);
      (Xt(f, n.memoizedState) || (bt = !0),
        (n.memoizedState = f),
        n.baseQueue === null && (n.baseState = f),
        (o.lastRenderedState = f));
    }
    return [f, a];
  }
  function Af() {}
  function Mf(e, n) {
    var o = ze,
      a = Ot(),
      d = n(),
      f = !Xt(a.memoizedState, d);
    if (
      (f && ((a.memoizedState = d), (bt = !0)),
      (a = a.queue),
      Il(If.bind(null, o, a, e), [e]),
      a.getSnapshot !== n || f || (Je !== null && Je.memoizedState.tag & 1))
    ) {
      if (
        ((o.flags |= 2048),
        uo(9, Lf.bind(null, o, a, d, n), void 0, null),
        et === null)
      )
        throw Error(i(349));
      (wr & 30) !== 0 || Df(o, n, d);
    }
    return d;
  }
  function Df(e, n, o) {
    ((e.flags |= 16384),
      (e = { getSnapshot: n, value: o }),
      (n = ze.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }),
          (ze.updateQueue = n),
          (n.stores = [e]))
        : ((o = n.stores), o === null ? (n.stores = [e]) : o.push(e)));
  }
  function Lf(e, n, o, a) {
    ((n.value = o), (n.getSnapshot = a), Vf(n) && Of(e));
  }
  function If(e, n, o) {
    return o(function () {
      Vf(n) && Of(e);
    });
  }
  function Vf(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var o = n();
      return !Xt(e, o);
    } catch {
      return !0;
    }
  }
  function Of(e) {
    var n = En(e, 1);
    n !== null && en(n, e, 1, -1);
  }
  function _f(e) {
    var n = yn();
    return (
      typeof e == "function" && (e = e()),
      (n.memoizedState = n.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: lo,
        lastRenderedState: e,
      }),
      (n.queue = e),
      (e = e.dispatch = Rx.bind(null, ze, e)),
      [n.memoizedState, e]
    );
  }
  function uo(e, n, o, a) {
    return (
      (e = { tag: e, create: n, destroy: o, deps: a, next: null }),
      (n = ze.updateQueue),
      n === null
        ? ((n = { lastEffect: null, stores: null }),
          (ze.updateQueue = n),
          (n.lastEffect = e.next = e))
        : ((o = n.lastEffect),
          o === null
            ? (n.lastEffect = e.next = e)
            : ((a = o.next), (o.next = e), (e.next = a), (n.lastEffect = e))),
      e
    );
  }
  function Ff() {
    return Ot().memoizedState;
  }
  function As(e, n, o, a) {
    var d = yn();
    ((ze.flags |= e),
      (d.memoizedState = uo(1 | n, o, void 0, a === void 0 ? null : a)));
  }
  function Ms(e, n, o, a) {
    var d = Ot();
    a = a === void 0 ? null : a;
    var f = void 0;
    if (Xe !== null) {
      var v = Xe.memoizedState;
      if (((f = v.destroy), a !== null && Rl(a, v.deps))) {
        d.memoizedState = uo(n, o, f, a);
        return;
      }
    }
    ((ze.flags |= e), (d.memoizedState = uo(1 | n, o, f, a)));
  }
  function zf(e, n) {
    return As(8390656, 8, e, n);
  }
  function Il(e, n) {
    return Ms(2048, 8, e, n);
  }
  function Bf(e, n) {
    return Ms(4, 2, e, n);
  }
  function Uf(e, n) {
    return Ms(4, 4, e, n);
  }
  function Wf(e, n) {
    if (typeof n == "function")
      return (
        (e = e()),
        n(e),
        function () {
          n(null);
        }
      );
    if (n != null)
      return (
        (e = e()),
        (n.current = e),
        function () {
          n.current = null;
        }
      );
  }
  function $f(e, n, o) {
    return (
      (o = o != null ? o.concat([e]) : null),
      Ms(4, 4, Wf.bind(null, n, e), o)
    );
  }
  function Vl() {}
  function Hf(e, n) {
    var o = Ot();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return a !== null && n !== null && Rl(n, a[1])
      ? a[0]
      : ((o.memoizedState = [e, n]), e);
  }
  function Kf(e, n) {
    var o = Ot();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return a !== null && n !== null && Rl(n, a[1])
      ? a[0]
      : ((e = e()), (o.memoizedState = [e, n]), e);
  }
  function Gf(e, n, o) {
    return (wr & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (bt = !0)), (e.memoizedState = o))
      : (Xt(o, n) ||
          ((o = kd()), (ze.lanes |= o), (Sr |= o), (e.baseState = !0)),
        n);
  }
  function jx(e, n) {
    var o = Te;
    ((Te = o !== 0 && 4 > o ? o : 4), e(!0));
    var a = Nl.transition;
    Nl.transition = {};
    try {
      (e(!1), n());
    } finally {
      ((Te = o), (Nl.transition = a));
    }
  }
  function Yf() {
    return Ot().memoizedState;
  }
  function Nx(e, n, o) {
    var a = Zn(e);
    if (
      ((o = {
        lane: a,
        action: o,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Xf(e))
    )
      qf(n, o);
    else if (((o = Ef(e, n, o, a)), o !== null)) {
      var d = mt();
      (en(o, e, a, d), Qf(o, n, a));
    }
  }
  function Rx(e, n, o) {
    var a = Zn(e),
      d = {
        lane: a,
        action: o,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Xf(e)) qf(n, d);
    else {
      var f = e.alternate;
      if (
        e.lanes === 0 &&
        (f === null || f.lanes === 0) &&
        ((f = n.lastRenderedReducer), f !== null)
      )
        try {
          var v = n.lastRenderedState,
            k = f(v, o);
          if (((d.hasEagerState = !0), (d.eagerState = k), Xt(k, v))) {
            var C = n.interleaved;
            (C === null
              ? ((d.next = d), bl(n))
              : ((d.next = C.next), (C.next = d)),
              (n.interleaved = d));
            return;
          }
        } catch {}
      ((o = Ef(e, n, d, a)),
        o !== null && ((d = mt()), en(o, e, a, d), Qf(o, n, a)));
    }
  }
  function Xf(e) {
    var n = e.alternate;
    return e === ze || (n !== null && n === ze);
  }
  function qf(e, n) {
    so = Rs = !0;
    var o = e.pending;
    (o === null ? (n.next = n) : ((n.next = o.next), (o.next = n)),
      (e.pending = n));
  }
  function Qf(e, n, o) {
    if ((o & 4194240) !== 0) {
      var a = n.lanes;
      ((a &= e.pendingLanes), (o |= a), (n.lanes = o), _a(e, o));
    }
  }
  var Ds = {
      readContext: Vt,
      useCallback: lt,
      useContext: lt,
      useEffect: lt,
      useImperativeHandle: lt,
      useInsertionEffect: lt,
      useLayoutEffect: lt,
      useMemo: lt,
      useReducer: lt,
      useRef: lt,
      useState: lt,
      useDebugValue: lt,
      useDeferredValue: lt,
      useTransition: lt,
      useMutableSource: lt,
      useSyncExternalStore: lt,
      useId: lt,
      unstable_isNewReconciler: !1,
    },
    Ax = {
      readContext: Vt,
      useCallback: function (e, n) {
        return ((yn().memoizedState = [e, n === void 0 ? null : n]), e);
      },
      useContext: Vt,
      useEffect: zf,
      useImperativeHandle: function (e, n, o) {
        return (
          (o = o != null ? o.concat([e]) : null),
          As(4194308, 4, Wf.bind(null, n, e), o)
        );
      },
      useLayoutEffect: function (e, n) {
        return As(4194308, 4, e, n);
      },
      useInsertionEffect: function (e, n) {
        return As(4, 2, e, n);
      },
      useMemo: function (e, n) {
        var o = yn();
        return (
          (n = n === void 0 ? null : n),
          (e = e()),
          (o.memoizedState = [e, n]),
          e
        );
      },
      useReducer: function (e, n, o) {
        var a = yn();
        return (
          (n = o !== void 0 ? o(n) : n),
          (a.memoizedState = a.baseState = n),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: n,
          }),
          (a.queue = e),
          (e = e.dispatch = Nx.bind(null, ze, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var n = yn();
        return ((e = { current: e }), (n.memoizedState = e));
      },
      useState: _f,
      useDebugValue: Vl,
      useDeferredValue: function (e) {
        return (yn().memoizedState = e);
      },
      useTransition: function () {
        var e = _f(!1),
          n = e[0];
        return ((e = jx.bind(null, e[1])), (yn().memoizedState = e), [n, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, n, o) {
        var a = ze,
          d = yn();
        if (Ve) {
          if (o === void 0) throw Error(i(407));
          o = o();
        } else {
          if (((o = n()), et === null)) throw Error(i(349));
          (wr & 30) !== 0 || Df(a, n, o);
        }
        d.memoizedState = o;
        var f = { value: o, getSnapshot: n };
        return (
          (d.queue = f),
          zf(If.bind(null, a, f, e), [e]),
          (a.flags |= 2048),
          uo(9, Lf.bind(null, a, f, o, n), void 0, null),
          o
        );
      },
      useId: function () {
        var e = yn(),
          n = et.identifierPrefix;
        if (Ve) {
          var o = Tn,
            a = Cn;
          ((o = (a & ~(1 << (32 - Yt(a) - 1))).toString(32) + o),
            (n = ":" + n + "R" + o),
            (o = ao++),
            0 < o && (n += "H" + o.toString(32)),
            (n += ":"));
        } else ((o = Px++), (n = ":" + n + "r" + o.toString(32) + ":"));
        return (e.memoizedState = n);
      },
      unstable_isNewReconciler: !1,
    },
    Mx = {
      readContext: Vt,
      useCallback: Hf,
      useContext: Vt,
      useEffect: Il,
      useImperativeHandle: $f,
      useInsertionEffect: Bf,
      useLayoutEffect: Uf,
      useMemo: Kf,
      useReducer: Dl,
      useRef: Ff,
      useState: function () {
        return Dl(lo);
      },
      useDebugValue: Vl,
      useDeferredValue: function (e) {
        var n = Ot();
        return Gf(n, Xe.memoizedState, e);
      },
      useTransition: function () {
        var e = Dl(lo)[0],
          n = Ot().memoizedState;
        return [e, n];
      },
      useMutableSource: Af,
      useSyncExternalStore: Mf,
      useId: Yf,
      unstable_isNewReconciler: !1,
    },
    Dx = {
      readContext: Vt,
      useCallback: Hf,
      useContext: Vt,
      useEffect: Il,
      useImperativeHandle: $f,
      useInsertionEffect: Bf,
      useLayoutEffect: Uf,
      useMemo: Kf,
      useReducer: Ll,
      useRef: Ff,
      useState: function () {
        return Ll(lo);
      },
      useDebugValue: Vl,
      useDeferredValue: function (e) {
        var n = Ot();
        return Xe === null ? (n.memoizedState = e) : Gf(n, Xe.memoizedState, e);
      },
      useTransition: function () {
        var e = Ll(lo)[0],
          n = Ot().memoizedState;
        return [e, n];
      },
      useMutableSource: Af,
      useSyncExternalStore: Mf,
      useId: Yf,
      unstable_isNewReconciler: !1,
    };
  function Qt(e, n) {
    if (e && e.defaultProps) {
      ((n = H({}, n)), (e = e.defaultProps));
      for (var o in e) n[o] === void 0 && (n[o] = e[o]);
      return n;
    }
    return n;
  }
  function Ol(e, n, o, a) {
    ((n = e.memoizedState),
      (o = o(a, n)),
      (o = o == null ? n : H({}, n, o)),
      (e.memoizedState = o),
      e.lanes === 0 && (e.updateQueue.baseState = o));
  }
  var Ls = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? hr(e) === e : !1;
    },
    enqueueSetState: function (e, n, o) {
      e = e._reactInternals;
      var a = mt(),
        d = Zn(e),
        f = Pn(a, d);
      ((f.payload = n),
        o != null && (f.callback = o),
        (n = Yn(e, f, d)),
        n !== null && (en(n, e, d, a), Es(n, e, d)));
    },
    enqueueReplaceState: function (e, n, o) {
      e = e._reactInternals;
      var a = mt(),
        d = Zn(e),
        f = Pn(a, d);
      ((f.tag = 1),
        (f.payload = n),
        o != null && (f.callback = o),
        (n = Yn(e, f, d)),
        n !== null && (en(n, e, d, a), Es(n, e, d)));
    },
    enqueueForceUpdate: function (e, n) {
      e = e._reactInternals;
      var o = mt(),
        a = Zn(e),
        d = Pn(o, a);
      ((d.tag = 2),
        n != null && (d.callback = n),
        (n = Yn(e, d, a)),
        n !== null && (en(n, e, a, o), Es(n, e, a)));
    },
  };
  function Zf(e, n, o, a, d, f, v) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, f, v)
        : n.prototype && n.prototype.isPureReactComponent
          ? !Xi(o, a) || !Xi(d, f)
          : !0
    );
  }
  function Jf(e, n, o) {
    var a = !1,
      d = Hn,
      f = n.contextType;
    return (
      typeof f == "object" && f !== null
        ? (f = Vt(f))
        : ((d = kt(n) ? mr : at.current),
          (a = n.contextTypes),
          (f = (a = a != null) ? qr(e, d) : Hn)),
      (n = new n(o, f)),
      (e.memoizedState =
        n.state !== null && n.state !== void 0 ? n.state : null),
      (n.updater = Ls),
      (e.stateNode = n),
      (n._reactInternals = e),
      a &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = d),
        (e.__reactInternalMemoizedMaskedChildContext = f)),
      n
    );
  }
  function eh(e, n, o, a) {
    ((e = n.state),
      typeof n.componentWillReceiveProps == "function" &&
        n.componentWillReceiveProps(o, a),
      typeof n.UNSAFE_componentWillReceiveProps == "function" &&
        n.UNSAFE_componentWillReceiveProps(o, a),
      n.state !== e && Ls.enqueueReplaceState(n, n.state, null));
  }
  function _l(e, n, o, a) {
    var d = e.stateNode;
    ((d.props = o), (d.state = e.memoizedState), (d.refs = {}), Cl(e));
    var f = n.contextType;
    (typeof f == "object" && f !== null
      ? (d.context = Vt(f))
      : ((f = kt(n) ? mr : at.current), (d.context = qr(e, f))),
      (d.state = e.memoizedState),
      (f = n.getDerivedStateFromProps),
      typeof f == "function" && (Ol(e, n, f, o), (d.state = e.memoizedState)),
      typeof n.getDerivedStateFromProps == "function" ||
        typeof d.getSnapshotBeforeUpdate == "function" ||
        (typeof d.UNSAFE_componentWillMount != "function" &&
          typeof d.componentWillMount != "function") ||
        ((n = d.state),
        typeof d.componentWillMount == "function" && d.componentWillMount(),
        typeof d.UNSAFE_componentWillMount == "function" &&
          d.UNSAFE_componentWillMount(),
        n !== d.state && Ls.enqueueReplaceState(d, d.state, null),
        Ps(e, o, d, a),
        (d.state = e.memoizedState)),
      typeof d.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function ii(e, n) {
    try {
      var o = "",
        a = n;
      do ((o += ue(a)), (a = a.return));
      while (a);
      var d = o;
    } catch (f) {
      d =
        `
Error generating stack: ` +
        f.message +
        `
` +
        f.stack;
    }
    return { value: e, source: n, stack: d, digest: null };
  }
  function Fl(e, n, o) {
    return { value: e, source: null, stack: o ?? null, digest: n ?? null };
  }
  function zl(e, n) {
    try {
      console.error(n.value);
    } catch (o) {
      setTimeout(function () {
        throw o;
      });
    }
  }
  var Lx = typeof WeakMap == "function" ? WeakMap : Map;
  function th(e, n, o) {
    ((o = Pn(-1, o)), (o.tag = 3), (o.payload = { element: null }));
    var a = n.value;
    return (
      (o.callback = function () {
        (Bs || ((Bs = !0), (tu = a)), zl(e, n));
      }),
      o
    );
  }
  function nh(e, n, o) {
    ((o = Pn(-1, o)), (o.tag = 3));
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var d = n.value;
      ((o.payload = function () {
        return a(d);
      }),
        (o.callback = function () {
          zl(e, n);
        }));
    }
    var f = e.stateNode;
    return (
      f !== null &&
        typeof f.componentDidCatch == "function" &&
        (o.callback = function () {
          (zl(e, n),
            typeof a != "function" &&
              (qn === null ? (qn = new Set([this])) : qn.add(this)));
          var v = n.stack;
          this.componentDidCatch(n.value, {
            componentStack: v !== null ? v : "",
          });
        }),
      o
    );
  }
  function rh(e, n, o) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Lx();
      var d = new Set();
      a.set(n, d);
    } else ((d = a.get(n)), d === void 0 && ((d = new Set()), a.set(n, d)));
    d.has(o) || (d.add(o), (e = Yx.bind(null, e, n, o)), n.then(e, e));
  }
  function ih(e) {
    do {
      var n;
      if (
        ((n = e.tag === 13) &&
          ((n = e.memoizedState),
          (n = n !== null ? n.dehydrated !== null : !0)),
        n)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function oh(e, n, o, a, d) {
    return (e.mode & 1) === 0
      ? (e === n
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (o.flags |= 131072),
            (o.flags &= -52805),
            o.tag === 1 &&
              (o.alternate === null
                ? (o.tag = 17)
                : ((n = Pn(-1, 1)), (n.tag = 2), Yn(o, n, 1))),
            (o.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = d), e);
  }
  var Ix = $.ReactCurrentOwner,
    bt = !1;
  function pt(e, n, o, a) {
    n.child = e === null ? Tf(n, null, o, a) : ei(n, e.child, o, a);
  }
  function sh(e, n, o, a, d) {
    o = o.render;
    var f = n.ref;
    return (
      ni(n, d),
      (a = Al(e, n, o, a, f, d)),
      (o = Ml()),
      e !== null && !bt
        ? ((n.updateQueue = e.updateQueue),
          (n.flags &= -2053),
          (e.lanes &= ~d),
          jn(e, n, d))
        : (Ve && o && pl(n), (n.flags |= 1), pt(e, n, a, d), n.child)
    );
  }
  function ah(e, n, o, a, d) {
    if (e === null) {
      var f = o.type;
      return typeof f == "function" &&
        !lu(f) &&
        f.defaultProps === void 0 &&
        o.compare === null &&
        o.defaultProps === void 0
        ? ((n.tag = 15), (n.type = f), lh(e, n, f, a, d))
        : ((e = Gs(o.type, null, a, n, n.mode, d)),
          (e.ref = n.ref),
          (e.return = n),
          (n.child = e));
    }
    if (((f = e.child), (e.lanes & d) === 0)) {
      var v = f.memoizedProps;
      if (
        ((o = o.compare), (o = o !== null ? o : Xi), o(v, a) && e.ref === n.ref)
      )
        return jn(e, n, d);
    }
    return (
      (n.flags |= 1),
      (e = er(f, a)),
      (e.ref = n.ref),
      (e.return = n),
      (n.child = e)
    );
  }
  function lh(e, n, o, a, d) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Xi(f, a) && e.ref === n.ref)
        if (((bt = !1), (n.pendingProps = a = f), (e.lanes & d) !== 0))
          (e.flags & 131072) !== 0 && (bt = !0);
        else return ((n.lanes = e.lanes), jn(e, n, d));
    }
    return Bl(e, n, o, a, d);
  }
  function uh(e, n, o) {
    var a = n.pendingProps,
      d = a.children,
      f = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden")
      if ((n.mode & 1) === 0)
        ((n.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          je(si, At),
          (At |= o));
      else {
        if ((o & 1073741824) === 0)
          return (
            (e = f !== null ? f.baseLanes | o : o),
            (n.lanes = n.childLanes = 1073741824),
            (n.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (n.updateQueue = null),
            je(si, At),
            (At |= e),
            null
          );
        ((n.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (a = f !== null ? f.baseLanes : o),
          je(si, At),
          (At |= a));
      }
    else
      (f !== null ? ((a = f.baseLanes | o), (n.memoizedState = null)) : (a = o),
        je(si, At),
        (At |= a));
    return (pt(e, n, d, o), n.child);
  }
  function ch(e, n) {
    var o = n.ref;
    ((e === null && o !== null) || (e !== null && e.ref !== o)) &&
      ((n.flags |= 512), (n.flags |= 2097152));
  }
  function Bl(e, n, o, a, d) {
    var f = kt(o) ? mr : at.current;
    return (
      (f = qr(n, f)),
      ni(n, d),
      (o = Al(e, n, o, a, f, d)),
      (a = Ml()),
      e !== null && !bt
        ? ((n.updateQueue = e.updateQueue),
          (n.flags &= -2053),
          (e.lanes &= ~d),
          jn(e, n, d))
        : (Ve && a && pl(n), (n.flags |= 1), pt(e, n, o, d), n.child)
    );
  }
  function dh(e, n, o, a, d) {
    if (kt(o)) {
      var f = !0;
      vs(n);
    } else f = !1;
    if ((ni(n, d), n.stateNode === null))
      (Vs(e, n), Jf(n, o, a), _l(n, o, a, d), (a = !0));
    else if (e === null) {
      var v = n.stateNode,
        k = n.memoizedProps;
      v.props = k;
      var C = v.context,
        M = o.contextType;
      typeof M == "object" && M !== null
        ? (M = Vt(M))
        : ((M = kt(o) ? mr : at.current), (M = qr(n, M)));
      var z = o.getDerivedStateFromProps,
        B =
          typeof z == "function" ||
          typeof v.getSnapshotBeforeUpdate == "function";
      (B ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((k !== a || C !== M) && eh(n, v, a, M)),
        (Gn = !1));
      var F = n.memoizedState;
      ((v.state = F),
        Ps(n, a, v, d),
        (C = n.memoizedState),
        k !== a || F !== C || St.current || Gn
          ? (typeof z == "function" && (Ol(n, o, z, a), (C = n.memoizedState)),
            (k = Gn || Zf(n, o, k, a, F, C, M))
              ? (B ||
                  (typeof v.UNSAFE_componentWillMount != "function" &&
                    typeof v.componentWillMount != "function") ||
                  (typeof v.componentWillMount == "function" &&
                    v.componentWillMount(),
                  typeof v.UNSAFE_componentWillMount == "function" &&
                    v.UNSAFE_componentWillMount()),
                typeof v.componentDidMount == "function" &&
                  (n.flags |= 4194308))
              : (typeof v.componentDidMount == "function" &&
                  (n.flags |= 4194308),
                (n.memoizedProps = a),
                (n.memoizedState = C)),
            (v.props = a),
            (v.state = C),
            (v.context = M),
            (a = k))
          : (typeof v.componentDidMount == "function" && (n.flags |= 4194308),
            (a = !1)));
    } else {
      ((v = n.stateNode),
        Pf(e, n),
        (k = n.memoizedProps),
        (M = n.type === n.elementType ? k : Qt(n.type, k)),
        (v.props = M),
        (B = n.pendingProps),
        (F = v.context),
        (C = o.contextType),
        typeof C == "object" && C !== null
          ? (C = Vt(C))
          : ((C = kt(o) ? mr : at.current), (C = qr(n, C))));
      var Q = o.getDerivedStateFromProps;
      ((z =
        typeof Q == "function" ||
        typeof v.getSnapshotBeforeUpdate == "function") ||
        (typeof v.UNSAFE_componentWillReceiveProps != "function" &&
          typeof v.componentWillReceiveProps != "function") ||
        ((k !== B || F !== C) && eh(n, v, a, C)),
        (Gn = !1),
        (F = n.memoizedState),
        (v.state = F),
        Ps(n, a, v, d));
      var ee = n.memoizedState;
      k !== B || F !== ee || St.current || Gn
        ? (typeof Q == "function" && (Ol(n, o, Q, a), (ee = n.memoizedState)),
          (M = Gn || Zf(n, o, M, a, F, ee, C) || !1)
            ? (z ||
                (typeof v.UNSAFE_componentWillUpdate != "function" &&
                  typeof v.componentWillUpdate != "function") ||
                (typeof v.componentWillUpdate == "function" &&
                  v.componentWillUpdate(a, ee, C),
                typeof v.UNSAFE_componentWillUpdate == "function" &&
                  v.UNSAFE_componentWillUpdate(a, ee, C)),
              typeof v.componentDidUpdate == "function" && (n.flags |= 4),
              typeof v.getSnapshotBeforeUpdate == "function" &&
                (n.flags |= 1024))
            : (typeof v.componentDidUpdate != "function" ||
                (k === e.memoizedProps && F === e.memoizedState) ||
                (n.flags |= 4),
              typeof v.getSnapshotBeforeUpdate != "function" ||
                (k === e.memoizedProps && F === e.memoizedState) ||
                (n.flags |= 1024),
              (n.memoizedProps = a),
              (n.memoizedState = ee)),
          (v.props = a),
          (v.state = ee),
          (v.context = C),
          (a = M))
        : (typeof v.componentDidUpdate != "function" ||
            (k === e.memoizedProps && F === e.memoizedState) ||
            (n.flags |= 4),
          typeof v.getSnapshotBeforeUpdate != "function" ||
            (k === e.memoizedProps && F === e.memoizedState) ||
            (n.flags |= 1024),
          (a = !1));
    }
    return Ul(e, n, o, a, f, d);
  }
  function Ul(e, n, o, a, d, f) {
    ch(e, n);
    var v = (n.flags & 128) !== 0;
    if (!a && !v) return (d && gf(n, o, !1), jn(e, n, f));
    ((a = n.stateNode), (Ix.current = n));
    var k =
      v && typeof o.getDerivedStateFromError != "function" ? null : a.render();
    return (
      (n.flags |= 1),
      e !== null && v
        ? ((n.child = ei(n, e.child, null, f)), (n.child = ei(n, null, k, f)))
        : pt(e, n, k, f),
      (n.memoizedState = a.state),
      d && gf(n, o, !0),
      n.child
    );
  }
  function fh(e) {
    var n = e.stateNode;
    (n.pendingContext
      ? pf(e, n.pendingContext, n.pendingContext !== n.context)
      : n.context && pf(e, n.context, !1),
      Tl(e, n.containerInfo));
  }
  function hh(e, n, o, a, d) {
    return (Jr(), vl(d), (n.flags |= 256), pt(e, n, o, a), n.child);
  }
  var Wl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function $l(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ph(e, n, o) {
    var a = n.pendingProps,
      d = Fe.current,
      f = !1,
      v = (n.flags & 128) !== 0,
      k;
    if (
      ((k = v) ||
        (k = e !== null && e.memoizedState === null ? !1 : (d & 2) !== 0),
      k
        ? ((f = !0), (n.flags &= -129))
        : (e === null || e.memoizedState !== null) && (d |= 1),
      je(Fe, d & 1),
      e === null)
    )
      return (
        yl(n),
        (e = n.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((n.mode & 1) === 0
              ? (n.lanes = 1)
              : e.data === "$!"
                ? (n.lanes = 8)
                : (n.lanes = 1073741824),
            null)
          : ((v = a.children),
            (e = a.fallback),
            f
              ? ((a = n.mode),
                (f = n.child),
                (v = { mode: "hidden", children: v }),
                (a & 1) === 0 && f !== null
                  ? ((f.childLanes = 0), (f.pendingProps = v))
                  : (f = Ys(v, a, 0, null)),
                (e = Tr(e, a, o, null)),
                (f.return = n),
                (e.return = n),
                (f.sibling = e),
                (n.child = f),
                (n.child.memoizedState = $l(o)),
                (n.memoizedState = Wl),
                e)
              : Hl(n, v))
      );
    if (((d = e.memoizedState), d !== null && ((k = d.dehydrated), k !== null)))
      return Vx(e, n, v, a, k, d, o);
    if (f) {
      ((f = a.fallback), (v = n.mode), (d = e.child), (k = d.sibling));
      var C = { mode: "hidden", children: a.children };
      return (
        (v & 1) === 0 && n.child !== d
          ? ((a = n.child),
            (a.childLanes = 0),
            (a.pendingProps = C),
            (n.deletions = null))
          : ((a = er(d, C)), (a.subtreeFlags = d.subtreeFlags & 14680064)),
        k !== null ? (f = er(k, f)) : ((f = Tr(f, v, o, null)), (f.flags |= 2)),
        (f.return = n),
        (a.return = n),
        (a.sibling = f),
        (n.child = a),
        (a = f),
        (f = n.child),
        (v = e.child.memoizedState),
        (v =
          v === null
            ? $l(o)
            : {
                baseLanes: v.baseLanes | o,
                cachePool: null,
                transitions: v.transitions,
              }),
        (f.memoizedState = v),
        (f.childLanes = e.childLanes & ~o),
        (n.memoizedState = Wl),
        a
      );
    }
    return (
      (f = e.child),
      (e = f.sibling),
      (a = er(f, { mode: "visible", children: a.children })),
      (n.mode & 1) === 0 && (a.lanes = o),
      (a.return = n),
      (a.sibling = null),
      e !== null &&
        ((o = n.deletions),
        o === null ? ((n.deletions = [e]), (n.flags |= 16)) : o.push(e)),
      (n.child = a),
      (n.memoizedState = null),
      a
    );
  }
  function Hl(e, n) {
    return (
      (n = Ys({ mode: "visible", children: n }, e.mode, 0, null)),
      (n.return = e),
      (e.child = n)
    );
  }
  function Is(e, n, o, a) {
    return (
      a !== null && vl(a),
      ei(n, e.child, null, o),
      (e = Hl(n, n.pendingProps.children)),
      (e.flags |= 2),
      (n.memoizedState = null),
      e
    );
  }
  function Vx(e, n, o, a, d, f, v) {
    if (o)
      return n.flags & 256
        ? ((n.flags &= -257), (a = Fl(Error(i(422)))), Is(e, n, v, a))
        : n.memoizedState !== null
          ? ((n.child = e.child), (n.flags |= 128), null)
          : ((f = a.fallback),
            (d = n.mode),
            (a = Ys({ mode: "visible", children: a.children }, d, 0, null)),
            (f = Tr(f, d, v, null)),
            (f.flags |= 2),
            (a.return = n),
            (f.return = n),
            (a.sibling = f),
            (n.child = a),
            (n.mode & 1) !== 0 && ei(n, e.child, null, v),
            (n.child.memoizedState = $l(v)),
            (n.memoizedState = Wl),
            f);
    if ((n.mode & 1) === 0) return Is(e, n, v, null);
    if (d.data === "$!") {
      if (((a = d.nextSibling && d.nextSibling.dataset), a)) var k = a.dgst;
      return (
        (a = k),
        (f = Error(i(419))),
        (a = Fl(f, a, void 0)),
        Is(e, n, v, a)
      );
    }
    if (((k = (v & e.childLanes) !== 0), bt || k)) {
      if (((a = et), a !== null)) {
        switch (v & -v) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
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
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        ((d = (d & (a.suspendedLanes | v)) !== 0 ? 0 : d),
          d !== 0 &&
            d !== f.retryLane &&
            ((f.retryLane = d), En(e, d), en(a, e, d, -1)));
      }
      return (au(), (a = Fl(Error(i(421)))), Is(e, n, v, a));
    }
    return d.data === "$?"
      ? ((n.flags |= 128),
        (n.child = e.child),
        (n = Xx.bind(null, e)),
        (d._reactRetry = n),
        null)
      : ((e = f.treeContext),
        (Rt = Wn(d.nextSibling)),
        (Nt = n),
        (Ve = !0),
        (qt = null),
        e !== null &&
          ((Lt[It++] = Cn),
          (Lt[It++] = Tn),
          (Lt[It++] = gr),
          (Cn = e.id),
          (Tn = e.overflow),
          (gr = n)),
        (n = Hl(n, a.children)),
        (n.flags |= 4096),
        n);
  }
  function mh(e, n, o) {
    e.lanes |= n;
    var a = e.alternate;
    (a !== null && (a.lanes |= n), kl(e.return, n, o));
  }
  function Kl(e, n, o, a, d) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
          isBackwards: n,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: o,
          tailMode: d,
        })
      : ((f.isBackwards = n),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = a),
        (f.tail = o),
        (f.tailMode = d));
  }
  function gh(e, n, o) {
    var a = n.pendingProps,
      d = a.revealOrder,
      f = a.tail;
    if ((pt(e, n, a.children, o), (a = Fe.current), (a & 2) !== 0))
      ((a = (a & 1) | 2), (n.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = n.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && mh(e, o, n);
          else if (e.tag === 19) mh(e, o, n);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === n) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === n) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      a &= 1;
    }
    if ((je(Fe, a), (n.mode & 1) === 0)) n.memoizedState = null;
    else
      switch (d) {
        case "forwards":
          for (o = n.child, d = null; o !== null; )
            ((e = o.alternate),
              e !== null && js(e) === null && (d = o),
              (o = o.sibling));
          ((o = d),
            o === null
              ? ((d = n.child), (n.child = null))
              : ((d = o.sibling), (o.sibling = null)),
            Kl(n, !1, d, o, f));
          break;
        case "backwards":
          for (o = null, d = n.child, n.child = null; d !== null; ) {
            if (((e = d.alternate), e !== null && js(e) === null)) {
              n.child = d;
              break;
            }
            ((e = d.sibling), (d.sibling = o), (o = d), (d = e));
          }
          Kl(n, !0, o, null, f);
          break;
        case "together":
          Kl(n, !1, null, null, void 0);
          break;
        default:
          n.memoizedState = null;
      }
    return n.child;
  }
  function Vs(e, n) {
    (n.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (n.alternate = null), (n.flags |= 2));
  }
  function jn(e, n, o) {
    if (
      (e !== null && (n.dependencies = e.dependencies),
      (Sr |= n.lanes),
      (o & n.childLanes) === 0)
    )
      return null;
    if (e !== null && n.child !== e.child) throw Error(i(153));
    if (n.child !== null) {
      for (
        e = n.child, o = er(e, e.pendingProps), n.child = o, o.return = n;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (o = o.sibling = er(e, e.pendingProps)),
          (o.return = n));
      o.sibling = null;
    }
    return n.child;
  }
  function Ox(e, n, o) {
    switch (n.tag) {
      case 3:
        (fh(n), Jr());
        break;
      case 5:
        Rf(n);
        break;
      case 1:
        kt(n.type) && vs(n);
        break;
      case 4:
        Tl(n, n.stateNode.containerInfo);
        break;
      case 10:
        var a = n.type._context,
          d = n.memoizedProps.value;
        (je(Cs, a._currentValue), (a._currentValue = d));
        break;
      case 13:
        if (((a = n.memoizedState), a !== null))
          return a.dehydrated !== null
            ? (je(Fe, Fe.current & 1), (n.flags |= 128), null)
            : (o & n.child.childLanes) !== 0
              ? ph(e, n, o)
              : (je(Fe, Fe.current & 1),
                (e = jn(e, n, o)),
                e !== null ? e.sibling : null);
        je(Fe, Fe.current & 1);
        break;
      case 19:
        if (((a = (o & n.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (a) return gh(e, n, o);
          n.flags |= 128;
        }
        if (
          ((d = n.memoizedState),
          d !== null &&
            ((d.rendering = null), (d.tail = null), (d.lastEffect = null)),
          je(Fe, Fe.current),
          a)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((n.lanes = 0), uh(e, n, o));
    }
    return jn(e, n, o);
  }
  var yh, Gl, vh, xh;
  ((yh = function (e, n) {
    for (var o = n.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        ((o.child.return = o), (o = o.child));
        continue;
      }
      if (o === n) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === n) return;
        o = o.return;
      }
      ((o.sibling.return = o.return), (o = o.sibling));
    }
  }),
    (Gl = function () {}),
    (vh = function (e, n, o, a) {
      var d = e.memoizedProps;
      if (d !== a) {
        ((e = n.stateNode), xr(gn.current));
        var f = null;
        switch (o) {
          case "input":
            ((d = Ri(e, d)), (a = Ri(e, a)), (f = []));
            break;
          case "select":
            ((d = H({}, d, { value: void 0 })),
              (a = H({}, a, { value: void 0 })),
              (f = []));
            break;
          case "textarea":
            ((d = Vr(e, d)), (a = Vr(e, a)), (f = []));
            break;
          default:
            typeof d.onClick != "function" &&
              typeof a.onClick == "function" &&
              (e.onclick = ms);
        }
        dn(o, a);
        var v;
        o = null;
        for (M in d)
          if (!a.hasOwnProperty(M) && d.hasOwnProperty(M) && d[M] != null)
            if (M === "style") {
              var k = d[M];
              for (v in k) k.hasOwnProperty(v) && (o || (o = {}), (o[v] = ""));
            } else
              M !== "dangerouslySetInnerHTML" &&
                M !== "children" &&
                M !== "suppressContentEditableWarning" &&
                M !== "suppressHydrationWarning" &&
                M !== "autoFocus" &&
                (l.hasOwnProperty(M)
                  ? f || (f = [])
                  : (f = f || []).push(M, null));
        for (M in a) {
          var C = a[M];
          if (
            ((k = d?.[M]),
            a.hasOwnProperty(M) && C !== k && (C != null || k != null))
          )
            if (M === "style")
              if (k) {
                for (v in k)
                  !k.hasOwnProperty(v) ||
                    (C && C.hasOwnProperty(v)) ||
                    (o || (o = {}), (o[v] = ""));
                for (v in C)
                  C.hasOwnProperty(v) &&
                    k[v] !== C[v] &&
                    (o || (o = {}), (o[v] = C[v]));
              } else (o || (f || (f = []), f.push(M, o)), (o = C));
            else
              M === "dangerouslySetInnerHTML"
                ? ((C = C ? C.__html : void 0),
                  (k = k ? k.__html : void 0),
                  C != null && k !== C && (f = f || []).push(M, C))
                : M === "children"
                  ? (typeof C != "string" && typeof C != "number") ||
                    (f = f || []).push(M, "" + C)
                  : M !== "suppressContentEditableWarning" &&
                    M !== "suppressHydrationWarning" &&
                    (l.hasOwnProperty(M)
                      ? (C != null && M === "onScroll" && Me("scroll", e),
                        f || k === C || (f = []))
                      : (f = f || []).push(M, C));
        }
        o && (f = f || []).push("style", o);
        var M = f;
        (n.updateQueue = M) && (n.flags |= 4);
      }
    }),
    (xh = function (e, n, o, a) {
      o !== a && (n.flags |= 4);
    }));
  function co(e, n) {
    if (!Ve)
      switch (e.tailMode) {
        case "hidden":
          n = e.tail;
          for (var o = null; n !== null; )
            (n.alternate !== null && (o = n), (n = n.sibling));
          o === null ? (e.tail = null) : (o.sibling = null);
          break;
        case "collapsed":
          o = e.tail;
          for (var a = null; o !== null; )
            (o.alternate !== null && (a = o), (o = o.sibling));
          a === null
            ? n || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function ut(e) {
    var n = e.alternate !== null && e.alternate.child === e.child,
      o = 0,
      a = 0;
    if (n)
      for (var d = e.child; d !== null; )
        ((o |= d.lanes | d.childLanes),
          (a |= d.subtreeFlags & 14680064),
          (a |= d.flags & 14680064),
          (d.return = e),
          (d = d.sibling));
    else
      for (d = e.child; d !== null; )
        ((o |= d.lanes | d.childLanes),
          (a |= d.subtreeFlags),
          (a |= d.flags),
          (d.return = e),
          (d = d.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = o), n);
  }
  function _x(e, n, o) {
    var a = n.pendingProps;
    switch ((ml(n), n.tag)) {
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
        return (ut(n), null);
      case 1:
        return (kt(n.type) && ys(), ut(n), null);
      case 3:
        return (
          (a = n.stateNode),
          ri(),
          De(St),
          De(at),
          jl(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (ks(n)
              ? (n.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
                ((n.flags |= 1024), qt !== null && (iu(qt), (qt = null)))),
          Gl(e, n),
          ut(n),
          null
        );
      case 5:
        El(n);
        var d = xr(oo.current);
        if (((o = n.type), e !== null && n.stateNode != null))
          (vh(e, n, o, a, d),
            e.ref !== n.ref && ((n.flags |= 512), (n.flags |= 2097152)));
        else {
          if (!a) {
            if (n.stateNode === null) throw Error(i(166));
            return (ut(n), null);
          }
          if (((e = xr(gn.current)), ks(n))) {
            ((a = n.stateNode), (o = n.type));
            var f = n.memoizedProps;
            switch (((a[mn] = n), (a[eo] = f), (e = (n.mode & 1) !== 0), o)) {
              case "dialog":
                (Me("cancel", a), Me("close", a));
                break;
              case "iframe":
              case "object":
              case "embed":
                Me("load", a);
                break;
              case "video":
              case "audio":
                for (d = 0; d < Qi.length; d++) Me(Qi[d], a);
                break;
              case "source":
                Me("error", a);
                break;
              case "img":
              case "image":
              case "link":
                (Me("error", a), Me("load", a));
                break;
              case "details":
                Me("toggle", a);
                break;
              case "input":
                (Bo(a, f), Me("invalid", a));
                break;
              case "select":
                ((a._wrapperState = { wasMultiple: !!f.multiple }),
                  Me("invalid", a));
                break;
              case "textarea":
                (ln(a, f), Me("invalid", a));
            }
            (dn(o, f), (d = null));
            for (var v in f)
              if (f.hasOwnProperty(v)) {
                var k = f[v];
                v === "children"
                  ? typeof k == "string"
                    ? a.textContent !== k &&
                      (f.suppressHydrationWarning !== !0 &&
                        ps(a.textContent, k, e),
                      (d = ["children", k]))
                    : typeof k == "number" &&
                      a.textContent !== "" + k &&
                      (f.suppressHydrationWarning !== !0 &&
                        ps(a.textContent, k, e),
                      (d = ["children", "" + k]))
                  : l.hasOwnProperty(v) &&
                    k != null &&
                    v === "onScroll" &&
                    Me("scroll", a);
              }
            switch (o) {
              case "input":
                (vt(a), Ir(a, f, !0));
                break;
              case "textarea":
                (vt(a), Wo(a));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof f.onClick == "function" && (a.onclick = ms);
            }
            ((a = d), (n.updateQueue = a), a !== null && (n.flags |= 4));
          } else {
            ((v = d.nodeType === 9 ? d : d.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = ft(o)),
              e === "http://www.w3.org/1999/xhtml"
                ? o === "script"
                  ? ((e = v.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof a.is == "string"
                    ? (e = v.createElement(o, { is: a.is }))
                    : ((e = v.createElement(o)),
                      o === "select" &&
                        ((v = e),
                        a.multiple
                          ? (v.multiple = !0)
                          : a.size && (v.size = a.size)))
                : (e = v.createElementNS(e, o)),
              (e[mn] = n),
              (e[eo] = a),
              yh(e, n, !1, !1),
              (n.stateNode = e));
            e: {
              switch (((v = Li(o, a)), o)) {
                case "dialog":
                  (Me("cancel", e), Me("close", e), (d = a));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (Me("load", e), (d = a));
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < Qi.length; d++) Me(Qi[d], e);
                  d = a;
                  break;
                case "source":
                  (Me("error", e), (d = a));
                  break;
                case "img":
                case "image":
                case "link":
                  (Me("error", e), Me("load", e), (d = a));
                  break;
                case "details":
                  (Me("toggle", e), (d = a));
                  break;
                case "input":
                  (Bo(e, a), (d = Ri(e, a)), Me("invalid", e));
                  break;
                case "option":
                  d = a;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!a.multiple }),
                    (d = H({}, a, { value: void 0 })),
                    Me("invalid", e));
                  break;
                case "textarea":
                  (ln(e, a), (d = Vr(e, a)), Me("invalid", e));
                  break;
                default:
                  d = a;
              }
              (dn(o, d), (k = d));
              for (f in k)
                if (k.hasOwnProperty(f)) {
                  var C = k[f];
                  f === "style"
                    ? Sn(e, C)
                    : f === "dangerouslySetInnerHTML"
                      ? ((C = C ? C.__html : void 0), C != null && $o(e, C))
                      : f === "children"
                        ? typeof C == "string"
                          ? (o !== "textarea" || C !== "") && cn(e, C)
                          : typeof C == "number" && cn(e, "" + C)
                        : f !== "suppressContentEditableWarning" &&
                          f !== "suppressHydrationWarning" &&
                          f !== "autoFocus" &&
                          (l.hasOwnProperty(f)
                            ? C != null && f === "onScroll" && Me("scroll", e)
                            : C != null && V(e, f, C, v));
                }
              switch (o) {
                case "input":
                  (vt(e), Ir(e, a, !1));
                  break;
                case "textarea":
                  (vt(e), Wo(e));
                  break;
                case "option":
                  a.value != null && e.setAttribute("value", "" + ve(a.value));
                  break;
                case "select":
                  ((e.multiple = !!a.multiple),
                    (f = a.value),
                    f != null
                      ? Dt(e, !!a.multiple, f, !1)
                      : a.defaultValue != null &&
                        Dt(e, !!a.multiple, a.defaultValue, !0));
                  break;
                default:
                  typeof d.onClick == "function" && (e.onclick = ms);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break e;
                case "img":
                  a = !0;
                  break e;
                default:
                  a = !1;
              }
            }
            a && (n.flags |= 4);
          }
          n.ref !== null && ((n.flags |= 512), (n.flags |= 2097152));
        }
        return (ut(n), null);
      case 6:
        if (e && n.stateNode != null) xh(e, n, e.memoizedProps, a);
        else {
          if (typeof a != "string" && n.stateNode === null) throw Error(i(166));
          if (((o = xr(oo.current)), xr(gn.current), ks(n))) {
            if (
              ((a = n.stateNode),
              (o = n.memoizedProps),
              (a[mn] = n),
              (f = a.nodeValue !== o) && ((e = Nt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  ps(a.nodeValue, o, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    ps(a.nodeValue, o, (e.mode & 1) !== 0);
              }
            f && (n.flags |= 4);
          } else
            ((a = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(a)),
              (a[mn] = n),
              (n.stateNode = a));
        }
        return (ut(n), null);
      case 13:
        if (
          (De(Fe),
          (a = n.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Ve && Rt !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0)
            (kf(), Jr(), (n.flags |= 98560), (f = !1));
          else if (((f = ks(n)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!f) throw Error(i(318));
              if (
                ((f = n.memoizedState),
                (f = f !== null ? f.dehydrated : null),
                !f)
              )
                throw Error(i(317));
              f[mn] = n;
            } else
              (Jr(),
                (n.flags & 128) === 0 && (n.memoizedState = null),
                (n.flags |= 4));
            (ut(n), (f = !1));
          } else (qt !== null && (iu(qt), (qt = null)), (f = !0));
          if (!f) return n.flags & 65536 ? n : null;
        }
        return (n.flags & 128) !== 0
          ? ((n.lanes = o), n)
          : ((a = a !== null),
            a !== (e !== null && e.memoizedState !== null) &&
              a &&
              ((n.child.flags |= 8192),
              (n.mode & 1) !== 0 &&
                (e === null || (Fe.current & 1) !== 0
                  ? qe === 0 && (qe = 3)
                  : au())),
            n.updateQueue !== null && (n.flags |= 4),
            ut(n),
            null);
      case 4:
        return (
          ri(),
          Gl(e, n),
          e === null && Zi(n.stateNode.containerInfo),
          ut(n),
          null
        );
      case 10:
        return (Sl(n.type._context), ut(n), null);
      case 17:
        return (kt(n.type) && ys(), ut(n), null);
      case 19:
        if ((De(Fe), (f = n.memoizedState), f === null)) return (ut(n), null);
        if (((a = (n.flags & 128) !== 0), (v = f.rendering), v === null))
          if (a) co(f, !1);
          else {
            if (qe !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = n.child; e !== null; ) {
                if (((v = js(e)), v !== null)) {
                  for (
                    n.flags |= 128,
                      co(f, !1),
                      a = v.updateQueue,
                      a !== null && ((n.updateQueue = a), (n.flags |= 4)),
                      n.subtreeFlags = 0,
                      a = o,
                      o = n.child;
                    o !== null;
                  )
                    ((f = o),
                      (e = a),
                      (f.flags &= 14680066),
                      (v = f.alternate),
                      v === null
                        ? ((f.childLanes = 0),
                          (f.lanes = e),
                          (f.child = null),
                          (f.subtreeFlags = 0),
                          (f.memoizedProps = null),
                          (f.memoizedState = null),
                          (f.updateQueue = null),
                          (f.dependencies = null),
                          (f.stateNode = null))
                        : ((f.childLanes = v.childLanes),
                          (f.lanes = v.lanes),
                          (f.child = v.child),
                          (f.subtreeFlags = 0),
                          (f.deletions = null),
                          (f.memoizedProps = v.memoizedProps),
                          (f.memoizedState = v.memoizedState),
                          (f.updateQueue = v.updateQueue),
                          (f.type = v.type),
                          (e = v.dependencies),
                          (f.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (o = o.sibling));
                  return (je(Fe, (Fe.current & 1) | 2), n.child);
                }
                e = e.sibling;
              }
            f.tail !== null &&
              He() > ai &&
              ((n.flags |= 128), (a = !0), co(f, !1), (n.lanes = 4194304));
          }
        else {
          if (!a)
            if (((e = js(v)), e !== null)) {
              if (
                ((n.flags |= 128),
                (a = !0),
                (o = e.updateQueue),
                o !== null && ((n.updateQueue = o), (n.flags |= 4)),
                co(f, !0),
                f.tail === null &&
                  f.tailMode === "hidden" &&
                  !v.alternate &&
                  !Ve)
              )
                return (ut(n), null);
            } else
              2 * He() - f.renderingStartTime > ai &&
                o !== 1073741824 &&
                ((n.flags |= 128), (a = !0), co(f, !1), (n.lanes = 4194304));
          f.isBackwards
            ? ((v.sibling = n.child), (n.child = v))
            : ((o = f.last),
              o !== null ? (o.sibling = v) : (n.child = v),
              (f.last = v));
        }
        return f.tail !== null
          ? ((n = f.tail),
            (f.rendering = n),
            (f.tail = n.sibling),
            (f.renderingStartTime = He()),
            (n.sibling = null),
            (o = Fe.current),
            je(Fe, a ? (o & 1) | 2 : o & 1),
            n)
          : (ut(n), null);
      case 22:
      case 23:
        return (
          su(),
          (a = n.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== a && (n.flags |= 8192),
          a && (n.mode & 1) !== 0
            ? (At & 1073741824) !== 0 &&
              (ut(n), n.subtreeFlags & 6 && (n.flags |= 8192))
            : ut(n),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, n.tag));
  }
  function Fx(e, n) {
    switch ((ml(n), n.tag)) {
      case 1:
        return (
          kt(n.type) && ys(),
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 3:
        return (
          ri(),
          De(St),
          De(at),
          jl(),
          (e = n.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((n.flags = (e & -65537) | 128), n)
            : null
        );
      case 5:
        return (El(n), null);
      case 13:
        if (
          (De(Fe), (e = n.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (n.alternate === null) throw Error(i(340));
          Jr();
        }
        return (
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 19:
        return (De(Fe), null);
      case 4:
        return (ri(), null);
      case 10:
        return (Sl(n.type._context), null);
      case 22:
      case 23:
        return (su(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Os = !1,
    ct = !1,
    zx = typeof WeakSet == "function" ? WeakSet : Set,
    J = null;
  function oi(e, n) {
    var o = e.ref;
    if (o !== null)
      if (typeof o == "function")
        try {
          o(null);
        } catch (a) {
          Ue(e, n, a);
        }
      else o.current = null;
  }
  function Yl(e, n, o) {
    try {
      o();
    } catch (a) {
      Ue(e, n, a);
    }
  }
  var wh = !1;
  function Bx(e, n) {
    if (((sl = rs), (e = Qd()), Za(e))) {
      if ("selectionStart" in e)
        var o = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          o = ((o = e.ownerDocument) && o.defaultView) || window;
          var a = o.getSelection && o.getSelection();
          if (a && a.rangeCount !== 0) {
            o = a.anchorNode;
            var d = a.anchorOffset,
              f = a.focusNode;
            a = a.focusOffset;
            try {
              (o.nodeType, f.nodeType);
            } catch {
              o = null;
              break e;
            }
            var v = 0,
              k = -1,
              C = -1,
              M = 0,
              z = 0,
              B = e,
              F = null;
            t: for (;;) {
              for (
                var Q;
                B !== o || (d !== 0 && B.nodeType !== 3) || (k = v + d),
                  B !== f || (a !== 0 && B.nodeType !== 3) || (C = v + a),
                  B.nodeType === 3 && (v += B.nodeValue.length),
                  (Q = B.firstChild) !== null;
              )
                ((F = B), (B = Q));
              for (;;) {
                if (B === e) break t;
                if (
                  (F === o && ++M === d && (k = v),
                  F === f && ++z === a && (C = v),
                  (Q = B.nextSibling) !== null)
                )
                  break;
                ((B = F), (F = B.parentNode));
              }
              B = Q;
            }
            o = k === -1 || C === -1 ? null : { start: k, end: C };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (
      al = { focusedElem: e, selectionRange: o }, rs = !1, J = n;
      J !== null;
    )
      if (((n = J), (e = n.child), (n.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = n), (J = e));
      else
        for (; J !== null; ) {
          n = J;
          try {
            var ee = n.alternate;
            if ((n.flags & 1024) !== 0)
              switch (n.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (ee !== null) {
                    var oe = ee.memoizedProps,
                      Ke = ee.memoizedState,
                      N = n.stateNode,
                      T = N.getSnapshotBeforeUpdate(
                        n.elementType === n.type ? oe : Qt(n.type, oe),
                        Ke,
                      );
                    N.__reactInternalSnapshotBeforeUpdate = T;
                  }
                  break;
                case 3:
                  var A = n.stateNode.containerInfo;
                  A.nodeType === 1
                    ? (A.textContent = "")
                    : A.nodeType === 9 &&
                      A.documentElement &&
                      A.removeChild(A.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(i(163));
              }
          } catch (K) {
            Ue(n, n.return, K);
          }
          if (((e = n.sibling), e !== null)) {
            ((e.return = n.return), (J = e));
            break;
          }
          J = n.return;
        }
    return ((ee = wh), (wh = !1), ee);
  }
  function fo(e, n, o) {
    var a = n.updateQueue;
    if (((a = a !== null ? a.lastEffect : null), a !== null)) {
      var d = (a = a.next);
      do {
        if ((d.tag & e) === e) {
          var f = d.destroy;
          ((d.destroy = void 0), f !== void 0 && Yl(n, o, f));
        }
        d = d.next;
      } while (d !== a);
    }
  }
  function _s(e, n) {
    if (
      ((n = n.updateQueue), (n = n !== null ? n.lastEffect : null), n !== null)
    ) {
      var o = (n = n.next);
      do {
        if ((o.tag & e) === e) {
          var a = o.create;
          o.destroy = a();
        }
        o = o.next;
      } while (o !== n);
    }
  }
  function Xl(e) {
    var n = e.ref;
    if (n !== null) {
      var o = e.stateNode;
      (e.tag, (e = o), typeof n == "function" ? n(e) : (n.current = e));
    }
  }
  function Sh(e) {
    var n = e.alternate;
    (n !== null && ((e.alternate = null), Sh(n)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((n = e.stateNode),
        n !== null &&
          (delete n[mn],
          delete n[eo],
          delete n[dl],
          delete n[bx],
          delete n[Cx])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function kh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function bh(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || kh(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ql(e, n, o) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode),
        n
          ? o.nodeType === 8
            ? o.parentNode.insertBefore(e, n)
            : o.insertBefore(e, n)
          : (o.nodeType === 8
              ? ((n = o.parentNode), n.insertBefore(e, o))
              : ((n = o), n.appendChild(e)),
            (o = o._reactRootContainer),
            o != null || n.onclick !== null || (n.onclick = ms)));
    else if (a !== 4 && ((e = e.child), e !== null))
      for (ql(e, n, o), e = e.sibling; e !== null; )
        (ql(e, n, o), (e = e.sibling));
  }
  function Ql(e, n, o) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode), n ? o.insertBefore(e, n) : o.appendChild(e));
    else if (a !== 4 && ((e = e.child), e !== null))
      for (Ql(e, n, o), e = e.sibling; e !== null; )
        (Ql(e, n, o), (e = e.sibling));
  }
  var rt = null,
    Zt = !1;
  function Xn(e, n, o) {
    for (o = o.child; o !== null; ) (Ch(e, n, o), (o = o.sibling));
  }
  function Ch(e, n, o) {
    if (pn && typeof pn.onCommitFiberUnmount == "function")
      try {
        pn.onCommitFiberUnmount(Qo, o);
      } catch {}
    switch (o.tag) {
      case 5:
        ct || oi(o, n);
      case 6:
        var a = rt,
          d = Zt;
        ((rt = null),
          Xn(e, n, o),
          (rt = a),
          (Zt = d),
          rt !== null &&
            (Zt
              ? ((e = rt),
                (o = o.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(o)
                  : e.removeChild(o))
              : rt.removeChild(o.stateNode)));
        break;
      case 18:
        rt !== null &&
          (Zt
            ? ((e = rt),
              (o = o.stateNode),
              e.nodeType === 8
                ? cl(e.parentNode, o)
                : e.nodeType === 1 && cl(e, o),
              Wi(e))
            : cl(rt, o.stateNode));
        break;
      case 4:
        ((a = rt),
          (d = Zt),
          (rt = o.stateNode.containerInfo),
          (Zt = !0),
          Xn(e, n, o),
          (rt = a),
          (Zt = d));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !ct &&
          ((a = o.updateQueue), a !== null && ((a = a.lastEffect), a !== null))
        ) {
          d = a = a.next;
          do {
            var f = d,
              v = f.destroy;
            ((f = f.tag),
              v !== void 0 && ((f & 2) !== 0 || (f & 4) !== 0) && Yl(o, n, v),
              (d = d.next));
          } while (d !== a);
        }
        Xn(e, n, o);
        break;
      case 1:
        if (
          !ct &&
          (oi(o, n),
          (a = o.stateNode),
          typeof a.componentWillUnmount == "function")
        )
          try {
            ((a.props = o.memoizedProps),
              (a.state = o.memoizedState),
              a.componentWillUnmount());
          } catch (k) {
            Ue(o, n, k);
          }
        Xn(e, n, o);
        break;
      case 21:
        Xn(e, n, o);
        break;
      case 22:
        o.mode & 1
          ? ((ct = (a = ct) || o.memoizedState !== null), Xn(e, n, o), (ct = a))
          : Xn(e, n, o);
        break;
      default:
        Xn(e, n, o);
    }
  }
  function Th(e) {
    var n = e.updateQueue;
    if (n !== null) {
      e.updateQueue = null;
      var o = e.stateNode;
      (o === null && (o = e.stateNode = new zx()),
        n.forEach(function (a) {
          var d = qx.bind(null, e, a);
          o.has(a) || (o.add(a), a.then(d, d));
        }));
    }
  }
  function Jt(e, n) {
    var o = n.deletions;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var d = o[a];
        try {
          var f = e,
            v = n,
            k = v;
          e: for (; k !== null; ) {
            switch (k.tag) {
              case 5:
                ((rt = k.stateNode), (Zt = !1));
                break e;
              case 3:
                ((rt = k.stateNode.containerInfo), (Zt = !0));
                break e;
              case 4:
                ((rt = k.stateNode.containerInfo), (Zt = !0));
                break e;
            }
            k = k.return;
          }
          if (rt === null) throw Error(i(160));
          (Ch(f, v, d), (rt = null), (Zt = !1));
          var C = d.alternate;
          (C !== null && (C.return = null), (d.return = null));
        } catch (M) {
          Ue(d, n, M);
        }
      }
    if (n.subtreeFlags & 12854)
      for (n = n.child; n !== null; ) (Eh(n, e), (n = n.sibling));
  }
  function Eh(e, n) {
    var o = e.alternate,
      a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Jt(n, e), vn(e), a & 4)) {
          try {
            (fo(3, e, e.return), _s(3, e));
          } catch (oe) {
            Ue(e, e.return, oe);
          }
          try {
            fo(5, e, e.return);
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        }
        break;
      case 1:
        (Jt(n, e), vn(e), a & 512 && o !== null && oi(o, o.return));
        break;
      case 5:
        if (
          (Jt(n, e),
          vn(e),
          a & 512 && o !== null && oi(o, o.return),
          e.flags & 32)
        ) {
          var d = e.stateNode;
          try {
            cn(d, "");
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        }
        if (a & 4 && ((d = e.stateNode), d != null)) {
          var f = e.memoizedProps,
            v = o !== null ? o.memoizedProps : f,
            k = e.type,
            C = e.updateQueue;
          if (((e.updateQueue = null), C !== null))
            try {
              (k === "input" &&
                f.type === "radio" &&
                f.name != null &&
                Ai(d, f),
                Li(k, v));
              var M = Li(k, f);
              for (v = 0; v < C.length; v += 2) {
                var z = C[v],
                  B = C[v + 1];
                z === "style"
                  ? Sn(d, B)
                  : z === "dangerouslySetInnerHTML"
                    ? $o(d, B)
                    : z === "children"
                      ? cn(d, B)
                      : V(d, z, B, M);
              }
              switch (k) {
                case "input":
                  Mi(d, f);
                  break;
                case "textarea":
                  Uo(d, f);
                  break;
                case "select":
                  var F = d._wrapperState.wasMultiple;
                  d._wrapperState.wasMultiple = !!f.multiple;
                  var Q = f.value;
                  Q != null
                    ? Dt(d, !!f.multiple, Q, !1)
                    : F !== !!f.multiple &&
                      (f.defaultValue != null
                        ? Dt(d, !!f.multiple, f.defaultValue, !0)
                        : Dt(d, !!f.multiple, f.multiple ? [] : "", !1));
              }
              d[eo] = f;
            } catch (oe) {
              Ue(e, e.return, oe);
            }
        }
        break;
      case 6:
        if ((Jt(n, e), vn(e), a & 4)) {
          if (e.stateNode === null) throw Error(i(162));
          ((d = e.stateNode), (f = e.memoizedProps));
          try {
            d.nodeValue = f;
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        }
        break;
      case 3:
        if (
          (Jt(n, e), vn(e), a & 4 && o !== null && o.memoizedState.isDehydrated)
        )
          try {
            Wi(n.containerInfo);
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        break;
      case 4:
        (Jt(n, e), vn(e));
        break;
      case 13:
        (Jt(n, e),
          vn(e),
          (d = e.child),
          d.flags & 8192 &&
            ((f = d.memoizedState !== null),
            (d.stateNode.isHidden = f),
            !f ||
              (d.alternate !== null && d.alternate.memoizedState !== null) ||
              (eu = He())),
          a & 4 && Th(e));
        break;
      case 22:
        if (
          ((z = o !== null && o.memoizedState !== null),
          e.mode & 1 ? ((ct = (M = ct) || z), Jt(n, e), (ct = M)) : Jt(n, e),
          vn(e),
          a & 8192)
        ) {
          if (
            ((M = e.memoizedState !== null),
            (e.stateNode.isHidden = M) && !z && (e.mode & 1) !== 0)
          )
            for (J = e, z = e.child; z !== null; ) {
              for (B = J = z; J !== null; ) {
                switch (((F = J), (Q = F.child), F.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    fo(4, F, F.return);
                    break;
                  case 1:
                    oi(F, F.return);
                    var ee = F.stateNode;
                    if (typeof ee.componentWillUnmount == "function") {
                      ((a = F), (o = F.return));
                      try {
                        ((n = a),
                          (ee.props = n.memoizedProps),
                          (ee.state = n.memoizedState),
                          ee.componentWillUnmount());
                      } catch (oe) {
                        Ue(a, o, oe);
                      }
                    }
                    break;
                  case 5:
                    oi(F, F.return);
                    break;
                  case 22:
                    if (F.memoizedState !== null) {
                      Nh(B);
                      continue;
                    }
                }
                Q !== null ? ((Q.return = F), (J = Q)) : Nh(B);
              }
              z = z.sibling;
            }
          e: for (z = null, B = e; ; ) {
            if (B.tag === 5) {
              if (z === null) {
                z = B;
                try {
                  ((d = B.stateNode),
                    M
                      ? ((f = d.style),
                        typeof f.setProperty == "function"
                          ? f.setProperty("display", "none", "important")
                          : (f.display = "none"))
                      : ((k = B.stateNode),
                        (C = B.memoizedProps.style),
                        (v =
                          C != null && C.hasOwnProperty("display")
                            ? C.display
                            : null),
                        (k.style.display = _r("display", v))));
                } catch (oe) {
                  Ue(e, e.return, oe);
                }
              }
            } else if (B.tag === 6) {
              if (z === null)
                try {
                  B.stateNode.nodeValue = M ? "" : B.memoizedProps;
                } catch (oe) {
                  Ue(e, e.return, oe);
                }
            } else if (
              ((B.tag !== 22 && B.tag !== 23) ||
                B.memoizedState === null ||
                B === e) &&
              B.child !== null
            ) {
              ((B.child.return = B), (B = B.child));
              continue;
            }
            if (B === e) break e;
            for (; B.sibling === null; ) {
              if (B.return === null || B.return === e) break e;
              (z === B && (z = null), (B = B.return));
            }
            (z === B && (z = null),
              (B.sibling.return = B.return),
              (B = B.sibling));
          }
        }
        break;
      case 19:
        (Jt(n, e), vn(e), a & 4 && Th(e));
        break;
      case 21:
        break;
      default:
        (Jt(n, e), vn(e));
    }
  }
  function vn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        e: {
          for (var o = e.return; o !== null; ) {
            if (kh(o)) {
              var a = o;
              break e;
            }
            o = o.return;
          }
          throw Error(i(160));
        }
        switch (a.tag) {
          case 5:
            var d = a.stateNode;
            a.flags & 32 && (cn(d, ""), (a.flags &= -33));
            var f = bh(e);
            Ql(e, f, d);
            break;
          case 3:
          case 4:
            var v = a.stateNode.containerInfo,
              k = bh(e);
            ql(e, k, v);
            break;
          default:
            throw Error(i(161));
        }
      } catch (C) {
        Ue(e, e.return, C);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Ux(e, n, o) {
    ((J = e), Ph(e));
  }
  function Ph(e, n, o) {
    for (var a = (e.mode & 1) !== 0; J !== null; ) {
      var d = J,
        f = d.child;
      if (d.tag === 22 && a) {
        var v = d.memoizedState !== null || Os;
        if (!v) {
          var k = d.alternate,
            C = (k !== null && k.memoizedState !== null) || ct;
          k = Os;
          var M = ct;
          if (((Os = v), (ct = C) && !M))
            for (J = d; J !== null; )
              ((v = J),
                (C = v.child),
                v.tag === 22 && v.memoizedState !== null
                  ? Rh(d)
                  : C !== null
                    ? ((C.return = v), (J = C))
                    : Rh(d));
          for (; f !== null; ) ((J = f), Ph(f), (f = f.sibling));
          ((J = d), (Os = k), (ct = M));
        }
        jh(e);
      } else
        (d.subtreeFlags & 8772) !== 0 && f !== null
          ? ((f.return = d), (J = f))
          : jh(e);
    }
  }
  function jh(e) {
    for (; J !== null; ) {
      var n = J;
      if ((n.flags & 8772) !== 0) {
        var o = n.alternate;
        try {
          if ((n.flags & 8772) !== 0)
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                ct || _s(5, n);
                break;
              case 1:
                var a = n.stateNode;
                if (n.flags & 4 && !ct)
                  if (o === null) a.componentDidMount();
                  else {
                    var d =
                      n.elementType === n.type
                        ? o.memoizedProps
                        : Qt(n.type, o.memoizedProps);
                    a.componentDidUpdate(
                      d,
                      o.memoizedState,
                      a.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var f = n.updateQueue;
                f !== null && Nf(n, f, a);
                break;
              case 3:
                var v = n.updateQueue;
                if (v !== null) {
                  if (((o = null), n.child !== null))
                    switch (n.child.tag) {
                      case 5:
                        o = n.child.stateNode;
                        break;
                      case 1:
                        o = n.child.stateNode;
                    }
                  Nf(n, v, o);
                }
                break;
              case 5:
                var k = n.stateNode;
                if (o === null && n.flags & 4) {
                  o = k;
                  var C = n.memoizedProps;
                  switch (n.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      C.autoFocus && o.focus();
                      break;
                    case "img":
                      C.src && (o.src = C.src);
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
                if (n.memoizedState === null) {
                  var M = n.alternate;
                  if (M !== null) {
                    var z = M.memoizedState;
                    if (z !== null) {
                      var B = z.dehydrated;
                      B !== null && Wi(B);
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
                throw Error(i(163));
            }
          ct || (n.flags & 512 && Xl(n));
        } catch (F) {
          Ue(n, n.return, F);
        }
      }
      if (n === e) {
        J = null;
        break;
      }
      if (((o = n.sibling), o !== null)) {
        ((o.return = n.return), (J = o));
        break;
      }
      J = n.return;
    }
  }
  function Nh(e) {
    for (; J !== null; ) {
      var n = J;
      if (n === e) {
        J = null;
        break;
      }
      var o = n.sibling;
      if (o !== null) {
        ((o.return = n.return), (J = o));
        break;
      }
      J = n.return;
    }
  }
  function Rh(e) {
    for (; J !== null; ) {
      var n = J;
      try {
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            var o = n.return;
            try {
              _s(4, n);
            } catch (C) {
              Ue(n, o, C);
            }
            break;
          case 1:
            var a = n.stateNode;
            if (typeof a.componentDidMount == "function") {
              var d = n.return;
              try {
                a.componentDidMount();
              } catch (C) {
                Ue(n, d, C);
              }
            }
            var f = n.return;
            try {
              Xl(n);
            } catch (C) {
              Ue(n, f, C);
            }
            break;
          case 5:
            var v = n.return;
            try {
              Xl(n);
            } catch (C) {
              Ue(n, v, C);
            }
        }
      } catch (C) {
        Ue(n, n.return, C);
      }
      if (n === e) {
        J = null;
        break;
      }
      var k = n.sibling;
      if (k !== null) {
        ((k.return = n.return), (J = k));
        break;
      }
      J = n.return;
    }
  }
  var Wx = Math.ceil,
    Fs = $.ReactCurrentDispatcher,
    Zl = $.ReactCurrentOwner,
    _t = $.ReactCurrentBatchConfig,
    Se = 0,
    et = null,
    Ge = null,
    it = 0,
    At = 0,
    si = $n(0),
    qe = 0,
    ho = null,
    Sr = 0,
    zs = 0,
    Jl = 0,
    po = null,
    Ct = null,
    eu = 0,
    ai = 1 / 0,
    Nn = null,
    Bs = !1,
    tu = null,
    qn = null,
    Us = !1,
    Qn = null,
    Ws = 0,
    mo = 0,
    nu = null,
    $s = -1,
    Hs = 0;
  function mt() {
    return (Se & 6) !== 0 ? He() : $s !== -1 ? $s : ($s = He());
  }
  function Zn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (Se & 2) !== 0 && it !== 0
        ? it & -it
        : Ex.transition !== null
          ? (Hs === 0 && (Hs = kd()), Hs)
          : ((e = Te),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : Ad(e.type))),
            e);
  }
  function en(e, n, o, a) {
    if (50 < mo) throw ((mo = 0), (nu = null), Error(i(185)));
    (_i(e, o, a),
      ((Se & 2) === 0 || e !== et) &&
        (e === et && ((Se & 2) === 0 && (zs |= o), qe === 4 && Jn(e, it)),
        Tt(e, a),
        o === 1 &&
          Se === 0 &&
          (n.mode & 1) === 0 &&
          ((ai = He() + 500), xs && Kn())));
  }
  function Tt(e, n) {
    var o = e.callbackNode;
    Ev(e, n);
    var a = es(e, e === et ? it : 0);
    if (a === 0)
      (o !== null && xd(o), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((n = a & -a), e.callbackPriority !== n)) {
      if ((o != null && xd(o), n === 1))
        (e.tag === 0 ? Tx(Mh.bind(null, e)) : yf(Mh.bind(null, e)),
          Sx(function () {
            (Se & 6) === 0 && Kn();
          }),
          (o = null));
      else {
        switch (bd(a)) {
          case 1:
            o = Ia;
            break;
          case 4:
            o = wd;
            break;
          case 16:
            o = qo;
            break;
          case 536870912:
            o = Sd;
            break;
          default:
            o = qo;
        }
        o = zh(o, Ah.bind(null, e));
      }
      ((e.callbackPriority = n), (e.callbackNode = o));
    }
  }
  function Ah(e, n) {
    if ((($s = -1), (Hs = 0), (Se & 6) !== 0)) throw Error(i(327));
    var o = e.callbackNode;
    if (li() && e.callbackNode !== o) return null;
    var a = es(e, e === et ? it : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || n) n = Ks(e, a);
    else {
      n = a;
      var d = Se;
      Se |= 2;
      var f = Lh();
      (et !== e || it !== n) && ((Nn = null), (ai = He() + 500), br(e, n));
      do
        try {
          Kx();
          break;
        } catch (k) {
          Dh(e, k);
        }
      while (!0);
      (wl(),
        (Fs.current = f),
        (Se = d),
        Ge !== null ? (n = 0) : ((et = null), (it = 0), (n = qe)));
    }
    if (n !== 0) {
      if (
        (n === 2 && ((d = Va(e)), d !== 0 && ((a = d), (n = ru(e, d)))),
        n === 1)
      )
        throw ((o = ho), br(e, 0), Jn(e, a), Tt(e, He()), o);
      if (n === 6) Jn(e, a);
      else {
        if (
          ((d = e.current.alternate),
          (a & 30) === 0 &&
            !$x(d) &&
            ((n = Ks(e, a)),
            n === 2 && ((f = Va(e)), f !== 0 && ((a = f), (n = ru(e, f)))),
            n === 1))
        )
          throw ((o = ho), br(e, 0), Jn(e, a), Tt(e, He()), o);
        switch (((e.finishedWork = d), (e.finishedLanes = a), n)) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            Cr(e, Ct, Nn);
            break;
          case 3:
            if (
              (Jn(e, a),
              (a & 130023424) === a && ((n = eu + 500 - He()), 10 < n))
            ) {
              if (es(e, 0) !== 0) break;
              if (((d = e.suspendedLanes), (d & a) !== a)) {
                (mt(), (e.pingedLanes |= e.suspendedLanes & d));
                break;
              }
              e.timeoutHandle = ul(Cr.bind(null, e, Ct, Nn), n);
              break;
            }
            Cr(e, Ct, Nn);
            break;
          case 4:
            if ((Jn(e, a), (a & 4194240) === a)) break;
            for (n = e.eventTimes, d = -1; 0 < a; ) {
              var v = 31 - Yt(a);
              ((f = 1 << v), (v = n[v]), v > d && (d = v), (a &= ~f));
            }
            if (
              ((a = d),
              (a = He() - a),
              (a =
                (120 > a
                  ? 120
                  : 480 > a
                    ? 480
                    : 1080 > a
                      ? 1080
                      : 1920 > a
                        ? 1920
                        : 3e3 > a
                          ? 3e3
                          : 4320 > a
                            ? 4320
                            : 1960 * Wx(a / 1960)) - a),
              10 < a)
            ) {
              e.timeoutHandle = ul(Cr.bind(null, e, Ct, Nn), a);
              break;
            }
            Cr(e, Ct, Nn);
            break;
          case 5:
            Cr(e, Ct, Nn);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return (Tt(e, He()), e.callbackNode === o ? Ah.bind(null, e) : null);
  }
  function ru(e, n) {
    var o = po;
    return (
      e.current.memoizedState.isDehydrated && (br(e, n).flags |= 256),
      (e = Ks(e, n)),
      e !== 2 && ((n = Ct), (Ct = o), n !== null && iu(n)),
      e
    );
  }
  function iu(e) {
    Ct === null ? (Ct = e) : Ct.push.apply(Ct, e);
  }
  function $x(e) {
    for (var n = e; ; ) {
      if (n.flags & 16384) {
        var o = n.updateQueue;
        if (o !== null && ((o = o.stores), o !== null))
          for (var a = 0; a < o.length; a++) {
            var d = o[a],
              f = d.getSnapshot;
            d = d.value;
            try {
              if (!Xt(f(), d)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((o = n.child), n.subtreeFlags & 16384 && o !== null))
        ((o.return = n), (n = o));
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    }
    return !0;
  }
  function Jn(e, n) {
    for (
      n &= ~Jl,
        n &= ~zs,
        e.suspendedLanes |= n,
        e.pingedLanes &= ~n,
        e = e.expirationTimes;
      0 < n;
    ) {
      var o = 31 - Yt(n),
        a = 1 << o;
      ((e[o] = -1), (n &= ~a));
    }
  }
  function Mh(e) {
    if ((Se & 6) !== 0) throw Error(i(327));
    li();
    var n = es(e, 0);
    if ((n & 1) === 0) return (Tt(e, He()), null);
    var o = Ks(e, n);
    if (e.tag !== 0 && o === 2) {
      var a = Va(e);
      a !== 0 && ((n = a), (o = ru(e, a)));
    }
    if (o === 1) throw ((o = ho), br(e, 0), Jn(e, n), Tt(e, He()), o);
    if (o === 6) throw Error(i(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = n),
      Cr(e, Ct, Nn),
      Tt(e, He()),
      null
    );
  }
  function ou(e, n) {
    var o = Se;
    Se |= 1;
    try {
      return e(n);
    } finally {
      ((Se = o), Se === 0 && ((ai = He() + 500), xs && Kn()));
    }
  }
  function kr(e) {
    Qn !== null && Qn.tag === 0 && (Se & 6) === 0 && li();
    var n = Se;
    Se |= 1;
    var o = _t.transition,
      a = Te;
    try {
      if (((_t.transition = null), (Te = 1), e)) return e();
    } finally {
      ((Te = a), (_t.transition = o), (Se = n), (Se & 6) === 0 && Kn());
    }
  }
  function su() {
    ((At = si.current), De(si));
  }
  function br(e, n) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var o = e.timeoutHandle;
    if ((o !== -1 && ((e.timeoutHandle = -1), wx(o)), Ge !== null))
      for (o = Ge.return; o !== null; ) {
        var a = o;
        switch ((ml(a), a.tag)) {
          case 1:
            ((a = a.type.childContextTypes), a != null && ys());
            break;
          case 3:
            (ri(), De(St), De(at), jl());
            break;
          case 5:
            El(a);
            break;
          case 4:
            ri();
            break;
          case 13:
            De(Fe);
            break;
          case 19:
            De(Fe);
            break;
          case 10:
            Sl(a.type._context);
            break;
          case 22:
          case 23:
            su();
        }
        o = o.return;
      }
    if (
      ((et = e),
      (Ge = e = er(e.current, null)),
      (it = At = n),
      (qe = 0),
      (ho = null),
      (Jl = zs = Sr = 0),
      (Ct = po = null),
      vr !== null)
    ) {
      for (n = 0; n < vr.length; n++)
        if (((o = vr[n]), (a = o.interleaved), a !== null)) {
          o.interleaved = null;
          var d = a.next,
            f = o.pending;
          if (f !== null) {
            var v = f.next;
            ((f.next = d), (a.next = v));
          }
          o.pending = a;
        }
      vr = null;
    }
    return e;
  }
  function Dh(e, n) {
    do {
      var o = Ge;
      try {
        if ((wl(), (Ns.current = Ds), Rs)) {
          for (var a = ze.memoizedState; a !== null; ) {
            var d = a.queue;
            (d !== null && (d.pending = null), (a = a.next));
          }
          Rs = !1;
        }
        if (
          ((wr = 0),
          (Je = Xe = ze = null),
          (so = !1),
          (ao = 0),
          (Zl.current = null),
          o === null || o.return === null)
        ) {
          ((qe = 1), (ho = n), (Ge = null));
          break;
        }
        e: {
          var f = e,
            v = o.return,
            k = o,
            C = n;
          if (
            ((n = it),
            (k.flags |= 32768),
            C !== null && typeof C == "object" && typeof C.then == "function")
          ) {
            var M = C,
              z = k,
              B = z.tag;
            if ((z.mode & 1) === 0 && (B === 0 || B === 11 || B === 15)) {
              var F = z.alternate;
              F
                ? ((z.updateQueue = F.updateQueue),
                  (z.memoizedState = F.memoizedState),
                  (z.lanes = F.lanes))
                : ((z.updateQueue = null), (z.memoizedState = null));
            }
            var Q = ih(v);
            if (Q !== null) {
              ((Q.flags &= -257),
                oh(Q, v, k, f, n),
                Q.mode & 1 && rh(f, M, n),
                (n = Q),
                (C = M));
              var ee = n.updateQueue;
              if (ee === null) {
                var oe = new Set();
                (oe.add(C), (n.updateQueue = oe));
              } else ee.add(C);
              break e;
            } else {
              if ((n & 1) === 0) {
                (rh(f, M, n), au());
                break e;
              }
              C = Error(i(426));
            }
          } else if (Ve && k.mode & 1) {
            var Ke = ih(v);
            if (Ke !== null) {
              ((Ke.flags & 65536) === 0 && (Ke.flags |= 256),
                oh(Ke, v, k, f, n),
                vl(ii(C, k)));
              break e;
            }
          }
          ((f = C = ii(C, k)),
            qe !== 4 && (qe = 2),
            po === null ? (po = [f]) : po.push(f),
            (f = v));
          do {
            switch (f.tag) {
              case 3:
                ((f.flags |= 65536), (n &= -n), (f.lanes |= n));
                var N = th(f, C, n);
                jf(f, N);
                break e;
              case 1:
                k = C;
                var T = f.type,
                  A = f.stateNode;
                if (
                  (f.flags & 128) === 0 &&
                  (typeof T.getDerivedStateFromError == "function" ||
                    (A !== null &&
                      typeof A.componentDidCatch == "function" &&
                      (qn === null || !qn.has(A))))
                ) {
                  ((f.flags |= 65536), (n &= -n), (f.lanes |= n));
                  var K = nh(f, k, n);
                  jf(f, K);
                  break e;
                }
            }
            f = f.return;
          } while (f !== null);
        }
        Vh(o);
      } catch (se) {
        ((n = se), Ge === o && o !== null && (Ge = o = o.return));
        continue;
      }
      break;
    } while (!0);
  }
  function Lh() {
    var e = Fs.current;
    return ((Fs.current = Ds), e === null ? Ds : e);
  }
  function au() {
    ((qe === 0 || qe === 3 || qe === 2) && (qe = 4),
      et === null ||
        ((Sr & 268435455) === 0 && (zs & 268435455) === 0) ||
        Jn(et, it));
  }
  function Ks(e, n) {
    var o = Se;
    Se |= 2;
    var a = Lh();
    (et !== e || it !== n) && ((Nn = null), br(e, n));
    do
      try {
        Hx();
        break;
      } catch (d) {
        Dh(e, d);
      }
    while (!0);
    if ((wl(), (Se = o), (Fs.current = a), Ge !== null)) throw Error(i(261));
    return ((et = null), (it = 0), qe);
  }
  function Hx() {
    for (; Ge !== null; ) Ih(Ge);
  }
  function Kx() {
    for (; Ge !== null && !yv(); ) Ih(Ge);
  }
  function Ih(e) {
    var n = Fh(e.alternate, e, At);
    ((e.memoizedProps = e.pendingProps),
      n === null ? Vh(e) : (Ge = n),
      (Zl.current = null));
  }
  function Vh(e) {
    var n = e;
    do {
      var o = n.alternate;
      if (((e = n.return), (n.flags & 32768) === 0)) {
        if (((o = _x(o, n, At)), o !== null)) {
          Ge = o;
          return;
        }
      } else {
        if (((o = Fx(o, n)), o !== null)) {
          ((o.flags &= 32767), (Ge = o));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((qe = 6), (Ge = null));
          return;
        }
      }
      if (((n = n.sibling), n !== null)) {
        Ge = n;
        return;
      }
      Ge = n = e;
    } while (n !== null);
    qe === 0 && (qe = 5);
  }
  function Cr(e, n, o) {
    var a = Te,
      d = _t.transition;
    try {
      ((_t.transition = null), (Te = 1), Gx(e, n, o, a));
    } finally {
      ((_t.transition = d), (Te = a));
    }
    return null;
  }
  function Gx(e, n, o, a) {
    do li();
    while (Qn !== null);
    if ((Se & 6) !== 0) throw Error(i(327));
    o = e.finishedWork;
    var d = e.finishedLanes;
    if (o === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), o === e.current))
      throw Error(i(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var f = o.lanes | o.childLanes;
    if (
      (Pv(e, f),
      e === et && ((Ge = et = null), (it = 0)),
      ((o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0) ||
        Us ||
        ((Us = !0),
        zh(qo, function () {
          return (li(), null);
        })),
      (f = (o.flags & 15990) !== 0),
      (o.subtreeFlags & 15990) !== 0 || f)
    ) {
      ((f = _t.transition), (_t.transition = null));
      var v = Te;
      Te = 1;
      var k = Se;
      ((Se |= 4),
        (Zl.current = null),
        Bx(e, o),
        Eh(o, e),
        hx(al),
        (rs = !!sl),
        (al = sl = null),
        (e.current = o),
        Ux(o),
        vv(),
        (Se = k),
        (Te = v),
        (_t.transition = f));
    } else e.current = o;
    if (
      (Us && ((Us = !1), (Qn = e), (Ws = d)),
      (f = e.pendingLanes),
      f === 0 && (qn = null),
      Sv(o.stateNode),
      Tt(e, He()),
      n !== null)
    )
      for (a = e.onRecoverableError, o = 0; o < n.length; o++)
        ((d = n[o]), a(d.value, { componentStack: d.stack, digest: d.digest }));
    if (Bs) throw ((Bs = !1), (e = tu), (tu = null), e);
    return (
      (Ws & 1) !== 0 && e.tag !== 0 && li(),
      (f = e.pendingLanes),
      (f & 1) !== 0 ? (e === nu ? mo++ : ((mo = 0), (nu = e))) : (mo = 0),
      Kn(),
      null
    );
  }
  function li() {
    if (Qn !== null) {
      var e = bd(Ws),
        n = _t.transition,
        o = Te;
      try {
        if (((_t.transition = null), (Te = 16 > e ? 16 : e), Qn === null))
          var a = !1;
        else {
          if (((e = Qn), (Qn = null), (Ws = 0), (Se & 6) !== 0))
            throw Error(i(331));
          var d = Se;
          for (Se |= 4, J = e.current; J !== null; ) {
            var f = J,
              v = f.child;
            if ((J.flags & 16) !== 0) {
              var k = f.deletions;
              if (k !== null) {
                for (var C = 0; C < k.length; C++) {
                  var M = k[C];
                  for (J = M; J !== null; ) {
                    var z = J;
                    switch (z.tag) {
                      case 0:
                      case 11:
                      case 15:
                        fo(8, z, f);
                    }
                    var B = z.child;
                    if (B !== null) ((B.return = z), (J = B));
                    else
                      for (; J !== null; ) {
                        z = J;
                        var F = z.sibling,
                          Q = z.return;
                        if ((Sh(z), z === M)) {
                          J = null;
                          break;
                        }
                        if (F !== null) {
                          ((F.return = Q), (J = F));
                          break;
                        }
                        J = Q;
                      }
                  }
                }
                var ee = f.alternate;
                if (ee !== null) {
                  var oe = ee.child;
                  if (oe !== null) {
                    ee.child = null;
                    do {
                      var Ke = oe.sibling;
                      ((oe.sibling = null), (oe = Ke));
                    } while (oe !== null);
                  }
                }
                J = f;
              }
            }
            if ((f.subtreeFlags & 2064) !== 0 && v !== null)
              ((v.return = f), (J = v));
            else
              e: for (; J !== null; ) {
                if (((f = J), (f.flags & 2048) !== 0))
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      fo(9, f, f.return);
                  }
                var N = f.sibling;
                if (N !== null) {
                  ((N.return = f.return), (J = N));
                  break e;
                }
                J = f.return;
              }
          }
          var T = e.current;
          for (J = T; J !== null; ) {
            v = J;
            var A = v.child;
            if ((v.subtreeFlags & 2064) !== 0 && A !== null)
              ((A.return = v), (J = A));
            else
              e: for (v = T; J !== null; ) {
                if (((k = J), (k.flags & 2048) !== 0))
                  try {
                    switch (k.tag) {
                      case 0:
                      case 11:
                      case 15:
                        _s(9, k);
                    }
                  } catch (se) {
                    Ue(k, k.return, se);
                  }
                if (k === v) {
                  J = null;
                  break e;
                }
                var K = k.sibling;
                if (K !== null) {
                  ((K.return = k.return), (J = K));
                  break e;
                }
                J = k.return;
              }
          }
          if (
            ((Se = d),
            Kn(),
            pn && typeof pn.onPostCommitFiberRoot == "function")
          )
            try {
              pn.onPostCommitFiberRoot(Qo, e);
            } catch {}
          a = !0;
        }
        return a;
      } finally {
        ((Te = o), (_t.transition = n));
      }
    }
    return !1;
  }
  function Oh(e, n, o) {
    ((n = ii(o, n)),
      (n = th(e, n, 1)),
      (e = Yn(e, n, 1)),
      (n = mt()),
      e !== null && (_i(e, 1, n), Tt(e, n)));
  }
  function Ue(e, n, o) {
    if (e.tag === 3) Oh(e, e, o);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Oh(n, e, o);
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (
            typeof n.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (qn === null || !qn.has(a)))
          ) {
            ((e = ii(o, e)),
              (e = nh(n, e, 1)),
              (n = Yn(n, e, 1)),
              (e = mt()),
              n !== null && (_i(n, 1, e), Tt(n, e)));
            break;
          }
        }
        n = n.return;
      }
  }
  function Yx(e, n, o) {
    var a = e.pingCache;
    (a !== null && a.delete(n),
      (n = mt()),
      (e.pingedLanes |= e.suspendedLanes & o),
      et === e &&
        (it & o) === o &&
        (qe === 4 || (qe === 3 && (it & 130023424) === it && 500 > He() - eu)
          ? br(e, 0)
          : (Jl |= o)),
      Tt(e, n));
  }
  function _h(e, n) {
    n === 0 &&
      ((e.mode & 1) === 0
        ? (n = 1)
        : ((n = Jo), (Jo <<= 1), (Jo & 130023424) === 0 && (Jo = 4194304)));
    var o = mt();
    ((e = En(e, n)), e !== null && (_i(e, n, o), Tt(e, o)));
  }
  function Xx(e) {
    var n = e.memoizedState,
      o = 0;
    (n !== null && (o = n.retryLane), _h(e, o));
  }
  function qx(e, n) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var a = e.stateNode,
          d = e.memoizedState;
        d !== null && (o = d.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    (a !== null && a.delete(n), _h(e, o));
  }
  var Fh;
  Fh = function (e, n, o) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps || St.current) bt = !0;
      else {
        if ((e.lanes & o) === 0 && (n.flags & 128) === 0)
          return ((bt = !1), Ox(e, n, o));
        bt = (e.flags & 131072) !== 0;
      }
    else ((bt = !1), Ve && (n.flags & 1048576) !== 0 && vf(n, Ss, n.index));
    switch (((n.lanes = 0), n.tag)) {
      case 2:
        var a = n.type;
        (Vs(e, n), (e = n.pendingProps));
        var d = qr(n, at.current);
        (ni(n, o), (d = Al(null, n, a, e, d, o)));
        var f = Ml();
        return (
          (n.flags |= 1),
          typeof d == "object" &&
          d !== null &&
          typeof d.render == "function" &&
          d.$$typeof === void 0
            ? ((n.tag = 1),
              (n.memoizedState = null),
              (n.updateQueue = null),
              kt(a) ? ((f = !0), vs(n)) : (f = !1),
              (n.memoizedState =
                d.state !== null && d.state !== void 0 ? d.state : null),
              Cl(n),
              (d.updater = Ls),
              (n.stateNode = d),
              (d._reactInternals = n),
              _l(n, a, e, o),
              (n = Ul(null, n, a, !0, f, o)))
            : ((n.tag = 0), Ve && f && pl(n), pt(null, n, d, o), (n = n.child)),
          n
        );
      case 16:
        a = n.elementType;
        e: {
          switch (
            (Vs(e, n),
            (e = n.pendingProps),
            (d = a._init),
            (a = d(a._payload)),
            (n.type = a),
            (d = n.tag = Zx(a)),
            (e = Qt(a, e)),
            d)
          ) {
            case 0:
              n = Bl(null, n, a, e, o);
              break e;
            case 1:
              n = dh(null, n, a, e, o);
              break e;
            case 11:
              n = sh(null, n, a, e, o);
              break e;
            case 14:
              n = ah(null, n, a, Qt(a.type, e), o);
              break e;
          }
          throw Error(i(306, a, ""));
        }
        return n;
      case 0:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : Qt(a, d)),
          Bl(e, n, a, d, o)
        );
      case 1:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : Qt(a, d)),
          dh(e, n, a, d, o)
        );
      case 3:
        e: {
          if ((fh(n), e === null)) throw Error(i(387));
          ((a = n.pendingProps),
            (f = n.memoizedState),
            (d = f.element),
            Pf(e, n),
            Ps(n, a, null, o));
          var v = n.memoizedState;
          if (((a = v.element), f.isDehydrated))
            if (
              ((f = {
                element: a,
                isDehydrated: !1,
                cache: v.cache,
                pendingSuspenseBoundaries: v.pendingSuspenseBoundaries,
                transitions: v.transitions,
              }),
              (n.updateQueue.baseState = f),
              (n.memoizedState = f),
              n.flags & 256)
            ) {
              ((d = ii(Error(i(423)), n)), (n = hh(e, n, a, o, d)));
              break e;
            } else if (a !== d) {
              ((d = ii(Error(i(424)), n)), (n = hh(e, n, a, o, d)));
              break e;
            } else
              for (
                Rt = Wn(n.stateNode.containerInfo.firstChild),
                  Nt = n,
                  Ve = !0,
                  qt = null,
                  o = Tf(n, null, a, o),
                  n.child = o;
                o;
              )
                ((o.flags = (o.flags & -3) | 4096), (o = o.sibling));
          else {
            if ((Jr(), a === d)) {
              n = jn(e, n, o);
              break e;
            }
            pt(e, n, a, o);
          }
          n = n.child;
        }
        return n;
      case 5:
        return (
          Rf(n),
          e === null && yl(n),
          (a = n.type),
          (d = n.pendingProps),
          (f = e !== null ? e.memoizedProps : null),
          (v = d.children),
          ll(a, d) ? (v = null) : f !== null && ll(a, f) && (n.flags |= 32),
          ch(e, n),
          pt(e, n, v, o),
          n.child
        );
      case 6:
        return (e === null && yl(n), null);
      case 13:
        return ph(e, n, o);
      case 4:
        return (
          Tl(n, n.stateNode.containerInfo),
          (a = n.pendingProps),
          e === null ? (n.child = ei(n, null, a, o)) : pt(e, n, a, o),
          n.child
        );
      case 11:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : Qt(a, d)),
          sh(e, n, a, d, o)
        );
      case 7:
        return (pt(e, n, n.pendingProps, o), n.child);
      case 8:
        return (pt(e, n, n.pendingProps.children, o), n.child);
      case 12:
        return (pt(e, n, n.pendingProps.children, o), n.child);
      case 10:
        e: {
          if (
            ((a = n.type._context),
            (d = n.pendingProps),
            (f = n.memoizedProps),
            (v = d.value),
            je(Cs, a._currentValue),
            (a._currentValue = v),
            f !== null)
          )
            if (Xt(f.value, v)) {
              if (f.children === d.children && !St.current) {
                n = jn(e, n, o);
                break e;
              }
            } else
              for (f = n.child, f !== null && (f.return = n); f !== null; ) {
                var k = f.dependencies;
                if (k !== null) {
                  v = f.child;
                  for (var C = k.firstContext; C !== null; ) {
                    if (C.context === a) {
                      if (f.tag === 1) {
                        ((C = Pn(-1, o & -o)), (C.tag = 2));
                        var M = f.updateQueue;
                        if (M !== null) {
                          M = M.shared;
                          var z = M.pending;
                          (z === null
                            ? (C.next = C)
                            : ((C.next = z.next), (z.next = C)),
                            (M.pending = C));
                        }
                      }
                      ((f.lanes |= o),
                        (C = f.alternate),
                        C !== null && (C.lanes |= o),
                        kl(f.return, o, n),
                        (k.lanes |= o));
                      break;
                    }
                    C = C.next;
                  }
                } else if (f.tag === 10) v = f.type === n.type ? null : f.child;
                else if (f.tag === 18) {
                  if (((v = f.return), v === null)) throw Error(i(341));
                  ((v.lanes |= o),
                    (k = v.alternate),
                    k !== null && (k.lanes |= o),
                    kl(v, o, n),
                    (v = f.sibling));
                } else v = f.child;
                if (v !== null) v.return = f;
                else
                  for (v = f; v !== null; ) {
                    if (v === n) {
                      v = null;
                      break;
                    }
                    if (((f = v.sibling), f !== null)) {
                      ((f.return = v.return), (v = f));
                      break;
                    }
                    v = v.return;
                  }
                f = v;
              }
          (pt(e, n, d.children, o), (n = n.child));
        }
        return n;
      case 9:
        return (
          (d = n.type),
          (a = n.pendingProps.children),
          ni(n, o),
          (d = Vt(d)),
          (a = a(d)),
          (n.flags |= 1),
          pt(e, n, a, o),
          n.child
        );
      case 14:
        return (
          (a = n.type),
          (d = Qt(a, n.pendingProps)),
          (d = Qt(a.type, d)),
          ah(e, n, a, d, o)
        );
      case 15:
        return lh(e, n, n.type, n.pendingProps, o);
      case 17:
        return (
          (a = n.type),
          (d = n.pendingProps),
          (d = n.elementType === a ? d : Qt(a, d)),
          Vs(e, n),
          (n.tag = 1),
          kt(a) ? ((e = !0), vs(n)) : (e = !1),
          ni(n, o),
          Jf(n, a, d),
          _l(n, a, d, o),
          Ul(null, n, a, !0, e, o)
        );
      case 19:
        return gh(e, n, o);
      case 22:
        return uh(e, n, o);
    }
    throw Error(i(156, n.tag));
  };
  function zh(e, n) {
    return vd(e, n);
  }
  function Qx(e, n, o, a) {
    ((this.tag = e),
      (this.key = o),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = n),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ft(e, n, o, a) {
    return new Qx(e, n, o, a);
  }
  function lu(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Zx(e) {
    if (typeof e == "function") return lu(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === be)) return 11;
      if (e === Ae) return 14;
    }
    return 2;
  }
  function er(e, n) {
    var o = e.alternate;
    return (
      o === null
        ? ((o = Ft(e.tag, n, e.key, e.mode)),
          (o.elementType = e.elementType),
          (o.type = e.type),
          (o.stateNode = e.stateNode),
          (o.alternate = e),
          (e.alternate = o))
        : ((o.pendingProps = n),
          (o.type = e.type),
          (o.flags = 0),
          (o.subtreeFlags = 0),
          (o.deletions = null)),
      (o.flags = e.flags & 14680064),
      (o.childLanes = e.childLanes),
      (o.lanes = e.lanes),
      (o.child = e.child),
      (o.memoizedProps = e.memoizedProps),
      (o.memoizedState = e.memoizedState),
      (o.updateQueue = e.updateQueue),
      (n = e.dependencies),
      (o.dependencies =
        n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
      (o.sibling = e.sibling),
      (o.index = e.index),
      (o.ref = e.ref),
      o
    );
  }
  function Gs(e, n, o, a, d, f) {
    var v = 2;
    if (((a = e), typeof e == "function")) lu(e) && (v = 1);
    else if (typeof e == "string") v = 5;
    else
      e: switch (e) {
        case le:
          return Tr(o.children, d, f, n);
        case _:
          ((v = 8), (d |= 8));
          break;
        case ie:
          return (
            (e = Ft(12, o, n, d | 2)),
            (e.elementType = ie),
            (e.lanes = f),
            e
          );
        case Ne:
          return (
            (e = Ft(13, o, n, d)),
            (e.elementType = Ne),
            (e.lanes = f),
            e
          );
        case Re:
          return (
            (e = Ft(19, o, n, d)),
            (e.elementType = Re),
            (e.lanes = f),
            e
          );
        case ae:
          return Ys(o, d, f, n);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case pe:
                v = 10;
                break e;
              case Pe:
                v = 9;
                break e;
              case be:
                v = 11;
                break e;
              case Ae:
                v = 14;
                break e;
              case we:
                ((v = 16), (a = null));
                break e;
            }
          throw Error(i(130, e == null ? e : typeof e, ""));
      }
    return (
      (n = Ft(v, o, n, d)),
      (n.elementType = e),
      (n.type = a),
      (n.lanes = f),
      n
    );
  }
  function Tr(e, n, o, a) {
    return ((e = Ft(7, e, a, n)), (e.lanes = o), e);
  }
  function Ys(e, n, o, a) {
    return (
      (e = Ft(22, e, a, n)),
      (e.elementType = ae),
      (e.lanes = o),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function uu(e, n, o) {
    return ((e = Ft(6, e, null, n)), (e.lanes = o), e);
  }
  function cu(e, n, o) {
    return (
      (n = Ft(4, e.children !== null ? e.children : [], e.key, n)),
      (n.lanes = o),
      (n.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      n
    );
  }
  function Jx(e, n, o, a, d) {
    ((this.tag = n),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Oa(0)),
      (this.expirationTimes = Oa(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Oa(0)),
      (this.identifierPrefix = a),
      (this.onRecoverableError = d),
      (this.mutableSourceEagerHydrationData = null));
  }
  function du(e, n, o, a, d, f, v, k, C) {
    return (
      (e = new Jx(e, n, o, k, C)),
      n === 1 ? ((n = 1), f === !0 && (n |= 8)) : (n = 0),
      (f = Ft(3, null, null, n)),
      (e.current = f),
      (f.stateNode = e),
      (f.memoizedState = {
        element: a,
        isDehydrated: o,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Cl(f),
      e
    );
  }
  function e0(e, n, o) {
    var a =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: a == null ? null : "" + a,
      children: e,
      containerInfo: n,
      implementation: o,
    };
  }
  function Bh(e) {
    if (!e) return Hn;
    e = e._reactInternals;
    e: {
      if (hr(e) !== e || e.tag !== 1) throw Error(i(170));
      var n = e;
      do {
        switch (n.tag) {
          case 3:
            n = n.stateNode.context;
            break e;
          case 1:
            if (kt(n.type)) {
              n = n.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n = n.return;
      } while (n !== null);
      throw Error(i(171));
    }
    if (e.tag === 1) {
      var o = e.type;
      if (kt(o)) return mf(e, o, n);
    }
    return n;
  }
  function Uh(e, n, o, a, d, f, v, k, C) {
    return (
      (e = du(o, a, !0, e, d, f, v, k, C)),
      (e.context = Bh(null)),
      (o = e.current),
      (a = mt()),
      (d = Zn(o)),
      (f = Pn(a, d)),
      (f.callback = n ?? null),
      Yn(o, f, d),
      (e.current.lanes = d),
      _i(e, d, a),
      Tt(e, a),
      e
    );
  }
  function Xs(e, n, o, a) {
    var d = n.current,
      f = mt(),
      v = Zn(d);
    return (
      (o = Bh(o)),
      n.context === null ? (n.context = o) : (n.pendingContext = o),
      (n = Pn(f, v)),
      (n.payload = { element: e }),
      (a = a === void 0 ? null : a),
      a !== null && (n.callback = a),
      (e = Yn(d, n, v)),
      e !== null && (en(e, d, v, f), Es(e, d, v)),
      v
    );
  }
  function qs(e) {
    return (
      (e = e.current),
      e.child ? (e.child.tag === 5, e.child.stateNode) : null
    );
  }
  function Wh(e, n) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < n ? o : n;
    }
  }
  function fu(e, n) {
    (Wh(e, n), (e = e.alternate) && Wh(e, n));
  }
  function t0() {
    return null;
  }
  var $h =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function hu(e) {
    this._internalRoot = e;
  }
  ((Qs.prototype.render = hu.prototype.render =
    function (e) {
      var n = this._internalRoot;
      if (n === null) throw Error(i(409));
      Xs(e, n, null, null);
    }),
    (Qs.prototype.unmount = hu.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var n = e.containerInfo;
          (kr(function () {
            Xs(null, e, null, null);
          }),
            (n[kn] = null));
        }
      }));
  function Qs(e) {
    this._internalRoot = e;
  }
  Qs.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var n = Ed();
      e = { blockedOn: null, target: e, priority: n };
      for (var o = 0; o < zn.length && n !== 0 && n < zn[o].priority; o++);
      (zn.splice(o, 0, e), o === 0 && Nd(e));
    }
  };
  function pu(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Zs(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Hh() {}
  function n0(e, n, o, a, d) {
    if (d) {
      if (typeof a == "function") {
        var f = a;
        a = function () {
          var M = qs(v);
          f.call(M);
        };
      }
      var v = Uh(n, a, e, 0, null, !1, !1, "", Hh);
      return (
        (e._reactRootContainer = v),
        (e[kn] = v.current),
        Zi(e.nodeType === 8 ? e.parentNode : e),
        kr(),
        v
      );
    }
    for (; (d = e.lastChild); ) e.removeChild(d);
    if (typeof a == "function") {
      var k = a;
      a = function () {
        var M = qs(C);
        k.call(M);
      };
    }
    var C = du(e, 0, !1, null, null, !1, !1, "", Hh);
    return (
      (e._reactRootContainer = C),
      (e[kn] = C.current),
      Zi(e.nodeType === 8 ? e.parentNode : e),
      kr(function () {
        Xs(n, C, o, a);
      }),
      C
    );
  }
  function Js(e, n, o, a, d) {
    var f = o._reactRootContainer;
    if (f) {
      var v = f;
      if (typeof d == "function") {
        var k = d;
        d = function () {
          var C = qs(v);
          k.call(C);
        };
      }
      Xs(n, v, e, d);
    } else v = n0(o, n, e, d, a);
    return qs(v);
  }
  ((Cd = function (e) {
    switch (e.tag) {
      case 3:
        var n = e.stateNode;
        if (n.current.memoizedState.isDehydrated) {
          var o = Oi(n.pendingLanes);
          o !== 0 &&
            (_a(n, o | 1),
            Tt(n, He()),
            (Se & 6) === 0 && ((ai = He() + 500), Kn()));
        }
        break;
      case 13:
        (kr(function () {
          var a = En(e, 1);
          if (a !== null) {
            var d = mt();
            en(a, e, 1, d);
          }
        }),
          fu(e, 1));
    }
  }),
    (Fa = function (e) {
      if (e.tag === 13) {
        var n = En(e, 134217728);
        if (n !== null) {
          var o = mt();
          en(n, e, 134217728, o);
        }
        fu(e, 134217728);
      }
    }),
    (Td = function (e) {
      if (e.tag === 13) {
        var n = Zn(e),
          o = En(e, n);
        if (o !== null) {
          var a = mt();
          en(o, e, n, a);
        }
        fu(e, n);
      }
    }),
    (Ed = function () {
      return Te;
    }),
    (Pd = function (e, n) {
      var o = Te;
      try {
        return ((Te = e), n());
      } finally {
        Te = o;
      }
    }),
    (zr = function (e, n, o) {
      switch (n) {
        case "input":
          if ((Mi(e, o), (n = o.name), o.type === "radio" && n != null)) {
            for (o = e; o.parentNode; ) o = o.parentNode;
            for (
              o = o.querySelectorAll(
                "input[name=" + JSON.stringify("" + n) + '][type="radio"]',
              ),
                n = 0;
              n < o.length;
              n++
            ) {
              var a = o[n];
              if (a !== e && a.form === e.form) {
                var d = gs(a);
                if (!d) throw Error(i(90));
                (Ht(a), Mi(a, d));
              }
            }
          }
          break;
        case "textarea":
          Uo(e, o);
          break;
        case "select":
          ((n = o.value), n != null && Dt(e, !!o.multiple, n, !1));
      }
    }),
    (Ce = ou),
    (Ee = kr));
  var r0 = { usingClientEntryPoint: !1, Events: [to, Yr, gs, Go, he, ou] },
    go = {
      findFiberByHostInstance: pr,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    i0 = {
      bundleType: go.bundleType,
      version: go.version,
      rendererPackageName: go.rendererPackageName,
      rendererConfig: go.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: $.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = gd(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: go.findFiberByHostInstance || t0,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ea = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ea.isDisabled && ea.supportsFiber)
      try {
        ((Qo = ea.inject(i0)), (pn = ea));
      } catch {}
  }
  return (
    (Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = r0),
    (Et.createPortal = function (e, n) {
      var o =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!pu(n)) throw Error(i(200));
      return e0(e, n, null, o);
    }),
    (Et.createRoot = function (e, n) {
      if (!pu(e)) throw Error(i(299));
      var o = !1,
        a = "",
        d = $h;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (o = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (d = n.onRecoverableError)),
        (n = du(e, 1, !1, null, null, o, !1, a, d)),
        (e[kn] = n.current),
        Zi(e.nodeType === 8 ? e.parentNode : e),
        new hu(n)
      );
    }),
    (Et.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var n = e._reactInternals;
      if (n === void 0)
        throw typeof e.render == "function"
          ? Error(i(188))
          : ((e = Object.keys(e).join(",")), Error(i(268, e)));
      return ((e = gd(n)), (e = e === null ? null : e.stateNode), e);
    }),
    (Et.flushSync = function (e) {
      return kr(e);
    }),
    (Et.hydrate = function (e, n, o) {
      if (!Zs(n)) throw Error(i(200));
      return Js(null, e, n, !0, o);
    }),
    (Et.hydrateRoot = function (e, n, o) {
      if (!pu(e)) throw Error(i(405));
      var a = (o != null && o.hydratedSources) || null,
        d = !1,
        f = "",
        v = $h;
      if (
        (o != null &&
          (o.unstable_strictMode === !0 && (d = !0),
          o.identifierPrefix !== void 0 && (f = o.identifierPrefix),
          o.onRecoverableError !== void 0 && (v = o.onRecoverableError)),
        (n = Uh(n, null, e, 1, o ?? null, d, !1, f, v)),
        (e[kn] = n.current),
        Zi(e),
        a)
      )
        for (e = 0; e < a.length; e++)
          ((o = a[e]),
            (d = o._getVersion),
            (d = d(o._source)),
            n.mutableSourceEagerHydrationData == null
              ? (n.mutableSourceEagerHydrationData = [o, d])
              : n.mutableSourceEagerHydrationData.push(o, d));
      return new Qs(n);
    }),
    (Et.render = function (e, n, o) {
      if (!Zs(n)) throw Error(i(200));
      return Js(null, e, n, !1, o);
    }),
    (Et.unmountComponentAtNode = function (e) {
      if (!Zs(e)) throw Error(i(40));
      return e._reactRootContainer
        ? (kr(function () {
            Js(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[kn] = null));
            });
          }),
          !0)
        : !1;
    }),
    (Et.unstable_batchedUpdates = ou),
    (Et.unstable_renderSubtreeIntoContainer = function (e, n, o, a) {
      if (!Zs(o)) throw Error(i(200));
      if (e == null || e._reactInternals === void 0) throw Error(i(38));
      return Js(e, n, o, !1, a);
    }),
    (Et.version = "18.3.1-next-f1338f8080-20240426"),
    Et
  );
}
var Jh;
function Bm() {
  if (Jh) return yu.exports;
  Jh = 1;
  function t() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (r) {
        console.error(r);
      }
  }
  return (t(), (yu.exports = d0()), yu.exports);
}
var ep;
function f0() {
  if (ep) return ta;
  ep = 1;
  var t = Bm();
  return ((ta.createRoot = t.createRoot), (ta.hydrateRoot = t.hydrateRoot), ta);
}
var h0 = f0();
const p0 = xi(h0);
var tp = "popstate";
function m0(t = {}) {
  function r(l, u) {
    let {
      pathname: c = "/",
      search: h = "",
      hash: p = "",
    } = Lr(l.location.hash.substring(1));
    return (
      !c.startsWith("/") && !c.startsWith(".") && (c = "/" + c),
      Gu(
        "",
        { pathname: c, search: h, hash: p },
        (u.state && u.state.usr) || null,
        (u.state && u.state.key) || "default",
      )
    );
  }
  function i(l, u) {
    let c = l.document.querySelector("base"),
      h = "";
    if (c && c.getAttribute("href")) {
      let p = l.location.href,
        m = p.indexOf("#");
      h = m === -1 ? p : p.slice(0, m);
    }
    return h + "#" + (typeof u == "string" ? u : No(u));
  }
  function s(l, u) {
    $t(
      l.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(u)})`,
    );
  }
  return y0(r, i, s, t);
}
function Oe(t, r) {
  if (t === !1 || t === null || typeof t > "u") throw new Error(r);
}
function $t(t, r) {
  if (!t) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch {}
  }
}
function g0() {
  return Math.random().toString(36).substring(2, 10);
}
function np(t, r) {
  return { usr: t.state, key: t.key, idx: r };
}
function Gu(t, r, i = null, s) {
  return {
    pathname: typeof t == "string" ? t : t.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? Lr(r) : r),
    state: i,
    key: (r && r.key) || s || g0(),
  };
}
function No({ pathname: t = "/", search: r = "", hash: i = "" }) {
  return (
    r && r !== "?" && (t += r.charAt(0) === "?" ? r : "?" + r),
    i && i !== "#" && (t += i.charAt(0) === "#" ? i : "#" + i),
    t
  );
}
function Lr(t) {
  let r = {};
  if (t) {
    let i = t.indexOf("#");
    i >= 0 && ((r.hash = t.substring(i)), (t = t.substring(0, i)));
    let s = t.indexOf("?");
    (s >= 0 && ((r.search = t.substring(s)), (t = t.substring(0, s))),
      t && (r.pathname = t));
  }
  return r;
}
function y0(t, r, i, s = {}) {
  let { window: l = document.defaultView, v5Compat: u = !1 } = s,
    c = l.history,
    h = "POP",
    p = null,
    m = y();
  m == null && ((m = 0), c.replaceState({ ...c.state, idx: m }, ""));
  function y() {
    return (c.state || { idx: null }).idx;
  }
  function x() {
    h = "POP";
    let E = y(),
      I = E == null ? null : E - m;
    ((m = E), p && p({ action: h, location: P.location, delta: I }));
  }
  function S(E, I) {
    h = "PUSH";
    let D = Gu(P.location, E, I);
    (i && i(D, E), (m = y() + 1));
    let V = np(D, m),
      $ = P.createHref(D);
    try {
      c.pushState(V, "", $);
    } catch (W) {
      if (W instanceof DOMException && W.name === "DataCloneError") throw W;
      l.location.assign($);
    }
    u && p && p({ action: h, location: P.location, delta: 1 });
  }
  function w(E, I) {
    h = "REPLACE";
    let D = Gu(P.location, E, I);
    (i && i(D, E), (m = y()));
    let V = np(D, m),
      $ = P.createHref(D);
    (c.replaceState(V, "", $),
      u && p && p({ action: h, location: P.location, delta: 0 }));
  }
  function R(E) {
    return v0(E);
  }
  let P = {
    get action() {
      return h;
    },
    get location() {
      return t(l, c);
    },
    listen(E) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(tp, x),
        (p = E),
        () => {
          (l.removeEventListener(tp, x), (p = null));
        }
      );
    },
    createHref(E) {
      return r(l, E);
    },
    createURL: R,
    encodeLocation(E) {
      let I = R(E);
      return { pathname: I.pathname, search: I.search, hash: I.hash };
    },
    push: S,
    replace: w,
    go(E) {
      return c.go(E);
    },
  };
  return P;
}
function v0(t, r = !1) {
  let i = "http://localhost";
  (typeof window < "u" &&
    (i =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Oe(i, "No window.location.(origin|href) available to create URL"));
  let s = typeof t == "string" ? t : No(t);
  return (
    (s = s.replace(/ $/, "%20")),
    !r && s.startsWith("//") && (s = i + s),
    new URL(s, i)
  );
}
function Um(t, r, i = "/") {
  return x0(t, r, i, !1);
}
function x0(t, r, i, s) {
  let l = typeof r == "string" ? Lr(r) : r,
    u = Dn(l.pathname || "/", i);
  if (u == null) return null;
  let c = Wm(t);
  w0(c);
  let h = null;
  for (let p = 0; h == null && p < c.length; ++p) {
    let m = A0(u);
    h = N0(c[p], m, s);
  }
  return h;
}
function Wm(t, r = [], i = [], s = "", l = !1) {
  let u = (c, h, p = l, m) => {
    let y = {
      relativePath: m === void 0 ? c.path || "" : m,
      caseSensitive: c.caseSensitive === !0,
      childrenIndex: h,
      route: c,
    };
    if (y.relativePath.startsWith("/")) {
      if (!y.relativePath.startsWith(s) && p) return;
      (Oe(
        y.relativePath.startsWith(s),
        `Absolute route path "${y.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (y.relativePath = y.relativePath.slice(s.length)));
    }
    let x = An([s, y.relativePath]),
      S = i.concat(y);
    (c.children &&
      c.children.length > 0 &&
      (Oe(
        c.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${x}".`,
      ),
      Wm(c.children, r, S, x, p)),
      !(c.path == null && !c.index) &&
        r.push({ path: x, score: P0(x, c.index), routesMeta: S }));
  };
  return (
    t.forEach((c, h) => {
      if (c.path === "" || !c.path?.includes("?")) u(c, h);
      else for (let p of $m(c.path)) u(c, h, !0, p);
    }),
    r
  );
}
function $m(t) {
  let r = t.split("/");
  if (r.length === 0) return [];
  let [i, ...s] = r,
    l = i.endsWith("?"),
    u = i.replace(/\?$/, "");
  if (s.length === 0) return l ? [u, ""] : [u];
  let c = $m(s.join("/")),
    h = [];
  return (
    h.push(...c.map((p) => (p === "" ? u : [u, p].join("/")))),
    l && h.push(...c),
    h.map((p) => (t.startsWith("/") && p === "" ? "/" : p))
  );
}
function w0(t) {
  t.sort((r, i) =>
    r.score !== i.score
      ? i.score - r.score
      : j0(
          r.routesMeta.map((s) => s.childrenIndex),
          i.routesMeta.map((s) => s.childrenIndex),
        ),
  );
}
var S0 = /^:[\w-]+$/,
  k0 = 3,
  b0 = 2,
  C0 = 1,
  T0 = 10,
  E0 = -2,
  rp = (t) => t === "*";
function P0(t, r) {
  let i = t.split("/"),
    s = i.length;
  return (
    i.some(rp) && (s += E0),
    r && (s += b0),
    i
      .filter((l) => !rp(l))
      .reduce((l, u) => l + (S0.test(u) ? k0 : u === "" ? C0 : T0), s)
  );
}
function j0(t, r) {
  return t.length === r.length && t.slice(0, -1).every((s, l) => s === r[l])
    ? t[t.length - 1] - r[r.length - 1]
    : 0;
}
function N0(t, r, i = !1) {
  let { routesMeta: s } = t,
    l = {},
    u = "/",
    c = [];
  for (let h = 0; h < s.length; ++h) {
    let p = s[h],
      m = h === s.length - 1,
      y = u === "/" ? r : r.slice(u.length) || "/",
      x = xa(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: m },
        y,
      ),
      S = p.route;
    if (
      (!x &&
        m &&
        i &&
        !s[s.length - 1].route.index &&
        (x = xa(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          y,
        )),
      !x)
    )
      return null;
    (Object.assign(l, x.params),
      c.push({
        params: l,
        pathname: An([u, x.pathname]),
        pathnameBase: I0(An([u, x.pathnameBase])),
        route: S,
      }),
      x.pathnameBase !== "/" && (u = An([u, x.pathnameBase])));
  }
  return c;
}
function xa(t, r) {
  typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
  let [i, s] = R0(t.path, t.caseSensitive, t.end),
    l = r.match(i);
  if (!l) return null;
  let u = l[0],
    c = u.replace(/(.)\/+$/, "$1"),
    h = l.slice(1);
  return {
    params: s.reduce((m, { paramName: y, isOptional: x }, S) => {
      if (y === "*") {
        let R = h[S] || "";
        c = u.slice(0, u.length - R.length).replace(/(.)\/+$/, "$1");
      }
      const w = h[S];
      return (
        x && !w ? (m[y] = void 0) : (m[y] = (w || "").replace(/%2F/g, "/")),
        m
      );
    }, {}),
    pathname: u,
    pathnameBase: c,
    pattern: t,
  };
}
function R0(t, r = !1, i = !0) {
  $t(
    t === "*" || !t.endsWith("*") || t.endsWith("/*"),
    `Route path "${t}" will be treated as if it were "${t.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${t.replace(/\*$/, "/*")}".`,
  );
  let s = [],
    l =
      "^" +
      t
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (c, h, p) => (
            s.push({ paramName: h, isOptional: p != null }),
            p ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    t.endsWith("*")
      ? (s.push({ paramName: "*" }),
        (l += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : i
        ? (l += "\\/*$")
        : t !== "" && t !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, r ? void 0 : "i"), s]
  );
}
function A0(t) {
  try {
    return t
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      $t(
        !1,
        `The URL path "${t}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`,
      ),
      t
    );
  }
}
function Dn(t, r) {
  if (r === "/") return t;
  if (!t.toLowerCase().startsWith(r.toLowerCase())) return null;
  let i = r.endsWith("/") ? r.length - 1 : r.length,
    s = t.charAt(i);
  return s && s !== "/" ? null : t.slice(i) || "/";
}
var M0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function D0(t, r = "/") {
  let {
      pathname: i,
      search: s = "",
      hash: l = "",
    } = typeof t == "string" ? Lr(t) : t,
    u;
  return (
    i
      ? ((i = i.replace(/\/\/+/g, "/")),
        i.startsWith("/") ? (u = ip(i.substring(1), "/")) : (u = ip(i, r)))
      : (u = r),
    { pathname: u, search: V0(s), hash: O0(l) }
  );
}
function ip(t, r) {
  let i = r.replace(/\/+$/, "").split("/");
  return (
    t.split("/").forEach((l) => {
      l === ".." ? i.length > 1 && i.pop() : l !== "." && i.push(l);
    }),
    i.length > 1 ? i.join("/") : "/"
  );
}
function wu(t, r, i, s) {
  return `Cannot include a '${t}' character in a manually specified \`to.${r}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function L0(t) {
  return t.filter(
    (r, i) => i === 0 || (r.route.path && r.route.path.length > 0),
  );
}
function Ec(t) {
  let r = L0(t);
  return r.map((i, s) => (s === r.length - 1 ? i.pathname : i.pathnameBase));
}
function Pc(t, r, i, s = !1) {
  let l;
  typeof t == "string"
    ? (l = Lr(t))
    : ((l = { ...t }),
      Oe(
        !l.pathname || !l.pathname.includes("?"),
        wu("?", "pathname", "search", l),
      ),
      Oe(
        !l.pathname || !l.pathname.includes("#"),
        wu("#", "pathname", "hash", l),
      ),
      Oe(!l.search || !l.search.includes("#"), wu("#", "search", "hash", l)));
  let u = t === "" || l.pathname === "",
    c = u ? "/" : l.pathname,
    h;
  if (c == null) h = i;
  else {
    let x = r.length - 1;
    if (!s && c.startsWith("..")) {
      let S = c.split("/");
      for (; S[0] === ".."; ) (S.shift(), (x -= 1));
      l.pathname = S.join("/");
    }
    h = x >= 0 ? r[x] : "/";
  }
  let p = D0(l, h),
    m = c && c !== "/" && c.endsWith("/"),
    y = (u || c === ".") && i.endsWith("/");
  return (!p.pathname.endsWith("/") && (m || y) && (p.pathname += "/"), p);
}
var An = (t) => t.join("/").replace(/\/\/+/g, "/"),
  I0 = (t) => t.replace(/\/+$/, "").replace(/^\/*/, "/"),
  V0 = (t) => (!t || t === "?" ? "" : t.startsWith("?") ? t : "?" + t),
  O0 = (t) => (!t || t === "#" ? "" : t.startsWith("#") ? t : "#" + t),
  _0 = class {
    constructor(t, r, i, s = !1) {
      ((this.status = t),
        (this.statusText = r || ""),
        (this.internal = s),
        i instanceof Error
          ? ((this.data = i.toString()), (this.error = i))
          : (this.data = i));
    }
  };
function F0(t) {
  return (
    t != null &&
    typeof t.status == "number" &&
    typeof t.statusText == "string" &&
    typeof t.internal == "boolean" &&
    "data" in t
  );
}
function z0(t) {
  return (
    t
      .map((r) => r.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var Hm =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function Km(t, r) {
  let i = t;
  if (typeof i != "string" || !M0.test(i))
    return { absoluteURL: void 0, isExternal: !1, to: i };
  let s = i,
    l = !1;
  if (Hm)
    try {
      let u = new URL(window.location.href),
        c = i.startsWith("//") ? new URL(u.protocol + i) : new URL(i),
        h = Dn(c.pathname, r);
      c.origin === u.origin && h != null
        ? (i = h + c.search + c.hash)
        : (l = !0);
    } catch {
      $t(
        !1,
        `<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: s, isExternal: l, to: i };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Gm = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Gm);
var B0 = ["GET", ...Gm];
new Set(B0);
var wi = b.createContext(null);
wi.displayName = "DataRouter";
var ja = b.createContext(null);
ja.displayName = "DataRouterState";
var U0 = b.createContext(!1),
  Ym = b.createContext({ isTransitioning: !1 });
Ym.displayName = "ViewTransition";
var W0 = b.createContext(new Map());
W0.displayName = "Fetchers";
var $0 = b.createContext(null);
$0.displayName = "Await";
var Mt = b.createContext(null);
Mt.displayName = "Navigation";
var Io = b.createContext(null);
Io.displayName = "Location";
var an = b.createContext({ outlet: null, matches: [], isDataRoute: !1 });
an.displayName = "Route";
var jc = b.createContext(null);
jc.displayName = "RouteError";
var Xm = "REACT_ROUTER_ERROR",
  H0 = "REDIRECT",
  K0 = "ROUTE_ERROR_RESPONSE";
function G0(t) {
  if (t.startsWith(`${Xm}:${H0}:{`))
    try {
      let r = JSON.parse(t.slice(28));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string" &&
        typeof r.location == "string" &&
        typeof r.reloadDocument == "boolean" &&
        typeof r.replace == "boolean"
      )
        return r;
    } catch {}
}
function Y0(t) {
  if (t.startsWith(`${Xm}:${K0}:{`))
    try {
      let r = JSON.parse(t.slice(40));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string"
      )
        return new _0(r.status, r.statusText, r.data);
    } catch {}
}
function X0(t, { relative: r } = {}) {
  Oe(
    Si(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: i, navigator: s } = b.useContext(Mt),
    { hash: l, pathname: u, search: c } = Vo(t, { relative: r }),
    h = u;
  return (
    i !== "/" && (h = u === "/" ? i : An([i, u])),
    s.createHref({ pathname: h, search: c, hash: l })
  );
}
function Si() {
  return b.useContext(Io) != null;
}
function ur() {
  return (
    Oe(
      Si(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    b.useContext(Io).location
  );
}
var qm =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Qm(t) {
  b.useContext(Mt).static || b.useLayoutEffect(t);
}
function Zm() {
  let { isDataRoute: t } = b.useContext(an);
  return t ? uw() : q0();
}
function q0() {
  Oe(
    Si(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let t = b.useContext(wi),
    { basename: r, navigator: i } = b.useContext(Mt),
    { matches: s } = b.useContext(an),
    { pathname: l } = ur(),
    u = JSON.stringify(Ec(s)),
    c = b.useRef(!1);
  return (
    Qm(() => {
      c.current = !0;
    }),
    b.useCallback(
      (p, m = {}) => {
        if (($t(c.current, qm), !c.current)) return;
        if (typeof p == "number") {
          i.go(p);
          return;
        }
        let y = Pc(p, JSON.parse(u), l, m.relative === "path");
        (t == null &&
          r !== "/" &&
          (y.pathname = y.pathname === "/" ? r : An([r, y.pathname])),
          (m.replace ? i.replace : i.push)(y, m.state, m));
      },
      [r, i, u, l, t],
    )
  );
}
b.createContext(null);
function Q0() {
  let { matches: t } = b.useContext(an),
    r = t[t.length - 1];
  return r ? r.params : {};
}
function Vo(t, { relative: r } = {}) {
  let { matches: i } = b.useContext(an),
    { pathname: s } = ur(),
    l = JSON.stringify(Ec(i));
  return b.useMemo(() => Pc(t, JSON.parse(l), s, r === "path"), [t, l, s, r]);
}
function Z0(t, r) {
  return Jm(t, r);
}
function Jm(t, r, i, s, l) {
  Oe(
    Si(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: u } = b.useContext(Mt),
    { matches: c } = b.useContext(an),
    h = c[c.length - 1],
    p = h ? h.params : {},
    m = h ? h.pathname : "/",
    y = h ? h.pathnameBase : "/",
    x = h && h.route;
  {
    let D = (x && x.path) || "";
    tg(
      m,
      !x || D.endsWith("*") || D.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${D}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${D}"> to <Route path="${D === "/" ? "*" : `${D}/*`}">.`,
    );
  }
  let S = ur(),
    w;
  if (r) {
    let D = typeof r == "string" ? Lr(r) : r;
    (Oe(
      y === "/" || D.pathname?.startsWith(y),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${y}" but pathname "${D.pathname}" was given in the \`location\` prop.`,
    ),
      (w = D));
  } else w = S;
  let R = w.pathname || "/",
    P = R;
  if (y !== "/") {
    let D = y.replace(/^\//, "").split("/");
    P = "/" + R.replace(/^\//, "").split("/").slice(D.length).join("/");
  }
  let E = Um(t, { pathname: P });
  ($t(
    x || E != null,
    `No routes matched location "${w.pathname}${w.search}${w.hash}" `,
  ),
    $t(
      E == null ||
        E[E.length - 1].route.element !== void 0 ||
        E[E.length - 1].route.Component !== void 0 ||
        E[E.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let I = rw(
    E &&
      E.map((D) =>
        Object.assign({}, D, {
          params: Object.assign({}, p, D.params),
          pathname: An([
            y,
            u.encodeLocation
              ? u.encodeLocation(
                  D.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23"),
                ).pathname
              : D.pathname,
          ]),
          pathnameBase:
            D.pathnameBase === "/"
              ? y
              : An([
                  y,
                  u.encodeLocation
                    ? u.encodeLocation(
                        D.pathnameBase
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : D.pathnameBase,
                ]),
        }),
      ),
    c,
    i,
    s,
    l,
  );
  return r && I
    ? b.createElement(
        Io.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...w,
            },
            navigationType: "POP",
          },
        },
        I,
      )
    : I;
}
function J0() {
  let t = lw(),
    r = F0(t)
      ? `${t.status} ${t.statusText}`
      : t instanceof Error
        ? t.message
        : JSON.stringify(t),
    i = t instanceof Error ? t.stack : null,
    s = "rgba(200,200,200, 0.5)",
    l = { padding: "0.5rem", backgroundColor: s },
    u = { padding: "2px 4px", backgroundColor: s },
    c = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", t),
    (c = b.createElement(
      b.Fragment,
      null,
      b.createElement("p", null, "💿 Hey developer 👋"),
      b.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        b.createElement("code", { style: u }, "ErrorBoundary"),
        " or",
        " ",
        b.createElement("code", { style: u }, "errorElement"),
        " prop on your route.",
      ),
    )),
    b.createElement(
      b.Fragment,
      null,
      b.createElement("h2", null, "Unexpected Application Error!"),
      b.createElement("h3", { style: { fontStyle: "italic" } }, r),
      i ? b.createElement("pre", { style: l }, i) : null,
      c,
    )
  );
}
var ew = b.createElement(J0, null),
  eg = class extends b.Component {
    constructor(t) {
      (super(t),
        (this.state = {
          location: t.location,
          revalidation: t.revalidation,
          error: t.error,
        }));
    }
    static getDerivedStateFromError(t) {
      return { error: t };
    }
    static getDerivedStateFromProps(t, r) {
      return r.location !== t.location ||
        (r.revalidation !== "idle" && t.revalidation === "idle")
        ? { error: t.error, location: t.location, revalidation: t.revalidation }
        : {
            error: t.error !== void 0 ? t.error : r.error,
            location: r.location,
            revalidation: t.revalidation || r.revalidation,
          };
    }
    componentDidCatch(t, r) {
      this.props.onError
        ? this.props.onError(t, r)
        : console.error(
            "React Router caught the following error during render",
            t,
          );
    }
    render() {
      let t = this.state.error;
      if (
        this.context &&
        typeof t == "object" &&
        t &&
        "digest" in t &&
        typeof t.digest == "string"
      ) {
        const i = Y0(t.digest);
        i && (t = i);
      }
      let r =
        t !== void 0
          ? b.createElement(
              an.Provider,
              { value: this.props.routeContext },
              b.createElement(jc.Provider, {
                value: t,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? b.createElement(tw, { error: t }, r) : r;
    }
  };
eg.contextType = U0;
var Su = new WeakMap();
function tw({ children: t, error: r }) {
  let { basename: i } = b.useContext(Mt);
  if (
    typeof r == "object" &&
    r &&
    "digest" in r &&
    typeof r.digest == "string"
  ) {
    let s = G0(r.digest);
    if (s) {
      let l = Su.get(r);
      if (l) throw l;
      let u = Km(s.location, i);
      if (Hm && !Su.get(r))
        if (u.isExternal || s.reloadDocument)
          window.location.href = u.absoluteURL || u.to;
        else {
          const c = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(u.to, {
              replace: s.replace,
            }),
          );
          throw (Su.set(r, c), c);
        }
      return b.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${u.absoluteURL || u.to}`,
      });
    }
  }
  return t;
}
function nw({ routeContext: t, match: r, children: i }) {
  let s = b.useContext(wi);
  return (
    s &&
      s.static &&
      s.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (s.staticContext._deepestRenderedBoundaryId = r.route.id),
    b.createElement(an.Provider, { value: t }, i)
  );
}
function rw(t, r = [], i = null, s = null, l = null) {
  if (t == null) {
    if (!i) return null;
    if (i.errors) t = i.matches;
    else if (r.length === 0 && !i.initialized && i.matches.length > 0)
      t = i.matches;
    else return null;
  }
  let u = t,
    c = i?.errors;
  if (c != null) {
    let y = u.findIndex((x) => x.route.id && c?.[x.route.id] !== void 0);
    (Oe(
      y >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`,
    ),
      (u = u.slice(0, Math.min(u.length, y + 1))));
  }
  let h = !1,
    p = -1;
  if (i)
    for (let y = 0; y < u.length; y++) {
      let x = u[y];
      if (
        ((x.route.HydrateFallback || x.route.hydrateFallbackElement) && (p = y),
        x.route.id)
      ) {
        let { loaderData: S, errors: w } = i,
          R =
            x.route.loader &&
            !S.hasOwnProperty(x.route.id) &&
            (!w || w[x.route.id] === void 0);
        if (x.route.lazy || R) {
          ((h = !0), p >= 0 ? (u = u.slice(0, p + 1)) : (u = [u[0]]));
          break;
        }
      }
    }
  let m =
    i && s
      ? (y, x) => {
          s(y, {
            location: i.location,
            params: i.matches?.[0]?.params ?? {},
            unstable_pattern: z0(i.matches),
            errorInfo: x,
          });
        }
      : void 0;
  return u.reduceRight((y, x, S) => {
    let w,
      R = !1,
      P = null,
      E = null;
    i &&
      ((w = c && x.route.id ? c[x.route.id] : void 0),
      (P = x.route.errorElement || ew),
      h &&
        (p < 0 && S === 0
          ? (tg(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (R = !0),
            (E = null))
          : p === S &&
            ((R = !0), (E = x.route.hydrateFallbackElement || null))));
    let I = r.concat(u.slice(0, S + 1)),
      D = () => {
        let V;
        return (
          w
            ? (V = P)
            : R
              ? (V = E)
              : x.route.Component
                ? (V = b.createElement(x.route.Component, null))
                : x.route.element
                  ? (V = x.route.element)
                  : (V = y),
          b.createElement(nw, {
            match: x,
            routeContext: { outlet: y, matches: I, isDataRoute: i != null },
            children: V,
          })
        );
      };
    return i && (x.route.ErrorBoundary || x.route.errorElement || S === 0)
      ? b.createElement(eg, {
          location: i.location,
          revalidation: i.revalidation,
          component: P,
          error: w,
          children: D(),
          routeContext: { outlet: null, matches: I, isDataRoute: !0 },
          onError: m,
        })
      : D();
  }, null);
}
function Nc(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function iw(t) {
  let r = b.useContext(wi);
  return (Oe(r, Nc(t)), r);
}
function ow(t) {
  let r = b.useContext(ja);
  return (Oe(r, Nc(t)), r);
}
function sw(t) {
  let r = b.useContext(an);
  return (Oe(r, Nc(t)), r);
}
function Rc(t) {
  let r = sw(t),
    i = r.matches[r.matches.length - 1];
  return (
    Oe(
      i.route.id,
      `${t} can only be used on routes that contain a unique "id"`,
    ),
    i.route.id
  );
}
function aw() {
  return Rc("useRouteId");
}
function lw() {
  let t = b.useContext(jc),
    r = ow("useRouteError"),
    i = Rc("useRouteError");
  return t !== void 0 ? t : r.errors?.[i];
}
function uw() {
  let { router: t } = iw("useNavigate"),
    r = Rc("useNavigate"),
    i = b.useRef(!1);
  return (
    Qm(() => {
      i.current = !0;
    }),
    b.useCallback(
      async (l, u = {}) => {
        ($t(i.current, qm),
          i.current &&
            (typeof l == "number"
              ? await t.navigate(l)
              : await t.navigate(l, { fromRouteId: r, ...u })));
      },
      [t, r],
    )
  );
}
var op = {};
function tg(t, r, i) {
  !r && !op[t] && ((op[t] = !0), $t(!1, i));
}
b.memo(cw);
function cw({ routes: t, future: r, state: i, onError: s }) {
  return Jm(t, void 0, i, s, r);
}
function dw({ to: t, replace: r, state: i, relative: s }) {
  Oe(
    Si(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: l } = b.useContext(Mt);
  $t(
    !l,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: u } = b.useContext(an),
    { pathname: c } = ur(),
    h = Zm(),
    p = Pc(t, Ec(u), c, s === "path"),
    m = JSON.stringify(p);
  return (
    b.useEffect(() => {
      h(JSON.parse(m), { replace: r, state: i, relative: s });
    }, [h, m, s, r, i]),
    null
  );
}
function jr(t) {
  Oe(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function fw({
  basename: t = "/",
  children: r = null,
  location: i,
  navigationType: s = "POP",
  navigator: l,
  static: u = !1,
  unstable_useTransitions: c,
}) {
  Oe(
    !Si(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let h = t.replace(/^\/*/, "/"),
    p = b.useMemo(
      () => ({
        basename: h,
        navigator: l,
        static: u,
        unstable_useTransitions: c,
        future: {},
      }),
      [h, l, u, c],
    );
  typeof i == "string" && (i = Lr(i));
  let {
      pathname: m = "/",
      search: y = "",
      hash: x = "",
      state: S = null,
      key: w = "default",
    } = i,
    R = b.useMemo(() => {
      let P = Dn(m, h);
      return P == null
        ? null
        : {
            location: { pathname: P, search: y, hash: x, state: S, key: w },
            navigationType: s,
          };
    }, [h, m, y, x, S, w, s]);
  return (
    $t(
      R != null,
      `<Router basename="${h}"> is not able to match the URL "${m}${y}${x}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    R == null
      ? null
      : b.createElement(
          Mt.Provider,
          { value: p },
          b.createElement(Io.Provider, { children: r, value: R }),
        )
  );
}
function hw({ children: t, location: r }) {
  return Z0(Yu(t), r);
}
function Yu(t, r = []) {
  let i = [];
  return (
    b.Children.forEach(t, (s, l) => {
      if (!b.isValidElement(s)) return;
      let u = [...r, l];
      if (s.type === b.Fragment) {
        i.push.apply(i, Yu(s.props.children, u));
        return;
      }
      (Oe(
        s.type === jr,
        `[${typeof s.type == "string" ? s.type : s.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Oe(
          !s.props.index || !s.props.children,
          "An index route cannot have child routes.",
        ));
      let c = {
        id: s.props.id || u.join("-"),
        caseSensitive: s.props.caseSensitive,
        element: s.props.element,
        Component: s.props.Component,
        index: s.props.index,
        path: s.props.path,
        middleware: s.props.middleware,
        loader: s.props.loader,
        action: s.props.action,
        hydrateFallbackElement: s.props.hydrateFallbackElement,
        HydrateFallback: s.props.HydrateFallback,
        errorElement: s.props.errorElement,
        ErrorBoundary: s.props.ErrorBoundary,
        hasErrorBoundary:
          s.props.hasErrorBoundary === !0 ||
          s.props.ErrorBoundary != null ||
          s.props.errorElement != null,
        shouldRevalidate: s.props.shouldRevalidate,
        handle: s.props.handle,
        lazy: s.props.lazy,
      };
      (s.props.children && (c.children = Yu(s.props.children, u)), i.push(c));
    }),
    i
  );
}
var da = "get",
  fa = "application/x-www-form-urlencoded";
function Na(t) {
  return typeof HTMLElement < "u" && t instanceof HTMLElement;
}
function pw(t) {
  return Na(t) && t.tagName.toLowerCase() === "button";
}
function mw(t) {
  return Na(t) && t.tagName.toLowerCase() === "form";
}
function gw(t) {
  return Na(t) && t.tagName.toLowerCase() === "input";
}
function yw(t) {
  return !!(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey);
}
function vw(t, r) {
  return t.button === 0 && (!r || r === "_self") && !yw(t);
}
var na = null;
function xw() {
  if (na === null)
    try {
      (new FormData(document.createElement("form"), 0), (na = !1));
    } catch {
      na = !0;
    }
  return na;
}
var ww = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function ku(t) {
  return t != null && !ww.has(t)
    ? ($t(
        !1,
        `"${t}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${fa}"`,
      ),
      null)
    : t;
}
function Sw(t, r) {
  let i, s, l, u, c;
  if (mw(t)) {
    let h = t.getAttribute("action");
    ((s = h ? Dn(h, r) : null),
      (i = t.getAttribute("method") || da),
      (l = ku(t.getAttribute("enctype")) || fa),
      (u = new FormData(t)));
  } else if (pw(t) || (gw(t) && (t.type === "submit" || t.type === "image"))) {
    let h = t.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let p = t.getAttribute("formaction") || h.getAttribute("action");
    if (
      ((s = p ? Dn(p, r) : null),
      (i = t.getAttribute("formmethod") || h.getAttribute("method") || da),
      (l =
        ku(t.getAttribute("formenctype")) ||
        ku(h.getAttribute("enctype")) ||
        fa),
      (u = new FormData(h, t)),
      !xw())
    ) {
      let { name: m, type: y, value: x } = t;
      if (y === "image") {
        let S = m ? `${m}.` : "";
        (u.append(`${S}x`, "0"), u.append(`${S}y`, "0"));
      } else m && u.append(m, x);
    }
  } else {
    if (Na(t))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((i = da), (s = null), (l = fa), (c = t));
  }
  return (
    u && l === "text/plain" && ((c = u), (u = void 0)),
    { action: s, method: i.toLowerCase(), encType: l, formData: u, body: c }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Ac(t, r) {
  if (t === !1 || t === null || typeof t > "u") throw new Error(r);
}
function kw(t, r, i, s) {
  let l =
    typeof t == "string"
      ? new URL(
          t,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : t;
  return (
    i
      ? l.pathname.endsWith("/")
        ? (l.pathname = `${l.pathname}_.${s}`)
        : (l.pathname = `${l.pathname}.${s}`)
      : l.pathname === "/"
        ? (l.pathname = `_root.${s}`)
        : r && Dn(l.pathname, r) === "/"
          ? (l.pathname = `${r.replace(/\/$/, "")}/_root.${s}`)
          : (l.pathname = `${l.pathname.replace(/\/$/, "")}.${s}`),
    l
  );
}
async function bw(t, r) {
  if (t.id in r) return r[t.id];
  try {
    let i = await import(t.module);
    return ((r[t.id] = i), i);
  } catch (i) {
    return (
      console.error(
        `Error loading route module \`${t.module}\`, reloading page...`,
      ),
      console.error(i),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Cw(t) {
  return t == null
    ? !1
    : t.href == null
      ? t.rel === "preload" &&
        typeof t.imageSrcSet == "string" &&
        typeof t.imageSizes == "string"
      : typeof t.rel == "string" && typeof t.href == "string";
}
async function Tw(t, r, i) {
  let s = await Promise.all(
    t.map(async (l) => {
      let u = r.routes[l.route.id];
      if (u) {
        let c = await bw(u, i);
        return c.links ? c.links() : [];
      }
      return [];
    }),
  );
  return Nw(
    s
      .flat(1)
      .filter(Cw)
      .filter((l) => l.rel === "stylesheet" || l.rel === "preload")
      .map((l) =>
        l.rel === "stylesheet"
          ? { ...l, rel: "prefetch", as: "style" }
          : { ...l, rel: "prefetch" },
      ),
  );
}
function sp(t, r, i, s, l, u) {
  let c = (p, m) => (i[m] ? p.route.id !== i[m].route.id : !0),
    h = (p, m) =>
      i[m].pathname !== p.pathname ||
      (i[m].route.path?.endsWith("*") && i[m].params["*"] !== p.params["*"]);
  return u === "assets"
    ? r.filter((p, m) => c(p, m) || h(p, m))
    : u === "data"
      ? r.filter((p, m) => {
          let y = s.routes[p.route.id];
          if (!y || !y.hasLoader) return !1;
          if (c(p, m) || h(p, m)) return !0;
          if (p.route.shouldRevalidate) {
            let x = p.route.shouldRevalidate({
              currentUrl: new URL(
                l.pathname + l.search + l.hash,
                window.origin,
              ),
              currentParams: i[0]?.params || {},
              nextUrl: new URL(t, window.origin),
              nextParams: p.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof x == "boolean") return x;
          }
          return !0;
        })
      : [];
}
function Ew(t, r, { includeHydrateFallback: i } = {}) {
  return Pw(
    t
      .map((s) => {
        let l = r.routes[s.route.id];
        if (!l) return [];
        let u = [l.module];
        return (
          l.clientActionModule && (u = u.concat(l.clientActionModule)),
          l.clientLoaderModule && (u = u.concat(l.clientLoaderModule)),
          i &&
            l.hydrateFallbackModule &&
            (u = u.concat(l.hydrateFallbackModule)),
          l.imports && (u = u.concat(l.imports)),
          u
        );
      })
      .flat(1),
  );
}
function Pw(t) {
  return [...new Set(t)];
}
function jw(t) {
  let r = {},
    i = Object.keys(t).sort();
  for (let s of i) r[s] = t[s];
  return r;
}
function Nw(t, r) {
  let i = new Set();
  return (
    new Set(r),
    t.reduce((s, l) => {
      let u = JSON.stringify(jw(l));
      return (i.has(u) || (i.add(u), s.push({ key: u, link: l })), s);
    }, [])
  );
}
function ng() {
  let t = b.useContext(wi);
  return (
    Ac(
      t,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    t
  );
}
function Rw() {
  let t = b.useContext(ja);
  return (
    Ac(
      t,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    t
  );
}
var Mc = b.createContext(void 0);
Mc.displayName = "FrameworkContext";
function rg() {
  let t = b.useContext(Mc);
  return (
    Ac(t, "You must render this element inside a <HydratedRouter> element"),
    t
  );
}
function Aw(t, r) {
  let i = b.useContext(Mc),
    [s, l] = b.useState(!1),
    [u, c] = b.useState(!1),
    {
      onFocus: h,
      onBlur: p,
      onMouseEnter: m,
      onMouseLeave: y,
      onTouchStart: x,
    } = r,
    S = b.useRef(null);
  (b.useEffect(() => {
    if ((t === "render" && c(!0), t === "viewport")) {
      let P = (I) => {
          I.forEach((D) => {
            c(D.isIntersecting);
          });
        },
        E = new IntersectionObserver(P, { threshold: 0.5 });
      return (
        S.current && E.observe(S.current),
        () => {
          E.disconnect();
        }
      );
    }
  }, [t]),
    b.useEffect(() => {
      if (s) {
        let P = setTimeout(() => {
          c(!0);
        }, 100);
        return () => {
          clearTimeout(P);
        };
      }
    }, [s]));
  let w = () => {
      l(!0);
    },
    R = () => {
      (l(!1), c(!1));
    };
  return i
    ? t !== "intent"
      ? [u, S, {}]
      : [
          u,
          S,
          {
            onFocus: vo(h, w),
            onBlur: vo(p, R),
            onMouseEnter: vo(m, w),
            onMouseLeave: vo(y, R),
            onTouchStart: vo(x, w),
          },
        ]
    : [!1, S, {}];
}
function vo(t, r) {
  return (i) => {
    (t && t(i), i.defaultPrevented || r(i));
  };
}
function Mw({ page: t, ...r }) {
  let { router: i } = ng(),
    s = b.useMemo(() => Um(i.routes, t, i.basename), [i.routes, t, i.basename]);
  return s ? b.createElement(Lw, { page: t, matches: s, ...r }) : null;
}
function Dw(t) {
  let { manifest: r, routeModules: i } = rg(),
    [s, l] = b.useState([]);
  return (
    b.useEffect(() => {
      let u = !1;
      return (
        Tw(t, r, i).then((c) => {
          u || l(c);
        }),
        () => {
          u = !0;
        }
      );
    }, [t, r, i]),
    s
  );
}
function Lw({ page: t, matches: r, ...i }) {
  let s = ur(),
    { future: l, manifest: u, routeModules: c } = rg(),
    { basename: h } = ng(),
    { loaderData: p, matches: m } = Rw(),
    y = b.useMemo(() => sp(t, r, m, u, s, "data"), [t, r, m, u, s]),
    x = b.useMemo(() => sp(t, r, m, u, s, "assets"), [t, r, m, u, s]),
    S = b.useMemo(() => {
      if (t === s.pathname + s.search + s.hash) return [];
      let P = new Set(),
        E = !1;
      if (
        (r.forEach((D) => {
          let V = u.routes[D.route.id];
          !V ||
            !V.hasLoader ||
            ((!y.some(($) => $.route.id === D.route.id) &&
              D.route.id in p &&
              c[D.route.id]?.shouldRevalidate) ||
            V.hasClientLoader
              ? (E = !0)
              : P.add(D.route.id));
        }),
        P.size === 0)
      )
        return [];
      let I = kw(t, h, l.unstable_trailingSlashAwareDataRequests, "data");
      return (
        E &&
          P.size > 0 &&
          I.searchParams.set(
            "_routes",
            r
              .filter((D) => P.has(D.route.id))
              .map((D) => D.route.id)
              .join(","),
          ),
        [I.pathname + I.search]
      );
    }, [h, l.unstable_trailingSlashAwareDataRequests, p, s, u, y, r, t, c]),
    w = b.useMemo(() => Ew(x, u), [x, u]),
    R = Dw(x);
  return b.createElement(
    b.Fragment,
    null,
    S.map((P) =>
      b.createElement("link", {
        key: P,
        rel: "prefetch",
        as: "fetch",
        href: P,
        ...i,
      }),
    ),
    w.map((P) =>
      b.createElement("link", { key: P, rel: "modulepreload", href: P, ...i }),
    ),
    R.map(({ key: P, link: E }) =>
      b.createElement("link", {
        key: P,
        nonce: i.nonce,
        ...E,
        crossOrigin: E.crossOrigin ?? i.crossOrigin,
      }),
    ),
  );
}
function Iw(...t) {
  return (r) => {
    t.forEach((i) => {
      typeof i == "function" ? i(r) : i != null && (i.current = r);
    });
  };
}
var Vw =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Vw && (window.__reactRouterVersion = "7.13.0");
} catch {}
function Ow({
  basename: t,
  children: r,
  unstable_useTransitions: i,
  window: s,
}) {
  let l = b.useRef();
  l.current == null && (l.current = m0({ window: s, v5Compat: !0 }));
  let u = l.current,
    [c, h] = b.useState({ action: u.action, location: u.location }),
    p = b.useCallback(
      (m) => {
        i === !1 ? h(m) : b.startTransition(() => h(m));
      },
      [i],
    );
  return (
    b.useLayoutEffect(() => u.listen(p), [u, p]),
    b.createElement(fw, {
      basename: t,
      children: r,
      location: c.location,
      navigationType: c.action,
      navigator: u,
      unstable_useTransitions: i,
    })
  );
}
var ig = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  $e = b.forwardRef(function (
    {
      onClick: r,
      discover: i = "render",
      prefetch: s = "none",
      relative: l,
      reloadDocument: u,
      replace: c,
      state: h,
      target: p,
      to: m,
      preventScrollReset: y,
      viewTransition: x,
      unstable_defaultShouldRevalidate: S,
      ...w
    },
    R,
  ) {
    let { basename: P, unstable_useTransitions: E } = b.useContext(Mt),
      I = typeof m == "string" && ig.test(m),
      D = Km(m, P);
    m = D.to;
    let V = X0(m, { relative: l }),
      [$, W, q] = Aw(s, w),
      le = Bw(m, {
        replace: c,
        state: h,
        target: p,
        preventScrollReset: y,
        relative: l,
        viewTransition: x,
        unstable_defaultShouldRevalidate: S,
        unstable_useTransitions: E,
      });
    function _(pe) {
      (r && r(pe), pe.defaultPrevented || le(pe));
    }
    let ie = b.createElement("a", {
      ...w,
      ...q,
      href: D.absoluteURL || V,
      onClick: D.isExternal || u ? r : _,
      ref: Iw(R, W),
      target: p,
      "data-discover": !I && i === "render" ? "true" : void 0,
    });
    return $ && !I
      ? b.createElement(b.Fragment, null, ie, b.createElement(Mw, { page: V }))
      : ie;
  });
$e.displayName = "Link";
var _w = b.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: i = !1,
    className: s = "",
    end: l = !1,
    style: u,
    to: c,
    viewTransition: h,
    children: p,
    ...m
  },
  y,
) {
  let x = Vo(c, { relative: m.relative }),
    S = ur(),
    w = b.useContext(ja),
    { navigator: R, basename: P } = b.useContext(Mt),
    E = w != null && Kw(x) && h === !0,
    I = R.encodeLocation ? R.encodeLocation(x).pathname : x.pathname,
    D = S.pathname,
    V =
      w && w.navigation && w.navigation.location
        ? w.navigation.location.pathname
        : null;
  (i ||
    ((D = D.toLowerCase()),
    (V = V ? V.toLowerCase() : null),
    (I = I.toLowerCase())),
    V && P && (V = Dn(V, P) || V));
  const $ = I !== "/" && I.endsWith("/") ? I.length - 1 : I.length;
  let W = D === I || (!l && D.startsWith(I) && D.charAt($) === "/"),
    q =
      V != null &&
      (V === I || (!l && V.startsWith(I) && V.charAt(I.length) === "/")),
    le = { isActive: W, isPending: q, isTransitioning: E },
    _ = W ? r : void 0,
    ie;
  typeof s == "function"
    ? (ie = s(le))
    : (ie = [
        s,
        W ? "active" : null,
        q ? "pending" : null,
        E ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let pe = typeof u == "function" ? u(le) : u;
  return b.createElement(
    $e,
    {
      ...m,
      "aria-current": _,
      className: ie,
      ref: y,
      style: pe,
      to: c,
      viewTransition: h,
    },
    typeof p == "function" ? p(le) : p,
  );
});
_w.displayName = "NavLink";
var Fw = b.forwardRef(
  (
    {
      discover: t = "render",
      fetcherKey: r,
      navigate: i,
      reloadDocument: s,
      replace: l,
      state: u,
      method: c = da,
      action: h,
      onSubmit: p,
      relative: m,
      preventScrollReset: y,
      viewTransition: x,
      unstable_defaultShouldRevalidate: S,
      ...w
    },
    R,
  ) => {
    let { unstable_useTransitions: P } = b.useContext(Mt),
      E = $w(),
      I = Hw(h, { relative: m }),
      D = c.toLowerCase() === "get" ? "get" : "post",
      V = typeof h == "string" && ig.test(h),
      $ = (W) => {
        if ((p && p(W), W.defaultPrevented)) return;
        W.preventDefault();
        let q = W.nativeEvent.submitter,
          le = q?.getAttribute("formmethod") || c,
          _ = () =>
            E(q || W.currentTarget, {
              fetcherKey: r,
              method: le,
              navigate: i,
              replace: l,
              state: u,
              relative: m,
              preventScrollReset: y,
              viewTransition: x,
              unstable_defaultShouldRevalidate: S,
            });
        P && i !== !1 ? b.startTransition(() => _()) : _();
      };
    return b.createElement("form", {
      ref: R,
      method: D,
      action: I,
      onSubmit: s ? p : $,
      ...w,
      "data-discover": !V && t === "render" ? "true" : void 0,
    });
  },
);
Fw.displayName = "Form";
function zw(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function og(t) {
  let r = b.useContext(wi);
  return (Oe(r, zw(t)), r);
}
function Bw(
  t,
  {
    target: r,
    replace: i,
    state: s,
    preventScrollReset: l,
    relative: u,
    viewTransition: c,
    unstable_defaultShouldRevalidate: h,
    unstable_useTransitions: p,
  } = {},
) {
  let m = Zm(),
    y = ur(),
    x = Vo(t, { relative: u });
  return b.useCallback(
    (S) => {
      if (vw(S, r)) {
        S.preventDefault();
        let w = i !== void 0 ? i : No(y) === No(x),
          R = () =>
            m(t, {
              replace: w,
              state: s,
              preventScrollReset: l,
              relative: u,
              viewTransition: c,
              unstable_defaultShouldRevalidate: h,
            });
        p ? b.startTransition(() => R()) : R();
      }
    },
    [y, m, x, i, s, r, t, l, u, c, h, p],
  );
}
var Uw = 0,
  Ww = () => `__${String(++Uw)}__`;
function $w() {
  let { router: t } = og("useSubmit"),
    { basename: r } = b.useContext(Mt),
    i = aw(),
    s = t.fetch,
    l = t.navigate;
  return b.useCallback(
    async (u, c = {}) => {
      let { action: h, method: p, encType: m, formData: y, body: x } = Sw(u, r);
      if (c.navigate === !1) {
        let S = c.fetcherKey || Ww();
        await s(S, i, c.action || h, {
          unstable_defaultShouldRevalidate: c.unstable_defaultShouldRevalidate,
          preventScrollReset: c.preventScrollReset,
          formData: y,
          body: x,
          formMethod: c.method || p,
          formEncType: c.encType || m,
          flushSync: c.flushSync,
        });
      } else
        await l(c.action || h, {
          unstable_defaultShouldRevalidate: c.unstable_defaultShouldRevalidate,
          preventScrollReset: c.preventScrollReset,
          formData: y,
          body: x,
          formMethod: c.method || p,
          formEncType: c.encType || m,
          replace: c.replace,
          state: c.state,
          fromRouteId: i,
          flushSync: c.flushSync,
          viewTransition: c.viewTransition,
        });
    },
    [s, l, r, i],
  );
}
function Hw(t, { relative: r } = {}) {
  let { basename: i } = b.useContext(Mt),
    s = b.useContext(an);
  Oe(s, "useFormAction must be used inside a RouteContext");
  let [l] = s.matches.slice(-1),
    u = { ...Vo(t || ".", { relative: r }) },
    c = ur();
  if (t == null) {
    u.search = c.search;
    let h = new URLSearchParams(u.search),
      p = h.getAll("index");
    if (p.some((y) => y === "")) {
      (h.delete("index"),
        p.filter((x) => x).forEach((x) => h.append("index", x)));
      let y = h.toString();
      u.search = y ? `?${y}` : "";
    }
  }
  return (
    (!t || t === ".") &&
      l.route.index &&
      (u.search = u.search ? u.search.replace(/^\?/, "?index&") : "?index"),
    i !== "/" && (u.pathname = u.pathname === "/" ? i : An([i, u.pathname])),
    No(u)
  );
}
function Kw(t, { relative: r } = {}) {
  let i = b.useContext(Ym);
  Oe(
    i != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: s } = og("useViewTransitionState"),
    l = Vo(t, { relative: r });
  if (!i.isTransitioning) return !1;
  let u = Dn(i.currentLocation.pathname, s) || i.currentLocation.pathname,
    c = Dn(i.nextLocation.pathname, s) || i.nextLocation.pathname;
  return xa(l.pathname, c) != null || xa(l.pathname, u) != null;
}
var Gw = Bm();
const Yw = xi(Gw),
  Dc = b.createContext({});
function Lc(t) {
  const r = b.useRef(null);
  return (r.current === null && (r.current = t()), r.current);
}
const sg = typeof window < "u",
  ag = sg ? b.useLayoutEffect : b.useEffect,
  Ra = b.createContext(null);
function Ic(t, r) {
  t.indexOf(r) === -1 && t.push(r);
}
function Vc(t, r) {
  const i = t.indexOf(r);
  i > -1 && t.splice(i, 1);
}
const wn = (t, r, i) => (i > r ? r : i < t ? t : i);
let Oc = () => {};
const Ln = {},
  lg = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
function ug(t) {
  return typeof t == "object" && t !== null;
}
const cg = (t) => /^0[^.\s]+$/u.test(t);
function _c(t) {
  let r;
  return () => (r === void 0 && (r = t()), r);
}
const Wt = (t) => t,
  Xw = (t, r) => (i) => r(t(i)),
  Oo = (...t) => t.reduce(Xw),
  Ro = (t, r, i) => {
    const s = r - t;
    return s === 0 ? 1 : (i - t) / s;
  };
class Fc {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return (Ic(this.subscriptions, r), () => Vc(this.subscriptions, r));
  }
  notify(r, i, s) {
    const l = this.subscriptions.length;
    if (l)
      if (l === 1) this.subscriptions[0](r, i, s);
      else
        for (let u = 0; u < l; u++) {
          const c = this.subscriptions[u];
          c && c(r, i, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Mn = (t) => t * 1e3,
  Ut = (t) => t / 1e3;
function dg(t, r) {
  return r ? t * (1e3 / r) : 0;
}
const fg = (t, r, i) =>
    (((1 - 3 * i + 3 * r) * t + (3 * i - 6 * r)) * t + 3 * r) * t,
  qw = 1e-7,
  Qw = 12;
function Zw(t, r, i, s, l) {
  let u,
    c,
    h = 0;
  do ((c = r + (i - r) / 2), (u = fg(c, s, l) - t), u > 0 ? (i = c) : (r = c));
  while (Math.abs(u) > qw && ++h < Qw);
  return c;
}
function _o(t, r, i, s) {
  if (t === r && i === s) return Wt;
  const l = (u) => Zw(u, 0, 1, t, i);
  return (u) => (u === 0 || u === 1 ? u : fg(l(u), r, s));
}
const hg = (t) => (r) => (r <= 0.5 ? t(2 * r) / 2 : (2 - t(2 * (1 - r))) / 2),
  pg = (t) => (r) => 1 - t(1 - r),
  mg = _o(0.33, 1.53, 0.69, 0.99),
  zc = pg(mg),
  gg = hg(zc),
  yg = (t) =>
    (t *= 2) < 1 ? 0.5 * zc(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
  Bc = (t) => 1 - Math.sin(Math.acos(t)),
  vg = pg(Bc),
  xg = hg(Bc),
  Jw = _o(0.42, 0, 1, 1),
  e1 = _o(0, 0, 0.58, 1),
  wg = _o(0.42, 0, 0.58, 1),
  t1 = (t) => Array.isArray(t) && typeof t[0] != "number",
  Sg = (t) => Array.isArray(t) && typeof t[0] == "number",
  n1 = {
    linear: Wt,
    easeIn: Jw,
    easeInOut: wg,
    easeOut: e1,
    circIn: Bc,
    circInOut: xg,
    circOut: vg,
    backIn: zc,
    backInOut: gg,
    backOut: mg,
    anticipate: yg,
  },
  r1 = (t) => typeof t == "string",
  ap = (t) => {
    if (Sg(t)) {
      Oc(t.length === 4);
      const [r, i, s, l] = t;
      return _o(r, i, s, l);
    } else if (r1(t)) return n1[t];
    return t;
  },
  ra = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function i1(t, r) {
  let i = new Set(),
    s = new Set(),
    l = !1,
    u = !1;
  const c = new WeakSet();
  let h = { delta: 0, timestamp: 0, isProcessing: !1 };
  function p(y) {
    (c.has(y) && (m.schedule(y), t()), y(h));
  }
  const m = {
    schedule: (y, x = !1, S = !1) => {
      const R = S && l ? i : s;
      return (x && c.add(y), R.has(y) || R.add(y), y);
    },
    cancel: (y) => {
      (s.delete(y), c.delete(y));
    },
    process: (y) => {
      if (((h = y), l)) {
        u = !0;
        return;
      }
      ((l = !0),
        ([i, s] = [s, i]),
        i.forEach(p),
        i.clear(),
        (l = !1),
        u && ((u = !1), m.process(y)));
    },
  };
  return m;
}
const o1 = 40;
function kg(t, r) {
  let i = !1,
    s = !0;
  const l = { delta: 0, timestamp: 0, isProcessing: !1 },
    u = () => (i = !0),
    c = ra.reduce((V, $) => ((V[$] = i1(u)), V), {}),
    {
      setup: h,
      read: p,
      resolveKeyframes: m,
      preUpdate: y,
      update: x,
      preRender: S,
      render: w,
      postRender: R,
    } = c,
    P = () => {
      const V = Ln.useManualTiming ? l.timestamp : performance.now();
      ((i = !1),
        Ln.useManualTiming ||
          (l.delta = s ? 1e3 / 60 : Math.max(Math.min(V - l.timestamp, o1), 1)),
        (l.timestamp = V),
        (l.isProcessing = !0),
        h.process(l),
        p.process(l),
        m.process(l),
        y.process(l),
        x.process(l),
        S.process(l),
        w.process(l),
        R.process(l),
        (l.isProcessing = !1),
        i && r && ((s = !1), t(P)));
    },
    E = () => {
      ((i = !0), (s = !0), l.isProcessing || t(P));
    };
  return {
    schedule: ra.reduce((V, $) => {
      const W = c[$];
      return (
        (V[$] = (q, le = !1, _ = !1) => (i || E(), W.schedule(q, le, _))),
        V
      );
    }, {}),
    cancel: (V) => {
      for (let $ = 0; $ < ra.length; $++) c[ra[$]].cancel(V);
    },
    state: l,
    steps: c,
  };
}
const {
  schedule: Ie,
  cancel: or,
  state: ot,
  steps: bu,
} = kg(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Wt, !0);
let ha;
function s1() {
  ha = void 0;
}
const gt = {
    now: () => (
      ha === void 0 &&
        gt.set(
          ot.isProcessing || Ln.useManualTiming
            ? ot.timestamp
            : performance.now(),
        ),
      ha
    ),
    set: (t) => {
      ((ha = t), queueMicrotask(s1));
    },
  },
  bg = (t) => (r) => typeof r == "string" && r.startsWith(t),
  Cg = bg("--"),
  a1 = bg("var(--"),
  Uc = (t) => (a1(t) ? l1.test(t.split("/*")[0].trim()) : !1),
  l1 =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function lp(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const ki = {
    test: (t) => typeof t == "number",
    parse: parseFloat,
    transform: (t) => t,
  },
  Ao = { ...ki, transform: (t) => wn(0, 1, t) },
  ia = { ...ki, default: 1 },
  To = (t) => Math.round(t * 1e5) / 1e5,
  Wc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function u1(t) {
  return t == null;
}
const c1 =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  $c = (t, r) => (i) =>
    !!(
      (typeof i == "string" && c1.test(i) && i.startsWith(t)) ||
      (r && !u1(i) && Object.prototype.hasOwnProperty.call(i, r))
    ),
  Tg = (t, r, i) => (s) => {
    if (typeof s != "string") return s;
    const [l, u, c, h] = s.match(Wc);
    return {
      [t]: parseFloat(l),
      [r]: parseFloat(u),
      [i]: parseFloat(c),
      alpha: h !== void 0 ? parseFloat(h) : 1,
    };
  },
  d1 = (t) => wn(0, 255, t),
  Cu = { ...ki, transform: (t) => Math.round(d1(t)) },
  Rr = {
    test: $c("rgb", "red"),
    parse: Tg("red", "green", "blue"),
    transform: ({ red: t, green: r, blue: i, alpha: s = 1 }) =>
      "rgba(" +
      Cu.transform(t) +
      ", " +
      Cu.transform(r) +
      ", " +
      Cu.transform(i) +
      ", " +
      To(Ao.transform(s)) +
      ")",
  };
function f1(t) {
  let r = "",
    i = "",
    s = "",
    l = "";
  return (
    t.length > 5
      ? ((r = t.substring(1, 3)),
        (i = t.substring(3, 5)),
        (s = t.substring(5, 7)),
        (l = t.substring(7, 9)))
      : ((r = t.substring(1, 2)),
        (i = t.substring(2, 3)),
        (s = t.substring(3, 4)),
        (l = t.substring(4, 5)),
        (r += r),
        (i += i),
        (s += s),
        (l += l)),
    {
      red: parseInt(r, 16),
      green: parseInt(i, 16),
      blue: parseInt(s, 16),
      alpha: l ? parseInt(l, 16) / 255 : 1,
    }
  );
}
const Xu = { test: $c("#"), parse: f1, transform: Rr.transform },
  Fo = (t) => ({
    test: (r) =>
      typeof r == "string" && r.endsWith(t) && r.split(" ").length === 1,
    parse: parseFloat,
    transform: (r) => `${r}${t}`,
  }),
  rr = Fo("deg"),
  xn = Fo("%"),
  re = Fo("px"),
  h1 = Fo("vh"),
  p1 = Fo("vw"),
  up = {
    ...xn,
    parse: (t) => xn.parse(t) / 100,
    transform: (t) => xn.transform(t * 100),
  },
  di = {
    test: $c("hsl", "hue"),
    parse: Tg("hue", "saturation", "lightness"),
    transform: ({ hue: t, saturation: r, lightness: i, alpha: s = 1 }) =>
      "hsla(" +
      Math.round(t) +
      ", " +
      xn.transform(To(r)) +
      ", " +
      xn.transform(To(i)) +
      ", " +
      To(Ao.transform(s)) +
      ")",
  },
  Ye = {
    test: (t) => Rr.test(t) || Xu.test(t) || di.test(t),
    parse: (t) =>
      Rr.test(t) ? Rr.parse(t) : di.test(t) ? di.parse(t) : Xu.parse(t),
    transform: (t) =>
      typeof t == "string"
        ? t
        : t.hasOwnProperty("red")
          ? Rr.transform(t)
          : di.transform(t),
    getAnimatableNone: (t) => {
      const r = Ye.parse(t);
      return ((r.alpha = 0), Ye.transform(r));
    },
  },
  m1 =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function g1(t) {
  return (
    isNaN(t) &&
    typeof t == "string" &&
    (t.match(Wc)?.length || 0) + (t.match(m1)?.length || 0) > 0
  );
}
const Eg = "number",
  Pg = "color",
  y1 = "var",
  v1 = "var(",
  cp = "${}",
  x1 =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Mo(t) {
  const r = t.toString(),
    i = [],
    s = { color: [], number: [], var: [] },
    l = [];
  let u = 0;
  const h = r
    .replace(
      x1,
      (p) => (
        Ye.test(p)
          ? (s.color.push(u), l.push(Pg), i.push(Ye.parse(p)))
          : p.startsWith(v1)
            ? (s.var.push(u), l.push(y1), i.push(p))
            : (s.number.push(u), l.push(Eg), i.push(parseFloat(p))),
        ++u,
        cp
      ),
    )
    .split(cp);
  return { values: i, split: h, indexes: s, types: l };
}
function jg(t) {
  return Mo(t).values;
}
function Ng(t) {
  const { split: r, types: i } = Mo(t),
    s = r.length;
  return (l) => {
    let u = "";
    for (let c = 0; c < s; c++)
      if (((u += r[c]), l[c] !== void 0)) {
        const h = i[c];
        h === Eg
          ? (u += To(l[c]))
          : h === Pg
            ? (u += Ye.transform(l[c]))
            : (u += l[c]);
      }
    return u;
  };
}
const w1 = (t) =>
  typeof t == "number" ? 0 : Ye.test(t) ? Ye.getAnimatableNone(t) : t;
function S1(t) {
  const r = jg(t);
  return Ng(t)(r.map(w1));
}
const sr = {
  test: g1,
  parse: jg,
  createTransformer: Ng,
  getAnimatableNone: S1,
};
function Tu(t, r, i) {
  return (
    i < 0 && (i += 1),
    i > 1 && (i -= 1),
    i < 1 / 6
      ? t + (r - t) * 6 * i
      : i < 1 / 2
        ? r
        : i < 2 / 3
          ? t + (r - t) * (2 / 3 - i) * 6
          : t
  );
}
function k1({ hue: t, saturation: r, lightness: i, alpha: s }) {
  ((t /= 360), (r /= 100), (i /= 100));
  let l = 0,
    u = 0,
    c = 0;
  if (!r) l = u = c = i;
  else {
    const h = i < 0.5 ? i * (1 + r) : i + r - i * r,
      p = 2 * i - h;
    ((l = Tu(p, h, t + 1 / 3)), (u = Tu(p, h, t)), (c = Tu(p, h, t - 1 / 3)));
  }
  return {
    red: Math.round(l * 255),
    green: Math.round(u * 255),
    blue: Math.round(c * 255),
    alpha: s,
  };
}
function wa(t, r) {
  return (i) => (i > 0 ? r : t);
}
const Be = (t, r, i) => t + (r - t) * i,
  Eu = (t, r, i) => {
    const s = t * t,
      l = i * (r * r - s) + s;
    return l < 0 ? 0 : Math.sqrt(l);
  },
  b1 = [Xu, Rr, di],
  C1 = (t) => b1.find((r) => r.test(t));
function dp(t) {
  const r = C1(t);
  if (!r) return !1;
  let i = r.parse(t);
  return (r === di && (i = k1(i)), i);
}
const fp = (t, r) => {
    const i = dp(t),
      s = dp(r);
    if (!i || !s) return wa(t, r);
    const l = { ...i };
    return (u) => (
      (l.red = Eu(i.red, s.red, u)),
      (l.green = Eu(i.green, s.green, u)),
      (l.blue = Eu(i.blue, s.blue, u)),
      (l.alpha = Be(i.alpha, s.alpha, u)),
      Rr.transform(l)
    );
  },
  qu = new Set(["none", "hidden"]);
function T1(t, r) {
  return qu.has(t) ? (i) => (i <= 0 ? t : r) : (i) => (i >= 1 ? r : t);
}
function E1(t, r) {
  return (i) => Be(t, r, i);
}
function Hc(t) {
  return typeof t == "number"
    ? E1
    : typeof t == "string"
      ? Uc(t)
        ? wa
        : Ye.test(t)
          ? fp
          : N1
      : Array.isArray(t)
        ? Rg
        : typeof t == "object"
          ? Ye.test(t)
            ? fp
            : P1
          : wa;
}
function Rg(t, r) {
  const i = [...t],
    s = i.length,
    l = t.map((u, c) => Hc(u)(u, r[c]));
  return (u) => {
    for (let c = 0; c < s; c++) i[c] = l[c](u);
    return i;
  };
}
function P1(t, r) {
  const i = { ...t, ...r },
    s = {};
  for (const l in i)
    t[l] !== void 0 && r[l] !== void 0 && (s[l] = Hc(t[l])(t[l], r[l]));
  return (l) => {
    for (const u in s) i[u] = s[u](l);
    return i;
  };
}
function j1(t, r) {
  const i = [],
    s = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < r.values.length; l++) {
    const u = r.types[l],
      c = t.indexes[u][s[u]],
      h = t.values[c] ?? 0;
    ((i[l] = h), s[u]++);
  }
  return i;
}
const N1 = (t, r) => {
  const i = sr.createTransformer(r),
    s = Mo(t),
    l = Mo(r);
  return s.indexes.var.length === l.indexes.var.length &&
    s.indexes.color.length === l.indexes.color.length &&
    s.indexes.number.length >= l.indexes.number.length
    ? (qu.has(t) && !l.values.length) || (qu.has(r) && !s.values.length)
      ? T1(t, r)
      : Oo(Rg(j1(s, l), l.values), i)
    : wa(t, r);
};
function Ag(t, r, i) {
  return typeof t == "number" && typeof r == "number" && typeof i == "number"
    ? Be(t, r, i)
    : Hc(t)(t, r);
}
const R1 = (t) => {
    const r = ({ timestamp: i }) => t(i);
    return {
      start: (i = !0) => Ie.update(r, i),
      stop: () => or(r),
      now: () => (ot.isProcessing ? ot.timestamp : gt.now()),
    };
  },
  Mg = (t, r, i = 10) => {
    let s = "";
    const l = Math.max(Math.round(r / i), 2);
    for (let u = 0; u < l; u++)
      s += Math.round(t(u / (l - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${s.substring(0, s.length - 2)})`;
  },
  Sa = 2e4;
function Kc(t) {
  let r = 0;
  const i = 50;
  let s = t.next(r);
  for (; !s.done && r < Sa; ) ((r += i), (s = t.next(r)));
  return r >= Sa ? 1 / 0 : r;
}
function A1(t, r = 100, i) {
  const s = i({ ...t, keyframes: [0, r] }),
    l = Math.min(Kc(s), Sa);
  return {
    type: "keyframes",
    ease: (u) => s.next(l * u).value / r,
    duration: Ut(l),
  };
}
const M1 = 5;
function Dg(t, r, i) {
  const s = Math.max(r - M1, 0);
  return dg(i - t(s), r - s);
}
const We = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Pu = 0.001;
function D1({
  duration: t = We.duration,
  bounce: r = We.bounce,
  velocity: i = We.velocity,
  mass: s = We.mass,
}) {
  let l,
    u,
    c = 1 - r;
  ((c = wn(We.minDamping, We.maxDamping, c)),
    (t = wn(We.minDuration, We.maxDuration, Ut(t))),
    c < 1
      ? ((l = (m) => {
          const y = m * c,
            x = y * t,
            S = y - i,
            w = Qu(m, c),
            R = Math.exp(-x);
          return Pu - (S / w) * R;
        }),
        (u = (m) => {
          const x = m * c * t,
            S = x * i + i,
            w = Math.pow(c, 2) * Math.pow(m, 2) * t,
            R = Math.exp(-x),
            P = Qu(Math.pow(m, 2), c);
          return ((-l(m) + Pu > 0 ? -1 : 1) * ((S - w) * R)) / P;
        }))
      : ((l = (m) => {
          const y = Math.exp(-m * t),
            x = (m - i) * t + 1;
          return -Pu + y * x;
        }),
        (u = (m) => {
          const y = Math.exp(-m * t),
            x = (i - m) * (t * t);
          return y * x;
        })));
  const h = 5 / t,
    p = I1(l, u, h);
  if (((t = Mn(t)), isNaN(p)))
    return { stiffness: We.stiffness, damping: We.damping, duration: t };
  {
    const m = Math.pow(p, 2) * s;
    return { stiffness: m, damping: c * 2 * Math.sqrt(s * m), duration: t };
  }
}
const L1 = 12;
function I1(t, r, i) {
  let s = i;
  for (let l = 1; l < L1; l++) s = s - t(s) / r(s);
  return s;
}
function Qu(t, r) {
  return t * Math.sqrt(1 - r * r);
}
const V1 = ["duration", "bounce"],
  O1 = ["stiffness", "damping", "mass"];
function hp(t, r) {
  return r.some((i) => t[i] !== void 0);
}
function _1(t) {
  let r = {
    velocity: We.velocity,
    stiffness: We.stiffness,
    damping: We.damping,
    mass: We.mass,
    isResolvedFromDuration: !1,
    ...t,
  };
  if (!hp(t, O1) && hp(t, V1))
    if (t.visualDuration) {
      const i = t.visualDuration,
        s = (2 * Math.PI) / (i * 1.2),
        l = s * s,
        u = 2 * wn(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(l);
      r = { ...r, mass: We.mass, stiffness: l, damping: u };
    } else {
      const i = D1(t);
      ((r = { ...r, ...i, mass: We.mass }), (r.isResolvedFromDuration = !0));
    }
  return r;
}
function ka(t = We.visualDuration, r = We.bounce) {
  const i =
    typeof t != "object"
      ? { visualDuration: t, keyframes: [0, 1], bounce: r }
      : t;
  let { restSpeed: s, restDelta: l } = i;
  const u = i.keyframes[0],
    c = i.keyframes[i.keyframes.length - 1],
    h = { done: !1, value: u },
    {
      stiffness: p,
      damping: m,
      mass: y,
      duration: x,
      velocity: S,
      isResolvedFromDuration: w,
    } = _1({ ...i, velocity: -Ut(i.velocity || 0) }),
    R = S || 0,
    P = m / (2 * Math.sqrt(p * y)),
    E = c - u,
    I = Ut(Math.sqrt(p / y)),
    D = Math.abs(E) < 5;
  (s || (s = D ? We.restSpeed.granular : We.restSpeed.default),
    l || (l = D ? We.restDelta.granular : We.restDelta.default));
  let V;
  if (P < 1) {
    const W = Qu(I, P);
    V = (q) => {
      const le = Math.exp(-P * I * q);
      return (
        c - le * (((R + P * I * E) / W) * Math.sin(W * q) + E * Math.cos(W * q))
      );
    };
  } else if (P === 1) V = (W) => c - Math.exp(-I * W) * (E + (R + I * E) * W);
  else {
    const W = I * Math.sqrt(P * P - 1);
    V = (q) => {
      const le = Math.exp(-P * I * q),
        _ = Math.min(W * q, 300);
      return (
        c - (le * ((R + P * I * E) * Math.sinh(_) + W * E * Math.cosh(_))) / W
      );
    };
  }
  const $ = {
    calculatedDuration: (w && x) || null,
    next: (W) => {
      const q = V(W);
      if (w) h.done = W >= x;
      else {
        let le = W === 0 ? R : 0;
        P < 1 && (le = W === 0 ? Mn(R) : Dg(V, W, q));
        const _ = Math.abs(le) <= s,
          ie = Math.abs(c - q) <= l;
        h.done = _ && ie;
      }
      return ((h.value = h.done ? c : q), h);
    },
    toString: () => {
      const W = Math.min(Kc($), Sa),
        q = Mg((le) => $.next(W * le).value, W, 30);
      return W + "ms " + q;
    },
    toTransition: () => {},
  };
  return $;
}
ka.applyToOptions = (t) => {
  const r = A1(t, 100, ka);
  return (
    (t.ease = r.ease),
    (t.duration = Mn(r.duration)),
    (t.type = "keyframes"),
    t
  );
};
function Zu({
  keyframes: t,
  velocity: r = 0,
  power: i = 0.8,
  timeConstant: s = 325,
  bounceDamping: l = 10,
  bounceStiffness: u = 500,
  modifyTarget: c,
  min: h,
  max: p,
  restDelta: m = 0.5,
  restSpeed: y,
}) {
  const x = t[0],
    S = { done: !1, value: x },
    w = (_) => (h !== void 0 && _ < h) || (p !== void 0 && _ > p),
    R = (_) =>
      h === void 0
        ? p
        : p === void 0 || Math.abs(h - _) < Math.abs(p - _)
          ? h
          : p;
  let P = i * r;
  const E = x + P,
    I = c === void 0 ? E : c(E);
  I !== E && (P = I - x);
  const D = (_) => -P * Math.exp(-_ / s),
    V = (_) => I + D(_),
    $ = (_) => {
      const ie = D(_),
        pe = V(_);
      ((S.done = Math.abs(ie) <= m), (S.value = S.done ? I : pe));
    };
  let W, q;
  const le = (_) => {
    w(S.value) &&
      ((W = _),
      (q = ka({
        keyframes: [S.value, R(S.value)],
        velocity: Dg(V, _, S.value),
        damping: l,
        stiffness: u,
        restDelta: m,
        restSpeed: y,
      })));
  };
  return (
    le(0),
    {
      calculatedDuration: null,
      next: (_) => {
        let ie = !1;
        return (
          !q && W === void 0 && ((ie = !0), $(_), le(_)),
          W !== void 0 && _ >= W ? q.next(_ - W) : (!ie && $(_), S)
        );
      },
    }
  );
}
function F1(t, r, i) {
  const s = [],
    l = i || Ln.mix || Ag,
    u = t.length - 1;
  for (let c = 0; c < u; c++) {
    let h = l(t[c], t[c + 1]);
    if (r) {
      const p = Array.isArray(r) ? r[c] || Wt : r;
      h = Oo(p, h);
    }
    s.push(h);
  }
  return s;
}
function z1(t, r, { clamp: i = !0, ease: s, mixer: l } = {}) {
  const u = t.length;
  if ((Oc(u === r.length), u === 1)) return () => r[0];
  if (u === 2 && r[0] === r[1]) return () => r[1];
  const c = t[0] === t[1];
  t[0] > t[u - 1] && ((t = [...t].reverse()), (r = [...r].reverse()));
  const h = F1(r, s, l),
    p = h.length,
    m = (y) => {
      if (c && y < t[0]) return r[0];
      let x = 0;
      if (p > 1) for (; x < t.length - 2 && !(y < t[x + 1]); x++);
      const S = Ro(t[x], t[x + 1], y);
      return h[x](S);
    };
  return i ? (y) => m(wn(t[0], t[u - 1], y)) : m;
}
function B1(t, r) {
  const i = t[t.length - 1];
  for (let s = 1; s <= r; s++) {
    const l = Ro(0, r, s);
    t.push(Be(i, 1, l));
  }
}
function U1(t) {
  const r = [0];
  return (B1(r, t.length - 1), r);
}
function W1(t, r) {
  return t.map((i) => i * r);
}
function $1(t, r) {
  return t.map(() => r || wg).splice(0, t.length - 1);
}
function Eo({
  duration: t = 300,
  keyframes: r,
  times: i,
  ease: s = "easeInOut",
}) {
  const l = t1(s) ? s.map(ap) : ap(s),
    u = { done: !1, value: r[0] },
    c = W1(i && i.length === r.length ? i : U1(r), t),
    h = z1(c, r, { ease: Array.isArray(l) ? l : $1(r, l) });
  return {
    calculatedDuration: t,
    next: (p) => ((u.value = h(p)), (u.done = p >= t), u),
  };
}
const H1 = (t) => t !== null;
function Gc(t, { repeat: r, repeatType: i = "loop" }, s, l = 1) {
  const u = t.filter(H1),
    h = l < 0 || (r && i !== "loop" && r % 2 === 1) ? 0 : u.length - 1;
  return !h || s === void 0 ? u[h] : s;
}
const K1 = { decay: Zu, inertia: Zu, tween: Eo, keyframes: Eo, spring: ka };
function Lg(t) {
  typeof t.type == "string" && (t.type = K1[t.type]);
}
class Yc {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((r) => {
      this.resolve = r;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(r, i) {
    return this.finished.then(r, i);
  }
}
const G1 = (t) => t / 100;
class Xc extends Yc {
  constructor(r) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: i } = this.options;
        (i && i.updatedAt !== gt.now() && this.tick(gt.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.()));
      }),
      (this.options = r),
      this.initAnimation(),
      this.play(),
      r.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: r } = this;
    Lg(r);
    const {
      type: i = Eo,
      repeat: s = 0,
      repeatDelay: l = 0,
      repeatType: u,
      velocity: c = 0,
    } = r;
    let { keyframes: h } = r;
    const p = i || Eo;
    p !== Eo &&
      typeof h[0] != "number" &&
      ((this.mixKeyframes = Oo(G1, Ag(h[0], h[1]))), (h = [0, 100]));
    const m = p({ ...r, keyframes: h });
    (u === "mirror" &&
      (this.mirroredGenerator = p({
        ...r,
        keyframes: [...h].reverse(),
        velocity: -c,
      })),
      m.calculatedDuration === null && (m.calculatedDuration = Kc(m)));
    const { calculatedDuration: y } = m;
    ((this.calculatedDuration = y),
      (this.resolvedDuration = y + l),
      (this.totalDuration = this.resolvedDuration * (s + 1) - l),
      (this.generator = m));
  }
  updateTime(r) {
    const i = Math.round(r - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = i);
  }
  tick(r, i = !1) {
    const {
      generator: s,
      totalDuration: l,
      mixKeyframes: u,
      mirroredGenerator: c,
      resolvedDuration: h,
      calculatedDuration: p,
    } = this;
    if (this.startTime === null) return s.next(0);
    const {
      delay: m = 0,
      keyframes: y,
      repeat: x,
      repeatType: S,
      repeatDelay: w,
      type: R,
      onUpdate: P,
      finalKeyframe: E,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, r))
      : this.speed < 0 &&
        (this.startTime = Math.min(r - l / this.speed, this.startTime)),
      i ? (this.currentTime = r) : this.updateTime(r));
    const I = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1),
      D = this.playbackSpeed >= 0 ? I < 0 : I > l;
    ((this.currentTime = Math.max(I, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = l));
    let V = this.currentTime,
      $ = s;
    if (x) {
      const _ = Math.min(this.currentTime, l) / h;
      let ie = Math.floor(_),
        pe = _ % 1;
      (!pe && _ >= 1 && (pe = 1),
        pe === 1 && ie--,
        (ie = Math.min(ie, x + 1)),
        ie % 2 &&
          (S === "reverse"
            ? ((pe = 1 - pe), w && (pe -= w / h))
            : S === "mirror" && ($ = c)),
        (V = wn(0, 1, pe) * h));
    }
    const W = D ? { done: !1, value: y[0] } : $.next(V);
    u && (W.value = u(W.value));
    let { done: q } = W;
    !D &&
      p !== null &&
      (q =
        this.playbackSpeed >= 0
          ? this.currentTime >= l
          : this.currentTime <= 0);
    const le =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && q));
    return (
      le && R !== Zu && (W.value = Gc(y, this.options, E, this.speed)),
      P && P(W.value),
      le && this.finish(),
      W
    );
  }
  then(r, i) {
    return this.finished.then(r, i);
  }
  get duration() {
    return Ut(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + Ut(r);
  }
  get time() {
    return Ut(this.currentTime);
  }
  set time(r) {
    ((r = Mn(r)),
      (this.currentTime = r),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = r)
        : this.driver &&
          (this.startTime = this.driver.now() - r / this.playbackSpeed),
      this.driver?.start(!1));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    this.updateTime(gt.now());
    const i = this.playbackSpeed !== r;
    ((this.playbackSpeed = r), i && (this.time = Ut(this.currentTime)));
  }
  play() {
    if (this.isStopped) return;
    const { driver: r = R1, startTime: i } = this.options;
    (this.driver || (this.driver = r((l) => this.tick(l))),
      this.options.onPlay?.());
    const s = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = s))
      : this.holdTime !== null
        ? (this.startTime = s - this.holdTime)
        : this.startTime || (this.startTime = i ?? s),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"),
      this.updateTime(gt.now()),
      (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    (this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.());
  }
  cancel() {
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.());
  }
  teardown() {
    ((this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(r) {
    return ((this.startTime = 0), this.tick(r, !0));
  }
  attachTimeline(r) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      r.observe(this)
    );
  }
}
function Y1(t) {
  for (let r = 1; r < t.length; r++) t[r] ?? (t[r] = t[r - 1]);
}
const Ar = (t) => (t * 180) / Math.PI,
  Ju = (t) => {
    const r = Ar(Math.atan2(t[1], t[0]));
    return ec(r);
  },
  X1 = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
    rotate: Ju,
    rotateZ: Ju,
    skewX: (t) => Ar(Math.atan(t[1])),
    skewY: (t) => Ar(Math.atan(t[2])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
  },
  ec = (t) => ((t = t % 360), t < 0 && (t += 360), t),
  pp = Ju,
  mp = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
  gp = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
  q1 = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: mp,
    scaleY: gp,
    scale: (t) => (mp(t) + gp(t)) / 2,
    rotateX: (t) => ec(Ar(Math.atan2(t[6], t[5]))),
    rotateY: (t) => ec(Ar(Math.atan2(-t[2], t[0]))),
    rotateZ: pp,
    rotate: pp,
    skewX: (t) => Ar(Math.atan(t[4])),
    skewY: (t) => Ar(Math.atan(t[1])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
  };
function tc(t) {
  return t.includes("scale") ? 1 : 0;
}
function nc(t, r) {
  if (!t || t === "none") return tc(r);
  const i = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, l;
  if (i) ((s = q1), (l = i));
  else {
    const h = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((s = X1), (l = h));
  }
  if (!l) return tc(r);
  const u = s[r],
    c = l[1].split(",").map(Z1);
  return typeof u == "function" ? u(c) : c[u];
}
const Q1 = (t, r) => {
  const { transform: i = "none" } = getComputedStyle(t);
  return nc(i, r);
};
function Z1(t) {
  return parseFloat(t.trim());
}
const bi = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Ci = new Set(bi),
  yp = (t) => t === ki || t === re,
  J1 = new Set(["x", "y", "z"]),
  eS = bi.filter((t) => !J1.has(t));
function tS(t) {
  const r = [];
  return (
    eS.forEach((i) => {
      const s = t.getValue(i);
      s !== void 0 &&
        (r.push([i, s.get()]), s.set(i.startsWith("scale") ? 1 : 0));
    }),
    r
  );
}
const ir = {
  width: ({ x: t }, { paddingLeft: r = "0", paddingRight: i = "0" }) =>
    t.max - t.min - parseFloat(r) - parseFloat(i),
  height: ({ y: t }, { paddingTop: r = "0", paddingBottom: i = "0" }) =>
    t.max - t.min - parseFloat(r) - parseFloat(i),
  top: (t, { top: r }) => parseFloat(r),
  left: (t, { left: r }) => parseFloat(r),
  bottom: ({ y: t }, { top: r }) => parseFloat(r) + (t.max - t.min),
  right: ({ x: t }, { left: r }) => parseFloat(r) + (t.max - t.min),
  x: (t, { transform: r }) => nc(r, "x"),
  y: (t, { transform: r }) => nc(r, "y"),
};
ir.translateX = ir.x;
ir.translateY = ir.y;
const Dr = new Set();
let rc = !1,
  ic = !1,
  oc = !1;
function Ig() {
  if (ic) {
    const t = Array.from(Dr).filter((s) => s.needsMeasurement),
      r = new Set(t.map((s) => s.element)),
      i = new Map();
    (r.forEach((s) => {
      const l = tS(s);
      l.length && (i.set(s, l), s.render());
    }),
      t.forEach((s) => s.measureInitialState()),
      r.forEach((s) => {
        s.render();
        const l = i.get(s);
        l &&
          l.forEach(([u, c]) => {
            s.getValue(u)?.set(c);
          });
      }),
      t.forEach((s) => s.measureEndState()),
      t.forEach((s) => {
        s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
      }));
  }
  ((ic = !1), (rc = !1), Dr.forEach((t) => t.complete(oc)), Dr.clear());
}
function Vg() {
  Dr.forEach((t) => {
    (t.readKeyframes(), t.needsMeasurement && (ic = !0));
  });
}
function nS() {
  ((oc = !0), Vg(), Ig(), (oc = !1));
}
class qc {
  constructor(r, i, s, l, u, c = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...r]),
      (this.onComplete = i),
      (this.name = s),
      (this.motionValue = l),
      (this.element = u),
      (this.isAsync = c));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (Dr.add(this),
          rc || ((rc = !0), Ie.read(Vg), Ie.resolveKeyframes(Ig)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: r,
      name: i,
      element: s,
      motionValue: l,
    } = this;
    if (r[0] === null) {
      const u = l?.get(),
        c = r[r.length - 1];
      if (u !== void 0) r[0] = u;
      else if (s && i) {
        const h = s.readValue(i, c);
        h != null && (r[0] = h);
      }
      (r[0] === void 0 && (r[0] = c), l && u === void 0 && l.set(r[0]));
    }
    Y1(r);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(r = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, r),
      Dr.delete(this));
  }
  cancel() {
    this.state === "scheduled" && (Dr.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const rS = (t) => t.startsWith("--");
function iS(t, r, i) {
  rS(r) ? t.style.setProperty(r, i) : (t.style[r] = i);
}
const oS = _c(() => window.ScrollTimeline !== void 0),
  sS = {};
function aS(t, r) {
  const i = _c(t);
  return () => sS[r] ?? i();
}
const Og = aS(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  bo = ([t, r, i, s]) => `cubic-bezier(${t}, ${r}, ${i}, ${s})`,
  vp = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: bo([0, 0.65, 0.55, 1]),
    circOut: bo([0.55, 0, 1, 0.45]),
    backIn: bo([0.31, 0.01, 0.66, -0.59]),
    backOut: bo([0.33, 1.53, 0.69, 0.99]),
  };
function _g(t, r) {
  if (t)
    return typeof t == "function"
      ? Og()
        ? Mg(t, r)
        : "ease-out"
      : Sg(t)
        ? bo(t)
        : Array.isArray(t)
          ? t.map((i) => _g(i, r) || vp.easeOut)
          : vp[t];
}
function lS(
  t,
  r,
  i,
  {
    delay: s = 0,
    duration: l = 300,
    repeat: u = 0,
    repeatType: c = "loop",
    ease: h = "easeOut",
    times: p,
  } = {},
  m = void 0,
) {
  const y = { [r]: i };
  p && (y.offset = p);
  const x = _g(h, l);
  Array.isArray(x) && (y.easing = x);
  const S = {
    delay: s,
    duration: l,
    easing: Array.isArray(x) ? "linear" : x,
    fill: "both",
    iterations: u + 1,
    direction: c === "reverse" ? "alternate" : "normal",
  };
  return (m && (S.pseudoElement = m), t.animate(y, S));
}
function Fg(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function uS({ type: t, ...r }) {
  return Fg(t) && Og()
    ? t.applyToOptions(r)
    : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class cS extends Yc {
  constructor(r) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !r)
    )
      return;
    const {
      element: i,
      name: s,
      keyframes: l,
      pseudoElement: u,
      allowFlatten: c = !1,
      finalKeyframe: h,
      onComplete: p,
    } = r;
    ((this.isPseudoElement = !!u),
      (this.allowFlatten = c),
      (this.options = r),
      Oc(typeof r.type != "string"));
    const m = uS(r);
    ((this.animation = lS(i, s, l, m, u)),
      m.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !u)) {
          const y = Gc(l, this.options, h, this.speed);
          (this.updateMotionValue ? this.updateMotionValue(y) : iS(i, s, y),
            this.animation.cancel());
        }
        (p?.(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: r } = this;
    r === "idle" ||
      r === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    this.isPseudoElement || this.animation.commitStyles?.();
  }
  get duration() {
    const r = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Ut(Number(r));
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + Ut(r);
  }
  get time() {
    return Ut(Number(this.animation.currentTime) || 0);
  }
  set time(r) {
    ((this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = Mn(r)));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(r) {
    (r < 0 && (this.finishedTime = null), (this.animation.playbackRate = r));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(r) {
    this.manualStartTime = this.animation.startTime = r;
  }
  attachTimeline({ timeline: r, observe: i }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      r && oS() ? ((this.animation.timeline = r), Wt) : i(this)
    );
  }
}
const zg = { anticipate: yg, backInOut: gg, circInOut: xg };
function dS(t) {
  return t in zg;
}
function fS(t) {
  typeof t.ease == "string" && dS(t.ease) && (t.ease = zg[t.ease]);
}
const ju = 10;
class hS extends cS {
  constructor(r) {
    (fS(r),
      Lg(r),
      super(r),
      r.startTime !== void 0 && (this.startTime = r.startTime),
      (this.options = r));
  }
  updateMotionValue(r) {
    const {
      motionValue: i,
      onUpdate: s,
      onComplete: l,
      element: u,
      ...c
    } = this.options;
    if (!i) return;
    if (r !== void 0) {
      i.set(r);
      return;
    }
    const h = new Xc({ ...c, autoplay: !1 }),
      p = Math.max(ju, gt.now() - this.startTime),
      m = wn(0, ju, p - ju);
    (i.setWithVelocity(
      h.sample(Math.max(0, p - m)).value,
      h.sample(p).value,
      m,
    ),
      h.stop());
  }
}
const xp = (t, r) =>
  r === "zIndex"
    ? !1
    : !!(
        typeof t == "number" ||
        Array.isArray(t) ||
        (typeof t == "string" &&
          (sr.test(t) || t === "0") &&
          !t.startsWith("url("))
      );
function pS(t) {
  const r = t[0];
  if (t.length === 1) return !0;
  for (let i = 0; i < t.length; i++) if (t[i] !== r) return !0;
}
function mS(t, r, i, s) {
  const l = t[0];
  if (l === null) return !1;
  if (r === "display" || r === "visibility") return !0;
  const u = t[t.length - 1],
    c = xp(l, r),
    h = xp(u, r);
  return !c || !h ? !1 : pS(t) || ((i === "spring" || Fg(i)) && s);
}
function sc(t) {
  ((t.duration = 0), (t.type = "keyframes"));
}
const gS = new Set(["opacity", "clipPath", "filter", "transform"]),
  yS = _c(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function vS(t) {
  const {
    motionValue: r,
    name: i,
    repeatDelay: s,
    repeatType: l,
    damping: u,
    type: c,
  } = t;
  if (!(r?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: p, transformTemplate: m } = r.owner.getProps();
  return (
    yS() &&
    i &&
    gS.has(i) &&
    (i !== "transform" || !m) &&
    !p &&
    !s &&
    l !== "mirror" &&
    u !== 0 &&
    c !== "inertia"
  );
}
const xS = 40;
class wS extends Yc {
  constructor({
    autoplay: r = !0,
    delay: i = 0,
    type: s = "keyframes",
    repeat: l = 0,
    repeatDelay: u = 0,
    repeatType: c = "loop",
    keyframes: h,
    name: p,
    motionValue: m,
    element: y,
    ...x
  }) {
    (super(),
      (this.stop = () => {
        (this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel());
      }),
      (this.createdAt = gt.now()));
    const S = {
        autoplay: r,
        delay: i,
        type: s,
        repeat: l,
        repeatDelay: u,
        repeatType: c,
        name: p,
        motionValue: m,
        element: y,
        ...x,
      },
      w = y?.KeyframeResolver || qc;
    ((this.keyframeResolver = new w(
      h,
      (R, P, E) => this.onKeyframesResolved(R, P, S, !E),
      p,
      m,
      y,
    )),
      this.keyframeResolver?.scheduleResolve());
  }
  onKeyframesResolved(r, i, s, l) {
    this.keyframeResolver = void 0;
    const {
      name: u,
      type: c,
      velocity: h,
      delay: p,
      isHandoff: m,
      onUpdate: y,
    } = s;
    ((this.resolvedAt = gt.now()),
      mS(r, u, c, h) ||
        ((Ln.instantAnimations || !p) && y?.(Gc(r, s, i)),
        (r[0] = r[r.length - 1]),
        sc(s),
        (s.repeat = 0)));
    const S = {
        startTime: l
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > xS
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: i,
        ...s,
        keyframes: r,
      },
      w = !m && vS(S),
      R = S.motionValue?.owner?.current,
      P = w ? new hS({ ...S, element: R }) : new Xc(S);
    (P.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(Wt),
      this.pendingTimeline &&
        ((this.stopTimeline = P.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = P));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(r, i) {
    return this.finished.finally(r).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), nS()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(r) {
    this.animation.time = r;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(r) {
    this.animation.speed = r;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(r) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(r))
        : (this.pendingTimeline = r),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    (this._animation && this.animation.cancel(),
      this.keyframeResolver?.cancel());
  }
}
function Bg(t, r, i, s = 0, l = 1) {
  const u = Array.from(t)
      .sort((m, y) => m.sortNodePosition(y))
      .indexOf(r),
    c = t.size,
    h = (c - 1) * s;
  return typeof i == "function" ? i(u, c) : l === 1 ? u * s : h - u * s;
}
const SS = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function kS(t) {
  const r = SS.exec(t);
  if (!r) return [,];
  const [, i, s, l] = r;
  return [`--${i ?? s}`, l];
}
function Ug(t, r, i = 1) {
  const [s, l] = kS(t);
  if (!s) return;
  const u = window.getComputedStyle(r).getPropertyValue(s);
  if (u) {
    const c = u.trim();
    return lg(c) ? parseFloat(c) : c;
  }
  return Uc(l) ? Ug(l, r, i + 1) : l;
}
const bS = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  CS = (t) => ({
    type: "spring",
    stiffness: 550,
    damping: t === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  TS = { type: "keyframes", duration: 0.8 },
  ES = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  PS = (t, { keyframes: r }) =>
    r.length > 2
      ? TS
      : Ci.has(t)
        ? t.startsWith("scale")
          ? CS(r[1])
          : bS
        : ES,
  jS = (t) => t !== null;
function NS(t, { repeat: r, repeatType: i = "loop" }, s) {
  const l = t.filter(jS),
    u = r && i !== "loop" && r % 2 === 1 ? 0 : l.length - 1;
  return l[u];
}
function Qc(t, r) {
  return t?.[r] ?? t?.default ?? t;
}
function RS({
  when: t,
  delay: r,
  delayChildren: i,
  staggerChildren: s,
  staggerDirection: l,
  repeat: u,
  repeatType: c,
  repeatDelay: h,
  from: p,
  elapsed: m,
  ...y
}) {
  return !!Object.keys(y).length;
}
const Zc =
  (t, r, i, s = {}, l, u) =>
  (c) => {
    const h = Qc(s, t) || {},
      p = h.delay || s.delay || 0;
    let { elapsed: m = 0 } = s;
    m = m - Mn(p);
    const y = {
      keyframes: Array.isArray(i) ? i : [null, i],
      ease: "easeOut",
      velocity: r.getVelocity(),
      ...h,
      delay: -m,
      onUpdate: (S) => {
        (r.set(S), h.onUpdate && h.onUpdate(S));
      },
      onComplete: () => {
        (c(), h.onComplete && h.onComplete());
      },
      name: t,
      motionValue: r,
      element: u ? void 0 : l,
    };
    (RS(h) || Object.assign(y, PS(t, y)),
      y.duration && (y.duration = Mn(y.duration)),
      y.repeatDelay && (y.repeatDelay = Mn(y.repeatDelay)),
      y.from !== void 0 && (y.keyframes[0] = y.from));
    let x = !1;
    if (
      ((y.type === !1 || (y.duration === 0 && !y.repeatDelay)) &&
        (sc(y), y.delay === 0 && (x = !0)),
      (Ln.instantAnimations || Ln.skipAnimations) &&
        ((x = !0), sc(y), (y.delay = 0)),
      (y.allowFlatten = !h.type && !h.ease),
      x && !u && r.get() !== void 0)
    ) {
      const S = NS(y.keyframes, h);
      if (S !== void 0) {
        Ie.update(() => {
          (y.onUpdate(S), y.onComplete());
        });
        return;
      }
    }
    return h.isSync ? new Xc(y) : new wS(y);
  };
function wp(t) {
  const r = [{}, {}];
  return (
    t?.values.forEach((i, s) => {
      ((r[0][s] = i.get()), (r[1][s] = i.getVelocity()));
    }),
    r
  );
}
function Jc(t, r, i, s) {
  if (typeof r == "function") {
    const [l, u] = wp(s);
    r = r(i !== void 0 ? i : t.custom, l, u);
  }
  if (
    (typeof r == "string" && (r = t.variants && t.variants[r]),
    typeof r == "function")
  ) {
    const [l, u] = wp(s);
    r = r(i !== void 0 ? i : t.custom, l, u);
  }
  return r;
}
function mi(t, r, i) {
  const s = t.getProps();
  return Jc(s, r, i !== void 0 ? i : s.custom, t);
}
const Wg = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...bi,
  ]),
  Sp = 30,
  AS = (t) => !isNaN(parseFloat(t));
class MS {
  constructor(r, i = {}) {
    ((this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (s) => {
        const l = gt.now();
        if (
          (this.updatedAt !== l && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(s),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const u of this.dependents) u.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(r),
      (this.owner = i.owner));
  }
  setCurrent(r) {
    ((this.current = r),
      (this.updatedAt = gt.now()),
      this.canTrackVelocity === null &&
        r !== void 0 &&
        (this.canTrackVelocity = AS(this.current)));
  }
  setPrevFrameValue(r = this.current) {
    ((this.prevFrameValue = r), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(r) {
    return this.on("change", r);
  }
  on(r, i) {
    this.events[r] || (this.events[r] = new Fc());
    const s = this.events[r].add(i);
    return r === "change"
      ? () => {
          (s(),
            Ie.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : s;
  }
  clearListeners() {
    for (const r in this.events) this.events[r].clear();
  }
  attach(r, i) {
    ((this.passiveEffect = r), (this.stopPassiveEffect = i));
  }
  set(r) {
    this.passiveEffect
      ? this.passiveEffect(r, this.updateAndNotify)
      : this.updateAndNotify(r);
  }
  setWithVelocity(r, i, s) {
    (this.set(i),
      (this.prev = void 0),
      (this.prevFrameValue = r),
      (this.prevUpdatedAt = this.updatedAt - s));
  }
  jump(r, i = !0) {
    (this.updateAndNotify(r),
      (this.prev = r),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      i && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(r) {
    (this.dependents || (this.dependents = new Set()), this.dependents.add(r));
  }
  removeDependent(r) {
    this.dependents && this.dependents.delete(r);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const r = gt.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      r - this.updatedAt > Sp
    )
      return 0;
    const i = Math.min(this.updatedAt - this.prevUpdatedAt, Sp);
    return dg(parseFloat(this.current) - parseFloat(this.prevFrameValue), i);
  }
  start(r) {
    return (
      this.stop(),
      new Promise((i) => {
        ((this.hasAnimated = !0),
          (this.animation = r(i)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function vi(t, r) {
  return new MS(t, r);
}
const ac = (t) => Array.isArray(t);
function DS(t, r, i) {
  t.hasValue(r) ? t.getValue(r).set(i) : t.addValue(r, vi(i));
}
function LS(t) {
  return ac(t) ? t[t.length - 1] || 0 : t;
}
function IS(t, r) {
  const i = mi(t, r);
  let { transitionEnd: s = {}, transition: l = {}, ...u } = i || {};
  u = { ...u, ...s };
  for (const c in u) {
    const h = LS(u[c]);
    DS(t, c, h);
  }
}
const dt = (t) => !!(t && t.getVelocity);
function VS(t) {
  return !!(dt(t) && t.add);
}
function lc(t, r) {
  const i = t.getValue("willChange");
  if (VS(i)) return i.add(r);
  if (!i && Ln.WillChange) {
    const s = new Ln.WillChange("auto");
    (t.addValue("willChange", s), s.add(r));
  }
}
function ed(t) {
  return t.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const OS = "framerAppearId",
  $g = "data-" + ed(OS);
function Hg(t) {
  return t.props[$g];
}
function _S({ protectedKeys: t, needsAnimating: r }, i) {
  const s = t.hasOwnProperty(i) && r[i] !== !0;
  return ((r[i] = !1), s);
}
function Kg(t, r, { delay: i = 0, transitionOverride: s, type: l } = {}) {
  let { transition: u = t.getDefaultTransition(), transitionEnd: c, ...h } = r;
  const p = u?.reduceMotion;
  s && (u = s);
  const m = [],
    y = l && t.animationState && t.animationState.getState()[l];
  for (const x in h) {
    const S = t.getValue(x, t.latestValues[x] ?? null),
      w = h[x];
    if (w === void 0 || (y && _S(y, x))) continue;
    const R = { delay: i, ...Qc(u || {}, x) },
      P = S.get();
    if (
      P !== void 0 &&
      !S.isAnimating &&
      !Array.isArray(w) &&
      w === P &&
      !R.velocity
    )
      continue;
    let E = !1;
    if (window.MotionHandoffAnimation) {
      const V = Hg(t);
      if (V) {
        const $ = window.MotionHandoffAnimation(V, x, Ie);
        $ !== null && ((R.startTime = $), (E = !0));
      }
    }
    lc(t, x);
    const I = p ?? t.shouldReduceMotion;
    S.start(Zc(x, S, w, I && Wg.has(x) ? { type: !1 } : R, t, E));
    const D = S.animation;
    D && m.push(D);
  }
  return (
    c &&
      Promise.all(m).then(() => {
        Ie.update(() => {
          c && IS(t, c);
        });
      }),
    m
  );
}
function uc(t, r, i = {}) {
  const s = mi(t, r, i.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: l = t.getDefaultTransition() || {} } = s || {};
  i.transitionOverride && (l = i.transitionOverride);
  const u = s ? () => Promise.all(Kg(t, s, i)) : () => Promise.resolve(),
    c =
      t.variantChildren && t.variantChildren.size
        ? (p = 0) => {
            const {
              delayChildren: m = 0,
              staggerChildren: y,
              staggerDirection: x,
            } = l;
            return FS(t, r, p, m, y, x, i);
          }
        : () => Promise.resolve(),
    { when: h } = l;
  if (h) {
    const [p, m] = h === "beforeChildren" ? [u, c] : [c, u];
    return p().then(() => m());
  } else return Promise.all([u(), c(i.delay)]);
}
function FS(t, r, i = 0, s = 0, l = 0, u = 1, c) {
  const h = [];
  for (const p of t.variantChildren)
    (p.notify("AnimationStart", r),
      h.push(
        uc(p, r, {
          ...c,
          delay:
            i +
            (typeof s == "function" ? 0 : s) +
            Bg(t.variantChildren, p, s, l, u),
        }).then(() => p.notify("AnimationComplete", r)),
      ));
  return Promise.all(h);
}
function zS(t, r, i = {}) {
  t.notify("AnimationStart", r);
  let s;
  if (Array.isArray(r)) {
    const l = r.map((u) => uc(t, u, i));
    s = Promise.all(l);
  } else if (typeof r == "string") s = uc(t, r, i);
  else {
    const l = typeof r == "function" ? mi(t, r, i.custom) : r;
    s = Promise.all(Kg(t, l, i));
  }
  return s.then(() => {
    t.notify("AnimationComplete", r);
  });
}
const BS = { test: (t) => t === "auto", parse: (t) => t },
  Gg = (t) => (r) => r.test(t),
  Yg = [ki, re, xn, rr, p1, h1, BS],
  kp = (t) => Yg.find(Gg(t));
function US(t) {
  return typeof t == "number"
    ? t === 0
    : t !== null
      ? t === "none" || t === "0" || cg(t)
      : !0;
}
const WS = new Set(["brightness", "contrast", "saturate", "opacity"]);
function $S(t) {
  const [r, i] = t.slice(0, -1).split("(");
  if (r === "drop-shadow") return t;
  const [s] = i.match(Wc) || [];
  if (!s) return t;
  const l = i.replace(s, "");
  let u = WS.has(r) ? 1 : 0;
  return (s !== i && (u *= 100), r + "(" + u + l + ")");
}
const HS = /\b([a-z-]*)\(.*?\)/gu,
  cc = {
    ...sr,
    getAnimatableNone: (t) => {
      const r = t.match(HS);
      return r ? r.map($S).join(" ") : t;
    },
  },
  bp = { ...ki, transform: Math.round },
  KS = {
    rotate: rr,
    rotateX: rr,
    rotateY: rr,
    rotateZ: rr,
    scale: ia,
    scaleX: ia,
    scaleY: ia,
    scaleZ: ia,
    skew: rr,
    skewX: rr,
    skewY: rr,
    distance: re,
    translateX: re,
    translateY: re,
    translateZ: re,
    x: re,
    y: re,
    z: re,
    perspective: re,
    transformPerspective: re,
    opacity: Ao,
    originX: up,
    originY: up,
    originZ: re,
  },
  td = {
    borderWidth: re,
    borderTopWidth: re,
    borderRightWidth: re,
    borderBottomWidth: re,
    borderLeftWidth: re,
    borderRadius: re,
    borderTopLeftRadius: re,
    borderTopRightRadius: re,
    borderBottomRightRadius: re,
    borderBottomLeftRadius: re,
    width: re,
    maxWidth: re,
    height: re,
    maxHeight: re,
    top: re,
    right: re,
    bottom: re,
    left: re,
    inset: re,
    insetBlock: re,
    insetBlockStart: re,
    insetBlockEnd: re,
    insetInline: re,
    insetInlineStart: re,
    insetInlineEnd: re,
    padding: re,
    paddingTop: re,
    paddingRight: re,
    paddingBottom: re,
    paddingLeft: re,
    paddingBlock: re,
    paddingBlockStart: re,
    paddingBlockEnd: re,
    paddingInline: re,
    paddingInlineStart: re,
    paddingInlineEnd: re,
    margin: re,
    marginTop: re,
    marginRight: re,
    marginBottom: re,
    marginLeft: re,
    marginBlock: re,
    marginBlockStart: re,
    marginBlockEnd: re,
    marginInline: re,
    marginInlineStart: re,
    marginInlineEnd: re,
    fontSize: re,
    backgroundPositionX: re,
    backgroundPositionY: re,
    ...KS,
    zIndex: bp,
    fillOpacity: Ao,
    strokeOpacity: Ao,
    numOctaves: bp,
  },
  GS = {
    ...td,
    color: Ye,
    backgroundColor: Ye,
    outlineColor: Ye,
    fill: Ye,
    stroke: Ye,
    borderColor: Ye,
    borderTopColor: Ye,
    borderRightColor: Ye,
    borderBottomColor: Ye,
    borderLeftColor: Ye,
    filter: cc,
    WebkitFilter: cc,
  },
  Xg = (t) => GS[t];
function qg(t, r) {
  let i = Xg(t);
  return (
    i !== cc && (i = sr),
    i.getAnimatableNone ? i.getAnimatableNone(r) : void 0
  );
}
const YS = new Set(["auto", "none", "0"]);
function XS(t, r, i) {
  let s = 0,
    l;
  for (; s < t.length && !l; ) {
    const u = t[s];
    (typeof u == "string" && !YS.has(u) && Mo(u).values.length && (l = t[s]),
      s++);
  }
  if (l && i) for (const u of r) t[u] = qg(i, l);
}
class qS extends qc {
  constructor(r, i, s, l, u) {
    super(r, i, s, l, u, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: i, name: s } = this;
    if (!i || !i.current) return;
    super.readKeyframes();
    for (let y = 0; y < r.length; y++) {
      let x = r[y];
      if (typeof x == "string" && ((x = x.trim()), Uc(x))) {
        const S = Ug(x, i.current);
        (S !== void 0 && (r[y] = S),
          y === r.length - 1 && (this.finalKeyframe = x));
      }
    }
    if ((this.resolveNoneKeyframes(), !Wg.has(s) || r.length !== 2)) return;
    const [l, u] = r,
      c = kp(l),
      h = kp(u),
      p = lp(l),
      m = lp(u);
    if (p !== m && ir[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (c !== h)
      if (yp(c) && yp(h))
        for (let y = 0; y < r.length; y++) {
          const x = r[y];
          typeof x == "string" && (r[y] = parseFloat(x));
        }
      else ir[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: i } = this,
      s = [];
    for (let l = 0; l < r.length; l++) (r[l] === null || US(r[l])) && s.push(l);
    s.length && XS(r, s, i);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: i, name: s } = this;
    if (!r || !r.current) return;
    (s === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = ir[s](
        r.measureViewportBox(),
        window.getComputedStyle(r.current),
      )),
      (i[0] = this.measuredOrigin));
    const l = i[i.length - 1];
    l !== void 0 && r.getValue(s, l).jump(l, !1);
  }
  measureEndState() {
    const { element: r, name: i, unresolvedKeyframes: s } = this;
    if (!r || !r.current) return;
    const l = r.getValue(i);
    l && l.jump(this.measuredOrigin, !1);
    const u = s.length - 1,
      c = s[u];
    ((s[u] = ir[i](r.measureViewportBox(), window.getComputedStyle(r.current))),
      c !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = c),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([h, p]) => {
          r.getValue(h).set(p);
        }),
      this.resolveNoneKeyframes());
  }
}
function QS(t, r, i) {
  if (t == null) return [];
  if (t instanceof EventTarget) return [t];
  if (typeof t == "string") {
    let s = document;
    const l = i?.[t] ?? s.querySelectorAll(t);
    return l ? Array.from(l) : [];
  }
  return Array.from(t).filter((s) => s != null);
}
const Qg = (t, r) => (r && typeof t == "number" ? r.transform(t) : t);
function dc(t) {
  return ug(t) && "offsetHeight" in t;
}
const { schedule: nd } = kg(queueMicrotask, !1),
  rn = { x: !1, y: !1 };
function Zg() {
  return rn.x || rn.y;
}
function ZS(t) {
  return t === "x" || t === "y"
    ? rn[t]
      ? null
      : ((rn[t] = !0),
        () => {
          rn[t] = !1;
        })
    : rn.x || rn.y
      ? null
      : ((rn.x = rn.y = !0),
        () => {
          rn.x = rn.y = !1;
        });
}
function Jg(t, r) {
  const i = QS(t),
    s = new AbortController(),
    l = { passive: !0, ...r, signal: s.signal };
  return [i, l, () => s.abort()];
}
function Cp(t) {
  return !(t.pointerType === "touch" || Zg());
}
function JS(t, r, i = {}) {
  const [s, l, u] = Jg(t, i),
    c = (h) => {
      if (!Cp(h)) return;
      const { target: p } = h,
        m = r(p, h);
      if (typeof m != "function" || !p) return;
      const y = (x) => {
        Cp(x) && (m(x), p.removeEventListener("pointerleave", y));
      };
      p.addEventListener("pointerleave", y, l);
    };
  return (
    s.forEach((h) => {
      h.addEventListener("pointerenter", c, l);
    }),
    u
  );
}
const ey = (t, r) => (r ? (t === r ? !0 : ey(t, r.parentElement)) : !1),
  rd = (t) =>
    t.pointerType === "mouse"
      ? typeof t.button != "number" || t.button <= 0
      : t.isPrimary !== !1,
  ek = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function ty(t) {
  return ek.has(t.tagName) || t.isContentEditable === !0;
}
const pa = new WeakSet();
function Tp(t) {
  return (r) => {
    r.key === "Enter" && t(r);
  };
}
function Nu(t, r) {
  t.dispatchEvent(
    new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }),
  );
}
const tk = (t, r) => {
  const i = t.currentTarget;
  if (!i) return;
  const s = Tp(() => {
    if (pa.has(i)) return;
    Nu(i, "down");
    const l = Tp(() => {
        Nu(i, "up");
      }),
      u = () => Nu(i, "cancel");
    (i.addEventListener("keyup", l, r), i.addEventListener("blur", u, r));
  });
  (i.addEventListener("keydown", s, r),
    i.addEventListener("blur", () => i.removeEventListener("keydown", s), r));
};
function Ep(t) {
  return rd(t) && !Zg();
}
function nk(t, r, i = {}) {
  const [s, l, u] = Jg(t, i),
    c = (h) => {
      const p = h.currentTarget;
      if (!Ep(h)) return;
      pa.add(p);
      const m = r(p, h),
        y = (w, R) => {
          (window.removeEventListener("pointerup", x),
            window.removeEventListener("pointercancel", S),
            pa.has(p) && pa.delete(p),
            Ep(w) && typeof m == "function" && m(w, { success: R }));
        },
        x = (w) => {
          y(
            w,
            p === window ||
              p === document ||
              i.useGlobalTarget ||
              ey(p, w.target),
          );
        },
        S = (w) => {
          y(w, !1);
        };
      (window.addEventListener("pointerup", x, l),
        window.addEventListener("pointercancel", S, l));
    };
  return (
    s.forEach((h) => {
      ((i.useGlobalTarget ? window : h).addEventListener("pointerdown", c, l),
        dc(h) &&
          (h.addEventListener("focus", (m) => tk(m, l)),
          !ty(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0)));
    }),
    u
  );
}
function ny(t) {
  return ug(t) && "ownerSVGElement" in t;
}
function rk(t) {
  return ny(t) && t.tagName === "svg";
}
const ik = [...Yg, Ye, sr],
  ok = (t) => ik.find(Gg(t)),
  Pp = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  fi = () => ({ x: Pp(), y: Pp() }),
  jp = () => ({ min: 0, max: 0 }),
  Ze = () => ({ x: jp(), y: jp() }),
  fc = { current: null },
  ry = { current: !1 },
  sk = typeof window < "u";
function ak() {
  if (((ry.current = !0), !!sk))
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"),
        r = () => (fc.current = t.matches);
      (t.addEventListener("change", r), r());
    } else fc.current = !1;
}
const lk = new WeakMap();
function Aa(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Do(t) {
  return typeof t == "string" || Array.isArray(t);
}
const id = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  od = ["initial", ...id];
function Ma(t) {
  return Aa(t.animate) || od.some((r) => Do(t[r]));
}
function iy(t) {
  return !!(Ma(t) || t.variants);
}
function uk(t, r, i) {
  for (const s in r) {
    const l = r[s],
      u = i[s];
    if (dt(l)) t.addValue(s, l);
    else if (dt(u)) t.addValue(s, vi(l, { owner: t }));
    else if (u !== l)
      if (t.hasValue(s)) {
        const c = t.getValue(s);
        c.liveStyle === !0 ? c.jump(l) : c.hasAnimated || c.set(l);
      } else {
        const c = t.getStaticValue(s);
        t.addValue(s, vi(c !== void 0 ? c : l, { owner: t }));
      }
  }
  for (const s in i) r[s] === void 0 && t.removeValue(s);
  return r;
}
const Np = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let ba = {};
function oy(t) {
  ba = t;
}
function ck() {
  return ba;
}
class dk {
  scrapeMotionValuesFromProps(r, i, s) {
    return {};
  }
  constructor(
    {
      parent: r,
      props: i,
      presenceContext: s,
      reducedMotionConfig: l,
      blockInitialAnimation: u,
      visualState: c,
    },
    h = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = qc),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const S = gt.now();
        this.renderScheduledAt < S &&
          ((this.renderScheduledAt = S), Ie.render(this.render, !1, !0));
      }));
    const { latestValues: p, renderState: m } = c;
    ((this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = i.initial ? { ...p } : {}),
      (this.renderState = m),
      (this.parent = r),
      (this.props = i),
      (this.presenceContext = s),
      (this.depth = r ? r.depth + 1 : 0),
      (this.reducedMotionConfig = l),
      (this.options = h),
      (this.blockInitialAnimation = !!u),
      (this.isControllingVariants = Ma(i)),
      (this.isVariantNode = iy(i)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(r && r.current)));
    const { willChange: y, ...x } = this.scrapeMotionValuesFromProps(
      i,
      {},
      this,
    );
    for (const S in x) {
      const w = x[S];
      p[S] !== void 0 && dt(w) && w.set(p[S]);
    }
  }
  mount(r) {
    ((this.current = r),
      lk.set(r, this),
      this.projection && !this.projection.instance && this.projection.mount(r),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((i, s) => this.bindToMotionValue(s, i)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (ry.current || ak(), (this.shouldReduceMotion = fc.current)),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (this.projection && this.projection.unmount(),
      or(this.notifyUpdate),
      or(this.render),
      this.valueSubscriptions.forEach((r) => r()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this));
    for (const r in this.events) this.events[r].clear();
    for (const r in this.features) {
      const i = this.features[r];
      i && (i.unmount(), (i.isMounted = !1));
    }
    this.current = null;
  }
  addChild(r) {
    (this.children.add(r),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(r));
  }
  removeChild(r) {
    (this.children.delete(r),
      this.enteringChildren && this.enteringChildren.delete(r));
  }
  bindToMotionValue(r, i) {
    this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)();
    const s = Ci.has(r);
    s && this.onBindTransform && this.onBindTransform();
    const l = i.on("change", (c) => {
      ((this.latestValues[r] = c),
        this.props.onUpdate && Ie.preRender(this.notifyUpdate),
        s && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender());
    });
    let u;
    (typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (u = window.MotionCheckAppearSync(this, r, i)),
      this.valueSubscriptions.set(r, () => {
        (l(), u && u(), i.owner && i.stop());
      }));
  }
  sortNodePosition(r) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== r.type
      ? 0
      : this.sortInstanceNodePosition(this.current, r.current);
  }
  updateFeatures() {
    let r = "animation";
    for (r in ba) {
      const i = ba[r];
      if (!i) continue;
      const { isEnabled: s, Feature: l } = i;
      if (
        (!this.features[r] &&
          l &&
          s(this.props) &&
          (this.features[r] = new l(this)),
        this.features[r])
      ) {
        const u = this.features[r];
        u.isMounted ? u.update() : (u.mount(), (u.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Ze();
  }
  getStaticValue(r) {
    return this.latestValues[r];
  }
  setStaticValue(r, i) {
    this.latestValues[r] = i;
  }
  update(r, i) {
    ((r.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = r),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = i));
    for (let s = 0; s < Np.length; s++) {
      const l = Np[s];
      this.propEventSubscriptions[l] &&
        (this.propEventSubscriptions[l](),
        delete this.propEventSubscriptions[l]);
      const u = "on" + l,
        c = r[u];
      c && (this.propEventSubscriptions[l] = this.on(l, c));
    }
    ((this.prevMotionValues = uk(
      this,
      this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(r) {
    return this.props.variants ? this.props.variants[r] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(r) {
    const i = this.getClosestVariantNode();
    if (i)
      return (
        i.variantChildren && i.variantChildren.add(r),
        () => i.variantChildren.delete(r)
      );
  }
  addValue(r, i) {
    const s = this.values.get(r);
    i !== s &&
      (s && this.removeValue(r),
      this.bindToMotionValue(r, i),
      this.values.set(r, i),
      (this.latestValues[r] = i.get()));
  }
  removeValue(r) {
    this.values.delete(r);
    const i = this.valueSubscriptions.get(r);
    (i && (i(), this.valueSubscriptions.delete(r)),
      delete this.latestValues[r],
      this.removeValueFromRenderState(r, this.renderState));
  }
  hasValue(r) {
    return this.values.has(r);
  }
  getValue(r, i) {
    if (this.props.values && this.props.values[r]) return this.props.values[r];
    let s = this.values.get(r);
    return (
      s === void 0 &&
        i !== void 0 &&
        ((s = vi(i === null ? void 0 : i, { owner: this })),
        this.addValue(r, s)),
      s
    );
  }
  readValue(r, i) {
    let s =
      this.latestValues[r] !== void 0 || !this.current
        ? this.latestValues[r]
        : (this.getBaseTargetFromProps(this.props, r) ??
          this.readValueFromInstance(this.current, r, this.options));
    return (
      s != null &&
        (typeof s == "string" && (lg(s) || cg(s))
          ? (s = parseFloat(s))
          : !ok(s) && sr.test(i) && (s = qg(r, i)),
        this.setBaseTarget(r, dt(s) ? s.get() : s)),
      dt(s) ? s.get() : s
    );
  }
  setBaseTarget(r, i) {
    this.baseTarget[r] = i;
  }
  getBaseTarget(r) {
    const { initial: i } = this.props;
    let s;
    if (typeof i == "string" || typeof i == "object") {
      const u = Jc(this.props, i, this.presenceContext?.custom);
      u && (s = u[r]);
    }
    if (i && s !== void 0) return s;
    const l = this.getBaseTargetFromProps(this.props, r);
    return l !== void 0 && !dt(l)
      ? l
      : this.initialValues[r] !== void 0 && s === void 0
        ? void 0
        : this.baseTarget[r];
  }
  on(r, i) {
    return (
      this.events[r] || (this.events[r] = new Fc()),
      this.events[r].add(i)
    );
  }
  notify(r, ...i) {
    this.events[r] && this.events[r].notify(...i);
  }
  scheduleRenderMicrotask() {
    nd.render(this.render);
  }
}
class sy extends dk {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = qS));
  }
  sortInstanceNodePosition(r, i) {
    return r.compareDocumentPosition(i) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(r, i) {
    const s = r.style;
    return s ? s[i] : void 0;
  }
  removeValueFromRenderState(r, { vars: i, style: s }) {
    (delete i[r], delete s[r]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: r } = this.props;
    dt(r) &&
      (this.childSubscription = r.on("change", (i) => {
        this.current && (this.current.textContent = `${i}`);
      }));
  }
}
class cr {
  constructor(r) {
    ((this.isMounted = !1), (this.node = r));
  }
  update() {}
}
function ay({ top: t, left: r, right: i, bottom: s }) {
  return { x: { min: r, max: i }, y: { min: t, max: s } };
}
function fk({ x: t, y: r }) {
  return { top: r.min, right: t.max, bottom: r.max, left: t.min };
}
function hk(t, r) {
  if (!r) return t;
  const i = r({ x: t.left, y: t.top }),
    s = r({ x: t.right, y: t.bottom });
  return { top: i.y, left: i.x, bottom: s.y, right: s.x };
}
function Ru(t) {
  return t === void 0 || t === 1;
}
function hc({ scale: t, scaleX: r, scaleY: i }) {
  return !Ru(t) || !Ru(r) || !Ru(i);
}
function Nr(t) {
  return (
    hc(t) ||
    ly(t) ||
    t.z ||
    t.rotate ||
    t.rotateX ||
    t.rotateY ||
    t.skewX ||
    t.skewY
  );
}
function ly(t) {
  return Rp(t.x) || Rp(t.y);
}
function Rp(t) {
  return t && t !== "0%";
}
function Ca(t, r, i) {
  const s = t - i,
    l = r * s;
  return i + l;
}
function Ap(t, r, i, s, l) {
  return (l !== void 0 && (t = Ca(t, l, s)), Ca(t, i, s) + r);
}
function pc(t, r = 0, i = 1, s, l) {
  ((t.min = Ap(t.min, r, i, s, l)), (t.max = Ap(t.max, r, i, s, l)));
}
function uy(t, { x: r, y: i }) {
  (pc(t.x, r.translate, r.scale, r.originPoint),
    pc(t.y, i.translate, i.scale, i.originPoint));
}
const Mp = 0.999999999999,
  Dp = 1.0000000000001;
function pk(t, r, i, s = !1) {
  const l = i.length;
  if (!l) return;
  r.x = r.y = 1;
  let u, c;
  for (let h = 0; h < l; h++) {
    ((u = i[h]), (c = u.projectionDelta));
    const { visualElement: p } = u.options;
    (p && p.props.style && p.props.style.display === "contents") ||
      (s &&
        u.options.layoutScroll &&
        u.scroll &&
        u !== u.root &&
        pi(t, { x: -u.scroll.offset.x, y: -u.scroll.offset.y }),
      c && ((r.x *= c.x.scale), (r.y *= c.y.scale), uy(t, c)),
      s && Nr(u.latestValues) && pi(t, u.latestValues));
  }
  (r.x < Dp && r.x > Mp && (r.x = 1), r.y < Dp && r.y > Mp && (r.y = 1));
}
function hi(t, r) {
  ((t.min = t.min + r), (t.max = t.max + r));
}
function Lp(t, r, i, s, l = 0.5) {
  const u = Be(t.min, t.max, l);
  pc(t, r, i, u, s);
}
function pi(t, r) {
  (Lp(t.x, r.x, r.scaleX, r.scale, r.originX),
    Lp(t.y, r.y, r.scaleY, r.scale, r.originY));
}
function cy(t, r) {
  return ay(hk(t.getBoundingClientRect(), r));
}
function mk(t, r, i) {
  const s = cy(t, i),
    { scroll: l } = r;
  return (l && (hi(s.x, l.offset.x), hi(s.y, l.offset.y)), s);
}
const gk = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  yk = bi.length;
function vk(t, r, i) {
  let s = "",
    l = !0;
  for (let u = 0; u < yk; u++) {
    const c = bi[u],
      h = t[c];
    if (h === void 0) continue;
    let p = !0;
    if (typeof h == "number") p = h === (c.startsWith("scale") ? 1 : 0);
    else {
      const m = parseFloat(h);
      p = c.startsWith("scale") ? m === 1 : m === 0;
    }
    if (!p || i) {
      const m = Qg(h, td[c]);
      if (!p) {
        l = !1;
        const y = gk[c] || c;
        s += `${y}(${m}) `;
      }
      i && (r[c] = m);
    }
  }
  return ((s = s.trim()), i ? (s = i(r, l ? "" : s)) : l && (s = "none"), s);
}
function sd(t, r, i) {
  const { style: s, vars: l, transformOrigin: u } = t;
  let c = !1,
    h = !1;
  for (const p in r) {
    const m = r[p];
    if (Ci.has(p)) {
      c = !0;
      continue;
    } else if (Cg(p)) {
      l[p] = m;
      continue;
    } else {
      const y = Qg(m, td[p]);
      p.startsWith("origin") ? ((h = !0), (u[p] = y)) : (s[p] = y);
    }
  }
  if (
    (r.transform ||
      (c || i
        ? (s.transform = vk(r, t.transform, i))
        : s.transform && (s.transform = "none")),
    h)
  ) {
    const { originX: p = "50%", originY: m = "50%", originZ: y = 0 } = u;
    s.transformOrigin = `${p} ${m} ${y}`;
  }
}
function dy(t, { style: r, vars: i }, s, l) {
  const u = t.style;
  let c;
  for (c in r) u[c] = r[c];
  l?.applyProjectionStyles(u, s);
  for (c in i) u.setProperty(c, i[c]);
}
function Ip(t, r) {
  return r.max === r.min ? 0 : (t / (r.max - r.min)) * 100;
}
const xo = {
    correct: (t, r) => {
      if (!r.target) return t;
      if (typeof t == "string")
        if (re.test(t)) t = parseFloat(t);
        else return t;
      const i = Ip(t, r.target.x),
        s = Ip(t, r.target.y);
      return `${i}% ${s}%`;
    },
  },
  xk = {
    correct: (t, { treeScale: r, projectionDelta: i }) => {
      const s = t,
        l = sr.parse(t);
      if (l.length > 5) return s;
      const u = sr.createTransformer(t),
        c = typeof l[0] != "number" ? 1 : 0,
        h = i.x.scale * r.x,
        p = i.y.scale * r.y;
      ((l[0 + c] /= h), (l[1 + c] /= p));
      const m = Be(h, p, 0.5);
      return (
        typeof l[2 + c] == "number" && (l[2 + c] /= m),
        typeof l[3 + c] == "number" && (l[3 + c] /= m),
        u(l)
      );
    },
  },
  mc = {
    borderRadius: {
      ...xo,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: xo,
    borderTopRightRadius: xo,
    borderBottomLeftRadius: xo,
    borderBottomRightRadius: xo,
    boxShadow: xk,
  };
function fy(t, { layout: r, layoutId: i }) {
  return (
    Ci.has(t) ||
    t.startsWith("origin") ||
    ((r || i !== void 0) && (!!mc[t] || t === "opacity"))
  );
}
function ad(t, r, i) {
  const s = t.style,
    l = r?.style,
    u = {};
  if (!s) return u;
  for (const c in s)
    (dt(s[c]) ||
      (l && dt(l[c])) ||
      fy(c, t) ||
      i?.getValue(c)?.liveStyle !== void 0) &&
      (u[c] = s[c]);
  return u;
}
function wk(t) {
  return window.getComputedStyle(t);
}
class Sk extends sy {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = dy));
  }
  readValueFromInstance(r, i) {
    if (Ci.has(i)) return this.projection?.isProjecting ? tc(i) : Q1(r, i);
    {
      const s = wk(r),
        l = (Cg(i) ? s.getPropertyValue(i) : s[i]) || 0;
      return typeof l == "string" ? l.trim() : l;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: i }) {
    return cy(r, i);
  }
  build(r, i, s) {
    sd(r, i, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, i, s) {
    return ad(r, i, s);
  }
}
const kk = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  bk = { offset: "strokeDashoffset", array: "strokeDasharray" };
function Ck(t, r, i = 1, s = 0, l = !0) {
  t.pathLength = 1;
  const u = l ? kk : bk;
  ((t[u.offset] = `${-s}`), (t[u.array] = `${r} ${i}`));
}
const Tk = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function hy(
  t,
  {
    attrX: r,
    attrY: i,
    attrScale: s,
    pathLength: l,
    pathSpacing: u = 1,
    pathOffset: c = 0,
    ...h
  },
  p,
  m,
  y,
) {
  if ((sd(t, h, m), p)) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  ((t.attrs = t.style), (t.style = {}));
  const { attrs: x, style: S } = t;
  (x.transform && ((S.transform = x.transform), delete x.transform),
    (S.transform || x.transformOrigin) &&
      ((S.transformOrigin = x.transformOrigin ?? "50% 50%"),
      delete x.transformOrigin),
    S.transform &&
      ((S.transformBox = y?.transformBox ?? "fill-box"),
      delete x.transformBox));
  for (const w of Tk) x[w] !== void 0 && ((S[w] = x[w]), delete x[w]);
  (r !== void 0 && (x.x = r),
    i !== void 0 && (x.y = i),
    s !== void 0 && (x.scale = s),
    l !== void 0 && Ck(x, l, u, c, !1));
}
const py = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  my = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Ek(t, r, i, s) {
  dy(t, r, void 0, s);
  for (const l in r.attrs) t.setAttribute(py.has(l) ? l : ed(l), r.attrs[l]);
}
function gy(t, r, i) {
  const s = ad(t, r, i);
  for (const l in t)
    if (dt(t[l]) || dt(r[l])) {
      const u =
        bi.indexOf(l) !== -1
          ? "attr" + l.charAt(0).toUpperCase() + l.substring(1)
          : l;
      s[u] = t[l];
    }
  return s;
}
class Pk extends sy {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Ze));
  }
  getBaseTargetFromProps(r, i) {
    return r[i];
  }
  readValueFromInstance(r, i) {
    if (Ci.has(i)) {
      const s = Xg(i);
      return (s && s.default) || 0;
    }
    return ((i = py.has(i) ? i : ed(i)), r.getAttribute(i));
  }
  scrapeMotionValuesFromProps(r, i, s) {
    return gy(r, i, s);
  }
  build(r, i, s) {
    hy(r, i, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(r, i, s, l) {
    Ek(r, i, s, l);
  }
  mount(r) {
    ((this.isSVGTag = my(r.tagName)), super.mount(r));
  }
}
const jk = od.length;
function yy(t) {
  if (!t) return;
  if (!t.isControllingVariants) {
    const i = t.parent ? yy(t.parent) || {} : {};
    return (t.props.initial !== void 0 && (i.initial = t.props.initial), i);
  }
  const r = {};
  for (let i = 0; i < jk; i++) {
    const s = od[i],
      l = t.props[s];
    (Do(l) || l === !1) && (r[s] = l);
  }
  return r;
}
function vy(t, r) {
  if (!Array.isArray(r)) return !1;
  const i = r.length;
  if (i !== t.length) return !1;
  for (let s = 0; s < i; s++) if (r[s] !== t[s]) return !1;
  return !0;
}
const Nk = [...id].reverse(),
  Rk = id.length;
function Ak(t) {
  return (r) =>
    Promise.all(r.map(({ animation: i, options: s }) => zS(t, i, s)));
}
function Mk(t) {
  let r = Ak(t),
    i = Vp(),
    s = !0;
  const l = (p) => (m, y) => {
    const x = mi(t, y, p === "exit" ? t.presenceContext?.custom : void 0);
    if (x) {
      const { transition: S, transitionEnd: w, ...R } = x;
      m = { ...m, ...R, ...w };
    }
    return m;
  };
  function u(p) {
    r = p(t);
  }
  function c(p) {
    const { props: m } = t,
      y = yy(t.parent) || {},
      x = [],
      S = new Set();
    let w = {},
      R = 1 / 0;
    for (let E = 0; E < Rk; E++) {
      const I = Nk[E],
        D = i[I],
        V = m[I] !== void 0 ? m[I] : y[I],
        $ = Do(V),
        W = I === p ? D.isActive : null;
      W === !1 && (R = E);
      let q = V === y[I] && V !== m[I] && $;
      if (
        (q && s && t.manuallyAnimateOnMount && (q = !1),
        (D.protectedKeys = { ...w }),
        (!D.isActive && W === null) ||
          (!V && !D.prevProp) ||
          Aa(V) ||
          typeof V == "boolean")
      )
        continue;
      const le = Dk(D.prevProp, V);
      let _ = le || (I === p && D.isActive && !q && $) || (E > R && $),
        ie = !1;
      const pe = Array.isArray(V) ? V : [V];
      let Pe = pe.reduce(l(I), {});
      W === !1 && (Pe = {});
      const { prevResolvedValues: be = {} } = D,
        Ne = { ...be, ...Pe },
        Re = (ae) => {
          ((_ = !0),
            S.has(ae) && ((ie = !0), S.delete(ae)),
            (D.needsAnimating[ae] = !0));
          const L = t.getValue(ae);
          L && (L.liveStyle = !1);
        };
      for (const ae in Ne) {
        const L = Pe[ae],
          U = be[ae];
        if (w.hasOwnProperty(ae)) continue;
        let H = !1;
        (ac(L) && ac(U) ? (H = !vy(L, U)) : (H = L !== U),
          H
            ? L != null
              ? Re(ae)
              : S.add(ae)
            : L !== void 0 && S.has(ae)
              ? Re(ae)
              : (D.protectedKeys[ae] = !0));
      }
      ((D.prevProp = V),
        (D.prevResolvedValues = Pe),
        D.isActive && (w = { ...w, ...Pe }),
        s && t.blockInitialAnimation && (_ = !1));
      const Ae = q && le;
      _ &&
        (!Ae || ie) &&
        x.push(
          ...pe.map((ae) => {
            const L = { type: I };
            if (
              typeof ae == "string" &&
              s &&
              !Ae &&
              t.manuallyAnimateOnMount &&
              t.parent
            ) {
              const { parent: U } = t,
                H = mi(U, ae);
              if (U.enteringChildren && H) {
                const { delayChildren: j } = H.transition || {};
                L.delay = Bg(U.enteringChildren, t, j);
              }
            }
            return { animation: ae, options: L };
          }),
        );
    }
    if (S.size) {
      const E = {};
      if (typeof m.initial != "boolean") {
        const I = mi(t, Array.isArray(m.initial) ? m.initial[0] : m.initial);
        I && I.transition && (E.transition = I.transition);
      }
      (S.forEach((I) => {
        const D = t.getBaseTarget(I),
          V = t.getValue(I);
        (V && (V.liveStyle = !0), (E[I] = D ?? null));
      }),
        x.push({ animation: E }));
    }
    let P = !!x.length;
    return (
      s &&
        (m.initial === !1 || m.initial === m.animate) &&
        !t.manuallyAnimateOnMount &&
        (P = !1),
      (s = !1),
      P ? r(x) : Promise.resolve()
    );
  }
  function h(p, m) {
    if (i[p].isActive === m) return Promise.resolve();
    (t.variantChildren?.forEach((x) => x.animationState?.setActive(p, m)),
      (i[p].isActive = m));
    const y = c(p);
    for (const x in i) i[x].protectedKeys = {};
    return y;
  }
  return {
    animateChanges: c,
    setActive: h,
    setAnimateFunction: u,
    getState: () => i,
    reset: () => {
      i = Vp();
    },
  };
}
function Dk(t, r) {
  return typeof r == "string" ? r !== t : Array.isArray(r) ? !vy(r, t) : !1;
}
function Er(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Vp() {
  return {
    animate: Er(!0),
    whileInView: Er(),
    whileHover: Er(),
    whileTap: Er(),
    whileDrag: Er(),
    whileFocus: Er(),
    exit: Er(),
  };
}
function Op(t, r) {
  ((t.min = r.min), (t.max = r.max));
}
function tn(t, r) {
  (Op(t.x, r.x), Op(t.y, r.y));
}
function _p(t, r) {
  ((t.translate = r.translate),
    (t.scale = r.scale),
    (t.originPoint = r.originPoint),
    (t.origin = r.origin));
}
const xy = 1e-4,
  Lk = 1 - xy,
  Ik = 1 + xy,
  wy = 0.01,
  Vk = 0 - wy,
  Ok = 0 + wy;
function yt(t) {
  return t.max - t.min;
}
function _k(t, r, i) {
  return Math.abs(t - r) <= i;
}
function Fp(t, r, i, s = 0.5) {
  ((t.origin = s),
    (t.originPoint = Be(r.min, r.max, t.origin)),
    (t.scale = yt(i) / yt(r)),
    (t.translate = Be(i.min, i.max, t.origin) - t.originPoint),
    ((t.scale >= Lk && t.scale <= Ik) || isNaN(t.scale)) && (t.scale = 1),
    ((t.translate >= Vk && t.translate <= Ok) || isNaN(t.translate)) &&
      (t.translate = 0));
}
function Po(t, r, i, s) {
  (Fp(t.x, r.x, i.x, s ? s.originX : void 0),
    Fp(t.y, r.y, i.y, s ? s.originY : void 0));
}
function zp(t, r, i) {
  ((t.min = i.min + r.min), (t.max = t.min + yt(r)));
}
function Fk(t, r, i) {
  (zp(t.x, r.x, i.x), zp(t.y, r.y, i.y));
}
function Bp(t, r, i) {
  ((t.min = r.min - i.min), (t.max = t.min + yt(r)));
}
function Ta(t, r, i) {
  (Bp(t.x, r.x, i.x), Bp(t.y, r.y, i.y));
}
function Up(t, r, i, s, l) {
  return (
    (t -= r),
    (t = Ca(t, 1 / i, s)),
    l !== void 0 && (t = Ca(t, 1 / l, s)),
    t
  );
}
function zk(t, r = 0, i = 1, s = 0.5, l, u = t, c = t) {
  if (
    (xn.test(r) &&
      ((r = parseFloat(r)), (r = Be(c.min, c.max, r / 100) - c.min)),
    typeof r != "number")
  )
    return;
  let h = Be(u.min, u.max, s);
  (t === u && (h -= r),
    (t.min = Up(t.min, r, i, h, l)),
    (t.max = Up(t.max, r, i, h, l)));
}
function Wp(t, r, [i, s, l], u, c) {
  zk(t, r[i], r[s], r[l], r.scale, u, c);
}
const Bk = ["x", "scaleX", "originX"],
  Uk = ["y", "scaleY", "originY"];
function $p(t, r, i, s) {
  (Wp(t.x, r, Bk, i ? i.x : void 0, s ? s.x : void 0),
    Wp(t.y, r, Uk, i ? i.y : void 0, s ? s.y : void 0));
}
function Hp(t) {
  return t.translate === 0 && t.scale === 1;
}
function Sy(t) {
  return Hp(t.x) && Hp(t.y);
}
function Kp(t, r) {
  return t.min === r.min && t.max === r.max;
}
function Wk(t, r) {
  return Kp(t.x, r.x) && Kp(t.y, r.y);
}
function Gp(t, r) {
  return (
    Math.round(t.min) === Math.round(r.min) &&
    Math.round(t.max) === Math.round(r.max)
  );
}
function ky(t, r) {
  return Gp(t.x, r.x) && Gp(t.y, r.y);
}
function Yp(t) {
  return yt(t.x) / yt(t.y);
}
function Xp(t, r) {
  return (
    t.translate === r.translate &&
    t.scale === r.scale &&
    t.originPoint === r.originPoint
  );
}
function zt(t) {
  return [t("x"), t("y")];
}
function $k(t, r, i) {
  let s = "";
  const l = t.x.translate / r.x,
    u = t.y.translate / r.y,
    c = i?.z || 0;
  if (
    ((l || u || c) && (s = `translate3d(${l}px, ${u}px, ${c}px) `),
    (r.x !== 1 || r.y !== 1) && (s += `scale(${1 / r.x}, ${1 / r.y}) `),
    i)
  ) {
    const {
      transformPerspective: m,
      rotate: y,
      rotateX: x,
      rotateY: S,
      skewX: w,
      skewY: R,
    } = i;
    (m && (s = `perspective(${m}px) ${s}`),
      y && (s += `rotate(${y}deg) `),
      x && (s += `rotateX(${x}deg) `),
      S && (s += `rotateY(${S}deg) `),
      w && (s += `skewX(${w}deg) `),
      R && (s += `skewY(${R}deg) `));
  }
  const h = t.x.scale * r.x,
    p = t.y.scale * r.y;
  return ((h !== 1 || p !== 1) && (s += `scale(${h}, ${p})`), s || "none");
}
const by = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  Hk = by.length,
  qp = (t) => (typeof t == "string" ? parseFloat(t) : t),
  Qp = (t) => typeof t == "number" || re.test(t);
function Kk(t, r, i, s, l, u) {
  l
    ? ((t.opacity = Be(0, i.opacity ?? 1, Gk(s))),
      (t.opacityExit = Be(r.opacity ?? 1, 0, Yk(s))))
    : u && (t.opacity = Be(r.opacity ?? 1, i.opacity ?? 1, s));
  for (let c = 0; c < Hk; c++) {
    const h = `border${by[c]}Radius`;
    let p = Zp(r, h),
      m = Zp(i, h);
    if (p === void 0 && m === void 0) continue;
    (p || (p = 0),
      m || (m = 0),
      p === 0 || m === 0 || Qp(p) === Qp(m)
        ? ((t[h] = Math.max(Be(qp(p), qp(m), s), 0)),
          (xn.test(m) || xn.test(p)) && (t[h] += "%"))
        : (t[h] = m));
  }
  (r.rotate || i.rotate) && (t.rotate = Be(r.rotate || 0, i.rotate || 0, s));
}
function Zp(t, r) {
  return t[r] !== void 0 ? t[r] : t.borderRadius;
}
const Gk = Cy(0, 0.5, vg),
  Yk = Cy(0.5, 0.95, Wt);
function Cy(t, r, i) {
  return (s) => (s < t ? 0 : s > r ? 1 : i(Ro(t, r, s)));
}
function Xk(t, r, i) {
  const s = dt(t) ? t : vi(t);
  return (s.start(Zc("", s, r, i)), s.animation);
}
function Lo(t, r, i, s = { passive: !0 }) {
  return (t.addEventListener(r, i, s), () => t.removeEventListener(r, i));
}
const qk = (t, r) => t.depth - r.depth;
class Qk {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(r) {
    (Ic(this.children, r), (this.isDirty = !0));
  }
  remove(r) {
    (Vc(this.children, r), (this.isDirty = !0));
  }
  forEach(r) {
    (this.isDirty && this.children.sort(qk),
      (this.isDirty = !1),
      this.children.forEach(r));
  }
}
function Zk(t, r) {
  const i = gt.now(),
    s = ({ timestamp: l }) => {
      const u = l - i;
      u >= r && (or(s), t(u - r));
    };
  return (Ie.setup(s, !0), () => or(s));
}
function ma(t) {
  return dt(t) ? t.get() : t;
}
class Jk {
  constructor() {
    this.members = [];
  }
  add(r) {
    (Ic(this.members, r), r.scheduleRender());
  }
  remove(r) {
    if (
      (Vc(this.members, r),
      r === this.prevLead && (this.prevLead = void 0),
      r === this.lead)
    ) {
      const i = this.members[this.members.length - 1];
      i && this.promote(i);
    }
  }
  relegate(r) {
    const i = this.members.findIndex((l) => r === l);
    if (i === 0) return !1;
    let s;
    for (let l = i; l >= 0; l--) {
      const u = this.members[l];
      if (u.isPresent !== !1) {
        s = u;
        break;
      }
    }
    return s ? (this.promote(s), !0) : !1;
  }
  promote(r, i) {
    const s = this.lead;
    if (r !== s && ((this.prevLead = s), (this.lead = r), r.show(), s)) {
      (s.instance && s.scheduleRender(), r.scheduleRender());
      const l = s.options.layoutDependency,
        u = r.options.layoutDependency;
      (l !== void 0 && u !== void 0 && l === u) ||
        ((r.resumeFrom = s),
        i && (r.resumeFrom.preserveOpacity = !0),
        s.snapshot &&
          ((r.snapshot = s.snapshot),
          (r.snapshot.latestValues = s.animationValues || s.latestValues)),
        r.root && r.root.isUpdating && (r.isLayoutDirty = !0));
      const { crossfade: h } = r.options;
      h === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((r) => {
      const { options: i, resumingFrom: s } = r;
      (i.onExitComplete && i.onExitComplete(),
        s && s.options.onExitComplete && s.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((r) => {
      r.instance && r.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
const ga = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  Au = ["", "X", "Y", "Z"],
  eb = 1e3;
let tb = 0;
function Mu(t, r, i, s) {
  const { latestValues: l } = r;
  l[t] && ((i[t] = l[t]), r.setStaticValue(t, 0), s && (s[t] = 0));
}
function Ty(t) {
  if (((t.hasCheckedOptimisedAppear = !0), t.root === t)) return;
  const { visualElement: r } = t.options;
  if (!r) return;
  const i = Hg(r);
  if (window.MotionHasOptimisedAnimation(i, "transform")) {
    const { layout: l, layoutId: u } = t.options;
    window.MotionCancelOptimisedAnimation(i, "transform", Ie, !(l || u));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && Ty(s);
}
function Ey({
  attachResizeListener: t,
  defaultParent: r,
  measureScroll: i,
  checkIsScrollRoot: s,
  resetTransform: l,
}) {
  return class {
    constructor(c = {}, h = r?.()) {
      ((this.id = tb++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            this.nodes.forEach(ib),
            this.nodes.forEach(lb),
            this.nodes.forEach(ub),
            this.nodes.forEach(ob));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = c),
        (this.root = h ? h.root || h : this),
        (this.path = h ? [...h.path, h] : []),
        (this.parent = h),
        (this.depth = h ? h.depth + 1 : 0));
      for (let p = 0; p < this.path.length; p++)
        this.path[p].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Qk());
    }
    addEventListener(c, h) {
      return (
        this.eventHandlers.has(c) || this.eventHandlers.set(c, new Fc()),
        this.eventHandlers.get(c).add(h)
      );
    }
    notifyListeners(c, ...h) {
      const p = this.eventHandlers.get(c);
      p && p.notify(...h);
    }
    hasListeners(c) {
      return this.eventHandlers.has(c);
    }
    mount(c) {
      if (this.instance) return;
      ((this.isSVG = ny(c) && !rk(c)), (this.instance = c));
      const { layoutId: h, layout: p, visualElement: m } = this.options;
      if (
        (m && !m.current && m.mount(c),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (p || h) && (this.isLayoutDirty = !0),
        t)
      ) {
        let y,
          x = 0;
        const S = () => (this.root.updateBlockedByResize = !1);
        (Ie.read(() => {
          x = window.innerWidth;
        }),
          t(c, () => {
            const w = window.innerWidth;
            w !== x &&
              ((x = w),
              (this.root.updateBlockedByResize = !0),
              y && y(),
              (y = Zk(S, 250)),
              ga.hasAnimatedSinceResize &&
                ((ga.hasAnimatedSinceResize = !1), this.nodes.forEach(tm)));
          }));
      }
      (h && this.root.registerSharedNode(h, this),
        this.options.animate !== !1 &&
          m &&
          (h || p) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: y,
              hasLayoutChanged: x,
              hasRelativeLayoutChanged: S,
              layout: w,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const R =
                  this.options.transition || m.getDefaultTransition() || pb,
                { onLayoutAnimationStart: P, onLayoutAnimationComplete: E } =
                  m.getProps(),
                I = !this.targetLayout || !ky(this.targetLayout, w),
                D = !x && S;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                D ||
                (x && (I || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const V = { ...Qc(R, "layout"), onPlay: P, onComplete: E };
                ((m.shouldReduceMotion || this.options.layoutRoot) &&
                  ((V.delay = 0), (V.type = !1)),
                  this.startAnimation(V),
                  this.setAnimationOrigin(y, D));
              } else
                (x || tm(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = w;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const c = this.getStack();
      (c && c.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        or(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(cb),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: c } = this.options;
      return c && c.getProps().transformTemplate;
    }
    willUpdate(c = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Ty(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const x = this.path[y];
        ((x.shouldResetTransform = !0),
          x.updateScroll("snapshot"),
          x.options.layoutRoot && x.willUpdate(!1));
      }
      const { layoutId: h, layout: p } = this.options;
      if (h === void 0 && !p) return;
      const m = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = m
        ? m(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        c && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(Jp));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(em);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(ab),
            this.nodes.forEach(nb),
            this.nodes.forEach(rb))
          : this.nodes.forEach(em),
        this.clearAllSnapshots());
      const h = gt.now();
      ((ot.delta = wn(0, 1e3 / 60, h - ot.timestamp)),
        (ot.timestamp = h),
        (ot.isProcessing = !0),
        bu.update.process(ot),
        bu.preRender.process(ot),
        bu.render.process(ot),
        (ot.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), nd.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(sb), this.sharedNodes.forEach(db));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        Ie.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Ie.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !yt(this.snapshot.measuredBox.x) &&
          !yt(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
      const c = this.layout;
      ((this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = Ze()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: h } = this.options;
      h &&
        h.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          c ? c.layoutBox : void 0,
        );
    }
    updateScroll(c = "measure") {
      let h = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === c &&
          (h = !1),
        h && this.instance)
      ) {
        const p = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: c,
          isRoot: p,
          offset: i(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : p,
        };
      }
    }
    resetTransform() {
      if (!l) return;
      const c =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        h = this.projectionDelta && !Sy(this.projectionDelta),
        p = this.getTransformTemplate(),
        m = p ? p(this.latestValues, "") : void 0,
        y = m !== this.prevTransformTemplateValue;
      c &&
        this.instance &&
        (h || Nr(this.latestValues) || y) &&
        (l(this.instance, m),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(c = !0) {
      const h = this.measurePageBox();
      let p = this.removeElementScroll(h);
      return (
        c && (p = this.removeTransform(p)),
        mb(p),
        {
          animationId: this.root.animationId,
          measuredBox: h,
          layoutBox: p,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: c } = this.options;
      if (!c) return Ze();
      const h = c.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(gb))) {
        const { scroll: m } = this.root;
        m && (hi(h.x, m.offset.x), hi(h.y, m.offset.y));
      }
      return h;
    }
    removeElementScroll(c) {
      const h = Ze();
      if ((tn(h, c), this.scroll?.wasRoot)) return h;
      for (let p = 0; p < this.path.length; p++) {
        const m = this.path[p],
          { scroll: y, options: x } = m;
        m !== this.root &&
          y &&
          x.layoutScroll &&
          (y.wasRoot && tn(h, c), hi(h.x, y.offset.x), hi(h.y, y.offset.y));
      }
      return h;
    }
    applyTransform(c, h = !1) {
      const p = Ze();
      tn(p, c);
      for (let m = 0; m < this.path.length; m++) {
        const y = this.path[m];
        (!h &&
          y.options.layoutScroll &&
          y.scroll &&
          y !== y.root &&
          pi(p, { x: -y.scroll.offset.x, y: -y.scroll.offset.y }),
          Nr(y.latestValues) && pi(p, y.latestValues));
      }
      return (Nr(this.latestValues) && pi(p, this.latestValues), p);
    }
    removeTransform(c) {
      const h = Ze();
      tn(h, c);
      for (let p = 0; p < this.path.length; p++) {
        const m = this.path[p];
        if (!m.instance || !Nr(m.latestValues)) continue;
        hc(m.latestValues) && m.updateSnapshot();
        const y = Ze(),
          x = m.measurePageBox();
        (tn(y, x),
          $p(h, m.latestValues, m.snapshot ? m.snapshot.layoutBox : void 0, y));
      }
      return (Nr(this.latestValues) && $p(h, this.latestValues), h);
    }
    setTargetDelta(c) {
      ((this.targetDelta = c),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(c) {
      this.options = {
        ...this.options,
        ...c,
        crossfade: c.crossfade !== void 0 ? c.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== ot.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(c = !1) {
      const h = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = h.isSharedProjectionDirty));
      const p = !!this.resumingFrom || this !== h;
      if (
        !(
          c ||
          (p && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: y, layoutId: x } = this.options;
      if (!this.layout || !(y || x)) return;
      this.resolvedRelativeTargetAt = ot.timestamp;
      const S = this.getClosestProjectingParent();
      (S &&
        this.linkedParentVersion !== S.layoutVersion &&
        !S.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (S && S.layout
            ? this.createRelativeTarget(
                S,
                this.layout.layoutBox,
                S.layout.layoutBox,
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Ze()), (this.targetWithTransforms = Ze())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              Fk(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : tn(this.target, this.layout.layoutBox),
                uy(this.target, this.targetDelta))
              : tn(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            S &&
            !!S.resumingFrom == !!this.resumingFrom &&
            !S.options.layoutScroll &&
            S.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(S, this.target, S.target)
              : (this.relativeParent = this.relativeTarget = void 0))));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          hc(this.parent.latestValues) ||
          ly(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(c, h, p) {
      ((this.relativeParent = c),
        (this.linkedParentVersion = c.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Ze()),
        (this.relativeTargetOrigin = Ze()),
        Ta(this.relativeTargetOrigin, h, p),
        tn(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const c = this.getLead(),
        h = !!this.resumingFrom || this !== c;
      let p = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1),
        h &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (p = !1),
        this.resolvedRelativeTargetAt === ot.timestamp && (p = !1),
        p)
      )
        return;
      const { layout: m, layoutId: y } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(m || y))
      )
        return;
      tn(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x,
        S = this.treeScale.y;
      (pk(this.layoutCorrected, this.treeScale, this.path, h),
        c.layout &&
          !c.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((c.target = c.layout.layoutBox), (c.targetWithTransforms = Ze())));
      const { target: w } = c;
      if (!w) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (_p(this.prevProjectionDelta.x, this.projectionDelta.x),
          _p(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Po(this.projectionDelta, this.layoutCorrected, w, this.latestValues),
        (this.treeScale.x !== x ||
          this.treeScale.y !== S ||
          !Xp(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Xp(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", w)));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(c = !0) {
      if ((this.options.visualElement?.scheduleRender(), c)) {
        const h = this.getStack();
        h && h.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = fi()),
        (this.projectionDelta = fi()),
        (this.projectionDeltaWithTransform = fi()));
    }
    setAnimationOrigin(c, h = !1) {
      const p = this.snapshot,
        m = p ? p.latestValues : {},
        y = { ...this.latestValues },
        x = fi();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !h));
      const S = Ze(),
        w = p ? p.source : void 0,
        R = this.layout ? this.layout.source : void 0,
        P = w !== R,
        E = this.getStack(),
        I = !E || E.members.length <= 1,
        D = !!(P && !I && this.options.crossfade === !0 && !this.path.some(hb));
      this.animationProgress = 0;
      let V;
      ((this.mixTargetDelta = ($) => {
        const W = $ / 1e3;
        (nm(x.x, c.x, W),
          nm(x.y, c.y, W),
          this.setTargetDelta(x),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Ta(S, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            fb(this.relativeTarget, this.relativeTargetOrigin, S, W),
            V && Wk(this.relativeTarget, V) && (this.isProjectionDirty = !1),
            V || (V = Ze()),
            tn(V, this.relativeTarget)),
          P &&
            ((this.animationValues = y), Kk(y, m, this.latestValues, W, D, I)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = W));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(c) {
      (this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (or(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = Ie.update(() => {
          ((ga.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = vi(0)),
            (this.currentAnimation = Xk(this.motionValue, [0, 1e3], {
              ...c,
              velocity: 0,
              isSync: !0,
              onUpdate: (h) => {
                (this.mixTargetDelta(h), c.onUpdate && c.onUpdate(h));
              },
              onStop: () => {},
              onComplete: () => {
                (c.onComplete && c.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const c = this.getStack();
      (c && c.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(eb),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const c = this.getLead();
      let {
        targetWithTransforms: h,
        target: p,
        layout: m,
        latestValues: y,
      } = c;
      if (!(!h || !p || !m)) {
        if (
          this !== c &&
          this.layout &&
          m &&
          Py(this.options.animationType, this.layout.layoutBox, m.layoutBox)
        ) {
          p = this.target || Ze();
          const x = yt(this.layout.layoutBox.x);
          ((p.x.min = c.target.x.min), (p.x.max = p.x.min + x));
          const S = yt(this.layout.layoutBox.y);
          ((p.y.min = c.target.y.min), (p.y.max = p.y.min + S));
        }
        (tn(h, p),
          pi(h, y),
          Po(this.projectionDeltaWithTransform, this.layoutCorrected, h, y));
      }
    }
    registerSharedNode(c, h) {
      (this.sharedNodes.has(c) || this.sharedNodes.set(c, new Jk()),
        this.sharedNodes.get(c).add(h));
      const m = h.options.initialPromotionConfig;
      h.promote({
        transition: m ? m.transition : void 0,
        preserveFollowOpacity:
          m && m.shouldPreserveFollowOpacity
            ? m.shouldPreserveFollowOpacity(h)
            : void 0,
      });
    }
    isLead() {
      const c = this.getStack();
      return c ? c.lead === this : !0;
    }
    getLead() {
      const { layoutId: c } = this.options;
      return c ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: c } = this.options;
      return c ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: c } = this.options;
      if (c) return this.root.sharedNodes.get(c);
    }
    promote({ needsReset: c, transition: h, preserveFollowOpacity: p } = {}) {
      const m = this.getStack();
      (m && m.promote(this, p),
        c && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        h && this.setOptions({ transition: h }));
    }
    relegate() {
      const c = this.getStack();
      return c ? c.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: c } = this.options;
      if (!c) return;
      let h = !1;
      const { latestValues: p } = c;
      if (
        ((p.z ||
          p.rotate ||
          p.rotateX ||
          p.rotateY ||
          p.rotateZ ||
          p.skewX ||
          p.skewY) &&
          (h = !0),
        !h)
      )
        return;
      const m = {};
      p.z && Mu("z", c, m, this.animationValues);
      for (let y = 0; y < Au.length; y++)
        (Mu(`rotate${Au[y]}`, c, m, this.animationValues),
          Mu(`skew${Au[y]}`, c, m, this.animationValues));
      c.render();
      for (const y in m)
        (c.setStaticValue(y, m[y]),
          this.animationValues && (this.animationValues[y] = m[y]));
      c.scheduleRender();
    }
    applyProjectionStyles(c, h) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        c.visibility = "hidden";
        return;
      }
      const p = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (c.visibility = ""),
          (c.opacity = ""),
          (c.pointerEvents = ma(h?.pointerEvents) || ""),
          (c.transform = p ? p(this.latestValues, "") : "none"));
        return;
      }
      const m = this.getLead();
      if (!this.projectionDelta || !this.layout || !m.target) {
        (this.options.layoutId &&
          ((c.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (c.pointerEvents = ma(h?.pointerEvents) || "")),
          this.hasProjected &&
            !Nr(this.latestValues) &&
            ((c.transform = p ? p({}, "") : "none"), (this.hasProjected = !1)));
        return;
      }
      c.visibility = "";
      const y = m.animationValues || m.latestValues;
      this.applyTransformsToTarget();
      let x = $k(this.projectionDeltaWithTransform, this.treeScale, y);
      (p && (x = p(y, x)), (c.transform = x));
      const { x: S, y: w } = this.projectionDelta;
      ((c.transformOrigin = `${S.origin * 100}% ${w.origin * 100}% 0`),
        m.animationValues
          ? (c.opacity =
              m === this
                ? (y.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : y.opacityExit)
          : (c.opacity =
              m === this
                ? y.opacity !== void 0
                  ? y.opacity
                  : ""
                : y.opacityExit !== void 0
                  ? y.opacityExit
                  : 0));
      for (const R in mc) {
        if (y[R] === void 0) continue;
        const { correct: P, applyTo: E, isCSSVariable: I } = mc[R],
          D = x === "none" ? y[R] : P(y[R], m);
        if (E) {
          const V = E.length;
          for (let $ = 0; $ < V; $++) c[E[$]] = D;
        } else
          I ? (this.options.visualElement.renderState.vars[R] = D) : (c[R] = D);
      }
      this.options.layoutId &&
        (c.pointerEvents = m === this ? ma(h?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((c) => c.currentAnimation?.stop()),
        this.root.nodes.forEach(Jp),
        this.root.sharedNodes.clear());
    }
  };
}
function nb(t) {
  t.updateLayout();
}
function rb(t) {
  const r = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && r && t.hasListeners("didUpdate")) {
    const { layoutBox: i, measuredBox: s } = t.layout,
      { animationType: l } = t.options,
      u = r.source !== t.layout.source;
    l === "size"
      ? zt((y) => {
          const x = u ? r.measuredBox[y] : r.layoutBox[y],
            S = yt(x);
          ((x.min = i[y].min), (x.max = x.min + S));
        })
      : Py(l, r.layoutBox, i) &&
        zt((y) => {
          const x = u ? r.measuredBox[y] : r.layoutBox[y],
            S = yt(i[y]);
          ((x.max = x.min + S),
            t.relativeTarget &&
              !t.currentAnimation &&
              ((t.isProjectionDirty = !0),
              (t.relativeTarget[y].max = t.relativeTarget[y].min + S)));
        });
    const c = fi();
    Po(c, i, r.layoutBox);
    const h = fi();
    u ? Po(h, t.applyTransform(s, !0), r.measuredBox) : Po(h, i, r.layoutBox);
    const p = !Sy(c);
    let m = !1;
    if (!t.resumeFrom) {
      const y = t.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: x, layout: S } = y;
        if (x && S) {
          const w = Ze();
          Ta(w, r.layoutBox, x.layoutBox);
          const R = Ze();
          (Ta(R, i, S.layoutBox),
            ky(w, R) || (m = !0),
            y.options.layoutRoot &&
              ((t.relativeTarget = R),
              (t.relativeTargetOrigin = w),
              (t.relativeParent = y)));
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: i,
      snapshot: r,
      delta: h,
      layoutDelta: c,
      hasLayoutChanged: p,
      hasRelativeLayoutChanged: m,
    });
  } else if (t.isLead()) {
    const { onExitComplete: i } = t.options;
    i && i();
  }
  t.options.transition = void 0;
}
function ib(t) {
  t.parent &&
    (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
    t.isSharedProjectionDirty ||
      (t.isSharedProjectionDirty = !!(
        t.isProjectionDirty ||
        t.parent.isProjectionDirty ||
        t.parent.isSharedProjectionDirty
      )),
    t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function ob(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function sb(t) {
  t.clearSnapshot();
}
function Jp(t) {
  t.clearMeasurements();
}
function em(t) {
  t.isLayoutDirty = !1;
}
function ab(t) {
  const { visualElement: r } = t.options;
  (r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"),
    t.resetTransform());
}
function tm(t) {
  (t.finishAnimation(),
    (t.targetDelta = t.relativeTarget = t.target = void 0),
    (t.isProjectionDirty = !0));
}
function lb(t) {
  t.resolveTargetDelta();
}
function ub(t) {
  t.calcProjection();
}
function cb(t) {
  t.resetSkewAndRotation();
}
function db(t) {
  t.removeLeadSnapshot();
}
function nm(t, r, i) {
  ((t.translate = Be(r.translate, 0, i)),
    (t.scale = Be(r.scale, 1, i)),
    (t.origin = r.origin),
    (t.originPoint = r.originPoint));
}
function rm(t, r, i, s) {
  ((t.min = Be(r.min, i.min, s)), (t.max = Be(r.max, i.max, s)));
}
function fb(t, r, i, s) {
  (rm(t.x, r.x, i.x, s), rm(t.y, r.y, i.y, s));
}
function hb(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const pb = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  im = (t) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(t),
  om = im("applewebkit/") && !im("chrome/") ? Math.round : Wt;
function sm(t) {
  ((t.min = om(t.min)), (t.max = om(t.max)));
}
function mb(t) {
  (sm(t.x), sm(t.y));
}
function Py(t, r, i) {
  return (
    t === "position" || (t === "preserve-aspect" && !_k(Yp(r), Yp(i), 0.2))
  );
}
function gb(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const yb = Ey({
    attachResizeListener: (t, r) => Lo(t, "resize", r),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Du = { current: void 0 },
  jy = Ey({
    measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
    defaultParent: () => {
      if (!Du.current) {
        const t = new yb({});
        (t.mount(window), t.setOptions({ layoutScroll: !0 }), (Du.current = t));
      }
      return Du.current;
    },
    resetTransform: (t, r) => {
      t.style.transform = r !== void 0 ? r : "none";
    },
    checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed",
  }),
  ld = b.createContext({
    transformPagePoint: (t) => t,
    isStatic: !1,
    reducedMotion: "never",
  });
function am(t, r) {
  if (typeof t == "function") return t(r);
  t != null && (t.current = r);
}
function vb(...t) {
  return (r) => {
    let i = !1;
    const s = t.map((l) => {
      const u = am(l, r);
      return (!i && typeof u == "function" && (i = !0), u);
    });
    if (i)
      return () => {
        for (let l = 0; l < s.length; l++) {
          const u = s[l];
          typeof u == "function" ? u() : am(t[l], null);
        }
      };
  };
}
function xb(...t) {
  return b.useCallback(vb(...t), t);
}
class wb extends b.Component {
  getSnapshotBeforeUpdate(r) {
    const i = this.props.childRef.current;
    if (i && r.isPresent && !this.props.isPresent) {
      const s = i.offsetParent,
        l = (dc(s) && s.offsetWidth) || 0,
        u = (dc(s) && s.offsetHeight) || 0,
        c = this.props.sizeRef.current;
      ((c.height = i.offsetHeight || 0),
        (c.width = i.offsetWidth || 0),
        (c.top = i.offsetTop),
        (c.left = i.offsetLeft),
        (c.right = l - c.width - c.left),
        (c.bottom = u - c.height - c.top));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function Sb({ children: t, isPresent: r, anchorX: i, anchorY: s, root: l }) {
  const u = b.useId(),
    c = b.useRef(null),
    h = b.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: p } = b.useContext(ld),
    m = t.props?.ref ?? t?.ref,
    y = xb(c, m);
  return (
    b.useInsertionEffect(() => {
      const {
        width: x,
        height: S,
        top: w,
        left: R,
        right: P,
        bottom: E,
      } = h.current;
      if (r || !c.current || !x || !S) return;
      const I = i === "left" ? `left: ${R}` : `right: ${P}`,
        D = s === "bottom" ? `bottom: ${E}` : `top: ${w}`;
      c.current.dataset.motionPopId = u;
      const V = document.createElement("style");
      p && (V.nonce = p);
      const $ = l ?? document.head;
      return (
        $.appendChild(V),
        V.sheet &&
          V.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${x}px !important;
            height: ${S}px !important;
            ${I}px !important;
            ${D}px !important;
          }
        `),
        () => {
          $.contains(V) && $.removeChild(V);
        }
      );
    }, [r]),
    g.jsx(wb, {
      isPresent: r,
      childRef: c,
      sizeRef: h,
      children: b.cloneElement(t, { ref: y }),
    })
  );
}
const kb = ({
  children: t,
  initial: r,
  isPresent: i,
  onExitComplete: s,
  custom: l,
  presenceAffectsLayout: u,
  mode: c,
  anchorX: h,
  anchorY: p,
  root: m,
}) => {
  const y = Lc(bb),
    x = b.useId();
  let S = !0,
    w = b.useMemo(
      () => (
        (S = !1),
        {
          id: x,
          initial: r,
          isPresent: i,
          custom: l,
          onExitComplete: (R) => {
            y.set(R, !0);
            for (const P of y.values()) if (!P) return;
            s && s();
          },
          register: (R) => (y.set(R, !1), () => y.delete(R)),
        }
      ),
      [i, y, s],
    );
  return (
    u && S && (w = { ...w }),
    b.useMemo(() => {
      y.forEach((R, P) => y.set(P, !1));
    }, [i]),
    b.useEffect(() => {
      !i && !y.size && s && s();
    }, [i]),
    c === "popLayout" &&
      (t = g.jsx(Sb, {
        isPresent: i,
        anchorX: h,
        anchorY: p,
        root: m,
        children: t,
      })),
    g.jsx(Ra.Provider, { value: w, children: t })
  );
};
function bb() {
  return new Map();
}
function Ny(t = !0) {
  const r = b.useContext(Ra);
  if (r === null) return [!0, null];
  const { isPresent: i, onExitComplete: s, register: l } = r,
    u = b.useId();
  b.useEffect(() => {
    if (t) return l(u);
  }, [t]);
  const c = b.useCallback(() => t && s && s(u), [u, s, t]);
  return !i && s ? [!1, c] : [!0];
}
const oa = (t) => t.key || "";
function lm(t) {
  const r = [];
  return (
    b.Children.forEach(t, (i) => {
      b.isValidElement(i) && r.push(i);
    }),
    r
  );
}
const Ry = ({
    children: t,
    custom: r,
    initial: i = !0,
    onExitComplete: s,
    presenceAffectsLayout: l = !0,
    mode: u = "sync",
    propagate: c = !1,
    anchorX: h = "left",
    anchorY: p = "top",
    root: m,
  }) => {
    const [y, x] = Ny(c),
      S = b.useMemo(() => lm(t), [t]),
      w = c && !y ? [] : S.map(oa),
      R = b.useRef(!0),
      P = b.useRef(S),
      E = Lc(() => new Map()),
      I = b.useRef(new Set()),
      [D, V] = b.useState(S),
      [$, W] = b.useState(S);
    ag(() => {
      ((R.current = !1), (P.current = S));
      for (let _ = 0; _ < $.length; _++) {
        const ie = oa($[_]);
        w.includes(ie)
          ? (E.delete(ie), I.current.delete(ie))
          : E.get(ie) !== !0 && E.set(ie, !1);
      }
    }, [$, w.length, w.join("-")]);
    const q = [];
    if (S !== D) {
      let _ = [...S];
      for (let ie = 0; ie < $.length; ie++) {
        const pe = $[ie],
          Pe = oa(pe);
        w.includes(Pe) || (_.splice(ie, 0, pe), q.push(pe));
      }
      return (u === "wait" && q.length && (_ = q), W(lm(_)), V(S), null);
    }
    const { forceRender: le } = b.useContext(Dc);
    return g.jsx(g.Fragment, {
      children: $.map((_) => {
        const ie = oa(_),
          pe = c && !y ? !1 : S === $ || w.includes(ie),
          Pe = () => {
            if (I.current.has(ie)) return;
            if ((I.current.add(ie), E.has(ie))) E.set(ie, !0);
            else return;
            let be = !0;
            (E.forEach((Ne) => {
              Ne || (be = !1);
            }),
              be && (le?.(), W(P.current), c && x?.(), s && s()));
          };
        return g.jsx(
          kb,
          {
            isPresent: pe,
            initial: !R.current || i ? void 0 : !1,
            custom: r,
            presenceAffectsLayout: l,
            mode: u,
            root: m,
            onExitComplete: pe ? void 0 : Pe,
            anchorX: h,
            anchorY: p,
            children: _,
          },
          ie,
        );
      }),
    });
  },
  Ay = b.createContext({ strict: !1 }),
  um = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let cm = !1;
function Cb() {
  if (cm) return;
  const t = {};
  for (const r in um) t[r] = { isEnabled: (i) => um[r].some((s) => !!i[s]) };
  (oy(t), (cm = !0));
}
function My() {
  return (Cb(), ck());
}
function Tb(t) {
  const r = My();
  for (const i in t) r[i] = { ...r[i], ...t[i] };
  oy(r);
}
const Eb = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function Ea(t) {
  return (
    t.startsWith("while") ||
    (t.startsWith("drag") && t !== "draggable") ||
    t.startsWith("layout") ||
    t.startsWith("onTap") ||
    t.startsWith("onPan") ||
    t.startsWith("onLayout") ||
    Eb.has(t)
  );
}
let Dy = (t) => !Ea(t);
function Pb(t) {
  typeof t == "function" && (Dy = (r) => (r.startsWith("on") ? !Ea(r) : t(r)));
}
try {
  Pb(require("@emotion/is-prop-valid").default);
} catch {}
function jb(t, r, i) {
  const s = {};
  for (const l in t)
    (l === "values" && typeof t.values == "object") ||
      ((Dy(l) ||
        (i === !0 && Ea(l)) ||
        (!r && !Ea(l)) ||
        (t.draggable && l.startsWith("onDrag"))) &&
        (s[l] = t[l]));
  return s;
}
const Da = b.createContext({});
function Nb(t, r) {
  if (Ma(t)) {
    const { initial: i, animate: s } = t;
    return {
      initial: i === !1 || Do(i) ? i : void 0,
      animate: Do(s) ? s : void 0,
    };
  }
  return t.inherit !== !1 ? r : {};
}
function Rb(t) {
  const { initial: r, animate: i } = Nb(t, b.useContext(Da));
  return b.useMemo(() => ({ initial: r, animate: i }), [dm(r), dm(i)]);
}
function dm(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const ud = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Ly(t, r, i) {
  for (const s in r) !dt(r[s]) && !fy(s, i) && (t[s] = r[s]);
}
function Ab({ transformTemplate: t }, r) {
  return b.useMemo(() => {
    const i = ud();
    return (sd(i, r, t), Object.assign({}, i.vars, i.style));
  }, [r]);
}
function Mb(t, r) {
  const i = t.style || {},
    s = {};
  return (Ly(s, i, t), Object.assign(s, Ab(t, r)), s);
}
function Db(t, r) {
  const i = {},
    s = Mb(t, r);
  return (
    t.drag &&
      t.dragListener !== !1 &&
      ((i.draggable = !1),
      (s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none"),
      (s.touchAction =
        t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`)),
    t.tabIndex === void 0 &&
      (t.onTap || t.onTapStart || t.whileTap) &&
      (i.tabIndex = 0),
    (i.style = s),
    i
  );
}
const Iy = () => ({ ...ud(), attrs: {} });
function Lb(t, r, i, s) {
  const l = b.useMemo(() => {
    const u = Iy();
    return (
      hy(u, r, my(s), t.transformTemplate, t.style),
      { ...u.attrs, style: { ...u.style } }
    );
  }, [r]);
  if (t.style) {
    const u = {};
    (Ly(u, t.style, t), (l.style = { ...u, ...l.style }));
  }
  return l;
}
const Ib = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function cd(t) {
  return typeof t != "string" || t.includes("-")
    ? !1
    : !!(Ib.indexOf(t) > -1 || /[A-Z]/u.test(t));
}
function Vb(t, r, i, { latestValues: s }, l, u = !1, c) {
  const p = ((c ?? cd(t)) ? Lb : Db)(r, s, l, t),
    m = jb(r, typeof t == "string", u),
    y = t !== b.Fragment ? { ...m, ...p, ref: i } : {},
    { children: x } = r,
    S = b.useMemo(() => (dt(x) ? x.get() : x), [x]);
  return b.createElement(t, { ...y, children: S });
}
function Ob({ scrapeMotionValuesFromProps: t, createRenderState: r }, i, s, l) {
  return { latestValues: _b(i, s, l, t), renderState: r() };
}
function _b(t, r, i, s) {
  const l = {},
    u = s(t, {});
  for (const S in u) l[S] = ma(u[S]);
  let { initial: c, animate: h } = t;
  const p = Ma(t),
    m = iy(t);
  r &&
    m &&
    !p &&
    t.inherit !== !1 &&
    (c === void 0 && (c = r.initial), h === void 0 && (h = r.animate));
  let y = i ? i.initial === !1 : !1;
  y = y || c === !1;
  const x = y ? h : c;
  if (x && typeof x != "boolean" && !Aa(x)) {
    const S = Array.isArray(x) ? x : [x];
    for (let w = 0; w < S.length; w++) {
      const R = Jc(t, S[w]);
      if (R) {
        const { transitionEnd: P, transition: E, ...I } = R;
        for (const D in I) {
          let V = I[D];
          if (Array.isArray(V)) {
            const $ = y ? V.length - 1 : 0;
            V = V[$];
          }
          V !== null && (l[D] = V);
        }
        for (const D in P) l[D] = P[D];
      }
    }
  }
  return l;
}
const Vy = (t) => (r, i) => {
    const s = b.useContext(Da),
      l = b.useContext(Ra),
      u = () => Ob(t, r, s, l);
    return i ? u() : Lc(u);
  },
  Fb = Vy({ scrapeMotionValuesFromProps: ad, createRenderState: ud }),
  zb = Vy({ scrapeMotionValuesFromProps: gy, createRenderState: Iy }),
  Bb = Symbol.for("motionComponentSymbol");
function Ub(t, r, i) {
  const s = b.useRef(i);
  b.useInsertionEffect(() => {
    s.current = i;
  });
  const l = b.useRef(null);
  return b.useCallback(
    (u) => {
      (u && t.onMount?.(u), r && (u ? r.mount(u) : r.unmount()));
      const c = s.current;
      if (typeof c == "function")
        if (u) {
          const h = c(u);
          typeof h == "function" && (l.current = h);
        } else l.current ? (l.current(), (l.current = null)) : c(u);
      else c && (c.current = u);
    },
    [r],
  );
}
const Oy = b.createContext({});
function Co(t) {
  return (
    t &&
    typeof t == "object" &&
    Object.prototype.hasOwnProperty.call(t, "current")
  );
}
function Wb(t, r, i, s, l, u) {
  const { visualElement: c } = b.useContext(Da),
    h = b.useContext(Ay),
    p = b.useContext(Ra),
    m = b.useContext(ld).reducedMotion,
    y = b.useRef(null),
    x = b.useRef(!1);
  ((s = s || h.renderer),
    !y.current &&
      s &&
      ((y.current = s(t, {
        visualState: r,
        parent: c,
        props: i,
        presenceContext: p,
        blockInitialAnimation: p ? p.initial === !1 : !1,
        reducedMotionConfig: m,
        isSVG: u,
      })),
      x.current && y.current && (y.current.manuallyAnimateOnMount = !0)));
  const S = y.current,
    w = b.useContext(Oy);
  S &&
    !S.projection &&
    l &&
    (S.type === "html" || S.type === "svg") &&
    $b(y.current, i, l, w);
  const R = b.useRef(!1);
  b.useInsertionEffect(() => {
    S && R.current && S.update(i, p);
  });
  const P = i[$g],
    E = b.useRef(
      !!P &&
        !window.MotionHandoffIsComplete?.(P) &&
        window.MotionHasOptimisedAnimation?.(P),
    );
  return (
    ag(() => {
      ((x.current = !0),
        S &&
          ((R.current = !0),
          (window.MotionIsMounted = !0),
          S.updateFeatures(),
          S.scheduleRenderMicrotask(),
          E.current && S.animationState && S.animationState.animateChanges()));
    }),
    b.useEffect(() => {
      S &&
        (!E.current && S.animationState && S.animationState.animateChanges(),
        E.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(P);
          }),
          (E.current = !1)),
        (S.enteringChildren = void 0));
    }),
    S
  );
}
function $b(t, r, i, s) {
  const {
    layoutId: l,
    layout: u,
    drag: c,
    dragConstraints: h,
    layoutScroll: p,
    layoutRoot: m,
    layoutCrossfade: y,
  } = r;
  ((t.projection = new i(
    t.latestValues,
    r["data-framer-portal-id"] ? void 0 : _y(t.parent),
  )),
    t.projection.setOptions({
      layoutId: l,
      layout: u,
      alwaysMeasureLayout: !!c || (h && Co(h)),
      visualElement: t,
      animationType: typeof u == "string" ? u : "both",
      initialPromotionConfig: s,
      crossfade: y,
      layoutScroll: p,
      layoutRoot: m,
    }));
}
function _y(t) {
  if (t) return t.options.allowProjection !== !1 ? t.projection : _y(t.parent);
}
function Lu(t, { forwardMotionProps: r = !1, type: i } = {}, s, l) {
  s && Tb(s);
  const u = i ? i === "svg" : cd(t),
    c = u ? zb : Fb;
  function h(m, y) {
    let x;
    const S = { ...b.useContext(ld), ...m, layoutId: Hb(m) },
      { isStatic: w } = S,
      R = Rb(m),
      P = c(m, w);
    if (!w && sg) {
      Kb();
      const E = Gb(S);
      ((x = E.MeasureLayout),
        (R.visualElement = Wb(t, P, S, l, E.ProjectionNode, u)));
    }
    return g.jsxs(Da.Provider, {
      value: R,
      children: [
        x && R.visualElement
          ? g.jsx(x, { visualElement: R.visualElement, ...S })
          : null,
        Vb(t, m, Ub(P, R.visualElement, y), P, w, r, u),
      ],
    });
  }
  h.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const p = b.forwardRef(h);
  return ((p[Bb] = t), p);
}
function Hb({ layoutId: t }) {
  const r = b.useContext(Dc).id;
  return r && t !== void 0 ? r + "-" + t : t;
}
function Kb(t, r) {
  b.useContext(Ay).strict;
}
function Gb(t) {
  const r = My(),
    { drag: i, layout: s } = r;
  if (!i && !s) return {};
  const l = { ...i, ...s };
  return {
    MeasureLayout:
      i?.isEnabled(t) || s?.isEnabled(t) ? l.MeasureLayout : void 0,
    ProjectionNode: l.ProjectionNode,
  };
}
function Yb(t, r) {
  if (typeof Proxy > "u") return Lu;
  const i = new Map(),
    s = (u, c) => Lu(u, c, t, r),
    l = (u, c) => s(u, c);
  return new Proxy(l, {
    get: (u, c) =>
      c === "create"
        ? s
        : (i.has(c) || i.set(c, Lu(c, void 0, t, r)), i.get(c)),
  });
}
const Xb = (t, r) =>
  (r.isSVG ?? cd(t))
    ? new Pk(r)
    : new Sk(r, { allowProjection: t !== b.Fragment });
class qb extends cr {
  constructor(r) {
    (super(r), r.animationState || (r.animationState = Mk(r)));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    Aa(r) && (this.unmountControls = r.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: r } = this.node.getProps(),
      { animate: i } = this.node.prevProps || {};
    r !== i && this.updateAnimationControlsSubscription();
  }
  unmount() {
    (this.node.animationState.reset(), this.unmountControls?.());
  }
}
let Qb = 0;
class Zb extends cr {
  constructor() {
    (super(...arguments), (this.id = Qb++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: r, onExitComplete: i } = this.node.presenceContext,
      { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || r === s) return;
    const l = this.node.animationState.setActive("exit", !r);
    i &&
      !r &&
      l.then(() => {
        i(this.id);
      });
  }
  mount() {
    const { register: r, onExitComplete: i } = this.node.presenceContext || {};
    (i && i(this.id), r && (this.unmount = r(this.id)));
  }
  unmount() {}
}
const Jb = { animation: { Feature: qb }, exit: { Feature: Zb } };
function zo(t) {
  return { point: { x: t.pageX, y: t.pageY } };
}
const eC = (t) => (r) => rd(r) && t(r, zo(r));
function jo(t, r, i, s) {
  return Lo(t, r, eC(i), s);
}
const Fy = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
  fm = (t, r) => Math.abs(t - r);
function tC(t, r) {
  const i = fm(t.x, r.x),
    s = fm(t.y, r.y);
  return Math.sqrt(i ** 2 + s ** 2);
}
const hm = new Set(["auto", "scroll"]);
class zy {
  constructor(
    r,
    i,
    {
      transformPagePoint: s,
      contextWindow: l = window,
      dragSnapToOrigin: u = !1,
      distanceThreshold: c = 3,
      element: h,
    } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (w) => {
        this.handleScroll(w.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const w = Vu(this.lastMoveEventInfo, this.history),
          R = this.startEvent !== null,
          P = tC(w.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!R && !P) return;
        const { point: E } = w,
          { timestamp: I } = ot;
        this.history.push({ ...E, timestamp: I });
        const { onStart: D, onMove: V } = this.handlers;
        (R ||
          (D && D(this.lastMoveEvent, w),
          (this.startEvent = this.lastMoveEvent)),
          V && V(this.lastMoveEvent, w));
      }),
      (this.handlePointerMove = (w, R) => {
        ((this.lastMoveEvent = w),
          (this.lastMoveEventInfo = Iu(R, this.transformPagePoint)),
          Ie.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (w, R) => {
        this.end();
        const { onEnd: P, onSessionEnd: E, resumeAnimation: I } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && I && I(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const D = Vu(
          w.type === "pointercancel"
            ? this.lastMoveEventInfo
            : Iu(R, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && P && P(w, D), E && E(w, D));
      }),
      !rd(r))
    )
      return;
    ((this.dragSnapToOrigin = u),
      (this.handlers = i),
      (this.transformPagePoint = s),
      (this.distanceThreshold = c),
      (this.contextWindow = l || window));
    const p = zo(r),
      m = Iu(p, this.transformPagePoint),
      { point: y } = m,
      { timestamp: x } = ot;
    this.history = [{ ...y, timestamp: x }];
    const { onSessionStart: S } = i;
    (S && S(r, Vu(m, this.history)),
      (this.removeListeners = Oo(
        jo(this.contextWindow, "pointermove", this.handlePointerMove),
        jo(this.contextWindow, "pointerup", this.handlePointerUp),
        jo(this.contextWindow, "pointercancel", this.handlePointerUp),
      )),
      h && this.startScrollTracking(h));
  }
  startScrollTracking(r) {
    let i = r.parentElement;
    for (; i; ) {
      const s = getComputedStyle(i);
      ((hm.has(s.overflowX) || hm.has(s.overflowY)) &&
        this.scrollPositions.set(i, { x: i.scrollLeft, y: i.scrollTop }),
        (i = i.parentElement));
    }
    (this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, {
        capture: !0,
        passive: !0,
      }),
      window.addEventListener("scroll", this.onWindowScroll, { passive: !0 }),
      (this.removeScrollListeners = () => {
        (window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll));
      }));
  }
  handleScroll(r) {
    const i = this.scrollPositions.get(r);
    if (!i) return;
    const s = r === window,
      l = s
        ? { x: window.scrollX, y: window.scrollY }
        : { x: r.scrollLeft, y: r.scrollTop },
      u = { x: l.x - i.x, y: l.y - i.y };
    (u.x === 0 && u.y === 0) ||
      (s
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += u.x),
          (this.lastMoveEventInfo.point.y += u.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= u.x), (this.history[0].y -= u.y)),
      this.scrollPositions.set(r, l),
      Ie.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    (this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      or(this.updatePoint));
  }
}
function Iu(t, r) {
  return r ? { point: r(t.point) } : t;
}
function pm(t, r) {
  return { x: t.x - r.x, y: t.y - r.y };
}
function Vu({ point: t }, r) {
  return {
    point: t,
    delta: pm(t, By(r)),
    offset: pm(t, nC(r)),
    velocity: rC(r, 0.1),
  };
}
function nC(t) {
  return t[0];
}
function By(t) {
  return t[t.length - 1];
}
function rC(t, r) {
  if (t.length < 2) return { x: 0, y: 0 };
  let i = t.length - 1,
    s = null;
  const l = By(t);
  for (; i >= 0 && ((s = t[i]), !(l.timestamp - s.timestamp > Mn(r))); ) i--;
  if (!s) return { x: 0, y: 0 };
  const u = Ut(l.timestamp - s.timestamp);
  if (u === 0) return { x: 0, y: 0 };
  const c = { x: (l.x - s.x) / u, y: (l.y - s.y) / u };
  return (c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c);
}
function iC(t, { min: r, max: i }, s) {
  return (
    r !== void 0 && t < r
      ? (t = s ? Be(r, t, s.min) : Math.max(t, r))
      : i !== void 0 && t > i && (t = s ? Be(i, t, s.max) : Math.min(t, i)),
    t
  );
}
function mm(t, r, i) {
  return {
    min: r !== void 0 ? t.min + r : void 0,
    max: i !== void 0 ? t.max + i - (t.max - t.min) : void 0,
  };
}
function oC(t, { top: r, left: i, bottom: s, right: l }) {
  return { x: mm(t.x, i, l), y: mm(t.y, r, s) };
}
function gm(t, r) {
  let i = r.min - t.min,
    s = r.max - t.max;
  return (
    r.max - r.min < t.max - t.min && ([i, s] = [s, i]),
    { min: i, max: s }
  );
}
function sC(t, r) {
  return { x: gm(t.x, r.x), y: gm(t.y, r.y) };
}
function aC(t, r) {
  let i = 0.5;
  const s = yt(t),
    l = yt(r);
  return (
    l > s
      ? (i = Ro(r.min, r.max - s, t.min))
      : s > l && (i = Ro(t.min, t.max - l, r.min)),
    wn(0, 1, i)
  );
}
function lC(t, r) {
  const i = {};
  return (
    r.min !== void 0 && (i.min = r.min - t.min),
    r.max !== void 0 && (i.max = r.max - t.min),
    i
  );
}
const gc = 0.35;
function uC(t = gc) {
  return (
    t === !1 ? (t = 0) : t === !0 && (t = gc),
    { x: ym(t, "left", "right"), y: ym(t, "top", "bottom") }
  );
}
function ym(t, r, i) {
  return { min: vm(t, r), max: vm(t, i) };
}
function vm(t, r) {
  return typeof t == "number" ? t : t[r] || 0;
}
const cC = new WeakMap();
class dC {
  constructor(r) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Ze()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = r));
  }
  start(r, { snapToCursor: i = !1, distanceThreshold: s } = {}) {
    const { presenceContext: l } = this.visualElement;
    if (l && l.isPresent === !1) return;
    const u = (x) => {
        i
          ? (this.stopAnimation(), this.snapToCursor(zo(x).point))
          : this.pauseAnimation();
      },
      c = (x, S) => {
        this.stopAnimation();
        const { drag: w, dragPropagation: R, onDragStart: P } = this.getProps();
        if (
          w &&
          !R &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = ZS(w)),
          !this.openDragLock)
        )
          return;
        ((this.latestPointerEvent = x),
          (this.latestPanInfo = S),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          zt((I) => {
            let D = this.getAxisMotionValue(I).get() || 0;
            if (xn.test(D)) {
              const { projection: V } = this.visualElement;
              if (V && V.layout) {
                const $ = V.layout.layoutBox[I];
                $ && (D = yt($) * (parseFloat(D) / 100));
              }
            }
            this.originPoint[I] = D;
          }),
          P && Ie.postRender(() => P(x, S)),
          lc(this.visualElement, "transform"));
        const { animationState: E } = this.visualElement;
        E && E.setActive("whileDrag", !0);
      },
      h = (x, S) => {
        ((this.latestPointerEvent = x), (this.latestPanInfo = S));
        const {
          dragPropagation: w,
          dragDirectionLock: R,
          onDirectionLock: P,
          onDrag: E,
        } = this.getProps();
        if (!w && !this.openDragLock) return;
        const { offset: I } = S;
        if (R && this.currentDirection === null) {
          ((this.currentDirection = fC(I)),
            this.currentDirection !== null && P && P(this.currentDirection));
          return;
        }
        (this.updateAxis("x", S.point, I),
          this.updateAxis("y", S.point, I),
          this.visualElement.render(),
          E && E(x, S));
      },
      p = (x, S) => {
        ((this.latestPointerEvent = x),
          (this.latestPanInfo = S),
          this.stop(x, S),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null));
      },
      m = () =>
        zt(
          (x) =>
            this.getAnimationState(x) === "paused" &&
            this.getAxisMotionValue(x).animation?.play(),
        ),
      { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new zy(
      r,
      {
        onSessionStart: u,
        onStart: c,
        onMove: h,
        onSessionEnd: p,
        resumeAnimation: m,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: y,
        distanceThreshold: s,
        contextWindow: Fy(this.visualElement),
        element: this.visualElement.current,
      },
    );
  }
  stop(r, i) {
    const s = r || this.latestPointerEvent,
      l = i || this.latestPanInfo,
      u = this.isDragging;
    if ((this.cancel(), !u || !l || !s)) return;
    const { velocity: c } = l;
    this.startAnimation(c);
    const { onDragEnd: h } = this.getProps();
    h && Ie.postRender(() => h(s, l));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: r, animationState: i } = this.visualElement;
    (r && (r.isAnimationBlocked = !1), this.endPanSession());
    const { dragPropagation: s } = this.getProps();
    (!s &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      i && i.setActive("whileDrag", !1));
  }
  endPanSession() {
    (this.panSession && this.panSession.end(), (this.panSession = void 0));
  }
  updateAxis(r, i, s) {
    const { drag: l } = this.getProps();
    if (!s || !sa(r, l, this.currentDirection)) return;
    const u = this.getAxisMotionValue(r);
    let c = this.originPoint[r] + s[r];
    (this.constraints &&
      this.constraints[r] &&
      (c = iC(c, this.constraints[r], this.elastic[r])),
      u.set(c));
  }
  resolveConstraints() {
    const { dragConstraints: r, dragElastic: i } = this.getProps(),
      s =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      l = this.constraints;
    (r && Co(r)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : r && s
        ? (this.constraints = oC(s.layoutBox, r))
        : (this.constraints = !1),
      (this.elastic = uC(i)),
      l !== this.constraints &&
        s &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        zt((u) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(u) &&
            (this.constraints[u] = lC(s.layoutBox[u], this.constraints[u]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: i } = this.getProps();
    if (!r || !Co(r)) return !1;
    const s = r.current,
      { projection: l } = this.visualElement;
    if (!l || !l.layout) return !1;
    const u = mk(s, l.root, this.visualElement.getTransformPagePoint());
    let c = sC(l.layout.layoutBox, u);
    if (i) {
      const h = i(fk(c));
      ((this.hasMutatedConstraints = !!h), h && (c = ay(h)));
    }
    return c;
  }
  startAnimation(r) {
    const {
        drag: i,
        dragMomentum: s,
        dragElastic: l,
        dragTransition: u,
        dragSnapToOrigin: c,
        onDragTransitionEnd: h,
      } = this.getProps(),
      p = this.constraints || {},
      m = zt((y) => {
        if (!sa(y, i, this.currentDirection)) return;
        let x = (p && p[y]) || {};
        c && (x = { min: 0, max: 0 });
        const S = l ? 200 : 1e6,
          w = l ? 40 : 1e7,
          R = {
            type: "inertia",
            velocity: s ? r[y] : 0,
            bounceStiffness: S,
            bounceDamping: w,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...u,
            ...x,
          };
        return this.startAxisValueAnimation(y, R);
      });
    return Promise.all(m).then(h);
  }
  startAxisValueAnimation(r, i) {
    const s = this.getAxisMotionValue(r);
    return (
      lc(this.visualElement, r),
      s.start(Zc(r, s, 0, i, this.visualElement, !1))
    );
  }
  stopAnimation() {
    zt((r) => this.getAxisMotionValue(r).stop());
  }
  pauseAnimation() {
    zt((r) => this.getAxisMotionValue(r).animation?.pause());
  }
  getAnimationState(r) {
    return this.getAxisMotionValue(r).animation?.state;
  }
  getAxisMotionValue(r) {
    const i = `_drag${r.toUpperCase()}`,
      s = this.visualElement.getProps(),
      l = s[i];
    return (
      l ||
      this.visualElement.getValue(r, (s.initial ? s.initial[r] : void 0) || 0)
    );
  }
  snapToCursor(r) {
    zt((i) => {
      const { drag: s } = this.getProps();
      if (!sa(i, s, this.currentDirection)) return;
      const { projection: l } = this.visualElement,
        u = this.getAxisMotionValue(i);
      if (l && l.layout) {
        const { min: c, max: h } = l.layout.layoutBox[i],
          p = u.get() || 0;
        u.set(r[i] - Be(c, h, 0.5) + p);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: r, dragConstraints: i } = this.getProps(),
      { projection: s } = this.visualElement;
    if (!Co(i) || !s || !this.constraints) return;
    this.stopAnimation();
    const l = { x: 0, y: 0 };
    zt((c) => {
      const h = this.getAxisMotionValue(c);
      if (h && this.constraints !== !1) {
        const p = h.get();
        l[c] = aC({ min: p, max: p }, this.constraints[c]);
      }
    });
    const { transformTemplate: u } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = u ? u({}, "") : "none"),
      s.root && s.root.updateScroll(),
      s.updateLayout(),
      this.resolveConstraints(),
      zt((c) => {
        if (!sa(c, r, null)) return;
        const h = this.getAxisMotionValue(c),
          { min: p, max: m } = this.constraints[c];
        h.set(Be(p, m, l[c]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    cC.set(this.visualElement, this);
    const r = this.visualElement.current,
      i = jo(r, "pointerdown", (p) => {
        const { drag: m, dragListener: y = !0 } = this.getProps(),
          x = p.target,
          S = x !== r && ty(x);
        m && y && !S && this.start(p);
      }),
      s = () => {
        const { dragConstraints: p } = this.getProps();
        Co(p) && p.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: l } = this.visualElement,
      u = l.addEventListener("measure", s);
    (l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()),
      Ie.read(s));
    const c = Lo(window, "resize", () => this.scalePositionWithinConstraints()),
      h = l.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: m }) => {
          this.isDragging &&
            m &&
            (zt((y) => {
              const x = this.getAxisMotionValue(y);
              x &&
                ((this.originPoint[y] += p[y].translate),
                x.set(x.get() + p[y].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (c(), i(), u(), h && h());
    };
  }
  getProps() {
    const r = this.visualElement.getProps(),
      {
        drag: i = !1,
        dragDirectionLock: s = !1,
        dragPropagation: l = !1,
        dragConstraints: u = !1,
        dragElastic: c = gc,
        dragMomentum: h = !0,
      } = r;
    return {
      ...r,
      drag: i,
      dragDirectionLock: s,
      dragPropagation: l,
      dragConstraints: u,
      dragElastic: c,
      dragMomentum: h,
    };
  }
}
function sa(t, r, i) {
  return (r === !0 || r === t) && (i === null || i === t);
}
function fC(t, r = 10) {
  let i = null;
  return (Math.abs(t.y) > r ? (i = "y") : Math.abs(t.x) > r && (i = "x"), i);
}
class hC extends cr {
  constructor(r) {
    (super(r),
      (this.removeGroupControls = Wt),
      (this.removeListeners = Wt),
      (this.controls = new dC(r)));
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    (r && (this.removeGroupControls = r.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Wt));
  }
  update() {
    const { dragControls: r } = this.node.getProps(),
      { dragControls: i } = this.node.prevProps || {};
    r !== i &&
      (this.removeGroupControls(),
      r && (this.removeGroupControls = r.subscribe(this.controls)));
  }
  unmount() {
    (this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession());
  }
}
const xm = (t) => (r, i) => {
  t && Ie.postRender(() => t(r, i));
};
class pC extends cr {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Wt));
  }
  onPointerDown(r) {
    this.session = new zy(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Fy(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: r,
      onPanStart: i,
      onPan: s,
      onPanEnd: l,
    } = this.node.getProps();
    return {
      onSessionStart: xm(r),
      onStart: xm(i),
      onMove: s,
      onEnd: (u, c) => {
        (delete this.session, l && Ie.postRender(() => l(u, c)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = jo(this.node.current, "pointerdown", (r) =>
      this.onPointerDown(r),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
let Ou = !1;
class mC extends b.Component {
  componentDidMount() {
    const {
        visualElement: r,
        layoutGroup: i,
        switchLayoutGroup: s,
        layoutId: l,
      } = this.props,
      { projection: u } = r;
    (u &&
      (i.group && i.group.add(u),
      s && s.register && l && s.register(u),
      Ou && u.root.didUpdate(),
      u.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      u.setOptions({
        ...u.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (ga.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(r) {
    const {
        layoutDependency: i,
        visualElement: s,
        drag: l,
        isPresent: u,
      } = this.props,
      { projection: c } = s;
    return (
      c &&
        ((c.isPresent = u),
        r.layoutDependency !== i &&
          c.setOptions({ ...c.options, layoutDependency: i }),
        (Ou = !0),
        l || r.layoutDependency !== i || i === void 0 || r.isPresent !== u
          ? c.willUpdate()
          : this.safeToRemove(),
        r.isPresent !== u &&
          (u
            ? c.promote()
            : c.relegate() ||
              Ie.postRender(() => {
                const h = c.getStack();
                (!h || !h.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: r } = this.props.visualElement;
    r &&
      (r.root.didUpdate(),
      nd.postRender(() => {
        !r.currentAnimation && r.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: r,
        layoutGroup: i,
        switchLayoutGroup: s,
      } = this.props,
      { projection: l } = r;
    ((Ou = !0),
      l &&
        (l.scheduleCheckAfterUnmount(),
        i && i.group && i.group.remove(l),
        s && s.deregister && s.deregister(l)));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function Uy(t) {
  const [r, i] = Ny(),
    s = b.useContext(Dc);
  return g.jsx(mC, {
    ...t,
    layoutGroup: s,
    switchLayoutGroup: b.useContext(Oy),
    isPresent: r,
    safeToRemove: i,
  });
}
const gC = {
  pan: { Feature: pC },
  drag: { Feature: hC, ProjectionNode: jy, MeasureLayout: Uy },
};
function wm(t, r, i) {
  const { props: s } = t;
  t.animationState &&
    s.whileHover &&
    t.animationState.setActive("whileHover", i === "Start");
  const l = "onHover" + i,
    u = s[l];
  u && Ie.postRender(() => u(r, zo(r)));
}
class yC extends cr {
  mount() {
    const { current: r } = this.node;
    r &&
      (this.unmount = JS(
        r,
        (i, s) => (wm(this.node, s, "Start"), (l) => wm(this.node, l, "End")),
      ));
  }
  unmount() {}
}
class vC extends cr {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let r = !1;
    try {
      r = this.node.current.matches(":focus-visible");
    } catch {
      r = !0;
    }
    !r ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Oo(
      Lo(this.node.current, "focus", () => this.onFocus()),
      Lo(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function Sm(t, r, i) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
  t.animationState &&
    s.whileTap &&
    t.animationState.setActive("whileTap", i === "Start");
  const l = "onTap" + (i === "End" ? "" : i),
    u = s[l];
  u && Ie.postRender(() => u(r, zo(r)));
}
class xC extends cr {
  mount() {
    const { current: r } = this.node;
    r &&
      (this.unmount = nk(
        r,
        (i, s) => (
          Sm(this.node, s, "Start"),
          (l, { success: u }) => Sm(this.node, l, u ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget },
      ));
  }
  unmount() {}
}
const yc = new WeakMap(),
  _u = new WeakMap(),
  wC = (t) => {
    const r = yc.get(t.target);
    r && r(t);
  },
  SC = (t) => {
    t.forEach(wC);
  };
function kC({ root: t, ...r }) {
  const i = t || document;
  _u.has(i) || _u.set(i, {});
  const s = _u.get(i),
    l = JSON.stringify(r);
  return (
    s[l] || (s[l] = new IntersectionObserver(SC, { root: t, ...r })),
    s[l]
  );
}
function bC(t, r, i) {
  const s = kC(r);
  return (
    yc.set(t, i),
    s.observe(t),
    () => {
      (yc.delete(t), s.unobserve(t));
    }
  );
}
const CC = { some: 0, all: 1 };
class TC extends cr {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: r = {} } = this.node.getProps(),
      { root: i, margin: s, amount: l = "some", once: u } = r,
      c = {
        root: i ? i.current : void 0,
        rootMargin: s,
        threshold: typeof l == "number" ? l : CC[l],
      },
      h = (p) => {
        const { isIntersecting: m } = p;
        if (
          this.isInView === m ||
          ((this.isInView = m), u && !m && this.hasEnteredView)
        )
          return;
        (m && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", m));
        const { onViewportEnter: y, onViewportLeave: x } = this.node.getProps(),
          S = m ? y : x;
        S && S(p);
      };
    return bC(this.node.current, c, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: r, prevProps: i } = this.node;
    ["amount", "margin", "root"].some(EC(r, i)) && this.startObserver();
  }
  unmount() {}
}
function EC({ viewport: t = {} }, { viewport: r = {} } = {}) {
  return (i) => t[i] !== r[i];
}
const PC = {
    inView: { Feature: TC },
    tap: { Feature: xC },
    focus: { Feature: vC },
    hover: { Feature: yC },
  },
  jC = { layout: { ProjectionNode: jy, MeasureLayout: Uy } },
  NC = { ...Jb, ...PC, ...gC, ...jC },
  st = Yb(NC, Xb);
function Ti() {
  const [t, r] = b.useState(!1),
    i = [
      { to: "/catalogue", label: "Catalogue" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ];
  return g.jsxs("header", {
    className:
      "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50",
    children: [
      g.jsxs("nav", {
        className:
          "relative max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between",
        children: [
          g.jsx($e, {
            to: "/",
            className:
              "text-foreground font-serif text-2xl tracking-tight hover:text-primary transition-colors duration-500",
            children: "Waterfall",
          }),
          g.jsx("div", {
            className: "hidden md:flex items-center gap-12",
            children: i.map((s) =>
              g.jsxs(
                $e,
                {
                  to: s.to,
                  className:
                    "relative text-muted-foreground text-sm tracking-wide uppercase hover:text-foreground transition-colors duration-500 group",
                  children: [
                    s.label,
                    g.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-500 group-hover:w-full",
                    }),
                  ],
                },
                s.to,
              ),
            ),
          }),
          g.jsxs("button", {
            type: "button",
            onClick: () => r(!t),
            className:
              "md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5",
            "aria-label": "Toggle menu",
            children: [
              g.jsx(st.span, {
                animate: { rotate: t ? 45 : 0, y: t ? 6 : 0 },
                transition: { duration: 0.3, ease: "easeInOut" },
                className: "block w-6 h-px bg-foreground",
              }),
              g.jsx(st.span, {
                animate: { opacity: t ? 0 : 1 },
                transition: { duration: 0.3, ease: "easeInOut" },
                className: "block w-6 h-px bg-foreground",
              }),
              g.jsx(st.span, {
                animate: { rotate: t ? -45 : 0, y: t ? -6 : 0 },
                transition: { duration: 0.3, ease: "easeInOut" },
                className: "block w-6 h-px bg-foreground",
              }),
            ],
          }),
        ],
      }),
      g.jsx(Ry, {
        children:
          t &&
          g.jsx(st.div, {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            transition: { duration: 0.4, ease: "easeInOut" },
            className:
              "md:hidden bg-background/98 backdrop-blur-sm border-t border-border",
            children: g.jsx("div", {
              className: "px-6 py-8 flex flex-col gap-6",
              children: i.map((s, l) =>
                g.jsx(
                  st.div,
                  {
                    initial: { opacity: 0, x: -20 },
                    animate: { opacity: 1, x: 0 },
                    transition: {
                      duration: 0.3,
                      delay: l * 0.1,
                      ease: "easeOut",
                    },
                    children: g.jsx($e, {
                      to: s.to,
                      onClick: () => r(!1),
                      className:
                        "text-foreground text-2xl font-serif tracking-wide hover:text-primary transition-colors duration-500",
                      children: s.label,
                    }),
                  },
                  s.to,
                ),
              ),
            }),
          }),
      }),
    ],
  });
}
function km(t, r) {
  if (typeof t == "function") return t(r);
  t != null && (t.current = r);
}
function RC(...t) {
  return (r) => {
    let i = !1;
    const s = t.map((l) => {
      const u = km(l, r);
      return (!i && typeof u == "function" && (i = !0), u);
    });
    if (i)
      return () => {
        for (let l = 0; l < s.length; l++) {
          const u = s[l];
          typeof u == "function" ? u() : km(t[l], null);
        }
      };
  };
}
var Wy = b.forwardRef((t, r) => {
  const { children: i, ...s } = t,
    l = b.Children.toArray(i),
    u = l.find(MC);
  if (u) {
    const c = u.props.children,
      h = l.map((p) =>
        p === u
          ? b.Children.count(c) > 1
            ? b.Children.only(null)
            : b.isValidElement(c)
              ? c.props.children
              : null
          : p,
      );
    return g.jsx(vc, {
      ...s,
      ref: r,
      children: b.isValidElement(c) ? b.cloneElement(c, void 0, h) : null,
    });
  }
  return g.jsx(vc, { ...s, ref: r, children: i });
});
Wy.displayName = "Slot";
var vc = b.forwardRef((t, r) => {
  const { children: i, ...s } = t;
  if (b.isValidElement(i)) {
    const l = LC(i);
    return b.cloneElement(i, { ...DC(s, i.props), ref: r ? RC(r, l) : l });
  }
  return b.Children.count(i) > 1 ? b.Children.only(null) : null;
});
vc.displayName = "SlotClone";
var AC = ({ children: t }) => g.jsx(g.Fragment, { children: t });
function MC(t) {
  return b.isValidElement(t) && t.type === AC;
}
function DC(t, r) {
  const i = { ...r };
  for (const s in r) {
    const l = t[s],
      u = r[s];
    /^on[A-Z]/.test(s)
      ? l && u
        ? (i[s] = (...h) => {
            (u(...h), l(...h));
          })
        : l && (i[s] = l)
      : s === "style"
        ? (i[s] = { ...l, ...u })
        : s === "className" && (i[s] = [l, u].filter(Boolean).join(" "));
  }
  return { ...t, ...i };
}
function LC(t) {
  let r = Object.getOwnPropertyDescriptor(t.props, "ref")?.get,
    i = r && "isReactWarning" in r && r.isReactWarning;
  return i
    ? t.ref
    : ((r = Object.getOwnPropertyDescriptor(t, "ref")?.get),
      (i = r && "isReactWarning" in r && r.isReactWarning),
      i ? t.props.ref : t.props.ref || t.ref);
}
function $y(t) {
  var r,
    i,
    s = "";
  if (typeof t == "string" || typeof t == "number") s += t;
  else if (typeof t == "object")
    if (Array.isArray(t)) {
      var l = t.length;
      for (r = 0; r < l; r++)
        t[r] && (i = $y(t[r])) && (s && (s += " "), (s += i));
    } else for (i in t) t[i] && (s && (s += " "), (s += i));
  return s;
}
function Hy() {
  for (var t, r, i = 0, s = "", l = arguments.length; i < l; i++)
    (t = arguments[i]) && (r = $y(t)) && (s && (s += " "), (s += r));
  return s;
}
const bm = (t) => (typeof t == "boolean" ? `${t}` : t === 0 ? "0" : t),
  Cm = Hy,
  IC = (t, r) => (i) => {
    var s;
    if (r?.variants == null) return Cm(t, i?.class, i?.className);
    const { variants: l, defaultVariants: u } = r,
      c = Object.keys(l).map((m) => {
        const y = i?.[m],
          x = u?.[m];
        if (y === null) return null;
        const S = bm(y) || bm(x);
        return l[m][S];
      }),
      h =
        i &&
        Object.entries(i).reduce((m, y) => {
          let [x, S] = y;
          return (S === void 0 || (m[x] = S), m);
        }, {}),
      p =
        r == null || (s = r.compoundVariants) === null || s === void 0
          ? void 0
          : s.reduce((m, y) => {
              let { class: x, className: S, ...w } = y;
              return Object.entries(w).every((R) => {
                let [P, E] = R;
                return Array.isArray(E)
                  ? E.includes({ ...u, ...h }[P])
                  : { ...u, ...h }[P] === E;
              })
                ? [...m, x, S]
                : m;
            }, []);
    return Cm(t, c, p, i?.class, i?.className);
  },
  VC = (t, r) => {
    const i = new Array(t.length + r.length);
    for (let s = 0; s < t.length; s++) i[s] = t[s];
    for (let s = 0; s < r.length; s++) i[t.length + s] = r[s];
    return i;
  },
  OC = (t, r) => ({ classGroupId: t, validator: r }),
  Ky = (t = new Map(), r = null, i) => ({
    nextPart: t,
    validators: r,
    classGroupId: i,
  }),
  Pa = "-",
  Tm = [],
  _C = "arbitrary..",
  FC = (t) => {
    const r = BC(t),
      { conflictingClassGroups: i, conflictingClassGroupModifiers: s } = t;
    return {
      getClassGroupId: (c) => {
        if (c.startsWith("[") && c.endsWith("]")) return zC(c);
        const h = c.split(Pa),
          p = h[0] === "" && h.length > 1 ? 1 : 0;
        return Gy(h, p, r);
      },
      getConflictingClassGroupIds: (c, h) => {
        if (h) {
          const p = s[c],
            m = i[c];
          return p ? (m ? VC(m, p) : p) : m || Tm;
        }
        return i[c] || Tm;
      },
    };
  },
  Gy = (t, r, i) => {
    if (t.length - r === 0) return i.classGroupId;
    const l = t[r],
      u = i.nextPart.get(l);
    if (u) {
      const m = Gy(t, r + 1, u);
      if (m) return m;
    }
    const c = i.validators;
    if (c === null) return;
    const h = r === 0 ? t.join(Pa) : t.slice(r).join(Pa),
      p = c.length;
    for (let m = 0; m < p; m++) {
      const y = c[m];
      if (y.validator(h)) return y.classGroupId;
    }
  },
  zC = (t) =>
    t.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const r = t.slice(1, -1),
            i = r.indexOf(":"),
            s = r.slice(0, i);
          return s ? _C + s : void 0;
        })(),
  BC = (t) => {
    const { theme: r, classGroups: i } = t;
    return UC(i, r);
  },
  UC = (t, r) => {
    const i = Ky();
    for (const s in t) {
      const l = t[s];
      dd(l, i, s, r);
    }
    return i;
  },
  dd = (t, r, i, s) => {
    const l = t.length;
    for (let u = 0; u < l; u++) {
      const c = t[u];
      WC(c, r, i, s);
    }
  },
  WC = (t, r, i, s) => {
    if (typeof t == "string") {
      $C(t, r, i);
      return;
    }
    if (typeof t == "function") {
      HC(t, r, i, s);
      return;
    }
    KC(t, r, i, s);
  },
  $C = (t, r, i) => {
    const s = t === "" ? r : Yy(r, t);
    s.classGroupId = i;
  },
  HC = (t, r, i, s) => {
    if (GC(t)) {
      dd(t(s), r, i, s);
      return;
    }
    (r.validators === null && (r.validators = []), r.validators.push(OC(i, t)));
  },
  KC = (t, r, i, s) => {
    const l = Object.entries(t),
      u = l.length;
    for (let c = 0; c < u; c++) {
      const [h, p] = l[c];
      dd(p, Yy(r, h), i, s);
    }
  },
  Yy = (t, r) => {
    let i = t;
    const s = r.split(Pa),
      l = s.length;
    for (let u = 0; u < l; u++) {
      const c = s[u];
      let h = i.nextPart.get(c);
      (h || ((h = Ky()), i.nextPart.set(c, h)), (i = h));
    }
    return i;
  },
  GC = (t) => "isThemeGetter" in t && t.isThemeGetter === !0,
  YC = (t) => {
    if (t < 1) return { get: () => {}, set: () => {} };
    let r = 0,
      i = Object.create(null),
      s = Object.create(null);
    const l = (u, c) => {
      ((i[u] = c), r++, r > t && ((r = 0), (s = i), (i = Object.create(null))));
    };
    return {
      get(u) {
        let c = i[u];
        if (c !== void 0) return c;
        if ((c = s[u]) !== void 0) return (l(u, c), c);
      },
      set(u, c) {
        u in i ? (i[u] = c) : l(u, c);
      },
    };
  },
  xc = "!",
  Em = ":",
  XC = [],
  Pm = (t, r, i, s, l) => ({
    modifiers: t,
    hasImportantModifier: r,
    baseClassName: i,
    maybePostfixModifierPosition: s,
    isExternal: l,
  }),
  qC = (t) => {
    const { prefix: r, experimentalParseClassName: i } = t;
    let s = (l) => {
      const u = [];
      let c = 0,
        h = 0,
        p = 0,
        m;
      const y = l.length;
      for (let P = 0; P < y; P++) {
        const E = l[P];
        if (c === 0 && h === 0) {
          if (E === Em) {
            (u.push(l.slice(p, P)), (p = P + 1));
            continue;
          }
          if (E === "/") {
            m = P;
            continue;
          }
        }
        E === "[" ? c++ : E === "]" ? c-- : E === "(" ? h++ : E === ")" && h--;
      }
      const x = u.length === 0 ? l : l.slice(p);
      let S = x,
        w = !1;
      x.endsWith(xc)
        ? ((S = x.slice(0, -1)), (w = !0))
        : x.startsWith(xc) && ((S = x.slice(1)), (w = !0));
      const R = m && m > p ? m - p : void 0;
      return Pm(u, w, S, R);
    };
    if (r) {
      const l = r + Em,
        u = s;
      s = (c) =>
        c.startsWith(l) ? u(c.slice(l.length)) : Pm(XC, !1, c, void 0, !0);
    }
    if (i) {
      const l = s;
      s = (u) => i({ className: u, parseClassName: l });
    }
    return s;
  },
  QC = (t) => {
    const r = new Map();
    return (
      t.orderSensitiveModifiers.forEach((i, s) => {
        r.set(i, 1e6 + s);
      }),
      (i) => {
        const s = [];
        let l = [];
        for (let u = 0; u < i.length; u++) {
          const c = i[u],
            h = c[0] === "[",
            p = r.has(c);
          h || p
            ? (l.length > 0 && (l.sort(), s.push(...l), (l = [])), s.push(c))
            : l.push(c);
        }
        return (l.length > 0 && (l.sort(), s.push(...l)), s);
      }
    );
  },
  ZC = (t) => ({
    cache: YC(t.cacheSize),
    parseClassName: qC(t),
    sortModifiers: QC(t),
    ...FC(t),
  }),
  JC = /\s+/,
  eT = (t, r) => {
    const {
        parseClassName: i,
        getClassGroupId: s,
        getConflictingClassGroupIds: l,
        sortModifiers: u,
      } = r,
      c = [],
      h = t.trim().split(JC);
    let p = "";
    for (let m = h.length - 1; m >= 0; m -= 1) {
      const y = h[m],
        {
          isExternal: x,
          modifiers: S,
          hasImportantModifier: w,
          baseClassName: R,
          maybePostfixModifierPosition: P,
        } = i(y);
      if (x) {
        p = y + (p.length > 0 ? " " + p : p);
        continue;
      }
      let E = !!P,
        I = s(E ? R.substring(0, P) : R);
      if (!I) {
        if (!E) {
          p = y + (p.length > 0 ? " " + p : p);
          continue;
        }
        if (((I = s(R)), !I)) {
          p = y + (p.length > 0 ? " " + p : p);
          continue;
        }
        E = !1;
      }
      const D = S.length === 0 ? "" : S.length === 1 ? S[0] : u(S).join(":"),
        V = w ? D + xc : D,
        $ = V + I;
      if (c.indexOf($) > -1) continue;
      c.push($);
      const W = l(I, E);
      for (let q = 0; q < W.length; ++q) {
        const le = W[q];
        c.push(V + le);
      }
      p = y + (p.length > 0 ? " " + p : p);
    }
    return p;
  },
  tT = (...t) => {
    let r = 0,
      i,
      s,
      l = "";
    for (; r < t.length; )
      (i = t[r++]) && (s = Xy(i)) && (l && (l += " "), (l += s));
    return l;
  },
  Xy = (t) => {
    if (typeof t == "string") return t;
    let r,
      i = "";
    for (let s = 0; s < t.length; s++)
      t[s] && (r = Xy(t[s])) && (i && (i += " "), (i += r));
    return i;
  },
  nT = (t, ...r) => {
    let i, s, l, u;
    const c = (p) => {
        const m = r.reduce((y, x) => x(y), t());
        return (
          (i = ZC(m)),
          (s = i.cache.get),
          (l = i.cache.set),
          (u = h),
          h(p)
        );
      },
      h = (p) => {
        const m = s(p);
        if (m) return m;
        const y = eT(p, i);
        return (l(p, y), y);
      };
    return ((u = c), (...p) => u(tT(...p)));
  },
  rT = [],
  Qe = (t) => {
    const r = (i) => i[t] || rT;
    return ((r.isThemeGetter = !0), r);
  },
  qy = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  Qy = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  iT = /^\d+\/\d+$/,
  oT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  sT =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  aT = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  lT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  uT =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  ui = (t) => iT.test(t),
  ge = (t) => !!t && !Number.isNaN(Number(t)),
  nr = (t) => !!t && Number.isInteger(Number(t)),
  Fu = (t) => t.endsWith("%") && ge(t.slice(0, -1)),
  Rn = (t) => oT.test(t),
  cT = () => !0,
  dT = (t) => sT.test(t) && !aT.test(t),
  Zy = () => !1,
  fT = (t) => lT.test(t),
  hT = (t) => uT.test(t),
  pT = (t) => !te(t) && !ne(t),
  mT = (t) => Ei(t, tv, Zy),
  te = (t) => qy.test(t),
  Pr = (t) => Ei(t, nv, dT),
  zu = (t) => Ei(t, wT, ge),
  jm = (t) => Ei(t, Jy, Zy),
  gT = (t) => Ei(t, ev, hT),
  aa = (t) => Ei(t, rv, fT),
  ne = (t) => Qy.test(t),
  wo = (t) => Pi(t, nv),
  yT = (t) => Pi(t, ST),
  Nm = (t) => Pi(t, Jy),
  vT = (t) => Pi(t, tv),
  xT = (t) => Pi(t, ev),
  la = (t) => Pi(t, rv, !0),
  Ei = (t, r, i) => {
    const s = qy.exec(t);
    return s ? (s[1] ? r(s[1]) : i(s[2])) : !1;
  },
  Pi = (t, r, i = !1) => {
    const s = Qy.exec(t);
    return s ? (s[1] ? r(s[1]) : i) : !1;
  },
  Jy = (t) => t === "position" || t === "percentage",
  ev = (t) => t === "image" || t === "url",
  tv = (t) => t === "length" || t === "size" || t === "bg-size",
  nv = (t) => t === "length",
  wT = (t) => t === "number",
  ST = (t) => t === "family-name",
  rv = (t) => t === "shadow",
  kT = () => {
    const t = Qe("color"),
      r = Qe("font"),
      i = Qe("text"),
      s = Qe("font-weight"),
      l = Qe("tracking"),
      u = Qe("leading"),
      c = Qe("breakpoint"),
      h = Qe("container"),
      p = Qe("spacing"),
      m = Qe("radius"),
      y = Qe("shadow"),
      x = Qe("inset-shadow"),
      S = Qe("text-shadow"),
      w = Qe("drop-shadow"),
      R = Qe("blur"),
      P = Qe("perspective"),
      E = Qe("aspect"),
      I = Qe("ease"),
      D = Qe("animate"),
      V = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      $ = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      W = () => [...$(), ne, te],
      q = () => ["auto", "hidden", "clip", "visible", "scroll"],
      le = () => ["auto", "contain", "none"],
      _ = () => [ne, te, p],
      ie = () => [ui, "full", "auto", ..._()],
      pe = () => [nr, "none", "subgrid", ne, te],
      Pe = () => ["auto", { span: ["full", nr, ne, te] }, nr, ne, te],
      be = () => [nr, "auto", ne, te],
      Ne = () => ["auto", "min", "max", "fr", ne, te],
      Re = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Ae = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      we = () => ["auto", ..._()],
      ae = () => [
        ui,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ..._(),
      ],
      L = () => [t, ne, te],
      U = () => [...$(), Nm, jm, { position: [ne, te] }],
      H = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      j = () => ["auto", "cover", "contain", vT, mT, { size: [ne, te] }],
      O = () => [Fu, wo, Pr],
      Y = () => ["", "none", "full", m, ne, te],
      X = () => ["", ge, wo, Pr],
      ue = () => ["solid", "dashed", "dotted", "double"],
      me = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      Z = () => [ge, Fu, Nm, jm],
      ve = () => ["", "none", R, ne, te],
      xe = () => ["none", ge, ne, te],
      _e = () => ["none", ge, ne, te],
      vt = () => [ge, ne, te],
      Ht = () => [ui, "full", ..._()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [Rn],
        breakpoint: [Rn],
        color: [cT],
        container: [Rn],
        "drop-shadow": [Rn],
        ease: ["in", "out", "in-out"],
        font: [pT],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [Rn],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [Rn],
        shadow: [Rn],
        spacing: ["px", ge],
        text: [Rn],
        "text-shadow": [Rn],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", ui, te, ne, E] }],
        container: ["container"],
        columns: [{ columns: [ge, te, ne, h] }],
        "break-after": [{ "break-after": V() }],
        "break-before": [{ "break-before": V() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: W() }],
        overflow: [{ overflow: q() }],
        "overflow-x": [{ "overflow-x": q() }],
        "overflow-y": [{ "overflow-y": q() }],
        overscroll: [{ overscroll: le() }],
        "overscroll-x": [{ "overscroll-x": le() }],
        "overscroll-y": [{ "overscroll-y": le() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: ie() }],
        "inset-x": [{ "inset-x": ie() }],
        "inset-y": [{ "inset-y": ie() }],
        start: [{ start: ie() }],
        end: [{ end: ie() }],
        top: [{ top: ie() }],
        right: [{ right: ie() }],
        bottom: [{ bottom: ie() }],
        left: [{ left: ie() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [nr, "auto", ne, te] }],
        basis: [{ basis: [ui, "full", "auto", h, ..._()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [ge, ui, "auto", "initial", "none", te] }],
        grow: [{ grow: ["", ge, ne, te] }],
        shrink: [{ shrink: ["", ge, ne, te] }],
        order: [{ order: [nr, "first", "last", "none", ne, te] }],
        "grid-cols": [{ "grid-cols": pe() }],
        "col-start-end": [{ col: Pe() }],
        "col-start": [{ "col-start": be() }],
        "col-end": [{ "col-end": be() }],
        "grid-rows": [{ "grid-rows": pe() }],
        "row-start-end": [{ row: Pe() }],
        "row-start": [{ "row-start": be() }],
        "row-end": [{ "row-end": be() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": Ne() }],
        "auto-rows": [{ "auto-rows": Ne() }],
        gap: [{ gap: _() }],
        "gap-x": [{ "gap-x": _() }],
        "gap-y": [{ "gap-y": _() }],
        "justify-content": [{ justify: [...Re(), "normal"] }],
        "justify-items": [{ "justify-items": [...Ae(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Ae()] }],
        "align-content": [{ content: ["normal", ...Re()] }],
        "align-items": [{ items: [...Ae(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Ae(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Re() }],
        "place-items": [{ "place-items": [...Ae(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Ae()] }],
        p: [{ p: _() }],
        px: [{ px: _() }],
        py: [{ py: _() }],
        ps: [{ ps: _() }],
        pe: [{ pe: _() }],
        pt: [{ pt: _() }],
        pr: [{ pr: _() }],
        pb: [{ pb: _() }],
        pl: [{ pl: _() }],
        m: [{ m: we() }],
        mx: [{ mx: we() }],
        my: [{ my: we() }],
        ms: [{ ms: we() }],
        me: [{ me: we() }],
        mt: [{ mt: we() }],
        mr: [{ mr: we() }],
        mb: [{ mb: we() }],
        ml: [{ ml: we() }],
        "space-x": [{ "space-x": _() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": _() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: ae() }],
        w: [{ w: [h, "screen", ...ae()] }],
        "min-w": [{ "min-w": [h, "screen", "none", ...ae()] }],
        "max-w": [
          { "max-w": [h, "screen", "none", "prose", { screen: [c] }, ...ae()] },
        ],
        h: [{ h: ["screen", "lh", ...ae()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...ae()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...ae()] }],
        "font-size": [{ text: ["base", i, wo, Pr] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [s, ne, zu] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Fu,
              te,
            ],
          },
        ],
        "font-family": [{ font: [yT, te, r] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [l, ne, te] }],
        "line-clamp": [{ "line-clamp": [ge, "none", ne, zu] }],
        leading: [{ leading: [u, ..._()] }],
        "list-image": [{ "list-image": ["none", ne, te] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", ne, te] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: L() }],
        "text-color": [{ text: L() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...ue(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [ge, "from-font", "auto", ne, Pr] },
        ],
        "text-decoration-color": [{ decoration: L() }],
        "underline-offset": [{ "underline-offset": [ge, "auto", ne, te] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: _() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              ne,
              te,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", ne, te] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: U() }],
        "bg-repeat": [{ bg: H() }],
        "bg-size": [{ bg: j() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  nr,
                  ne,
                  te,
                ],
                radial: ["", ne, te],
                conic: [nr, ne, te],
              },
              xT,
              gT,
            ],
          },
        ],
        "bg-color": [{ bg: L() }],
        "gradient-from-pos": [{ from: O() }],
        "gradient-via-pos": [{ via: O() }],
        "gradient-to-pos": [{ to: O() }],
        "gradient-from": [{ from: L() }],
        "gradient-via": [{ via: L() }],
        "gradient-to": [{ to: L() }],
        rounded: [{ rounded: Y() }],
        "rounded-s": [{ "rounded-s": Y() }],
        "rounded-e": [{ "rounded-e": Y() }],
        "rounded-t": [{ "rounded-t": Y() }],
        "rounded-r": [{ "rounded-r": Y() }],
        "rounded-b": [{ "rounded-b": Y() }],
        "rounded-l": [{ "rounded-l": Y() }],
        "rounded-ss": [{ "rounded-ss": Y() }],
        "rounded-se": [{ "rounded-se": Y() }],
        "rounded-ee": [{ "rounded-ee": Y() }],
        "rounded-es": [{ "rounded-es": Y() }],
        "rounded-tl": [{ "rounded-tl": Y() }],
        "rounded-tr": [{ "rounded-tr": Y() }],
        "rounded-br": [{ "rounded-br": Y() }],
        "rounded-bl": [{ "rounded-bl": Y() }],
        "border-w": [{ border: X() }],
        "border-w-x": [{ "border-x": X() }],
        "border-w-y": [{ "border-y": X() }],
        "border-w-s": [{ "border-s": X() }],
        "border-w-e": [{ "border-e": X() }],
        "border-w-t": [{ "border-t": X() }],
        "border-w-r": [{ "border-r": X() }],
        "border-w-b": [{ "border-b": X() }],
        "border-w-l": [{ "border-l": X() }],
        "divide-x": [{ "divide-x": X() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": X() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...ue(), "hidden", "none"] }],
        "divide-style": [{ divide: [...ue(), "hidden", "none"] }],
        "border-color": [{ border: L() }],
        "border-color-x": [{ "border-x": L() }],
        "border-color-y": [{ "border-y": L() }],
        "border-color-s": [{ "border-s": L() }],
        "border-color-e": [{ "border-e": L() }],
        "border-color-t": [{ "border-t": L() }],
        "border-color-r": [{ "border-r": L() }],
        "border-color-b": [{ "border-b": L() }],
        "border-color-l": [{ "border-l": L() }],
        "divide-color": [{ divide: L() }],
        "outline-style": [{ outline: [...ue(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [ge, ne, te] }],
        "outline-w": [{ outline: ["", ge, wo, Pr] }],
        "outline-color": [{ outline: L() }],
        shadow: [{ shadow: ["", "none", y, la, aa] }],
        "shadow-color": [{ shadow: L() }],
        "inset-shadow": [{ "inset-shadow": ["none", x, la, aa] }],
        "inset-shadow-color": [{ "inset-shadow": L() }],
        "ring-w": [{ ring: X() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: L() }],
        "ring-offset-w": [{ "ring-offset": [ge, Pr] }],
        "ring-offset-color": [{ "ring-offset": L() }],
        "inset-ring-w": [{ "inset-ring": X() }],
        "inset-ring-color": [{ "inset-ring": L() }],
        "text-shadow": [{ "text-shadow": ["none", S, la, aa] }],
        "text-shadow-color": [{ "text-shadow": L() }],
        opacity: [{ opacity: [ge, ne, te] }],
        "mix-blend": [
          { "mix-blend": [...me(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": me() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [ge] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": Z() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": Z() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": L() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": L() }],
        "mask-image-t-from-pos": [{ "mask-t-from": Z() }],
        "mask-image-t-to-pos": [{ "mask-t-to": Z() }],
        "mask-image-t-from-color": [{ "mask-t-from": L() }],
        "mask-image-t-to-color": [{ "mask-t-to": L() }],
        "mask-image-r-from-pos": [{ "mask-r-from": Z() }],
        "mask-image-r-to-pos": [{ "mask-r-to": Z() }],
        "mask-image-r-from-color": [{ "mask-r-from": L() }],
        "mask-image-r-to-color": [{ "mask-r-to": L() }],
        "mask-image-b-from-pos": [{ "mask-b-from": Z() }],
        "mask-image-b-to-pos": [{ "mask-b-to": Z() }],
        "mask-image-b-from-color": [{ "mask-b-from": L() }],
        "mask-image-b-to-color": [{ "mask-b-to": L() }],
        "mask-image-l-from-pos": [{ "mask-l-from": Z() }],
        "mask-image-l-to-pos": [{ "mask-l-to": Z() }],
        "mask-image-l-from-color": [{ "mask-l-from": L() }],
        "mask-image-l-to-color": [{ "mask-l-to": L() }],
        "mask-image-x-from-pos": [{ "mask-x-from": Z() }],
        "mask-image-x-to-pos": [{ "mask-x-to": Z() }],
        "mask-image-x-from-color": [{ "mask-x-from": L() }],
        "mask-image-x-to-color": [{ "mask-x-to": L() }],
        "mask-image-y-from-pos": [{ "mask-y-from": Z() }],
        "mask-image-y-to-pos": [{ "mask-y-to": Z() }],
        "mask-image-y-from-color": [{ "mask-y-from": L() }],
        "mask-image-y-to-color": [{ "mask-y-to": L() }],
        "mask-image-radial": [{ "mask-radial": [ne, te] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": Z() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": Z() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": L() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": L() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": $() }],
        "mask-image-conic-pos": [{ "mask-conic": [ge] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": Z() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": Z() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": L() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": L() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: U() }],
        "mask-repeat": [{ mask: H() }],
        "mask-size": [{ mask: j() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", ne, te] }],
        filter: [{ filter: ["", "none", ne, te] }],
        blur: [{ blur: ve() }],
        brightness: [{ brightness: [ge, ne, te] }],
        contrast: [{ contrast: [ge, ne, te] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", w, la, aa] }],
        "drop-shadow-color": [{ "drop-shadow": L() }],
        grayscale: [{ grayscale: ["", ge, ne, te] }],
        "hue-rotate": [{ "hue-rotate": [ge, ne, te] }],
        invert: [{ invert: ["", ge, ne, te] }],
        saturate: [{ saturate: [ge, ne, te] }],
        sepia: [{ sepia: ["", ge, ne, te] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", ne, te] }],
        "backdrop-blur": [{ "backdrop-blur": ve() }],
        "backdrop-brightness": [{ "backdrop-brightness": [ge, ne, te] }],
        "backdrop-contrast": [{ "backdrop-contrast": [ge, ne, te] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", ge, ne, te] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [ge, ne, te] }],
        "backdrop-invert": [{ "backdrop-invert": ["", ge, ne, te] }],
        "backdrop-opacity": [{ "backdrop-opacity": [ge, ne, te] }],
        "backdrop-saturate": [{ "backdrop-saturate": [ge, ne, te] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", ge, ne, te] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": _() }],
        "border-spacing-x": [{ "border-spacing-x": _() }],
        "border-spacing-y": [{ "border-spacing-y": _() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              ne,
              te,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [ge, "initial", ne, te] }],
        ease: [{ ease: ["linear", "initial", I, ne, te] }],
        delay: [{ delay: [ge, ne, te] }],
        animate: [{ animate: ["none", D, ne, te] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [P, ne, te] }],
        "perspective-origin": [{ "perspective-origin": W() }],
        rotate: [{ rotate: xe() }],
        "rotate-x": [{ "rotate-x": xe() }],
        "rotate-y": [{ "rotate-y": xe() }],
        "rotate-z": [{ "rotate-z": xe() }],
        scale: [{ scale: _e() }],
        "scale-x": [{ "scale-x": _e() }],
        "scale-y": [{ "scale-y": _e() }],
        "scale-z": [{ "scale-z": _e() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: vt() }],
        "skew-x": [{ "skew-x": vt() }],
        "skew-y": [{ "skew-y": vt() }],
        transform: [{ transform: [ne, te, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: W() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: Ht() }],
        "translate-x": [{ "translate-x": Ht() }],
        "translate-y": [{ "translate-y": Ht() }],
        "translate-z": [{ "translate-z": Ht() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: L() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: L() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              ne,
              te,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": _() }],
        "scroll-mx": [{ "scroll-mx": _() }],
        "scroll-my": [{ "scroll-my": _() }],
        "scroll-ms": [{ "scroll-ms": _() }],
        "scroll-me": [{ "scroll-me": _() }],
        "scroll-mt": [{ "scroll-mt": _() }],
        "scroll-mr": [{ "scroll-mr": _() }],
        "scroll-mb": [{ "scroll-mb": _() }],
        "scroll-ml": [{ "scroll-ml": _() }],
        "scroll-p": [{ "scroll-p": _() }],
        "scroll-px": [{ "scroll-px": _() }],
        "scroll-py": [{ "scroll-py": _() }],
        "scroll-ps": [{ "scroll-ps": _() }],
        "scroll-pe": [{ "scroll-pe": _() }],
        "scroll-pt": [{ "scroll-pt": _() }],
        "scroll-pr": [{ "scroll-pr": _() }],
        "scroll-pb": [{ "scroll-pb": _() }],
        "scroll-pl": [{ "scroll-pl": _() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          {
            "will-change": ["auto", "scroll", "contents", "transform", ne, te],
          },
        ],
        fill: [{ fill: ["none", ...L()] }],
        "stroke-w": [{ stroke: [ge, wo, Pr, zu] }],
        stroke: [{ stroke: ["none", ...L()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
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
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  bT = nT(kT);
function fd(...t) {
  return bT(Hy(t));
}
const CT = IC(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);
function sn({ className: t, variant: r, size: i, asChild: s = !1, ...l }) {
  const u = s ? Wy : "button";
  return g.jsx(u, {
    "data-slot": "button",
    className: fd(CT({ variant: r, size: i, className: t })),
    ...l,
  });
}
const Rm = ["Immersive", "Atmospheric", "Cinematic", "Unforgettable"];
function TT() {
  const [t, r] = b.useState(0);
  return (
    b.useEffect(() => {
      const i = setInterval(() => {
        r((s) => (s + 1) % Rm.length);
      }, 3e3);
      return () => clearInterval(i);
    }, []),
    g.jsxs("section", {
      className:
        "relative min-h-screen flex items-center justify-center overflow-hidden",
      children: [
        g.jsxs("div", {
          className: "absolute inset-0",
          children: [
            g.jsx("img", {
              src: "/images/hero-bg.jpg",
              alt: "",
              className:
                "absolute inset-0 w-full h-full object-cover object-center",
            }),
            g.jsx("div", {
              className:
                "absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background",
            }),
            g.jsx("div", {
              className:
                "absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50",
            }),
          ],
        }),
        g.jsx(st.div, {
          animate: { opacity: [0.03, 0.08, 0.03], scale: [1, 1.1, 1] },
          transition: {
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          },
          className:
            "absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent",
        }),
        g.jsx("div", {
          className: "absolute inset-0 overflow-hidden pointer-events-none",
          children: [...Array(20)].map((i, s) =>
            g.jsx(
              st.div,
              {
                className: "absolute w-1 h-1 bg-foreground/20 rounded-full",
                initial: {
                  x: Math.random() * 100 + "%",
                  y: "110%",
                  opacity: 0,
                },
                animate: { y: "-10%", opacity: [0, 0.6, 0] },
                transition: {
                  duration: Math.random() * 10 + 15,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 10,
                  ease: "linear",
                },
              },
              s,
            ),
          ),
        }),
        g.jsxs("div", {
          className: "relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center",
          children: [
            g.jsx(st.div, {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
              children: g.jsx("span", {
                className:
                  "inline-block text-muted-foreground text-xs uppercase tracking-[0.3em] mb-8",
                children: "Premium Gaming Experiences",
              }),
            }),
            g.jsxs(st.h1, {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: {
                duration: 1,
                delay: 0.15,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
              className:
                "font-serif text-5xl md:text-7xl lg:text-8xl text-foreground tracking-tight leading-[1.1]",
              children: [
                g.jsx("span", { className: "block", children: "Crafting" }),
                g.jsx("span", {
                  className: "relative inline-block h-[1.2em] overflow-hidden",
                  children: g.jsx(Ry, {
                    mode: "wait",
                    children: g.jsx(
                      st.span,
                      {
                        initial: { y: 60, opacity: 0 },
                        animate: { y: 0, opacity: 1 },
                        exit: { y: -60, opacity: 0 },
                        transition: {
                          duration: 0.6,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        },
                        className: "inline-block text-primary",
                        children: Rm[t],
                      },
                      t,
                    ),
                  }),
                }),
                g.jsx("span", { className: "block", children: "Worlds" }),
              ],
            }),
            g.jsx(st.p, {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: {
                duration: 1,
                delay: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
              className:
                "mt-8 text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto text-pretty",
              children:
                "Crafting immersive experiences through atmosphere, storytelling, and meticulous design. Every detail matters.",
            }),
            g.jsxs(st.div, {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: {
                duration: 1,
                delay: 0.45,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
              className:
                "mt-12 flex flex-col sm:flex-row items-center justify-center gap-4",
              children: [
                g.jsx(sn, {
                  asChild: !0,
                  size: "lg",
                  className:
                    "bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500",
                  children: g.jsx($e, {
                    to: "/catalogue",
                    children: "View Catalogue",
                  }),
                }),
                g.jsx(sn, {
                  asChild: !0,
                  variant: "ghost",
                  size: "lg",
                  className:
                    "text-muted-foreground hover:text-foreground hover:bg-transparent px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500 group",
                  children: g.jsxs($e, {
                    to: "/about",
                    className: "flex items-center gap-2",
                    children: [
                      "Our Story",
                      g.jsx("span", {
                        className:
                          "w-0 group-hover:w-4 overflow-hidden transition-all duration-500",
                        children: g.jsx("svg", {
                          className: "w-4 h-4",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          children: g.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 1.5,
                            d: "M17 8l4 4m0 0l-4 4m4-4H3",
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        g.jsx(st.div, {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1, delay: 1 },
          className: "absolute bottom-12 left-1/2 -translate-x-1/2",
          children: g.jsxs(st.div, {
            animate: { y: [0, 8, 0] },
            transition: {
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
            className: "flex flex-col items-center gap-2",
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-widest",
                children: "Scroll",
              }),
              g.jsx("div", {
                className:
                  "w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent",
              }),
            ],
          }),
        }),
      ],
    })
  );
}
const ya = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  },
  ET = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };
function Le({ children: t, delay: r = 0, className: i }) {
  return g.jsx(st.div, {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: !0, margin: "-50px" },
    variants: {
      hidden: ya.hidden,
      visible: {
        ...ya.visible,
        transition: { ...ya.visible.transition, delay: r },
      },
    },
    className: i,
    children: t,
  });
}
function ar({ children: t, className: r }) {
  return g.jsx(st.div, {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: !0, margin: "-50px" },
    variants: ET,
    className: r,
    children: t,
  });
}
function lr({ children: t, className: r }) {
  return g.jsx(st.div, { variants: ya, className: r, children: t });
}
const PT = [
  {
    number: "01",
    title: "Atmosphere",
    description:
      "Every frame is crafted to immerse you in worlds that breathe, pulse, and captivate. Visual storytelling at its finest.",
  },
  {
    number: "02",
    title: "Craftsmanship",
    description:
      "Meticulous attention to detail in every interaction, every sound, every moment. Quality that speaks for itself.",
  },
  {
    number: "03",
    title: "Narrative",
    description:
      "Stories that resonate, characters that stay with you, experiences that transform. We believe in the power of story.",
  },
  {
    number: "04",
    title: "Innovation",
    description:
      "Pushing boundaries while honoring timeless design principles. Technology in service of emotion and experience.",
  },
];
function jT() {
  return g.jsx("section", {
    className: "py-32 bg-card",
    children: g.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 lg:px-8",
      children: [
        g.jsx(Le, {
          children: g.jsxs("div", {
            className: "text-center mb-20",
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                children: "Our Philosophy",
              }),
              g.jsx("h2", {
                className:
                  "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                children: "What We Believe",
              }),
            ],
          }),
        }),
        g.jsx(ar, {
          className: "grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12",
          children: PT.map((t) =>
            g.jsx(
              lr,
              {
                children: g.jsxs("div", {
                  className:
                    "group p-8 lg:p-10 bg-background border border-border rounded-sm hover:border-primary/30 transition-all duration-700",
                  children: [
                    g.jsx("span", {
                      className:
                        "text-primary text-sm font-mono tracking-wider",
                      children: t.number,
                    }),
                    g.jsx("h3", {
                      className:
                        "mt-4 font-serif text-2xl md:text-3xl text-foreground tracking-tight",
                      children: t.title,
                    }),
                    g.jsx("p", {
                      className: "mt-4 text-muted-foreground leading-relaxed",
                      children: t.description,
                    }),
                    g.jsx("div", {
                      className:
                        "mt-6 w-0 group-hover:w-16 h-px bg-primary transition-all duration-700",
                    }),
                  ],
                }),
              },
              t.number,
            ),
          ),
        }),
        g.jsx(Le, {
          delay: 0.3,
          children: g.jsx("div", {
            className: "mt-20 text-center",
            children: g.jsx(sn, {
              asChild: !0,
              variant: "outline",
              size: "lg",
              className:
                "border-border text-muted-foreground hover:text-foreground hover:border-primary/50 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500 bg-transparent",
              children: g.jsx($e, { to: "/contact", children: "Get in Touch" }),
            }),
          }),
        }),
      ],
    }),
  });
}
const NT = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    image: "/images/game-1.jpg",
    description: "A sweeping journey through time and memory",
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    image: "/images/game-2.jpg",
    description: "Where silence speaks louder than screams",
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    image: "/images/game-3.jpg",
    description: "A new day rises from the ashes",
  },
];
function RT() {
  return g.jsx("section", {
    className: "py-32 bg-background",
    children: g.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 lg:px-8",
      children: [
        g.jsx(Le, {
          children: g.jsxs("div", {
            className:
              "flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16",
            children: [
              g.jsxs("div", {
                children: [
                  g.jsx("span", {
                    className:
                      "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                    children: "Featured Titles",
                  }),
                  g.jsx("h2", {
                    className:
                      "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                    children: "Our Collection",
                  }),
                ],
              }),
              g.jsx(sn, {
                asChild: !0,
                variant: "ghost",
                className:
                  "text-muted-foreground hover:text-foreground hover:bg-transparent text-sm uppercase tracking-widest w-fit group",
                children: g.jsxs($e, {
                  to: "/catalogue",
                  className: "flex items-center gap-2",
                  children: [
                    "View All",
                    g.jsx("svg", {
                      className:
                        "w-4 h-4 transition-transform duration-500 group-hover:translate-x-1",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      children: g.jsx("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 1.5,
                        d: "M17 8l4 4m0 0l-4 4m4-4H3",
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
        g.jsx(ar, {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8",
          children: NT.map((t) =>
            g.jsx(
              lr,
              {
                children: g.jsxs($e, {
                  to: `/catalogue/${t.id}`,
                  className:
                    "group block relative aspect-[3/4] overflow-hidden rounded-sm bg-card",
                  children: [
                    g.jsx("img", {
                      src: t.image || "/placeholder.svg",
                      alt: t.title,
                      className:
                        "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                    }),
                    g.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500",
                    }),
                    g.jsxs("div", {
                      className:
                        "absolute inset-0 p-6 lg:p-8 flex flex-col justify-end",
                      children: [
                        g.jsx("span", {
                          className:
                            "text-primary text-xs uppercase tracking-widest mb-2",
                          children: t.genre,
                        }),
                        g.jsx("h3", {
                          className:
                            "font-serif text-2xl lg:text-3xl text-foreground tracking-tight",
                          children: t.title,
                        }),
                        g.jsx("p", {
                          className:
                            "mt-2 text-muted-foreground text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500",
                          children: t.description,
                        }),
                        g.jsx("div", {
                          className:
                            "mt-4 w-0 group-hover:w-12 h-px bg-primary transition-all duration-700",
                        }),
                      ],
                    }),
                  ],
                }),
              },
              t.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function Mr({ className: t, type: r, ...i }) {
  return g.jsx("input", {
    type: r,
    "data-slot": "input",
    className: fd(
      "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
      "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
      t,
    ),
    ...i,
  });
}
function iv({ className: t, ...r }) {
  return g.jsx("textarea", {
    "data-slot": "textarea",
    className: fd(
      "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      t,
    ),
    ...r,
  });
}
function AT() {
  const [t, r] = b.useState(!1),
    [i, s] = b.useState(!1),
    l = async (u) => {
      (u.preventDefault(),
        r(!0),
        await new Promise((c) => setTimeout(c, 1500)),
        r(!1),
        s(!0));
    };
  return g.jsx("section", {
    className: "py-32 bg-card",
    children: g.jsxs("div", {
      className: "max-w-3xl mx-auto px-6 lg:px-8",
      children: [
        g.jsx(Le, {
          children: g.jsxs("div", {
            className: "text-center mb-16",
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                children: "Start a Conversation",
              }),
              g.jsx("h2", {
                className:
                  "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                children: "Get in Touch",
              }),
              g.jsx("p", {
                className:
                  "mt-6 text-muted-foreground leading-relaxed max-w-lg mx-auto",
                children:
                  "Have a question or want to learn more about our games? We would love to hear from you.",
              }),
            ],
          }),
        }),
        g.jsx(Le, {
          delay: 0.2,
          children: i
            ? g.jsxs("div", {
                className: "text-center py-16",
                children: [
                  g.jsx("div", {
                    className:
                      "w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center",
                    children: g.jsx("svg", {
                      className: "w-8 h-8 text-primary",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      children: g.jsx("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 1.5,
                        d: "M5 13l4 4L19 7",
                      }),
                    }),
                  }),
                  g.jsx("h3", {
                    className: "font-serif text-2xl text-foreground mb-2",
                    children: "Message Sent",
                  }),
                  g.jsx("p", {
                    className: "text-muted-foreground",
                    children: "We will be in touch soon.",
                  }),
                ],
              })
            : g.jsxs("form", {
                onSubmit: l,
                className: "space-y-6",
                children: [
                  g.jsxs("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                    children: [
                      g.jsxs("div", {
                        children: [
                          g.jsx("label", {
                            htmlFor: "name",
                            className:
                              "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                            children: "Name",
                          }),
                          g.jsx(Mr, {
                            id: "name",
                            name: "name",
                            required: !0,
                            placeholder: "Your name",
                            className:
                              "bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        children: [
                          g.jsx("label", {
                            htmlFor: "email",
                            className:
                              "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                            children: "Email",
                          }),
                          g.jsx(Mr, {
                            id: "email",
                            name: "email",
                            type: "email",
                            required: !0,
                            placeholder: "your@email.com",
                            className:
                              "bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                          }),
                        ],
                      }),
                    ],
                  }),
                  g.jsxs("div", {
                    children: [
                      g.jsx("label", {
                        htmlFor: "subject",
                        className:
                          "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                        children: "Subject",
                      }),
                      g.jsx(Mr, {
                        id: "subject",
                        name: "subject",
                        required: !0,
                        placeholder: "What is this about?",
                        className:
                          "bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                      }),
                    ],
                  }),
                  g.jsxs("div", {
                    children: [
                      g.jsx("label", {
                        htmlFor: "message",
                        className:
                          "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                        children: "Message",
                      }),
                      g.jsx(iv, {
                        id: "message",
                        name: "message",
                        required: !0,
                        rows: 6,
                        placeholder: "Tell us more...",
                        className:
                          "bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300 resize-none",
                      }),
                    ],
                  }),
                  g.jsx("div", {
                    className: "pt-4",
                    children: g.jsx(sn, {
                      type: "submit",
                      size: "lg",
                      disabled: t,
                      className:
                        "w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-sm uppercase tracking-widest transition-all duration-500 disabled:opacity-50",
                      children: t ? "Sending..." : "Send Message",
                    }),
                  }),
                  g.jsxs("p", {
                    className: "text-muted-foreground text-xs mt-6",
                    children: [
                      "By submitting this form, you agree to our",
                      " ",
                      g.jsx("a", {
                        href: "/terms",
                        className:
                          "text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4",
                        children: "Terms of Service",
                      }),
                      " ",
                      "and",
                      " ",
                      g.jsx("a", {
                        href: "/terms#privacy",
                        className:
                          "text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4",
                        children: "Privacy Policy",
                      }),
                      ".",
                    ],
                  }),
                ],
              }),
        }),
      ],
    }),
  });
}
function ji() {
  const t = new Date().getFullYear();
  return g.jsx("footer", {
    className: "bg-card border-t border-border",
    children: g.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 lg:px-8 py-16",
      children: [
        g.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8",
          children: [
            g.jsxs("div", {
              className: "md:col-span-2",
              children: [
                g.jsx($e, {
                  to: "/",
                  className:
                    "text-foreground font-serif text-2xl tracking-tight",
                  children: "Waterfall",
                }),
                g.jsx("p", {
                  className:
                    "mt-4 text-muted-foreground text-sm leading-relaxed max-w-md",
                  children:
                    "Crafting immersive experiences through atmosphere, storytelling, and meticulous design. Every detail matters.",
                }),
              ],
            }),
            g.jsxs("div", {
              children: [
                g.jsx("h4", {
                  className:
                    "text-foreground text-xs uppercase tracking-widest mb-4",
                  children: "Explore",
                }),
                g.jsxs("ul", {
                  className: "space-y-3",
                  children: [
                    g.jsx("li", {
                      children: g.jsx($e, {
                        to: "/catalogue",
                        className:
                          "text-muted-foreground text-sm hover:text-foreground transition-colors duration-300",
                        children: "Catalogue",
                      }),
                    }),
                    g.jsx("li", {
                      children: g.jsx($e, {
                        to: "/about",
                        className:
                          "text-muted-foreground text-sm hover:text-foreground transition-colors duration-300",
                        children: "About",
                      }),
                    }),
                    g.jsx("li", {
                      children: g.jsx($e, {
                        to: "/contact",
                        className:
                          "text-muted-foreground text-sm hover:text-foreground transition-colors duration-300",
                        children: "Contact",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            g.jsxs("div", {
              children: [
                g.jsx("h4", {
                  className:
                    "text-foreground text-xs uppercase tracking-widest mb-4",
                  children: "Legal",
                }),
                g.jsxs("ul", {
                  className: "space-y-3",
                  children: [
                    g.jsx("li", {
                      children: g.jsx($e, {
                        to: "/terms",
                        className:
                          "text-muted-foreground text-sm hover:text-foreground transition-colors duration-300",
                        children: "Terms of Service",
                      }),
                    }),
                    g.jsx("li", {
                      children: g.jsx($e, {
                        to: "/terms#privacy",
                        className:
                          "text-muted-foreground text-sm hover:text-foreground transition-colors duration-300",
                        children: "Privacy Policy",
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        g.jsxs("div", {
          className:
            "mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4",
          children: [
            g.jsxs("p", {
              className: "text-muted-foreground text-xs",
              children: [t, " Waterfall. All rights reserved."],
            }),
            g.jsx("p", {
              className: "text-muted-foreground text-xs",
              children: "Crafted with intention",
            }),
          ],
        }),
      ],
    }),
  });
}
var Bu, Am;
function MT() {
  if (Am) return Bu;
  Am = 1;
  var t = typeof Element < "u",
    r = typeof Map == "function",
    i = typeof Set == "function",
    s = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
  function l(u, c) {
    if (u === c) return !0;
    if (u && c && typeof u == "object" && typeof c == "object") {
      if (u.constructor !== c.constructor) return !1;
      var h, p, m;
      if (Array.isArray(u)) {
        if (((h = u.length), h != c.length)) return !1;
        for (p = h; p-- !== 0; ) if (!l(u[p], c[p])) return !1;
        return !0;
      }
      var y;
      if (r && u instanceof Map && c instanceof Map) {
        if (u.size !== c.size) return !1;
        for (y = u.entries(); !(p = y.next()).done; )
          if (!c.has(p.value[0])) return !1;
        for (y = u.entries(); !(p = y.next()).done; )
          if (!l(p.value[1], c.get(p.value[0]))) return !1;
        return !0;
      }
      if (i && u instanceof Set && c instanceof Set) {
        if (u.size !== c.size) return !1;
        for (y = u.entries(); !(p = y.next()).done; )
          if (!c.has(p.value[0])) return !1;
        return !0;
      }
      if (s && ArrayBuffer.isView(u) && ArrayBuffer.isView(c)) {
        if (((h = u.length), h != c.length)) return !1;
        for (p = h; p-- !== 0; ) if (u[p] !== c[p]) return !1;
        return !0;
      }
      if (u.constructor === RegExp)
        return u.source === c.source && u.flags === c.flags;
      if (
        u.valueOf !== Object.prototype.valueOf &&
        typeof u.valueOf == "function" &&
        typeof c.valueOf == "function"
      )
        return u.valueOf() === c.valueOf();
      if (
        u.toString !== Object.prototype.toString &&
        typeof u.toString == "function" &&
        typeof c.toString == "function"
      )
        return u.toString() === c.toString();
      if (((m = Object.keys(u)), (h = m.length), h !== Object.keys(c).length))
        return !1;
      for (p = h; p-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(c, m[p])) return !1;
      if (t && u instanceof Element) return !1;
      for (p = h; p-- !== 0; )
        if (
          !(
            (m[p] === "_owner" || m[p] === "__v" || m[p] === "__o") &&
            u.$$typeof
          ) &&
          !l(u[m[p]], c[m[p]])
        )
          return !1;
      return !0;
    }
    return u !== u && c !== c;
  }
  return (
    (Bu = function (c, h) {
      try {
        return l(c, h);
      } catch (p) {
        if ((p.message || "").match(/stack|recursion/i))
          return (
            console.warn("react-fast-compare cannot handle circular refs"),
            !1
          );
        throw p;
      }
    }),
    Bu
  );
}
var DT = MT();
const LT = xi(DT);
var Uu, Mm;
function IT() {
  if (Mm) return Uu;
  Mm = 1;
  var t = function (r, i, s, l, u, c, h, p) {
    if (!r) {
      var m;
      if (i === void 0)
        m = new Error(
          "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.",
        );
      else {
        var y = [s, l, u, c, h, p],
          x = 0;
        ((m = new Error(
          i.replace(/%s/g, function () {
            return y[x++];
          }),
        )),
          (m.name = "Invariant Violation"));
      }
      throw ((m.framesToPop = 1), m);
    }
  };
  return ((Uu = t), Uu);
}
var VT = IT();
const Dm = xi(VT);
var Wu, Lm;
function OT() {
  return (
    Lm ||
      ((Lm = 1),
      (Wu = function (r, i, s, l) {
        var u = s ? s.call(l, r, i) : void 0;
        if (u !== void 0) return !!u;
        if (r === i) return !0;
        if (typeof r != "object" || !r || typeof i != "object" || !i) return !1;
        var c = Object.keys(r),
          h = Object.keys(i);
        if (c.length !== h.length) return !1;
        for (
          var p = Object.prototype.hasOwnProperty.bind(i), m = 0;
          m < c.length;
          m++
        ) {
          var y = c[m];
          if (!p(y)) return !1;
          var x = r[y],
            S = i[y];
          if (
            ((u = s ? s.call(l, x, S, y) : void 0),
            u === !1 || (u === void 0 && x !== S))
          )
            return !1;
        }
        return !0;
      })),
    Wu
  );
}
var _T = OT();
const FT = xi(_T);
var ov = ((t) => (
    (t.BASE = "base"),
    (t.BODY = "body"),
    (t.HEAD = "head"),
    (t.HTML = "html"),
    (t.LINK = "link"),
    (t.META = "meta"),
    (t.NOSCRIPT = "noscript"),
    (t.SCRIPT = "script"),
    (t.STYLE = "style"),
    (t.TITLE = "title"),
    (t.FRAGMENT = "Symbol(react.fragment)"),
    t
  ))(ov || {}),
  $u = {
    link: { rel: ["amphtml", "canonical", "alternate"] },
    script: { type: ["application/ld+json"] },
    meta: {
      charset: "",
      name: ["generator", "robots", "description"],
      property: [
        "og:type",
        "og:title",
        "og:url",
        "og:image",
        "og:image:alt",
        "og:description",
        "twitter:url",
        "twitter:title",
        "twitter:description",
        "twitter:image",
        "twitter:image:alt",
        "twitter:card",
        "twitter:site",
      ],
    },
  },
  Im = Object.values(ov),
  hd = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex",
  },
  zT = Object.entries(hd).reduce((t, [r, i]) => ((t[i] = r), t), {}),
  on = "data-rh",
  gi = {
    DEFAULT_TITLE: "defaultTitle",
    DEFER: "defer",
    ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
    ON_CHANGE_CLIENT_STATE: "onChangeClientState",
    TITLE_TEMPLATE: "titleTemplate",
    PRIORITIZE_SEO_TAGS: "prioritizeSeoTags",
  },
  yi = (t, r) => {
    for (let i = t.length - 1; i >= 0; i -= 1) {
      const s = t[i];
      if (Object.prototype.hasOwnProperty.call(s, r)) return s[r];
    }
    return null;
  },
  BT = (t) => {
    let r = yi(t, "title");
    const i = yi(t, gi.TITLE_TEMPLATE);
    if ((Array.isArray(r) && (r = r.join("")), i && r))
      return i.replace(/%s/g, () => r);
    const s = yi(t, gi.DEFAULT_TITLE);
    return r || s || void 0;
  },
  UT = (t) => yi(t, gi.ON_CHANGE_CLIENT_STATE) || (() => {}),
  Hu = (t, r) =>
    r
      .filter((i) => typeof i[t] < "u")
      .map((i) => i[t])
      .reduce((i, s) => ({ ...i, ...s }), {}),
  WT = (t, r) =>
    r
      .filter((i) => typeof i.base < "u")
      .map((i) => i.base)
      .reverse()
      .reduce((i, s) => {
        if (!i.length) {
          const l = Object.keys(s);
          for (let u = 0; u < l.length; u += 1) {
            const h = l[u].toLowerCase();
            if (t.indexOf(h) !== -1 && s[h]) return i.concat(s);
          }
        }
        return i;
      }, []),
  $T = (t) => console && typeof console.warn == "function" && console.warn(t),
  So = (t, r, i) => {
    const s = {};
    return i
      .filter((l) =>
        Array.isArray(l[t])
          ? !0
          : (typeof l[t] < "u" &&
              $T(
                `Helmet: ${t} should be of type "Array". Instead found type "${typeof l[t]}"`,
              ),
            !1),
      )
      .map((l) => l[t])
      .reverse()
      .reduce((l, u) => {
        const c = {};
        u.filter((p) => {
          let m;
          const y = Object.keys(p);
          for (let S = 0; S < y.length; S += 1) {
            const w = y[S],
              R = w.toLowerCase();
            (r.indexOf(R) !== -1 &&
              !(m === "rel" && p[m].toLowerCase() === "canonical") &&
              !(R === "rel" && p[R].toLowerCase() === "stylesheet") &&
              (m = R),
              r.indexOf(w) !== -1 &&
                (w === "innerHTML" || w === "cssText" || w === "itemprop") &&
                (m = w));
          }
          if (!m || !p[m]) return !1;
          const x = p[m].toLowerCase();
          return (
            s[m] || (s[m] = {}),
            c[m] || (c[m] = {}),
            s[m][x] ? !1 : ((c[m][x] = !0), !0)
          );
        })
          .reverse()
          .forEach((p) => l.push(p));
        const h = Object.keys(c);
        for (let p = 0; p < h.length; p += 1) {
          const m = h[p],
            y = { ...s[m], ...c[m] };
          s[m] = y;
        }
        return l;
      }, [])
      .reverse();
  },
  HT = (t, r) => {
    if (Array.isArray(t) && t.length) {
      for (let i = 0; i < t.length; i += 1) if (t[i][r]) return !0;
    }
    return !1;
  },
  KT = (t) => ({
    baseTag: WT(["href"], t),
    bodyAttributes: Hu("bodyAttributes", t),
    defer: yi(t, gi.DEFER),
    encode: yi(t, gi.ENCODE_SPECIAL_CHARACTERS),
    htmlAttributes: Hu("htmlAttributes", t),
    linkTags: So("link", ["rel", "href"], t),
    metaTags: So(
      "meta",
      ["name", "charset", "http-equiv", "property", "itemprop"],
      t,
    ),
    noscriptTags: So("noscript", ["innerHTML"], t),
    onChangeClientState: UT(t),
    scriptTags: So("script", ["src", "innerHTML"], t),
    styleTags: So("style", ["cssText"], t),
    title: BT(t),
    titleAttributes: Hu("titleAttributes", t),
    prioritizeSeoTags: HT(t, gi.PRIORITIZE_SEO_TAGS),
  }),
  sv = (t) => (Array.isArray(t) ? t.join("") : t),
  GT = (t, r) => {
    const i = Object.keys(t);
    for (let s = 0; s < i.length; s += 1)
      if (r[i[s]] && r[i[s]].includes(t[i[s]])) return !0;
    return !1;
  },
  Ku = (t, r) =>
    Array.isArray(t)
      ? t.reduce(
          (i, s) => (GT(s, r) ? i.priority.push(s) : i.default.push(s), i),
          { priority: [], default: [] },
        )
      : { default: t, priority: [] },
  Vm = (t, r) => ({ ...t, [r]: void 0 }),
  YT = ["noscript", "script", "style"],
  wc = (t, r = !0) =>
    r === !1
      ? String(t)
      : String(t)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#x27;"),
  av = (t) =>
    Object.keys(t).reduce((r, i) => {
      const s = typeof t[i] < "u" ? `${i}="${t[i]}"` : `${i}`;
      return r ? `${r} ${s}` : s;
    }, ""),
  XT = (t, r, i, s) => {
    const l = av(i),
      u = sv(r);
    return l
      ? `<${t} ${on}="true" ${l}>${wc(u, s)}</${t}>`
      : `<${t} ${on}="true">${wc(u, s)}</${t}>`;
  },
  qT = (t, r, i = !0) =>
    r.reduce((s, l) => {
      const u = l,
        c = Object.keys(u)
          .filter((m) => !(m === "innerHTML" || m === "cssText"))
          .reduce((m, y) => {
            const x = typeof u[y] > "u" ? y : `${y}="${wc(u[y], i)}"`;
            return m ? `${m} ${x}` : x;
          }, ""),
        h = u.innerHTML || u.cssText || "",
        p = YT.indexOf(t) === -1;
      return `${s}<${t} ${on}="true" ${c}${p ? "/>" : `>${h}</${t}>`}`;
    }, ""),
  lv = (t, r = {}) =>
    Object.keys(t).reduce((i, s) => {
      const l = hd[s];
      return ((i[l || s] = t[s]), i);
    }, r),
  QT = (t, r, i) => {
    const s = { key: r, [on]: !0 },
      l = lv(i, s);
    return [G.createElement("title", l, r)];
  },
  va = (t, r) =>
    r.map((i, s) => {
      const l = { key: s, [on]: !0 };
      return (
        Object.keys(i).forEach((u) => {
          const h = hd[u] || u;
          if (h === "innerHTML" || h === "cssText") {
            const p = i.innerHTML || i.cssText;
            l.dangerouslySetInnerHTML = { __html: p };
          } else l[h] = i[u];
        }),
        G.createElement(t, l)
      );
    }),
  Bt = (t, r, i = !0) => {
    switch (t) {
      case "title":
        return {
          toComponent: () => QT(t, r.title, r.titleAttributes),
          toString: () => XT(t, r.title, r.titleAttributes, i),
        };
      case "bodyAttributes":
      case "htmlAttributes":
        return { toComponent: () => lv(r), toString: () => av(r) };
      default:
        return { toComponent: () => va(t, r), toString: () => qT(t, r, i) };
    }
  },
  ZT = ({ metaTags: t, linkTags: r, scriptTags: i, encode: s }) => {
    const l = Ku(t, $u.meta),
      u = Ku(r, $u.link),
      c = Ku(i, $u.script);
    return {
      priorityMethods: {
        toComponent: () => [
          ...va("meta", l.priority),
          ...va("link", u.priority),
          ...va("script", c.priority),
        ],
        toString: () =>
          `${Bt("meta", l.priority, s)} ${Bt("link", u.priority, s)} ${Bt("script", c.priority, s)}`,
      },
      metaTags: l.default,
      linkTags: u.default,
      scriptTags: c.default,
    };
  },
  JT = (t) => {
    const {
      baseTag: r,
      bodyAttributes: i,
      encode: s = !0,
      htmlAttributes: l,
      noscriptTags: u,
      styleTags: c,
      title: h = "",
      titleAttributes: p,
      prioritizeSeoTags: m,
    } = t;
    let { linkTags: y, metaTags: x, scriptTags: S } = t,
      w = { toComponent: () => {}, toString: () => "" };
    return (
      m &&
        ({
          priorityMethods: w,
          linkTags: y,
          metaTags: x,
          scriptTags: S,
        } = ZT(t)),
      {
        priority: w,
        base: Bt("base", r, s),
        bodyAttributes: Bt("bodyAttributes", i, s),
        htmlAttributes: Bt("htmlAttributes", l, s),
        link: Bt("link", y, s),
        meta: Bt("meta", x, s),
        noscript: Bt("noscript", u, s),
        script: Bt("script", S, s),
        style: Bt("style", c, s),
        title: Bt("title", { title: h, titleAttributes: p }, s),
      }
    );
  },
  Sc = JT,
  ua = [],
  uv = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  ),
  kc = class {
    instances = [];
    canUseDOM = uv;
    context;
    value = {
      setHelmet: (t) => {
        this.context.helmet = t;
      },
      helmetInstances: {
        get: () => (this.canUseDOM ? ua : this.instances),
        add: (t) => {
          (this.canUseDOM ? ua : this.instances).push(t);
        },
        remove: (t) => {
          const r = (this.canUseDOM ? ua : this.instances).indexOf(t);
          (this.canUseDOM ? ua : this.instances).splice(r, 1);
        },
      },
    };
    constructor(t, r) {
      ((this.context = t),
        (this.canUseDOM = r || !1),
        r ||
          (t.helmet = Sc({
            baseTag: [],
            bodyAttributes: {},
            htmlAttributes: {},
            linkTags: [],
            metaTags: [],
            noscriptTags: [],
            scriptTags: [],
            styleTags: [],
            title: "",
            titleAttributes: {},
          })));
    }
  },
  eE = {},
  cv = G.createContext(eE),
  dv = class fv extends b.Component {
    static canUseDOM = uv;
    helmetData;
    constructor(r) {
      (super(r),
        (this.helmetData = new kc(this.props.context || {}, fv.canUseDOM)));
    }
    render() {
      return G.createElement(
        cv.Provider,
        { value: this.helmetData.value },
        this.props.children,
      );
    }
  },
  ci = (t, r) => {
    const i = document.head || document.querySelector("head"),
      s = i.querySelectorAll(`${t}[${on}]`),
      l = [].slice.call(s),
      u = [];
    let c;
    return (
      r &&
        r.length &&
        r.forEach((h) => {
          const p = document.createElement(t);
          for (const m in h)
            if (Object.prototype.hasOwnProperty.call(h, m))
              if (m === "innerHTML") p.innerHTML = h.innerHTML;
              else if (m === "cssText")
                p.styleSheet
                  ? (p.styleSheet.cssText = h.cssText)
                  : p.appendChild(document.createTextNode(h.cssText));
              else {
                const y = m,
                  x = typeof h[y] > "u" ? "" : h[y];
                p.setAttribute(m, x);
              }
          (p.setAttribute(on, "true"),
            l.some((m, y) => ((c = y), p.isEqualNode(m)))
              ? l.splice(c, 1)
              : u.push(p));
        }),
      l.forEach((h) => h.parentNode?.removeChild(h)),
      u.forEach((h) => i.appendChild(h)),
      { oldTags: l, newTags: u }
    );
  },
  bc = (t, r) => {
    const i = document.getElementsByTagName(t)[0];
    if (!i) return;
    const s = i.getAttribute(on),
      l = s ? s.split(",") : [],
      u = [...l],
      c = Object.keys(r);
    for (const h of c) {
      const p = r[h] || "";
      (i.getAttribute(h) !== p && i.setAttribute(h, p),
        l.indexOf(h) === -1 && l.push(h));
      const m = u.indexOf(h);
      m !== -1 && u.splice(m, 1);
    }
    for (let h = u.length - 1; h >= 0; h -= 1) i.removeAttribute(u[h]);
    l.length === u.length
      ? i.removeAttribute(on)
      : i.getAttribute(on) !== c.join(",") && i.setAttribute(on, c.join(","));
  },
  tE = (t, r) => {
    (typeof t < "u" && document.title !== t && (document.title = sv(t)),
      bc("title", r));
  },
  Om = (t, r) => {
    const {
      baseTag: i,
      bodyAttributes: s,
      htmlAttributes: l,
      linkTags: u,
      metaTags: c,
      noscriptTags: h,
      onChangeClientState: p,
      scriptTags: m,
      styleTags: y,
      title: x,
      titleAttributes: S,
    } = t;
    (bc("body", s), bc("html", l), tE(x, S));
    const w = {
        baseTag: ci("base", i),
        linkTags: ci("link", u),
        metaTags: ci("meta", c),
        noscriptTags: ci("noscript", h),
        scriptTags: ci("script", m),
        styleTags: ci("style", y),
      },
      R = {},
      P = {};
    (Object.keys(w).forEach((E) => {
      const { newTags: I, oldTags: D } = w[E];
      (I.length && (R[E] = I), D.length && (P[E] = w[E].oldTags));
    }),
      r && r(),
      p(t, R, P));
  },
  ko = null,
  nE = (t) => {
    (ko && cancelAnimationFrame(ko),
      t.defer
        ? (ko = requestAnimationFrame(() => {
            Om(t, () => {
              ko = null;
            });
          }))
        : (Om(t), (ko = null)));
  },
  rE = nE,
  _m = class extends b.Component {
    rendered = !1;
    shouldComponentUpdate(t) {
      return !FT(t, this.props);
    }
    componentDidUpdate() {
      this.emitChange();
    }
    componentWillUnmount() {
      const { helmetInstances: t } = this.props.context;
      (t.remove(this), this.emitChange());
    }
    emitChange() {
      const { helmetInstances: t, setHelmet: r } = this.props.context;
      let i = null;
      const s = KT(
        t.get().map((l) => {
          const u = { ...l.props };
          return (delete u.context, u);
        }),
      );
      (dv.canUseDOM ? rE(s) : Sc && (i = Sc(s)), r(i));
    }
    init() {
      if (this.rendered) return;
      this.rendered = !0;
      const { helmetInstances: t } = this.props.context;
      (t.add(this), this.emitChange());
    }
    render() {
      return (this.init(), null);
    }
  },
  Ni = class extends b.Component {
    static defaultProps = {
      defer: !0,
      encodeSpecialCharacters: !0,
      prioritizeSeoTags: !1,
    };
    shouldComponentUpdate(t) {
      return !LT(Vm(this.props, "helmetData"), Vm(t, "helmetData"));
    }
    mapNestedChildrenToProps(t, r) {
      if (!r) return null;
      switch (t.type) {
        case "script":
        case "noscript":
          return { innerHTML: r };
        case "style":
          return { cssText: r };
        default:
          throw new Error(
            `<${t.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`,
          );
      }
    }
    flattenArrayTypeChildren(t, r, i, s) {
      return {
        ...r,
        [t.type]: [
          ...(r[t.type] || []),
          { ...i, ...this.mapNestedChildrenToProps(t, s) },
        ],
      };
    }
    mapObjectTypeChildren(t, r, i, s) {
      switch (t.type) {
        case "title":
          return { ...r, [t.type]: s, titleAttributes: { ...i } };
        case "body":
          return { ...r, bodyAttributes: { ...i } };
        case "html":
          return { ...r, htmlAttributes: { ...i } };
        default:
          return { ...r, [t.type]: { ...i } };
      }
    }
    mapArrayTypeChildrenToProps(t, r) {
      let i = { ...r };
      return (
        Object.keys(t).forEach((s) => {
          i = { ...i, [s]: t[s] };
        }),
        i
      );
    }
    warnOnInvalidChildren(t, r) {
      return (
        Dm(
          Im.some((i) => t.type === i),
          typeof t.type == "function"
            ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information."
            : `Only elements types ${Im.join(", ")} are allowed. Helmet does not support rendering <${t.type}> elements. Refer to our API for more information.`,
        ),
        Dm(
          !r ||
            typeof r == "string" ||
            (Array.isArray(r) && !r.some((i) => typeof i != "string")),
          `Helmet expects a string as a child of <${t.type}>. Did you forget to wrap your children in braces? ( <${t.type}>{\`\`}</${t.type}> ) Refer to our API for more information.`,
        ),
        !0
      );
    }
    mapChildrenToProps(t, r) {
      let i = {};
      return (
        G.Children.forEach(t, (s) => {
          if (!s || !s.props) return;
          const { children: l, ...u } = s.props,
            c = Object.keys(u).reduce(
              (p, m) => ((p[zT[m] || m] = u[m]), p),
              {},
            );
          let { type: h } = s;
          switch (
            (typeof h == "symbol"
              ? (h = h.toString())
              : this.warnOnInvalidChildren(s, l),
            h)
          ) {
            case "Symbol(react.fragment)":
              r = this.mapChildrenToProps(l, r);
              break;
            case "link":
            case "meta":
            case "noscript":
            case "script":
            case "style":
              i = this.flattenArrayTypeChildren(s, i, c, l);
              break;
            default:
              r = this.mapObjectTypeChildren(s, r, c, l);
              break;
          }
        }),
        this.mapArrayTypeChildrenToProps(i, r)
      );
    }
    render() {
      const { children: t, ...r } = this.props;
      let i = { ...r },
        { helmetData: s } = r;
      if ((t && (i = this.mapChildrenToProps(t, i)), s && !(s instanceof kc))) {
        const l = s;
        ((s = new kc(l.context, !0)), delete i.helmetData);
      }
      return s
        ? G.createElement(_m, { ...i, context: s.value })
        : G.createElement(cv.Consumer, null, (l) =>
            G.createElement(_m, { ...i, context: l }),
          );
    }
  };
function iE() {
  return g.jsxs("main", {
    children: [
      g.jsxs(Ni, {
        children: [
          g.jsx("title", { children: "Waterfall | Premium Video Games" }),
          g.jsx("meta", {
            name: "description",
            content:
              "Crafting immersive experiences through atmosphere, storytelling, and meticulous design. Discover games that transcend entertainment.",
          }),
        ],
      }),
      g.jsx(Ti, {}),
      g.jsx(TT, {}),
      g.jsx(jT, {}),
      g.jsx(RT, {}),
      g.jsx(AT, {}),
      g.jsx(ji, {}),
    ],
  });
}
const oE = [
    { value: "2018", label: "Founded" },
    { value: "45+", label: "Team Members" },
    { value: "12", label: "Awards" },
    { value: "3M+", label: "Players Worldwide" },
  ],
  sE = [
    {
      year: "2018",
      title: "The Beginning",
      description:
        "A small team of passionate developers united by a shared vision: to create games that prioritize atmosphere and emotion over convention.",
    },
    {
      year: "2020",
      title: "First Release",
      description:
        "Echoes of Eternity launched to critical acclaim, establishing our philosophy of immersive storytelling and meticulous craftsmanship.",
    },
    {
      year: "2022",
      title: "Growing Together",
      description:
        "Our team expanded globally while maintaining the intimate, collaborative culture that defines our creative process.",
    },
    {
      year: "2025",
      title: "New Horizons",
      description:
        "With three titles in development, we continue pushing boundaries while staying true to our founding principles.",
    },
  ];
function aE() {
  return g.jsxs(g.Fragment, {
    children: [
      g.jsxs("section", {
        className: "relative min-h-[70vh] flex items-end overflow-hidden",
        children: [
          g.jsxs("div", {
            className: "absolute inset-0",
            children: [
              g.jsx("img", {
                src: "/images/about-hero.jpg",
                alt: "Waterfall studio",
                className: "absolute inset-0 w-full h-full object-cover",
              }),
              g.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20",
              }),
            ],
          }),
          g.jsx("div", {
            className:
              "relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40",
            children: g.jsxs(Le, {
              children: [
                g.jsx("span", {
                  className: "text-primary text-xs uppercase tracking-[0.3em]",
                  children: "Our Story",
                }),
                g.jsx("h1", {
                  className:
                    "mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight max-w-4xl text-balance",
                  children: "Crafting Worlds That Stay With You",
                }),
              ],
            }),
          }),
        ],
      }),
      g.jsx("section", {
        className: "py-16 bg-card border-y border-border",
        children: g.jsx("div", {
          className: "max-w-7xl mx-auto px-6 lg:px-8",
          children: g.jsx(ar, {
            className: "grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4",
            children: oE.map((t) =>
              g.jsxs(
                lr,
                {
                  className: "text-center",
                  children: [
                    g.jsx("div", {
                      className:
                        "font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                      children: t.value,
                    }),
                    g.jsx("div", {
                      className:
                        "mt-2 text-muted-foreground text-sm uppercase tracking-widest",
                      children: t.label,
                    }),
                  ],
                },
                t.label,
              ),
            ),
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-32 bg-background",
        children: g.jsx("div", {
          className: "max-w-7xl mx-auto px-6 lg:px-8",
          children: g.jsxs("div", {
            className:
              "grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center",
            children: [
              g.jsx(Le, {
                children: g.jsxs("div", {
                  children: [
                    g.jsx("span", {
                      className:
                        "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                      children: "Our Philosophy",
                    }),
                    g.jsx("h2", {
                      className:
                        "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                      children: "Every Detail Matters",
                    }),
                    g.jsxs("div", {
                      className:
                        "mt-8 space-y-6 text-muted-foreground leading-relaxed",
                      children: [
                        g.jsx("p", {
                          children:
                            "At Waterfall, we believe games are more than entertainment. They are experiences that can move, inspire, and transform. Every pixel, every note of music, every line of dialogue is an opportunity to create something meaningful.",
                        }),
                        g.jsx("p", {
                          children:
                            "We do not chase trends or compromise our vision for mass appeal. Instead, we focus on craftsmanship, on the subtle details that elevate a good game into an unforgettable journey.",
                        }),
                        g.jsx("p", {
                          children:
                            "Our games are for those who appreciate atmosphere, who value narrative depth, who seek experiences that linger long after the credits roll.",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              g.jsx(Le, {
                delay: 0.2,
                children: g.jsx("div", {
                  className: "relative aspect-[4/5] rounded-sm overflow-hidden",
                  children: g.jsx("img", {
                    src: "/images/about-team.jpg",
                    alt: "Waterfall team at work",
                    className: "absolute inset-0 w-full h-full object-cover",
                  }),
                }),
              }),
            ],
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-32 bg-card",
        children: g.jsxs("div", {
          className: "max-w-5xl mx-auto px-6 lg:px-8",
          children: [
            g.jsx(Le, {
              children: g.jsxs("div", {
                className: "text-center mb-20",
                children: [
                  g.jsx("span", {
                    className:
                      "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                    children: "Our Journey",
                  }),
                  g.jsx("h2", {
                    className:
                      "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                    children: "Milestones",
                  }),
                ],
              }),
            }),
            g.jsx(ar, {
              className: "space-y-16",
              children: sE.map((t, r) =>
                g.jsx(
                  lr,
                  {
                    children: g.jsxs("div", {
                      className: `flex flex-col md:flex-row gap-8 ${r % 2 === 1 ? "md:flex-row-reverse" : ""}`,
                      children: [
                        g.jsx("div", {
                          className: "md:w-1/4",
                          children: g.jsx("span", {
                            className: "font-serif text-5xl text-primary/30",
                            children: t.year,
                          }),
                        }),
                        g.jsxs("div", {
                          className: "md:w-3/4",
                          children: [
                            g.jsx("h3", {
                              className:
                                "font-serif text-2xl text-foreground tracking-tight",
                              children: t.title,
                            }),
                            g.jsx("p", {
                              className:
                                "mt-4 text-muted-foreground leading-relaxed",
                              children: t.description,
                            }),
                            g.jsx("div", {
                              className: "mt-6 w-16 h-px bg-border",
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  t.year,
                ),
              ),
            }),
          ],
        }),
      }),
      g.jsx("section", {
        className: "py-32 bg-background",
        children: g.jsx("div", {
          className: "max-w-4xl mx-auto px-6 lg:px-8 text-center",
          children: g.jsxs(Le, {
            children: [
              g.jsx("h2", {
                className:
                  "font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                children: "Ready to Experience Our Work?",
              }),
              g.jsx("p", {
                className:
                  "mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto",
                children:
                  "Explore our collection of immersive games or reach out to learn more about what we are building.",
              }),
              g.jsxs("div", {
                className:
                  "mt-12 flex flex-col sm:flex-row items-center justify-center gap-4",
                children: [
                  g.jsx(sn, {
                    asChild: !0,
                    size: "lg",
                    className:
                      "bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500",
                    children: g.jsx($e, {
                      to: "/catalogue",
                      children: "View Catalogue",
                    }),
                  }),
                  g.jsx(sn, {
                    asChild: !0,
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-border text-muted-foreground hover:text-foreground hover:border-primary/50 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500 bg-transparent",
                    children: g.jsx($e, {
                      to: "/contact",
                      children: "Contact Us",
                    }),
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function lE() {
  return g.jsxs("main", {
    children: [
      g.jsxs(Ni, {
        children: [
          g.jsx("title", { children: "About | Waterfall" }),
          g.jsx("meta", {
            name: "description",
            content:
              "Our story, our philosophy, and the passion that drives us to create unforgettable gaming experiences.",
          }),
        ],
      }),
      g.jsx(Ti, {}),
      g.jsx(aE, {}),
      g.jsx(ji, {}),
    ],
  });
}
const uE = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    year: "2020",
    image: "/images/game-1.jpg",
    description:
      "A sweeping journey through time and memory, where every choice echoes across millennia.",
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    year: "2022",
    image: "/images/game-2.jpg",
    description:
      "In the space between heartbeats, terror finds its home. Where silence speaks louder than screams.",
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    year: "2024",
    image: "/images/game-3.jpg",
    description:
      "From the ashes of the old world, a new day rises. Explore, survive, and rebuild.",
  },
  {
    id: "void-walker",
    title: "Void Walker",
    genre: "Sci-Fi Exploration",
    year: "Coming 2026",
    image: "/images/game-4.jpg",
    description:
      "Beyond the edge of known space lies something waiting. Something ancient. Something alive.",
  },
];
function cE() {
  return g.jsx("section", {
    className: "pt-40 pb-32 bg-background min-h-screen",
    children: g.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 lg:px-8",
      children: [
        g.jsx(Le, {
          children: g.jsxs("div", {
            className: "mb-20",
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                children: "Our Collection",
              }),
              g.jsx("h1", {
                className:
                  "mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight",
                children: "Catalogue",
              }),
              g.jsx("p", {
                className:
                  "mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl",
                children:
                  "Each title represents our commitment to atmosphere, narrative, and craftsmanship. Explore our collection of immersive experiences.",
              }),
            ],
          }),
        }),
        g.jsx(ar, {
          className: "grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12",
          children: uE.map((t) =>
            g.jsx(
              lr,
              {
                children: g.jsxs($e, {
                  to: `/catalogue/${t.id}`,
                  className: "group block",
                  children: [
                    g.jsxs("div", {
                      className:
                        "relative aspect-[16/10] overflow-hidden rounded-sm bg-card",
                      children: [
                        g.jsx("img", {
                          src: t.image || "/placeholder.svg",
                          alt: t.title,
                          className:
                            "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
                        }),
                        g.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500",
                        }),
                        g.jsx("div", {
                          className:
                            "absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-sm",
                          children: g.jsx("span", {
                            className: "text-foreground text-xs font-mono",
                            children: t.year,
                          }),
                        }),
                      ],
                    }),
                    g.jsxs("div", {
                      className: "mt-6",
                      children: [
                        g.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            g.jsx("span", {
                              className:
                                "text-primary text-xs uppercase tracking-widest",
                              children: t.genre,
                            }),
                            g.jsx("svg", {
                              className:
                                "w-5 h-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              children: g.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 1.5,
                                d: "M17 8l4 4m0 0l-4 4m4-4H3",
                              }),
                            }),
                          ],
                        }),
                        g.jsx("h2", {
                          className:
                            "mt-2 font-serif text-2xl lg:text-3xl text-foreground tracking-tight group-hover:text-primary transition-colors duration-500",
                          children: t.title,
                        }),
                        g.jsx("p", {
                          className:
                            "mt-3 text-muted-foreground leading-relaxed",
                          children: t.description,
                        }),
                        g.jsx("div", {
                          className:
                            "mt-4 w-0 group-hover:w-20 h-px bg-primary transition-all duration-700",
                        }),
                      ],
                    }),
                  ],
                }),
              },
              t.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function dE() {
  return g.jsxs("main", {
    children: [
      g.jsxs(Ni, {
        children: [
          g.jsx("title", { children: "Catalogue | Waterfall" }),
          g.jsx("meta", {
            name: "description",
            content:
              "Explore our collection of immersive video games. Each title crafted with atmosphere, storytelling, and meticulous attention to detail.",
          }),
        ],
      }),
      g.jsx(Ti, {}),
      g.jsx(cE, {}),
      g.jsx(ji, {}),
    ],
  });
}
function fE({ game: t }) {
  return g.jsxs(g.Fragment, {
    children: [
      g.jsxs("section", {
        className: "relative min-h-screen flex items-end overflow-hidden",
        children: [
          g.jsxs("div", {
            className: "absolute inset-0",
            children: [
              g.jsx("img", {
                src: t.heroImage || "/placeholder.svg",
                alt: t.title,
                className: "absolute inset-0 w-full h-full object-cover",
              }),
              g.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30",
              }),
              g.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent",
              }),
            ],
          }),
          g.jsx("div", {
            className:
              "relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40",
            children: g.jsxs(Le, {
              children: [
                g.jsxs("div", {
                  className: "flex items-center gap-4 mb-4",
                  children: [
                    g.jsx("span", {
                      className:
                        "text-primary text-xs uppercase tracking-[0.3em]",
                      children: t.genre,
                    }),
                    g.jsx("span", { className: "w-px h-4 bg-border" }),
                    g.jsx("span", {
                      className:
                        "text-muted-foreground text-xs uppercase tracking-widest",
                      children: t.year,
                    }),
                  ],
                }),
                g.jsx("h1", {
                  className:
                    "font-serif text-5xl md:text-6xl lg:text-8xl text-foreground tracking-tight max-w-4xl",
                  children: t.title,
                }),
                g.jsx("p", {
                  className:
                    "mt-6 text-muted-foreground text-xl leading-relaxed max-w-2xl",
                  children: t.description,
                }),
                g.jsxs("div", {
                  className:
                    "mt-10 flex flex-col sm:flex-row items-start gap-4",
                  children: [
                    g.jsx(sn, {
                      asChild: !0,
                      size: "lg",
                      className:
                        "bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500",
                      children: g.jsx($e, {
                        to: "/contact",
                        children: "Inquire Now",
                      }),
                    }),
                    t.rating &&
                      g.jsxs("div", {
                        className:
                          "flex items-center gap-3 px-6 py-4 border border-border rounded-sm",
                        children: [
                          g.jsx("span", {
                            className: "text-foreground font-serif text-2xl",
                            children: t.rating,
                          }),
                          g.jsx("span", {
                            className:
                              "text-muted-foreground text-xs uppercase tracking-widest",
                            children: "Critic Score",
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      t.awards &&
        t.awards.length > 0 &&
        g.jsx("section", {
          className: "py-12 bg-card border-y border-border",
          children: g.jsx("div", {
            className: "max-w-7xl mx-auto px-6 lg:px-8",
            children: g.jsx(ar, {
              className:
                "flex flex-wrap items-center justify-center gap-8 md:gap-16",
              children: t.awards.map((r) =>
                g.jsx(
                  lr,
                  {
                    children: g.jsx("div", {
                      className: "text-center",
                      children: g.jsx("span", {
                        className: "text-foreground text-sm tracking-wide",
                        children: r,
                      }),
                    }),
                  },
                  r,
                ),
              ),
            }),
          }),
        }),
      g.jsx("section", {
        className: "py-32 bg-background",
        children: g.jsx("div", {
          className: "max-w-5xl mx-auto px-6 lg:px-8",
          children: g.jsx(Le, {
            children: g.jsxs("div", {
              className: "grid grid-cols-1 lg:grid-cols-3 gap-16",
              children: [
                g.jsxs("div", {
                  children: [
                    g.jsx("span", {
                      className:
                        "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                      children: "About the Game",
                    }),
                    g.jsx("h2", {
                      className:
                        "mt-4 font-serif text-3xl md:text-4xl text-foreground tracking-tight",
                      children: "The Experience",
                    }),
                  ],
                }),
                g.jsx("div", {
                  className: "lg:col-span-2",
                  children: g.jsx("div", {
                    className: "prose prose-invert prose-lg max-w-none",
                    children: t.longDescription
                      .split(
                        `

`,
                      )
                      .map((r, i) =>
                        g.jsx(
                          "p",
                          {
                            className:
                              "text-muted-foreground leading-relaxed mb-6 last:mb-0",
                            children: r,
                          },
                          i,
                        ),
                      ),
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-32 bg-card",
        children: g.jsxs("div", {
          className: "max-w-5xl mx-auto px-6 lg:px-8",
          children: [
            g.jsx(Le, {
              children: g.jsxs("div", {
                className: "text-center mb-16",
                children: [
                  g.jsx("span", {
                    className:
                      "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                    children: "What Awaits",
                  }),
                  g.jsx("h2", {
                    className:
                      "mt-4 font-serif text-3xl md:text-4xl text-foreground tracking-tight",
                    children: "Key Features",
                  }),
                ],
              }),
            }),
            g.jsx(ar, {
              className: "grid grid-cols-1 md:grid-cols-2 gap-6",
              children: t.features.map((r, i) =>
                g.jsx(
                  lr,
                  {
                    children: g.jsxs("div", {
                      className:
                        "flex items-start gap-4 p-6 bg-background border border-border rounded-sm group hover:border-primary/30 transition-colors duration-500",
                      children: [
                        g.jsx("span", {
                          className: "text-primary font-mono text-sm",
                          children: String(i + 1).padStart(2, "0"),
                        }),
                        g.jsx("span", {
                          className: "text-foreground leading-relaxed",
                          children: r,
                        }),
                      ],
                    }),
                  },
                  r,
                ),
              ),
            }),
          ],
        }),
      }),
      g.jsx("section", {
        className: "py-20 bg-background border-t border-border",
        children: g.jsx("div", {
          className: "max-w-5xl mx-auto px-6 lg:px-8",
          children: g.jsx(Le, {
            children: g.jsxs("div", {
              className:
                "flex flex-col md:flex-row md:items-center md:justify-between gap-8",
              children: [
                g.jsxs("div", {
                  children: [
                    g.jsx("span", {
                      className:
                        "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                      children: "Available On",
                    }),
                    g.jsx("div", {
                      className: "mt-4 flex flex-wrap gap-4",
                      children: t.platforms.map((r) =>
                        g.jsx(
                          "span",
                          {
                            className:
                              "px-4 py-2 border border-border text-foreground text-sm tracking-wide rounded-sm",
                            children: r,
                          },
                          r,
                        ),
                      ),
                    }),
                  ],
                }),
                g.jsx(sn, {
                  asChild: !0,
                  size: "lg",
                  className:
                    "bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500",
                  children: g.jsx($e, {
                    to: "/contact",
                    children: "Contact Us",
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-16 bg-card border-t border-border",
        children: g.jsx("div", {
          className: "max-w-5xl mx-auto px-6 lg:px-8 text-center",
          children: g.jsxs($e, {
            to: "/catalogue",
            className:
              "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm uppercase tracking-widest transition-colors duration-300 group",
            children: [
              g.jsx("svg", {
                className:
                  "w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                children: g.jsx("path", {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 1.5,
                  d: "M7 16l-4-4m0 0l4-4m-4 4h18",
                }),
              }),
              "Back to Catalogue",
            ],
          }),
        }),
      }),
    ],
  });
}
const hE = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    year: "2020",
    image: "/images/game-1.jpg",
    heroImage: "/images/game-1.jpg",
    description:
      "A sweeping journey through time and memory, where every choice echoes across millennia.",
    longDescription: `In Echoes of Eternity, you are the last Guardian of Time, tasked with preventing the unraveling of reality itself. Travel through beautifully realized epochs—from ancient temples shrouded in mist to neon-drenched futures on the brink of collapse.

Every decision you make ripples through time, affecting characters, civilizations, and the very fabric of existence. The game weaves a deeply personal narrative with epic scope, asking profound questions about memory, identity, and the choices that define us.

With over 80 hours of story content, a revolutionary combat system that evolves with your temporal powers, and an orchestral score recorded with the London Symphony Orchestra, Echoes of Eternity is our most ambitious work yet.`,
    features: [
      "80+ hours of branching narrative",
      "Revolutionary time-manipulation combat",
      "12 distinct historical eras to explore",
      "Dynamic world that responds to your choices",
      "Original orchestral score",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.2/10",
    awards: ["Game of the Year 2020", "Best Narrative", "Best Art Direction"],
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    year: "2022",
    image: "/images/game-2.jpg",
    heroImage: "/images/game-2.jpg",
    description:
      "In the space between heartbeats, terror finds its home. Where silence speaks louder than screams.",
    longDescription: `Silent Meridian redefines atmospheric horror through restraint and suggestion. You play as Elara Chen, a sound designer who returns to her childhood home after her mother's mysterious death, only to discover that the house has changed—and so has she.

Rather than relying on jump scares, Silent Meridian builds dread through absence. The things you cannot see, cannot hear, cannot understand become sources of mounting terror. The game uses revolutionary audio technology to create spaces that feel alive with hidden presence.

Every playthrough reveals new layers of the narrative, with multiple endings that recontextualize everything you thought you knew. This is horror for those who appreciate slow-burn tension and psychological depth over cheap thrills.`,
    features: [
      "Groundbreaking spatial audio design",
      "Non-linear narrative exploration",
      "Multiple endings with New Game+ revelations",
      "Psychological horror without jump scares",
      "Photorealistic Victorian environment",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.0/10",
    awards: ["Best Horror Game 2022", "Best Sound Design", "Best Atmosphere"],
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    year: "2024",
    image: "/images/game-3.jpg",
    heroImage: "/images/game-3.jpg",
    description:
      "From the ashes of the old world, a new day rises. Explore, survive, and rebuild.",
    longDescription: `Three hundred years after the Collapse, humanity endures in scattered communities among the ruins of a once-great civilization. In Crimson Dawn, you are a Pathfinder—one of the brave few who ventures into the dangerous wilds to find the resources and knowledge your people need to survive.

Unlike other survival games, Crimson Dawn focuses on hope rather than despair. Your choices shape the future of your community, influencing its culture, technology, and relationships with neighboring settlements. The world is dangerous but beautiful, filled with mysteries left behind by our ancestors.

With a living world that evolves based on player actions across the community, emergent storytelling systems that create unique experiences, and a deep crafting system rooted in real science, Crimson Dawn offers hundreds of hours of meaningful exploration and discovery.`,
    features: [
      "500+ square kilometers of explorable world",
      "Community-building with meaningful consequences",
      "Science-based crafting and technology",
      "Dynamic weather and seasonal systems",
      "Cooperative multiplayer for up to 4 players",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X"],
    rating: "9.4/10",
    awards: ["Most Anticipated 2024", "Best Open World"],
  },
  {
    id: "void-walker",
    title: "Void Walker",
    genre: "Sci-Fi Exploration",
    year: "Coming 2026",
    image: "/images/game-4.jpg",
    heroImage: "/images/game-4.jpg",
    description:
      "Beyond the edge of known space lies something waiting. Something ancient. Something alive.",
    longDescription: `Humanity's first faster-than-light vessel, the ESV Prometheus, has made contact with something at the edge of the galaxy. Something that has been waiting for us. In Void Walker, you are among the crew sent to investigate—and what you find will change everything we thought we knew about our place in the universe.

Void Walker combines the isolated horror of deep space with the wonder of cosmic discovery. Explore derelict alien structures older than our solar system, piece together the history of civilizations that rose and fell before Earth existed, and confront the terrifying implications of what lies beyond.

With a focus on environmental storytelling, hard science fiction atmosphere, and a narrative that rewards observation and curiosity, Void Walker represents our most ambitious project yet—a meditation on humanity's cosmic insignificance and eternal hope.`,
    features: [
      "Vast alien environments to explore",
      "Hard sci-fi atmosphere and worldbuilding",
      "Environmental storytelling and discovery",
      "Zero-gravity exploration mechanics",
      "Original score by award-winning composer",
    ],
    platforms: ["PC", "PlayStation 5", "Xbox Series X", "PC VR"],
  },
];
function pE(t) {
  return hE.find((r) => r.id === t);
}
function mE() {
  const { id: t } = Q0(),
    r = t ? pE(t) : void 0;
  return r
    ? g.jsxs("main", {
        children: [
          g.jsxs(Ni, {
            children: [
              g.jsx("title", { children: `${r.title} | Waterfall` }),
              g.jsx("meta", { name: "description", content: r.description }),
            ],
          }),
          g.jsx(Ti, {}),
          g.jsx(fE, { game: r }),
          g.jsx(ji, {}),
        ],
      })
    : g.jsx(dw, { to: "/404", replace: !0 });
}
const gE = [
  {
    title: "General Inquiries",
    description: "Questions about our games, company, or anything else.",
    email: "hello@waterfall.games",
  },
  {
    title: "Press & Media",
    description: "Interview requests, review copies, and media assets.",
    email: "press@waterfall.games",
  },
  {
    title: "Partnerships",
    description: "Business development and collaboration opportunities.",
    email: "partners@waterfall.games",
  },
];
function yE() {
  const [t, r] = b.useState(!1),
    [i, s] = b.useState(!1),
    l = async (u) => {
      (u.preventDefault(),
        r(!0),
        await new Promise((c) => setTimeout(c, 1500)),
        r(!1),
        s(!0));
    };
  return g.jsxs(g.Fragment, {
    children: [
      g.jsx("section", {
        className: "pt-40 pb-20 bg-background",
        children: g.jsx("div", {
          className: "max-w-7xl mx-auto px-6 lg:px-8",
          children: g.jsxs(Le, {
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                children: "Reach Out",
              }),
              g.jsx("h1", {
                className:
                  "mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight max-w-4xl",
                children: "Let's Start a Conversation",
              }),
              g.jsx("p", {
                className:
                  "mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl",
                children:
                  "Whether you have questions about our games, want to explore partnership opportunities, or just want to say hello, we would love to hear from you.",
              }),
            ],
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-16 bg-card border-y border-border",
        children: g.jsx("div", {
          className: "max-w-7xl mx-auto px-6 lg:px-8",
          children: g.jsx(ar, {
            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
            children: gE.map((u) =>
              g.jsx(
                lr,
                {
                  children: g.jsxs("div", {
                    className: "group",
                    children: [
                      g.jsx("h3", {
                        className:
                          "font-serif text-xl text-foreground tracking-tight",
                        children: u.title,
                      }),
                      g.jsx("p", {
                        className:
                          "mt-2 text-muted-foreground text-sm leading-relaxed",
                        children: u.description,
                      }),
                      g.jsx("a", {
                        href: `mailto:${u.email}`,
                        className:
                          "inline-block mt-4 text-primary text-sm tracking-wide hover:underline underline-offset-4 transition-all duration-300",
                        children: u.email,
                      }),
                    ],
                  }),
                },
                u.title,
              ),
            ),
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-32 bg-background",
        children: g.jsxs("div", {
          className: "max-w-3xl mx-auto px-6 lg:px-8",
          children: [
            g.jsx(Le, {
              children: g.jsxs("div", {
                className: "text-center mb-16",
                children: [
                  g.jsx("span", {
                    className:
                      "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                    children: "Send a Message",
                  }),
                  g.jsx("h2", {
                    className:
                      "mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight",
                    children: "Contact Form",
                  }),
                  g.jsx("p", {
                    className:
                      "mt-6 text-muted-foreground leading-relaxed max-w-lg mx-auto",
                    children:
                      "Fill out the form below and we will get back to you as soon as possible. We typically respond within 2-3 business days.",
                  }),
                ],
              }),
            }),
            g.jsx(Le, {
              delay: 0.2,
              children: i
                ? g.jsxs("div", {
                    className: "text-center py-16",
                    children: [
                      g.jsx("div", {
                        className:
                          "w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center",
                        children: g.jsx("svg", {
                          className: "w-8 h-8 text-primary",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          children: g.jsx("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 1.5,
                            d: "M5 13l4 4L19 7",
                          }),
                        }),
                      }),
                      g.jsx("h3", {
                        className: "font-serif text-2xl text-foreground mb-2",
                        children: "Message Sent Successfully",
                      }),
                      g.jsx("p", {
                        className: "text-muted-foreground",
                        children:
                          "Thank you for reaching out. We will be in touch soon.",
                      }),
                      g.jsx(sn, {
                        onClick: () => s(!1),
                        variant: "outline",
                        className:
                          "mt-8 border-border text-muted-foreground hover:text-foreground hover:border-primary/50",
                        children: "Send Another Message",
                      }),
                    ],
                  })
                : g.jsxs("form", {
                    onSubmit: l,
                    className: "space-y-6",
                    children: [
                      g.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                        children: [
                          g.jsxs("div", {
                            children: [
                              g.jsx("label", {
                                htmlFor: "firstName",
                                className:
                                  "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                                children: "First Name",
                              }),
                              g.jsx(Mr, {
                                id: "firstName",
                                name: "firstName",
                                required: !0,
                                placeholder: "Your first name",
                                className:
                                  "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                              }),
                            ],
                          }),
                          g.jsxs("div", {
                            children: [
                              g.jsx("label", {
                                htmlFor: "lastName",
                                className:
                                  "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                                children: "Last Name",
                              }),
                              g.jsx(Mr, {
                                id: "lastName",
                                name: "lastName",
                                required: !0,
                                placeholder: "Your last name",
                                className:
                                  "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                              }),
                            ],
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        children: [
                          g.jsx("label", {
                            htmlFor: "email",
                            className:
                              "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                            children: "Email Address",
                          }),
                          g.jsx(Mr, {
                            id: "email",
                            name: "email",
                            type: "email",
                            required: !0,
                            placeholder: "your@email.com",
                            className:
                              "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        children: [
                          g.jsx("label", {
                            htmlFor: "subject",
                            className:
                              "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                            children: "Subject",
                          }),
                          g.jsx(Mr, {
                            id: "subject",
                            name: "subject",
                            required: !0,
                            placeholder: "What would you like to discuss?",
                            className:
                              "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300",
                          }),
                        ],
                      }),
                      g.jsxs("div", {
                        children: [
                          g.jsx("label", {
                            htmlFor: "message",
                            className:
                              "block text-xs uppercase tracking-widest text-muted-foreground mb-2",
                            children: "Message",
                          }),
                          g.jsx(iv, {
                            id: "message",
                            name: "message",
                            required: !0,
                            rows: 8,
                            placeholder: "Tell us more about your inquiry...",
                            className:
                              "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300 resize-none",
                          }),
                        ],
                      }),
                      g.jsx("div", {
                        className: "pt-4",
                        children: g.jsx(sn, {
                          type: "submit",
                          size: "lg",
                          disabled: t,
                          className:
                            "w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-sm uppercase tracking-widest transition-all duration-500 disabled:opacity-50",
                          children: t ? "Sending..." : "Send Message",
                        }),
                      }),
                      g.jsxs("p", {
                        className: "text-muted-foreground text-xs mt-6",
                        children: [
                          "By submitting this form, you agree to our",
                          " ",
                          g.jsx("a", {
                            href: "/terms",
                            className:
                              "text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4",
                            children: "Terms of Service",
                          }),
                          " ",
                          "and",
                          " ",
                          g.jsx("a", {
                            href: "/terms#privacy",
                            className:
                              "text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4",
                            children: "Privacy Policy",
                          }),
                          ".",
                        ],
                      }),
                    ],
                  }),
            }),
          ],
        }),
      }),
      g.jsx("section", {
        className: "py-20 bg-card border-t border-border",
        children: g.jsx("div", {
          className: "max-w-7xl mx-auto px-6 lg:px-8",
          children: g.jsx(Le, {
            children: g.jsxs("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-12",
              children: [
                g.jsxs("div", {
                  children: [
                    g.jsx("span", {
                      className:
                        "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                      children: "Our Studio",
                    }),
                    g.jsx("h3", {
                      className:
                        "mt-4 font-serif text-2xl text-foreground tracking-tight",
                      children: "Based in San Francisco",
                    }),
                    g.jsx("p", {
                      className: "mt-4 text-muted-foreground leading-relaxed",
                      children:
                        "Our team works from a studio in the heart of San Francisco, with remote collaborators around the world. While we do not accept walk-ins, we are always happy to schedule meetings for press, partners, and industry professionals.",
                    }),
                  ],
                }),
                g.jsx("div", {
                  className: "flex flex-col justify-center",
                  children: g.jsxs("div", {
                    className: "text-muted-foreground text-sm",
                    children: [
                      g.jsx("p", { children: "Waterfall Games, Inc." }),
                      g.jsx("p", {
                        className: "mt-1",
                        children: "548 Market Street, Suite 34000",
                      }),
                      g.jsx("p", { children: "San Francisco, CA 94104" }),
                      g.jsx("p", {
                        className: "mt-4",
                        children: "United States",
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    ],
  });
}
function vE() {
  return g.jsxs("main", {
    children: [
      g.jsxs(Ni, {
        children: [
          g.jsx("title", { children: "Contact | Waterfall" }),
          g.jsx("meta", {
            name: "description",
            content:
              "Get in touch with Waterfall. We'd love to hear from you about our games, partnerships, or any questions you might have.",
          }),
        ],
      }),
      g.jsx(Ti, {}),
      g.jsx(yE, {}),
      g.jsx(ji, {}),
    ],
  });
}
const xE = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using the Waterfall website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all visitors, users, and others who access or use our services.`,
    },
    {
      title: "2. Use of Services",
      content: `You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:

• Use the services in any way that violates applicable laws or regulations
• Attempt to gain unauthorized access to any portion of the services
• Interfere with or disrupt the integrity or performance of the services
• Transmit any harmful code, viruses, or malicious software
• Collect or harvest any information from our services without consent`,
    },
    {
      title: "3. Intellectual Property",
      content: `All content, features, and functionality of our services, including but not limited to text, graphics, logos, images, audio, video, and software, are owned by Waterfall Games, Inc. and are protected by international copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or otherwise exploit any of our content without express written permission.`,
    },
    {
      title: "4. User Content",
      content: `If you submit content to our services (such as feedback, suggestions, or messages through our contact forms), you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, and distribute that content in connection with our services.

You represent that you own or have the necessary rights to the content you submit.`,
    },
    {
      title: "5. Third-Party Links",
      content:
        "Our services may contain links to third-party websites or services that are not owned or controlled by Waterfall. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.",
    },
    {
      title: "6. Disclaimer of Warranties",
      content:
        'Our services are provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that our services will be uninterrupted, secure, or error-free.',
    },
    {
      title: "7. Limitation of Liability",
      content:
        "To the fullest extent permitted by law, Waterfall Games, Inc. shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.",
    },
    {
      title: "8. Changes to Terms",
      content:
        'We reserve the right to modify these terms at any time. We will notify users of any material changes by updating the "Last Updated" date at the top of this page. Your continued use of our services after any changes constitutes acceptance of the new terms.',
    },
  ],
  wE = [
    {
      title: "1. Information We Collect",
      content: `We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include:

• Name and contact information (email address, phone number)
• Company or organization name
• Message content and correspondence history
• Any other information you choose to provide`,
    },
    {
      title: "2. How We Use Your Information",
      content: `We use the information we collect to:

• Respond to your inquiries and provide customer support
• Send you updates, newsletters, and marketing communications (with your consent)
• Improve and develop our services
• Comply with legal obligations
• Protect our rights and prevent fraud`,
    },
    {
      title: "3. Information Sharing",
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:

• To trusted service providers who assist us in operating our website and conducting our business
• When required by law or to protect our rights
• In connection with a merger, acquisition, or sale of assets`,
    },
    {
      title: "4. Data Security",
      content:
        "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.",
    },
    {
      title: "5. Cookies and Tracking",
      content:
        "We use cookies and similar tracking technologies to analyze trends, administer the website, and gather demographic information. You can control cookies through your browser settings, though this may affect your experience on our site.",
    },
    {
      title: "6. Your Rights",
      content: `Depending on your location, you may have rights regarding your personal information, including:

• The right to access your personal data
• The right to correct inaccurate data
• The right to request deletion of your data
• The right to opt out of marketing communications

To exercise these rights, please contact us at privacy@waterfall.games.`,
    },
    {
      title: "7. Children's Privacy",
      content:
        "Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us.",
    },
    {
      title: "8. Contact Us",
      content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

Waterfall Games, Inc.
548 Market Street, Suite 34000
San Francisco, CA 94104
Email: privacy@waterfall.games`,
    },
  ];
function SE() {
  return g.jsxs(g.Fragment, {
    children: [
      g.jsx("section", {
        className: "pt-40 pb-16 bg-background",
        children: g.jsx("div", {
          className: "max-w-4xl mx-auto px-6 lg:px-8",
          children: g.jsxs(Le, {
            children: [
              g.jsx("span", {
                className:
                  "text-muted-foreground text-xs uppercase tracking-[0.3em]",
                children: "Legal",
              }),
              g.jsx("h1", {
                className:
                  "mt-4 font-serif text-5xl md:text-6xl text-foreground tracking-tight",
                children: "Terms & Privacy",
              }),
              g.jsx("p", {
                className: "mt-6 text-muted-foreground leading-relaxed",
                children: "Last updated: January 2026",
              }),
            ],
          }),
        }),
      }),
      g.jsx("section", {
        className: "py-16 bg-background",
        children: g.jsxs("div", {
          className: "max-w-4xl mx-auto px-6 lg:px-8",
          children: [
            g.jsx(Le, {
              children: g.jsx("h2", {
                className:
                  "font-serif text-3xl text-foreground tracking-tight mb-12",
                children: "Terms of Service",
              }),
            }),
            g.jsx("div", {
              className: "space-y-12",
              children: xE.map((t, r) =>
                g.jsx(
                  Le,
                  {
                    delay: r * 0.05,
                    children: g.jsxs("div", {
                      className:
                        "border-l-2 border-border pl-6 hover:border-primary/50 transition-colors duration-500",
                      children: [
                        g.jsx("h3", {
                          className: "text-lg font-medium text-foreground mb-4",
                          children: t.title,
                        }),
                        g.jsx("div", {
                          className:
                            "text-muted-foreground leading-relaxed whitespace-pre-line",
                          children: t.content,
                        }),
                      ],
                    }),
                  },
                  t.title,
                ),
              ),
            }),
          ],
        }),
      }),
      g.jsx("div", {
        className: "max-w-4xl mx-auto px-6 lg:px-8",
        children: g.jsx("div", { className: "border-t border-border" }),
      }),
      g.jsx("section", {
        id: "privacy",
        className: "py-16 bg-background scroll-mt-32",
        children: g.jsxs("div", {
          className: "max-w-4xl mx-auto px-6 lg:px-8",
          children: [
            g.jsx(Le, {
              children: g.jsx("h2", {
                className:
                  "font-serif text-3xl text-foreground tracking-tight mb-12",
                children: "Privacy Policy",
              }),
            }),
            g.jsx("div", {
              className: "space-y-12",
              children: wE.map((t, r) =>
                g.jsx(
                  Le,
                  {
                    delay: r * 0.05,
                    children: g.jsxs("div", {
                      className:
                        "border-l-2 border-border pl-6 hover:border-primary/50 transition-colors duration-500",
                      children: [
                        g.jsx("h3", {
                          className: "text-lg font-medium text-foreground mb-4",
                          children: t.title,
                        }),
                        g.jsx("div", {
                          className:
                            "text-muted-foreground leading-relaxed whitespace-pre-line",
                          children: t.content,
                        }),
                      ],
                    }),
                  },
                  t.title,
                ),
              ),
            }),
          ],
        }),
      }),
      g.jsx("section", {
        className: "py-16 bg-card border-t border-border",
        children: g.jsx("div", {
          className: "max-w-4xl mx-auto px-6 lg:px-8 text-center",
          children: g.jsx(Le, {
            children: g.jsxs("p", {
              className: "text-muted-foreground",
              children: [
                "Have questions about our terms or privacy practices?",
                " ",
                g.jsx("a", {
                  href: "/contact",
                  className:
                    "text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4",
                  children: "Contact us",
                }),
              ],
            }),
          }),
        }),
      }),
    ],
  });
}
function kE() {
  return g.jsxs("main", {
    children: [
      g.jsxs(Ni, {
        children: [
          g.jsx("title", { children: "Terms of Service | Waterfall" }),
          g.jsx("meta", {
            name: "description",
            content:
              "Terms of Service and Privacy Policy for Waterfall Games. Read about our policies regarding your use of our website and services.",
          }),
        ],
      }),
      g.jsx(Ti, {}),
      g.jsx(SE, {}),
      g.jsx(ji, {}),
    ],
  });
}
var bE = (t, r, i, s, l, u, c, h) => {
    let p = document.documentElement,
      m = ["light", "dark"];
    function y(w) {
      ((Array.isArray(t) ? t : [t]).forEach((R) => {
        let P = R === "class",
          E = P && u ? l.map((I) => u[I] || I) : l;
        P
          ? (p.classList.remove(...E), p.classList.add(u && u[w] ? u[w] : w))
          : p.setAttribute(R, w);
      }),
        x(w));
    }
    function x(w) {
      h && m.includes(w) && (p.style.colorScheme = w);
    }
    function S() {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    if (s) y(s);
    else
      try {
        let w = localStorage.getItem(r) || i,
          R = c && w === "system" ? S() : w;
        y(R);
      } catch {}
  },
  CE = b.createContext(void 0),
  TE = { setTheme: (t) => {}, themes: [] },
  EE = () => {
    var t;
    return (t = b.useContext(CE)) != null ? t : TE;
  };
b.memo(
  ({
    forcedTheme: t,
    storageKey: r,
    attribute: i,
    enableSystem: s,
    enableColorScheme: l,
    defaultTheme: u,
    value: c,
    themes: h,
    nonce: p,
    scriptProps: m,
  }) => {
    let y = JSON.stringify([i, r, u, t, h, c, s, l]).slice(1, -1);
    return b.createElement("script", {
      ...m,
      suppressHydrationWarning: !0,
      nonce: typeof window > "u" ? p : "",
      dangerouslySetInnerHTML: { __html: `(${bE.toString()})(${y})` },
    });
  },
);
var PE = (t) => {
    switch (t) {
      case "success":
        return RE;
      case "info":
        return ME;
      case "warning":
        return AE;
      case "error":
        return DE;
      default:
        return null;
    }
  },
  jE = Array(12).fill(0),
  NE = ({ visible: t, className: r }) =>
    G.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", r].filter(Boolean).join(" "),
        "data-visible": t,
      },
      G.createElement(
        "div",
        { className: "sonner-spinner" },
        jE.map((i, s) =>
          G.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${s}`,
          }),
        ),
      ),
    ),
  RE = G.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    G.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  AE = G.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    G.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  ME = G.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    G.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  DE = G.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    G.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  LE = G.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    G.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    G.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  ),
  IE = () => {
    let [t, r] = G.useState(document.hidden);
    return (
      G.useEffect(() => {
        let i = () => {
          r(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", i),
          () => window.removeEventListener("visibilitychange", i)
        );
      }, []),
      t
    );
  },
  Cc = 1,
  VE = class {
    constructor() {
      ((this.subscribe = (t) => (
        this.subscribers.push(t),
        () => {
          let r = this.subscribers.indexOf(t);
          this.subscribers.splice(r, 1);
        }
      )),
        (this.publish = (t) => {
          this.subscribers.forEach((r) => r(t));
        }),
        (this.addToast = (t) => {
          (this.publish(t), (this.toasts = [...this.toasts, t]));
        }),
        (this.create = (t) => {
          var r;
          let { message: i, ...s } = t,
            l =
              typeof t?.id == "number" ||
              ((r = t.id) == null ? void 0 : r.length) > 0
                ? t.id
                : Cc++,
            u = this.toasts.find((h) => h.id === l),
            c = t.dismissible === void 0 ? !0 : t.dismissible;
          return (
            this.dismissedToasts.has(l) && this.dismissedToasts.delete(l),
            u
              ? (this.toasts = this.toasts.map((h) =>
                  h.id === l
                    ? (this.publish({ ...h, ...t, id: l, title: i }),
                      { ...h, ...t, id: l, dismissible: c, title: i })
                    : h,
                ))
              : this.addToast({ title: i, ...s, dismissible: c, id: l }),
            l
          );
        }),
        (this.dismiss = (t) => (
          this.dismissedToasts.add(t),
          t ||
            this.toasts.forEach((r) => {
              this.subscribers.forEach((i) => i({ id: r.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((r) => r({ id: t, dismiss: !0 })),
          t
        )),
        (this.message = (t, r) => this.create({ ...r, message: t })),
        (this.error = (t, r) =>
          this.create({ ...r, message: t, type: "error" })),
        (this.success = (t, r) =>
          this.create({ ...r, type: "success", message: t })),
        (this.info = (t, r) => this.create({ ...r, type: "info", message: t })),
        (this.warning = (t, r) =>
          this.create({ ...r, type: "warning", message: t })),
        (this.loading = (t, r) =>
          this.create({ ...r, type: "loading", message: t })),
        (this.promise = (t, r) => {
          if (!r) return;
          let i;
          r.loading !== void 0 &&
            (i = this.create({
              ...r,
              promise: t,
              type: "loading",
              message: r.loading,
              description:
                typeof r.description != "function" ? r.description : void 0,
            }));
          let s = t instanceof Promise ? t : t(),
            l = i !== void 0,
            u,
            c = s
              .then(async (p) => {
                if (((u = ["resolve", p]), G.isValidElement(p)))
                  ((l = !1),
                    this.create({ id: i, type: "default", message: p }));
                else if (_E(p) && !p.ok) {
                  l = !1;
                  let m =
                      typeof r.error == "function"
                        ? await r.error(`HTTP error! status: ${p.status}`)
                        : r.error,
                    y =
                      typeof r.description == "function"
                        ? await r.description(`HTTP error! status: ${p.status}`)
                        : r.description;
                  this.create({
                    id: i,
                    type: "error",
                    message: m,
                    description: y,
                  });
                } else if (r.success !== void 0) {
                  l = !1;
                  let m =
                      typeof r.success == "function"
                        ? await r.success(p)
                        : r.success,
                    y =
                      typeof r.description == "function"
                        ? await r.description(p)
                        : r.description;
                  this.create({
                    id: i,
                    type: "success",
                    message: m,
                    description: y,
                  });
                }
              })
              .catch(async (p) => {
                if (((u = ["reject", p]), r.error !== void 0)) {
                  l = !1;
                  let m =
                      typeof r.error == "function" ? await r.error(p) : r.error,
                    y =
                      typeof r.description == "function"
                        ? await r.description(p)
                        : r.description;
                  this.create({
                    id: i,
                    type: "error",
                    message: m,
                    description: y,
                  });
                }
              })
              .finally(() => {
                var p;
                (l && (this.dismiss(i), (i = void 0)),
                  (p = r.finally) == null || p.call(r));
              }),
            h = () =>
              new Promise((p, m) =>
                c.then(() => (u[0] === "reject" ? m(u[1]) : p(u[1]))).catch(m),
              );
          return typeof i != "string" && typeof i != "number"
            ? { unwrap: h }
            : Object.assign(i, { unwrap: h });
        }),
        (this.custom = (t, r) => {
          let i = r?.id || Cc++;
          return (this.create({ jsx: t(i), id: i, ...r }), i);
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((t) => !this.dismissedToasts.has(t.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set()));
    }
  },
  Pt = new VE(),
  OE = (t, r) => {
    let i = r?.id || Cc++;
    return (Pt.addToast({ title: t, ...r, id: i }), i);
  },
  _E = (t) =>
    t &&
    typeof t == "object" &&
    "ok" in t &&
    typeof t.ok == "boolean" &&
    "status" in t &&
    typeof t.status == "number",
  FE = OE,
  zE = () => Pt.toasts,
  BE = () => Pt.getActiveToasts();
Object.assign(
  FE,
  {
    success: Pt.success,
    info: Pt.info,
    warning: Pt.warning,
    error: Pt.error,
    custom: Pt.custom,
    message: Pt.message,
    promise: Pt.promise,
    dismiss: Pt.dismiss,
    loading: Pt.loading,
  },
  { getHistory: zE, getToasts: BE },
);
function UE(t, { insertAt: r } = {}) {
  if (typeof document > "u") return;
  let i = document.head || document.getElementsByTagName("head")[0],
    s = document.createElement("style");
  ((s.type = "text/css"),
    r === "top" && i.firstChild
      ? i.insertBefore(s, i.firstChild)
      : i.appendChild(s),
    s.styleSheet
      ? (s.styleSheet.cssText = t)
      : s.appendChild(document.createTextNode(t)));
}
UE(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function ca(t) {
  return t.label !== void 0;
}
var WE = 3,
  $E = "32px",
  HE = "16px",
  Fm = 4e3,
  KE = 356,
  GE = 14,
  YE = 20,
  XE = 200;
function nn(...t) {
  return t.filter(Boolean).join(" ");
}
function qE(t) {
  let [r, i] = t.split("-"),
    s = [];
  return (r && s.push(r), i && s.push(i), s);
}
var QE = (t) => {
  var r, i, s, l, u, c, h, p, m, y, x;
  let {
      invert: S,
      toast: w,
      unstyled: R,
      interacting: P,
      setHeights: E,
      visibleToasts: I,
      heights: D,
      index: V,
      toasts: $,
      expanded: W,
      removeToast: q,
      defaultRichColors: le,
      closeButton: _,
      style: ie,
      cancelButtonStyle: pe,
      actionButtonStyle: Pe,
      className: be = "",
      descriptionClassName: Ne = "",
      duration: Re,
      position: Ae,
      gap: we,
      loadingIcon: ae,
      expandByDefault: L,
      classNames: U,
      icons: H,
      closeButtonAriaLabel: j = "Close toast",
      pauseWhenPageIsHidden: O,
    } = t,
    [Y, X] = G.useState(null),
    [ue, me] = G.useState(null),
    [Z, ve] = G.useState(!1),
    [xe, _e] = G.useState(!1),
    [vt, Ht] = G.useState(!1),
    [dr, Ri] = G.useState(!1),
    [Bo, Ai] = G.useState(!1),
    [Mi, Ir] = G.useState(0),
    [Di, In] = G.useState(0),
    Dt = G.useRef(w.duration || Re || Fm),
    Vr = G.useRef(null),
    ln = G.useRef(null),
    Uo = V === 0,
    Wo = V + 1 <= I,
    ft = w.type,
    un = w.dismissible !== !1,
    Or = w.className || "",
    $o = w.descriptionClassName || "",
    cn = G.useMemo(
      () => D.findIndex((he) => he.toastId === w.id) || 0,
      [D, w.id],
    ),
    fr = G.useMemo(() => {
      var he;
      return (he = w.closeButton) != null ? he : _;
    }, [w.closeButton, _]),
    Ho = G.useMemo(() => w.duration || Re || Fm, [w.duration, Re]),
    _r = G.useRef(0),
    Sn = G.useRef(0),
    Ko = G.useRef(0),
    dn = G.useRef(null),
    [Li, Ii] = Ae.split("-"),
    Fr = G.useMemo(
      () => D.reduce((he, Ce, Ee) => (Ee >= cn ? he : he + Ce.height), 0),
      [D, cn],
    ),
    zr = IE(),
    Vn = w.invert || S,
    fn = ft === "loading";
  ((Sn.current = G.useMemo(() => cn * we + Fr, [cn, Fr])),
    G.useEffect(() => {
      Dt.current = Ho;
    }, [Ho]),
    G.useEffect(() => {
      ve(!0);
    }, []),
    G.useEffect(() => {
      let he = ln.current;
      if (he) {
        let Ce = he.getBoundingClientRect().height;
        return (
          In(Ce),
          E((Ee) => [
            { toastId: w.id, height: Ce, position: w.position },
            ...Ee,
          ]),
          () => E((Ee) => Ee.filter((ht) => ht.toastId !== w.id))
        );
      }
    }, [E, w.id]),
    G.useLayoutEffect(() => {
      if (!Z) return;
      let he = ln.current,
        Ce = he.style.height;
      he.style.height = "auto";
      let Ee = he.getBoundingClientRect().height;
      ((he.style.height = Ce),
        In(Ee),
        E((ht) =>
          ht.find((xt) => xt.toastId === w.id)
            ? ht.map((xt) => (xt.toastId === w.id ? { ...xt, height: Ee } : xt))
            : [{ toastId: w.id, height: Ee, position: w.position }, ...ht],
        ));
    }, [Z, w.title, w.description, E, w.id]));
  let Kt = G.useCallback(() => {
    (_e(!0),
      Ir(Sn.current),
      E((he) => he.filter((Ce) => Ce.toastId !== w.id)),
      setTimeout(() => {
        q(w);
      }, XE));
  }, [w, q, E, Sn]);
  (G.useEffect(() => {
    if (
      (w.promise && ft === "loading") ||
      w.duration === 1 / 0 ||
      w.type === "loading"
    )
      return;
    let he;
    return (
      W || P || (O && zr)
        ? (() => {
            if (Ko.current < _r.current) {
              let Ce = new Date().getTime() - _r.current;
              Dt.current = Dt.current - Ce;
            }
            Ko.current = new Date().getTime();
          })()
        : Dt.current !== 1 / 0 &&
          ((_r.current = new Date().getTime()),
          (he = setTimeout(() => {
            var Ce;
            ((Ce = w.onAutoClose) == null || Ce.call(w, w), Kt());
          }, Dt.current))),
      () => clearTimeout(he)
    );
  }, [W, P, w, ft, O, zr, Kt]),
    G.useEffect(() => {
      w.delete && Kt();
    }, [Kt, w.delete]));
  function Go() {
    var he, Ce, Ee;
    return H != null && H.loading
      ? G.createElement(
          "div",
          {
            className: nn(
              U?.loader,
              (he = w?.classNames) == null ? void 0 : he.loader,
              "sonner-loader",
            ),
            "data-visible": ft === "loading",
          },
          H.loading,
        )
      : ae
        ? G.createElement(
            "div",
            {
              className: nn(
                U?.loader,
                (Ce = w?.classNames) == null ? void 0 : Ce.loader,
                "sonner-loader",
              ),
              "data-visible": ft === "loading",
            },
            ae,
          )
        : G.createElement(NE, {
            className: nn(
              U?.loader,
              (Ee = w?.classNames) == null ? void 0 : Ee.loader,
            ),
            visible: ft === "loading",
          });
  }
  return G.createElement(
    "li",
    {
      tabIndex: 0,
      ref: ln,
      className: nn(
        be,
        Or,
        U?.toast,
        (r = w?.classNames) == null ? void 0 : r.toast,
        U?.default,
        U?.[ft],
        (i = w?.classNames) == null ? void 0 : i[ft],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (s = w.richColors) != null ? s : le,
      "data-styled": !(w.jsx || w.unstyled || R),
      "data-mounted": Z,
      "data-promise": !!w.promise,
      "data-swiped": Bo,
      "data-removed": xe,
      "data-visible": Wo,
      "data-y-position": Li,
      "data-x-position": Ii,
      "data-index": V,
      "data-front": Uo,
      "data-swiping": vt,
      "data-dismissible": un,
      "data-type": ft,
      "data-invert": Vn,
      "data-swipe-out": dr,
      "data-swipe-direction": ue,
      "data-expanded": !!(W || (L && Z)),
      style: {
        "--index": V,
        "--toasts-before": V,
        "--z-index": $.length - V,
        "--offset": `${xe ? Mi : Sn.current}px`,
        "--initial-height": L ? "auto" : `${Di}px`,
        ...ie,
        ...w.style,
      },
      onDragEnd: () => {
        (Ht(!1), X(null), (dn.current = null));
      },
      onPointerDown: (he) => {
        fn ||
          !un ||
          ((Vr.current = new Date()),
          Ir(Sn.current),
          he.target.setPointerCapture(he.pointerId),
          he.target.tagName !== "BUTTON" &&
            (Ht(!0), (dn.current = { x: he.clientX, y: he.clientY })));
      },
      onPointerUp: () => {
        var he, Ce, Ee, ht;
        if (dr || !un) return;
        dn.current = null;
        let xt = Number(
            ((he = ln.current) == null
              ? void 0
              : he.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0,
          ),
          wt = Number(
            ((Ce = ln.current) == null
              ? void 0
              : Ce.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0,
          ),
          Gt =
            new Date().getTime() -
            ((Ee = Vr.current) == null ? void 0 : Ee.getTime()),
          nt = Y === "x" ? xt : wt,
          hn = Math.abs(nt) / Gt;
        if (Math.abs(nt) >= YE || hn > 0.11) {
          (Ir(Sn.current),
            (ht = w.onDismiss) == null || ht.call(w, w),
            me(
              Y === "x" ? (xt > 0 ? "right" : "left") : wt > 0 ? "down" : "up",
            ),
            Kt(),
            Ri(!0),
            Ai(!1));
          return;
        }
        (Ht(!1), X(null));
      },
      onPointerMove: (he) => {
        var Ce, Ee, ht, xt;
        if (
          !dn.current ||
          !un ||
          ((Ce = window.getSelection()) == null
            ? void 0
            : Ce.toString().length) > 0
        )
          return;
        let wt = he.clientY - dn.current.y,
          Gt = he.clientX - dn.current.x,
          nt = (Ee = t.swipeDirections) != null ? Ee : qE(Ae);
        !Y &&
          (Math.abs(Gt) > 1 || Math.abs(wt) > 1) &&
          X(Math.abs(Gt) > Math.abs(wt) ? "x" : "y");
        let hn = { x: 0, y: 0 };
        (Y === "y"
          ? (nt.includes("top") || nt.includes("bottom")) &&
            ((nt.includes("top") && wt < 0) ||
              (nt.includes("bottom") && wt > 0)) &&
            (hn.y = wt)
          : Y === "x" &&
            (nt.includes("left") || nt.includes("right")) &&
            ((nt.includes("left") && Gt < 0) ||
              (nt.includes("right") && Gt > 0)) &&
            (hn.x = Gt),
          (Math.abs(hn.x) > 0 || Math.abs(hn.y) > 0) && Ai(!0),
          (ht = ln.current) == null ||
            ht.style.setProperty("--swipe-amount-x", `${hn.x}px`),
          (xt = ln.current) == null ||
            xt.style.setProperty("--swipe-amount-y", `${hn.y}px`));
      },
    },
    fr && !w.jsx
      ? G.createElement(
          "button",
          {
            "aria-label": j,
            "data-disabled": fn,
            "data-close-button": !0,
            onClick:
              fn || !un
                ? () => {}
                : () => {
                    var he;
                    (Kt(), (he = w.onDismiss) == null || he.call(w, w));
                  },
            className: nn(
              U?.closeButton,
              (l = w?.classNames) == null ? void 0 : l.closeButton,
            ),
          },
          (u = H?.close) != null ? u : LE,
        )
      : null,
    w.jsx || b.isValidElement(w.title)
      ? w.jsx
        ? w.jsx
        : typeof w.title == "function"
          ? w.title()
          : w.title
      : G.createElement(
          G.Fragment,
          null,
          ft || w.icon || w.promise
            ? G.createElement(
                "div",
                {
                  "data-icon": "",
                  className: nn(
                    U?.icon,
                    (c = w?.classNames) == null ? void 0 : c.icon,
                  ),
                },
                w.promise || (w.type === "loading" && !w.icon)
                  ? w.icon || Go()
                  : null,
                w.type !== "loading" ? w.icon || H?.[ft] || PE(ft) : null,
              )
            : null,
          G.createElement(
            "div",
            {
              "data-content": "",
              className: nn(
                U?.content,
                (h = w?.classNames) == null ? void 0 : h.content,
              ),
            },
            G.createElement(
              "div",
              {
                "data-title": "",
                className: nn(
                  U?.title,
                  (p = w?.classNames) == null ? void 0 : p.title,
                ),
              },
              typeof w.title == "function" ? w.title() : w.title,
            ),
            w.description
              ? G.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: nn(
                      Ne,
                      $o,
                      U?.description,
                      (m = w?.classNames) == null ? void 0 : m.description,
                    ),
                  },
                  typeof w.description == "function"
                    ? w.description()
                    : w.description,
                )
              : null,
          ),
          b.isValidElement(w.cancel)
            ? w.cancel
            : w.cancel && ca(w.cancel)
              ? G.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-cancel": !0,
                    style: w.cancelButtonStyle || pe,
                    onClick: (he) => {
                      var Ce, Ee;
                      ca(w.cancel) &&
                        un &&
                        ((Ee = (Ce = w.cancel).onClick) == null ||
                          Ee.call(Ce, he),
                        Kt());
                    },
                    className: nn(
                      U?.cancelButton,
                      (y = w?.classNames) == null ? void 0 : y.cancelButton,
                    ),
                  },
                  w.cancel.label,
                )
              : null,
          b.isValidElement(w.action)
            ? w.action
            : w.action && ca(w.action)
              ? G.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-action": !0,
                    style: w.actionButtonStyle || Pe,
                    onClick: (he) => {
                      var Ce, Ee;
                      ca(w.action) &&
                        ((Ee = (Ce = w.action).onClick) == null ||
                          Ee.call(Ce, he),
                        !he.defaultPrevented && Kt());
                    },
                    className: nn(
                      U?.actionButton,
                      (x = w?.classNames) == null ? void 0 : x.actionButton,
                    ),
                  },
                  w.action.label,
                )
              : null,
        ),
  );
};
function zm() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let t = document.documentElement.getAttribute("dir");
  return t === "auto" || !t
    ? window.getComputedStyle(document.documentElement).direction
    : t;
}
function ZE(t, r) {
  let i = {};
  return (
    [t, r].forEach((s, l) => {
      let u = l === 1,
        c = u ? "--mobile-offset" : "--offset",
        h = u ? HE : $E;
      function p(m) {
        ["top", "right", "bottom", "left"].forEach((y) => {
          i[`${c}-${y}`] = typeof m == "number" ? `${m}px` : m;
        });
      }
      typeof s == "number" || typeof s == "string"
        ? p(s)
        : typeof s == "object"
          ? ["top", "right", "bottom", "left"].forEach((m) => {
              s[m] === void 0
                ? (i[`${c}-${m}`] = h)
                : (i[`${c}-${m}`] =
                    typeof s[m] == "number" ? `${s[m]}px` : s[m]);
            })
          : p(h);
    }),
    i
  );
}
var JE = b.forwardRef(function (t, r) {
  let {
      invert: i,
      position: s = "bottom-right",
      hotkey: l = ["altKey", "KeyT"],
      expand: u,
      closeButton: c,
      className: h,
      offset: p,
      mobileOffset: m,
      theme: y = "light",
      richColors: x,
      duration: S,
      style: w,
      visibleToasts: R = WE,
      toastOptions: P,
      dir: E = zm(),
      gap: I = GE,
      loadingIcon: D,
      icons: V,
      containerAriaLabel: $ = "Notifications",
      pauseWhenPageIsHidden: W,
    } = t,
    [q, le] = G.useState([]),
    _ = G.useMemo(
      () =>
        Array.from(
          new Set(
            [s].concat(q.filter((O) => O.position).map((O) => O.position)),
          ),
        ),
      [q, s],
    ),
    [ie, pe] = G.useState([]),
    [Pe, be] = G.useState(!1),
    [Ne, Re] = G.useState(!1),
    [Ae, we] = G.useState(
      y !== "system"
        ? y
        : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    ),
    ae = G.useRef(null),
    L = l.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    U = G.useRef(null),
    H = G.useRef(!1),
    j = G.useCallback((O) => {
      le((Y) => {
        var X;
        return (
          ((X = Y.find((ue) => ue.id === O.id)) != null && X.delete) ||
            Pt.dismiss(O.id),
          Y.filter(({ id: ue }) => ue !== O.id)
        );
      });
    }, []);
  return (
    G.useEffect(
      () =>
        Pt.subscribe((O) => {
          if (O.dismiss) {
            le((Y) => Y.map((X) => (X.id === O.id ? { ...X, delete: !0 } : X)));
            return;
          }
          setTimeout(() => {
            Yw.flushSync(() => {
              le((Y) => {
                let X = Y.findIndex((ue) => ue.id === O.id);
                return X !== -1
                  ? [...Y.slice(0, X), { ...Y[X], ...O }, ...Y.slice(X + 1)]
                  : [O, ...Y];
              });
            });
          });
        }),
      [],
    ),
    G.useEffect(() => {
      if (y !== "system") {
        we(y);
        return;
      }
      if (
        (y === "system" &&
          (window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? we("dark")
            : we("light")),
        typeof window > "u")
      )
        return;
      let O = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        O.addEventListener("change", ({ matches: Y }) => {
          we(Y ? "dark" : "light");
        });
      } catch {
        O.addListener(({ matches: X }) => {
          try {
            we(X ? "dark" : "light");
          } catch (ue) {
            console.error(ue);
          }
        });
      }
    }, [y]),
    G.useEffect(() => {
      q.length <= 1 && be(!1);
    }, [q]),
    G.useEffect(() => {
      let O = (Y) => {
        var X, ue;
        (l.every((me) => Y[me] || Y.code === me) &&
          (be(!0), (X = ae.current) == null || X.focus()),
          Y.code === "Escape" &&
            (document.activeElement === ae.current ||
              ((ue = ae.current) != null &&
                ue.contains(document.activeElement))) &&
            be(!1));
      };
      return (
        document.addEventListener("keydown", O),
        () => document.removeEventListener("keydown", O)
      );
    }, [l]),
    G.useEffect(() => {
      if (ae.current)
        return () => {
          U.current &&
            (U.current.focus({ preventScroll: !0 }),
            (U.current = null),
            (H.current = !1));
        };
    }, [ae.current]),
    G.createElement(
      "section",
      {
        ref: r,
        "aria-label": `${$} ${L}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0,
      },
      _.map((O, Y) => {
        var X;
        let [ue, me] = O.split("-");
        return q.length
          ? G.createElement(
              "ol",
              {
                key: O,
                dir: E === "auto" ? zm() : E,
                tabIndex: -1,
                ref: ae,
                className: h,
                "data-sonner-toaster": !0,
                "data-theme": Ae,
                "data-y-position": ue,
                "data-lifted": Pe && q.length > 1 && !u,
                "data-x-position": me,
                style: {
                  "--front-toast-height": `${((X = ie[0]) == null ? void 0 : X.height) || 0}px`,
                  "--width": `${KE}px`,
                  "--gap": `${I}px`,
                  ...w,
                  ...ZE(p, m),
                },
                onBlur: (Z) => {
                  H.current &&
                    !Z.currentTarget.contains(Z.relatedTarget) &&
                    ((H.current = !1),
                    U.current &&
                      (U.current.focus({ preventScroll: !0 }),
                      (U.current = null)));
                },
                onFocus: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    H.current ||
                    ((H.current = !0), (U.current = Z.relatedTarget));
                },
                onMouseEnter: () => be(!0),
                onMouseMove: () => be(!0),
                onMouseLeave: () => {
                  Ne || be(!1);
                },
                onDragEnd: () => be(!1),
                onPointerDown: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    Re(!0);
                },
                onPointerUp: () => Re(!1),
              },
              q
                .filter((Z) => (!Z.position && Y === 0) || Z.position === O)
                .map((Z, ve) => {
                  var xe, _e;
                  return G.createElement(QE, {
                    key: Z.id,
                    icons: V,
                    index: ve,
                    toast: Z,
                    defaultRichColors: x,
                    duration: (xe = P?.duration) != null ? xe : S,
                    className: P?.className,
                    descriptionClassName: P?.descriptionClassName,
                    invert: i,
                    visibleToasts: R,
                    closeButton: (_e = P?.closeButton) != null ? _e : c,
                    interacting: Ne,
                    position: O,
                    style: P?.style,
                    unstyled: P?.unstyled,
                    classNames: P?.classNames,
                    cancelButtonStyle: P?.cancelButtonStyle,
                    actionButtonStyle: P?.actionButtonStyle,
                    removeToast: j,
                    toasts: q.filter((vt) => vt.position == Z.position),
                    heights: ie.filter((vt) => vt.position == Z.position),
                    setHeights: pe,
                    expandByDefault: u,
                    gap: I,
                    loadingIcon: D,
                    expanded: Pe,
                    pauseWhenPageIsHidden: W,
                    swipeDirections: t.swipeDirections,
                  });
                }),
            )
          : null;
      }),
    )
  );
});
const eP = ({ ...t }) => {
  const { theme: r = "system" } = EE();
  return g.jsx(JE, {
    theme: r,
    className: "toaster group",
    style: {
      "--normal-bg": "var(--popover)",
      "--normal-text": "var(--popover-foreground)",
      "--normal-border": "var(--border)",
    },
    ...t,
  });
};
function tP() {
  return g.jsxs(Ow, {
    children: [
      g.jsxs(hw, {
        children: [
          g.jsx(jr, { path: "/", element: g.jsx(iE, {}) }),
          g.jsx(jr, { path: "/about", element: g.jsx(lE, {}) }),
          g.jsx(jr, { path: "/catalogue", element: g.jsx(dE, {}) }),
          g.jsx(jr, { path: "/catalogue/:id", element: g.jsx(mE, {}) }),
          g.jsx(jr, { path: "/contact", element: g.jsx(vE, {}) }),
          g.jsx(jr, { path: "/terms", element: g.jsx(kE, {}) }),
        ],
      }),
      g.jsx(eP, {}),
    ],
  });
}
p0.createRoot(document.getElementById("root")).render(
  g.jsx(G.StrictMode, { children: g.jsx(dv, { children: g.jsx(tP, {}) }) }),
);
