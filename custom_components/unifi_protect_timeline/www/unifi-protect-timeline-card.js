/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nt = globalThis, wt = nt.ShadowRoot && (nt.ShadyCSS === void 0 || nt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, $t = Symbol(), At = /* @__PURE__ */ new WeakMap();
let Bt = class {
  constructor(t, e, a) {
    if (this._$cssResult$ = !0, a !== $t) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (wt && t === void 0) {
      const a = e !== void 0 && e.length === 1;
      a && (t = At.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && At.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Kt = (i) => new Bt(typeof i == "string" ? i : i + "", void 0, $t), q = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((a, s, n) => a + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[n + 1], i[0]);
  return new Bt(e, i, $t);
}, Jt = (i, t) => {
  if (wt) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const a = document.createElement("style"), s = nt.litNonce;
    s !== void 0 && a.setAttribute("nonce", s), a.textContent = e.cssText, i.appendChild(a);
  }
}, Pt = wt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const a of t.cssRules) e += a.cssText;
  return Kt(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Qt, defineProperty: te, getOwnPropertyDescriptor: ee, getOwnPropertyNames: ie, getOwnPropertySymbols: se, getPrototypeOf: ae } = Object, O = globalThis, Tt = O.trustedTypes, ne = Tt ? Tt.emptyScript : "", pt = O.reactiveElementPolyfillSupport, X = (i, t) => i, rt = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? ne : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, _t = (i, t) => !Qt(i, t), Lt = { attribute: !0, type: String, converter: rt, reflect: !1, useDefault: !1, hasChanged: _t };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), O.litPropertyMetadata ?? (O.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let V = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Lt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const a = Symbol(), s = this.getPropertyDescriptor(t, a, e);
      s !== void 0 && te(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, a) {
    const { get: s, set: n } = ee(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: s, set(r) {
      const o = s == null ? void 0 : s.call(this);
      n == null || n.call(this, r), this.requestUpdate(t, o, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Lt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(X("elementProperties"))) return;
    const t = ae(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(X("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(X("properties"))) {
      const e = this.properties, a = [...ie(e), ...se(e)];
      for (const s of a) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [a, s] of e) this.elementProperties.set(a, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, a] of this.elementProperties) {
      const s = this._$Eu(e, a);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const a = new Set(t.flat(1 / 0).reverse());
      for (const s of a) e.unshift(Pt(s));
    } else t !== void 0 && e.push(Pt(t));
    return e;
  }
  static _$Eu(t, e) {
    const a = e.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const a of e.keys()) this.hasOwnProperty(a) && (t.set(a, this[a]), delete this[a]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Jt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var a;
      return (a = e.hostConnected) == null ? void 0 : a.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var a;
      return (a = e.hostDisconnected) == null ? void 0 : a.call(e);
    });
  }
  attributeChangedCallback(t, e, a) {
    this._$AK(t, a);
  }
  _$ET(t, e) {
    var n;
    const a = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, a);
    if (s !== void 0 && a.reflect === !0) {
      const r = (((n = a.converter) == null ? void 0 : n.toAttribute) !== void 0 ? a.converter : rt).toAttribute(e, a.type);
      this._$Em = t, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var n, r;
    const a = this.constructor, s = a._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = a.getPropertyOptions(s), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((n = o.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? o.converter : rt;
      this._$Em = s;
      const d = l.fromAttribute(e, o.type);
      this[s] = d ?? ((r = this._$Ej) == null ? void 0 : r.get(s)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, a, s = !1, n) {
    var r;
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (n = this[t]), a ?? (a = o.getPropertyOptions(t)), !((a.hasChanged ?? _t)(n, e) || a.useDefault && a.reflect && n === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(o._$Eu(t, a)))) return;
      this.C(t, e, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: a, reflect: s, wrapped: n }, r) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || a || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var a;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, r] of s) {
        const { wrapped: o } = r, l = this[n];
        o !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, r, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (a = this._$EO) == null || a.forEach((s) => {
        var n;
        return (n = s.hostUpdate) == null ? void 0 : n.call(s);
      }), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((a) => {
      var s;
      return (s = a.hostUpdated) == null ? void 0 : s.call(a);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
V.elementStyles = [], V.shadowRootOptions = { mode: "open" }, V[X("elementProperties")] = /* @__PURE__ */ new Map(), V[X("finalized")] = /* @__PURE__ */ new Map(), pt == null || pt({ ReactiveElement: V }), (O.reactiveElementVersions ?? (O.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const K = globalThis, Dt = (i) => i, ot = K.trustedTypes, Ot = ot ? ot.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Zt = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, Wt = "?" + D, re = `<${Wt}>`, j = document, J = () => j.createComment(""), Q = (i) => i === null || typeof i != "object" && typeof i != "function", kt = Array.isArray, oe = (i) => kt(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", ut = `[ 	
\f\r]`, Y = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, zt = /-->/g, Ft = />/g, F = RegExp(`>|${ut}(?:([^\\s"'>=/]+)(${ut}*=${ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), It = /'/g, Ht = /"/g, qt = /^(?:script|style|textarea|title)$/i, le = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), c = le(1), Z = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Ut = /* @__PURE__ */ new WeakMap(), H = j.createTreeWalker(j, 129);
function Gt(i, t) {
  if (!kt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ot !== void 0 ? Ot.createHTML(t) : t;
}
const ce = (i, t) => {
  const e = i.length - 1, a = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = Y;
  for (let o = 0; o < e; o++) {
    const l = i[o];
    let d, h, p = -1, v = 0;
    for (; v < l.length && (r.lastIndex = v, h = r.exec(l), h !== null); ) v = r.lastIndex, r === Y ? h[1] === "!--" ? r = zt : h[1] !== void 0 ? r = Ft : h[2] !== void 0 ? (qt.test(h[2]) && (s = RegExp("</" + h[2], "g")), r = F) : h[3] !== void 0 && (r = F) : r === F ? h[0] === ">" ? (r = s ?? Y, p = -1) : h[1] === void 0 ? p = -2 : (p = r.lastIndex - h[2].length, d = h[1], r = h[3] === void 0 ? F : h[3] === '"' ? Ht : It) : r === Ht || r === It ? r = F : r === zt || r === Ft ? r = Y : (r = F, s = void 0);
    const m = r === F && i[o + 1].startsWith("/>") ? " " : "";
    n += r === Y ? l + re : p >= 0 ? (a.push(d), l.slice(0, p) + Zt + l.slice(p) + D + m) : l + D + (p === -2 ? o : m);
  }
  return [Gt(i, n + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class tt {
  constructor({ strings: t, _$litType$: e }, a) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const o = t.length - 1, l = this.parts, [d, h] = ce(t, e);
    if (this.el = tt.createElement(d, a), H.currentNode = this.el.content, e === 2 || e === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = H.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(Zt)) {
          const v = h[r++], m = s.getAttribute(p).split(D), S = /([.?@])?(.*)/.exec(v);
          l.push({ type: 1, index: n, name: S[2], strings: m, ctor: S[1] === "." ? de : S[1] === "?" ? pe : S[1] === "@" ? ue : ht }), s.removeAttribute(p);
        } else p.startsWith(D) && (l.push({ type: 6, index: n }), s.removeAttribute(p));
        if (qt.test(s.tagName)) {
          const p = s.textContent.split(D), v = p.length - 1;
          if (v > 0) {
            s.textContent = ot ? ot.emptyScript : "";
            for (let m = 0; m < v; m++) s.append(p[m], J()), H.nextNode(), l.push({ type: 2, index: ++n });
            s.append(p[v], J());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Wt) l.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(D, p + 1)) !== -1; ) l.push({ type: 7, index: n }), p += D.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const a = j.createElement("template");
    return a.innerHTML = t, a;
  }
}
function W(i, t, e = i, a) {
  var r, o;
  if (t === Z) return t;
  let s = a !== void 0 ? (r = e._$Co) == null ? void 0 : r[a] : e._$Cl;
  const n = Q(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== n && ((o = s == null ? void 0 : s._$AO) == null || o.call(s, !1), n === void 0 ? s = void 0 : (s = new n(i), s._$AT(i, e, a)), a !== void 0 ? (e._$Co ?? (e._$Co = []))[a] = s : e._$Cl = s), s !== void 0 && (t = W(i, s._$AS(i, t.values), s, a)), t;
}
class he {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: a } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? j).importNode(e, !0);
    H.currentNode = s;
    let n = H.nextNode(), r = 0, o = 0, l = a[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let d;
        l.type === 2 ? d = new it(n, n.nextSibling, this, t) : l.type === 1 ? d = new l.ctor(n, l.name, l.strings, this, t) : l.type === 6 && (d = new fe(n, this, t)), this._$AV.push(d), l = a[++o];
      }
      r !== (l == null ? void 0 : l.index) && (n = H.nextNode(), r++);
    }
    return H.currentNode = j, s;
  }
  p(t) {
    let e = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, e), e += a.strings.length - 2) : a._$AI(t[e])), e++;
  }
}
class it {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, a, s) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = a, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = W(this, t, e), Q(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== Z && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : oe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== u && Q(this._$AH) ? this._$AA.nextSibling.data = t : this.T(j.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: e, _$litType$: a } = t, s = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = tt.createElement(Gt(a.h, a.h[0]), this.options)), a);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === s) this._$AH.p(e);
    else {
      const r = new he(s, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = Ut.get(t.strings);
    return e === void 0 && Ut.set(t.strings, e = new tt(t)), e;
  }
  k(t) {
    kt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let a, s = 0;
    for (const n of t) s === e.length ? e.push(a = new it(this.O(J()), this.O(J()), this, this.options)) : a = e[s], a._$AI(n), s++;
    s < e.length && (this._$AR(a && a._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = Dt(t).nextSibling;
      Dt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ht {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, a, s, n) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = n, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = u;
  }
  _$AI(t, e = this, a, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = W(this, t, e, 0), r = !Q(t) || t !== this._$AH && t !== Z, r && (this._$AH = t);
    else {
      const o = t;
      let l, d;
      for (t = n[0], l = 0; l < n.length - 1; l++) d = W(this, o[a + l], e, l), d === Z && (d = this._$AH[l]), r || (r = !Q(d) || d !== this._$AH[l]), d === u ? t = u : t !== u && (t += (d ?? "") + n[l + 1]), this._$AH[l] = d;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class de extends ht {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class pe extends ht {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class ue extends ht {
  constructor(t, e, a, s, n) {
    super(t, e, a, s, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = W(this, t, e, 0) ?? u) === Z) return;
    const a = this._$AH, s = t === u && a !== u || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, n = t !== u && (a === u || s);
    s && this.element.removeEventListener(this.name, this, a), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class fe {
  constructor(t, e, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    W(this, t);
  }
}
const ft = K.litHtmlPolyfillSupport;
ft == null || ft(tt, it), (K.litHtmlVersions ?? (K.litHtmlVersions = [])).push("3.3.3");
const me = (i, t, e) => {
  const a = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = a._$litPart$;
  if (s === void 0) {
    const n = (e == null ? void 0 : e.renderBefore) ?? null;
    a._$litPart$ = s = new it(t.insertBefore(J(), n), n, void 0, e ?? {});
  }
  return s._$AI(i), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis;
class P extends V {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = me(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return Z;
  }
}
var Vt;
P._$litElement$ = !0, P.finalized = !0, (Vt = U.litElementHydrateSupport) == null || Vt.call(U, { LitElement: P });
const mt = U.litElementPolyfillSupport;
mt == null || mt({ LitElement: P });
(U.litElementVersions ?? (U.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ve = { attribute: !0, type: String, converter: rt, reflect: !1, hasChanged: _t }, ge = (i = ve, t, e) => {
  const { kind: a, metadata: s } = e;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), a === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(e.name, i), a === "accessor") {
    const { name: r } = e;
    return { set(o) {
      const l = t.get.call(this);
      t.set.call(this, o), this.requestUpdate(r, l, i, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(r, void 0, i, o), o;
    } };
  }
  if (a === "setter") {
    const { name: r } = e;
    return function(o) {
      const l = this[r];
      t.call(this, o), this.requestUpdate(r, l, i, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function f(i) {
  return (t, e) => typeof e == "object" ? ge(i, t, e) : ((a, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, a), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function g(i) {
  return f({ ...i, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const be = (i, t, e) => (e.configurable = !0, e.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(i, t, e), e);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Mt(i, t) {
  return (e, a, s) => {
    const n = (r) => {
      var o;
      return ((o = r.renderRoot) == null ? void 0 : o.querySelector(i)) ?? null;
    };
    return be(e, a, { get() {
      return n(this);
    } });
  };
}
const I = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, St = ["24h", "6h", "1h", "15m", "5m"], lt = 120 * 1e3, ct = 2880 * 60 * 1e3, at = [0.5, 1, 2, 4, 8], B = [
  "person",
  "vehicle",
  "animal",
  "package",
  "face",
  "license_plate",
  "ring",
  "motion",
  "audio"
], A = {
  person: {
    label: "Person",
    color: "#3b82f6",
    // mdi:walk / account
    iconPath: "M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4m0 5c2.67 0 8 1.34 8 4v3H4v-3c0-2.66 5.33-4 8-4Z"
  },
  vehicle: {
    label: "Vehicle",
    color: "#10b981",
    // mdi:car
    iconPath: "M5 11l1.5-4.5h11L19 11m-1.5 5a1.5 1.5 0 0 1-1.5-1.5A1.5 1.5 0 0 1 17.5 13 1.5 1.5 0 0 1 19 14.5 1.5 1.5 0 0 1 17.5 16m-11 0A1.5 1.5 0 0 1 5 14.5 1.5 1.5 0 0 1 6.5 13 1.5 1.5 0 0 1 8 14.5 1.5 1.5 0 0 1 6.5 16M18.92 6c-.2-.58-.76-1-1.42-1h-11c-.66 0-1.21.42-1.42 1L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8l-2.08-6Z"
  },
  animal: {
    label: "Animal",
    color: "#f59e0b",
    // mdi:paw
    iconPath: "M8.35 3c1.18-.17 2.43 1.12 2.8 2.9.36 1.77-.29 3.35-1.47 3.53-1.18.18-2.43-1.12-2.8-2.9C6.5 4.76 7.17 3.18 8.35 3m7.3 0c1.18.18 1.85 1.76 1.47 3.53-.37 1.78-1.62 3.08-2.8 2.9-1.18-.18-1.83-1.76-1.47-3.53.37-1.78 1.62-3.07 2.8-2.9M3 10.75c1-.42 2.26.31 2.85 1.64.58 1.32.24 2.75-.77 3.17-1 .43-2.28-.31-2.86-1.63-.58-1.33-.23-2.75.78-3.18m18 0c1.01.43 1.36 1.85.78 3.18-.58 1.32-1.86 2.06-2.86 1.63-1.01-.42-1.35-1.85-.77-3.17.59-1.33 1.85-2.06 2.85-1.64M11.67 11c2.2 0 4.53 1.86 5.33 4.67.57 2-.52 4.33-2.29 4.33-1.1 0-1.6-.67-3.04-.67S9.73 20 8.63 20C6.86 20 5.77 17.67 6.34 15.67 7.14 12.86 9.47 11 11.67 11Z"
  },
  package: {
    label: "Package",
    color: "#8b5cf6",
    // mdi:package-variant-closed
    iconPath: "M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9M12 4.15 6.04 7.5 12 10.85l5.96-3.35L12 4.15M5 15.91l6 3.38v-6.71L5 9.21v6.7m14 0v-6.7l-6 3.37v6.71l6-3.38Z"
  },
  face: {
    label: "Face",
    color: "#ec4899",
    // mdi:face-recognition
    iconPath: "M9 11.75A1.25 1.25 0 1 0 9 14.25 1.25 1.25 0 0 0 9 11.75m6 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5M12 5a7 7 0 0 0-7 7 7 7 0 0 0 7 7 7 7 0 0 0 7-7 7 7 0 0 0-7-7m0 12.25A5.25 5.25 0 0 1 6.75 12c0-.48.07-.94.19-1.38A6.57 6.57 0 0 0 11.2 7.2a6.65 6.65 0 0 0 5.42 2.8c.2 0 .4-.01.6-.03.02.18.03.35.03.53A5.25 5.25 0 0 1 12 17.25M3 3h4v2H5v2H3V3m18 0v4h-2V5h-2V3h4M3 21v-4h2v2h2v2H3m18 0h-4v-2h2v-2h2v4Z"
  },
  license_plate: {
    label: "License Plate",
    color: "#06b6d4",
    // mdi:card-text-outline
    iconPath: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H4V6h16v12M6 10h8v2H6v-2m10 0h2v2h-2v-2m-10 4h4v2H6v-2m6 0h6v2h-6v-2Z"
  },
  ring: {
    label: "Ring",
    color: "#ef4444",
    // mdi:doorbell-video / bell-ring
    iconPath: "M21 19v1H3v-1l2-2v-6c0-3.1 2.03-5.83 5-6.71V4a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.29c2.97.88 5 3.61 5 6.71v6l2 2m-7 2a2 2 0 0 1-2 2 2 2 0 0 1-2-2"
  },
  audio: {
    label: "Audio",
    color: "#a855f7",
    // mdi:waveform
    iconPath: "M11 3h2v18h-2V3m-4 4h2v10H7V7m8 2h2v6h-2V9m4 2h2v2h-2v-2M3 11h2v2H3v-2Z"
  },
  motion: {
    label: "Motion",
    color: "#64748b",
    // mdi:motion-sensor
    iconPath: "M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7Z"
  }
}, k = {
  play: "M8 5.14v14l11-7-11-7Z",
  pause: "M14 19h4V5h-4M6 19h4V5H6v14Z",
  rewind10: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8Zm-1.1 11H10v-3.3L9 13v-.7l1.8-.6h.1V16Zm4.3-1.8c0 .3 0 .6-.1.8l-.3.6s-.3.3-.5.3-.4.1-.6.1-.4 0-.6-.1-.3-.2-.5-.3-.2-.3-.3-.6-.1-.5-.1-.8v-.7c0-.3 0-.6.1-.8l.3-.6s.3-.3.5-.3.4-.1.6-.1.4 0 .6.1c.2.1.3.2.5.3s.2.3.3.6.1.5.1.8v.7Zm-.9-.8v-.5s-.1-.2-.1-.3-.1-.1-.2-.2h-.5s-.2.1-.2.2-.1.2-.1.3v1.8s.1.2.1.3.1.1.2.2h.5s.2-.1.2-.2.1-.2.1-.3v-1.3Z",
  forward10: "M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8Zm-1.1 11H10v-3.3L9 13v-.7l1.8-.6h.1V16Zm4.3-1.8c0 .3 0 .6-.1.8l-.3.6s-.3.3-.5.3-.4.1-.6.1-.4 0-.6-.1-.3-.2-.5-.3-.2-.3-.3-.6-.1-.5-.1-.8v-.7c0-.3 0-.6.1-.8l.3-.6s.3-.3.5-.3.4-.1.6-.1.4 0 .6.1c.2.1.3.2.5.3s.2.3.3.6.1.5.1.8v.7Zm-.9-.8v-.5s-.1-.2-.1-.3-.1-.1-.2-.2h-.5s-.2.1-.2.2-.1.2-.1.3v1.8s.1.2.1.3.1.1.2.2h.5s.2-.1.2-.2.1-.2.1-.3v-1.3Z",
  skipPrevious: "M6 18V6h2v12H6m3.5-6L18 6v12l-8.5-6Z",
  skipNext: "M16 18h2V6h-2M6 18l8.5-6L6 6v12Z",
  volumeHigh: "M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.84-5 6.7v2.07c4-.91 7-4.49 7-8.77 0-4.28-3-7.86-7-8.77M16.5 12c0-1.77-1-3.29-2.5-4.03V16c1.5-.71 2.5-2.24 2.5-4M3 9v6h4l5 5V4L7 9H3Z",
  volumeOff: "M12 4 9.91 6.09 12 8.18V4M4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.26c-.67.51-1.42.93-2.25 1.17v2.07c1.38-.32 2.63-.95 3.68-1.81L19.73 21 21 19.73l-9-9L4.27 3m12.23 9c0 .94-.2 1.82-.54 2.64l1.51 1.51C18.14 14.95 18.5 13.52 18.5 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71Z",
  fullscreen: "M5 5h5v2H7v3H5V5m9 0h5v5h-2V7h-3V5m3 9h2v5h-5v-2h3v-3m-7 3v2H5v-5h2v3h3Z",
  fullscreenExit: "M14 14h5v2h-3v3h-2v-5m-9 0h5v5H8v-3H5v-2m3-9h2v5H5V8h3V5m11 3v2h-5V5h2v3h3Z",
  download: "M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7 7-7Z",
  calendarClock: "M19 19H5V8h14m-3-7v2H8V1H6v2H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1m-1 11h-5v5h5v-5Z",
  chevronDown: "M7.41 8.58 12 13.17l4.59-4.59L18 10l-6 6-6-6 1.41-1.42Z",
  chevronLeft: "M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.42Z",
  chevronRight: "M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.42Z",
  formatList: "M3 4h18v2H3V4m0 7h18v2H3v-2m0 7h18v2H3v-2Z",
  viewCarousel: "M2 7h4v10H2V7m5-2h10v14H7V5m11 2h4v10h-4V7Z",
  zoomIn: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z",
  zoomOut: "M19 13H5v-2h14v2Z",
  alertCircle: "M13 13h-2V7h2m0 10h-2v-2h2M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z"
};
var ye = Object.defineProperty, xe = Object.getOwnPropertyDescriptor, st = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? xe(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && ye(t, e, s), s;
};
let N = class extends P {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0, this.visibleFilters = B, this.activeFilters = ["all"];
  }
  emit(i, t) {
    this.dispatchEvent(
      new CustomEvent(i, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  toggleFilter(i) {
    if (i === "all") {
      this.emit("filters-change", { filters: ["all"] });
      return;
    }
    const t = new Set(this.activeFilters.filter((a) => a !== "all"));
    t.has(i) ? t.delete(i) : t.add(i);
    const e = t.size === 0 ? ["all"] : Array.from(t);
    this.emit("filters-change", { filters: e });
  }
  handlePrimaryCenterClick() {
    this.isLive ? this.emit("skip-seconds", { deltaSeconds: -10 }) : this.emit("toggle-play-pause");
  }
  render() {
    const i = this.activeFilters.length === 0 || this.activeFilters.includes("all");
    return c`
      <div class="controls-root">
        <div class="transport-dock" role="toolbar" aria-label="Playback controls">
          <button
            type="button"
            class="dock-btn"
            @click=${() => this.emit("step-event", { direction: "prev" })}
            title="Previous detection"
            aria-label="Previous detection"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${k.skipPrevious}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn"
            @click=${() => this.emit("skip-seconds", { deltaSeconds: -10 })}
            title="Rewind 10 seconds"
            aria-label="Rewind 10 seconds"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${k.rewind10}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn dock-primary ${this.isLive ? "is-live" : ""}"
            @click=${this.handlePrimaryCenterClick}
            title=${this.isLive ? "Streaming Live (tap to instant-replay -10s)" : this.playing ? "Pause playback" : "Resume playback"}
            aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
          >
            ${this.isLive ? c`
                  <span class="live-dot"></span>
                  <span>LIVE</span>
                ` : c`
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.playing ? k.pause : k.play}
                    ></path>
                  </svg>
                  <span>${this.playing ? "Pause" : "Play"}</span>
                `}
          </button>

          <button
            type="button"
            class="dock-btn"
            ?disabled=${this.isLive}
            @click=${() => this.emit("skip-seconds", { deltaSeconds: 10 })}
            title="Forward 10 seconds"
            aria-label="Forward 10 seconds"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${k.forward10}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn"
            ?disabled=${this.isLive}
            @click=${() => this.emit("step-event", { direction: "next" })}
            title="Next detection"
            aria-label="Next detection"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${k.skipNext}></path>
            </svg>
          </button>
        </div>

        <div class="filter-strip" role="group" aria-label="Detection filters">
          <button
            type="button"
            class="chip ${i ? "all-active" : ""}"
            aria-pressed=${String(i)}
            @click=${() => this.toggleFilter("all")}
          >
            All
          </button>
          ${this.visibleFilters.map((t) => {
      const e = A[t], a = !i && this.activeFilters.includes(t);
      return c`
              <button
                type="button"
                class="chip ${a ? "active" : ""}"
                style="--chip-color: ${e.color}"
                aria-pressed=${String(a)}
                @click=${() => this.toggleFilter(t)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${e.iconPath}></path>
                </svg>
                <span>${e.label}</span>
              </button>
            `;
    })}
        </div>
      </div>
    `;
  }
};
N.styles = q`
    :host {
      display: block;
    }

    .controls-root {
      padding: 6px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--upt-bg, #ffffff);
    }

    .transport-dock {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .dock-btn {
      min-width: 44px;
      min-height: 44px;
      border-radius: var(--upt-control-radius, 12px);
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 0 10px;
      font-size: 13px;
      font-weight: 600;
      box-sizing: border-box;
      transition: background 0.15s ease, transform 0.1s ease, opacity 0.15s ease;
    }

    .dock-btn:hover:not(:disabled) {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .dock-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .dock-btn:disabled {
      opacity: 0.38;
      cursor: not-allowed;
    }

    .dock-btn svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .dock-primary {
      flex: 1 1 auto;
      min-height: 44px;
      border-radius: 999px;
      background: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 16px;
    }

    .dock-primary:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 88%, #000000);
    }

    .dock-primary.is-live {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
    }

    .dock-primary.is-live:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 24%, transparent);
    }

    .live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--upt-live-red, #ef4444);
      animation: pulse 1.6s infinite;
    }

    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }

    .filter-strip {
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: 8px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding-bottom: 2px;
    }

    .filter-strip::-webkit-scrollbar {
      display: none;
    }

    .chip {
      min-height: 38px;
      padding: 0 13px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      flex-shrink: 0;
      box-sizing: border-box;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .chip:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .chip.active {
      border-color: var(--chip-color, var(--upt-primary, #03a9f4));
      background: color-mix(
        in srgb,
        var(--chip-color, var(--upt-primary, #03a9f4)) 16%,
        transparent
      );
      color: var(--upt-text, inherit);
      font-weight: 600;
    }

    .chip.all-active {
      border-color: var(--upt-primary, #03a9f4);
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .chip svg {
      width: 16px;
      height: 16px;
      fill: var(--chip-color, currentColor);
      flex-shrink: 0;
    }
  `;
st([
  f({ type: Boolean })
], N.prototype, "isLive", 2);
st([
  f({ type: Boolean })
], N.prototype, "playing", 2);
st([
  f({ attribute: !1 })
], N.prototype, "visibleFilters", 2);
st([
  f({ attribute: !1 })
], N.prototype, "activeFilters", 2);
N = st([
  G("upt-controls-bar")
], N);
function dt(i) {
  const t = [];
  for (const e of i.smart_detect_types)
    t.includes(e) || t.push(e);
  return t.includes(i.type) || t.push(i.type), t;
}
function gt(i) {
  const t = [
    "ring",
    "package",
    "face",
    "license_plate",
    "person",
    "vehicle",
    "animal",
    "audio",
    "motion"
  ], e = dt(i);
  for (const a of t)
    if (e.includes(a)) return a;
  return i.type;
}
function we(i, t) {
  return t.length === 0 || t.includes("all") ? !0 : dt(i).some((a) => t.includes(a));
}
function Ct(i, t) {
  return i.filter((e) => we(e, t));
}
function Yt(i) {
  const t = /* @__PURE__ */ new Map();
  for (const e of i)
    t.set(e.id, e);
  return Array.from(t.values()).sort((e, a) => e.start - a.start);
}
function $e(i, t, e, a) {
  const s = Yt(Ct(i, a));
  if (s.length === 0) return null;
  if (e === "prev") {
    for (let n = s.length - 1; n >= 0; n--)
      if (s[n].start < t - 1500)
        return s[n];
    return s[0].start < t ? s[0] : null;
  }
  for (let n = 0; n < s.length; n++)
    if (s[n].start > t + 1500)
      return s[n];
  return null;
}
function bt(i, t, e) {
  const a = e - t;
  return a <= 0 ? 0 : (i - t) / a;
}
function _e(i, t, e) {
  return Math.round(t + i * (e - t));
}
const vt = [
  30 * 1e3,
  60 * 1e3,
  120 * 1e3,
  300 * 1e3,
  600 * 1e3,
  900 * 1e3,
  1800 * 1e3,
  3600 * 1e3,
  7200 * 1e3,
  10800 * 1e3,
  360 * 60 * 1e3,
  720 * 60 * 1e3
];
function ke(i, t, e) {
  const a = t - i;
  if (a <= 0 || e <= 0) return [];
  const s = Math.max(3, Math.floor(e / 110)), n = a / s, r = vt.find((p) => p >= n) ?? vt[vt.length - 1], o = r / 4, l = new Date(i).getTimezoneOffset() * 60 * 1e3, d = Math.ceil((i - l) / o) * o + l, h = [];
  for (let p = d; p <= t; p += o) {
    const v = Math.abs((p - l) % r), m = v < 1e3 || Math.abs(r - v) < 1e3;
    h.push({
      time: p,
      ratio: bt(p, i, t),
      major: m,
      label: m ? Me(p, a) : ""
    });
  }
  return h;
}
function Me(i, t) {
  const e = new Date(i), a = String(e.getHours()).padStart(2, "0"), s = String(e.getMinutes()).padStart(2, "0"), n = String(e.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && e.getSeconds() !== 0 ? `${a}:${s}:${n}` : a === "00" && s === "00" ? e.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${a}:${s}`;
}
function Xt(i) {
  return new Date(i).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function jt(i) {
  return new Date(i).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function yt(i) {
  const t = Math.max(0, Math.round(i / 1e3));
  if (t < 60) return `${t}s`;
  const e = Math.floor(t / 60), a = t % 60;
  return a > 0 ? `${e}m ${a}s` : `${e}m`;
}
function Se(i) {
  const t = new Date(i), e = t.getFullYear(), a = String(t.getMonth() + 1).padStart(2, "0"), s = String(t.getDate()).padStart(2, "0");
  return `${e}-${a}-${s}`;
}
function Ce(i) {
  const t = new Date(i), e = String(t.getHours()).padStart(2, "0"), a = String(t.getMinutes()).padStart(2, "0");
  return `${e}:${a}`;
}
function Ee(i, t) {
  if (!i) return null;
  const e = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", a = /* @__PURE__ */ new Date(`${i}T${e}:00`);
  return Number.isNaN(a.getTime()) ? null : a.getTime();
}
function Ae(i, t) {
  const e = Math.max(lt, Math.min(ct, t)), a = e / 2, s = Math.max(0, Math.round(i - a));
  return { start: s, end: Math.round(s + e) };
}
function Pe(i, t = Date.now()) {
  const e = new Date(i), a = new Date(t), s = Xt(i);
  if (e.getFullYear() === a.getFullYear() && e.getMonth() === a.getMonth() && e.getDate() === a.getDate())
    return `Today • ${s}`;
  const r = new Date(a);
  return r.setDate(a.getDate() - 1), e.getFullYear() === r.getFullYear() && e.getMonth() === r.getMonth() && e.getDate() === r.getDate() ? `Yesterday • ${s}` : `${e.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${s}`;
}
var Te = Object.defineProperty, Le = Object.getOwnPropertyDescriptor, R = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? Le(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && Te(t, e, s), s;
};
let T = class extends P {
  constructor() {
    super(...arguments), this.visible = !0, this.listExpanded = !1, this.events = [], this.cameras = [], this.showCameraName = !1, this.activeEventId = null;
  }
  emitSelect(i) {
    this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  emitToggleMode() {
    this.dispatchEvent(
      new CustomEvent("toggle-drawer", {
        bubbles: !0,
        composed: !0
      })
    );
  }
  formatShortClock(i) {
    return new Date(i).toLocaleTimeString(void 0, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1
    });
  }
  render() {
    if (!this.visible) return u;
    const i = new Map(this.cameras.map((e) => [e.camera_id, e.name])), t = [...this.events].reverse();
    return c`
      <div class="detections-section">
        <div class="section-header">
          <div class="header-title">
            <span>Detections</span>
            <span class="count-badge">${t.length}</span>
          </div>

          <button
            type="button"
            class="mode-toggle-btn"
            @click=${this.emitToggleMode}
            aria-label=${this.listExpanded ? "Switch to filmstrip view" : "Switch to list view"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d=${this.listExpanded ? k.viewCarousel : k.formatList}
              ></path>
            </svg>
            <span>${this.listExpanded ? "Strip" : "List"}</span>
          </button>
        </div>

        ${t.length === 0 ? c`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? c`
                <div class="list-drawer">
                  ${t.map((e) => {
      const a = gt(e), s = A[a] ?? A.motion, n = dt(e).map((l) => {
        var d;
        return ((d = A[l]) == null ? void 0 : d.label) ?? l;
      }).join(", "), r = i.get(e.camera_id) ?? e.camera_id, o = e.id === this.activeEventId;
      return c`
                      <button
                        type="button"
                        class="event-row ${o ? "active" : ""}"
                        @click=${() => this.emitSelect(e)}
                      >
                        ${e.thumbnail_url ? c`
                              <img
                                class="thumb"
                                src=${e.thumbnail_url}
                                alt=${n}
                                loading="lazy"
                                @error=${(l) => {
        l.target.style.display = "none";
      }}
                              />
                            ` : c`
                              <div
                                class="thumb-placeholder"
                                style="background:${s.color}"
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${s.iconPath}></path>
                                </svg>
                              </div>
                            `}

                        <div class="meta">
                          <div class="title-line">
                            <span class="title-text">${n}</span>
                            ${this.showCameraName ? c`<span class="sub-line">• ${r}</span>` : u}
                          </div>
                          <div class="sub-line">
                            ${Xt(e.start)} •
                            ${yt(e.end - e.start)}
                          </div>
                        </div>

                        ${e.score !== null ? c`<span class="score">${e.score}%</span>` : u}
                      </button>
                    `;
    })}
                </div>
              ` : c`
                <div class="filmstrip" role="list" aria-label="Recent detections">
                  ${t.map((e) => {
      const a = gt(e), s = A[a] ?? A.motion, n = i.get(e.camera_id) ?? e.camera_id, r = e.id === this.activeEventId;
      return c`
                      <button
                        type="button"
                        role="listitem"
                        class="strip-card ${r ? "active" : ""}"
                        @click=${() => this.emitSelect(e)}
                      >
                        <div class="strip-media">
                          ${e.thumbnail_url ? c`
                                <img
                                  src=${e.thumbnail_url}
                                  alt=${s.label}
                                  loading="lazy"
                                  @error=${(o) => {
        o.target.style.display = "none";
      }}
                                />
                              ` : c`
                                <div
                                  class="strip-fallback"
                                  style="background:${s.color}"
                                >
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d=${s.iconPath}></path>
                                  </svg>
                                </div>
                              `}
                          <span
                            class="strip-tag"
                            style="background:${s.color}"
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d=${s.iconPath}></path>
                            </svg>
                            <span>${s.label}</span>
                          </span>
                        </div>

                        <div class="strip-info">
                          <div class="strip-time-row">
                            <span class="strip-time"
                              >${this.formatShortClock(e.start)}</span
                            >
                            <span class="strip-dur"
                              >${yt(e.end - e.start)}</span
                            >
                          </div>
                          ${this.showCameraName ? c`<div class="strip-cam">${n}</div>` : u}
                        </div>
                      </button>
                    `;
    })}
                </div>
              `}
      </div>
    `;
  }
};
T.styles = q`
    :host {
      display: block;
    }

    button {
      font-family: inherit;
      color: var(--upt-text, inherit);
    }

    .detections-section {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-bg, #ffffff);
      display: flex;
      flex-direction: column;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 12px 4px;
      gap: 8px;
      min-height: 40px;
      box-sizing: border-box;
    }

    .header-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--upt-text, inherit);
    }

    .count-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
      color: var(--upt-text-muted, #6b7280);
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .mode-toggle-btn {
      min-height: 36px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .mode-toggle-btn:hover {
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
      color: var(--upt-text, inherit);
    }

    .mode-toggle-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .empty {
      padding: 12px 12px 16px;
      text-align: center;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
    }

    /* Horizontal swipeable filmstrip */
    .filmstrip {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding: 4px 12px 12px;
      scroll-snap-type: x proximity;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }

    .filmstrip::-webkit-scrollbar {
      display: none;
    }

    .strip-card {
      width: 134px;
      flex-shrink: 0;
      scroll-snap-align: start;
      border-radius: 12px;
      overflow: hidden;
      border: 1.5px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      background: var(--upt-surface, rgba(127, 127, 127, 0.06));
      padding: 0;
      text-align: left;
      display: flex;
      flex-direction: column;
      transition: border-color 0.15s ease, transform 0.1s ease;
    }

    .strip-card:hover {
      border-color: color-mix(in srgb, var(--upt-primary, #03a9f4) 55%, transparent);
    }

    .strip-card:active {
      transform: scale(0.97);
    }

    .strip-card.active {
      border-color: var(--upt-primary, #03a9f4);
      box-shadow: 0 0 0 1px var(--upt-primary, #03a9f4);
    }

    .strip-media {
      position: relative;
      width: 100%;
      height: 75px;
      background: #0f172a;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .strip-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .strip-fallback {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      opacity: 0.9;
    }

    .strip-fallback svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .strip-tag {
      position: absolute;
      top: 6px;
      left: 6px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      max-width: calc(100% - 12px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .strip-tag svg {
      width: 11px;
      height: 11px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .strip-info {
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .strip-time-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }

    .strip-time {
      font-weight: 600;
      color: var(--upt-text, inherit);
    }

    .strip-dur {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
    }

    .strip-cam {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Expanded vertical HA list view */
    .list-drawer {
      max-height: 260px;
      overflow-y: auto;
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .event-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      min-height: 56px;
      border-radius: 12px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-surface, rgba(127, 127, 127, 0.06));
      cursor: pointer;
      width: 100%;
      text-align: left;
      box-sizing: border-box;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .event-row:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.12));
    }

    .event-row.active {
      border-color: var(--upt-primary, #03a9f4);
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.12));
    }

    .thumb {
      width: 72px;
      height: 42px;
      border-radius: 8px;
      object-fit: cover;
      background: #0f172a;
      flex-shrink: 0;
    }

    .thumb-placeholder {
      width: 72px;
      height: 42px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      flex-shrink: 0;
    }

    .thumb-placeholder svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .title-line {
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      overflow: hidden;
    }

    .title-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sub-line {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .score {
      font-size: 11px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text-muted, #6b7280);
      flex-shrink: 0;
    }

    @container (min-width: 560px) {
      .strip-card {
        width: 156px;
      }

      .strip-media {
        height: 88px;
      }
    }
  `;
R([
  f({ type: Boolean })
], T.prototype, "visible", 2);
R([
  f({ type: Boolean })
], T.prototype, "listExpanded", 2);
R([
  f({ attribute: !1 })
], T.prototype, "events", 2);
R([
  f({ attribute: !1 })
], T.prototype, "cameras", 2);
R([
  f({ type: Boolean })
], T.prototype, "showCameraName", 2);
R([
  f({ type: String })
], T.prototype, "activeEventId", 2);
T = R([
  G("upt-event-drawer")
], T);
var De = Object.defineProperty, Oe = Object.getOwnPropertyDescriptor, M = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? Oe(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && De(t, e, s), s;
};
let w = class extends P {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.activePointers = /* @__PURE__ */ new Map(), this.dragStartX = 0, this.dragStartTime = 0, this.isDragging = !1, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver((i) => {
      for (const t of i)
        t.contentRect.width > 0 && (this.canvasWidth = t.contentRect.width);
    });
  }
  firstUpdated() {
    this.lanesEl && this.resizeObserver && (this.resizeObserver.observe(this.lanesEl), this.canvasWidth = this.lanesEl.clientWidth || 360);
  }
  disconnectedCallback() {
    var i;
    super.disconnectedCallback(), (i = this.resizeObserver) == null || i.disconnect();
  }
  emit(i, t) {
    this.dispatchEvent(
      new CustomEvent(i, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  getDisplayedCameras() {
    if (this.mode === "multi" && this.cameras.length > 0)
      return this.cameras;
    const i = this.cameras.find((t) => t.camera_id === this.activeCameraId) ?? this.cameras[0];
    return i ? [i] : [];
  }
  handleWheel(i) {
    i.preventDefault();
    const t = this.viewEnd - this.viewStart, e = i.deltaY > 0 ? 1.25 : 0.8, a = Math.max(
      lt,
      Math.min(ct, t * e)
    );
    this.emit("zoom-change", { targetSpanMs: a, anchorRatio: 0.5 });
  }
  handlePointerDown(i) {
    var t;
    if (!(i.button !== 0 && i.pointerType === "mouse")) {
      if ((t = this.lanesEl) == null || t.setPointerCapture(i.pointerId), this.activePointers.set(i.pointerId, { x: i.clientX, y: i.clientY }), this.activePointers.size === 2) {
        const e = Array.from(this.activePointers.values());
        this.pinchStartDist = Math.hypot(e[1].x - e[0].x, e[1].y - e[0].y), this.pinchStartSpan = this.viewEnd - this.viewStart, this.isDragging = !1;
        return;
      }
      this.isDragging = !0, this.didMove = !1, this.dragStartX = i.clientX, this.dragStartTime = this.isLive ? this.nowMs : this.playheadMs;
    }
  }
  handlePointerMove(i) {
    if (this.activePointers.has(i.pointerId) && this.activePointers.set(i.pointerId, { x: i.clientX, y: i.clientY }), this.activePointers.size === 2 && this.pinchStartDist > 10) {
      const r = Array.from(this.activePointers.values()), o = Math.hypot(r[1].x - r[0].x, r[1].y - r[0].y), l = this.pinchStartDist / Math.max(10, o), d = Math.max(
        lt,
        Math.min(ct, this.pinchStartSpan * l)
      );
      this.emit("zoom-change", { targetSpanMs: d, anchorRatio: 0.5 });
      return;
    }
    if (!this.isDragging || !this.lanesEl) return;
    const t = i.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const e = Math.max(100, this.lanesEl.clientWidth), a = this.viewEnd - this.viewStart, s = -(t / e) * a, n = Math.min(this.nowMs, Math.max(0, this.dragStartTime + s));
    this.emit("scrub-move", { playheadMs: Math.round(n), panDeltaMs: s });
  }
  handlePointerUp(i, t) {
    if (this.activePointers.delete(i.pointerId), !this.isDragging) return;
    if (this.isDragging = !1, this.didMove) {
      this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }
    if (!this.lanesEl) return;
    const e = this.lanesEl.getBoundingClientRect(), a = Math.max(0, Math.min(1, (i.clientX - e.left) / e.width)), s = Math.min(
      this.nowMs,
      Math.max(0, _e(a, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: s, cameraId: t });
  }
  handleEventClick(i, t) {
    i.stopPropagation(), this.emit("select-event", { event: t });
  }
  handleEventHover(i, t) {
    "ontouchstart" in window && t !== null || (this.hoveredEvent = t, this.hoverThumbFailed = !1, this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, i.clientX - 115)), this.hoverY = Math.max(12, i.clientY - 190));
  }
  handleDateOrTimeChange() {
    const i = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), e = Ee(
      (i == null ? void 0 : i.value) ?? "",
      (t == null ? void 0 : t.value) ?? "12:00"
    );
    e !== null && this.emit("jump-to-time", { timeMs: Math.min(this.nowMs, e) });
  }
  shiftFocus(i) {
    const t = this.isLive ? this.nowMs : this.playheadMs, e = Math.min(this.nowMs, Math.max(0, t + i));
    this.emit("jump-to-time", { timeMs: e });
  }
  render() {
    const i = this.getDisplayedCameras(), t = ke(this.viewStart, this.viewEnd, this.canvasWidth), e = Ct(this.events, this.activeFilters), a = Math.max(1, this.viewEnd - this.viewStart), s = bt(this.nowMs, this.viewStart, this.viewEnd), n = this.isLive ? this.nowMs : this.playheadMs, r = i.length > 1 ? Math.max(52, Math.floor(this.heightPx / i.length)) : Math.max(60, Math.min(84, this.heightPx - 64)), o = Math.max(0, Math.min(100, s * 100)), l = Se(n), d = Ce(n);
    return c`
      <div class="scrubber-section">
        <div class="scrubber-header">
          <div class="header-left">
            <button
              type="button"
              class="header-pill-btn ${this.zoomMenuOpen ? "active" : ""}"
              aria-expanded=${String(this.zoomMenuOpen)}
              aria-label="Timeline zoom range"
              @click=${() => {
      this.zoomMenuOpen = !this.zoomMenuOpen, this.zoomMenuOpen && (this.jumpSheetOpen = !1);
    }}
            >
              <span>${this.activeZoom ?? "Zoom"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${k.chevronDown}></path>
              </svg>
            </button>
          </div>

          <div class="timestamp-pill" title=${jt(n)}>
            ${Pe(n, this.nowMs)}
          </div>

          <div class="header-right">
            ${this.isLive ? u : c`
                  <button
                    type="button"
                    class="live-jump-chip"
                    @click=${() => this.emit("return-to-live")}
                    title="Return to Live"
                  >
                    <span class="live-jump-dot"></span>
                    <span>LIVE</span>
                  </button>
                `}
            <button
              type="button"
              class="header-pill-btn ${this.jumpSheetOpen ? "active" : ""}"
              aria-expanded=${String(this.jumpSheetOpen)}
              aria-label="Jump to date and time"
              title="Jump to date & time"
              @click=${() => {
      this.jumpSheetOpen = !this.jumpSheetOpen, this.jumpSheetOpen && (this.zoomMenuOpen = !1);
    }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${k.calendarClock}></path>
              </svg>
            </button>
          </div>
        </div>

        ${this.zoomMenuOpen ? c`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.zoomOut}></path>
                    </svg>
                  </button>
                  ${St.map(
      (h) => c`
                      <button
                        type="button"
                        class="sheet-btn ${this.activeZoom === h ? "active" : ""}"
                        @click=${() => {
        this.emit("select-zoom", { preset: h }), this.zoomMenuOpen = !1;
      }}
                      >
                        ${h}
                      </button>
                    `
    )}
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom in"
                    @click=${() => this.emit("step-zoom", { direction: "in" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : u}

        ${this.jumpSheetOpen ? c`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
      this.emit("return-to-live"), this.jumpSheetOpen = !1;
    }}
                  >
                    Live Now
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
      this.emit("jump-to-time", { timeMs: this.nowMs - 900 * 1e3 }), this.jumpSheetOpen = !1;
    }}
                  >
                    -15m
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
      this.emit("jump-to-time", { timeMs: this.nowMs - 3600 * 1e3 }), this.jumpSheetOpen = !1;
    }}
                  >
                    -1h
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
      this.emit("jump-to-time", {
        timeMs: this.nowMs - 1440 * 60 * 1e3
      }), this.jumpSheetOpen = !1;
    }}
                  >
                    Yesterday
                  </button>
                </div>
                <div class="sheet-grid-2">
                  <input
                    id="upt-jump-date"
                    class="sheet-input"
                    type="date"
                    .value=${l}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Date picker"
                  />
                  <input
                    id="upt-jump-time"
                    class="sheet-input"
                    type="time"
                    .value=${d}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Time picker"
                  />
                </div>
                <div class="sheet-grid-2">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Previous day"
                    @click=${() => this.shiftFocus(-1440 * 60 * 1e3)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.chevronLeft}></path>
                    </svg>
                    <span>Prev Day</span>
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Next day"
                    @click=${() => this.shiftFocus(1440 * 60 * 1e3)}
                  >
                    <span>Next Day</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : u}

        <div class="timeline-well">
          <div class="axis-row">
            ${t.map(
      (h) => c`
                <div
                  class="tick ${h.major ? "major" : ""}"
                  style="left: ${(h.ratio * 100).toFixed(4)}%"
                >
                  ${h.label ? c`<span class="tick-label">${h.label}</span>` : u}
                </div>
              `
    )}
          </div>

          <div
            class="lanes-area"
            style="max-height: ${Math.max(120, this.heightPx)}px"
            @wheel=${this.handleWheel}
            @pointerdown=${this.handlePointerDown}
            @pointermove=${this.handlePointerMove}
            @pointercancel=${() => {
      this.isDragging = !1, this.activePointers.clear();
    }}
          >
            ${i.map((h) => {
      const p = e.filter(
        (m) => m.camera_id === h.camera_id || m.entity_id === h.entity_id
      ), v = i.length > 1;
      return c`
                <div
                  class="lane ${h.camera_id === this.activeCameraId && i.length > 1 ? "focused" : ""}"
                  style="min-height: ${r}px"
                  @pointerup=${(m) => this.handlePointerUp(m, h.camera_id)}
                >
                  ${v ? c`
                        <div class="lane-label">
                          <span
                            class="lane-dot ${h.is_connected ? "" : "offline"}"
                          ></span>
                          <span>${h.name}</span>
                        </div>
                      ` : u}

                  ${this.dataMode === "enhanced" && h.is_recording ? c`<div
                        class="recording-bar"
                        style="width: ${o.toFixed(2)}%"
                      ></div>` : u}

                  ${p.map((m) => {
        const S = Math.max(
          0,
          bt(m.start, this.viewStart, this.viewEnd) * 100
        ), $ = Math.max(
          0.5,
          (Math.min(m.end, this.viewEnd) - Math.max(m.start, this.viewStart)) / a * 100
        );
        if (S > 100 || S + $ < 0) return u;
        const C = gt(m), z = A[C] ?? A.motion;
        return c`
                      <div
                        class="event-marker"
                        style="left: ${S.toFixed(3)}%; width: ${$.toFixed(
          3
        )}%; background: ${z.color};"
                        @pointerdown=${(E) => E.stopPropagation()}
                        @pointerup=${(E) => E.stopPropagation()}
                        @click=${(E) => this.handleEventClick(E, m)}
                        @mousemove=${(E) => this.handleEventHover(E, m)}
                        @mouseleave=${(E) => this.handleEventHover(E, null)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d=${z.iconPath}></path>
                        </svg>
                      </div>
                    `;
      })}
                </div>
              `;
    })}

            ${o < 100 ? c`<div
                  class="future-shade"
                  style="left: ${o.toFixed(3)}%"
                ></div>` : u}

            ${s >= 0 && s <= 1 ? c`<div
                  class="now-marker"
                  style="left: ${(s * 100).toFixed(3)}%"
                ></div>` : u}
          </div>

          <div class="center-needle">
            <div class="center-needle-cap"></div>
          </div>
        </div>
      </div>

      ${this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : u}
    `;
  }
  renderHoverTooltip(i) {
    const t = dt(i);
    return c`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${i.thumbnail_url && !this.hoverThumbFailed ? c`
              <img
                src=${i.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : u}
        <div class="tooltip-body">
          <strong>${jt(i.start)}</strong>
          <span>Duration: ${yt(i.end - i.start)}</span>
          <div class="tooltip-badges">
            ${t.map((e) => {
      const a = A[e] ?? A.motion;
      return c`
                <span class="tooltip-badge" style="background:${a.color}">
                  ${a.label}
                </span>
              `;
    })}
          </div>
        </div>
      </div>
    `;
  }
};
w.styles = q`
    :host {
      display: block;
      position: relative;
      user-select: none;
    }

    .scrubber-section {
      padding: 10px 12px 6px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
    }

    .scrubber-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      position: relative;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .header-pill-btn {
      min-height: 38px;
      min-width: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      transition: background 0.15s ease;
    }

    .header-pill-btn:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .header-pill-btn.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
    }

    .header-pill-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .timestamp-pill {
      min-height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .live-jump-chip {
      min-height: 34px;
      padding: 0 10px;
      border-radius: 999px;
      border: none;
      background: var(--upt-danger-soft, rgba(239, 68, 68, 0.16));
      color: var(--upt-danger, #ef4444);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }

    .live-jump-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }

    .inline-sheet {
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      border-radius: 12px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .sheet-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .sheet-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    button {
      font-family: inherit;
      color: inherit;
    }

    .sheet-btn {
      min-height: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text, inherit);
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      flex: 1 1 auto;
      white-space: nowrap;
    }

    .sheet-btn:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .sheet-btn.active {
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      font-weight: 600;
    }

    .sheet-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .sheet-input {
      min-height: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-family: inherit;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .timeline-well {
      position: relative;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      border-radius: 12px;
      overflow: hidden;
      touch-action: none;
    }

    .axis-row {
      position: relative;
      height: 24px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      overflow: hidden;
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      pointer-events: none;
    }

    .tick {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
    }

    .tick.major {
      border-left-color: rgba(127, 127, 127, 0.35);
    }

    .tick-label {
      position: absolute;
      top: 4px;
      left: 5px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }

    .lanes-area {
      position: relative;
      overflow-y: auto;
      overflow-x: hidden;
      cursor: grab;
    }

    .lanes-area:active {
      cursor: grabbing;
    }

    .lane {
      position: relative;
      min-height: 58px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.12));
      display: flex;
      align-items: center;
    }

    .lane:last-child {
      border-bottom: none;
    }

    .lane.focused {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 5%, transparent);
    }

    .lane-label {
      position: absolute;
      left: 8px;
      top: 6px;
      z-index: 2;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--upt-bg, #ffffff);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      display: inline-flex;
      align-items: center;
      gap: 5px;
      pointer-events: none;
      opacity: 0.92;
    }

    .lane-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--upt-success, #4caf50);
    }

    .lane-dot.offline {
      background: var(--upt-danger, #ef4444);
    }

    .recording-bar {
      position: absolute;
      left: 0;
      bottom: 8px;
      height: 5px;
      border-radius: 0 999px 999px 0;
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 42%, transparent);
      pointer-events: none;
    }

    .future-shade {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      pointer-events: none;
      z-index: 1;
      background: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 6px,
        rgba(127, 127, 127, 0.065) 6px,
        rgba(127, 127, 127, 0.065) 12px
      );
    }

    .now-marker {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--upt-live-red, #ef4444);
      z-index: 3;
      pointer-events: none;
      opacity: 0.85;
    }

    .center-needle {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 2px;
      margin-left: -1px;
      background: var(--upt-primary, #03a9f4);
      z-index: 5;
      pointer-events: none;
    }

    .center-needle-cap {
      position: absolute;
      top: 0;
      left: -4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--upt-primary, #03a9f4);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
    }

    .event-marker {
      position: absolute;
      top: 50%;
      transform: translateY(-56%);
      height: 26px;
      min-width: 24px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 5px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      z-index: 2;
      opacity: 0.94;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      transition: transform 0.12s ease, opacity 0.12s ease;
    }

    .event-marker:hover {
      transform: translateY(-56%) scale(1.08);
      opacity: 1;
      z-index: 4;
    }

    .event-marker svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .tooltip {
      position: fixed;
      z-index: 50;
      width: 230px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #f8fafc);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.34);
      overflow: hidden;
      pointer-events: none;
      font-size: 12px;
    }

    .tooltip img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
      background: #0f172a;
    }

    .tooltip-body {
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .tooltip-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .tooltip-badge {
      font-size: 10px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      color: #ffffff;
    }
  `;
M([
  f({ attribute: !1 })
], w.prototype, "cameras", 2);
M([
  f({ type: String })
], w.prototype, "activeCameraId", 2);
M([
  f({ type: String })
], w.prototype, "mode", 2);
M([
  f({ attribute: !1 })
], w.prototype, "events", 2);
M([
  f({ attribute: !1 })
], w.prototype, "activeFilters", 2);
M([
  f({ type: Number })
], w.prototype, "viewStart", 2);
M([
  f({ type: Number })
], w.prototype, "viewEnd", 2);
M([
  f({ type: Number })
], w.prototype, "playheadMs", 2);
M([
  f({ type: Number })
], w.prototype, "nowMs", 2);
M([
  f({ type: Boolean })
], w.prototype, "isLive", 2);
M([
  f({ type: String })
], w.prototype, "activeZoom", 2);
M([
  f({ type: Number })
], w.prototype, "heightPx", 2);
M([
  f({ type: String })
], w.prototype, "dataMode", 2);
M([
  g()
], w.prototype, "hoveredEvent", 2);
M([
  g()
], w.prototype, "hoverX", 2);
M([
  g()
], w.prototype, "hoverY", 2);
M([
  g()
], w.prototype, "hoverThumbFailed", 2);
M([
  g()
], w.prototype, "canvasWidth", 2);
M([
  g()
], w.prototype, "zoomMenuOpen", 2);
M([
  g()
], w.prototype, "jumpSheetOpen", 2);
M([
  Mt(".lanes-area")
], w.prototype, "lanesEl", 2);
w = M([
  G("upt-timeline-canvas")
], w);
var ze = Object.defineProperty, Fe = Object.getOwnPropertyDescriptor, _ = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? Fe(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && ze(t, e, s), s;
};
let x = class extends P {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.dataMode = "enhanced", this.activeChannel = 0, this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.isFullscreen = !1, this.boundFullscreenChange = () => {
      this.isFullscreen = document.fullscreenElement === this.rootEl;
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("fullscreenchange", this.boundFullscreenChange);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("fullscreenchange", this.boundFullscreenChange);
  }
  updated(i) {
    i.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl && this.syncVideoOffsetAndPlay(), i.has("isLive") && this.isLive && this.videoEl && this.videoEl.pause(), i.has("playing") && !this.isLive && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
  }
  syncVideoOffsetAndPlay() {
    const i = this.videoEl;
    if (!i) return;
    i.playbackRate = at[this.speedIndex], i.muted = this.muted;
    const t = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1e3), e = () => {
      Number.isFinite(i.duration) && t > 0.25 && t < i.duration && (i.currentTime = t), this.playing && i.play().catch(() => {
      });
    };
    i.readyState >= 1 ? e() : i.addEventListener("loadedmetadata", e, { once: !0 });
  }
  handleTimeUpdate() {
    const i = this.videoEl;
    if (!i || this.isLive || !this.chunkStartMs) return;
    const t = this.chunkStartMs + i.currentTime * 1e3;
    this.dispatchEvent(
      new CustomEvent("playback-progress", {
        detail: { playheadMs: Math.round(t) },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handleEnded() {
    this.isLive || this.dispatchEvent(
      new CustomEvent("chunk-ended", {
        detail: { chunkEndMs: this.chunkEndMs },
        bubbles: !0,
        composed: !0
      })
    );
  }
  cycleSpeed() {
    this.speedIndex = (this.speedIndex + 1) % at.length, this.videoEl && (this.videoEl.playbackRate = at[this.speedIndex]);
  }
  toggleMute() {
    this.muted = !this.muted, this.videoEl && (this.videoEl.muted = this.muted);
  }
  toggleFullscreen() {
    const i = this.rootEl;
    i && (document.fullscreenElement ? document.exitFullscreen().catch(() => {
    }) : i.requestFullscreen && i.requestFullscreen().catch(() => {
    }));
  }
  emitReturnToLive() {
    this.dispatchEvent(
      new CustomEvent("return-to-live", { bubbles: !0, composed: !0 })
    );
  }
  emitTogglePlayPause() {
    this.dispatchEvent(
      new CustomEvent("toggle-play-pause", { bubbles: !0, composed: !0 })
    );
  }
  emitSelectCamera(i) {
    this.cameraMenuOpen = !1, this.dispatchEvent(
      new CustomEvent("select-camera", {
        detail: { cameraId: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  renderHaStream(i) {
    var n, r, o;
    const t = (i == null ? void 0 : i.entity_id) ?? "", e = t ? (r = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : r[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && e)
      return c`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${e}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const s = ((o = e == null ? void 0 : e.attributes) == null ? void 0 : o.entity_picture) ?? "";
    return c`
      <div class="mock-live-stage">
        ${s ? c`<img src=${s} alt=${(i == null ? void 0 : i.name) ?? "Camera"} />` : u}
        ${s ? u : c`
              <div class="cam-label">${(i == null ? void 0 : i.name) ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${i ? `${i.model || "UniFi Protect"} • ${i.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
              </div>
            `}
      </div>
    `;
  }
  render() {
    const i = this.camera, t = this.isLive && this.showLiveGrid && this.cameras.length > 1, e = at[this.speedIndex], a = (i == null ? void 0 : i.name) || this.cardTitle || "UniFi Protect", s = this.cameras.length > 1;
    return c`
      <div class="player-root">
        ${this.cameraMenuOpen ? c`<div
              class="popover-backdrop"
              @click=${() => {
      this.cameraMenuOpen = !1;
    }}
            ></div>` : u}

        <div class="top-overlay">
          <div class="cam-selector-wrap">
            ${s ? c`
                  <button
                    class="glass-pill"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded=${String(this.cameraMenuOpen)}
                    aria-label="Switch camera"
                    @click=${() => {
      this.cameraMenuOpen = !this.cameraMenuOpen;
    }}
                  >
                    <span
                      class="cam-status-dot ${(i == null ? void 0 : i.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.chevronDown}></path>
                    </svg>
                  </button>
                  ${this.cameraMenuOpen ? c`
                        <div class="camera-popover" role="listbox">
                          ${this.cameras.map(
      (n) => c`
                              <button
                                type="button"
                                role="option"
                                aria-selected=${String(
        n.camera_id === (i == null ? void 0 : i.camera_id)
      )}
                                class="camera-option ${n.camera_id === (i == null ? void 0 : i.camera_id) ? "active" : ""}"
                                @click=${() => this.emitSelectCamera(n.camera_id)}
                              >
                                <span class="camera-option-left">
                                  <span
                                    class="cam-status-dot ${n.is_connected ? "" : "offline"}"
                                  ></span>
                                  <span class="camera-option-name"
                                    >${n.name}</span
                                  >
                                </span>
                              </button>
                            `
    )}
                        </div>
                      ` : u}
                ` : c`
                  <div class="glass-pill">
                    <span
                      class="cam-status-dot ${(i == null ? void 0 : i.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                  </div>
                `}
          </div>

          <div class="action-cluster">
            ${this.isLive ? u : c`
                  <button
                    type="button"
                    class="speed-btn"
                    @click=${this.cycleSpeed}
                    title="Cycle playback speed"
                    aria-label="Playback speed ${e}x"
                  >
                    ${e}x
                  </button>
                `}
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced" ? c`
                  <a
                    class="icon-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                    aria-label="Download clip"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${k.download}></path>
                    </svg>
                  </a>
                ` : u}
            <button
              type="button"
              class="icon-btn"
              @click=${this.toggleMute}
              title=${this.muted ? "Unmute" : "Mute"}
              aria-label=${this.muted ? "Unmute" : "Mute"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d=${this.muted ? k.volumeOff : k.volumeHigh}
                ></path>
              </svg>
            </button>
            <button
              type="button"
              class="icon-btn"
              @click=${this.toggleFullscreen}
              title=${this.isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              aria-label=${this.isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d=${this.isFullscreen ? k.fullscreenExit : k.fullscreen}
                ></path>
              </svg>
            </button>
          </div>
        </div>

        ${t ? c`
              <div class="live-grid">
                ${this.cameras.map(
      (n) => c`
                    <div
                      class="grid-tile ${n.camera_id === (i == null ? void 0 : i.camera_id) ? "active" : ""}"
                      @click=${() => this.emitSelectCamera(n.camera_id)}
                    >
                      ${this.renderHaStream(n)}
                      <span class="grid-tile-label">${n.name}</span>
                    </div>
                  `
    )}
              </div>
            ` : this.isLive ? this.renderHaStream(i) : c`
                <video
                  .src=${this.playbackUrl ?? ""}
                  ?muted=${this.muted}
                  playsinline
                  @click=${this.emitTogglePlayPause}
                  @timeupdate=${this.handleTimeUpdate}
                  @ended=${this.handleEnded}
                  @error=${() => this.dispatchEvent(
      new CustomEvent("video-error", {
        bubbles: !0,
        composed: !0
      })
    )}
                ></video>
              `}

        ${!this.isLive && this.loadingChunk ? c`
              <div class="status-banner">
                <div class="spinner" aria-hidden="true"></div>
                <span>Loading recorded footage…</span>
              </div>
            ` : u}
        ${!this.isLive && !this.loadingChunk && this.footageGap ? c`
              <div class="status-banner">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${k.alertCircle}></path>
                </svg>
                <strong>No footage at this timestamp</strong>
                <span class="status-banner-sub">
                  ${this.dataMode === "basic" ? "Basic Mode plays event clips only. Tap a detection marker or card below." : "There is a recording gap here. Glide the timeline or tap a detection."}
                </span>
                <button
                  type="button"
                  class="banner-btn"
                  @click=${this.emitReturnToLive}
                >
                  Return to Live
                </button>
              </div>
            ` : u}

        <div class="bottom-badge-row">
          ${this.isLive ? c`
                <div class="status-pill is-live">
                  <span class="status-dot"></span>
                  <span>LIVE</span>
                </div>
              ` : c`
                <button
                  type="button"
                  class="status-pill"
                  @click=${this.emitReturnToLive}
                  title="Jump back to Live"
                >
                  <span class="status-dot"></span>
                  <span>${this.playing ? "PLAYBACK" : "PAUSED"}</span>
                </button>
              `}
        </div>
      </div>
    `;
  }
};
x.styles = q`
    :host {
      display: block;
    }

    .player-root {
      position: relative;
      background: #0a0c10;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      user-select: none;
    }

    ha-camera-stream,
    video,
    .mock-live-stage {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: contain;
      background: #0a0c10;
    }

    video {
      cursor: pointer;
    }

    .mock-live-stage {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 30% 25%, #1e293b 0%, #090b10 75%);
      color: #e2e8f0;
      gap: 6px;
      text-align: center;
      padding: 16px;
      box-sizing: border-box;
    }

    .mock-live-stage img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .mock-live-stage .cam-label {
      position: relative;
      z-index: 1;
      font-size: 15px;
      font-weight: 600;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
    }

    .mock-live-stage .cam-sub {
      position: relative;
      z-index: 1;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.78);
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
    }

    .live-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 2px;
      width: 100%;
      height: 100%;
      background: #05070a;
    }

    .grid-tile {
      position: relative;
      background: #0f172a;
      overflow: hidden;
      cursor: pointer;
      border: 2px solid transparent;
      box-sizing: border-box;
    }

    .grid-tile.active {
      border-color: var(--upt-primary, #03a9f4);
    }

    .grid-tile-label {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.62);
      backdrop-filter: blur(8px);
      color: #ffffff;
      font-size: 11px;
      font-weight: 600;
    }

    .top-overlay {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      pointer-events: none;
      z-index: 4;
      gap: 8px;
    }

    .cam-selector-wrap {
      position: relative;
      pointer-events: auto;
      min-width: 0;
      max-width: 62%;
    }

    .glass-pill {
      min-height: 40px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      box-sizing: border-box;
      transition: background 0.15s ease;
    }

    button.glass-pill:hover {
      background: rgba(15, 18, 24, 0.8);
    }

    .cam-name-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cam-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #4caf50;
      flex-shrink: 0;
    }

    .cam-status-dot.offline {
      background: #ef4444;
    }

    .glass-pill svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
      opacity: 0.88;
    }

    .camera-popover {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      min-width: 210px;
      max-width: 280px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.36);
      padding: 6px;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .camera-option {
      min-height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      text-align: left;
      width: 100%;
      box-sizing: border-box;
    }

    .camera-option:hover {
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
    }

    .camera-option.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .camera-option-left {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .camera-option-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .action-cluster {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      text-decoration: none;
      transition: background 0.15s ease, transform 0.1s ease;
    }

    .icon-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .icon-btn:active {
      transform: scale(0.95);
    }

    .icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .speed-btn {
      min-width: 40px;
      height: 40px;
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .speed-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .bottom-badge-row {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      pointer-events: none;
      z-index: 3;
    }

    .status-pill {
      pointer-events: auto;
      min-height: 32px;
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(15, 18, 24, 0.64);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
    }

    .status-pill.is-live .status-dot {
      background: #ef4444;
      animation: livePulse 1.6s infinite;
    }

    @keyframes livePulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }

    .status-banner {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(9, 11, 16, 0.72);
      backdrop-filter: blur(4px);
      color: #f1f5f9;
      font-size: 13px;
      gap: 8px;
      padding: 16px;
      text-align: center;
      z-index: 3;
    }

    .status-banner svg {
      width: 24px;
      height: 24px;
      fill: var(--upt-primary, #41bdf5);
    }

    .status-banner-sub {
      font-size: 12px;
      color: rgba(241, 245, 249, 0.75);
      max-width: 300px;
    }

    .banner-btn {
      margin-top: 4px;
      min-height: 40px;
      padding: 0 16px;
      border-radius: 999px;
      border: none;
      background: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      font-size: 13px;
      font-weight: 600;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 2.5px solid rgba(255, 255, 255, 0.25);
      border-top-color: var(--upt-primary, #41bdf5);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .popover-backdrop {
      position: absolute;
      inset: 0;
      z-index: 3;
    }
  `;
_([
  f({ attribute: !1 })
], x.prototype, "hass", 2);
_([
  f({ attribute: !1 })
], x.prototype, "camera", 2);
_([
  f({ attribute: !1 })
], x.prototype, "cameras", 2);
_([
  f({ type: String })
], x.prototype, "cardTitle", 2);
_([
  f({ type: Boolean })
], x.prototype, "isLive", 2);
_([
  f({ type: Boolean })
], x.prototype, "playing", 2);
_([
  f({ type: Boolean })
], x.prototype, "showLiveGrid", 2);
_([
  f({ type: Number })
], x.prototype, "playheadMs", 2);
_([
  f({ type: String })
], x.prototype, "playbackUrl", 2);
_([
  f({ type: String })
], x.prototype, "downloadUrl", 2);
_([
  f({ type: Number })
], x.prototype, "chunkStartMs", 2);
_([
  f({ type: Number })
], x.prototype, "chunkEndMs", 2);
_([
  f({ type: Boolean })
], x.prototype, "loadingChunk", 2);
_([
  f({ type: Boolean })
], x.prototype, "footageGap", 2);
_([
  f({ type: String })
], x.prototype, "dataMode", 2);
_([
  f({ type: Number })
], x.prototype, "activeChannel", 2);
_([
  g()
], x.prototype, "muted", 2);
_([
  g()
], x.prototype, "speedIndex", 2);
_([
  g()
], x.prototype, "cameraMenuOpen", 2);
_([
  g()
], x.prototype, "isFullscreen", 2);
_([
  Mt("video")
], x.prototype, "videoEl", 2);
_([
  Mt(".player-root")
], x.prototype, "rootEl", 2);
x = _([
  G("upt-video-player")
], x);
function Ie(i, t = "") {
  const e = `${i} ${t}`.toLowerCase();
  return e.includes("doorbell") || e.includes("ring") ? "ring" : e.includes("license_plate") || e.includes("vehicle_plate") ? "license_plate" : e.includes("face") ? "face" : e.includes("package") ? "package" : e.includes("person") || e.includes("human") ? "person" : e.includes("vehicle") || e.includes("car") ? "vehicle" : e.includes("animal") || e.includes("pet") ? "animal" : e.includes("audio") || e.includes("speak") || e.includes("bark") || e.includes("cry") || e.includes("alarm") ? "audio" : e.includes("motion") ? "motion" : null;
}
function He(i) {
  if (typeof i == "number" && Number.isFinite(i))
    return i < 1e11 ? Math.round(i * 1e3) : Math.round(i);
  if (typeof i == "string") {
    const t = Date.parse(i);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class Ue {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var r, o;
    let e = [];
    try {
      e = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      e = [];
    }
    const a = new Map(e.map((l) => [l.entity_id, l])), s = t.length > 0 ? t : Object.keys(this.hass.states).filter((l) => l.startsWith("camera.")), n = [];
    this.sensorMap.clear();
    for (const l of s) {
      const d = this.hass.states[l], h = a.get(l), p = (h == null ? void 0 : h.device_id) ?? null, v = String(
        ((r = d == null ? void 0 : d.attributes) == null ? void 0 : r.friendly_name) ?? (h == null ? void 0 : h.name) ?? (h == null ? void 0 : h.original_name) ?? l
      ), m = [], S = [];
      for (const $ of e) {
        if (p && $.device_id !== p) continue;
        if (!p) {
          const E = l.replace(/^camera\./, "").split("_")[0];
          if (!$.entity_id.includes(E)) continue;
        }
        if (!$.entity_id.startsWith("binary_sensor.") && !$.entity_id.startsWith("event."))
          continue;
        const C = ((o = this.hass.states[$.entity_id]) == null ? void 0 : o.attributes) ?? {}, z = Ie(
          $.entity_id,
          String(C.friendly_name ?? $.original_name ?? "")
        );
        z && (m.push({ entityId: $.entity_id, type: z }), S.includes(z) || S.push(z));
      }
      this.sensorMap.set(l, m), n.push({
        camera_id: l,
        entity_id: l,
        entity_ids: [l],
        name: v,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (d == null ? void 0 : d.state) !== "unavailable",
        is_recording: (d == null ? void 0 : d.state) === "recording",
        smart_detect_types: S.length > 0 ? S : ["motion", "person"],
        channels: [
          {
            id: 0,
            name: "Primary",
            width: 1920,
            height: 1080,
            fps: 24,
            enabled: !0
          }
        ],
        high_channel: 0,
        scrub_channel: 0,
        earliest_recording: null
      });
    }
    return n;
  }
  async getEvents(t, e, a, s) {
    var d;
    const n = /* @__PURE__ */ new Map();
    for (const h of t)
      for (const p of this.sensorMap.get(h) ?? [])
        (!s || s.length === 0 || s.includes(p.type)) && n.set(p.entityId, { cameraId: h, type: p.type });
    const r = Array.from(n.keys());
    if (r.length === 0) return [];
    let o = {};
    try {
      o = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(e).toISOString(),
        end_time: new Date(a).toISOString(),
        entity_ids: r,
        minimal_response: !1,
        significant_changes_only: !1
      });
    } catch {
      return [];
    }
    const l = [];
    for (const [h, p] of Object.entries(o)) {
      const v = n.get(h);
      if (!v || !Array.isArray(p)) continue;
      let m = null;
      for (let S = 0; S < p.length; S++) {
        const $ = p[S], C = He($.lc ?? $.lu ?? ((d = $.a) == null ? void 0 : d.last_triggered));
        if (C !== null) {
          if (h.startsWith("event.")) {
            $.s && $.s !== "unavailable" && $.s !== "unknown" && l.push({
              id: `${h}_${C}`,
              camera_id: v.cameraId,
              entity_id: v.cameraId,
              type: v.type,
              smart_detect_types: v.type === "motion" ? [] : [v.type],
              start: C,
              end: C + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          $.s === "on" ? m === null && (m = C) : m !== null && (l.push({
            id: `${h}_${m}`,
            camera_id: v.cameraId,
            entity_id: v.cameraId,
            type: v.type,
            smart_detect_types: v.type === "motion" ? [] : [v.type],
            start: m,
            end: Math.max(m + 5e3, C),
            score: null,
            thumbnail_url: null
          }), m = null);
        }
      }
      m !== null && l.push({
        id: `${h}_${m}`,
        camera_id: v.cameraId,
        entity_id: v.cameraId,
        type: v.type,
        smart_detect_types: v.type === "motion" ? [] : [v.type],
        start: m,
        end: Math.min(a, m + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return l.sort((h, p) => h.start - p.start), l;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], e = /* @__PURE__ */ new Set(), a = ["media-source://unifiprotect"];
    let s = 0;
    for (; a.length > 0 && s < 12; ) {
      s++;
      const n = a.shift();
      if (!e.has(n)) {
        e.add(n);
        try {
          const r = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: n
          });
          for (const o of r.children ?? [])
            o.can_play ? t.push({
              title: o.title,
              mediaContentId: o.media_content_id,
              startMs: je(o.title)
            }) : o.can_expand && a.length < 20 && a.push(o.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, e, a, s, n) {
    const r = (n == null ? void 0 : n.start) ?? e;
    let l = (n == null ? void 0 : n.media_content_id) ?? null;
    if (!l) {
      const d = await this._loadProtectMediaClips(), h = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let p = 1 / 0;
      for (const v of d) {
        const m = v.title.toLowerCase();
        if (!(h.length === 0 || h.some((C) => m.includes(C)))) continue;
        const $ = v.startMs !== null ? Math.abs(v.startMs - r) : 6e4;
        $ < 300 * 1e3 && $ < p && (p = $, l = v.mediaContentId);
      }
    }
    if (!l) return null;
    try {
      const d = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: l
      });
      return d != null && d.url ? {
        url: d.url,
        download_url: null,
        start: e,
        end: a,
        channel: s
      } : null;
    } catch {
      return null;
    }
  }
}
function je(i) {
  const t = i.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const e = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(e) ? null : e;
}
class Ne {
  constructor(t) {
    this.hass = t, this.mode = "enhanced", this.status = null;
  }
  get isConnected() {
    var t;
    return !!((t = this.status) != null && t.connected);
  }
  async initialize(t) {
    const e = await this.hass.callWS({
      type: "unifi_protect_timeline/status"
    });
    if (this.status = e, t.length === 0)
      return e.cameras;
    const a = new Set(t), s = e.cameras.filter(
      (n) => n.entity_id && a.has(n.entity_id) || n.entity_ids.some((r) => a.has(r)) || a.has(n.camera_id)
    );
    return s.length === 0 ? e.cameras : s.sort((n, r) => {
      const o = t.findIndex(
        (d) => d === n.entity_id || n.entity_ids.includes(d) || d === n.camera_id
      ), l = t.findIndex(
        (d) => d === r.entity_id || r.entity_ids.includes(d) || d === r.camera_id
      );
      return o - l;
    });
  }
  async getEvents(t, e, a, s) {
    const n = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(e),
      end: Math.round(a)
    };
    return s && s.length > 0 && (n.types = s), (await this.hass.callWS(n)).events ?? [];
  }
  async getVideoUrl(t, e, a, s) {
    return a <= e ? null : await this.hass.callWS({
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(e),
      end: Math.round(a),
      channel: s
    });
  }
}
async function Re(i, t) {
  const e = new Ne(i);
  try {
    const n = await e.initialize(t);
    if (e.isConnected)
      return { source: e, cameras: n };
  } catch {
  }
  const a = new Ue(i), s = await a.initialize(t);
  return { source: a, cameras: s };
}
var Ve = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, Et = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? Be(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && Ve(t, e, s), s;
};
let et = class extends P {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:unifi-protect-timeline-card"
    };
  }
  setConfig(i) {
    this._config = { ...i };
  }
  getCameraEntities() {
    var t;
    const i = ((t = this.hass) == null ? void 0 : t.states) ?? {};
    return Object.keys(i).filter((e) => e.startsWith("camera.")).sort().map((e) => {
      var a, s;
      return {
        entityId: e,
        name: String(((s = (a = i[e]) == null ? void 0 : a.attributes) == null ? void 0 : s.friendly_name) ?? e)
      };
    });
  }
  updateConfig(i) {
    this._config = { ...this._config, ...i }, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
  toggleMultiCamera(i, t) {
    const e = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    );
    t ? e.add(i) : e.delete(i), this.updateConfig({ cameras: Array.from(e) });
  }
  toggleVisibleFilter(i, t) {
    const e = new Set(
      this._config.visible_filters ?? B
    );
    t ? e.add(i) : e.delete(i), this.updateConfig({
      visible_filters: B.filter((a) => e.has(a))
    });
  }
  render() {
    const i = this.getCameraEntities(), t = this._config.mode ?? "single", e = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    ), a = new Set(
      this._config.visible_filters ?? B
    );
    return c`
      <div class="editor-form">
        <div class="field">
          <label>Title (optional)</label>
          <input
            type="text"
            .value=${this._config.title ?? ""}
            placeholder="UniFi Protect Timeline"
            @input=${(s) => this.updateConfig({
      title: s.target.value
    })}
          />
        </div>

        <div class="field">
          <label>View Mode</label>
          <select
            .value=${t}
            @change=${(s) => this.updateConfig({
      mode: s.target.value
    })}
          >
            <option value="single">Single-Camera Timeline</option>
            <option value="multi">Multi-Camera Stacked Lanes</option>
          </select>
        </div>

        ${t === "single" ? c`
              <div class="field">
                <label>Primary Camera</label>
                <select
                  .value=${this._config.camera ?? ""}
                  @change=${(s) => this.updateConfig({
      camera: s.target.value
    })}
                >
                  <option value="">Auto-select first camera</option>
                  ${i.map(
      (s) => c`
                      <option value=${s.entityId}>
                        ${s.name} (${s.entityId})
                      </option>
                    `
    )}
                </select>
              </div>
            ` : c`
              <div class="field">
                <label>Cameras (Multi-Lane)</label>
                <div class="checkbox-grid">
                  ${i.map(
      (s) => c`
                      <label class="check-item">
                        <input
                          type="checkbox"
                          .checked=${e.has(s.entityId)}
                          @change=${(n) => this.toggleMultiCamera(
        s.entityId,
        n.target.checked
      )}
                        />
                        <span>${s.name}</span>
                      </label>
                    `
    )}
                </div>
              </div>

              <label class="check-item">
                <input
                  type="checkbox"
                  .checked=${!!this._config.show_live_grid}
                  @change=${(s) => this.updateConfig({
      show_live_grid: s.target.checked
    })}
                />
                <span>Show compact multi-camera live grid</span>
              </label>
            `}

        <div class="field-row">
          <div class="field" style="flex:1">
            <label>Default Zoom</label>
            <select
              .value=${this._config.default_zoom ?? "1h"}
              @change=${(s) => this.updateConfig({
      default_zoom: s.target.value
    })}
            >
              ${St.map(
      (s) => c`<option value=${s}>${s}</option>`
    )}
            </select>
          </div>

          <div class="field" style="flex:1">
            <label>Playback Quality</label>
            <select
              .value=${this._config.playback_quality ?? "auto"}
              @change=${(s) => this.updateConfig({
      playback_quality: s.target.value
    })}
            >
              <option value="auto">Auto (Low/Med scrub, High play)</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div class="field-row">
          <div class="field" style="flex:1">
            <label>Timeline Height (px)</label>
            <input
              type="number"
              min="80"
              max="500"
              .value=${String(this._config.timeline_height ?? 150)}
              @change=${(s) => this.updateConfig({
      timeline_height: Number(
        s.target.value || 150
      )
    })}
            />
          </div>
        </div>

        <div class="field">
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${this._config.show_filmstrip !== !1}
              @change=${(s) => this.updateConfig({
      show_filmstrip: s.target.checked
    })}
            />
            <span>Show recent detections filmstrip</span>
          </label>
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${!!this._config.show_event_drawer}
              @change=${(s) => this.updateConfig({
      show_event_drawer: s.target.checked
    })}
            />
            <span>Show detections as expanded list by default</span>
          </label>
        </div>

        ${i.length === 0 ? c`<small>No camera.* entities found in Home Assistant state.</small>` : u}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${B.map(
      (s) => c`
                <label class="check-item">
                  <input
                    type="checkbox"
                    .checked=${a.has(s)}
                    @change=${(n) => this.toggleVisibleFilter(
        s,
        n.target.checked
      )}
                  />
                  <span>${A[s].label}</span>
                </label>
              `
    )}
          </div>
        </div>
      </div>
    `;
  }
};
et.styles = q`
    .editor-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
      color: var(--primary-text-color, inherit);
      font-family: inherit;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    label {
      font-size: 12px;
      font-weight: 600;
    }

    input[type="text"],
    input[type="number"],
    select {
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: var(--card-background-color, transparent);
      color: inherit;
      font-size: 13px;
    }

    .checkbox-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 500;
    }
  `;
Et([
  f({ attribute: !1 })
], et.prototype, "hass", 2);
Et([
  g()
], et.prototype, "_config", 2);
et = Et([
  G("unifi-protect-timeline-card-editor")
], et);
const Ze = q`
  :host {
    display: block;
    --upt-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
    --upt-surface: var(
      --ha-color-fill-neutral-normal-resting,
      var(--secondary-background-color, rgba(127, 127, 127, 0.08))
    );
    --upt-surface-hover: var(
      --ha-color-fill-neutral-normal-hover,
      rgba(127, 127, 127, 0.14)
    );
    --upt-surface-strong: rgba(127, 127, 127, 0.16);
    --upt-text: var(--ha-color-text-primary, var(--primary-text-color, #212121));
    --upt-text-muted: var(
      --ha-color-text-secondary,
      var(--secondary-text-color, #6b7280)
    );
    --upt-primary: var(--primary-color, #03a9f4);
    --upt-primary-soft: color-mix(in srgb, var(--upt-primary) 16%, transparent);
    --upt-primary-text: var(--text-primary-color, #ffffff);
    --upt-divider: var(--divider-color, rgba(127, 127, 127, 0.14));
    --upt-card-border: var(
      --ha-card-border-color,
      var(--divider-color, rgba(127, 127, 127, 0.14))
    );
    --upt-radius: var(--ha-card-border-radius, 12px);
    --upt-control-radius: 12px;
    --upt-pill-radius: 999px;
    --upt-danger: var(--error-color, #db4437);
    --upt-danger-soft: color-mix(in srgb, var(--upt-danger) 16%, transparent);
    --upt-warning: var(--warning-color, #f59e0b);
    --upt-success: var(--success-color, #4caf50);
    --upt-live-red: #ef4444;
    --upt-space-1: var(--ha-space-1, 4px);
    --upt-space-2: var(--ha-space-2, 8px);
    --upt-space-3: var(--ha-space-3, 12px);
    --upt-space-4: var(--ha-space-4, 16px);
    --upt-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, Roboto, system-ui, -apple-system, sans-serif)
    );
    color: var(--upt-text);
    font-family: var(--upt-font);
    -webkit-tap-highlight-color: transparent;
  }

  ha-card,
  .card-shell {
    container-type: inline-size;
    background: var(--upt-bg);
    border-radius: var(--upt-radius);
    border: var(--ha-card-border-width, 1px) solid var(--upt-card-border);
    box-shadow: var(--ha-card-box-shadow, none);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .basic-notice {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 12px;
    font-size: 12px;
    font-weight: 500;
    color: var(--upt-warning);
    background: color-mix(in srgb, var(--upt-warning) 10%, transparent);
    border-bottom: 1px solid var(--upt-divider);
  }

  .basic-notice-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .basic-notice svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
    flex-shrink: 0;
  }

  button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:focus-visible,
  select:focus-visible,
  input:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--upt-primary);
    outline-offset: 2px;
  }
`, xt = 180 * 1e3, We = 25 * 1e3, qe = 4 * 1e3;
function L(i, t) {
  return t - i <= qe;
}
function Nt(i, t, e = xt) {
  const a = Math.max(0, Math.round(i));
  if (L(a, t))
    return null;
  const s = Math.min(t, a + Math.max(3e4, e));
  return s <= a ? null : { start: a, end: s };
}
function Ge(i, t, e) {
  return L(t, e) ? !1 : t - i <= We;
}
function Rt(i, t, e) {
  var o;
  const a = (e == null ? void 0 : e.high_channel) ?? 0, s = (e == null ? void 0 : e.scrub_channel) ?? a, n = (e == null ? void 0 : e.channels) ?? [], r = ((o = n.find((l) => l.enabled && l.name.toLowerCase().includes("medium"))) == null ? void 0 : o.id) ?? (n.length > 1 ? n[1].id : a);
  switch (t) {
    case "high":
      return a;
    case "medium":
      return r;
    case "low":
      return s;
    case "auto":
    default:
      return i === "scrub" ? s : a;
  }
}
var Ye = Object.defineProperty, Xe = Object.getOwnPropertyDescriptor, y = (i, t, e, a) => {
  for (var s = a > 1 ? void 0 : a ? Xe(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (s = (a ? r(t, e, s) : r(s)) || s);
  return a && s && Ye(t, e, s), s;
};
let b = class extends P {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.dataMode = "enhanced", this.cameras = [], this.activeCameraId = "", this.events = [], this.activeFilters = ["all"], this.drawerOpen = !1, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.nowMs = Date.now(), this.spanMs = I["1h"], this.viewStart = Date.now() - I["1h"] / 2, this.viewEnd = Date.now() + I["1h"] / 2, this.playheadMs = Date.now(), this.activeZoom = "1h", this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.activeChannel = 0, this.loadingChunk = !1, this.footageGap = !1, this.initializing = !1, this.dataSource = null, this.initializedHassRef = null, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.lastEventFetchKey = "";
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-timeline-card-editor");
  }
  static getStubConfig(i) {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: Object.keys((i == null ? void 0 : i.states) ?? {}).find(
        (e) => e.startsWith("camera.")
      ) ?? "",
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      show_event_drawer: !1,
      timeline_height: 150
    };
  }
  setConfig(i) {
    const t = i.default_zoom ?? "1h", e = I[t] ?? I["1h"], a = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      timeline_height: 150,
      ...i
    }, this.activeZoom = t, this.spanMs = e, this.drawerOpen = !!i.show_event_drawer, this.nowMs = a, this.playheadMs = a, this.playing = !0, this.syncCenteredWindow(a), this.initializedHassRef = null, this.hass && this.initDataSource();
  }
  getCardSize() {
    return this.drawerOpen ? 9 : this.config.show_filmstrip === !1 ? 6 : 8;
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto"
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.tickTimer = window.setInterval(() => this.handleClockTick(), 2e3), this.hass && !this.dataSource && this.initDataSource();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.tickTimer && window.clearInterval(this.tickTimer), this.eventFetchTimer && window.clearTimeout(this.eventFetchTimer), this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer);
  }
  updated(i) {
    i.has("hass") && this.hass && this.hass !== this.initializedHassRef && (!this.dataSource || this.initializedHassRef === null) && this.initDataSource();
  }
  syncCenteredWindow(i) {
    const t = Ae(i, this.spanMs);
    this.viewStart = t.start, this.viewEnd = t.end;
  }
  getConfiguredEntityIds() {
    const i = [];
    this.config.camera && i.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !i.includes(t) && i.push(t);
    return i;
  }
  async initDataSource() {
    if (!(!this.hass || this.initializing)) {
      this.initializing = !0, this.initializedHassRef = this.hass;
      try {
        const { source: i, cameras: t } = await Re(
          this.hass,
          this.getConfiguredEntityIds()
        );
        this.dataSource = i, this.dataMode = i.mode, this.cameras = t, t.length > 0 && !t.some((e) => e.camera_id === this.activeCameraId) && (this.activeCameraId = t[0].camera_id), await this.fetchEventsImmediate();
      } finally {
        this.initializing = !1;
      }
    }
  }
  getActiveCamera() {
    return this.cameras.find((i) => i.camera_id === this.activeCameraId) ?? this.cameras[0];
  }
  handleClockTick() {
    const i = Date.now();
    this.nowMs = i, this.isLive && (this.playheadMs = i, this.syncCenteredWindow(i));
  }
  scheduleEventFetch() {
    this.eventFetchTimer && window.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = window.setTimeout(() => {
      this.fetchEventsImmediate();
    }, 220);
  }
  async fetchEventsImmediate() {
    var o;
    if (!this.dataSource || this.cameras.length === 0) return;
    const i = this.config.mode === "multi" ? this.cameras.map((l) => l.camera_id) : [((o = this.getActiveCamera()) == null ? void 0 : o.camera_id) ?? this.cameras[0].camera_id], t = this.viewEnd - this.viewStart, e = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(t * 0.5))
    ), a = Math.max(0, Math.round(this.viewStart - e)), s = Math.round(Math.min(this.nowMs, this.viewEnd + e)), n = `${i.join(",")}:${Math.floor(a / 3e4)}:${Math.floor(
      s / 3e4
    )}`;
    if (n === this.lastEventFetchKey) return;
    this.lastEventFetchKey = n;
    const r = await this.dataSource.getEvents(i, a, s);
    this.events = Yt(r);
  }
  async loadPlaybackAt(i, t, e) {
    const a = this.getActiveCamera();
    if (!this.dataSource || !a) return;
    const s = Date.now();
    if (this.nowMs = s, L(i, s)) {
      this.returnToLive();
      return;
    }
    const n = Nt(i, s, xt);
    if (!n) {
      this.returnToLive();
      return;
    }
    const r = this.config.playback_quality ?? "auto", o = Rt(t, r, a);
    this.isLive = !1, this.playing = !0, this.playheadMs = i, this.activeEventId = (e == null ? void 0 : e.id) ?? null, this.syncCenteredWindow(i), this.activeChannel = o, this.loadingChunk = !0, this.footageGap = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    try {
      const l = await this.dataSource.getVideoUrl(
        a,
        n.start,
        n.end,
        o,
        e
      );
      if (!l || !l.url) {
        this.playbackUrl = null, this.downloadUrl = null, this.footageGap = !0;
        return;
      }
      this.playbackUrl = l.url, this.downloadUrl = l.download_url, this.chunkStartMs = l.start, this.chunkEndMs = l.end, this.activeChannel = l.channel, this.footageGap = !1;
    } catch {
      this.playbackUrl = null, this.downloadUrl = null, this.footageGap = !0;
    } finally {
      this.loadingChunk = !1;
    }
  }
  async maybePrefetchNext(i) {
    const t = this.getActiveCamera();
    if (!this.dataSource || !t || !this.chunkEndMs || !Ge(i, this.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this.chunkEndMs || this.prefetchingStartMs === this.chunkEndMs) return;
    const e = Nt(
      this.chunkEndMs,
      Date.now(),
      xt
    );
    if (!e) return;
    this.prefetchingStartMs = e.start;
    const a = Rt(
      "play",
      this.config.playback_quality ?? "auto",
      t
    );
    try {
      const s = await this.dataSource.getVideoUrl(
        t,
        e.start,
        e.end,
        a
      );
      s && s.url && (this.prefetchedChunk = s);
    } catch {
    } finally {
      this.prefetchingStartMs = null;
    }
  }
  returnToLive() {
    const i = Date.now();
    this.nowMs = i, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.playheadMs = i, this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.footageGap = !1, this.loadingChunk = !1, this.prefetchedChunk = null, this.syncCenteredWindow(i), this.scheduleEventFetch();
  }
  handleSelectCamera(i) {
    !i || i === this.activeCameraId || (this.activeCameraId = i, this.activeEventId = null, this.lastEventFetchKey = "", this.fetchEventsImmediate(), this.isLive || this.loadPlaybackAt(this.playheadMs, "play"));
  }
  handleZoomChange(i) {
    const t = Math.max(
      lt,
      Math.min(ct, i)
    );
    this.spanMs = t, this.syncCenteredWindow(this.isLive ? this.nowMs : this.playheadMs), this.activeZoom = St.find(
      (e) => Math.abs(I[e] - t) < 2e3
    ) ?? null, this.scheduleEventFetch();
  }
  handleScrubMove(i) {
    const t = Math.min(this.nowMs, Math.max(0, i));
    this.isLive = !1, this.activeEventId = null, this.playheadMs = t, this.syncCenteredWindow(t), this.scheduleEventFetch(), this.dataMode === "enhanced" && (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), this.scrubFetchTimer = window.setTimeout(() => {
      this.loadPlaybackAt(t, "scrub");
    }, 180));
  }
  handleScrubEnd(i) {
    if (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), L(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.loadPlaybackAt(i, "play");
  }
  handleSeekTime(i, t) {
    t && t !== this.activeCameraId && (this.activeCameraId = t, this.lastEventFetchKey = "");
    const e = Math.min(Date.now(), Math.max(0, i));
    if (L(e, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = e, this.syncCenteredWindow(e), this.scheduleEventFetch(), this.loadPlaybackAt(e, "play");
  }
  handleSelectEvent(i) {
    i.camera_id && i.camera_id !== this.activeCameraId && (this.activeCameraId = i.camera_id), this.activeEventId = i.id, this.playheadMs = i.start, this.syncCenteredWindow(i.start), this.scheduleEventFetch(), this.loadPlaybackAt(i.start, "play", i);
  }
  handleStepEvent(i) {
    const t = this.getActiveCamera(), e = this.config.mode === "multi" || !t ? this.events : this.events.filter((s) => s.camera_id === t.camera_id), a = $e(
      e,
      this.isLive ? this.nowMs : this.playheadMs,
      i,
      this.activeFilters
    );
    a && this.handleSelectEvent(a);
  }
  handleSkipSeconds(i) {
    const t = this.isLive ? this.nowMs : this.playheadMs, e = Math.min(Date.now(), Math.max(0, t + i * 1e3));
    if (L(e, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = e, this.syncCenteredWindow(e), this.scheduleEventFetch(), this.loadPlaybackAt(e, "play");
  }
  handleTogglePlayPause() {
    if (this.isLive) {
      this.handleSkipSeconds(-10);
      return;
    }
    this.playing = !this.playing;
  }
  handleChunkEnded(i) {
    const t = Date.now();
    if (L(i, t)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === i) {
      const e = this.prefetchedChunk;
      this.prefetchedChunk = null, this.playbackUrl = e.url, this.downloadUrl = e.download_url, this.chunkStartMs = e.start, this.chunkEndMs = e.end, this.playheadMs = e.start, this.syncCenteredWindow(e.start), this.activeChannel = e.channel;
      return;
    }
    this.loadPlaybackAt(i, "play");
  }
  render() {
    const i = this.getActiveCamera(), t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : B, e = Ct(this.events, this.activeFilters), a = Math.min(this.viewEnd, this.nowMs), s = e.filter(
      (o) => o.end >= this.viewStart && o.start <= a
    ), n = s.length > 0 ? s : e, r = this.config.show_filmstrip !== !1 || this.drawerOpen;
    return c`
      <ha-card class="card-shell">
        ${this.dataMode === "basic" ? c`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${k.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : u}

        <upt-video-player
          .hass=${this.hass}
          .camera=${i}
          .cameras=${this.cameras}
          .cardTitle=${this.config.title ?? ""}
          .isLive=${this.isLive}
          .playing=${this.playing}
          .showLiveGrid=${!!(this.config.mode === "multi" && this.config.show_live_grid)}
          .playheadMs=${this.playheadMs}
          .playbackUrl=${this.playbackUrl}
          .downloadUrl=${this.downloadUrl}
          .chunkStartMs=${this.chunkStartMs}
          .chunkEndMs=${this.chunkEndMs}
          .loadingChunk=${this.loadingChunk}
          .footageGap=${this.footageGap}
          .dataMode=${this.dataMode}
          .activeChannel=${this.activeChannel}
          @return-to-live=${this.returnToLive}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @select-camera=${(o) => this.handleSelectCamera(o.detail.cameraId)}
          @playback-progress=${(o) => {
      this.playheadMs = o.detail.playheadMs, this.syncCenteredWindow(this.playheadMs), L(this.playheadMs, Date.now()) ? this.returnToLive() : this.maybePrefetchNext(this.playheadMs);
    }}
          @chunk-ended=${(o) => this.handleChunkEnded(o.detail.chunkEndMs)}
          @video-error=${() => {
      this.footageGap = !0;
    }}
        ></upt-video-player>

        <upt-timeline-canvas
          .cameras=${this.cameras}
          .activeCameraId=${(i == null ? void 0 : i.camera_id) ?? ""}
          .mode=${this.config.mode ?? "single"}
          .events=${this.events}
          .activeFilters=${this.activeFilters}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .playheadMs=${this.playheadMs}
          .nowMs=${this.nowMs}
          .isLive=${this.isLive}
          .activeZoom=${this.activeZoom}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${this.dataMode}
          @zoom-change=${(o) => this.handleZoomChange(o.detail.targetSpanMs)}
          @select-zoom=${(o) => this.handleZoomChange(I[o.detail.preset])}
          @step-zoom=${(o) => {
      const l = o.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(this.spanMs * l);
    }}
          @jump-to-time=${(o) => this.handleSeekTime(o.detail.timeMs)}
          @return-to-live=${this.returnToLive}
          @scrub-move=${(o) => this.handleScrubMove(o.detail.playheadMs)}
          @scrub-end=${(o) => this.handleScrubEnd(o.detail.playheadMs)}
          @seek-time=${(o) => this.handleSeekTime(o.detail.playheadMs, o.detail.cameraId)}
          @select-event=${(o) => this.handleSelectEvent(o.detail.event)}
        ></upt-timeline-canvas>

        <upt-controls-bar
          .isLive=${this.isLive}
          .playing=${this.playing}
          .visibleFilters=${t}
          .activeFilters=${this.activeFilters}
          @skip-seconds=${(o) => this.handleSkipSeconds(o.detail.deltaSeconds)}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @filters-change=${(o) => {
      this.activeFilters = o.detail.filters;
    }}
          @step-event=${(o) => this.handleStepEvent(o.detail.direction)}
        ></upt-controls-bar>

        <upt-event-drawer
          .visible=${r}
          .listExpanded=${this.drawerOpen}
          .events=${n}
          .cameras=${this.cameras}
          .showCameraName=${this.config.mode === "multi"}
          .activeEventId=${this.activeEventId}
          @select-event=${(o) => this.handleSelectEvent(o.detail.event)}
          @toggle-drawer=${() => {
      this.drawerOpen = !this.drawerOpen;
    }}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
};
b.styles = Ze;
y([
  f({ attribute: !1 })
], b.prototype, "hass", 2);
y([
  g()
], b.prototype, "config", 2);
y([
  g()
], b.prototype, "dataMode", 2);
y([
  g()
], b.prototype, "cameras", 2);
y([
  g()
], b.prototype, "activeCameraId", 2);
y([
  g()
], b.prototype, "events", 2);
y([
  g()
], b.prototype, "activeFilters", 2);
y([
  g()
], b.prototype, "drawerOpen", 2);
y([
  g()
], b.prototype, "isLive", 2);
y([
  g()
], b.prototype, "playing", 2);
y([
  g()
], b.prototype, "activeEventId", 2);
y([
  g()
], b.prototype, "nowMs", 2);
y([
  g()
], b.prototype, "spanMs", 2);
y([
  g()
], b.prototype, "viewStart", 2);
y([
  g()
], b.prototype, "viewEnd", 2);
y([
  g()
], b.prototype, "playheadMs", 2);
y([
  g()
], b.prototype, "activeZoom", 2);
y([
  g()
], b.prototype, "playbackUrl", 2);
y([
  g()
], b.prototype, "downloadUrl", 2);
y([
  g()
], b.prototype, "chunkStartMs", 2);
y([
  g()
], b.prototype, "chunkEndMs", 2);
y([
  g()
], b.prototype, "activeChannel", 2);
y([
  g()
], b.prototype, "loadingChunk", 2);
y([
  g()
], b.prototype, "footageGap", 2);
y([
  g()
], b.prototype, "initializing", 2);
b = y([
  G("unifi-protect-timeline-card")
], b);
window.customCards = window.customCards || [];
window.customCards.some(
  (i) => i.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "Home Assistant-native UniFi Protect live view with a center-locked mobile scrubber, smart-detection filters, and detections filmstrip.",
  preview: !0
});
export {
  b as UnifiProtectTimelineCard
};
