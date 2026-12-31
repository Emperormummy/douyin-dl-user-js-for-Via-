// ==UserScript==
// @name            抖音下载Ultimate by Kimi3.2f
// @namespace       https://github.com/zhzLuke96/douyin-dl-user-js
// @version         1.5.21-via
// @description     为web版抖音增加下载按钮（全量档位与ratio=default母版实测体积择优 + 默认8线程多线程分段加速 + 实时进度条）
// @author          zhzluke96,Mummy
// @match           https://*.douyin.com/*
// @icon            https://www.google.com/s2/favicons?sz=64&domain=douyin.com
// @license         MIT
// @supportURL      https://github.com/zhzLuke96/douyin-dl-user-js/issues
// @grant           GM_xmlhttpRequest
// @connect         *
// ==/UserScript==


"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e3) {
      throw err = [e3], e3;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/.pnpm/preact@10.28.2/node_modules/preact/dist/preact.module.js
  function w(n2, l3) {
    for (var u4 in l3) n2[u4] = l3[u4];
    return n2;
  }
  function g(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function _(l3, u4, t3) {
    var i3, o3, r3, e3 = {};
    for (r3 in u4) "key" == r3 ? i3 = u4[r3] : "ref" == r3 ? o3 = u4[r3] : e3[r3] = u4[r3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), "function" == typeof l3 && null != l3.defaultProps) for (r3 in l3.defaultProps) void 0 === e3[r3] && (e3[r3] = l3.defaultProps[r3]);
    return m(l3, e3, i3, o3, null);
  }
  function m(n2, t3, i3, o3, r3) {
    var e3 = { type: n2, props: t3, key: i3, ref: o3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == r3 ? ++u : r3, __i: -1, __u: 0 };
    return null == r3 && null != l.vnode && l.vnode(e3), e3;
  }
  function k(n2) {
    return n2.children;
  }
  function x(n2, l3) {
    this.props = n2, this.context = l3;
  }
  function S(n2, l3) {
    if (null == l3) return n2.__ ? S(n2.__, n2.__i + 1) : null;
    for (var u4; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) return u4.__e;
    return "function" == typeof n2.type ? S(n2) : null;
  }
  function C(n2) {
    var l3, u4;
    if (null != (n2 = n2.__) && null != n2.__c) {
      for (n2.__e = n2.__c.base = null, l3 = 0; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) {
        n2.__e = n2.__c.base = u4.__e;
        break;
      }
      return C(n2);
    }
  }
  function M(n2) {
    (!n2.__d && (n2.__d = true) && i.push(n2) && !$.__r++ || o != l.debounceRendering) && ((o = l.debounceRendering) || r)($);
  }
  function $() {
    for (var n2, u4, t3, o3, r3, f4, c4, s5 = 1; i.length; ) i.length > s5 && i.sort(e), n2 = i.shift(), s5 = i.length, n2.__d && (t3 = void 0, o3 = void 0, r3 = (o3 = (u4 = n2).__v).__e, f4 = [], c4 = [], u4.__P && ((t3 = w({}, o3)).__v = o3.__v + 1, l.vnode && l.vnode(t3), O(u4.__P, t3, o3, u4.__n, u4.__P.namespaceURI, 32 & o3.__u ? [r3] : null, f4, null == r3 ? S(o3) : r3, !!(32 & o3.__u), c4), t3.__v = o3.__v, t3.__.__k[t3.__i] = t3, N(f4, t3, c4), o3.__e = o3.__ = null, t3.__e != r3 && C(t3)));
    $.__r = 0;
  }
  function I(n2, l3, u4, t3, i3, o3, r3, e3, f4, c4, s5) {
    var a3, h3, y3, d3, w3, g2, _2, m3 = t3 && t3.__k || v, b = l3.length;
    for (f4 = P(u4, l3, m3, f4, b), a3 = 0; a3 < b; a3++) null != (y3 = u4.__k[a3]) && (h3 = -1 == y3.__i ? p : m3[y3.__i] || p, y3.__i = a3, g2 = O(n2, y3, h3, i3, o3, r3, e3, f4, c4, s5), d3 = y3.__e, y3.ref && h3.ref != y3.ref && (h3.ref && B(h3.ref, null, y3), s5.push(y3.ref, y3.__c || d3, y3)), null == w3 && null != d3 && (w3 = d3), (_2 = !!(4 & y3.__u)) || h3.__k === y3.__k ? f4 = A(y3, f4, n2, _2) : "function" == typeof y3.type && void 0 !== g2 ? f4 = g2 : d3 && (f4 = d3.nextSibling), y3.__u &= -7);
    return u4.__e = w3, f4;
  }
  function P(n2, l3, u4, t3, i3) {
    var o3, r3, e3, f4, c4, s5 = u4.length, a3 = s5, h3 = 0;
    for (n2.__k = new Array(i3), o3 = 0; o3 < i3; o3++) null != (r3 = l3[o3]) && "boolean" != typeof r3 && "function" != typeof r3 ? ("string" == typeof r3 || "number" == typeof r3 || "bigint" == typeof r3 || r3.constructor == String ? r3 = n2.__k[o3] = m(null, r3, null, null, null) : d(r3) ? r3 = n2.__k[o3] = m(k, { children: r3 }, null, null, null) : void 0 === r3.constructor && r3.__b > 0 ? r3 = n2.__k[o3] = m(r3.type, r3.props, r3.key, r3.ref ? r3.ref : null, r3.__v) : n2.__k[o3] = r3, f4 = o3 + h3, r3.__ = n2, r3.__b = n2.__b + 1, e3 = null, -1 != (c4 = r3.__i = L(r3, u4, f4, a3)) && (a3--, (e3 = u4[c4]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c4 && (i3 > s5 ? h3-- : i3 < s5 && h3++), "function" != typeof r3.type && (r3.__u |= 4)) : c4 != f4 && (c4 == f4 - 1 ? h3-- : c4 == f4 + 1 ? h3++ : (c4 > f4 ? h3-- : h3++, r3.__u |= 4))) : n2.__k[o3] = null;
    if (a3) for (o3 = 0; o3 < s5; o3++) null != (e3 = u4[o3]) && 0 == (2 & e3.__u) && (e3.__e == t3 && (t3 = S(e3)), D(e3, e3));
    return t3;
  }
  function A(n2, l3, u4, t3) {
    var i3, o3;
    if ("function" == typeof n2.type) {
      for (i3 = n2.__k, o3 = 0; i3 && o3 < i3.length; o3++) i3[o3] && (i3[o3].__ = n2, l3 = A(i3[o3], l3, u4, t3));
      return l3;
    }
    n2.__e != l3 && (t3 && (l3 && n2.type && !l3.parentNode && (l3 = S(n2)), u4.insertBefore(n2.__e, l3 || null)), l3 = n2.__e);
    do {
      l3 = l3 && l3.nextSibling;
    } while (null != l3 && 8 == l3.nodeType);
    return l3;
  }
  function L(n2, l3, u4, t3) {
    var i3, o3, r3, e3 = n2.key, f4 = n2.type, c4 = l3[u4], s5 = null != c4 && 0 == (2 & c4.__u);
    if (null === c4 && null == e3 || s5 && e3 == c4.key && f4 == c4.type) return u4;
    if (t3 > (s5 ? 1 : 0)) {
      for (i3 = u4 - 1, o3 = u4 + 1; i3 >= 0 || o3 < l3.length; ) if (null != (c4 = l3[r3 = i3 >= 0 ? i3-- : o3++]) && 0 == (2 & c4.__u) && e3 == c4.key && f4 == c4.type) return r3;
    }
    return -1;
  }
  function T(n2, l3, u4) {
    "-" == l3[0] ? n2.setProperty(l3, null == u4 ? "" : u4) : n2[l3] = null == u4 ? "" : "number" != typeof u4 || y.test(l3) ? u4 : u4 + "px";
  }
  function j(n2, l3, u4, t3, i3) {
    var o3, r3;
    n: if ("style" == l3) if ("string" == typeof u4) n2.style.cssText = u4;
    else {
      if ("string" == typeof t3 && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u4 && l3 in u4 || T(n2.style, l3, "");
      if (u4) for (l3 in u4) t3 && u4[l3] == t3[l3] || T(n2.style, l3, u4[l3]);
    }
    else if ("o" == l3[0] && "n" == l3[1]) o3 = l3 != (l3 = l3.replace(f, "$1")), r3 = l3.toLowerCase(), l3 = r3 in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? r3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + o3] = u4, u4 ? t3 ? u4.u = t3.u : (u4.u = c, n2.addEventListener(l3, o3 ? a : s, o3)) : n2.removeEventListener(l3, o3 ? a : s, o3);
    else {
      if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
        n2[l3] = null == u4 ? "" : u4;
        break n;
      } catch (n3) {
      }
      "function" == typeof u4 || (null == u4 || false === u4 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u4 ? "" : u4));
    }
  }
  function F(n2) {
    return function(u4) {
      if (this.l) {
        var t3 = this.l[u4.type + n2];
        if (null == u4.t) u4.t = c++;
        else if (u4.t < t3.u) return;
        return t3(l.event ? l.event(u4) : u4);
      }
    };
  }
  function O(n2, u4, t3, i3, o3, r3, e3, f4, c4, s5) {
    var a3, h3, p3, v3, y3, _2, m3, b, S2, C3, M2, $2, P2, A3, H, L2, T3, j3 = u4.type;
    if (void 0 !== u4.constructor) return null;
    128 & t3.__u && (c4 = !!(32 & t3.__u), r3 = [f4 = u4.__e = t3.__e]), (a3 = l.__b) && a3(u4);
    n: if ("function" == typeof j3) try {
      if (b = u4.props, S2 = "prototype" in j3 && j3.prototype.render, C3 = (a3 = j3.contextType) && i3[a3.__c], M2 = a3 ? C3 ? C3.props.value : a3.__ : i3, t3.__c ? m3 = (h3 = u4.__c = t3.__c).__ = h3.__E : (S2 ? u4.__c = h3 = new j3(b, M2) : (u4.__c = h3 = new x(b, M2), h3.constructor = j3, h3.render = E), C3 && C3.sub(h3), h3.state || (h3.state = {}), h3.__n = i3, p3 = h3.__d = true, h3.__h = [], h3._sb = []), S2 && null == h3.__s && (h3.__s = h3.state), S2 && null != j3.getDerivedStateFromProps && (h3.__s == h3.state && (h3.__s = w({}, h3.__s)), w(h3.__s, j3.getDerivedStateFromProps(b, h3.__s))), v3 = h3.props, y3 = h3.state, h3.__v = u4, p3) S2 && null == j3.getDerivedStateFromProps && null != h3.componentWillMount && h3.componentWillMount(), S2 && null != h3.componentDidMount && h3.__h.push(h3.componentDidMount);
      else {
        if (S2 && null == j3.getDerivedStateFromProps && b !== v3 && null != h3.componentWillReceiveProps && h3.componentWillReceiveProps(b, M2), u4.__v == t3.__v || !h3.__e && null != h3.shouldComponentUpdate && false === h3.shouldComponentUpdate(b, h3.__s, M2)) {
          for (u4.__v != t3.__v && (h3.props = b, h3.state = h3.__s, h3.__d = false), u4.__e = t3.__e, u4.__k = t3.__k, u4.__k.some(function(n3) {
            n3 && (n3.__ = u4);
          }), $2 = 0; $2 < h3._sb.length; $2++) h3.__h.push(h3._sb[$2]);
          h3._sb = [], h3.__h.length && e3.push(h3);
          break n;
        }
        null != h3.componentWillUpdate && h3.componentWillUpdate(b, h3.__s, M2), S2 && null != h3.componentDidUpdate && h3.__h.push(function() {
          h3.componentDidUpdate(v3, y3, _2);
        });
      }
      if (h3.context = M2, h3.props = b, h3.__P = n2, h3.__e = false, P2 = l.__r, A3 = 0, S2) {
        for (h3.state = h3.__s, h3.__d = false, P2 && P2(u4), a3 = h3.render(h3.props, h3.state, h3.context), H = 0; H < h3._sb.length; H++) h3.__h.push(h3._sb[H]);
        h3._sb = [];
      } else do {
        h3.__d = false, P2 && P2(u4), a3 = h3.render(h3.props, h3.state, h3.context), h3.state = h3.__s;
      } while (h3.__d && ++A3 < 25);
      h3.state = h3.__s, null != h3.getChildContext && (i3 = w(w({}, i3), h3.getChildContext())), S2 && !p3 && null != h3.getSnapshotBeforeUpdate && (_2 = h3.getSnapshotBeforeUpdate(v3, y3)), L2 = a3, null != a3 && a3.type === k && null == a3.key && (L2 = V(a3.props.children)), f4 = I(n2, d(L2) ? L2 : [L2], u4, t3, i3, o3, r3, e3, f4, c4, s5), h3.base = u4.__e, u4.__u &= -161, h3.__h.length && e3.push(h3), m3 && (h3.__E = h3.__ = null);
    } catch (n3) {
      if (u4.__v = null, c4 || null != r3) if (n3.then) {
        for (u4.__u |= c4 ? 160 : 128; f4 && 8 == f4.nodeType && f4.nextSibling; ) f4 = f4.nextSibling;
        r3[r3.indexOf(f4)] = null, u4.__e = f4;
      } else {
        for (T3 = r3.length; T3--; ) g(r3[T3]);
        z(u4);
      }
      else u4.__e = t3.__e, u4.__k = t3.__k, n3.then || z(u4);
      l.__e(n3, u4, t3);
    }
    else null == r3 && u4.__v == t3.__v ? (u4.__k = t3.__k, u4.__e = t3.__e) : f4 = u4.__e = q(t3.__e, u4, t3, i3, o3, r3, e3, c4, s5);
    return (a3 = l.diffed) && a3(u4), 128 & u4.__u ? void 0 : f4;
  }
  function z(n2) {
    n2 && n2.__c && (n2.__c.__e = true), n2 && n2.__k && n2.__k.forEach(z);
  }
  function N(n2, u4, t3) {
    for (var i3 = 0; i3 < t3.length; i3++) B(t3[i3], t3[++i3], t3[++i3]);
    l.__c && l.__c(u4, n2), n2.some(function(u5) {
      try {
        n2 = u5.__h, u5.__h = [], n2.some(function(n3) {
          n3.call(u5);
        });
      } catch (n3) {
        l.__e(n3, u5.__v);
      }
    });
  }
  function V(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b && n2.__b > 0 ? n2 : d(n2) ? n2.map(V) : w({}, n2);
  }
  function q(u4, t3, i3, o3, r3, e3, f4, c4, s5) {
    var a3, h3, v3, y3, w3, _2, m3, b = i3.props || p, k3 = t3.props, x2 = t3.type;
    if ("svg" == x2 ? r3 = "http://www.w3.org/2000/svg" : "math" == x2 ? r3 = "http://www.w3.org/1998/Math/MathML" : r3 || (r3 = "http://www.w3.org/1999/xhtml"), null != e3) {
      for (a3 = 0; a3 < e3.length; a3++) if ((w3 = e3[a3]) && "setAttribute" in w3 == !!x2 && (x2 ? w3.localName == x2 : 3 == w3.nodeType)) {
        u4 = w3, e3[a3] = null;
        break;
      }
    }
    if (null == u4) {
      if (null == x2) return document.createTextNode(k3);
      u4 = document.createElementNS(r3, x2, k3.is && k3), c4 && (l.__m && l.__m(t3, e3), c4 = false), e3 = null;
    }
    if (null == x2) b === k3 || c4 && u4.data == k3 || (u4.data = k3);
    else {
      if (e3 = e3 && n.call(u4.childNodes), !c4 && null != e3) for (b = {}, a3 = 0; a3 < u4.attributes.length; a3++) b[(w3 = u4.attributes[a3]).name] = w3.value;
      for (a3 in b) if (w3 = b[a3], "children" == a3) ;
      else if ("dangerouslySetInnerHTML" == a3) v3 = w3;
      else if (!(a3 in k3)) {
        if ("value" == a3 && "defaultValue" in k3 || "checked" == a3 && "defaultChecked" in k3) continue;
        j(u4, a3, null, w3, r3);
      }
      for (a3 in k3) w3 = k3[a3], "children" == a3 ? y3 = w3 : "dangerouslySetInnerHTML" == a3 ? h3 = w3 : "value" == a3 ? _2 = w3 : "checked" == a3 ? m3 = w3 : c4 && "function" != typeof w3 || b[a3] === w3 || j(u4, a3, w3, b[a3], r3);
      if (h3) c4 || v3 && (h3.__html == v3.__html || h3.__html == u4.innerHTML) || (u4.innerHTML = h3.__html), t3.__k = [];
      else if (v3 && (u4.innerHTML = ""), I("template" == t3.type ? u4.content : u4, d(y3) ? y3 : [y3], t3, i3, o3, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : r3, e3, f4, e3 ? e3[0] : i3.__k && S(i3, 0), c4, s5), null != e3) for (a3 = e3.length; a3--; ) g(e3[a3]);
      c4 || (a3 = "value", "progress" == x2 && null == _2 ? u4.removeAttribute("value") : null != _2 && (_2 !== u4[a3] || "progress" == x2 && !_2 || "option" == x2 && _2 != b[a3]) && j(u4, a3, _2, b[a3], r3), a3 = "checked", null != m3 && m3 != u4[a3] && j(u4, a3, m3, b[a3], r3));
    }
    return u4;
  }
  function B(n2, u4, t3) {
    try {
      if ("function" == typeof n2) {
        var i3 = "function" == typeof n2.__u;
        i3 && n2.__u(), i3 && null == u4 || (n2.__u = n2(u4));
      } else n2.current = u4;
    } catch (n3) {
      l.__e(n3, t3);
    }
  }
  function D(n2, u4, t3) {
    var i3, o3;
    if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || B(i3, null, u4)), null != (i3 = n2.__c)) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u4);
      }
      i3.base = i3.__P = null;
    }
    if (i3 = n2.__k) for (o3 = 0; o3 < i3.length; o3++) i3[o3] && D(i3[o3], u4, t3 || "function" != typeof n2.type);
    t3 || g(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function E(n2, l3, u4) {
    return this.constructor(n2, u4);
  }
  function G(u4, t3, i3) {
    var o3, r3, e3, f4;
    t3 == document && (t3 = document.documentElement), l.__ && l.__(u4, t3), r3 = (o3 = "function" == typeof i3) ? null : i3 && i3.__k || t3.__k, e3 = [], f4 = [], O(t3, u4 = (!o3 && i3 || t3).__k = _(k, null, [u4]), r3 || p, p, t3.namespaceURI, !o3 && i3 ? [i3] : r3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !o3 && i3 ? i3 : r3 ? r3.__e : t3.firstChild, o3, f4), N(e3, u4, f4);
  }
  var n, l, u, t, i, o, r, e, f, c, s, a, h, p, v, y, d;
  var init_preact_module = __esm({
    "node_modules/.pnpm/preact@10.28.2/node_modules/preact/dist/preact.module.js"() {
      p = {};
      v = [];
      y = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
      d = Array.isArray;
      __name(w, "w");
      __name(g, "g");
      __name(_, "_");
      __name(m, "m");
      __name(k, "k");
      __name(x, "x");
      __name(S, "S");
      __name(C, "C");
      __name(M, "M");
      __name($, "$");
      __name(I, "I");
      __name(P, "P");
      __name(A, "A");
      __name(L, "L");
      __name(T, "T");
      __name(j, "j");
      __name(F, "F");
      __name(O, "O");
      __name(z, "z");
      __name(N, "N");
      __name(V, "V");
      __name(q, "q");
      __name(B, "B");
      __name(D, "D");
      __name(E, "E");
      __name(G, "G");
      n = v.slice, l = { __e: /* @__PURE__ */ __name(function(n2, l3, u4, t3) {
        for (var i3, o3, r3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
          if ((o3 = i3.constructor) && null != o3.getDerivedStateFromError && (i3.setState(o3.getDerivedStateFromError(n2)), r3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n2, t3 || {}), r3 = i3.__d), r3) return i3.__E = i3;
        } catch (l4) {
          n2 = l4;
        }
        throw n2;
      }, "__e") }, u = 0, t = /* @__PURE__ */ __name(function(n2) {
        return null != n2 && void 0 === n2.constructor;
      }, "t"), x.prototype.setState = function(n2, l3) {
        var u4;
        u4 = null != this.__s && this.__s != this.state ? this.__s : this.__s = w({}, this.state), "function" == typeof n2 && (n2 = n2(w({}, u4), this.props)), n2 && w(u4, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), M(this));
      }, x.prototype.forceUpdate = function(n2) {
        this.__v && (this.__e = true, n2 && this.__h.push(n2), M(this));
      }, x.prototype.render = k, i = [], r = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = /* @__PURE__ */ __name(function(n2, l3) {
        return n2.__v.__b - l3.__v.__b;
      }, "e"), $.__r = 0, f = /(PointerCapture)$|Capture$/i, c = 0, s = F(false), a = F(true), h = 0;
    }
  });

  // node_modules/.pnpm/preact@10.28.2/node_modules/preact/hooks/dist/hooks.module.js
  function p2(n2, t3) {
    c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
    var u4 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u4.__.length && u4.__.push({}), u4.__[n2];
  }
  function d2(n2) {
    return o2 = 1, h2(D2, n2);
  }
  function h2(n2, u4, i3) {
    var o3 = p2(t2++, 2);
    if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u4) : D2(void 0, u4), function(n3) {
      var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
      t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f4 = /* @__PURE__ */ __name(function(n3, t3, r3) {
        if (!o3.__c.__H) return true;
        var u5 = o3.__c.__H.__.filter(function(n4) {
          return !!n4.__c;
        });
        if (u5.every(function(n4) {
          return !n4.__N;
        })) return !c4 || c4.call(this, n3, t3, r3);
        var i4 = o3.__c.props !== n3;
        return u5.forEach(function(n4) {
          if (n4.__N) {
            var t4 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i4 = true);
          }
        }), c4 && c4.call(this, n3, t3, r3) || i4;
      }, "f");
      r2.__f = true;
      var c4 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n3, t3, r3) {
        if (this.__e) {
          var u5 = c4;
          c4 = void 0, f4(n3, t3, r3), c4 = u5;
        }
        e3 && e3.call(this, n3, t3, r3);
      }, r2.shouldComponentUpdate = f4;
    }
    return o3.__N || o3.__;
  }
  function y2(n2, u4) {
    var i3 = p2(t2++, 3);
    !c2.__s && C2(i3.__H, u4) && (i3.__ = n2, i3.u = u4, r2.__H.__h.push(i3));
  }
  function A2(n2) {
    return o2 = 5, T2(function() {
      return { current: n2 };
    }, []);
  }
  function T2(n2, r3) {
    var u4 = p2(t2++, 7);
    return C2(u4.__H, r3) && (u4.__ = n2(), u4.__H = r3, u4.__h = n2), u4.__;
  }
  function q2(n2, t3) {
    return o2 = 8, T2(function() {
      return n2;
    }, t3);
  }
  function j2() {
    for (var n2; n2 = f2.shift(); ) if (n2.__P && n2.__H) try {
      n2.__H.__h.forEach(z2), n2.__H.__h.forEach(B2), n2.__H.__h = [];
    } catch (t3) {
      n2.__H.__h = [], c2.__e(t3, n2.__v);
    }
  }
  function w2(n2) {
    var t3, r3 = /* @__PURE__ */ __name(function() {
      clearTimeout(u4), k2 && cancelAnimationFrame(t3), setTimeout(n2);
    }, "r"), u4 = setTimeout(r3, 35);
    k2 && (t3 = requestAnimationFrame(r3));
  }
  function z2(n2) {
    var t3 = r2, u4 = n2.__c;
    "function" == typeof u4 && (n2.__c = void 0, u4()), r2 = t3;
  }
  function B2(n2) {
    var t3 = r2;
    n2.__c = n2.__(), r2 = t3;
  }
  function C2(n2, t3) {
    return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
      return t4 !== n2[r3];
    });
  }
  function D2(n2, t3) {
    return "function" == typeof t3 ? t3(n2) : t3;
  }
  var t2, r2, u2, i2, o2, f2, c2, e2, a2, v2, l2, m2, s2, k2;
  var init_hooks_module = __esm({
    "node_modules/.pnpm/preact@10.28.2/node_modules/preact/hooks/dist/hooks.module.js"() {
      init_preact_module();
      o2 = 0;
      f2 = [];
      c2 = l;
      e2 = c2.__b;
      a2 = c2.__r;
      v2 = c2.diffed;
      l2 = c2.__c;
      m2 = c2.unmount;
      s2 = c2.__;
      __name(p2, "p");
      __name(d2, "d");
      __name(h2, "h");
      __name(y2, "y");
      __name(A2, "A");
      __name(T2, "T");
      __name(q2, "q");
      __name(j2, "j");
      c2.__b = function(n2) {
        r2 = null, e2 && e2(n2);
      }, c2.__ = function(n2, t3) {
        n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), s2 && s2(n2, t3);
      }, c2.__r = function(n2) {
        a2 && a2(n2), t2 = 0;
        var i3 = (r2 = n2.__c).__H;
        i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.forEach(function(n3) {
          n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
        })) : (i3.__h.forEach(z2), i3.__h.forEach(B2), i3.__h = [], t2 = 0)), u2 = r2;
      }, c2.diffed = function(n2) {
        v2 && v2(n2);
        var t3 = n2.__c;
        t3 && t3.__H && (t3.__H.__h.length && (1 !== f2.push(t3) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.forEach(function(n3) {
          n3.u && (n3.__H = n3.u), n3.u = void 0;
        })), u2 = r2 = null;
      }, c2.__c = function(n2, t3) {
        t3.some(function(n3) {
          try {
            n3.__h.forEach(z2), n3.__h = n3.__h.filter(function(n4) {
              return !n4.__ || B2(n4);
            });
          } catch (r3) {
            t3.some(function(n4) {
              n4.__h && (n4.__h = []);
            }), t3 = [], c2.__e(r3, n3.__v);
          }
        }), l2 && l2(n2, t3);
      }, c2.unmount = function(n2) {
        m2 && m2(n2);
        var t3, r3 = n2.__c;
        r3 && r3.__H && (r3.__H.__.forEach(function(n3) {
          try {
            z2(n3);
          } catch (n4) {
            t3 = n4;
          }
        }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
      };
      k2 = "function" == typeof requestAnimationFrame;
      __name(w2, "w");
      __name(z2, "z");
      __name(B2, "B");
      __name(C2, "C");
      __name(D2, "D");
    }
  });

  // src/core/Emitter.ts
  var _Emitter, Emitter;
  var init_Emitter = __esm({
    "src/core/Emitter.ts"() {
      "use strict";
      init_hooks_module();
      _Emitter = class _Emitter {
        constructor() {
          this.events = /* @__PURE__ */ new Map();
        }
        on(event, handler) {
          let set = this.events.get(event);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            this.events.set(event, set);
          }
          set.add(handler);
          return () => this.off(event, handler);
        }
        off(event, handler) {
          const set = this.events.get(event);
          if (!set) return;
          set.delete(handler);
          if (set.size === 0) {
            this.events.delete(event);
          }
        }
        emit(event, ...args) {
          const set = this.events.get(event);
          if (!set) return;
          for (const fn of [...set]) {
            fn(...args);
          }
        }
        once(event, handler) {
          const wrap = /* @__PURE__ */ __name((...args) => {
            handler(...args);
            this.off(event, wrap);
          }, "wrap");
          return this.on(event, wrap);
        }
        /**
         * 清空某个事件或全部
         */
        clear(event) {
          if (event) {
            this.events.delete(event);
          } else {
            this.events.clear();
          }
        }
        useEvent(event, getter) {
          const [state, setState] = d2(null);
          y2(() => {
            const off = this.on(event, (...args) => {
              setState(getter ? getter(...args) : args[0]);
            });
            return () => off();
          }, []);
          return state;
        }
      };
      __name(_Emitter, "Emitter");
      Emitter = _Emitter;
    }
  });

  // src/core/Config.ts
  var isPlainObject, getPathValue, deepEqual, _Config, Config;
  var init_Config = __esm({
    "src/core/Config.ts"() {
      "use strict";
      init_Emitter();
      isPlainObject = /* @__PURE__ */ __name((value) => {
        return value !== null && typeof value === "object" && !Array.isArray(value);
      }, "isPlainObject");
      getPathValue = /* @__PURE__ */ __name((obj, path) => {
        return path.split(".").reduce((acc, key) => acc == null ? void 0 : acc[key], obj);
      }, "getPathValue");
      deepEqual = /* @__PURE__ */ __name((a3, b) => {
        if (a3 === b) return true;
        if (Array.isArray(a3) && Array.isArray(b)) {
          return a3.length === b.length && a3.every((value, index) => deepEqual(value, b[index]));
        }
        if (isPlainObject(a3) && isPlainObject(b)) {
          const keys = [.../* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b)])];
          return keys.every((key) => deepEqual(a3[key], b[key]));
        }
        return false;
      }, "deepEqual");
      _Config = class _Config {
        constructor(load = true) {
          this.events = new Emitter();
          this.features = {
            /**
             * 下载视频分辨率策略
             * 可以选默认，最高清晰度，最小清晰度，和一些其他预设分辨率
             * max / default 均按“最高分辨率级别 → 真实码率最高 → 文件最大”选原画档位，并优先下载该档位直链
             */
            download_video_mode: "max",
            /**
             * 多线程分段并发下载的连接数（1 表示单线程；默认 8，支持 1/2/4/6/8/12/16）
             * 服务器支持 Range 分段时自动并发拉取，不支持或失败自动回退单流下载
             */
            download_threads: 8,
            /**
             * 文件名模板
             */
            filename_template: _Config.defaults.filename_template,
            /**
             * 最大文件名长度
             */
            filename_max_length: 80,
            /**
             * 视频下载编码偏好
             *
             * 1. 默认，无偏好 "default"
             * 2. 只下载 h264 "h264"
             * 3. 只下载 h265 "h265"
             * 4. 优先 h264 "h264_prefer"
             * 5. 优先 h265 "h265_prefer"
             */
            video_download_codecs: "h265_prefer",
            /**
             * 图片转码编码偏好
             *
             * 仅浏览器下载流程生效；外部下载器不会执行图片转码。
             *
             * 1. 默认，无偏好 "default"
             * 2. 转码为 png "png"
             * 3. 转码为 jpg "jpg"
             * 4. 转码为 webp "webp"
             */
            image_convert_codecs: "default",
            /**
             * 图片尺寸压缩偏好
             *
             * 仅浏览器下载流程生效；外部下载器不会执行图片压缩。
             *
             * 1. 默认，无偏好 "default"
             * 2. 最大边小于 2k "2k_max"
             * 3. 最大边小于 1k "1k_max"
             * 4. 最大边小于 960 "960_max"
             * 5. 最大边小于 640 "640_max"
             * 5. 最大边小于 512 "512_max"
             */
            image_resize_codecs: "default",
            /**
             * 图片压缩率 必须开启转码或者尺寸压缩才有用
             *
             * 仅浏览器下载流程生效；外部下载器不会执行图片压缩。
             *
             * 默认 80
             * 推荐 60 以上
             */
            image_quality: 80,
          };
          this._key = "__douyin-dl-user-js__";
          this._base = this.clone_features();
          this._storage_handler = /* @__PURE__ */ __name((event) => {
            if (event.key !== null && event.key !== this._key) return;
            try {
              this.load();
              this.events.emit("config_change");
            } catch (error) {
              console.error(error);
            }
          }, "_storage_handler");
          if (!load) return;
          try {
            this.load();
          } catch (error) {
            console.error(error);
          }
          if (typeof window !== "undefined") {
            window.addEventListener("storage", this._storage_handler);
          }
        }
        static default_features() {
          return new _Config(false).clone_features();
        }
        toJSON() {
          return { features: this.features };
        }
        static deepMerge(base, patch) {
          if (patch === null || typeof patch !== "object" || Array.isArray(patch)) {
            return patch === void 0 ? base : patch;
          }
          const result = Array.isArray(base) ? [...base] : { ...base };
          for (const key of Object.keys(patch)) {
            result[key] = this.deepMerge(base?.[key], patch[key]);
          }
          return result;
        }
        static diff_paths(base, next, prefix = "") {
          const result = [];
          const baseKeys = isPlainObject(base) ? Object.keys(base) : [];
          const nextKeys = isPlainObject(next) ? Object.keys(next) : [];
          const keys = [.../* @__PURE__ */ new Set([...baseKeys, ...nextKeys])];
          for (const key of keys) {
            const path = prefix ? `${prefix}.${key}` : key;
            const oldValue = isPlainObject(base) ? base[key] : void 0;
            const newValue = isPlainObject(next) ? next[key] : void 0;
            if (deepEqual(oldValue, newValue)) continue;
            if (isPlainObject(oldValue) && isPlainObject(newValue)) {
              result.push(...this.diff_paths(oldValue, newValue, path));
            } else {
              result.push(path);
            }
          }
          return result;
        }
        static apply_paths(target, source, paths) {
          const result = JSON.parse(JSON.stringify(target));
          for (const path of paths) {
            const parts = path.split(".");
            let current = result;
            for (let i3 = 0; i3 < parts.length - 1; i3++) {
              if (!isPlainObject(current[parts[i3]])) current[parts[i3]] = {};
              current = current[parts[i3]];
            }
            current[parts[parts.length - 1]] = getPathValue(source, path);
          }
          return result;
        }
        read_stored_features() {
          const raw = localStorage.getItem(this._key);
          if (!raw) return _Config.default_features();
          const data = JSON.parse(raw);
          const savedFeatures = data.features || {};
          const features = _Config.deepMerge(_Config.default_features(), savedFeatures);
          return features;
        }
        load() {
          this.features = this.read_stored_features();
          this._base = this.clone_features();
        }
        save() {
          const latest = this.read_stored_features();
          const patch = _Config.diff_paths(this._base, this.features);
          this.features = _Config.apply_paths(latest, this.features, patch);
          localStorage.setItem(this._key, JSON.stringify(this.toJSON()));
          this._base = this.clone_features();
          this.events.emit("config_change");
        }
        clone_features() {
          return JSON.parse(JSON.stringify(this.features));
        }
      };
      __name(_Config, "Config");
      _Config.defaults = {
        filename_template: "`${nickname}_${tags}_${desc}_${create_date_YYYYMMDD}`"
      };
      _Config.global = new _Config();
      Config = _Config;
    }
  });

  // src/utils/format.ts
  function runInContext(context, code) {
    const keys = Object.keys(context);
    const head = `const {${keys.join(", ")}} = __CTX__; `;
    let body = code.trim();
    if (!body.startsWith("`")) {
      body = "`" + body.replace(/\\/g, "\\\\").replace(/`/g, "\\`") + "`";
    }
    const fn = new Function("__CTX__", `${head}
return (${body})`);
    return fn(context);
  }
  function formatDate(date, format = "YYYY-MM-DD HH:mm:ss") {
    const o3 = {
      YYYY: date.getFullYear().toString(),
      MM: ("0" + (date.getMonth() + 1)).slice(-2),
      DD: ("0" + date.getDate()).slice(-2),
      HH: ("0" + date.getHours()).slice(-2),
      mm: ("0" + date.getMinutes()).slice(-2),
      ss: ("0" + date.getSeconds()).slice(-2)
    };
    return format.replace(/YYYY|MM|DD|HH|mm|ss/g, (m3) => o3[m3]);
  }
  var init_format = __esm({
    "src/utils/format.ts"() {
      "use strict";
      __name(runInContext, "runInContext");
      __name(formatDate, "formatDate");
    }
  });

  // src/utils/string.ts
  function getReplacementChar(value) {
    if (typeof value !== "string" || value.length !== 1) return "_";
    if (/[\\/:*?"<>|\x00-\x1f\x7f]/.test(value)) return "_";
    return value;
  }
  function getMaxLength(value) {
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return DEFAULT_MAX_LENGTH;
    return Math.floor(value);
  }
  function truncateUtf16(value, maxLength) {
    if (value.length <= maxLength) return value;
    let result = "";
    for (const char of value) {
      if (result.length + char.length > maxLength) break;
      result += char;
    }
    return result;
  }
  function escapeRegExp(value) {
    let result = "";
    for (const char of value) {
      if ("\\^$.*+?()[]{}|".includes(char)) result += "\\";
      result += char;
    }
    return result;
  }
  function cleanSegment(value, options) {
    let clean = value.replace(ILLEGAL_FILENAME_CHARS, options.replacementChar);
    if (options.replaceDots) clean = clean.replace(/\./g, options.replacementChar);
    clean = clean.trim().replace(/^\.+/, "").replace(/[.\s]+$/, "");
    if (!clean || clean === "." || clean === "..") clean = DEFAULT_FALLBACK;
    if (options.allowReserved && RESERVED_NAMES.test(clean)) clean = options.replacementChar + clean;
    clean = clean.replace(new RegExp(`${escapeRegExp(options.replacementChar)}{2,}`, "g"), options.replacementChar);
    clean = truncateUtf16(clean, options.maxLength);
    if (!clean) clean = truncateUtf16(DEFAULT_FALLBACK, options.maxLength);
    return clean;
  }
  function normalizeOptions(options) {
    return {
      replacementChar: getReplacementChar(options.replacementChar),
      maxLength: getMaxLength(options.maxLength)
    };
  }
  function normalizeFilename(name, options = {}) {
    const { replacementChar, maxLength } = normalizeOptions(options);
    const raw = typeof name === "string" ? name : "";
    const lastDotIndex = raw.lastIndexOf(".");
    const possibleExt = lastDotIndex > 0 && lastDotIndex < raw.length - 1 ? raw.slice(lastDotIndex + 1) : "";
    const hasExtension = /[^\s.]/.test(possibleExt);
    const rawBase = hasExtension ? raw.slice(0, lastDotIndex) : raw;
    const rawExt = hasExtension ? possibleExt : "";
    const cleanExt = rawExt ? cleanSegment(rawExt, { replacementChar, replaceDots: false, allowReserved: false, maxLength }) : "";
    const cleanBase = cleanSegment(rawBase, {
      replacementChar,
      replaceDots: false,
      allowReserved: true,
      maxLength: Math.max(1, maxLength - (cleanExt ? cleanExt.length + 1 : 0))
    });
    if (!cleanBase && !cleanExt) return DEFAULT_FALLBACK;
    if (!cleanExt) return cleanBase;
    if (!cleanBase) return "." + cleanExt;
    return `${cleanBase}.${cleanExt}`;
  }
  function normalizeBasename(name, options = {}) {
    const { replacementChar, maxLength } = normalizeOptions(options);
    const raw = typeof name === "string" ? name : "";
    return cleanSegment(raw, { replacementChar, replaceDots: true, allowReserved: true, maxLength });
  }
  var ILLEGAL_FILENAME_CHARS, RESERVED_NAMES, DEFAULT_MAX_LENGTH, DEFAULT_FALLBACK;
  var init_string = __esm({
    "src/utils/string.ts"() {
      "use strict";
      ILLEGAL_FILENAME_CHARS = /[\\/:*?"<>|\x00-\x1f\x7f]/g;
      RESERVED_NAMES = /^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])(\..*)?$/i;
      DEFAULT_MAX_LENGTH = 255;
      DEFAULT_FALLBACK = "file";
      __name(getReplacementChar, "getReplacementChar");
      __name(getMaxLength, "getMaxLength");
      __name(truncateUtf16, "truncateUtf16");
      __name(escapeRegExp, "escapeRegExp");
      __name(cleanSegment, "cleanSegment");
      __name(normalizeOptions, "normalizeOptions");
      __name(normalizeFilename, "normalizeFilename");
      __name(normalizeBasename, "normalizeBasename");
    }
  });

  // src/handlers/douyin/getBestCoverUrl.ts
  function isRootCoverContainer(obj) {
    if (!obj || typeof obj !== "object") return false;
    const candidate = obj;
    return !!(typeof candidate.cover === "string" || Array.isArray(candidate.coverUrlList) || Array.isArray(candidate.originCoverUrlList) || typeof candidate.dynamicCover === "string" || typeof candidate.rawCover === "string");
  }
  function extractFromContainer(container) {
    if (!container) return null;
    if (container.dynamicCover && container.dynamicCover.includes("_large")) {
      return container.dynamicCover;
    }
    if (container.rawCover) {
      return container.rawCover;
    }
    const candidates = [...container.originCoverUrlList || [], ...container.coverUrlList || []];
    const cleanCandidates = candidates.filter(
      (url) => typeof url === "string" && !url.includes("cropcenter") && !url.includes("sh=") && !url.includes("360p") && !url.includes("720p")
    );
    if (cleanCandidates.length > 0) {
      return cleanCandidates[0];
    }
    return container.originCover || container.cover || null;
  }
  function getBestCoverUrl(media) {
    if (media.video) {
      const fromVideo = extractFromContainer(media.video);
      if (fromVideo) return fromVideo;
    }
    if (isRootCoverContainer(media)) {
      const fromRoot = extractFromContainer(media);
      if (fromRoot) return fromRoot;
    }
    return null;
  }
  var init_getBestCoverUrl = __esm({
    "src/handlers/douyin/getBestCoverUrl.ts"() {
      "use strict";
      __name(isRootCoverContainer, "isRootCoverContainer");
      __name(extractFromContainer, "extractFromContainer");
      __name(getBestCoverUrl, "getBestCoverUrl");
    }
  });

  // node_modules/.pnpm/preact@10.28.2/node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
  function u3(e3, t3, n2, o3, i3, u4) {
    t3 || (t3 = {});
    var a3, c4, p3 = t3;
    if ("ref" in p3) for (c4 in p3 = {}, t3) "ref" == c4 ? a3 = t3[c4] : p3[c4] = t3[c4];
    var l3 = { type: e3, props: p3, key: n2, ref: a3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f3, __i: -1, __u: 0, __source: i3, __self: u4 };
    if ("function" == typeof e3 && (a3 = e3.defaultProps)) for (c4 in a3) void 0 === p3[c4] && (p3[c4] = a3[c4]);
    return l.vnode && l.vnode(l3), l3;
  }
  var f3;
  var init_jsxRuntime_module = __esm({
    "node_modules/.pnpm/preact@10.28.2/node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js"() {
      init_preact_module();
      init_preact_module();
      f3 = 0;
      __name(u3, "u");
    }
  });

  // src/utils/css-in-js.ts
  function createCSS() {
    const style = document.createElement("style");
    document.head.appendChild(style);
    const sheet = style.sheet;
    const cache = /* @__PURE__ */ new Map();
    const kebab = /* @__PURE__ */ __name((s5) => s5.replace(/[A-Z]/g, (m3) => "-" + m3.toLowerCase()), "kebab");
    const hash = /* @__PURE__ */ __name((s5) => {
      let h3 = 0, i3 = s5.length;
      while (i3) h3 = h3 * 31 + s5.charCodeAt(--i3) | 0;
      return "c" + (h3 >>> 0).toString(36);
    }, "hash");
    const merge = /* @__PURE__ */ __name((input) => Array.isArray(input) ? input.filter(Boolean).reduce((a3, b) => {
      return Object.assign(a3, merge(b));
    }, {}) : input || {}, "merge");
    function build(selector, obj) {
      let body = "";
      for (const k3 in obj) {
        const v3 = obj[k3];
        if (v3 == null || v3 === false) continue;
        if (typeof v3 === "object") {
          const sel = k3.includes("&") ? k3.replace(/&/g, selector) : `${selector} ${k3}`;
          build(sel, v3);
        } else {
          body += `${kebab(k3)}:${v3};`;
        }
      }
      if (body) {
        sheet.insertRule(`${selector}{${body}}`, sheet.cssRules.length);
      }
    }
    __name(build, "build");
    return /* @__PURE__ */ __name(function css4(input) {
      const obj = merge(input);
      const key = JSON.stringify(obj);
      if (cache.has(key)) return cache.get(key);
      const className = hash(key);
      build(`.${className}`, obj);
      cache.set(key, className);
      return className;
    }, "css");
  }
  var init_css_in_js = __esm({
    "src/utils/css-in-js.ts"() {
      "use strict";
      __name(createCSS, "createCSS");
    }
  });

  // src/utils/theme.ts
  var theme;
  var init_theme = __esm({
    "src/utils/theme.ts"() {
      "use strict";
      theme = {
        colors: {
          primary: "#fe2c55",
          primaryLight: "#ff8a80",
          bgOverlay: "rgba(18, 18, 20, 0.94)",
          bgNav: "rgba(0,0,0,0.2)",
          bgFieldset: "rgba(0,0,0,0.2)",
          borderLight: "rgba(255,255,255,0.1)",
          borderMedium: "rgba(255,255,255,0.15)",
          borderInput: "rgba(255,255,255,0.2)",
          textPrimary: "#fff",
          textSecondary: "rgba(255,255,255,0.8)",
          textMuted: "rgba(255,255,255,0.6)",
          textDim: "#999"
        },
        spacing: {
          xs: "4px",
          sm: "8px",
          md: "12px",
          lg: "16px",
          xl: "20px"
        },
        borderRadius: {
          sm: "8px",
          md: "12px",
          lg: "16px",
          full: "20px"
        },
        fontSize: {
          xs: "12px",
          sm: "13px"
        },
        backdropBlur: "blur(10px)"
      };
    }
  });

  // src/ui/modals/MediaDetailModal.tsx
  var MediaDetailModal_exports = {};
  __export(MediaDetailModal_exports, {
    MediaDetailModalApp: () => MediaDetailModalApp
  });
  var css, styles, navBtnClass, fmt, msToAssTime, KeyValue, Copyable, Table, launchers, LaunchButtons, VideoSection, ImageSection, MusicSection, MediaTab, AuthorTab, PostTab, JsonTab, DanmakuTab, tabs, MediaDetailModalApp;
  var init_MediaDetailModal = __esm({
    "src/ui/modals/MediaDetailModal.tsx"() {
      "use strict";
      init_hooks_module();
      init_css_in_js();
      init_theme();
      init_getBestCoverUrl();
      init_string();
      init_jsxRuntime_module();
      css = createCSS();
      styles = {
        container: css({
          display: "flex",
          flexDirection: "column",
          height: "80vh",
          overflow: "hidden",
          background: theme.colors.bgOverlay,
          backdropFilter: theme.backdropBlur,
          borderRadius: theme.borderRadius.lg,
          color: theme.colors.textPrimary
        }),
        nav: css({ display: "flex", borderBottom: "1px solid " + theme.colors.borderLight, background: theme.colors.bgNav, flexShrink: 0 }),
        navBtnBase: css({
          padding: theme.spacing.md + " " + theme.spacing.xl,
          border: "none",
          background: "transparent",
          cursor: "pointer",
          borderBottom: "2px solid transparent",
          fontWeight: "normal",
          color: theme.colors.textSecondary,
          transition: "0.2s"
        }),
        navBtnActive: css({ background: "rgba(255,255,255,0.08)", borderBottomColor: theme.colors.primary, fontWeight: "bold", color: theme.colors.primary }),
        content: css({ flexGrow: 1, overflowY: "auto", padding: theme.spacing.xl }),
        fieldset: css({
          border: "1px solid " + theme.colors.borderMedium,
          borderRadius: theme.borderRadius.md,
          marginBottom: theme.spacing.xl,
          padding: theme.spacing.lg,
          background: theme.colors.bgFieldset
        }),
        legend: css({
          fontWeight: "bold",
          padding: "0 " + theme.spacing.sm,
          color: "rgba(255,255,255,0.9)",
          background: "rgba(18,18,20,0.8)",
          borderRadius: theme.borderRadius.full,
          fontSize: theme.fontSize.sm
        }),
        row: css({ display: "flex", padding: theme.spacing.sm + " 0", fontSize: theme.fontSize.sm, borderBottom: "1px solid rgba(255,255,255,0.08)", alignItems: "center" }),
        label: css({ width: "100px", flexShrink: 0, color: theme.colors.textMuted, fontWeight: 600 }),
        value: css({ flexGrow: 1, color: theme.colors.textSecondary, wordBreak: "break-all" }),
        btn: css({
          padding: theme.spacing.xs + " " + theme.spacing.md,
          fontSize: theme.fontSize.xs,
          cursor: "pointer",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.08)",
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.full,
          marginLeft: theme.spacing.sm,
          transition: "0.2s"
        }),
        img: css({ maxWidth: "100px", maxHeight: "80px", objectFit: "cover", borderRadius: theme.borderRadius.sm, border: "1px solid " + theme.colors.borderInput }),
        table: css({ width: "100%", fontSize: theme.fontSize.xs, borderCollapse: "collapse", background: "rgba(0,0,0,0.2)", borderRadius: theme.borderRadius.sm, overflow: "hidden" }),
        th: css({ border: "1px solid " + theme.colors.borderLight, padding: theme.spacing.sm, background: "rgba(0,0,0,0.4)", textAlign: "left", color: "rgba(255,255,255,0.9)" }),
        td: css({ border: "1px solid " + theme.colors.borderLight, padding: theme.spacing.sm, color: theme.colors.textSecondary }),
        flexRow: css({ display: "flex", gap: "15px", alignItems: "center" }),
        flexWrap: css({ display: "flex", gap: "6px", flexWrap: "wrap" }),
        imgCover: css({ width: "120px", borderRadius: "4px" }),
        authorHeader: css({ display: "flex", gap: "15px", marginBottom: "20px", alignItems: "center" }),
        jsonPre: css({
          background: "rgba(0,0,0,0.3)",
          padding: "10px",
          overflow: "auto",
          maxHeight: "100%",
          fontSize: "12px",
          wordBreak: "break-all",
          whiteSpace: "pre-wrap",
          border: "1px solid " + theme.colors.borderInput,
          borderRadius: theme.borderRadius.sm,
          cursor: "text",
          color: "#ddd"
        }),
        danmakuContainer: css({ display: "flex", flexDirection: "column", gap: theme.spacing.md }),
        danmakuHeader: css({ display: "flex", justifyContent: "space-between", alignItems: "center" }),
        danmakuTitle: css({ margin: 0 }),
        danmakuButtonGroup: css({ display: "flex", gap: theme.spacing.sm }),
        danmakuEmpty: css({ textAlign: "center", padding: theme.spacing.xl, color: theme.colors.textDim }),
        danmakuTableWrapper: css({ maxHeight: "500px", overflowY: "auto", border: "1px solid #ddd", borderRadius: "4px" })
      };
      navBtnClass = /* @__PURE__ */ __name((active) => active ? styles.navBtnBase + " " + styles.navBtnActive : styles.navBtnBase, "navBtnClass");
      fmt = {
        ts: /* @__PURE__ */ __name((ts) => ts ? new Date(ts * 1e3).toLocaleString() : "N/A", "ts"),
        num: /* @__PURE__ */ __name((n2) => n2 ? n2 > 1e4 ? (n2 / 1e4).toFixed(1) + " 万" : n2 : 0, "num"),
        size: /* @__PURE__ */ __name((s5) => s5 ? (s5 / 1024 / 1024).toFixed(2) + " MB" : "-", "size")
      };
      msToAssTime = /* @__PURE__ */ __name((ms) => {
        const h3 = Math.floor(ms / 36e5);
        const m3 = Math.floor(ms % 36e5 / 6e4);
        const s5 = Math.floor(ms % 6e4 / 1e3);
        const cs = Math.floor(ms % 1e3 / 10);
        return h3.toString().padStart(2, "0") + ":" + m3.toString().padStart(2, "0") + ":" + s5.toString().padStart(2, "0") + "." + cs.toString().padStart(2, "0");
      }, "msToAssTime");
      KeyValue = /* @__PURE__ */ __name(({ label, children }) => /* @__PURE__ */ u3("div", { className: styles.row, children: [
        /* @__PURE__ */ u3("strong", { className: styles.label, children: label }),
        /* @__PURE__ */ u3("span", { className: styles.value, children: children ?? "-" })
      ] }), "KeyValue");
      Copyable = /* @__PURE__ */ __name(({ label, value }) => {
        const [c4, sc] = d2(false);
        const h3 = /* @__PURE__ */ __name(() => {
          navigator.clipboard.writeText(value || "").then(() => {
            sc(true);
            setTimeout(() => sc(false), 2e3);
          });
        }, "h");
        if (!value) return /* @__PURE__ */ u3(KeyValue, { label });
        return /* @__PURE__ */ u3("div", { className: styles.row, children: [
          /* @__PURE__ */ u3("strong", { className: styles.label, children: label }),
          /* @__PURE__ */ u3("span", { className: styles.value, children: value }),
          /* @__PURE__ */ u3("button", { className: styles.btn, onClick: h3, children: c4 ? "已复制" : "复制" })
        ] });
      }, "Copyable");
      Table = /* @__PURE__ */ __name(({ headers, rows }) => /* @__PURE__ */ u3("table", { className: styles.table, children: [
        /* @__PURE__ */ u3("thead", { children: /* @__PURE__ */ u3("tr", { children: headers.map((h3, i3) => /* @__PURE__ */ u3("th", { className: styles.th, children: h3 }, i3)) }) }),
        /* @__PURE__ */ u3("tbody", { children: rows.map((row, i3) => /* @__PURE__ */ u3("tr", { children: row.map((cell, j3) => /* @__PURE__ */ u3("td", { className: styles.td, children: cell }, j3)) }, i3)) })
      ] }), "Table");
      launchers = [
        { key: "browser", label: "打开", buildUrl: /* @__PURE__ */ __name((u4) => u4, "buildUrl") },
        {
          key: "copy",
          label: "复制",
          buildUrl: /* @__PURE__ */ __name(() => null, "buildUrl"),
          action: /* @__PURE__ */ __name((u4) => {
            navigator.clipboard.writeText(u4);
            alert("复制成功");
          }, "action")
        },
        { key: "potplayer", label: "PotPlayer", buildUrl: /* @__PURE__ */ __name((u4) => "potplayer://" + u4, "buildUrl") },
      ];
      LaunchButtons = /* @__PURE__ */ __name(({ url }) => /* @__PURE__ */ u3("div", { className: styles.flexWrap, children: launchers.map((l3) => {
        const h3 = l3.buildUrl?.(url);
        if (l3.action)
          return /* @__PURE__ */ u3("button", { className: styles.btn, onClick: () => l3.action(url), children: l3.label }, l3.key);
        if (h3)
          return /* @__PURE__ */ u3("a", { href: h3, target: "_blank", children: /* @__PURE__ */ u3("button", { className: styles.btn, children: l3.label }) }, l3.key);
        return null;
      }) }), "LaunchButtons");
      VideoSection = /* @__PURE__ */ __name(({ video, media, filenameBase }) => {
        if (!video?.bitRateList?.length) return null;
        const cu = getBestCoverUrl(media) || "#";
        return /* @__PURE__ */ u3(k, { children: [
          /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
            /* @__PURE__ */ u3("legend", { className: styles.legend, children: "视频封面" }),
            /* @__PURE__ */ u3("div", { className: styles.flexRow, children: [
              /* @__PURE__ */ u3("img", { src: cu, className: styles.imgCover }),
              /* @__PURE__ */ u3("div", { children: [
                /* @__PURE__ */ u3("p", { children: [
                  /* @__PURE__ */ u3("strong", { children: "分辨率:" }),
                  " ",
                  video.width,
                  "x",
                  video.height
                ] }),
                /* @__PURE__ */ u3("div", { style: { marginTop: 10 }, children: [
                  /* @__PURE__ */ u3("a", { href: cu, target: "_blank", className: styles.btn, children: "新标签打开" }),
                  /* @__PURE__ */ u3("a", { href: cu, download: normalizeFilename("cover_" + filenameBase + ".jpeg"), className: styles.btn, children: "下载封面" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
            /* @__PURE__ */ u3("legend", { className: styles.legend, children: "视频源" }),
            /* @__PURE__ */ u3(
              Table,
              {
                headers: ["清晰度", "分辨率", "编码", "FPS", "码率", "大小", "操作"],
                rows: [...video.bitRateList].sort((a3, b) => (b.realBitrate || b.bitRate || 0) - (a3.realBitrate || a3.bitRate || 0) || (b.dataSize || 0) - (a3.dataSize || 0)).map((v3) => [
                  v3.gearName,
                  v3.width + "x" + v3.height,
                  (v3.isH265 ? "H.265" : "H.264") + (v3.format === "dash" ? " dash" : ""),
                  v3.fps,
                  ((v3.realBitrate || v3.bitRate || 0) / 1e3).toFixed(0),
                  fmt.size(v3.dataSize),
                  (Array.isArray(v3.playAddr) && v3.playAddr[0]?.src) ? /* @__PURE__ */ u3(LaunchButtons, { url: String(v3.playAddr[0].src).replace(/^http:\/\//i, "https://") }) : v3.playApi ? /* @__PURE__ */ u3(LaunchButtons, { url: v3.playApi }) : "-"
                ])
              }
            )
          ] })
        ] });
      }, "VideoSection");
      ImageSection = /* @__PURE__ */ __name(({ images }) => {
        if (!images?.length) return null;
        return /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: [
            "图集 (",
            images.length,
            "P)"
          ] }),
          /* @__PURE__ */ u3(
            Table,
            {
              headers: ["#", "类型", "预览", "分辨率", "大小", "下载"],
              rows: images.map((img, i3) => {
                const iv = !!img.video;
                const th = iv ? img.video.originCoverUrlList?.[0] : img.urlList?.[0];
                const dl = iv ? img.video.playAddr?.[0]?.src : img.urlList?.[0];
                return [
                  i3 + 1,
                  iv ? "视频" : "图片",
                  /* @__PURE__ */ u3("img", { src: th, className: styles.img, loading: "lazy" }),
                  iv ? img.video.width + "x" + img.video.height : img.width + "x" + img.height,
                  iv ? fmt.size(img.video.dataSize) : "-",
                  dl ? /* @__PURE__ */ u3("a", { href: dl, target: "_blank", children: "链接" }) : "-"
                ];
              })
            }
          )
        ] });
      }, "ImageSection");
      MusicSection = /* @__PURE__ */ __name(({ music }) => {
        if (!music) return null;
        const du = music.playUrl?.urlList?.[0] || "";
        return /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: "背景音乐" }),
          /* @__PURE__ */ u3("div", { className: styles.flexRow, children: [
            /* @__PURE__ */ u3("img", { src: music.coverThumb?.urlList?.[0], style: { width: 60, height: 60, borderRadius: 4 }, loading: "lazy" }),
            /* @__PURE__ */ u3("div", { style: { flex: 1 }, children: [
              /* @__PURE__ */ u3(KeyValue, { label: "标题", children: music.title }),
              /* @__PURE__ */ u3(KeyValue, { label: "作者", children: music.author }),
              /* @__PURE__ */ u3(KeyValue, { label: "时长", children: [
                music.duration,
                "秒"
              ] }),
              du && /* @__PURE__ */ u3("a", { href: du, target: "_blank", className: styles.btn, children: "下载" }),
              du && /* @__PURE__ */ u3("audio", { controls: true, preload: "metadata", style: { width: "100%" }, children: /* @__PURE__ */ u3("source", { src: du }) })
            ] })
          ] })
        ] });
      }, "MusicSection");
      MediaTab = /* @__PURE__ */ __name(({ media, filenameBase }) => {
        if (!media) return /* @__PURE__ */ u3("div", { children: "无媒体信息" });
        return /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3(VideoSection, { media, video: media.video, filenameBase }),
          /* @__PURE__ */ u3(ImageSection, { images: media.images }),
          /* @__PURE__ */ u3(MusicSection, { music: media.music })
        ] });
      }, "MediaTab");
      AuthorTab = /* @__PURE__ */ __name(({ author }) => {
        if (!author) return /* @__PURE__ */ u3("div", { children: "无作者信息" });
        return /* @__PURE__ */ u3(k, { children: [
          /* @__PURE__ */ u3("div", { className: styles.authorHeader, children: [
            /* @__PURE__ */ u3("img", { src: author.avatarThumb?.urlList?.[0], style: { width: 80, height: 80, borderRadius: "50%" } }),
            /* @__PURE__ */ u3("div", { children: [
              /* @__PURE__ */ u3("h3", { children: author.nickname }),
              /* @__PURE__ */ u3("a", { href: "https://www.douyin.com/user/" + author.secUid, target: "_blank", className: styles.btn, children: "访问主页" })
            ] })
          ] }),
          /* @__PURE__ */ u3(KeyValue, { label: "认证", children: author.customVerify || author.enterpriseVerifyReason }),
          /* @__PURE__ */ u3(Copyable, { label: "UID", value: author.uid }),
          /* @__PURE__ */ u3(Copyable, { label: "SecUID", value: author.secUid }),
          /* @__PURE__ */ u3(KeyValue, { label: "粉丝数", children: fmt.num(author.followerCount) }),
          /* @__PURE__ */ u3(KeyValue, { label: "获赞数", children: fmt.num(author.totalFavorited) })
        ] });
      }, "AuthorTab");
      PostTab = /* @__PURE__ */ __name(({ media }) => /* @__PURE__ */ u3(k, { children: [
        /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: "描述" }),
          /* @__PURE__ */ u3("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.5 }, children: media.desc || "无描述" })
        ] }),
        /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: "数据统计" }),
          /* @__PURE__ */ u3(KeyValue, { label: "发布时间", children: fmt.ts(media.createTime) }),
          /* @__PURE__ */ u3(Copyable, { label: "分享链接", value: media.shareInfo?.shareUrl }),
          /* @__PURE__ */ u3(KeyValue, { label: "点赞", children: fmt.num(media.stats?.diggCount) }),
          /* @__PURE__ */ u3(KeyValue, { label: "评论", children: fmt.num(media.stats?.commentCount) }),
          /* @__PURE__ */ u3(KeyValue, { label: "收藏", children: fmt.num(media.stats?.collectCount) }),
          /* @__PURE__ */ u3(KeyValue, { label: "分享", children: fmt.num(media.stats?.shareCount) })
        ] }),
        /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: "ID信息" }),
          /* @__PURE__ */ u3(Copyable, { label: "Aweme ID", value: media.awemeId }),
          /* @__PURE__ */ u3(Copyable, { label: "Group ID", value: media.groupId })
        ] }),
        /* @__PURE__ */ u3("fieldset", { className: styles.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: "权限/状态" }),
          /* @__PURE__ */ u3(KeyValue, { label: "允许评论", children: media.awemeControl?.canComment ? "是" : "否" }),
          /* @__PURE__ */ u3(KeyValue, { label: "允许分享", children: media.awemeControl?.canShare ? "是" : "否" }),
          /* @__PURE__ */ u3(KeyValue, { label: "允许下载", children: media.download?.allowDownload ? "是" : "否" }),
          /* @__PURE__ */ u3(KeyValue, { label: "私密视频", children: media.isPrivate ? "是" : "否" })
        ] })
      ] }), "PostTab");
      JsonTab = /* @__PURE__ */ __name(({ data }) => {
        const ref = A2(null);
        const sel = /* @__PURE__ */ __name(() => {
          const r3 = document.createRange();
          r3.selectNodeContents(ref.current);
          const s5 = window.getSelection();
          s5.removeAllRanges();
          s5.addRange(r3);
        }, "sel");
        return /* @__PURE__ */ u3("fieldset", { style: { overflow: "hidden", border: "1px solid #ddd", borderRadius: "4px", padding: 10, maxHeight: "100%" }, children: [
          /* @__PURE__ */ u3("legend", { className: styles.legend, children: [
            "原始数据",
            /* @__PURE__ */ u3("button", { onClick: sel, className: styles.btn, children: "全选" }),
            /* @__PURE__ */ u3("button", { onClick: () => console.log(data), className: styles.btn, children: "Console Log" })
          ] }),
          /* @__PURE__ */ u3("pre", { className: styles.jsonPre, children: /* @__PURE__ */ u3("code", { ref, children: JSON.stringify(data, null, 2) }) })
        ] });
      }, "JsonTab");
      DanmakuTab = /* @__PURE__ */ __name(() => {
        const [list, setList] = d2([]);
        const [loading, setLoading] = d2(false);
        const fetchDm = /* @__PURE__ */ __name(() => {
          try {
            setLoading(true);
            const p3 = window.player;
            if (!p3?.danmaku?.main) {
              setList([]);
              return;
            }
            const raw = p3.danmaku.main.data || [];
            const f4 = raw.map((item, i3) => ({ index: i3 + 1, startTimeStr: msToAssTime(item.start), text: item.text || "", uid: item.user_id || 0, score: item.score || 0 }));
            setList(f4);
          } catch (e3) {
            console.error(e3);
            setList([]);
          } finally {
            setLoading(false);
          }
        }, "fetchDm");
        y2(() => {
          fetchDm();
        }, []);
        const copyAll = /* @__PURE__ */ __name(() => {
          navigator.clipboard.writeText(list.map((i3) => i3.text).join("\n"));
          alert("已复制" + list.length + "条");
        }, "copyAll");
        return /* @__PURE__ */ u3("div", { className: styles.danmakuContainer, children: [
          /* @__PURE__ */ u3("div", { className: styles.danmakuHeader, children: [
            /* @__PURE__ */ u3("h4", { className: styles.danmakuTitle, children: [
              "弹幕列表(",
              list.length,
              "条)"
            ] }),
            /* @__PURE__ */ u3("div", { className: styles.danmakuButtonGroup, children: [
              /* @__PURE__ */ u3("button", { className: styles.btn, onClick: fetchDm, disabled: loading, children: "刷新" }),
              /* @__PURE__ */ u3("button", { className: styles.btn, onClick: copyAll, disabled: list.length === 0, children: "复制全部" })
            ] })
          ] }),
          loading && /* @__PURE__ */ u3("div", { className: styles.danmakuEmpty, children: "加载中..." }),
          !loading && list.length === 0 && /* @__PURE__ */ u3("div", { className: styles.danmakuEmpty, children: "暂无弹幕" }),
          !loading && list.length > 0 && /* @__PURE__ */ u3("div", { className: styles.danmakuTableWrapper, children: /* @__PURE__ */ u3("table", { className: styles.table, children: [
            /* @__PURE__ */ u3("thead", { children: /* @__PURE__ */ u3("tr", { children: [
              /* @__PURE__ */ u3("th", { className: styles.th, children: "#" }),
              /* @__PURE__ */ u3("th", { className: styles.th, children: "时间" }),
              /* @__PURE__ */ u3("th", { className: styles.th, children: "UID" }),
              /* @__PURE__ */ u3("th", { className: styles.th, children: "内容" }),
              /* @__PURE__ */ u3("th", { className: styles.th, children: "评分" }),
              /* @__PURE__ */ u3("th", { className: styles.th, children: "操作" })
            ] }) }),
            /* @__PURE__ */ u3("tbody", { children: list.map((item) => /* @__PURE__ */ u3("tr", { children: [
              /* @__PURE__ */ u3("td", { className: styles.td, children: item.index }),
              /* @__PURE__ */ u3("td", { className: styles.td, children: item.startTimeStr }),
              /* @__PURE__ */ u3("td", { className: styles.td, children: item.uid }),
              /* @__PURE__ */ u3("td", { className: styles.td, children: item.text }),
              /* @__PURE__ */ u3("td", { className: styles.td, children: item.score.toFixed(2) }),
              /* @__PURE__ */ u3("td", { className: styles.td, children: /* @__PURE__ */ u3("button", { className: styles.btn, onClick: () => navigator.clipboard.writeText(item.text), children: "复制" }) })
            ] }, item.index)) })
          ] }) })
        ] });
      }, "DanmakuTab");
      tabs = [
        { id: "media", title: "媒体资源", Comp: MediaTab },
        { id: "author", title: "作者信息", Comp: AuthorTab },
        { id: "post", title: "作品信息", Comp: PostTab },
        { id: "danmaku", title: "弹幕列表", Comp: DanmakuTab },
        { id: "json", title: "JSON", Comp: JsonTab }
      ];
      MediaDetailModalApp = /* @__PURE__ */ __name(({ media, filenameBase }) => {
        const [tab, setTab] = d2("media");
        const t3 = tabs.find((t4) => t4.id === tab);
        const props = /* @__PURE__ */ __name((id) => {
          switch (id) {
            case "author":
              return { author: media.authorInfo };
            case "json":
              return { data: media };
            default:
              return { media, filenameBase };
          }
        }, "props");
        const Comp = t3.Comp;
        return /* @__PURE__ */ u3("div", { className: styles.container, children: [
          /* @__PURE__ */ u3("nav", { className: styles.nav, children: tabs.map((t4) => /* @__PURE__ */ u3("button", { onClick: () => setTab(t4.id), className: navBtnClass(tab === t4.id), children: t4.title }, t4.id)) }),
          /* @__PURE__ */ u3("div", { className: styles.content, children: /* @__PURE__ */ u3(Comp, { ...props(tab) }) })
        ] });
      }, "MediaDetailModalApp");
    }
  });

  // src/ui/modals/ConfigModal.tsx
  var ConfigModal_exports = {};
  __export(ConfigModal_exports, {
    ConfigModalApp: () => ConfigModalApp
  });
  var cssFn, c3, navCls, toShortId, mockMedia, previewFilename, SettingsTab, DownloaderConfigTab, tabs2, ConfigModalApp;
  var init_ConfigModal = __esm({
    "src/ui/modals/ConfigModal.tsx"() {
      "use strict";
      init_hooks_module();
      init_css_in_js();
      init_theme();
      init_format();
      init_string();
      init_Config();
      init_jsxRuntime_module();
      cssFn = createCSS();
      c3 = {
        container: cssFn({
          display: "flex",
          flexDirection: "column",
          height: "70vh",
          width: "600px",
          overflow: "hidden",
          background: theme.colors.bgOverlay,
          backdropFilter: theme.backdropBlur,
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.lg
        }),
        header: cssFn({
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          borderBottom: "1px solid " + theme.colors.borderLight,
          background: theme.colors.bgNav,
          flexShrink: 0
        }),
        nav: cssFn({ display: "flex", flexShrink: 0 }),
        actions: cssFn({ display: "flex", alignItems: "center", gap: theme.spacing.sm, padding: theme.spacing.sm + " " + theme.spacing.md }),
        navBtnBase: cssFn({
          padding: theme.spacing.md + " " + theme.spacing.xl,
          border: "none",
          background: "transparent",
          cursor: "pointer",
          borderBottom: "2px solid transparent",
          fontWeight: "normal",
          color: theme.colors.textSecondary,
          transition: "0.2s",
          "&:hover": { background: "rgba(255,255,255,0.05)" }
        }),
        navBtnActive: cssFn({ background: "rgba(255,255,255,0.08)", borderBottomColor: theme.colors.primary, fontWeight: "bold", color: theme.colors.primary }),
        content: cssFn({ flexGrow: 1, overflowY: "auto", padding: theme.spacing.xl }),
        fieldset: cssFn({
          border: "1px solid " + theme.colors.borderMedium,
          borderRadius: theme.borderRadius.md,
          marginBottom: theme.spacing.xl,
          padding: theme.spacing.lg,
          background: theme.colors.bgFieldset
        }),
        legend: cssFn({
          fontWeight: "bold",
          padding: "0 " + theme.spacing.sm,
          color: "rgba(255,255,255,0.9)",
          background: "rgba(18,18,20,0.8)",
          borderRadius: theme.borderRadius.full,
          fontSize: theme.fontSize.sm
        }),
        row: cssFn({ display: "flex", padding: theme.spacing.sm + " 0", fontSize: theme.fontSize.sm, borderBottom: "1px solid rgba(255,255,255,0.08)", alignItems: "center" }),
        label: cssFn({ width: "120px", flexShrink: 0, color: theme.colors.textMuted, fontWeight: 600 }),
        value: cssFn({ flexGrow: 1, color: theme.colors.textSecondary, wordBreak: "break-all" }),
        btn: cssFn({
          padding: theme.spacing.xs + " " + theme.spacing.md,
          fontSize: theme.fontSize.xs,
          cursor: "pointer",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.08)",
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.full,
          marginLeft: theme.spacing.sm,
          transition: "0.2s",
          whiteSpace: "nowrap"
        }),
        btnDanger: cssFn({
          padding: theme.spacing.xs + " " + theme.spacing.md,
          fontSize: theme.fontSize.xs,
          cursor: "pointer",
          border: "1px solid #ff4d4f",
          background: "rgba(255,77,79,0.15)",
          color: "#ff4d4f",
          borderRadius: theme.borderRadius.full,
          transition: "0.2s"
        }),
        select: cssFn({
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.sm,
          padding: theme.spacing.xs + " " + theme.spacing.sm,
          fontSize: theme.fontSize.xs,
          "& option": {
            background: "#2c2c2e",
            color: theme.colors.textPrimary,
            padding: theme.spacing.sm
          }
        }),
        input: cssFn({
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.sm,
          padding: theme.spacing.sm + " " + theme.spacing.md,
          fontSize: theme.fontSize.sm,
          lineHeight: "20px",
          flexGrow: 1,
          minWidth: 0,
          "&:focus": { borderColor: theme.colors.primary }
        }),
        table: cssFn({ width: "100%", borderCollapse: "collapse", fontSize: theme.fontSize.xs }),
        th: cssFn({ textAlign: "left", padding: theme.spacing.sm, borderBottom: "1px solid " + theme.colors.borderMedium, color: theme.colors.textMuted, fontWeight: 600 }),
        td: cssFn({ padding: theme.spacing.sm, borderBottom: "1px solid " + theme.colors.borderLight, verticalAlign: "top" }),
        range: cssFn({ flexGrow: 1, accentColor: theme.colors.primary, cursor: "pointer" }),
        rangeValue: cssFn({ minWidth: "32px", textAlign: "right", fontSize: theme.fontSize.xs, color: theme.colors.textSecondary }),
        flexBetween: cssFn({ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm }),
        hintText: cssFn({ fontSize: "11px", color: theme.colors.textDim, marginTop: theme.spacing.xs, padding: theme.spacing.xs + " 0", lineHeight: 1.5 }),
        codeBlock: cssFn({
          background: "rgba(0,0,0,0.3)",
          borderRadius: theme.borderRadius.sm,
          padding: "4px " + theme.spacing.sm,
          fontSize: "11px",
          color: theme.colors.textSecondary,
          fontFamily: "monospace",
          wordBreak: "break-all"
        }),
        hr: cssFn({ border: "none", borderTop: "1px solid " + theme.colors.borderLight, margin: theme.spacing.sm + " 0" }),
        btnSave: cssFn({
          padding: theme.spacing.xs + " " + theme.spacing.md,
          fontSize: theme.fontSize.xs,
          cursor: "pointer",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.08)",
          color: theme.colors.textPrimary,
          borderRadius: theme.borderRadius.full,
          marginLeft: theme.spacing.sm,
          transition: "0.2s",
          whiteSpace: "nowrap"
        }),
        btnSaveDirty: cssFn({
          padding: theme.spacing.xs + " " + theme.spacing.md,
          fontSize: theme.fontSize.xs,
          cursor: "pointer",
          border: "2px solid " + theme.colors.primary,
          background: "rgba(64,150,255,0.2)",
          color: theme.colors.primary,
          borderRadius: theme.borderRadius.full,
          marginLeft: theme.spacing.sm,
          transition: "0.2s",
          whiteSpace: "nowrap",
          fontWeight: "bold"
        })
      };
      navCls = /* @__PURE__ */ __name((a3) => a3 ? c3.navBtnBase + " " + c3.navBtnActive : c3.navBtnBase, "navCls");
      toShortId = /* @__PURE__ */ __name((bigintStr) => {
        try {
          return BigInt(bigintStr).toString(36);
        } catch {
          return bigintStr;
        }
      }, "toShortId");
      mockMedia = {
        authorInfo: { nickname: "示例用户" },
        awemeId: "1234567890123456789",
        desc: "这是一个示例视频描述 #tag1 #tag2",
        textExtra: [{ hashtagName: "tag1" }, { hashtagName: "tag2" }],
        authorUserId: "12345",
        createTime: Date.now() / 1e3
      };
      previewFilename = /* @__PURE__ */ __name((template, maxLen) => {
        const {
          authorInfo: { nickname },
          awemeId,
          desc,
          textExtra
        } = mockMedia;
        const short_id = toShortId(awemeId);
        const tag_list = textExtra?.map((x2) => x2.hashtagName).filter(Boolean) || [];
        const tags = tag_list.map((x2) => "#" + x2).join("_");
        let rawDesc = desc || "";
        tag_list.forEach((t3) => {
          rawDesc = rawDesc.replace(new RegExp("#" + t3 + "\\s*", "g"), "");
        });
        rawDesc = rawDesc.trim().replace(/[#/?<>\\:*|":]/g, "_");
        const now_date = /* @__PURE__ */ new Date();
        const create_date = new Date(Number(mockMedia.createTime) * 1e3);
        const ctx = {
          nickname,
          short_id,
          tags,
          desc: rawDesc,
          aweme_id: awemeId,
          media: mockMedia,
          author_info: mockMedia.authorInfo,
          uid: mockMedia.authorUserId,
          music_name: "",
          now_date,
          create_date,
          now_YYYYMMDD: formatDate(now_date, "YYYYMMDD"),
          now_YYYYMMDD_HHmmss: formatDate(now_date, "YYYYMMDD_HHmmss"),
          create_date_YYYYMMDD: formatDate(create_date, "YYYYMMDD"),
          create_date_YYYYMMDD_HHmmss: formatDate(create_date, "YYYYMMDD_HHmmss")
        };
        let base;
        try {
          base = runInContext(ctx, template);
        } catch {
          base = runInContext(ctx, "`${nickname}_${tags}_${desc}_${create_date_YYYYMMDD}`");
        }
        return normalizeBasename(base, { maxLength: maxLen });
      }, "previewFilename");
      SettingsTab = /* @__PURE__ */ __name(({ cfg, onChange, onResetDefaults }) => {
        const filenamePreview = T2(() => previewFilename(cfg.filename_template, cfg.filename_max_length), [cfg.filename_template, cfg.filename_max_length]);
        const update = /* @__PURE__ */ __name((mutate) => {
          mutate();
          onChange();
        }, "update");
        return /* @__PURE__ */ u3("div", { children: [
          /* @__PURE__ */ u3("fieldset", { className: c3.fieldset, children: [
            /* @__PURE__ */ u3("legend", { className: c3.legend, children: "文件命名" }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "文件名模板" }),
              /* @__PURE__ */ u3("input", { className: c3.input, value: cfg.filename_template, onChange: (e3) => update(() => cfg.filename_template = e3.target.value) })
            ] }),
            /* @__PURE__ */ u3("div", { className: c3.hintText, children: [
              "可用变量：",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "nickname" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "short_id" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "tags" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "desc" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "aweme_id" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "create_date_YYYYMMDD" }),
              " ",
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: "now_YYYYMMDD_HHmmss" })
            ] }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "文件名长度" }),
              /* @__PURE__ */ u3(
                "input",
                {
                  className: c3.input,
                  type: "number",
                  value: cfg.filename_max_length,
                  onChange: (e3) => update(() => cfg.filename_max_length = Number(e3.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "预览" }),
              /* @__PURE__ */ u3("span", { className: c3.codeBlock, children: filenamePreview || "(无法预览)" })
            ] })
          ] }),
          /* @__PURE__ */ u3("fieldset", { className: c3.fieldset, children: [
            /* @__PURE__ */ u3("legend", { className: c3.legend, children: "视频下载设置" }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "分辨率策略" }),
              /* @__PURE__ */ u3("select", { className: c3.select,               value: cfg.download_video_mode, onChange: (e3) => update(() => cfg.download_video_mode = e3.target.value), children: [
                /* @__PURE__ */ u3("option", { value: "default", children: "默认（同最高画质）" }),
                /* @__PURE__ */ u3("option", { value: "max", children: "最高画质（原画码率优先）" }),
                /* @__PURE__ */ u3("option", { value: "min", children: "最低清晰度" }),
                /* @__PURE__ */ u3("option", { value: "1080P", children: "1080P" }),
                /* @__PURE__ */ u3("option", { value: "720P", children: "720P" }),
                /* @__PURE__ */ u3("option", { value: "540P", children: "540P" }),
                /* @__PURE__ */ u3("option", { value: "360P", children: "360P" }),
                /* @__PURE__ */ u3("option", { value: "2K", children: "2K" }),
                /* @__PURE__ */ u3("option", { value: "4K", children: "4K" }),
                /* @__PURE__ */ u3("option", { value: "max_file", children: "最大文件" }),
                /* @__PURE__ */ u3("option", { value: "min_file", children: "最小文件" })
              ] })
            ] }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "编码偏好" }),
              /* @__PURE__ */ u3("select", { className: c3.select, value: cfg.video_download_codecs, onChange: (e3) => update(() => cfg.video_download_codecs = e3.target.value), children: [
                /* @__PURE__ */ u3("option", { value: "default", children: "默认" }),
                /* @__PURE__ */ u3("option", { value: "h264", children: "H.264" }),
                /* @__PURE__ */ u3("option", { value: "h265", children: "H.265" }),
                /* @__PURE__ */ u3("option", { value: "h264_prefer", children: "优先H.264" }),
                /* @__PURE__ */ u3("option", { value: "h265_prefer", children: "优先H.265" })
              ] })
            ] }),
            /* @__PURE__ */ u3("div", { className: c3.row, children: [
              /* @__PURE__ */ u3("span", { className: c3.label, children: "多线程下载" }),
              /* @__PURE__ */ u3("select", { className: c3.select, value: cfg.download_threads || 8, onChange: (e3) => update(() => cfg.download_threads = Number(e3.target.value)), children: [
                /* @__PURE__ */ u3("option", { value: 1, children: "1 线程（单线程备用）" }),
                /* @__PURE__ */ u3("option", { value: 2, children: "2 线程" }),
                /* @__PURE__ */ u3("option", { value: 4, children: "4 线程" }),
                /* @__PURE__ */ u3("option", { value: 6, children: "6 线程" }),
                /* @__PURE__ */ u3("option", { value: 8, children: "8 线程（默认推荐）" }),
                /* @__PURE__ */ u3("option", { value: 12, children: "12 线程（激进）" }),
                /* @__PURE__ */ u3("option", { value: 16, children: "16 线程（极限，不一定更快）" })
              ] })
            ] }),
          /* @__PURE__ */ u3("div", { className: c3.hintText, children: "默认同时拉取全量码率档位（含 4K/H.265 隐藏高码率档）并实测 ratio=default 大小，按真实体积与分辨率择优——避免部分作品 ratio=default 只返回 720p 低码率流；支持 Range 的 CDN 自动启用 8 线程分段并发，失败自动切换同档位其他镜像与回退线路。16 线程在按 IP 限速的 CDN 上通常不比 8 线程快。" })
          ] }),
          /* @__PURE__ */ u3("fieldset", { className: c3.fieldset, children: [
            /* @__PURE__ */ u3("legend", { className: c3.legend, children: "重置配置" }),
            /* @__PURE__ */ u3("div", { className: c3.hintText, children: "重置会将当前表单所有配置恢复为默认值，保存后覆盖现有全部配置。" }),
            /* @__PURE__ */ u3("button", { className: c3.btnDanger, onClick: onResetDefaults, children: "重置配置为默认" })
          ] })
        ] });
      }, "SettingsTab");
      DownloaderConfigTab = /* @__PURE__ */ __name(({ cfg, onChange }) => {
        const [, forceRender] = d2(0);
        const notify = /* @__PURE__ */ __name(() => {
          forceRender((v3) => v3 + 1);
          onChange();
        }, "notify");
        const renderBrowserImageFields = /* @__PURE__ */ __name(() => /* @__PURE__ */ u3(k, { children: [
          /* @__PURE__ */ u3("div", { className: c3.hintText, children: "默认保持图片原始格式、不压缩；仅在需要时才开启转码或尺寸限制。" }),
          /* @__PURE__ */ u3("div", { className: c3.row, children: [
            /* @__PURE__ */ u3("span", { className: c3.label, children: "转码格式" }),
            /* @__PURE__ */ u3(
              "select",
              {
                className: c3.select,
                value: cfg.image_convert_codecs,
                onChange: (e3) => {
                  cfg.image_convert_codecs = e3.target.value;
                  notify();
                },
                children: [
                  /* @__PURE__ */ u3("option", { value: "default", children: "默认" }),
                  /* @__PURE__ */ u3("option", { value: "png", children: "PNG" }),
                  /* @__PURE__ */ u3("option", { value: "jpg", children: "JPG" }),
                  /* @__PURE__ */ u3("option", { value: "webp", children: "WebP" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ u3("div", { className: c3.row, children: [
            /* @__PURE__ */ u3("span", { className: c3.label, children: "尺寸限制" }),
            /* @__PURE__ */ u3(
              "select",
              {
                className: c3.select,
                value: cfg.image_resize_codecs,
                onChange: (e3) => {
                  cfg.image_resize_codecs = e3.target.value;
                  notify();
                },
                children: [
                  /* @__PURE__ */ u3("option", { value: "default", children: "默认" }),
                  /* @__PURE__ */ u3("option", { value: "2k_max", children: "2K(2048px)" }),
                  /* @__PURE__ */ u3("option", { value: "1k_max", children: "1K(1024px)" }),
                  /* @__PURE__ */ u3("option", { value: "960_max", children: "960px" }),
                  /* @__PURE__ */ u3("option", { value: "640_max", children: "640px" }),
                  /* @__PURE__ */ u3("option", { value: "512_max", children: "512px" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ u3("div", { className: c3.flexBetween, children: [
            /* @__PURE__ */ u3("span", { className: c3.label, children: "图片质量" }),
            /* @__PURE__ */ u3("span", { className: c3.rangeValue, children: [
              cfg.image_quality,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ u3(
            "input",
            {
              className: c3.range,
              type: "range",
              min: "1",
              max: "100",
              value: cfg.image_quality,
              onChange: (e3) => {
                cfg.image_quality = Number(e3.target.value);
                notify();
              }
            }
          ),
          /* @__PURE__ */ u3("div", { className: c3.hintText, children: "压缩率仅当转码或尺寸压缩开启时生效，推荐 60% 以上。" })
        ] }), "renderBrowserImageFields");
        return /* @__PURE__ */ u3("div", { children: /* @__PURE__ */ u3("fieldset", { className: c3.fieldset, children: [
          /* @__PURE__ */ u3("legend", { className: c3.legend, children: "图片转码压缩" }),
          renderBrowserImageFields()
        ] }) });
      }, "DownloaderConfigTab");
      tabs2 = [
        { id: "settings", title: "基本设置", Comp: SettingsTab },
        { id: "downloader", title: "图片设置", Comp: DownloaderConfigTab }
      ];
      ConfigModalApp = /* @__PURE__ */ __name(({ config, modal }) => {
        const [tab, setTab] = d2("settings");
        const [cfg, setCfg] = d2(() => config.clone_features());
        const [original, setOriginal] = d2(() => config.clone_features());
        const originalRef = T2(() => JSON.stringify(original), [original]);
        const dirty = T2(() => JSON.stringify(cfg) !== originalRef, [cfg, originalRef]);
        const dirtyRef = A2(false);
        dirtyRef.current = dirty;
        y2(() => {
          const refresh = /* @__PURE__ */ __name(() => {
            const latest = config.clone_features();
            if (dirtyRef.current) return;
            setCfg(latest);
            setOriginal(latest);
          }, "refresh");
          return config.events.on("config_change", refresh);
        }, [config]);
        y2(() => {
          if (modal) {
            modal.onBeforeClose = dirty ? () => confirm("有未保存的修改，确定放弃？") : void 0;
          }
        }, [dirty, modal]);
        const onSave = /* @__PURE__ */ __name(() => {
          const changedPaths = Config.diff_paths(original, cfg);
          const latest = config.clone_features();
          if (changedPaths.length === 0) {
            setOriginal(latest);
            setCfg(latest);
            alert("配置已保存");
            return;
          }
          const conflictingPaths = changedPaths.filter((path) => Config.diff_paths(original, latest).includes(path));
          if (conflictingPaths.length > 0 && !confirm(`其他标签页已修改：${conflictingPaths.join("、")}。保存会覆盖这些字段，确定继续？`)) return;
          config.features = Config.apply_paths(latest, cfg, changedPaths);
          config.save();
          const saved = config.clone_features();
          setOriginal(saved);
          setCfg(saved);
          alert("配置已保存");
        }, "onSave");
        const onEdit = /* @__PURE__ */ __name(() => setCfg({ ...cfg }), "onEdit");
        const onCancel = /* @__PURE__ */ __name(() => {
          const latest = config.clone_features();
          setCfg(latest);
          setOriginal(latest);
        }, "onCancel");
        const onResetDefaults = /* @__PURE__ */ __name(() => {
          if (!confirm("确定重置为默认配置？此操作会覆盖当前所有配置，包括图片、文件命名等。")) return;
          setCfg(Config.default_features());
        }, "onResetDefaults");
        const t3 = tabs2.find((t4) => t4.id === tab);
        const props = /* @__PURE__ */ __name((id) => {
          if (id === "settings") return { cfg, onChange: onEdit, onResetDefaults };
          if (id === "downloader") return { cfg, onChange: onEdit };
          return {};
        }, "props");
        const Comp = t3.Comp;
        return /* @__PURE__ */ u3("div", { className: c3.container, children: [
          /* @__PURE__ */ u3("div", { className: c3.header, children: [
            /* @__PURE__ */ u3("nav", { className: c3.nav, children: tabs2.map((t4) => /* @__PURE__ */ u3("button", { onClick: () => setTab(t4.id), className: navCls(tab === t4.id), children: t4.title }, t4.id)) }),
            dirty && /* @__PURE__ */ u3("div", { className: c3.actions, children: [
              /* @__PURE__ */ u3("button", { className: c3.btnDanger, onClick: onCancel, children: "取消" }),
              /* @__PURE__ */ u3("button", { className: c3.btnSaveDirty, onClick: onSave, children: "保存" })
            ] })
          ] }),
          /* @__PURE__ */ u3("div", { className: c3.content, children: /* @__PURE__ */ u3(Comp, { ...props(tab) }) })
        ] });
      }, "ConfigModalApp");
    }
  });

  // src/core/download/ImageProcessor.ts
  var _ImageProcessor = class _ImageProcessor {
    constructor(config = {}) {
      this.resizeMap = {
        "2k_max": 2048,
        "1k_max": 1024,
        "960_max": 960,
        "640_max": 640,
        "512_max": 512
      };
      this.config = {
        image_convert_codecs: "default",
        image_resize_codecs: "default",
        image_quality: 80,
        ...config
      };
    }
    /**
     * 根据配置判断是否需要压缩转码
     */
    is_need_convert(width, height) {
      const { image_convert_codecs, image_resize_codecs } = this.config;
      const need_format = image_convert_codecs !== "default";
      const resize_target = this.resizeMap[image_resize_codecs] ?? Infinity;
      const need_resize = width > resize_target || height > resize_target;
      return need_format || need_resize;
    }
    /**
     * 主入口
     */
    async process(file) {
      const bitmap = await createImageBitmap(file);
      let { width, height } = bitmap;
      if (!this.is_need_convert(width, height)) {
        return { blob: file };
      }
      ;
      ({ width, height } = this._resize(width, height));
      const canvas = this._createCanvas(width, height);
      const ctx = canvas.getContext("2d");
      const outputType = this._getOutputType(file.type);
      if (outputType === "image/jpeg") {
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(bitmap, 0, 0, width, height);
      const blob = await this._toBlob(canvas, outputType);
      return { blob, outputType };
    }
    /**
     * resize 逻辑
     * @private
     */
    _resize(width, height) {
      const mode = this.config.image_resize_codecs;
      const maxEdge = this.resizeMap[mode];
      if (!maxEdge) return { width, height };
      const scale = Math.min(1, maxEdge / Math.max(width, height));
      return {
        width: Math.round(width * scale),
        height: Math.round(height * scale)
      };
    }
    /**
     * canvas 创建（兼容 fallback）
     * @private
     */
    _createCanvas(width, height) {
      if (typeof OffscreenCanvas !== "undefined") {
        return new OffscreenCanvas(width, height);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      return canvas;
    }
    /**
     * 输出格式决策
     * @private
     */
    _getOutputType(inputType) {
      const codec = this.config.image_convert_codecs;
      if (codec === "png") return "image/png";
      if (codec === "jpg") return "image/jpeg";
      if (codec === "webp") return "image/webp";
      if (inputType === "image/png") return "image/png";
      if (inputType === "image/webp") return "image/webp";
      return "image/jpeg";
    }
    /**
     * 质量归一化
     * @private
     */
    _normalizeQuality() {
      const q3 = this.config.image_quality;
      if (!q3) return 0.8;
      return Math.min(1, Math.max(0.1, q3 / 100));
    }
    /**
     * toBlob 封装（兼容 HTMLCanvas）
     * @private
     */
    _toBlob(canvas, type) {
      const quality = this._normalizeQuality();
      if (canvas.convertToBlob) {
        return canvas.convertToBlob({ type, quality });
      }
      return new Promise((resolve) => {
        ;
        canvas.toBlob((b) => resolve(b), type, quality);
      });
    }
  };
  __name(_ImageProcessor, "ImageProcessor");
  var ImageProcessor = _ImageProcessor;

  // src/core/download/Downloader.ts
  init_Config();
  init_string();
  function parseMimeType(contentType) {
    return contentType.split(";")[0]?.trim().toLowerCase() ?? "";
  }
  __name(parseMimeType, "parseMimeType");
  function sanitizeFileExtension(ext) {
    return ext.match(/[a-z0-9]+/i)?.[0].toLowerCase() ?? "";
  }
  __name(sanitizeFileExtension, "sanitizeFileExtension");
  function formatBytesDl(n) {
    const v = Number(n || 0);
    if (v >= 1073741824) return (v / 1073741824).toFixed(2) + "GB";
    if (v >= 1048576) return (v / 1048576).toFixed(2) + "MB";
    if (v >= 1024) return (v / 1024).toFixed(0) + "KB";
    return Math.max(0, Math.round(v)) + "B";
  }
  __name(formatBytesDl, "formatBytesDl");
  function formatSpeedDl(bps) {
    const v = Number(bps || 0);
    if (v <= 0) return "";
    if (v >= 1048576) return (v / 1048576).toFixed(2) + " MB/s";
    if (v >= 1024) return (v / 1024).toFixed(0) + " KB/s";
    return Math.round(v) + " B/s";
  }
  __name(formatSpeedDl, "formatSpeedDl");
  function formatEtaDl(seconds) {
    const s = Math.max(0, Math.round(Number(seconds || 0)));
    if (s < 1) return "即将完成";
    if (s < 60) return "剩余约 " + s + "秒";
    const m = Math.floor(s / 60);
    return "剩余约 " + m + "分" + (s % 60 ? (s % 60) + "秒" : "");
  }
  __name(formatEtaDl, "formatEtaDl");
  /**
   * 醒目的悬浮下载进度面板（顶部悬浮卡片，避开右下角大按钮）
   * 显示大号百分比、粗渐变进度条、实时速度、已下载/总大小、剩余时间与取消按钮。
   */
  function createDownloadProgressPanel() {
    let rootEl = null;
    let dotEl = null;
    let titleEl = null;
    let pctEl = null;
    let closeBtn = null;
    let trackEl = null;
    let fillEl = null;
    let sizeEl = null;
    let speedEl = null;
    let etaEl = null;
    let subEl = null;
    let cancelBtn = null;
    let hideTimer = null;
    let lastRenderTs = 0;
    let renderTimer = null;
    let onCancelFn = null;
    const samples = [];
    const state = {
      active: false,
      phase: "idle",
      title: "正在准备下载",
      percent: 0,
      loaded: 0,
      total: 0,
      speedBps: 0,
      indeterminate: true,
      threads: 0,
      chunksDone: 0,
      chunksTotal: 0,
      message: ""
    };
    const clearTimers = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      if (renderTimer) {
        clearTimeout(renderTimer);
        renderTimer = null;
      }
    };
    const scheduleHide = (ms) => {
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        hideTimer = null;
        hide();
      }, ms);
    };
    const pushSample = (loaded) => {
      const now = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
      samples.push({ t: now, bytes: loaded });
      while (samples.length > 2 && now - samples[0].t > 3500) samples.shift();
      if (samples.length >= 2) {
        const oldest = samples[0];
        const dt = (now - oldest.t) / 1e3;
        if (dt >= 0.2) {
          const db = loaded - oldest.bytes;
          state.speedBps = db > 0 ? db / dt : 0;
        }
      }
    };
    const computePercent = () => {
      if (state.total > 0) {
        const raw = state.loaded / state.total * 100;
        // 下载进行中最多显示到 99.9%（向下取整即 99%），只有真正保存成功才显示 100%
        state.percent = state.active ? Math.max(0, Math.min(99.9, raw)) : Math.max(0, Math.min(100, raw));
      } else if (!state.active && state.phase === "success") {
        state.percent = 100;
      }
    };
    const ensureDom = () => {
      if (typeof document === "undefined" || !document.body) return false;
      if (!rootEl) {
        if (!document.getElementById("dy-dl-progress-anim-style")) {
          const st = document.createElement("style");
          st.id = "dy-dl-progress-anim-style";
          st.textContent = "@keyframes dyDlIndet{0%{transform:translateX(-110%)}100%{transform:translateX(310%)}}@keyframes dyDlPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.8)}}";
          (document.head || document.documentElement).appendChild(st);
        }
        rootEl = document.createElement("div");
        rootEl.id = "dy-dl-download-progress";
        Object.assign(rootEl.style, {
          position: "fixed",
          top: "56px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100vw - 28px)",
          maxWidth: "440px",
          zIndex: "2147483646",
          background: "rgba(18, 18, 24, 0.95)",
          backdropFilter: "blur(10px)",
          webkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: "16px",
          padding: "13px 15px 11px",
          boxShadow: "0 10px 34px rgba(0,0,0,0.5)",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif",
          boxSizing: "border-box",
          display: "none",
          pointerEvents: "auto",
          userSelect: "none"
        });
        const header = document.createElement("div");
        Object.assign(header.style, { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" });
        const leftBox = document.createElement("div");
        Object.assign(leftBox.style, { display: "flex", alignItems: "center", gap: "8px", minWidth: "0", flex: "1" });
        dotEl = document.createElement("span");
        Object.assign(dotEl.style, { width: "10px", height: "10px", borderRadius: "50%", background: "#fe2c55", flexShrink: "0", display: "inline-block" });
        titleEl = document.createElement("span");
        Object.assign(titleEl.style, { fontSize: "15px", fontWeight: "700", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" });
        leftBox.appendChild(dotEl);
        leftBox.appendChild(titleEl);
        const rightBox = document.createElement("div");
        Object.assign(rightBox.style, { display: "flex", alignItems: "center", gap: "8px", flexShrink: "0" });
        pctEl = document.createElement("span");
        Object.assign(pctEl.style, { fontSize: "25px", fontWeight: "800", color: "#25f4ee", minWidth: "58px", textAlign: "right", lineHeight: "1" });
        closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "×";
        Object.assign(closeBtn.style, { border: "0", background: "rgba(255,255,255,0.12)", color: "#fff", width: "24px", height: "24px", borderRadius: "50%", fontSize: "16px", lineHeight: "22px", padding: "0", cursor: "pointer" });
        closeBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (state.active && onCancelFn) onCancelFn();
          hide();
        });
        rightBox.appendChild(pctEl);
        rightBox.appendChild(closeBtn);
        header.appendChild(leftBox);
        header.appendChild(rightBox);
        trackEl = document.createElement("div");
        Object.assign(trackEl.style, { height: "12px", background: "rgba(255,255,255,0.14)", borderRadius: "999px", overflow: "hidden", margin: "11px 0 9px", position: "relative" });
        fillEl = document.createElement("div");
        Object.assign(fillEl.style, { height: "100%", width: "0%", background: "linear-gradient(90deg, #fe2c55, #ff5e3a)", borderRadius: "999px", transition: "width 0.16s ease-out", position: "relative" });
        trackEl.appendChild(fillEl);
        const stats = document.createElement("div");
        Object.assign(stats.style, { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px", fontSize: "12.5px", color: "rgba(255,255,255,0.88)" });
        sizeEl = document.createElement("span");
        speedEl = document.createElement("span");
        Object.assign(speedEl.style, { color: "#25f4ee", fontWeight: "700" });
        etaEl = document.createElement("span");
        Object.assign(etaEl.style, { color: "rgba(255,255,255,0.75)" });
        stats.appendChild(sizeEl);
        stats.appendChild(speedEl);
        stats.appendChild(etaEl);
        const footer = document.createElement("div");
        Object.assign(footer.style, { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px", gap: "8px" });
        subEl = document.createElement("span");
        Object.assign(subEl.style, { fontSize: "11.5px", color: "rgba(255,255,255,0.58)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" });
        cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.textContent = "取消下载";
        Object.assign(cancelBtn.style, { border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "#fff", borderRadius: "999px", padding: "4px 12px", fontSize: "12px", cursor: "pointer", flexShrink: "0" });
        cancelBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (onCancelFn) {
            cancelBtn.disabled = true;
            cancelBtn.textContent = "取消中…";
            onCancelFn();
          }
        });
        footer.appendChild(subEl);
        footer.appendChild(cancelBtn);
        rootEl.appendChild(header);
        rootEl.appendChild(trackEl);
        rootEl.appendChild(stats);
        rootEl.appendChild(footer);
      }
      const parent = document.fullscreenElement || document.body;
      if (rootEl.parentNode !== parent) {
        try {
          parent.appendChild(rootEl);
        } catch {
          document.body.appendChild(rootEl);
        }
      }
      if (typeof window !== "undefined" && !rootEl.__fsBound) {
        rootEl.__fsBound = true;
        document.addEventListener("fullscreenchange", () => {
          if (rootEl && rootEl.style.display !== "none") ensureDom();
        });
      }
      return true;
    };
    const renderNow = () => {
      if (typeof document === "undefined") return;
      if (!ensureDom()) return;
      if (hideTimer && state.active) clearTimeout(hideTimer);
      lastRenderTs = Date.now();
      computePercent();
      // 若已下载字节明显超过预估总大小（总量估算失真/重试叠加），自动切回不定进度，绝不假报 100%
      const overshoot = state.active && state.total > 0 && state.loaded > state.total * 1.02;
      const showIndet = state.indeterminate || overshoot;
      rootEl.style.display = "block";
      const isCancelledPhase = state.phase === "cancelled";
      const isEndPhase = state.phase === "success" || state.phase === "error" || isCancelledPhase;
      rootEl.style.borderColor = state.phase === "error" ? "rgba(254,44,85,0.7)" : isCancelledPhase ? "rgba(255,169,64,0.6)" : state.phase === "success" ? "rgba(37,244,238,0.6)" : "rgba(255,255,255,0.16)";
      titleEl.textContent = state.title || "正在下载";
      titleEl.title = state.message || state.title || "";
      dotEl.style.background = state.phase === "error" ? "#ff4d4f" : isCancelledPhase ? "#ffa940" : state.phase === "success" ? "#25f4ee" : "#fe2c55";
      dotEl.style.animation = state.active ? "dyDlPulse 1.2s infinite ease-in-out" : "none";
      pctEl.textContent = state.phase === "error" ? "失败" : isCancelledPhase ? "已取消" : state.phase === "success" ? "100%" : showIndet ? "--%" : Math.floor(state.percent) + "%";
      pctEl.style.fontSize = isCancelledPhase ? "20px" : "25px";
      pctEl.style.color = state.phase === "error" ? "#ff4d4f" : isCancelledPhase ? "#ffa940" : "#25f4ee";
      if (showIndet && !isEndPhase) {
        fillEl.style.width = "36%";
        fillEl.style.transition = "none";
        fillEl.style.animation = "dyDlIndet 1.25s infinite linear";
      } else {
        fillEl.style.animation = "none";
        fillEl.style.transition = "width 0.16s ease-out";
        fillEl.style.width = (state.phase === "error" ? Math.max(4, state.percent) : state.phase === "success" ? 100 : state.percent) + "%";
      }
      fillEl.style.background = state.phase === "error" ? "#ff4d4f" : isCancelledPhase ? "#ffa940" : state.phase === "success" ? "linear-gradient(90deg,#25f4ee,#00b4d8)" : "linear-gradient(90deg, #fe2c55, #ff5e3a)";
      if (isEndPhase) {
        sizeEl.textContent = state.message || (state.phase === "success" ? "下载完成" : isCancelledPhase ? "已取消下载" : "下载失败");
        sizeEl.style.color = state.phase === "success" ? "#25f4ee" : isCancelledPhase ? "#ffa940" : "#ff7875";
        sizeEl.style.fontWeight = "700";
        speedEl.textContent = "";
        etaEl.textContent = state.total > 0 && state.phase === "success" ? formatBytesDl(state.total) : "";
        subEl.textContent = state.phase === "success" ? "文件已保存到浏览器下载目录" : "可点击 × 关闭此提示";
        subEl.style.color = "rgba(255,255,255,0.6)";
      } else {
        sizeEl.style.color = "rgba(255,255,255,0.88)";
        sizeEl.style.fontWeight = "400";
        sizeEl.textContent = state.total > 0 && !showIndet ? formatBytesDl(state.loaded) + " / " + formatBytesDl(state.total) : "已下载 " + formatBytesDl(state.loaded);
        const sp = formatSpeedDl(state.speedBps);
        speedEl.textContent = sp ? "⚡ " + sp : "⚡ 测速中…";
        etaEl.textContent = !showIndet && state.total > 0 ? (state.speedBps > 32768 && state.loaded < state.total ? formatEtaDl((state.total - state.loaded) / state.speedBps) : "") : "计算中";
        const parts = [];
        if (state.threads > 1 && state.phase === "download") parts.push("⚡ " + state.threads + " 线程并发");
        if (state.chunksTotal > 0) parts.push("已完成分片 " + state.chunksDone + "/" + state.chunksTotal);
        subEl.textContent = parts.length ? parts.join(" · ") : "正在连接下载线路…";
      }
      cancelBtn.style.display = state.active ? "inline-block" : "none";
      if (state.active) {
        cancelBtn.disabled = false;
        cancelBtn.textContent = "取消下载";
      }
    };
    const scheduleRender = (force = false) => {
      if (force) {
        if (renderTimer) {
          clearTimeout(renderTimer);
          renderTimer = null;
        }
        renderNow();
        return;
      }
      const elapsed = Date.now() - lastRenderTs;
      if (elapsed >= 110) {
        renderNow();
      } else if (!renderTimer) {
        renderTimer = setTimeout(() => {
          renderTimer = null;
          renderNow();
        }, Math.max(20, 110 - elapsed));
      }
    };
    const hide = () => {
      clearTimers();
      state.active = false;
      state.phase = "idle";
      onCancelFn = null;
      if (rootEl) rootEl.style.display = "none";
    };
    const start = (info = {}) => {
      clearTimers();
      samples.length = 0;
      state.active = true;
      state.phase = info.phase || "prepare";
      state.title = info.title || info.label || "正在准备下载";
      state.loaded = Number(info.loaded || 0);
      state.total = Number(info.total || 0);
      state.speedBps = 0;
      state.indeterminate = info.indeterminate !== undefined ? !!info.indeterminate : state.total <= 0;
      state.threads = Number(info.threads || 0);
      state.chunksDone = 0;
      state.chunksTotal = Number(info.chunksTotal || 0);
      state.message = "";
      state.percent = 0;
      onCancelFn = typeof info.onCancel === "function" ? info.onCancel : null;
      pushSample(state.loaded);
      scheduleRender(true);
    };
    const setStage = (text, opts = {}) => {
      if (!state.active) {
        start({ title: text, indeterminate: opts.indeterminate !== false, onCancel: opts.onCancel || null });
        return;
      }
      state.title = text || state.title;
      if (opts.indeterminate !== undefined) state.indeterminate = !!opts.indeterminate;
      if (opts.threads !== undefined) state.threads = Number(opts.threads || 0);
      scheduleRender(opts.force !== false);
    };
    const update = (info = {}) => {
      if (!state.active) return;
      if (info.title !== undefined) state.title = info.title;
      if (info.loaded !== undefined) state.loaded = Number(info.loaded || 0);
      if (info.total !== undefined) state.total = Number(info.total || 0);
      if (info.indeterminate !== undefined) state.indeterminate = !!info.indeterminate;
      if (info.threads !== undefined) state.threads = Number(info.threads || 0);
      if (info.chunksDone !== undefined) state.chunksDone = Number(info.chunksDone || 0);
      if (info.chunksTotal !== undefined) state.chunksTotal = Number(info.chunksTotal || 0);
      if (state.phase === "prepare" && state.loaded > 0) state.phase = "download";
      if (state.threads > 1 && state.phase === "prepare" && info.indeterminate === false) state.phase = "download";
      pushSample(state.loaded);
      scheduleRender(false);
    };
    const finishView = (phase, msg, autoHideMs) => {
      if (renderTimer) {
        clearTimeout(renderTimer);
        renderTimer = null;
      }
      state.active = false;
      state.phase = phase;
      state.message = msg || (phase === "success" ? "下载完成" : phase === "cancelled" ? "已取消下载" : "下载失败");
      if (phase === "cancelled") {
        state.title = (state.title || "已取消下载").replace(/正在取消下载…?$/, "已取消下载");
        state.indeterminate = false;
      }
      if (phase === "success") {
        state.indeterminate = false;
        state.percent = 100;
        if (state.total > 0) state.loaded = state.total;
      }
      onCancelFn = null;
      scheduleRender(true);
      if (autoHideMs > 0) scheduleHide(autoHideMs);
    };
    return {
      start,
      setStage,
      update,
      success: (msg) => finishView("success", msg, 5200),
      fail: (msg) => finishView("error", msg, 12e3),
      cancel: (msg) => finishView("cancelled", msg || "已取消下载", 3500),
      hide,
      snapshot: () => ({ ...state, indeterminate: !!(state.indeterminate || (state.active && state.total > 0 && state.loaded > state.total * 1.02)) })
    };
  }
  __name(createDownloadProgressPanel, "createDownloadProgressPanel");
  var _Downloader = class _Downloader {
    constructor() {
      this.progressPanel = null;
    }
    _get_progress_panel() {
      if (!this.progressPanel && typeof document !== "undefined") {
        this.progressPanel = createDownloadProgressPanel();
      }
      return this.progressPanel;
    }
    /** 供右下角 Via 大按钮等外部组件读取实时进度快照 */
    get_progress_snapshot() {
      return this.progressPanel ? this.progressPanel.snapshot() : { active: false, phase: "idle", percent: 0 };
    }
    /** 在正式下载开始前立即显示阶段提示（例如解析母版地址） */
    set_stage(text) {
      const panel = this._get_progress_panel();
      if (panel) panel.setStage(text, { indeterminate: true });
    }
    /** 取消当前正在进行的下载任务（与进度面板“取消下载”按钮同一逻辑） */
    cancel_active_download() {
      if (this._activeTaskReporter) {
        try {
          this._activeTaskReporter.cancel();
          return true;
        } catch {
        }
      }
      return false;
    }
    _get_threads() {
      try {
        const n = Number(Config.global.features.download_threads);
        if (!Number.isFinite(n)) return 8;
        return Math.max(1, Math.min(16, Math.round(n)));
      } catch {
        return 8;
      }
    }
    _get_gm() {
      try {
        if (typeof GM_xmlhttpRequest === "function") return GM_xmlhttpRequest;
        if (typeof GM !== "undefined" && typeof GM.xmlHttpRequest === "function") return GM.xmlHttpRequest.bind(GM);
      } catch {
      }
      return null;
    }
    _make_abort_error() {
      const e = new Error("已取消下载");
      e.name = "AbortError";
      e.cancelled = true;
      return e;
    }
    _gm_header(rawHeaders, name) {
      if (!rawHeaders) return "";
      const re = new RegExp("(?:^|\\r?\\n)" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ":\\s*([^\\r\\n]+)", "i");
      const m = String(rawHeaders).match(re);
      return m ? m[1].trim() : "";
    }
    /**
     * 获取请求头
     */
    async get_headers(url) {
      try {
        const response = await fetch(url, { method: "HEAD" });
        if (!response.ok) return new Headers();
        return response.headers;
      } catch {
        return new Headers();
      }
    }
    /**
     * 根据请求头猜测完整文件名
     */
    async prepare_filename(dl_url, filename_input = "", options = {}) {
      let url = dl_url;
      if (url.startsWith("//")) {
        url = window.location.protocol + url;
      }
      const headers = options.mediaType === "video" ? new Headers() : await this.get_headers(url);
      const content_disposition = headers.get("content-disposition") || "";
      const content_type = headers.get("content-type") || "";
      const content_length = headers.get("content-length") || "";
      const imagex_fmt = headers.get("Imagex-Fmt") || "";
      const mimeType = parseMimeType(content_type);
      const imagexFmt = imagex_fmt.toLowerCase();
      const isWebP = imagexFmt.includes("webp") || url.toLowerCase().includes(".webp") || mimeType.includes("webp");
      const isImage = options.mediaType === "image" || options.mediaType !== "video" && (!!imagex_fmt || mimeType.startsWith("image/") || isWebP);
      const isVideo = options.mediaType === "video" || mimeType.startsWith("video/");
      let fileExtGuess = mimeType.split("/")[1]?.toLowerCase();
      if (isWebP) fileExtGuess = "webp";
      else if (imagexFmt.includes("png")) fileExtGuess = "png";
      else if (imagexFmt.includes("jpeg") || imagexFmt.includes("jpg")) fileExtGuess = "jpg";
      if (!fileExtGuess && isImage) fileExtGuess = "jpg";
      else if (!fileExtGuess) fileExtGuess = "bin";
      let determinedFileExt = sanitizeFileExtension(fileExtGuess);
      if (options.mediaType === "video") {
        determinedFileExt = "mp4";
      } else if (content_disposition) {
        const m3 = content_disposition.match(/filename="(.+)"$/i);
        if (m3) {
          const fe = sanitizeFileExtension(m3[1].split(".").pop() ?? "");
          if (fe) determinedFileExt = fe;
        }
      }
      let filename = normalizeFilename(filename_input || new URL(url).pathname.split("/").pop() || "download");
      if (filename.endsWith(".image")) filename = filename.slice(0, -".image".length);
      filename = normalizeFilename(filename);
      let filename_base = normalizeBasename(filename.replace(/\.[^/.]+$/, ""));
      const re = new RegExp("\\." + determinedFileExt + "$", "i");
      if (!re.test(filename)) filename = normalizeFilename(filename_base + "." + determinedFileExt);
      filename = normalizeFilename(filename);
      filename_base = normalizeBasename(filename.replace(/\.[^/.]+$/, ""));
      return { filename, ext: determinedFileExt, isImage, isVideo, isWebP, headers, content_length, content_type, filename_base };
    }
    /**
     * 通过 GM_xmlhttpRequest 请求（自动跨域），返回 Blob、状态码与响应头。
     * 支持 Range 请求头、onDelta 增量字节回调、AbortSignal 取消与超时。
     */
    async fetch_blob_via_gm(url, options = {}) {
      const gm = this._get_gm();
      if (!gm) return { ok: false, error_msg: "GM_xmlhttpRequest 不可用" };
      if (options.signal && options.signal.aborted) return { ok: false, cancelled: true, error_msg: "已取消下载" };
      return new Promise((resolve) => {
        let done = false;
        let handle = null;
        let lastLoaded = 0;
        const outerSignal = options.signal || null;
        const onAbort = () => {
          try {
            if (handle && typeof handle.abort === "function") handle.abort();
          } catch {
          }
          finish({ ok: false, cancelled: true, error_msg: "已取消下载" });
        };
        const finish = (r3) => {
          if (done) return;
          done = true;
          if (outerSignal) outerSignal.removeEventListener("abort", onAbort);
          resolve(r3);
        };
        // 仅取响应头模式：拿到 HTTP 状态与响应头后立即中止正文下载（用于绕开浏览器 CORS 对 Content-Range 的隐藏）
        const tryHeaderOnly = (res) => {
          if (!options.abortAfterHeaders || done || !res) return false;
          const readyState = Number(res.readyState || 0);
          if (readyState > 0 && readyState < 2) return false;
          const status = Number(res.status || 0);
          const rawHeaders = res.responseHeaders || "";
          const hasGetter = typeof res.getResponseHeader === "function";
          if (!status || (!rawHeaders && !hasGetter)) return false;
          const getH = (name) => {
            const v = rawHeaders ? this._gm_header(rawHeaders, name) : "";
            if (v) return v;
            if (hasGetter) {
              try {
                return res.getResponseHeader(name) || "";
              } catch {
              }
            }
            return "";
          };
          const clHeader = getH("content-length");
          finish({
            ok: status >= 200 && status < 300,
            headersOnly: true,
            status,
            size: 0,
            contentType: getH("content-type"),
            contentRange: getH("content-range"),
            contentLength: Number(clHeader || 0) || 0,
            finalUrl: res.finalUrl || url,
            viaGm: true,
            error_msg: status >= 200 && status < 300 ? "" : "HTTP " + status
          });
          try {
            if (handle && typeof handle.abort === "function") handle.abort();
          } catch {
          }
          return true;
        };
        if (outerSignal) outerSignal.addEventListener("abort", onAbort, { once: true });
        try {
          handle = gm({
            method: options.method || "GET",
            url,
            responseType: "arraybuffer",
            timeout: options.timeout || 18e4,
            headers: options.headers || {},
            onreadystatechange: (res) => {
              tryHeaderOnly(res);
            },
            onprogress: (ev) => {
              if (done || !options.onDelta) return;
              const l = Number(ev && ev.loaded || 0);
              if (l > lastLoaded) {
                const d = l - lastLoaded;
                lastLoaded = l;
                options.onDelta(d);
              }
            },
            onload: async (res) => {
              try {
                if (done) return;
                if (!res || res.status < 200 || res.status >= 300) {
                  finish({ ok: false, status: res ? res.status : 0, error_msg: "HTTP " + (res ? res.status : 0) });
                  return;
                }
                const raw = res.response;
                const rawHeaders = res.responseHeaders || "";
                const ct = this._gm_header(rawHeaders, "content-type") || "";
                const clHeader = Number(this._gm_header(rawHeaders, "content-length") || 0) || 0;
                if (typeof options.onMeta === "function") {
                  try {
                    options.onMeta({
                      status: res.status,
                      contentType: ct,
                      contentRange: this._gm_header(rawHeaders, "content-range") || "",
                      total: clHeader,
                      finalUrl: res.finalUrl || url
                    });
                  } catch {
                  }
                }
                let blob = null;
                if (typeof Blob !== "undefined" && raw instanceof Blob) blob = ct ? new Blob([raw], { type: ct }) : raw;
                else if (raw && typeof raw.byteLength === "number") blob = new Blob([raw], { type: ct });
                else if (typeof raw === "string") blob = new Blob([raw], { type: ct });
                if (!blob || !blob.size) {
                  finish({ ok: false, status: res.status, error_msg: "GM 返回空内容" });
                  return;
                }
                if (options.onDelta && blob.size > lastLoaded) {
                  options.onDelta(blob.size - lastLoaded);
                  lastLoaded = blob.size;
                }
                if (options.responseType === "text" || options.rawText) {
                  let txt = "";
                  if (typeof res.responseText === "string" && res.responseText) txt = res.responseText;
                  else if (typeof raw === "string") txt = raw;
                  else txt = await blob.text();
                  finish({ ok: !!txt, text: txt, status: res.status, error_msg: txt ? "" : "GM 文本为空" });
                  return;
                }
                finish({
                  ok: true,
                  blob,
                  size: blob.size,
                  status: res.status,
                  contentType: blob.type || ct,
                  contentRange: this._gm_header(rawHeaders, "content-range"),
                  contentLength: clHeader || blob.size,
                  finalUrl: res.finalUrl || url
                });
              } catch (e3) {
                finish({ ok: false, error_msg: String(e3?.message || e3) });
              }
            },
            onerror: () => finish({ ok: false, error_msg: "GM 请求网络错误" }),
            ontimeout: () => finish({ ok: false, isTimeout: true, error_msg: "GM 请求超时" }),
            onabort: () => finish({ ok: false, cancelled: !!(outerSignal && outerSignal.aborted), error_msg: "GM 请求已中止" })
          });
          // 防御同步回调场景：若请求在 gm() 返回句柄前就已完成头部阶段，确保底层请求也被中止
          if (done && options.abortAfterHeaders && handle && typeof handle.abort === "function") {
            try {
              handle.abort();
            } catch {
            }
          }
        } catch (e3) {
          finish({ ok: false, error_msg: String(e3?.message || e3) });
        }
      });
    }
    /**
     * 原生 fetch 流式读取为 Blob（逐块回调增量字节，支持停滞超时、整体取消）。
     * 注意：绝不中途 cancel 流，超时/出错通过 AbortController 中止；正常读完才关闭。
     */
    async _native_stream_blob(url, options = {}) {
      const outerSignal = options.signal || null;
      if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
      const headers = Object.assign({}, options.headers || {});
      const localCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      let timedOut = false;
      let onOuterAbort = null;
      if (outerSignal && localCtrl) {
        onOuterAbort = () => {
          try {
            localCtrl.abort();
          } catch {
          }
        };
        outerSignal.addEventListener("abort", onOuterAbort, { once: true });
      }
      let timer = null;
      const armTimer = (ms) => {
        if (!localCtrl || !ms) return;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          timedOut = true;
          try {
            localCtrl.abort();
          } catch {
          }
        }, ms);
      };
      try {
        armTimer(options.headerTimeout || 15e3);
        const resp = await fetch(url, {
          method: "GET",
          headers,
          credentials: "omit",
          signal: localCtrl ? localCtrl.signal : undefined
        });
        if (!resp.ok) {
          try {
            await resp.text();
          } catch {
          }
          const err = new Error("HTTP " + resp.status);
          err.status = resp.status;
          throw err;
        }
        const ct = resp.headers.get("content-type") || "";
        const cr = resp.headers.get("content-range") || "";
        const cl = Number(resp.headers.get("content-length") || 0) || 0;
        if (options.onMeta) options.onMeta({ status: resp.status, contentType: ct, contentRange: cr, total: cl, finalUrl: resp.url || url });
        const parts = [];
        let received = 0;
        if (resp.body && typeof resp.body.getReader === "function") {
          const reader = resp.body.getReader();
          armTimer(options.stallTimeout || 2e4);
          while (true) {
            if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength) {
              parts.push(value);
              received += value.byteLength;
              if (options.onDelta) options.onDelta(value.byteLength);
              armTimer(options.stallTimeout || 2e4);
            }
          }
        } else {
          armTimer(options.stallTimeout || 2e4);
          const ab = await resp.arrayBuffer();
          received = ab.byteLength;
          parts.push(new Uint8Array(ab));
          if (options.onDelta) options.onDelta(received);
        }
        if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
        const blob = new Blob(parts, { type: ct || "application/octet-stream" });
        return {
          ok: true,
          viaGm: false,
          blob,
          size: blob.size,
          status: resp.status,
          contentType: ct,
          contentRange: cr,
          contentLength: cl,
          finalUrl: resp.url || url
        };
      } catch (e3) {
        // 异常/超时退出时立即中止底层连接，避免旧连接仍在后台偷跑流量与重试/GM 抢占带宽
        try {
          if (localCtrl) localCtrl.abort();
        } catch {
        }
        if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
        if (e3 && typeof e3 === "object" && !e3.status && timedOut) {
          e3.isTimeout = true;
          e3.error_msg = "下载连接超时";
        }
        throw e3;
      } finally {
        if (timer) clearTimeout(timer);
        if (outerSignal && onOuterAbort) outerSignal.removeEventListener("abort", onOuterAbort);
      }
    }
    /**
     * 统一下载一段字节（可带 Range），原生 fetch 失败（如跨域 CORS）时自动回退 GM_xmlhttpRequest。
     * 返回 { ok, blob, size, status, contentType, contentRange, finalUrl, viaGm }，失败抛带 status 的 Error。
     */
    async _fetch_bytes_stream(url, options = {}) {
      const outerSignal = options.signal || null;
      if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
      const headers = Object.assign({}, options.headers || {});
      if (typeof options.start === "number" && options.end !== undefined) {
        headers["Range"] = "bytes=" + options.start + "-" + options.end;
      }
      let nativeErr = null;
      let nativeReported = 0;
      const trackNativeDelta = (d) => {
        nativeReported += d;
        if (options.onDelta) options.onDelta(d);
      };
      if (options.preferGm !== true && typeof fetch === "function") {
        try {
          const res = await this._native_stream_blob(url, {
            headers,
            signal: outerSignal,
            headerTimeout: options.headerTimeout || 15e3,
            stallTimeout: options.stallTimeout || 2e4,
            onDelta: trackNativeDelta,
            onMeta: options.onMeta
          });
          return res;
        } catch (e3) {
          // 外部 signal 中止（用户取消或并行任务内部止损中止）时直接抛取消，绝不再回退 GM 拉取
          if (outerSignal && outerSignal.aborted) throw this._make_abort_error();
          nativeErr = e3;
        }
      }
      // GM 回退（处理跨域无 CORS 头或原生网络异常）
      const gm = this._get_gm();
      if (gm) {
        // GM 会从头重新拉取本段，先把刚才 native 已累加的进度扣回，防止进度条虚增/翻倍
        if (nativeReported > 0 && options.onDelta) {
          try {
            options.onDelta(-nativeReported);
          } catch {
          }
        }
        nativeReported = 0;
        const gmRes = await this.fetch_blob_via_gm(url, {
          method: "GET",
          headers,
          signal: outerSignal,
          timeout: options.gmTimeout || 6e4,
          onMeta: options.onMeta,
          onDelta: options.onDelta
        });
        if (gmRes.ok) {
          return Object.assign({ viaGm: true, contentLength: gmRes.size }, gmRes);
        }
        if (gmRes.cancelled || outerSignal && outerSignal.aborted) throw this._make_abort_error();
        const err = new Error((nativeErr ? (nativeErr.message || String(nativeErr)) + " / " : "") + (gmRes.error_msg || "GM 下载失败"));
        err.status = Number(gmRes.status || nativeErr?.status || 0) || 0;
        throw err;
      }
      const err = new Error(nativeErr ? nativeErr.message || String(nativeErr) : "下载失败且无 GM 跨域可用");
      err.status = Number(nativeErr?.status || 0) || 0;
      err.isTimeout = !!nativeErr?.isTimeout;
      throw err;
    }
    /**
     * 探测下载地址：用 Range: bytes=0-0 一次性跟随 302 拿到最终签名直链、精确文件大小与 Range 支持情况。
     * 关键边界：若返回 206 但浏览器 CORS 未暴露 Content-Range，res.contentLength 只是探测体长度（1 字节），
     * 绝不能把它当文件总大小！此时用 GM 仅取响应头（读到头即中止，不拉正文）补齐 Content-Range，保住多线程能力。
     * 若服务器忽略 Range 直接返回 200 整文件，则复用已下好的整文件（fullBlob），绝不重复下载。
     */
    async _probe_url(url, options = {}) {
      const parseCrTotal = (cr) => {
        const m = String(cr || "").match(/bytes\s+(\d+)\s*-\s*(\d+)\s*\/\s*(\d+)/i);
        return m ? Number(m[3]) : 0;
      };
      const res = await this._fetch_bytes_stream(url, {
        start: 0,
        end: 0,
        signal: options.signal || null,
        headerTimeout: options.headerTimeout || 12e3,
        stallTimeout: options.stallTimeout || 12e3,
        gmTimeout: options.gmTimeout || 15e3,
        onMeta: options.onMeta,
        onDelta: options.onDelta || (() => {})
      });
      const totalFromCr = parseCrTotal(res.contentRange);
      if (res.status === 206) {
        if (totalFromCr > 1) {
          return {
            ok: true,
            rangeSupported: true,
            totalSize: totalFromCr,
            finalUrl: res.finalUrl || url,
            contentType: res.contentType || res.blob?.type || "",
            viaGm: !!res.viaGm
          };
        }
        const directUrl = res.finalUrl || url;
        if (this._get_gm()) {
          try {
            const g = await this.fetch_blob_via_gm(directUrl, {
              method: "GET",
              headers: { Range: "bytes=0-0" },
              signal: options.signal || null,
              timeout: options.headerTimeout || 12e3,
              abortAfterHeaders: true
            });
            const gmTotal = g ? parseCrTotal(g.contentRange) : 0;
            if (g && g.ok && g.status === 206 && gmTotal > 1) {
              return {
                ok: true,
                rangeSupported: true,
                totalSize: gmTotal,
                finalUrl: directUrl,
                contentType: g.contentType || res.contentType || "",
                viaGm: false,
                probedViaGmHeaders: true
              };
            }
          } catch (e3) {
            if (options.signal && options.signal.aborted) throw this._make_abort_error();
          }
        }
        // GM 也不可用或仍无 Content-Range：按“支持分段但总大小未知”处理，交给单流从完整 GET 的 Content-Length 获取真实大小
        return {
          ok: true,
          rangeSupported: false,
          totalSize: 0,
          finalUrl: directUrl,
          contentType: res.contentType || res.blob?.type || "",
          viaGm: false
        };
      }
      if ((res.status === 200 || res.size > 1) && res.size > 1) {
        // 服务器不支持/忽略 Range，但整文件已经下到手里了，直接复用！
        return {
          ok: true,
          rangeSupported: false,
          fullBlob: res.blob,
          totalSize: res.size,
          finalUrl: res.finalUrl || url,
          contentType: res.contentType || res.blob?.type || "",
          viaGm: !!res.viaGm
        };
      }
      // 异常小响应（如 200 但只回 1 字节）：绝不把 Content-Length: 1 当成文件总大小
      return {
        ok: true,
        rangeSupported: false,
        totalSize: 0,
        finalUrl: res.finalUrl || url,
        contentType: res.contentType || res.blob?.type || "",
        viaGm: !!res.viaGm
      };
    }
    /**
     * 多线程 Range 分段并发下载（动态任务队列抢分片，快线程自动多拿分片，避免慢尾巴）。
     * 每个分片独立超时、最多重试 4 次；遇到 401/403 自动重新探测刷新签名直链；
     * 失败时中止其余在途分片并返回失败，由上层无缝回退单流下载。
     */
    async _download_parallel_ranges(params) {
      const { originalUrl, initialFinalUrl, totalSize, contentType, threads, signal: outerSignal, reporter } = params;
      let finalUrl = initialFinalUrl || originalUrl;
      const targetThreads = Math.max(2, Math.min(16, Number(threads) || 8));
      let chunkSize = Math.ceil(totalSize / (targetThreads * 3));
      chunkSize = Math.max(512 * 1024, Math.min(2 * 1024 * 1024, chunkSize));
      if (Math.ceil(totalSize / chunkSize) > 200) chunkSize = Math.ceil(totalSize / 200);
      const tasks = [];
      for (let s = 0; s < totalSize; s += chunkSize) {
        const e = Math.min(totalSize - 1, s + chunkSize - 1);
        tasks.push({ index: tasks.length, start: s, end: e, len: e - s + 1 });
      }
      if (tasks.length < 2) return { ok: false, error_msg: "分片数不足" };
      const parts = new Array(tasks.length);
      const chunkLoaded = new Array(tasks.length).fill(0);
      let nextIndex = 0;
      let completedCount = 0;
      let failedError = null;
      let fullBlobResult = null;
      let lastReportMs = 0;
      let reportTimer = null;
      let refreshPromise = null;
      let lastRefreshTs = 0;
      const parCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const workerSignal = parCtrl ? parCtrl.signal : outerSignal;
      let onOuterAbort = null;
      if (outerSignal && parCtrl) {
        onOuterAbort = () => {
          try {
            parCtrl.abort();
          } catch {
          }
        };
        if (outerSignal.aborted) onOuterAbort();
        else outerSignal.addEventListener("abort", onOuterAbort, { once: true });
      }
      const calcLoaded = () => {
        let sum = 0;
        for (let i = 0; i < chunkLoaded.length; i++) sum += chunkLoaded[i];
        return sum;
      };
      const reportNow = () => {
        if (reportTimer) {
          clearTimeout(reportTimer);
          reportTimer = null;
        }
        lastReportMs = Date.now();
        reporter?.updateBytes({
          loaded: calcLoaded(),
          total: totalSize,
          threads: targetThreads,
          chunksDone: completedCount,
          chunksTotal: tasks.length,
          labelSuffix: " · " + targetThreads + "线程"
        });
      };
      const reportThrottled = () => {
        const now = Date.now();
        if (now - lastReportMs >= 90) {
          reportNow();
        } else if (!reportTimer) {
          reportTimer = setTimeout(() => {
            reportTimer = null;
            if (!failedError && !fullBlobResult) {
              lastReportMs = Date.now();
              reporter?.updateBytes({
                loaded: calcLoaded(),
                total: totalSize,
                threads: targetThreads,
                chunksDone: completedCount,
                chunksTotal: tasks.length
              });
            }
          }, 95);
        }
      };
      const sleepAbortable = (ms) => new Promise((resolve) => {
        const done = () => {
          clearTimeout(t);
          if (outerSignal) outerSignal.removeEventListener("abort", done);
          resolve();
        };
        const t = setTimeout(done, ms);
        if (outerSignal) {
          if (outerSignal.aborted) return done();
          outerSignal.addEventListener("abort", done, { once: true });
        }
      });
      const refreshDirectUrl = async () => {
        if (refreshPromise) return refreshPromise;
        if (Date.now() - lastRefreshTs < 1200) return finalUrl;
        lastRefreshTs = Date.now();
        refreshPromise = (async () => {
          try {
            const p = await this._probe_url(originalUrl, { signal: workerSignal, onDelta: () => {}, headerTimeout: 8e3, gmTimeout: 1e4 });
            if (p && p.rangeSupported && p.finalUrl && (!p.totalSize || p.totalSize === totalSize)) {
              finalUrl = p.finalUrl;
            }
          } catch {
          }
          return finalUrl;
        })();
        try {
          await refreshPromise;
        } finally {
          refreshPromise = null;
        }
        return finalUrl;
      };
      const worker = async () => {
        while (!failedError && !fullBlobResult) {
          if (outerSignal && outerSignal.aborted) break;
          const t = tasks[nextIndex++];
          if (!t) break;
          let ok = false;
          for (let attempt = 1; attempt <= 4 && !failedError && !fullBlobResult; attempt++) {
            if ((outerSignal && outerSignal.aborted) || (workerSignal && workerSignal.aborted)) break;
            let attemptLoaded = 0;
            chunkLoaded[t.index] = 0;
            try {
              // 始终优先直连已解析的 CDN 直链（CORS * + 流式进度），失败内部自动 GM
              const res = await this._fetch_bytes_stream(finalUrl, {
                start: t.start,
                end: t.end,
                signal: workerSignal,
                headerTimeout: 1e4,
                stallTimeout: 12e3,
                gmTimeout: 45e3,
                onDelta: (d) => {
                  attemptLoaded = Math.max(0, attemptLoaded + d);
                  chunkLoaded[t.index] = attemptLoaded;
                  reportThrottled();
                }
              });
              if (res.status === 200) {
                if (res.size === totalSize) {
                  // 服务器忽略 Range 返回了完整文件，直接使用整个结果！
                  fullBlobResult = res.blob;
                  if (parCtrl) {
                    try {
                      parCtrl.abort();
                    } catch {
                    }
                  }
                  return;
                }
                throw Object.assign(new Error("服务器忽略了分段请求"), { rangeIgnored: true });
              }
              if (res.status !== 206 || res.size !== t.len) {
                const chkErr = new Error("分片校验失败 status=" + res.status + " size=" + res.size + " 期望=" + t.len);
                chkErr.status = res.status;
                throw chkErr;
              }
              parts[t.index] = res.blob;
              chunkLoaded[t.index] = t.len;
              completedCount++;
              reportNow();
              ok = true;
              break;
            } catch (e3) {
              chunkLoaded[t.index] = 0;
              if (outerSignal && outerSignal.aborted) break;
              if (workerSignal && workerSignal.aborted && (failedError || fullBlobResult)) break;
              throttledReportSafe();
              const st = Number(e3?.status || 0);
              if (st === 401 || st === 403 || st === 404 || st === 429) {
                await refreshDirectUrl();
              }
              if (attempt < 4 && !failedError && !fullBlobResult) {
                await sleepAbortable(300 * attempt);
              }
            }
          }
          if (!ok && !failedError && !fullBlobResult && !(outerSignal && outerSignal.aborted)) {
            failedError = new Error("分片下载重试多次失败");
            if (parCtrl) {
              try {
                parCtrl.abort();
              } catch {
              }
            }
          }
        }
      };
      const throttledReportSafe = () => {
        try {
          reportThrottled();
        } catch {
        }
      };
      reporter?.startParallel?.({ total: totalSize, threads: Math.min(targetThreads, tasks.length), chunksTotal: tasks.length });
      try {
        await Promise.all(Array.from({ length: Math.min(targetThreads, tasks.length) }, () => worker()));
      } finally {
        if (reportTimer) {
          clearTimeout(reportTimer);
          reportTimer = null;
        }
        if (outerSignal && onOuterAbort && parCtrl) outerSignal.removeEventListener("abort", onOuterAbort);
      }
      if (outerSignal && outerSignal.aborted) {
        return { ok: false, aborted: true, error_msg: "已取消下载", lastDirectUrl: finalUrl };
      }
      if (fullBlobResult && fullBlobResult.size === totalSize) {
        reporter?.updateBytes({ loaded: totalSize, total: totalSize, chunksDone: tasks.length, chunksTotal: tasks.length });
        return { ok: true, blob: fullBlobResult, finalUrl };
      }
      if (!failedError) {
        const blob = new Blob(parts, { type: contentType || "video/mp4" });
        if (blob.size === totalSize) {
          reporter?.updateBytes({ loaded: totalSize, total: totalSize, chunksDone: tasks.length, chunksTotal: tasks.length });
          return { ok: true, blob, finalUrl };
        }
        failedError = new Error("合并后字节数不一致: " + blob.size + "/" + totalSize);
      }
      console.warn("[dy-dl] 多线程分段下载未完整完成，回退单流:", failedError.message);
      return { ok: false, error_msg: failedError.message, lastDirectUrl: finalUrl };
    }
    /**
     * 单流流式下载（带实时进度、停滞超时、原生失败自动 GM 回退）
     */
    async _download_single_blob(url, totalHint, contentType, options = {}) {
      let loadedSoFar = 0;
      // 不信任探测阶段传来的过小提示（例如把 1 字节探测体长度误当总大小）；真实 GET 的 Content-Length 一到立即覆盖
      let knownTotal = Number(totalHint || 0) >= 1024 ? Number(totalHint) : 0;
      const reportProgress = () => {
        options.reporter?.updateBytes({
          loaded: loadedSoFar,
          total: knownTotal > 0 ? knownTotal : 0,
          indeterminate: knownTotal <= 0,
          threads: 1,
          chunksDone: 0,
          chunksTotal: 0
        });
      };
      try {
        const res = await this._fetch_bytes_stream(url, {
          signal: options.signal || null,
          headerTimeout: options.headerTimeout || 2e4,
          stallTimeout: options.stallTimeout || 25e3,
          gmTimeout: 18e4,
          onMeta: (m) => {
            // Content-Length 是 CORS 安全响应头，完整 GET 的 m.total 就是真实文件大小，必须优先于 totalHint
            const crMatch = String(m.contentRange || "").match(/\/\s*(\d+)/);
            if (m.status === 206 && crMatch && Number(crMatch[1]) > 0) knownTotal = Number(crMatch[1]);
            else if (m.total > 0) knownTotal = m.total;
            reportProgress();
            options.onContentType && options.onContentType(m.contentType);
          },
          onDelta: (d) => {
            loadedSoFar = Math.max(0, loadedSoFar + d);
            reportProgress();
          }
        });
        knownTotal = res.size || knownTotal;
        reportProgress();
        return { ok: true, blob: res.blob, contentType: res.contentType || contentType || res.blob.type || "" };
      } catch (e3) {
        if (e3?.cancelled || options.signal && options.signal.aborted) {
          return { ok: false, aborted: true, error_msg: "已取消下载" };
        }
        return { ok: false, error_msg: String(e3?.message || e3 || "下载失败") };
      }
    }
    async inspect_video_blob(blob) {
      if (!blob || typeof blob.size !== "number" || blob.size < 4096) {
        return { ok: false, ext: null, reason: "文件过小（非有效视频）" };
      }
      try {
        const head = new Uint8Array(await blob.slice(0, 32).arrayBuffer());
        if (head[4] === 102 && head[5] === 116 && head[6] === 121 && head[7] === 112) {
          const brand = String.fromCharCode(head[8], head[9], head[10], head[11]);
          return { ok: true, ext: brand.startsWith("qt") ? "mov" : "mp4", reason: "" };
        }
        if (head[0] === 26 && head[1] === 69 && head[2] === 223 && head[3] === 163) {
          return { ok: true, ext: null, reason: "" };
        }
        if (head[0] === 71) return { ok: true, ext: null, reason: "" };
        return { ok: false, ext: null, reason: "返回内容不是视频文件" };
      } catch (e3) {
        return { ok: true, ext: null, reason: "" };
      }
    }
    fix_video_ext(filename, videoCheck) {
      if (videoCheck && videoCheck.ext === "mov" && /\.mp4$/i.test(filename)) {
        return filename.replace(/\.mp4$/i, ".mov");
      }
      return filename;
    }
    async prepare_download_file(dl_url, filename_input = "", options = {}) {
      const meta = await this.prepare_filename(dl_url, filename_input, options);
      let url = dl_url;
      if (url.startsWith("//")) url = window.location.protocol + url;
      const signal = options.signal || null;
      const reporter = options.progressReporter || null;
      let contentTypeFallback = meta.content_type || "";
      if (options.mediaType !== "video") {
        reporter?.begin({ total: Number(meta.content_length || 0) || 0, indeterminate: !Number(meta.content_length || 0) });
        const imgRes = await this._download_single_blob(url, Number(meta.content_length || 0) || 0, contentTypeFallback, {
          signal,
          reporter,
          onContentType: (ct) => {
            if (ct) contentTypeFallback = ct;
          }
        });
        if (!imgRes.ok) {
          return { ok: false, aborted: !!imgRes.aborted, error_msg: imgRes.error_msg || "下载失败" };
        }
        return {
          blob: imgRes.blob,
          filename: meta.filename,
          filename_base: meta.filename_base,
          isImage: meta.isImage,
          isWebP: meta.isWebP,
          content_type: imgRes.contentType || contentTypeFallback,
          fileExt: meta.ext,
          ok: true
        };
      }
      // 视频：1) 1 字节 Range 探测解析 302 + 获取大小与分段能力 2) 多线程分段或单流直下
      reporter?.begin({ total: 0, indeterminate: true });
      const threads = this._get_threads();
      let probe = null;
      let directRangeRejectedBlob = null;
      try {
        probe = await this._probe_url(url, {
          signal,
          headerTimeout: 12e3,
          gmTimeout: 15e3,
          onMeta: (m) => reporter?.probeMeta?.(m),
          onDelta: (d) => reporter?.probeDelta?.(d)
        });
      } catch (e3) {
        if (signal && signal.aborted || e3?.cancelled) return { ok: false, aborted: true, error_msg: "已取消下载" };
        // 部分 CDN 边缘节点拒绝一切 Range 请求（含 bytes=0-0 探测）但允许普通整文件 GET：自动回退整文件直连而不是直接判死该地址
        const st = Number(e3?.status || 0);
        if (st === 403 || st === 405 || st === 416) {
          reporter?.stage("当前节点拒绝分段探测，尝试整文件直连…", { indeterminate: true });
          const directSingle = await this._download_single_blob(url, 0, contentTypeFallback, { signal, reporter });
          if (!directSingle.ok) return { ok: false, aborted: !!directSingle.aborted, error_msg: directSingle.error_msg || ("解析下载地址失败: HTTP " + st) };
          directRangeRejectedBlob = directSingle.blob;
        } else {
          return { ok: false, error_msg: "解析下载地址失败: " + (e3?.message || e3 || "未知错误") };
        }
      }
      if (signal && signal.aborted) return { ok: false, aborted: true, error_msg: "已取消下载" };
      const contentType = probe?.contentType || contentTypeFallback || "video/mp4";
      const sizeHint = probe && probe.totalSize >= 1024 ? probe.totalSize : 0;
      let blob = null;
      if (directRangeRejectedBlob) {
        blob = directRangeRejectedBlob;
        reporter?.updateBytes({ loaded: blob.size, total: sizeHint > 0 ? sizeHint : blob.size, indeterminate: false, threads: 1, chunksDone: 0, chunksTotal: 0 });
      } else if (probe.fullBlob) {
        blob = probe.fullBlob;
        reporter?.updateBytes({ loaded: blob.size, total: blob.size, indeterminate: false, threads: 1, chunksDone: 0, chunksTotal: 0 });
      } else if (threads > 1 && probe.rangeSupported && probe.totalSize >= 512 * 1024) {
        reporter?.stage(("多线程下载中（" + threads + "线程）"), { indeterminate: false });
        const par = await this._download_parallel_ranges({
          originalUrl: url,
          initialFinalUrl: probe.finalUrl,
          totalSize: probe.totalSize,
          contentType,
          threads,
          signal,
          reporter
        });
        if (par.ok && par.blob) {
          blob = par.blob;
        } else if (par.aborted || signal && signal.aborted) {
          return { ok: false, aborted: true, error_msg: "已取消下载" };
        } else {
          reporter?.stage("分段并发受阻，已自动切换单流下载…", { indeterminate: false });
          const single = await this._download_single_blob(par.lastDirectUrl || probe.finalUrl || url, sizeHint, contentType, { signal, reporter });
          if (!single.ok) {
            // 直链单流也失败时，回退原始调度地址再试一次
            const single2 = signal?.aborted ? { ok: false } : await this._download_single_blob(url, sizeHint, contentType, { signal, reporter });
            if (!single2.ok) return { ok: false, error_msg: single.error_msg || single2.error_msg || "下载失败" };
            blob = single2.blob;
          } else {
            blob = single.blob;
          }
        }
      } else {
        // 用户选择单线程、文件较小或服务器不支持 Range：用已解析的直链做单流流式下载（带进度条与速度）
        reporter?.stage(threads <= 1 ? "单线程流式下载中…" : "开始流式下载…", { indeterminate: !(sizeHint > 0) });
        const single = await this._download_single_blob(probe.finalUrl || url, sizeHint, contentType, { signal, reporter });
        if (!single.ok) {
          const single2 = !single.aborted && probe.finalUrl && probe.finalUrl !== url ? await this._download_single_blob(url, sizeHint, contentType, { signal, reporter }) : single;
          if (!single2.ok) return { ok: false, aborted: !!single2.aborted, error_msg: single2.error_msg || "下载失败" };
          blob = single2.blob;
        } else {
          blob = single.blob;
        }
      }
      if (!blob || !blob.size) return { ok: false, error_msg: "下载内容为空" };
      return {
        blob,
        filename: meta.filename,
        filename_base: meta.filename_base,
        isImage: meta.isImage,
        isWebP: meta.isWebP,
        content_type: contentType,
        fileExt: meta.ext,
        ok: true
      };
    }
    /**
     * 使用浏览器下载 Blob
     */
    async download_blob(blob, filename) {
      const link = document.createElement("a");
      link.style.display = "none";
      link.download = normalizeFilename(filename);
      link.href = URL.createObjectURL(blob);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(link.href), 6e4);
    }
    /**
     * 下载后处理：转码、压缩图片
     */
    async download_postprocess(blob, content_type, options = {}) {
      const looksLikeImage = parseMimeType(content_type).startsWith("image/") || blob.type.startsWith("image/") || options.isImage || options.isWebP;
      if (looksLikeImage) {
        const processor = new ImageProcessor(Config.global.clone_features());
        return processor.process(blob);
      }
      return { blob };
    }
    /**
     * 使用浏览器下载数据（预下载 blob -> 校验/后处理 -> 按需保存）
     */
    async download_using_browser(url, filename_input, options = {}) {
      let blob;
      let filename;
      try {
        const result = await this.prepare_download_file(url, filename_input, options);
        if (!result.ok) return { ok: false, aborted: !!result.aborted, error_msg: result.error_msg || "预下载失败" };
        filename = result.filename;
        blob = result.blob;
        let videoCheck = null;
        if (options.mediaType === "video") {
          videoCheck = await this.inspect_video_blob(blob);
          if (!videoCheck.ok) {
            return { ok: false, error_msg: videoCheck.reason || "无效视频内容" };
          }
          filename = this.fix_video_ext(filename, videoCheck);
        }
        if (options.deferSave) {
          return { ok: true, error_msg: "", blob, filename, filename_base: result.filename_base, content_type: result.content_type, isImage: result.isImage, isWebP: result.isWebP, blobSize: blob?.size || 0, videoCheck };
        }
        const { blob: new_blob, outputType } = await this.download_postprocess(blob, result.content_type ?? "", {
          isImage: result.isImage,
          isWebP: result.isWebP
        });
        blob = new_blob;
        if (outputType === "image/png") filename = result.filename_base + ".png";
        else if (outputType === "image/jpeg") filename = result.filename_base + ".jpeg";
        else if (outputType === "image/webp") filename = result.filename_base + ".webp";
      } catch (error) {
        console.error("[dy-dl]预下载异常", error);
        return { ok: false, error_msg: "预下载异常: " + (error?.message || error) };
      }
      if (blob && filename) {
        try {
          await this.download_blob(blob, filename);
          return { ok: true, error_msg: "", blobSize: blob.size || 0, savedSize: blob.size || 0, savedFilename: filename };
        } catch (error) {
          console.error("[dy-dl]下载blob失败", error);
          return { ok: false, error_msg: "下载失败" };
        }
      }
      return { ok: false, error_msg: "下载失败" };
    }
    /**
     * 根据配置使用不同的下载器
     */
    async download_one_url(url, filename_input, options = {}) {
      return this.download_using_browser(url, filename_input, options);
    }
    /**
     * 创建一次逻辑下载任务的进度会话（跨候选地址共用进度面板与取消控制器）
     */
    _create_task_reporter(options) {
      const panel = this._get_progress_panel();
      const outerCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const isVideo = options.mediaType === "video";
      const labelBase = options.progressLabel || (isVideo ? "原画视频" : "图片");
      const prefix = options.statusPrefix ? String(options.statusPrefix).trim() + " " : "";
      let totalKnown = 0;
      let probeBytes = 0;
      let parallelMode = false;
      let cancelled = false;
      const signal = outerCtrl ? outerCtrl.signal : null;
      const self = this;
      return {
        get signal() {
          return signal;
        },
        get cancelled() {
          return cancelled;
        },
        cancel() {
          if (cancelled) return;
          cancelled = true;
          try {
            outerCtrl && outerCtrl.abort();
          } catch {
          }
          if (panel) panel.setStage(prefix + "正在取消下载…", { indeterminate: true });
        },
        begin(info = {}) {
          parallelMode = false;
          probeBytes = 0;
          const t = Number(info.total || 0);
          totalKnown = t >= 1024 ? t : 0;
          if (panel) {
            panel.start({
              title: prefix + labelBase,
              loaded: 0,
              total: totalKnown,
              indeterminate: info.indeterminate !== undefined ? !!info.indeterminate : totalKnown <= 0,
              threads: info.threads || 0,
              onCancel: () => this.cancel()
            });
          }
        },
        stage(text, opts = {}) {
          if (panel) panel.setStage(prefix + text, opts);
        },
        probeMeta(info = {}) {
          const t = Number(info.total || 0);
          if (t >= 1024 && !parallelMode) {
            totalKnown = t;
            if (panel && probeBytes > 0) panel.update({ loaded: probeBytes, total: totalKnown, indeterminate: false });
          }
        },
        probeDelta(d) {
          probeBytes = Math.max(0, probeBytes + d);
          // 若探测时服务器直接回 200 整文件，实时展示单流下载进度
          if (probeBytes > 32768 && panel && !parallelMode) {
            panel.update({ loaded: probeBytes, total: totalKnown > 0 ? totalKnown : 0, indeterminate: totalKnown <= 0 });
          }
        },
        startParallel(info = {}) {
          parallelMode = true;
          totalKnown = Number(info.total || totalKnown || 0);
          if (panel) {
            panel.update({
              title: prefix + labelBase + "（" + (info.threads || 0) + "线程并发）",
              loaded: 0,
              total: totalKnown,
              indeterminate: false,
              threads: info.threads || 0,
              chunksDone: 0,
              chunksTotal: info.chunksTotal || 0
            });
            panel.setStage(prefix + labelBase + "（" + (info.threads || 0) + "线程并发）", { indeterminate: false, threads: info.threads || 0 });
          }
        },
        updateBytes(info = {}) {
          parallelMode = true;
          if (info.total !== undefined && info.total !== null) {
            const t = Number(info.total || 0);
            totalKnown = t >= 1024 ? t : 0;
          }
          if (panel) {
            panel.update({
              loaded: Math.max(0, Number(info.loaded || 0)),
              total: totalKnown,
              indeterminate: info.indeterminate !== undefined ? !!info.indeterminate : totalKnown <= 0,
              threads: info.threads,
              chunksDone: info.chunksDone,
              chunksTotal: info.chunksTotal
            });
          }
        },
        success(text) {
          if (panel) panel.success(prefix + (text || "下载完成"));
        },
        fail(text) {
          if (panel) panel.fail(prefix + (text || "下载失败"));
        },
        cancelView(text) {
          if (panel) {
            if (typeof panel.cancel === "function") panel.cancel(prefix + (text || "已取消下载"));
            else panel.fail(prefix + (text || "已取消下载"));
          }
        },
        hide() {
          if (panel) panel.hide();
        }
      };
    }
    /**
     * 下载文件，根据所有 url 逐一尝试下载
     * 视频任务会校验文件头魔数（拦截 HTML/JSON 防盗链页），支持多线程分段与 ratio=default 母版；
     * 全程延迟落盘，确定最终文件后只保存一次，并返回实际字节数 savedSize。
     */
    async download_file_with_error(source, filename_input = "", fallback_src = [], options = {}) {
      let url_sources = [source, ...fallback_src].filter((x2) => typeof x2 === "string" && x2.length > 0);
      url_sources = Array.from(new Set(url_sources));
      const taskReporter = options.progressReporter || this._create_task_reporter(options);
      const ownReporter = !options.progressReporter;
      this._activeTaskReporter = taskReporter;
      try {
        taskReporter.begin?.({ total: 0, indeterminate: true });
        const expectedSize = Number(options.expectedVideoSize || 0);
        const minBytes = Number(options.minVideoBytes || 128 * 1024);
        let error_msg = "";
        let best = null;
        let fetched = 0;
        let attempts = 0;
        const isCancelled = (r3) => !!(taskReporter.cancelled || r3 && r3.aborted);
        const saveAndReturn = async (item) => {
          let outBlob = item.blob;
          let outName = item.filename;
          try {
            const pp = await this.download_postprocess(outBlob, item.content_type || outBlob.type || "", { isImage: item.isImage, isWebP: item.isWebP });
            if (pp && pp.blob) outBlob = pp.blob;
            if (pp && pp.outputType === "image/png") outName = item.filename_base + ".png";
            else if (pp && pp.outputType === "image/jpeg") outName = item.filename_base + ".jpeg";
            else if (pp && pp.outputType === "image/webp") outName = item.filename_base + ".webp";
          } catch (e3) {
            console.warn("[dy-dl] 下载后处理异常，保存原始文件:", e3);
          }
          await this.download_blob(outBlob, outName);
          if (ownReporter || !options.deferPanelFinish) {
            taskReporter.success("下载完成 · 已保存 " + formatBytesDl(outBlob.size || 0));
          }
          return { ok: true, error_msg: "", savedSize: outBlob.size || 0, savedFilename: outName };
        };
        for (const url of url_sources) {
          if (isCancelled()) break;
          if (attempts >= 18) break;
          attempts++;
          if (attempts > 1) {
            taskReporter.stage("切换备用线路 (" + attempts + ")…", { indeterminate: true });
          }
          let r3;
          try {
            r3 = await this.download_one_url(url, filename_input, {
              ...options,
              deferSave: true,
              progressReporter: taskReporter,
              signal: taskReporter.signal
            });
          } catch (e3) {
            r3 = { ok: false, error_msg: String(e3?.message || e3) };
          }
          if (isCancelled(r3)) break;
          if (!r3.ok || !r3.blob) {
            error_msg = error_msg || r3.error_msg || "下载失败";
            console.warn("[dy-dl] 候选地址下载失败，尝试下一个:", (r3.error_msg || "").slice(0, 80));
            continue;
          }
          fetched++;
          const size = r3.blob.size || 0;
          if (!best || size > (best.blobSize || 0)) best = { ...r3, blobSize: size, url };
          const isMasterUrl = /[?&]ratio=default(?:&|$)/.test(url);
          if (isMasterUrl) {
            const meetsExpected = expectedSize <= 0 || size >= expectedSize * 0.9;
            if (size >= minBytes && meetsExpected) {
              console.log("[dy-dl] 原画母版下载成功:", size, "字节");
              return await saveAndReturn(r3);
            }
            console.warn("[dy-dl] ratio=default 返回体积未达目标，继续尝试其他高码率候选:", size, expectedSize > 0 ? "期望约:" + expectedSize : "");
            continue;
          }
          if (options.mediaType !== "video") {
            return await saveAndReturn(r3);
          }
          if (expectedSize > 0) {
            if (size >= expectedSize * 0.9) {
              console.log("[dy-dl] 转码档位字节数核对达标:", size, "期望:", expectedSize);
              return await saveAndReturn(r3);
            }
            console.warn("[dy-dl] 当前地址文件偏小，继续尝试下一个候选:", size, "期望约:", expectedSize);
            if (fetched >= 3) break;
          } else {
            return await saveAndReturn(r3);
          }
        }
        if (isCancelled()) {
          if (typeof taskReporter.cancelView === "function") taskReporter.cancelView("已取消下载");
          else taskReporter.fail("已取消下载");
          return { ok: false, cancelled: true, error_msg: "已取消下载" };
        }
        if (best && best.blob) {
          console.warn("[dy-dl] 已保存候选中体积最大的有效视频文件:", best.blobSize);
          return await saveAndReturn(best);
        }
        taskReporter.fail(error_msg || "所有候选地址均下载失败");
        if (!options.silent) {
          alert(error_msg && url_sources.length === 1 ? error_msg : "[dy-dl]所有尝试下载都失败，请刷新重试");
        }
        return { ok: false, error_msg: error_msg || "下载失败" };
    
      } finally {
        if (this._activeTaskReporter === taskReporter) this._activeTaskReporter = null;
      }
    }
    async download_file(source, filename_input = "", fallback_src = [], options = {}) {
      return (await this.download_file_with_error(source, filename_input, fallback_src, options)).ok;
    }
  };
  __name(_Downloader, "Downloader");
  var Downloader = _Downloader;

  // src/index.ts
  init_Config();

  // src/core/DOMPatcher.ts
  init_Config();

  // src/ui/TooltipsButton.ts
  function renderHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html.trim();
    return div.children[0];
  }
  __name(renderHtml, "renderHtml");
  var _TooltipsButton = class _TooltipsButton {
    constructor(label, items, onclick, playerControlMode = "douyin") {
      this.label = label;
      this.items = items;
      this.onclick = onclick;
      this.playerControlMode = playerControlMode;
    }
    render() {
      const rootTag = this.playerControlMode === "xgplayer" ? "xg-icon" : "dy-icon";
      const settingClass = this.playerControlMode === "xgplayer" ? "xgplayer-playclarity-setting" : "douyin-player-playclarity-setting";
      const htmlStr = "<" + rootTag + '  class="' + settingClass + ' dy-dl-video-btn"  data-state="normal"  data-index="11">  <div class="gear isSmoothSwitchClarityLogin">    <div class="virtual"></div>    <div class="btn" tabindex="0">' + this.label + "</div>  </div></" + rootTag + ">";
      const root = renderHtml(htmlStr);
      const $gear = root.querySelector(".gear");
      const $items_list = root.querySelector(".virtual");
      const $btn = root.querySelector(".btn");
      $gear.addEventListener("mouseenter", () => $gear.classList.add("hover"));
      $gear.addEventListener("mouseleave", () => $gear.classList.remove("hover"));
      for (const item of this.items) {
        if (item.html) {
          $items_list.appendChild(renderHtml(item.html));
          continue;
        }
        if (item.render) {
          $items_list.appendChild(item.render());
          continue;
        }
        const $item = renderHtml('<div class="item">' + item.label + "</div>");
        $item.addEventListener("click", item.callback);
        $items_list.appendChild($item);
      }
      $btn.addEventListener("click", this.onclick);
      return root;
    }
  };
  __name(_TooltipsButton, "TooltipsButton");
  var TooltipsButton = _TooltipsButton;

  // src/core/DOMPatcher.ts
  var PLAYER_CONTROL_SELECTOR = ".douyin-player-controls, xg-controls";
  var PLAYER_RIGHT_GRID_SELECTOR = ".douyin-player-controls-right, .xg-right-grid";
  var PLAYER_CONTROL_TREE_SELECTOR = `${PLAYER_CONTROL_SELECTOR}, ${PLAYER_RIGHT_GRID_SELECTOR}`;
  var _DOMPatcher = class _DOMPatcher {
    /**
     * @param options - 包含各处理器实例的配置对象
     */
    constructor(options) {
      this.playerControlSyncPending = false;
      this.downloader = options.downloader;
      this.mediaHandler = options.mediaHandler;
      this.videoHandler = options.videoHandler;
      this.danmakuHandler = options.danmakuHandler;
      this.observer = new MutationObserver(this._handleMutations.bind(this));
    }
    /** 从节点向上遍历 DOM 树查找 img 元素 */
    static findImage(node) {
      let img;
      let current = node;
      while (current) {
        img = current.querySelector("img");
        if (img) return img;
        current = current.parentElement instanceof HTMLElement ? current.parentElement : null;
      }
      return null;
    }
    /** 处理 DOM 变更 */
    _handleMutations(mutations) {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          const el = node;
          if (el.classList.contains("semi-portal")) {
            const tn = el.querySelector(".semi-tooltip-wrapper");
            if (tn) {
              setTimeout(() => this._handleTooltip(tn));
              return;
            }
          }
          if (el.parentElement === document.body && el.classList.length === 0) {
            setTimeout(() => this._handleModal(el));
            return;
          }
          if (this._isPlayerControlNode(el)) {
            this._schedulePlayerControlSync();
            return;
          }
        });
      });
    }
    _isPlayerControlNode(node) {
      return node.matches(PLAYER_CONTROL_TREE_SELECTOR) || Boolean(node.querySelector(PLAYER_CONTROL_TREE_SELECTOR)) || Boolean(node.closest(PLAYER_CONTROL_TREE_SELECTOR));
    }
    _schedulePlayerControlSync() {
      if (this.playerControlSyncPending) return;
      this.playerControlSyncPending = true;
      setTimeout(() => {
        this.playerControlSyncPending = false;
        this._sync_player_controls();
      }, 80);
    }
    _sync_player_controls() {
      document.body.querySelectorAll(PLAYER_RIGHT_GRID_SELECTOR).forEach((grid) => this._handleXgControl(grid));
    }
    /** 处理模态框，注入图片下载按钮 */
    _handleModal(modalNode) {
      const close_icon = modalNode.querySelector("#svg_icon_ic_close");
      const img = modalNode.querySelector("img");
      const container = img?.closest(`div[style*="transform: scale(1)"] > div`) || img?.parentElement;
      if (!close_icon || !img || !container) return;
      if (container.querySelector(".dy-dl-modal-btn")) return;
      const btn = document.createElement("div");
      btn.textContent = "下载图片";
      btn.className = "LV01TNDE dy-dl-modal-btn";
      btn.addEventListener("click", (e3) => {
        e3.stopPropagation();
        this.downloader.download_file(img.src, "douyin_image");
      });
      Object.assign(btn.style, {
        position: "absolute",
        bottom: "35px",
        right: "35px",
        color: "#fff",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: "5px 10px",
        borderRadius: "4px",
        fontSize: "16px",
        zIndex: "999999",
        cursor: "pointer"
      });
      container.appendChild(btn);
    }
    /** 处理 Tooltip，注入表情下载按钮 */
    _handleTooltip(tooltipNode) {
      const tc = tooltipNode.querySelector(".semi-tooltip-content");
      if (!tc || !tc.textContent?.includes("添加到表情")) return;
      const imgNode = _DOMPatcher.findImage(tooltipNode);
      if (!imgNode?.src) return;
      const existing = tc.querySelector(".download-button");
      if (existing) return;
      const btn = document.createElement("div");
      btn.textContent = "下载表情包";
      btn.className = "LV01TNDE download-button";
      btn.style.cssText = "cursor: pointer; padding-top: 4px;";
      btn.addEventListener("click", (e3) => {
        e3.stopPropagation();
        this.downloader.download_file(imgNode.src, "douyin_emoticon");
      });
      tc.appendChild(btn);
    }
    /** 处理播放器控件，注入插件菜单 */
    _handleXgControl(controlNode) {
      const rightGrid = controlNode.matches(PLAYER_RIGHT_GRID_SELECTOR) ? controlNode : controlNode.querySelector(PLAYER_RIGHT_GRID_SELECTOR);
      if (!rightGrid) return;
      const rightGridChildren = Array.from(rightGrid.children);
      if (rightGridChildren.some((child) => child.matches(".dy-dl-video-btn"))) return;
      const isXgPlayer = rightGrid.matches(".xg-right-grid");
      const btn = new TooltipsButton(
        "插件",
        [
          { label: "需求/反馈", callback: /* @__PURE__ */ __name(() => window.open("https://github.com/zhzLuke96/douyin-dl-user-js/issues", "_blank", "noopener,noreferrer"), "callback") },
          { label: "设置", callback: /* @__PURE__ */ __name(() => this.mediaHandler.open_config_modal(), "callback") },
          { label: "媒体详情", callback: /* @__PURE__ */ __name(() => this.mediaHandler.show_media_details(), "callback") },
          {
            label: "下载弹幕",
            callback: /* @__PURE__ */ __name(() => {
              if (!this.mediaHandler.player) {
                alert("当前没有播放器实例");
                return;
              }
              if (!this.mediaHandler.current_media) {
                alert("当前没有媒体实例");
                return;
              }
              const content = this.danmakuHandler.getDanmakuAssFileContent(this.mediaHandler.player);
              if (content) {
                const fn = this.mediaHandler._build_filename(this.mediaHandler.current_media);
                this.downloader.download_blob(new Blob([content], { type: "text/plain" }), fn + ".ass");
              }
            }, "callback")
          },
          { label: "复制视频帧", callback: /* @__PURE__ */ __name(() => this.videoHandler.copy_current_frame(), "callback") },
          { label: "下载视频帧", callback: /* @__PURE__ */ __name(() => this.videoHandler.download_current_frame(), "callback") },
          { label: "下载", callback: /* @__PURE__ */ __name(() => this.mediaHandler.download_current_media(), "callback") }
        ],
        () => {
        },
        isXgPlayer ? "xgplayer" : "douyin"
      );
      const db = btn.render();
      const findAnchor = /* @__PURE__ */ __name((selector) => rightGridChildren.find((child) => child.matches(selector)) || null, "findAnchor");
      const qs = findAnchor(".douyin-player-playclarity-setting, .xgplayer-quality-setting");
      const vc = findAnchor(".douyin-player-volume, .xgplayer-volume");
      if (qs && qs.parentNode) qs.parentNode.insertBefore(db, qs);
      else if (vc && vc.parentNode) vc.parentNode.insertBefore(db, vc);
      else rightGrid.appendChild(db);
    }
    /** 启动 DOM 观察 */
    startObserving() {
      this.observer.observe(document.body, { childList: true, subtree: true });
      this._sync_player_controls();
    }
  };
  __name(_DOMPatcher, "DOMPatcher");
  var DOMPatcher = _DOMPatcher;

  // src/handlers/MediaHandler.tsx
  init_preact_module();
  init_Config();

  // src/ui/modals/Modal.ts
  var _Modal = class _Modal {
    constructor(callback, onBeforeClose) {
      this.onBeforeClose = onBeforeClose;
      this.overlay = document.createElement("div");
      Object.assign(this.overlay.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "1000"
      });
      this.root = document.createElement("div");
      Object.assign(this.root.style, {
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        minWidth: "300px",
        minHeight: "150px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
      });
      this.root.addEventListener("click", (e3) => e3.stopPropagation());
      this.overlay.addEventListener("click", () => {
        if (this.onBeforeClose && !this.onBeforeClose()) return;
        this.close();
      });
      this.overlay.appendChild(this.root);
      document.body.appendChild(this.overlay);
      if (typeof callback === "function") {
        callback(this.root, this.overlay);
      }
    }
    close() {
      if (this.onBeforeClose && !this.onBeforeClose()) return;
      this.overlay.remove();
    }
  };
  __name(_Modal, "Modal");
  var Modal = _Modal;

  // src/utils/dom.ts
  function createToast(target, defaultDuration = 2e3) {
    let toastEl = null;
    let timeoutId = null;
    const getTargetElement = /* @__PURE__ */ __name(() => {
      if (!target) return null;
      if (typeof target === "string") return document.querySelector(target);
      return target.nodeType === Node.ELEMENT_NODE ? target : null;
    }, "getTargetElement");
    const updatePosition = /* @__PURE__ */ __name(() => {
      if (!toastEl) return;
      const targetEl = getTargetElement();
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const top = rect.top - toastEl.offsetHeight - 5;
        const left = rect.left + (rect.width - toastEl.offsetWidth) / 2;
        toastEl.style.top = `${top}px`;
        toastEl.style.left = `${left}px`;
        toastEl.style.right = "auto";
        toastEl.style.bottom = "auto";
      } else {
        toastEl.style.bottom = "20px";
        toastEl.style.right = "20px";
        toastEl.style.top = "auto";
        toastEl.style.left = "auto";
      }
    }, "updatePosition");
    const close = /* @__PURE__ */ __name(() => {
      if (toastEl) {
        toastEl.remove();
        toastEl = null;
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }, "close");
    const update = /* @__PURE__ */ __name((message, duration = defaultDuration) => {
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.className = "dy-dl-toast";
        Object.assign(toastEl.style, {
          position: "fixed",
          background: "rgba(0,0,0,0.7)",
          color: "#fff",
          padding: "6px 12px",
          borderRadius: "20px",
          fontSize: "12px",
          zIndex: "999999",
          pointerEvents: "none",
          transition: "opacity 0.3s",
          fontFamily: "sans-serif",
          whiteSpace: "nowrap"
        });
        document.body.appendChild(toastEl);
      }
      toastEl.textContent = message;
      updatePosition();
      if (timeoutId) clearTimeout(timeoutId);
      if (duration > 0) {
        timeoutId = setTimeout(close, duration);
      }
    }, "update");
    return { update, close };
  }
  __name(createToast, "createToast");

  // src/handlers/MediaHandler.tsx
  init_format();
  init_string();
  init_getBestCoverUrl();

  // src/handlers/PlayerAdapter.ts
  var NEW_PLAYER_MEDIA_PLUGINS = ["WatchLaterPlugin", "DanmakuPlugin", "PlayClaritySettingPlugin", "Pip"];
  var ACTIVE_VIDEO_SELECTORS = [
    "#sliderVideo video",
    '[data-e2e="feed-active-video"] video',
    ".slider-video video",
    ".douyin-player-video-container video",
    ".xg-video-container video"
  ];
  function hasMediaShape(media) {
    if (!media || typeof media !== "object") return false;
    const hasAwemeId = typeof media.awemeId === "string" || typeof media.awemeId === "number";
    return hasAwemeId && (!!media.video || Array.isArray(media.images));
  }
  __name(hasMediaShape, "hasMediaShape");
  function isVideoElement(value) {
    try {
      return Boolean(value && (value.tagName === "VIDEO" || value.localName === "video"));
    } catch {
      return false;
    }
  }
  __name(isVideoElement, "isVideoElement");
  function getDouyinPlayer() {
    try {
      const isolated = window.player;
      if (isolated) return isolated;
      return typeof unsafeWindow !== "undefined" ? unsafeWindow.player : null;
    } catch {
      return null;
    }
  }
  __name(getDouyinPlayer, "getDouyinPlayer");
  function isNewPlayer(player) {
    return Boolean(player?._config?._config?.pluginsConfig);
  }
  __name(isNewPlayer, "isNewPlayer");
  function readPlayerMedia(player) {
    if (!player) return null;
    try {
      const pluginsConfig = player?._config?._config?.pluginsConfig;
      if (pluginsConfig && typeof pluginsConfig === "object") {
        for (const key of NEW_PLAYER_MEDIA_PLUGINS) {
          const awemeInfo = pluginsConfig[key]?.awemeInfo;
          if (hasMediaShape(awemeInfo)) return awemeInfo;
        }
      }
      if (hasMediaShape(player?.config?.awemeInfo)) return player.config.awemeInfo;
      if (hasMediaShape(player?.controls?.playerConfig?.awemeInfo)) return player.controls.playerConfig.awemeInfo;
    } catch {
      return null;
    }
    return null;
  }
  __name(readPlayerMedia, "readPlayerMedia");
  function readPlayerVideoElement(player) {
    try {
      const directCandidates = [player?.video, player?.controls?.video, player?._video, player?._core?._media];
      for (const candidate of directCandidates) {
        if (isVideoElement(candidate)) return candidate;
      }
    } catch {
    }
    for (const selector of ACTIVE_VIDEO_SELECTORS) {
      const video = document.querySelector(selector);
      if (video) return video;
    }
    return document.querySelector("video");
  }
  __name(readPlayerVideoElement, "readPlayerVideoElement");
  function readPlayerVideoSize(player) {
    const media = readPlayerMedia(player);
    const video = media?.video;
    if (video?.width && video?.height) return { width: video.width, height: video.height };
    const videoEl = readPlayerVideoElement(player);
    if (videoEl?.videoWidth && videoEl?.videoHeight) return { width: videoEl.videoWidth, height: videoEl.videoHeight };
    return null;
  }
  __name(readPlayerVideoSize, "readPlayerVideoSize");
  function subscribePlayer(player, handler) {
    try {
      if (!player || typeof player.on !== "function") return () => {
      };
      const on = player.on.bind(player);
      const off = typeof player.off === "function" ? player.off.bind(player) : typeof player.removeListener === "function" ? player.removeListener.bind(player) : null;
      const events = ["play", "seeked"];
      for (const event of events) {
        try {
          on(event, handler);
        } catch {
        }
      }
      return () => {
        if (!off) return;
        for (const event of events) off(event, handler);
      };
    } catch {
      return () => {
      };
    }
  }
  __name(subscribePlayer, "subscribePlayer");

  // 被动嗅探页面自身 /aweme/ 接口响应中的原始 video 数据（含完整 bit_rate 列表）。
  // 只读缓存，不修改响应、不自行构造带签名的接口请求；任何异常均静默忽略，不影响播放。
  const __dyVideoSniffStore = /* @__PURE__ */ new Map();
  function __dyCacheVideo(awemeId, video) {
    if (!awemeId || !video || typeof video !== "object") return;
    const hasList = Array.isArray(video.bit_rate) && video.bit_rate.length > 0 || Array.isArray(video.bitRateList) && video.bitRateList.length > 0;
    if (!hasList) return;
    const key = String(awemeId);
    let list = __dyVideoSniffStore.get(key);
    if (!list) {
      list = [];
      __dyVideoSniffStore.set(key, list);
    }
    if (list.includes(video)) return;
    list.push(video);
    if (list.length > 4) list.shift();
    while (__dyVideoSniffStore.size > 60) {
      const oldest = __dyVideoSniffStore.keys().next().value;
      __dyVideoSniffStore.delete(oldest);
    }
  }
  function __dyCollectFromJson(root) {
    if (!root || typeof root !== "object") return;
    const budget = { count: 0 };
    const walk = (node, depth) => {
      if (!node || typeof node !== "object" || depth > 12 || budget.count++ > 4e4) return;
      if (node.aweme_id && node.video) __dyCacheVideo(node.aweme_id, node.video);
      if (node.awemeId && node.video) __dyCacheVideo(node.awemeId, node.video);
      if (Array.isArray(node)) {
        for (let i3 = 0; i3 < node.length; i3++) walk(node[i3], depth + 1);
        return;
      }
      for (const k3 of Object.keys(node)) {
        const v3 = node[k3];
        if (v3 && typeof v3 === "object") walk(v3, depth + 1);
      }
    };
    walk(root, 0);
  }
  function getSniffedVideoList(awemeId) {
    if (!awemeId) return [];
    return __dyVideoSniffStore.get(String(awemeId)) || [];
  }
  function install_video_sniffer() {
    let targetWin;
    try {
      targetWin = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
    } catch {
      targetWin = window;
    }
    if (!targetWin || targetWin.__dyDlSnifferInstalled) return;
    try {
      targetWin.__dyDlSnifferInstalled = true;
    } catch {
    }
    try {
      const origFetch = targetWin.fetch;
      if (typeof origFetch === "function" && !origFetch.__dyWrapped) {
        const wrappedFetch = function(...args) {
          return origFetch.apply(this, args).then((resp) => {
            try {
              const reqUrl = typeof args[0] === "string" ? args[0] : args[0] && args[0].url || resp && resp.url || "";
              if (typeof reqUrl === "string" && reqUrl.includes("/aweme/") && !reqUrl.includes("/play")) {
                const ct = resp.headers && resp.headers.get ? resp.headers.get("content-type") || "" : "";
                if (!ct || ct.toLowerCase().includes("json")) {
                  resp.clone().json().then(__dyCollectFromJson).catch(() => {
                  });
                }
              }
            } catch {
            }
            return resp;
          });
        };
        try {
          wrappedFetch.__dyWrapped = true;
        } catch {
        }
        targetWin.fetch = wrappedFetch;
      }
    } catch (e3) {
      console.warn("[dy-dl] fetch 嗅探安装跳过:", e3);
    }
    try {
      const XHRProto = targetWin.XMLHttpRequest && targetWin.XMLHttpRequest.prototype;
      if (XHRProto && !XHRProto.__dyWrapped) {
        const origOpen = XHRProto.open;
        const origSend = XHRProto.send;
        XHRProto.open = function(method, url, ...rest) {
          try {
            this.__dyReqUrl = String(url || "");
          } catch {
          }
          return origOpen.call(this, method, url, ...rest);
        };
        XHRProto.send = function(...args) {
          try {
            const reqUrl = this.__dyReqUrl || "";
            if (reqUrl.includes("/aweme/") && !reqUrl.includes("/play")) {
              this.addEventListener("load", function() {
                try {
                  const rt = this.responseType;
                  if (rt === "json") __dyCollectFromJson(this.response);
                  else if (rt === "" || rt === "text") {
                    const txt = this.responseText;
                    if (txt && txt.charCodeAt(0) === 123) __dyCollectFromJson(JSON.parse(txt));
                  }
                } catch {
                }
              });
            }
          } catch {
          }
          return origSend.apply(this, args);
        };
        try {
          XHRProto.__dyWrapped = true;
        } catch {
        }
      }
    } catch (e3) {
      console.warn("[dy-dl] XHR 嗅探安装跳过:", e3);
    }
  }

  // src/handlers/MediaHandler.tsx
  init_jsxRuntime_module();
  var escapeRegExp2 = /* @__PURE__ */ __name((value) => {
    let result = "";
    for (const char of value) {
      if ("\\^$.*+?()[]{}|".includes(char)) result += "\\";
      result += char;
    }
    return result;
  }, "escapeRegExp");
  var _MediaHandler = class _MediaHandler {
    constructor(downloader2) {
      this.player = null;
      this.current_media = null;
      this.dispose_player_events = null;
      this.queue = [];
      this.queue_running = false;
      this.queued_ids = /* @__PURE__ */ new Set();
      this.done_ids = /* @__PURE__ */ new Set();
      this.queue_toast = createToast(null, 4e3);
      this.downloader = downloader2;
      this.download_current_media = this._enqueue_current_media.bind(this);
    }
    static toShortId(bigintStr) {
      try {
        return BigInt(bigintStr).toString(36);
      } catch {
        return bigintStr;
      }
    }
    /** 文件名
     *
     * [nickname] + [tags] + [desc] + [create_date_YYYYMMDD]
     * max length: 80
     */
    _build_filename(media = this.current_media, filename_template = Config.global.features.filename_template || Config.defaults.filename_template, filename_max_length = Config.global.features.filename_max_length || 80, throw_err = false) {
      if (!media) {
        throw new Error("缺少 media");
      }
      const {
        authorInfo: { nickname },
        awemeId,
        desc,
        textExtra
      } = media;
      const short_id = _MediaHandler.toShortId(awemeId);
      const tag_list = textExtra?.map((x2) => x2.hashtagName).filter(Boolean) || [];
      const tags = tag_list.map((x2) => "#" + x2).join("_");
      let rawDesc = desc || "";
      tag_list.forEach((t3) => {
        rawDesc = rawDesc.replace(new RegExp("#" + escapeRegExp2(t3) + "\\s*", "g"), "");
      });
      rawDesc = rawDesc.trim().replace(/[#/?<>\\:*|":]/g, "_");
      const context = {
        nickname,
        short_id,
        tags,
        desc: rawDesc,
        aweme_id: awemeId,
        media,
        author_info: media.authorInfo,
        uid: media.authorUserId,
        music_name: media.music?.musicName || "",
        now_date: /* @__PURE__ */ new Date(),
        create_date: new Date(media.createTime * 1e3)
      };
      context.now_YYYYMMDD = formatDate(context.now_date, "YYYYMMDD");
      context.now_YYYYMMDD_HHmmss = formatDate(context.now_date, "YYYYMMDD_HHmmss");
      context.create_date_YYYYMMDD = formatDate(context.create_date, "YYYYMMDD");
      context.create_date_YYYYMMDD_HHmmss = formatDate(context.create_date, "YYYYMMDD_HHmmss");
      let baseName;
      let usedTemplate = filename_template;
      try {
        baseName = runInContext(context, filename_template);
      } catch (error) {
        if (throw_err) throw error;
        console.error("[dy-dl] Error rendering filename template:", error);
        usedTemplate = Config.defaults.filename_template;
        baseName = runInContext(context, usedTemplate);
      }
      const overflow = baseName.length - filename_max_length;
      if (overflow > 0 && rawDesc) {
        const chars = Array.from(rawDesc);
        let removed = 0;
        while (chars.length && removed < overflow) removed += chars.pop().length;
        context.desc = chars.join("").trim();
        try {
          baseName = runInContext(context, usedTemplate);
        } catch {
        }
      }
      return normalizeBasename(baseName, { maxLength: filename_max_length });
    }
    _bind_player_events() {
      if (!this.player) return;
      this.dispose_player_events?.();
      const update = /* @__PURE__ */ __name(() => {
        const media = readPlayerMedia(this.player);
        if (media) this.current_media = media;
      }, "update");
      update();
      this.dispose_player_events = subscribePlayer(this.player, update);
    }
    /**
     * !!!
     * 此为核心逻辑
     * !!!
     *
     * NOTE: 有可能在某次抖音更新之后就不可用，依赖于 xg-video 对全局状态注入
     */
    async _start_detect_player_change() {
      while (true) {
        const cp = getDouyinPlayer();
        if (this.player !== cp) {
          this.player = cp;
          if (this.player) this._bind_player_events();
        }
        const media = readPlayerMedia(cp);
        if (media) this.current_media = media;
        await new Promise((r3) => setTimeout(r3, 1e3));
      }
    }
    /** 页面上"当前激活"的作品 id（激活节点属性 / modal_id / 地址栏），用来校验 current_media 是否过期 */
    _read_active_aweme_id() {
      try {
        const vid = document.querySelector('[data-e2e="feed-active-video"]')?.getAttribute("data-e2e-vid");
        if (vid) return String(vid);
        const modalId = new URLSearchParams(location.search).get("modal_id");
        if (modalId) return String(modalId);
        const m3 = location.pathname.match(/\/(?:video|note)\/(\d+)/);
        return m3 ? m3[1] : "";
      } catch {
        return "";
      }
    }
    /** 直接从激活节点的 React 数据里读作品（不依赖播放器事件，图文也适用） */
    _read_active_dom_media() {
      try {
        let node = document.querySelector('[data-e2e="feed-active-video"]');
        while (node) {
          const key = Object.keys(node).find((k3) => k3.startsWith("__reactFiber$"));
          if (key) {
            let fiber = node[key];
            while (fiber) {
              const props = fiber.memoizedProps;
              const cand = props?.awemeInfo || props?.itemInfo?.awemeInfo || (props?.itemInfo?.awemeId ? props.itemInfo : null);
              if (hasMediaShape(cand)) return cand;
              fiber = fiber.return;
            }
            return null;
          }
          node = node.parentElement;
        }
      } catch {
      }
      return null;
    }
    /** 点击时实时取当前作品：能校验 id 就必须和页面当前激活的一致，否则最多等约 2 秒，仍不一致就放弃，绝不下载上一个 */
    async _resolve_fresh_media() {
      const pick = /* @__PURE__ */ __name(() => {
        const expected = this._read_active_aweme_id();
        const candidates = [this._read_active_dom_media(), readPlayerMedia(getDouyinPlayer())].filter(Boolean);
        if (expected) return candidates.find((m3) => String(m3.awemeId) === expected) || null;
        return candidates[0] || this.current_media;
      }, "pick");
      let media = pick();
      for (let i3 = 0; !media && i3 < 14; i3++) {
        await new Promise((r3) => setTimeout(r3, 150));
        media = pick();
      }
      return media;
    }
    /** 点下载：只负责把"此刻的作品"排进队列，马上返回，可以立刻滑到下一个继续点 */
    async _enqueue_current_media() {
      const toast = this.queue_toast;
      const media = await this._resolve_fresh_media();
      if (!media) {
        toast.update("没读到当前作品，等加载完再点一次", 3500);
        return;
      }
      const id = String(media.awemeId);
      if (this.queued_ids.has(id)) {
        toast.update("这个已在下载队列中", 2500);
        return;
      }
      if (this.done_ids.has(id) && !confirm("[dy-dl]这个作品本次已下载过，要再下载一次吗？")) return;
      this.current_media = media;
      this.queued_ids.add(id);
      this.queue.push(media);
      const label = ((media.authorInfo?.nickname || "") + " " + (media.desc || "")).trim().slice(0, 16);
      const ahead = this.queue.length - 1 + (this.queue_running ? 1 : 0);
      toast.update((ahead > 0 ? "已加入队列(前面" + ahead + "个)：" : "开始下载：") + label, 3e3);
      this._run_queue();
    }
    async _run_queue() {
      if (this.queue_running) return;
      this.queue_running = true;
      try {
        while (this.queue.length) {
          const media = this.queue.shift();
          const id = String(media.awemeId);
          try {
            const left = this.queue.length;
            const result = await this._download_media_logic(media, { toast: this.queue_toast, toastPrefix: left ? "(还剩" + left + ")" : "", alertOnFail: false });
            if (result?.ok) this.done_ids.add(id);
            else this.queue_toast.update("下载失败：" + (result?.message || result?.reason || "未知错误"), 5e3);
          } catch (e3) {
            console.error("[dy-dl] 队列下载出错", e3);
            this.queue_toast.update("下载出错：" + (e3?.message || e3), 5e3);
          } finally {
            this.queued_ids.delete(id);
          }
        }
      } finally {
        this.queue_running = false;
      }
    }
    /**
     * 规范化单个 URL（统一 https，避免手机端 http 混合内容被浏览器拦截）
     */
    _norm_url(u3) {
      if (typeof u3 !== "string") return "";
      let s3 = u3.trim();
      if (!s3) return "";
      if (s3.startsWith("//")) s3 = "https:" + s3;
      s3 = s3.replace(/^http:\/\//i, "https://");
      return /^https?:\/\//i.test(s3) ? s3 : "";
    }
    /**
     * 从各种形态的 play_addr / playAddr 中提取真实 CDN 直链（不含 playApi 调度接口）
     */
    _extract_direct_urls(addr) {
      if (!addr) return [];
      const out = [];
      const pushOne = (u3) => {
        const n = this._norm_url(u3);
        if (n && !out.includes(n)) out.push(n);
      };
      if (typeof addr === "string") pushOne(addr);
      else if (Array.isArray(addr)) {
        addr.forEach((it) => {
          if (typeof it === "string") pushOne(it);
          else if (it && typeof it === "object") {
            if (it.src) pushOne(it.src);
            if (it.url) pushOne(it.url);
            if (Array.isArray(it.urlList)) it.urlList.forEach(pushOne);
            if (Array.isArray(it.url_list)) it.url_list.forEach(pushOne);
          }
        });
      } else if (typeof addr === "object") {
        if (addr.src) pushOne(addr.src);
        if (addr.url) pushOne(addr.url);
        const lists = [addr.urlList, addr.url_list, addr.urls].filter((x2) => Array.isArray(x2));
        lists.forEach((arr) => arr.forEach(pushOne));
      }
      return out;
    }
    /**
     * 调整同一档位的镜像 URL 顺序（稳定排序，不改变不同镜像集合）：
     * 实测部分 -web 边缘节点（如 v26-web）会拒绝 Range 请求返回 403，而 -weba 镜像与带 file_id 的 /aweme/v1/play 调度链稳定支持 206 + Content-Range。
     */
    _order_mirror_urls(urls) {
      if (!Array.isArray(urls) || urls.length < 2) return Array.isArray(urls) ? urls.slice() : [];
      const rank = (u3) => {
        if (/^https?:\/\/[^/]*-weba\./i.test(u3)) return 0;
        if (/^https?:\/\/(?:www\.)?douyin\.com\/aweme\/v1\/play(?:\?|\/)/i.test(u3)) return 1;
        if (/^https?:\/\/[^/]*-web\d*\./i.test(u3)) return 3;
        return 2;
      };
      return urls.map((u3, i3) => ({ u: u3, i: i3, r: rank(u3) })).sort((a3, b) => a3.r - b.r || a3.i - b.i).map((x2) => x2.u);
    }
    /**
     * 收集并规范化全部候选档位（合并播放器 bitRateList、snake_case bit_rate、嗅探到的完整接口档位、免签名详情 detailVideo 档位、顶层 playAddr/playAddrH265）
     */
    _collect_video_candidates(video_obj, media, extraVideo = null) {
      const items = [];
      const vw0 = Number(video_obj.width || 0);
      const vh0 = Number(video_obj.height || 0);
      const durMs0 = Number(video_obj.duration || 0);
      const durSec = durMs0 > 1e3 ? durMs0 / 1e3 : durMs0;
      const toNum = (v3) => {
        const n = Number(v3);
        return Number.isFinite(n) && n > 0 ? n : 0;
      };
      const detectH265 = (br, gearName, codecText) => {
        const flag = br.isH265 ?? br.is_h265;
        const bvc = br.is_bytevc1 ?? br.isBytevc1;
        if (flag === 1 || flag === true || flag === "1" || bvc === 1 || bvc === true || bvc === "1") return true;
        if (/h265|hevc|hvc1|hev1|bytevc/i.test(gearName + " " + codecText)) return true;
        if (flag === 0 || flag === false || flag === "0") return false;
        return null;
      };
      const pushBr = (br, tier) => {
        if (!br || typeof br !== "object") return;
        const gearName = String(br.gearName || br.gear_name || "");
        const paObj = br.play_addr && !Array.isArray(br.play_addr) ? br.play_addr : !Array.isArray(br.playAddr) && br.playAddr && typeof br.playAddr === "object" ? br.playAddr : null;
        let w = toNum(br.width) || toNum(paObj?.width);
        let h = toNum(br.height) || toNum(paObj?.height);
        const gmMatch = gearName.match(/(?:^|_)(\d{3,4})(?:_|$)/);
        let gearShort = gmMatch ? Number(gmMatch[1]) : 0;
        if (/4k|2160/i.test(gearName) && !gearShort) gearShort = 2160;
        if (/2k|1440/i.test(gearName) && !gearShort) gearShort = 1440;
        if (!w || !h) {
          const refShort = gearShort || (vw0 && vh0 ? Math.min(vw0, vh0) : 0);
          if (refShort > 0) {
            const ratio = vw0 && vh0 ? Math.max(vw0, vh0) / Math.min(vw0, vh0) : 16 / 9;
            if (vw0 > vh0) {
              h = refShort;
              w = Math.round(refShort * ratio);
            } else {
              w = refShort;
              h = Math.round(refShort * ratio);
            }
          }
        }
        const directUrls = [...this._extract_direct_urls(br.playAddr), ...this._extract_direct_urls(br.play_addr)];
        const uniqueDirect = this._order_mirror_urls(Array.from(new Set(directUrls)));
        const size = toNum(br.dataSize) || toNum(br.data_size) || toNum(br.size) || toNum(paObj?.data_size) || toNum(paObj?.dataSize) || (Array.isArray(br.playAddr) && br.playAddr.length ? toNum(br.playAddr[0]?.dataSize || br.playAddr[0]?.data_size) : 0);
        const declaredBr = toNum(br.bitRate) || toNum(br.bit_rate) || toNum(br.bitrate);
        const realBr = toNum(br.realBitrate) || toNum(br.real_bit_rate);
        const sizeBr = size > 0 && durSec > 0 ? size * 8 / durSec : 0;
        const effectiveBitrate = sizeBr || realBr || declaredBr;
        const fmt = String(br.format || br.videoFormat || br.video_format || "");
        const codecText = [br.codec, br.vCodec, br.vcodec, br.codecName].filter(Boolean).join(" ");
        const apiRaw = [];
        if (br.playApi) apiRaw.push(br.playApi);
        if (br.play_api) apiRaw.push(br.play_api);
        const apiUrls = Array.from(new Set(apiRaw.flat().map((u3) => this._norm_url(u3)).filter(Boolean)));
        const uri = typeof br.uri === "string" ? br.uri : typeof paObj?.uri === "string" ? paObj.uri : "";
        items.push({
          directUrls: uniqueDirect,
          apiUrls,
          uri,
          width: w,
          height: h,
          shortSide: gearShort || (w && h ? Math.min(w, h) : 0),
          size,
          declaredBr,
          realBr,
          effectiveBitrate,
          fps: toNum(br.fps) || toNum(br.FPS),
          qualityType: toNum(br.qualityType) || toNum(br.quality_type),
          gearName,
          isDash: /dash/i.test(fmt) && !/mp4/i.test(fmt) || fmt.toLowerCase() === "dash",
          isH265: detectH265(br, gearName, codecText + " " + fmt),
          isOrigin: /origin|original|原画/i.test(gearName),
          tier
        });
      };
      const lists = [];
      if (Array.isArray(video_obj.bitRateList)) lists.push(video_obj.bitRateList);
      if (Array.isArray(video_obj.bit_rate)) lists.push(video_obj.bit_rate);
      if (extraVideo && typeof extraVideo === "object") {
        if (Array.isArray(extraVideo.bit_rate)) lists.push(extraVideo.bit_rate);
        if (Array.isArray(extraVideo.bitRateList)) lists.push(extraVideo.bitRateList);
      }
      let sniffedList = [];
      const isMainVideo = !media || !media.video || video_obj === media.video || !!(video_obj.uri && media.video.uri && video_obj.uri === media.video.uri);
      try {
        sniffedList = isMainVideo ? getSniffedVideoList(media?.awemeId) || [] : [];
      } catch {
      }
      sniffedList.forEach((sv) => {
        if (Array.isArray(sv.bit_rate)) lists.push(sv.bit_rate);
        if (Array.isArray(sv.bitRateList)) lists.push(sv.bitRateList);
      });
      lists.forEach((lst) => lst.forEach((br) => pushBr(br, 2)));
      const pushTopAddr = (addrField, sizeField, h265Flag) => {
        const directUrls = this._extract_direct_urls(addrField);
        if (!directUrls.length) return;
        const obj = addrField && !Array.isArray(addrField) && typeof addrField === "object" ? addrField : null;
        const w = toNum(obj?.width) || vw0;
        const h = toNum(obj?.height) || vh0;
        const size = toNum(sizeField) || toNum(obj?.data_size) || toNum(obj?.dataSize);
        const sizeBr = size > 0 && durSec > 0 ? size * 8 / durSec : 0;
        items.push({
          directUrls: this._order_mirror_urls(Array.from(new Set(directUrls))),
          apiUrls: [],
          uri: typeof obj?.uri === "string" ? obj.uri : typeof extraVideo?.play_addr?.uri === "string" ? extraVideo.play_addr.uri : typeof video_obj.uri === "string" ? video_obj.uri : "",
          width: w,
          height: h,
          shortSide: w && h ? Math.min(w, h) : 0,
          size,
          declaredBr: sizeBr,
          realBr: sizeBr,
          effectiveBitrate: sizeBr,
          fps: toNum(video_obj.fps),
          qualityType: 0,
          gearName: h265Flag === true ? "top_h265" : "top_play",
          isDash: false,
          isH265: h265Flag,
          isOrigin: false,
          tier: 1
        });
      };
      pushTopAddr(video_obj.playAddr, video_obj.playAddrSize || video_obj.dataSize, video_obj.isH265 === 1 || video_obj.isH265 === true ? true : null);
      pushTopAddr(video_obj.playAddrH265, video_obj.playAddrH265Size, true);
      if (extraVideo && typeof extraVideo === "object") {
        if (extraVideo.play_addr) pushTopAddr(extraVideo.play_addr, extraVideo.play_addr.data_size, extraVideo.play_addr.is_h265 === 1 || extraVideo.play_addr.is_h265 === true ? true : null);
        if (extraVideo.play_addr_265) pushTopAddr(extraVideo.play_addr_265, extraVideo.play_addr_265.data_size, true);
        if (extraVideo.play_addr_h264) pushTopAddr(extraVideo.play_addr_h264, extraVideo.play_addr_h264.data_size, false);
        if (extraVideo.download_addr && !extraVideo.play_addr) pushTopAddr(extraVideo.download_addr, extraVideo.download_addr.data_size, null);
      }
      sniffedList.forEach((sv) => {
        if (sv.play_addr || Array.isArray(sv.playAddr)) pushTopAddr(sv.play_addr || sv.playAddr, sv.play_addr?.data_size, sv.is_h265 === 1 || sv.isH265 === 1 ? true : null);
        if (sv.play_addr_265) pushTopAddr(sv.play_addr_265, sv.play_addr_265?.data_size, true);
        if (sv.playAddrH265 && sv.playAddrH265.length) pushTopAddr(sv.playAddrH265, sv.playAddrH265Size, true);
      });
      return items;
    }
    /**
     * 从 video 对象挑选最高画质地址列表。
     * 关键规则：优先使用所选档位的真实 CDN 直链（playAddr / play_addr.url_list），playApi 调度接口仅作兜底。
     */
    /**
     * 获取适合桌面网页下载上下文的 User-Agent：优先使用当前浏览器自身的桌面 UA（Edge/Chrome 最新版本自然跟随），
     * 非桌面环境或未定义 navigator 时回退到新版 Edge 桌面 UA。避免用移动端 UA 拉 PC 签名直链导致 403。
     */
    _get_desktop_ua() {
      try {
        const ua = typeof navigator !== "undefined" && navigator.userAgent ? String(navigator.userAgent) : "";
        if (ua && !/Mobile|Android|iPhone|iPad|iPod/i.test(ua)) return ua;
      } catch {
      }
      return "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Edg/134.0.0.0";
    }
    /**
     * 解析作品原始母版与全量码率档位信息。
     * 关键点：ratio=default 并非总是原画母版——部分作品（如 4K 视频）的默认播放档是 720p，
     * ratio=default 会只返回 1.8MB 的 720p 流。因此这里并行完成两件事：
     * 1) 用免签名详情接口（api.amemv.com / aweme.snssdk.com detail，aid=6383 + device_platform=web 完整参数）
     *    拉取完整 bit_rate 档位表（严格校验返回 aweme_id 与请求一致，杜绝推荐流串片），合并 4K/H.265 隐藏高档位；
     * 2) 对 ratio=default 做 1 字节 Range 探测拿到真实文件总字节数与最终 CDN 签名直链。
     * 上层 _pick_video_urls 再依据实测体积与分辨率决定谁排第一。全程有超时保护，失败自动降级。
     */
    _resolve_origin_master_info(video_obj, media) {
      if (!video_obj) return Promise.resolve(null);
      if (!this._origin_master_cache) this._origin_master_cache = /* @__PURE__ */ new Map();
      const awemeId = media && media.awemeId != null ? String(media.awemeId) : "";
      const isMainVideo = !media || !media.video || video_obj === media.video || !!(video_obj.uri && media.video.uri && video_obj.uri === media.video.uri);
      const cacheKey = isMainVideo ? "main:" + (awemeId || video_obj.uri || "") : "sub:" + (video_obj.uri || Math.random());
      const now = Date.now();
      const cached = this._origin_master_cache.get(cacheKey);
      if (cached && now - cached.ts < 3e5) return cached.promise;
      const withTimeout = (p, ms, fallback = null) => new Promise((resolve) => {
        const t = setTimeout(() => resolve(fallback), ms);
        Promise.resolve(p).then((v) => {
          clearTimeout(t);
          resolve(v !== undefined ? v : fallback);
        }, () => {
          clearTimeout(t);
          resolve(fallback);
        });
      });
      const firstNonNull = (promises) => new Promise((resolve) => {
        let pending = promises.length;
        let settled = false;
        if (!pending) {
          resolve(null);
          return;
        }
        promises.forEach((p) => {
          Promise.resolve(p).then((v) => {
            if (settled) return;
            if (v) {
              settled = true;
              resolve(v);
            } else if (--pending === 0) {
              settled = true;
              resolve(null);
            }
          }, () => {
            if (!settled && --pending === 0) {
              settled = true;
              resolve(null);
            }
          });
        });
      });
      const promise = (async () => {
        const vidRe = /^v[0-9a-zA-Z]{20,39}$/;
        const localVids = [];
        const shareVids = [];
        const addTo = (arr, val) => {
          if (typeof val !== "string" || !val) return;
          const s3 = val.trim();
          if (vidRe.test(s3)) {
            if (!arr.includes(s3)) arr.push(s3);
            return;
          }
          const m3 = s3.match(/[?&]video_id=([^&\s"'<>]+)/);
          if (m3) {
            try {
              addTo(arr, decodeURIComponent(m3[1]));
            } catch {
            }
          }
        };
        addTo(localVids, video_obj.playApi);
        addTo(localVids, video_obj.playApiH265);
        addTo(localVids, video_obj.uri);
        [video_obj.playAddr, video_obj.playAddrH265].forEach((arr) => {
          if (Array.isArray(arr)) arr.forEach((x2) => addTo(localVids, x2?.src || x2?.url || x2));
        });
        if (Array.isArray(video_obj.bitRateList)) {
          [...video_obj.bitRateList].sort((a3, b) => (b.bitRate || b.realBitrate || 0) - (a3.bitRate || a3.realBitrate || 0)).slice(0, 5).forEach((br) => {
            addTo(localVids, br?.uri);
            addTo(localVids, br?.playApi);
          });
        }
        try {
          const sniffed = getSniffedVideoList(awemeId) || [];
          sniffed.forEach((sv) => {
            addTo(localVids, sv?.play_addr?.uri);
            const uls = sv?.play_addr?.url_list;
            if (Array.isArray(uls)) uls.forEach((u3) => addTo(localVids, u3));
          });
        } catch {
        }

        // 1) 全量详情拉取任务
        const detailTask = (async () => {
          if (!awemeId || !isMainVideo) return null;
          const qs = "aweme_id=" + encodeURIComponent(awemeId) + "&aid=6383&device_platform=web&version_code=190500&version_name=19.5.0";
          const apiUrls = ["https://api.amemv.com/aweme/v1/aweme/detail/?" + qs, "https://aweme.snssdk.com/aweme/v1/aweme/detail/?" + qs];
          const desktopUa = this._get_desktop_ua();
        // 兼容 GM 端部分管理器忽略自定义 User-Agent：请求头同时带桌面 Referer，接口对桌面 UA 已实测全量返回 bit_rate
          const parseVideo = (txt) => {
            if (!txt || typeof txt !== "string") return null;
            try {
              const data = JSON.parse(txt);
              const d = data?.aweme_detail;
              if (!d || !d.video || typeof d.video !== "object") return null;
              // 严格核对作品 ID，绝不允许串片
              if (String(d.aweme_id || "") !== String(awemeId)) return null;
              const v3 = d.video;
              if (!Array.isArray(v3.bit_rate) && !v3.play_addr && !v3.playAddr) return null;
              return v3;
            } catch {
              return null;
            }
          };
          const tasks = [];
          const abortAllLosers = () => {
            ctrls.forEach((c) => {
              try {
                c.abort();
              } catch {
              }
            });
          };
          const ctrls = [];
          const hasGm = !!this.downloader._get_gm?.();
          if (hasGm) {
            apiUrls.forEach((u3) => {
              const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
              if (ctrl) ctrls.push(ctrl);
              tasks.push(this.downloader.fetch_blob_via_gm(u3, {
                responseType: "text",
                timeout: 6500,
                signal: ctrl ? ctrl.signal : null,
                headers: { "User-Agent": desktopUa, "Referer": "https://www.douyin.com/" }
              }).then((r3) => r3 && r3.ok && r3.text ? parseVideo(r3.text) : null).catch(() => null));
            });
          }
          // 仅在 GM 不可用时回退原生 fetch（接口不带 CORS 头，有 GM 时直连避免控制台 CORS 报错）
          if (!hasGm && typeof fetch === "function") {
            apiUrls.forEach((u3) => {
              const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
              if (ctrl) ctrls.push(ctrl);
              tasks.push(fetch(u3, { credentials: "omit", signal: ctrl ? ctrl.signal : undefined }).then((r3) => r3 && r3.ok ? r3.text() : "").then(parseVideo).catch(() => null));
            });
          }
          if (!tasks.length) return null;
          // 任一镜像返回有效且 ID 匹配的详情后立即中止其余竞争请求，避免后台多余拉取
          return await withTimeout(firstNonNull(tasks).then((v3) => {
            if (v3) abortAllLosers();
            return v3;
          }), 6500, null);
        })();

        // 2) ratio=default 母版大小探测任务（只取 1 字节 + Content-Range，不解全文件）
        const probeMasterForVid = (vid) => {
          const e3 = encodeURIComponent(vid);
          const candidates = [
            "https://www.iesdouyin.com/aweme/v1/play/?video_id=" + e3 + "&ratio=default&line=0&is_play_url=1",
            "https://aweme.snssdk.com/aweme/v1/play/?video_id=" + e3 + "&ratio=default&line=0"
          ];
          return (async () => {
            for (const u3 of candidates) {
              try {
                const p = await withTimeout(this.downloader._probe_url(u3, { headerTimeout: 5e3, gmTimeout: 6e3 }), 5600, null);
                if (p && p.ok && (Number(p.totalSize) > 1 || p.finalUrl)) return { ...p, probedVid: vid, probedFrom: u3 };
              } catch {
              }
            }
            return null;
          })();
        };

        const localProbeTask = localVids.length > 0 ? probeMasterForVid(localVids[0]) : Promise.resolve(null);
        const detailVideo = await withTimeout(detailTask, 6800, null);
        let detailVid = "";
        if (detailVideo) {
          const candUri = detailVideo.play_addr?.uri || detailVideo.playAddr?.uri || detailVideo.uri || "";
          if (vidRe.test(candUri)) detailVid = candUri;
        }
        let probeInfo = await withTimeout(localProbeTask, 6500, null);
        const probedVid = probeInfo?.probedVid || "";
        const needDetailProbe = detailVid && detailVid !== probedVid && (detailVid === localVids[0] || !probeInfo || Number(probeInfo.totalSize) <= 1);
        if (needDetailProbe) {
          const p2 = await probeMasterForVid(detailVid);
          if (p2 && (!probeInfo || Number(p2.totalSize || 0) > 1)) probeInfo = p2;
        }

        // 分享页补充 video_id（仅本地与详情都没拿到 video_id 时才拉，避免无谓请求）
        if (!localVids.length && !detailVid && awemeId) {
          try {
            const shareUrl = "https://www.iesdouyin.com/share/video/" + encodeURIComponent(awemeId) + "/";
            const gmRes = await withTimeout(this.downloader.fetch_blob_via_gm(shareUrl, {
              responseType: "text",
              timeout: 5e3,
              headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" }
            }), 5500, null);
            if (gmRes && gmRes.ok && gmRes.text) {
              const html = gmRes.text;
              const re1 = /"uri"\s*:\s*"(v[0-9a-zA-Z]{20,39})"/g;
              const re2 = /video_id=(v[0-9a-zA-Z]{20,39})/g;
              let m3;
              while ((m3 = re1.exec(html))) addTo(shareVids, m3[1]);
              while ((m3 = re2.exec(html))) addTo(shareVids, m3[1]);
            }
          } catch {
          }
        }

        const mergedVids = [];
        if (detailVid) addTo(mergedVids, detailVid);
        localVids.forEach((v3) => addTo(mergedVids, v3));
        shareVids.forEach((v3) => addTo(mergedVids, v3));
        const masterUrls = [];
        if (probeInfo && probeInfo.finalUrl && Number(probeInfo.totalSize) > 1) {
          masterUrls.push(this._norm_url(probeInfo.finalUrl));
        }
        mergedVids.slice(0, 2).forEach((vid) => {
          const e3 = encodeURIComponent(vid);
          masterUrls.push("https://www.iesdouyin.com/aweme/v1/play/?video_id=" + e3 + "&ratio=default&line=0&is_play_url=1");
          masterUrls.push("https://www.iesdouyin.com/aweme/v1/play/?video_id=" + e3 + "&ratio=default&line=0");
          masterUrls.push("https://aweme.snssdk.com/aweme/v1/play/?video_id=" + e3 + "&ratio=default&line=0");
        });
        const durMs = Number(video_obj.duration || detailVideo?.duration || 0);
        const durSec = durMs > 1e3 ? durMs / 1e3 : durMs;
        const minVideoBytes = Math.max(65536, Math.round((durSec > 0 ? durSec : 5) * 20 * 1024));
        const result = {
          masterUrls: Array.from(new Set(masterUrls.filter(Boolean))),
          vids: mergedVids,
          extraDirectUrls: [],
          detailVideo: detailVideo || null,
          masterProbedSize: probeInfo && Number(probeInfo.totalSize) > 1 ? Number(probeInfo.totalSize) : 0,
          masterProbedUrl: probeInfo?.finalUrl || "",
          minVideoBytes
        };
        // 若本次网络失败导致详情与母版探测都没拿到，缩短缓存有效期（20 秒后重试），避免把失败结果锁死 5 分钟
        if (!result.detailVideo && !result.masterProbedSize) {
          const entry = this._origin_master_cache.get(cacheKey);
          if (entry && entry.promise === promiseRef) entry.ts = Date.now() - 28e4;
        }
        console.log("[dy-dl] 母版与全量详情解析完成:", {
          detail档位: detailVideo?.bit_rate?.length || 0,
          母版探测大小MB: result.masterProbedSize ? (result.masterProbedSize / 1048576).toFixed(2) : "未知",
          vids: mergedVids
        });
        return result;
      })();
      const promiseRef = promise;
      this._origin_master_cache.set(cacheKey, { ts: now, promise });
      promise.catch(() => {
        const entry = this._origin_master_cache.get(cacheKey);
        if (entry && entry.promise === promiseRef) this._origin_master_cache.delete(cacheKey);
      });
      return promise;
    }
    _pick_video_urls(video_obj, media, originExtra = null) {
      if (!video_obj) return { urls: [], expectedSize: 0, label: "", minVideoBytes: 0 };
      const mode = Config.global.features.download_video_mode || "max";
      const codecPref = Config.global.features.video_download_codecs || "h265_prefer";
      const extraVideo = originExtra && originExtra.detailVideo ? originExtra.detailVideo : null;
      let items = this._collect_video_candidates(video_obj, media, extraVideo);
      const allNonDash = items.filter((it) => !it.isDash && it.directUrls.length > 0);
      let pool = allNonDash.slice();
      if (pool.length === 0) pool = items.filter((it) => it.directUrls.length > 0);
      if (pool.length === 0) pool = items.filter((it) => it.apiUrls.length > 0);
      if (codecPref !== "default") {
        if (codecPref.includes("h265")) {
          const matched = pool.filter((it) => it.isH265 === true);
          if (matched.length > 0) pool = matched;
          else if (!codecPref.endsWith("_prefer")) console.warn("[dy-dl] 未找到明确 H.265 档位，保留其他高码率档位继续按画质排序");
        } else if (codecPref.includes("h264")) {
          const matched = pool.filter((it) => it.isH265 === false);
          if (matched.length > 0) pool = matched;
        }
      }
      const shortOf = (it) => it.shortSide || (it.width && it.height ? Math.min(it.width, it.height) : 0);
      const explicitResMode = ["1080P", "720P", "540P", "360P", "2K", "4K"].includes(mode);
      if (explicitResMode) {
        const shortMap = { "1080P": 1080, "720P": 720, "540P": 540, "360P": 360, "2K": 1440, "4K": 2160 };
        const targetShort = shortMap[mode];
        const kwMap = { "1080P": ["1080"], "720P": ["720"], "540P": ["540"], "360P": ["360"], "2K": ["2k", "2048", "1440"], "4K": ["4k", "4096", "2160", "3840"] };
        const kws = (kwMap[mode] || []).map((k3) => k3.toLowerCase());
        const matched = pool.filter((it) => {
          const gn = (it.gearName || "").toLowerCase();
          if (kws.some((kw) => gn.includes(kw))) return true;
          const s3 = shortOf(it);
          if (!s3) return false;
          if (mode === "2K") return s3 >= 1300 && s3 <= 1500;
          if (mode === "4K") return s3 >= 2000;
          return Math.abs(s3 - targetShort) <= 36;
        });
        if (matched.length > 0) pool = matched;
      }
      const areaOf = (it) => (it.width || 0) * (it.height || 0);
      pool = [...pool];
      if (mode === "min") {
        pool.sort((a3, b) => areaOf(a3) - areaOf(b) || shortOf(a3) - shortOf(b) || a3.effectiveBitrate - b.effectiveBitrate);
      } else if (mode === "min_file") {
        pool.sort((a3, b) => (a3.size || Number.MAX_SAFE_INTEGER) - (b.size || Number.MAX_SAFE_INTEGER) || a3.effectiveBitrate - b.effectiveBitrate);
      } else if (mode === "max_file") {
        pool.sort((a3, b) => b.size - a3.size || b.effectiveBitrate - a3.effectiveBitrate || areaOf(b) - areaOf(a3));
      } else {
        pool.sort((a3, b) => shortOf(b) - shortOf(a3) || b.effectiveBitrate - a3.effectiveBitrate || b.size - a3.size || (b.isOrigin ? 1 : 0) - (a3.isOrigin ? 1 : 0) || b.qualityType - a3.qualityType || b.fps - a3.fps || b.tier - a3.tier);
      }
      const best = pool[0] || null;
      const hasMaster = !!(originExtra && Array.isArray(originExtra.masterUrls) && originExtra.masterUrls.length > 0);
      const masterSize = Number(originExtra?.masterProbedSize || 0);
      const poolMaxShort = pool.reduce((mx, it) => Math.max(mx, shortOf(it)), 0);

      // 判断 ratio=default 实测文件是否只是某个普通转码档（通过精确字节数匹配档位表中的 data_size）
      let matchedMasterGear = null;
      if (masterSize > 1024) {
        const tol = Math.max(256, masterSize * 4e-3);
        const sizeMatches = allNonDash.filter((g) => g.size > 0 && Math.abs(g.size - masterSize) <= tol);
        if (sizeMatches.length) {
          sizeMatches.sort((a3, b) => shortOf(b) - shortOf(a3) || b.effectiveBitrate - a3.effectiveBitrate);
          matchedMasterGear = sizeMatches[0];
        }
      }
      // 智能决定母版与高档位谁排第一：
      // - 若 ratio=default 明显小于最高档位（如 1.88MB vs 4.09MB），或字节数恰好等于某个较低分辨率档位（如 720p），则高档位优先；
      // - 若 ratio=default 匹配不到普通转码档（独有的原始母版流，如 8.57MB）且不比最高档位小，则母版优先。
      let preferMaster = false;
      if (hasMaster && !["min", "min_file"].includes(mode) && !explicitResMode) {
        if (masterSize > 1024) {
          const sizeClearlySmaller = !!(best && best.size > 0 && masterSize < best.size * 0.85);
          const matchedShort = matchedMasterGear ? shortOf(matchedMasterGear) : 0;
          const knownLowerGear = !!(matchedShort > 0 && poolMaxShort > matchedShort + 36);
          if (mode === "max_file") {
            preferMaster = !!(best && best.size > 0 ? masterSize >= best.size * 0.98 : true);
          } else {
            preferMaster = !(sizeClearlySmaller || knownLowerGear);
          }
        } else {
          // 母版探测失败时：若已知存在 4K 档位，优先下已知的 4K 档位（母版仍排在备用候选里）；否则按原逻辑母版优先
          preferMaster = !(best && poolMaxShort >= 2e3);
        }
      }

      const allUrls = [];
      const pushU = (u3) => {
        const n = this._norm_url(u3);
        if (n && !allUrls.includes(n)) allUrls.push(n);
      };
      if (preferMaster) {
        originExtra.masterUrls.forEach(pushU);
        if (Array.isArray(originExtra.extraDirectUrls)) originExtra.extraDirectUrls.forEach(pushU);
        pool.forEach((it) => it.directUrls.forEach(pushU));
      } else {
        if (originExtra && Array.isArray(originExtra.extraDirectUrls) && !["min", "min_file"].includes(mode)) {
          originExtra.extraDirectUrls.forEach(pushU);
        }
        pool.forEach((it) => it.directUrls.forEach(pushU));
        // 母版 URL 放在高档位全部镜像之后、低档位 ratio 调度接口之前作为强力备用
        if (hasMaster && !["min", "min_file"].includes(mode)) {
          originExtra.masterUrls.forEach(pushU);
        }
      }
      const ratioOf = (it) => {
        const s3 = shortOf(it);
        if (s3 >= 2e3) return "2160p";
        if (s3 >= 1300) return "2k";
        if (s3 >= 1e3) return "1080p";
        if (s3 >= 650) return "720p";
        return "540p";
      };
      pool.slice(0, 4).forEach((it) => {
        if (it.uri) {
          const vid = encodeURIComponent(it.uri);
          pushU("https://www.iesdouyin.com/aweme/v1/play/?video_id=" + vid + "&ratio=" + ratioOf(it) + "&line=0&is_play_url=1");
          pushU("https://aweme.snssdk.com/aweme/v1/play/?video_id=" + vid + "&ratio=" + ratioOf(it) + "&line=0&is_play_url=1");
        }
      });
      pool.forEach((it) => it.apiUrls.forEach(pushU));
      if (codecPref === "default" || codecPref.includes("h265")) {
        if (video_obj.playApiH265) pushU(video_obj.playApiH265);
      }
      if (codecPref === "default" || codecPref.includes("h264") || allUrls.length === 0) {
        if (video_obj.playApi) pushU(video_obj.playApi);
      }
      let expectedSize = best ? best.size || 0 : 0;
      if (preferMaster) {
        expectedSize = masterSize > 1024 ? masterSize : 0;
      } else if (!expectedSize && pool.length > 1) {
        const topSized = pool.slice(0, 5).map((it) => it.size || 0).filter((s3) => s3 > 0);
        if (topSized.length) expectedSize = Math.min(...topSized);
      }
      if (allUrls.length === 0) {
        const fallback = this._get_video_urls_default(video_obj);
        return { urls: fallback, expectedSize: 0, label: "", minVideoBytes: 0 };
      }
      const minVideoBytes = originExtra && originExtra.minVideoBytes ? originExtra.minVideoBytes : 0;
      if (preferMaster) {
        console.log("[dy-dl] 择优结果：ratio=default 原始母版优先", { 母版大小MB: (masterSize / 1048576).toFixed(2), 最高档位: best?.gearName || "", 最高档位大小MB: best ? (best.size / 1048576).toFixed(2) : "" });
        return { urls: allUrls, expectedSize, label: "原画母版", minVideoBytes };
      }
      if (best) {
        console.log("[dy-dl] 择优结果：高码率档位优先（母版仅作备用）", {
          原因: explicitResMode ? "用户指定分辨率" : matchedMasterGear && shortOf(matchedMasterGear) < poolMaxShort ? "ratio=default 实测仅为低档位(" + (matchedMasterGear.gearName || shortOf(matchedMasterGear)) + ")" : "高档位体积更大或母版大小未知",
          gearName: best.gearName,
          分辨率: best.width + "x" + best.height,
          编码: best.isH265 === true ? "H.265" : best.isH265 === false ? "H.264" : "未知",
          码率kbps: Math.round(best.effectiveBitrate / 1e3),
          大小MB: (best.size / 1048576).toFixed(2),
          母版实测MB: masterSize ? (masterSize / 1048576).toFixed(2) : "未知",
          候选数: pool.length
        });
      }
      let label = "";
      if (best) {
        const parts = [];
        const s3 = shortOf(best);
        if (s3 >= 2e3) parts.push("4K");
        else if (s3 > 0) parts.push(s3 + "P");
        if (best.isH265 === true) parts.push("H.265");
        else if (best.isH265 === false) parts.push("H.264");
        if (best.effectiveBitrate > 0) parts.push((best.effectiveBitrate / 1e6).toFixed(1) + "Mbps");
        label = parts.join(" ");
      }
      return { urls: allUrls, expectedSize, label, minVideoBytes };
    }
    /**
     * 从 video 对象上取得所有 url，支持分辨率策略 + 编码偏好
     */
    _get_video_urls(video_obj, media) {
      return this._pick_video_urls(video_obj, media).urls;
    }
    /** 默认兜底 URL 提取逻辑（同样直链优先，playApi 排最后） */
    _get_video_urls_default(video_obj) {
      const direct = [];
      const api = [];
      const pushD = (u3) => {
        const n = this._norm_url(u3);
        if (n && !direct.includes(n)) direct.push(n);
      };
      const pushA = (u3) => {
        const n = this._norm_url(u3);
        if (n && !api.includes(n)) api.push(n);
      };
      this._extract_direct_urls(video_obj.playAddr).forEach(pushD);
      this._extract_direct_urls(video_obj.playAddrH265).forEach(pushD);
      this._extract_direct_urls(video_obj.play_addr).forEach(pushD);
      this._extract_direct_urls(video_obj.play_addr_265).forEach(pushD);
      const brList = [...Array.isArray(video_obj.bitRateList) ? video_obj.bitRateList : [], ...Array.isArray(video_obj.bit_rate) ? video_obj.bit_rate : []];
      brList.filter((x2) => x2 && String(x2.format || "").toLowerCase() !== "dash").forEach((x2) => {
        this._extract_direct_urls(x2.playAddr).forEach(pushD);
        this._extract_direct_urls(x2.play_addr).forEach(pushD);
      });
      if (video_obj.playApiH265) pushA(video_obj.playApiH265);
      if (video_obj.playApi) pushA(video_obj.playApi);
      brList.forEach((x2) => {
        const u3 = x2?.playApi || x2?.play_api;
        if (u3) pushA(u3);
      });
      if (direct.length === 0 && api.length === 0) {
        this._extract_direct_urls(video_obj.downloadAddr || video_obj.download_addr).forEach(pushD);
      }
      return [...direct, ...api];
    }
    /**
     * 抖音作品有两种形式：
     * 1. 单图、单视频
     * 2. 图集
     *
     * 如果是图集形式，必须从 images 这个数组里面取字段，其他字段都有可能是 fallback 值
     */
    async _download_media_logic(media, options = {}) {
      const { toastTarget = null, toast = null, toastPrefix = "", alertOnFail = true } = options;
      if (!media) {
        if (alertOnFail) alert("[dy-dl]无当前媒体信息");
        return { ok: false, reason: "missing_media" };
      }
      const { video, images } = media;
      const filename_base = this._build_filename(media);
      const isAlbum = Array.isArray(images) && images.length > 0;
      const total = isAlbum ? images.length : 1;
      const scopedToast = toast || createToast(toastTarget, 5e3);
      const toastUpdate = /* @__PURE__ */ __name((msg, dur = 5e3) => {
        const p3 = toastPrefix ? toastPrefix + " " + msg : msg;
        scopedToast.update(p3, dur);
      }, "toastUpdate");
      try {
        this.downloader.set_stage?.((toastPrefix ? String(toastPrefix).trim() + " " : "") + "正在准备下载…");
      } catch {
      }
      if (isAlbum) {
        let downloadedCount = 0;
        let lastError2 = "";
        for (let idx = 0; idx < images.length; idx++) {
          toastUpdate("下载图集 (" + (idx + 1) + "/" + total + ")");
          const item = images[idx];
          const fn = filename_base + "_" + (idx + 1);
          if (item.video) {
            const pickedItem = this._pick_video_urls(item.video, media);
            const urls = pickedItem.urls;
            if (urls.length > 0) {
              const dl = await this.downloader.download_file_with_error(urls[0], fn, urls, { silent: !alertOnFail, media, mediaType: "video", expectedVideoSize: pickedItem.expectedSize, minVideoBytes: pickedItem.minVideoBytes, progressLabel: "图集视频 " + (idx + 1) + "/" + total, statusPrefix: toastPrefix });
              if (dl.ok) downloadedCount++;
              else lastError2 = lastError2 || dl.error_msg;
            } else {
              lastError2 = lastError2 || "未找到视频地址";
            }
            continue;
          }
          const img_urls = item.urlList?.filter(Boolean) || item.downloadUrlList?.filter(Boolean);
          if (img_urls?.length > 0) {
            const dl = await this.downloader.download_file_with_error(img_urls[0], fn, img_urls, { silent: !alertOnFail, media, mediaType: "image", progressLabel: "图集图片 " + (idx + 1) + "/" + total, statusPrefix: toastPrefix });
            if (dl.ok) downloadedCount++;
            else lastError2 = lastError2 || dl.error_msg;
          } else {
            lastError2 = lastError2 || "未找到图片地址";
          }
        }
        toastUpdate("图集下载完成");
        if (downloadedCount === 0 && images.length > 0) {
          if (alertOnFail) alert("[dy-dl]图集下载失败");
          return { ok: false, reason: "no_valid_media", message: lastError2 || "图集下载失败" };
        }
        return { ok: downloadedCount > 0 };
      }
      const modeNow = Config.global.features.download_video_mode || "max";
      let originExtra = null;
      if (!["min", "min_file"].includes(modeNow)) {
        toastUpdate("正在解析原画母版地址...");
        try {
          originExtra = await this._resolve_origin_master_info(video, media);
        } catch (e3) {
          console.warn("[dy-dl] 获取原画母版地址异常，使用候选直链:", e3);
        }
      }
      const pickedVideo = this._pick_video_urls(video, media, originExtra);
      const video_urls = pickedVideo.urls;
      toastUpdate("正在下载" + (pickedVideo.label ? "(" + pickedVideo.label + ")" : "") + "...");
      let lastError;
      if (video_urls.length > 0) {
        const dl = await this.downloader.download_file_with_error(video_urls[0], filename_base, video_urls, { silent: !alertOnFail, media, mediaType: "video", expectedVideoSize: pickedVideo.expectedSize, minVideoBytes: pickedVideo.minVideoBytes, progressLabel: pickedVideo.label || "原画视频", statusPrefix: toastPrefix });
        if (dl.ok) {
          const sizeText = dl.savedSize ? " · " + (dl.savedSize >= 1048576 ? (dl.savedSize / 1048576).toFixed(2) + "MB" : Math.round(dl.savedSize / 1024) + "KB") : "";
          toastUpdate("下载完成" + sizeText + (!sizeText && pickedVideo.label ? " · " + pickedVideo.label : ""), 6e3);
          return { ok: true };
        }
        lastError = dl.error_msg;
      } else {
        lastError = "未找到视频地址";
      }
      if (alertOnFail) alert("[dy-dl]无法下载当前媒体");
      return { ok: false, reason: "no_valid_media", message: lastError || "无法下载当前媒体" };
    }
    // 显示媒体详情
    async show_media_details() {
      if (!this.current_media) {
        alert("[dy-dl]无当前媒体信息");
        return;
      }
      const modal = new Modal((_root, overlay) => {
        overlay.style.zIndex = "999999";
        if (document.fullscreenElement) document.fullscreenElement.appendChild(overlay);
      });
      modal.root.style.cssText = "width:800px;max-width:94vw;max-height:88vh;background:transparent;box-shadow:none;border-radius:8px;overflow:auto;-webkit-overflow-scrolling:touch";
      const filenameBase = this._build_filename(this.current_media);
      try {
        const { MediaDetailModalApp: MediaDetailModalApp2 } = await Promise.resolve().then(() => (init_MediaDetailModal(), MediaDetailModal_exports));
        G(/* @__PURE__ */ u3(MediaDetailModalApp2, { media: this.current_media, filenameBase }), modal.root);
      } catch (e3) {
        console.error("[dy-dl] 媒体详情组件加载失败", e3);
        modal.root.textContent = "组件加载失败，请刷新重试";
      }
    }
    async open_config_modal() {
      const modal = new Modal((_root, overlay) => {
        overlay.style.zIndex = "999999";
        if (document.fullscreenElement) document.fullscreenElement.appendChild(overlay);
      });
      modal.root.style.cssText = "width:650px;max-width:94vw;max-height:88vh;background:transparent;box-shadow:none;border-radius:8px;overflow:auto;-webkit-overflow-scrolling:touch";
      try {
        const { ConfigModalApp: ConfigModalApp2 } = await Promise.resolve().then(() => (init_ConfigModal(), ConfigModal_exports));
        G(/* @__PURE__ */ u3(ConfigModalApp2, { config: Config.global, modal }), modal.root);
      } catch (e3) {
        console.error("[dy-dl] 配置组件加载失败", e3);
        modal.root.textContent = "组件加载失败";
      }
    }
    init() {
      this._start_detect_player_change();
    }
  };
  __name(_MediaHandler, "MediaHandler");
  var MediaHandler = _MediaHandler;

  // src/handlers/VideoHandler.ts
  init_string();
  var _VideoHandler = class _VideoHandler {
    constructor() {
    }
    /** 获取当前可见的视频元素 */
    getVideoElement() {
      return readPlayerVideoElement(getDouyinPlayer());
    }
    /** 复制当前视频帧到剪贴板 */
    async copy_current_frame() {
      const video = this.getVideoElement();
      if (!video) {
        alert("未找到视频元素");
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);
        const blob = await new Promise((r3) => canvas.toBlob((b) => r3(b), "image/png"));
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      } catch (e3) {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);
        const url = canvas.toDataURL("image/png");
        const img = new Image();
        img.src = url;
        document.body.appendChild(img);
        Object.assign(img.style, { position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 999999, maxWidth: "90vw", maxHeight: "90vh" });
        img.onclick = () => img.remove();
        console.error("复制帧失败(已显示图像):", e3);
      }
    }
    /** 下载当前视频帧 */
    async download_current_frame() {
      const video = this.getVideoElement();
      if (!video) {
        alert("未找到视频元素");
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0);
      const blob = await new Promise((r3) => canvas.toBlob((b) => r3(b), "image/png"));
      const link = document.createElement("a");
      link.download = normalizeFilename("frame_" + Date.now() + ".png");
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    }
  };
  __name(_VideoHandler, "VideoHandler");
  var VideoHandler = _VideoHandler;

  // src/handlers/DanmakuHandler.ts
  var _DanmakuHandler = class _DanmakuHandler {
    /** 获取弹幕列表 */
    getDanmakuList(player) {
      return player?.danmaku?.main?.data || [];
    }
    /** 获取视频宽高 */
    getMediaSize(player) {
      const legacy = { width: player?.sizeInfo?.width, height: player?.sizeInfo?.height };
      if (legacy.width && legacy.height) return { width: legacy.width, height: legacy.height };
      const size = readPlayerVideoSize(player);
      if (size) return size;
      return { width: 1920, height: 1080 };
    }
    /** 毫秒转 ASS 时间格式 */
    msToAssTime(ms) {
      const totalSec = ms / 1e3;
      const h3 = Math.floor(totalSec / 3600);
      const m3 = Math.floor(totalSec % 3600 / 60);
      const s5 = totalSec % 60;
      return `${h3}:${String(m3).padStart(2, "0")}:${s5.toFixed(2).padStart(5, "0")}`.replace(/^0:/, "");
    }
    /**
     * 将弹幕数据转换为 ASS 文件内容
     */
    convertDanmakuToAss(list, options = {}) {
      const { title = "", playResX = 1920, playResY = 1080 } = options;
      const header = `[Script Info]
ScriptType: v4.00+
PlayResX: ${playResX}
PlayResY: ${playResY}
Title: ${title}
Collisions: Normal

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,20,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,10,0

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;
      const events = list.map((d3) => {
        const time = d3.time ?? 0;
        const content = d3.content ?? "";
        const start = this.msToAssTime(time);
        const end = this.msToAssTime(time + 3e3);
        return `Dialogue: 0,${start},${end},Default,,0,0,0,,${content}`;
      }).join("\n");
      return header + "\n" + events;
    }
    /**
     * 获取弹幕 ASS 文件内容
     */
    getDanmakuAssFileContent(player) {
      const list = this.getDanmakuList(player);
      if (!list || list.length === 0) {
        alert(isNewPlayer(player) ? "[dy-dl]新版播放器弹幕功能正在适配中" : "当前视频弹幕为空，或者未加载完成");
        return;
      }
      const size = this.getMediaSize(player);
      return this.convertDanmakuToAss(list, {
        title: "download from https://github.com/zhzLuke96/douyin-dl-user-js",
        playResX: size.width,
        playResY: size.height
      });
    }
  };
  __name(_DanmakuHandler, "DanmakuHandler");
  var DanmakuHandler = _DanmakuHandler;

  // src/index.ts
  try {
    install_video_sniffer();
  } catch (e3) {
    console.warn("[dy-dl] 视频源嗅探初始化失败（不影响原有下载）:", e3);
  }
  var downloader = new Downloader();
  var mediaHandler = new MediaHandler(downloader);
  var videoHandler = new VideoHandler();
  var danmakuHandler = new DanmakuHandler();
  var domPatcher = new DOMPatcher({
    downloader,
    mediaHandler,
    videoHandler,
    danmakuHandler
  });
  try {
    localStorage.removeItem("__douyin-dl-history__");
  } catch {
  }
  mediaHandler.init();
// ===============================
// Via浏览器优化：大号下载按钮
// ===============================
function addViaDownloadButton() {
  if (document.getElementById("dy-via-big-download-btn")) return;

  const btn = document.createElement("button");
  btn.id = "dy-via-big-download-btn";
  btn.type = "button";

  Object.assign(btn.style, {
    position: "fixed",
    right: "16px",
    bottom: "110px",
    zIndex: "2147483645",
    width: "200px",
    height: "200px",
    borderRadius: "30px",
    border: "0",
    background: "#fe2c55",
    color: "#ffff00",
    fontSize: "20px",
    fontWeight: "bold",
    boxShadow: "0 4px 15px rgba(0,0,0,.35)",
    touchAction: "manipulation",
    userSelect: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: "0 10px 18px",
    boxSizing: "border-box",
    cursor: "pointer"
  });

  const titleEl = document.createElement("div");
  Object.assign(titleEl.style, { fontSize: "30px", fontWeight: "800", lineHeight: "1.25", textAlign: "center", color: "#ffff00" });
  const speedEl = document.createElement("div");
  Object.assign(speedEl.style, { fontSize: "21px", fontWeight: "700", lineHeight: "1.3", marginTop: "6px", textAlign: "center", color: "#25f4ee" });
  const subEl = document.createElement("div");
  Object.assign(subEl.style, { fontSize: "15px", fontWeight: "600", lineHeight: "1.3", marginTop: "6px", textAlign: "center", color: "#ffffff", opacity: "0.92" });
  const track = document.createElement("div");
  Object.assign(track.style, { position: "absolute", left: "14px", right: "14px", bottom: "12px", height: "12px", borderRadius: "8px", background: "rgba(0,0,0,0.32)", overflow: "hidden" });
  const fill = document.createElement("div");
  Object.assign(fill.style, { height: "100%", width: "0%", background: "#25f4ee", borderRadius: "8px", transition: "width 0.15s ease-out" });
  track.appendChild(fill);
  btn.appendChild(titleEl);
  btn.appendChild(speedEl);
  btn.appendChild(subEl);
  btn.appendChild(track);

  btn.onclick = async function(e) {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (typeof mediaHandler !== "undefined" && mediaHandler.download_current_media) {
        await mediaHandler.download_current_media();
      }
    } catch (err) {
      console.error(err);
      alert("下载失败");
    }
  };

  document.body.appendChild(btn);

  let lastActiveTs = 0;
  const tick = () => {
    const snap = downloader && typeof downloader.get_progress_snapshot === "function" ? downloader.get_progress_snapshot() : { active: false, phase: "idle" };
    const qLen = typeof mediaHandler !== "undefined" && Array.isArray(mediaHandler.queue) ? mediaHandler.queue.length : 0;
    const running = typeof mediaHandler !== "undefined" && !!mediaHandler.queue_running;
    if (snap && snap.active) lastActiveTs = Date.now();
    const recentlyDone = Date.now() - lastActiveTs < 4800;
    if (snap && snap.active || running) {
      titleEl.textContent = snap.indeterminate ? (snap.loaded > 32768 ? "下载中" : "连接中…") : Math.floor(snap.percent || 0) + "%";
      speedEl.textContent = snap.speedBps > 1024 ? "⚡" + formatSpeedDl(snap.speedBps) : "⚡ 加速中";
      subEl.textContent = qLen > 0 ? "点击续排 · 待下 " + qLen : snap.indeterminate && snap.loaded > 0 ? "已下 " + formatBytesDl(snap.loaded) : "再点可继续排队";
      fill.style.width = (snap.indeterminate ? 36 : Math.max(4, Math.min(99, snap.percent || 0))) + "%";
    } else if (recentlyDone && snap && snap.phase === "success") {
      titleEl.textContent = "✔ 已保存";
      speedEl.textContent = snap.total > 0 ? formatBytesDl(snap.total) : "";
      subEl.textContent = "点按钮下载下一个";
      fill.style.width = "100%";
    } else if (recentlyDone && snap && snap.phase === "error") {
      titleEl.textContent = "下载失败";
      speedEl.textContent = "";
      subEl.textContent = "点击重试";
      fill.style.width = "0%";
    } else {
      titleEl.textContent = "⬇ 下载视频";
      speedEl.textContent = "";
      subEl.textContent = qLen > 0 ? "队列 " + qLen : "";
      fill.style.width = "0%";
    }
  };
  tick();
  setInterval(tick, 200);
}


// 页面加载后添加
setTimeout(addViaDownloadButton,1500);


// 防止抖音 SPA 刷新导致按钮消失
let __viaBtnPending = false;
new MutationObserver(()=>{
  if (__viaBtnPending) return;
  __viaBtnPending = true;
  requestAnimationFrame(()=>{
    __viaBtnPending = false;
    addViaDownloadButton();
  });
})
.observe(document.documentElement,{
  childList:true,
  subtree:true
});


  domPatcher.startObserving();
  console.log("[dy-dl]已启动");
})();
