/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, gt = st.ShadowRoot && (st.ShadyCSS === void 0 || st.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, bt = Symbol(), Et = /* @__PURE__ */ new WeakMap();
let Ht = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== bt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (gt && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = Et.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && Et.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Yt = (i) => new Ht(typeof i == "string" ? i : i + "", void 0, bt), V = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((s, a, n) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[n + 1], i[0]);
  return new Ht(e, i, bt);
}, Kt = (i, t) => {
  if (gt) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), a = st.litNonce;
    a !== void 0 && s.setAttribute("nonce", a), s.textContent = e.cssText, i.appendChild(s);
  }
}, kt = gt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Yt(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Jt, defineProperty: Qt, getOwnPropertyDescriptor: te, getOwnPropertyNames: ee, getOwnPropertySymbols: ie, getPrototypeOf: se } = Object, L = globalThis, Ct = L.trustedTypes, ae = Ct ? Ct.emptyScript : "", dt = L.reactiveElementPolyfillSupport, q = (i, t) => i, nt = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? ae : null;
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
} }, yt = (i, t) => !Jt(i, t), At = { attribute: !0, type: String, converter: nt, reflect: !1, useDefault: !1, hasChanged: yt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), L.litPropertyMetadata ?? (L.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let N = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = At) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), a = this.getPropertyDescriptor(t, s, e);
      a !== void 0 && Qt(this.prototype, t, a);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: a, set: n } = te(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: a, set(r) {
      const l = a == null ? void 0 : a.call(this);
      n == null || n.call(this, r), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? At;
  }
  static _$Ei() {
    if (this.hasOwnProperty(q("elementProperties"))) return;
    const t = se(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(q("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(q("properties"))) {
      const e = this.properties, s = [...ee(e), ...ie(e)];
      for (const a of s) this.createProperty(a, e[a]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, a] of e) this.elementProperties.set(s, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const a = this._$Eu(e, s);
      a !== void 0 && this._$Eh.set(a, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const a of s) e.unshift(kt(a));
    } else t !== void 0 && e.push(kt(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Kt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostConnected) == null ? void 0 : s.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostDisconnected) == null ? void 0 : s.call(e);
    });
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    var n;
    const s = this.constructor.elementProperties.get(t), a = this.constructor._$Eu(t, s);
    if (a !== void 0 && s.reflect === !0) {
      const r = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : nt).toAttribute(e, s.type);
      this._$Em = t, r == null ? this.removeAttribute(a) : this.setAttribute(a, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var n, r;
    const s = this.constructor, a = s._$Eh.get(t);
    if (a !== void 0 && this._$Em !== a) {
      const l = s.getPropertyOptions(a), o = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((n = l.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? l.converter : nt;
      this._$Em = a;
      const c = o.fromAttribute(e, l.type);
      this[a] = c ?? ((r = this._$Ej) == null ? void 0 : r.get(a)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, a = !1, n) {
    var r;
    if (t !== void 0) {
      const l = this.constructor;
      if (a === !1 && (n = this[t]), s ?? (s = l.getPropertyOptions(t)), !((s.hasChanged ?? yt)(n, e) || s.useDefault && s.reflect && n === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(l._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: a, wrapped: n }, r) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), a === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [n, r] of a) {
        const { wrapped: l } = r, o = this[n];
        l !== !0 || this._$AL.has(n) || o === void 0 || this.C(n, void 0, r, o);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((a) => {
        var n;
        return (n = a.hostUpdate) == null ? void 0 : n.call(a);
      }), this.update(e)) : this._$EM();
    } catch (a) {
      throw t = !1, this._$EM(), a;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var a;
      return (a = s.hostUpdated) == null ? void 0 : a.call(s);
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
N.elementStyles = [], N.shadowRootOptions = { mode: "open" }, N[q("elementProperties")] = /* @__PURE__ */ new Map(), N[q("finalized")] = /* @__PURE__ */ new Map(), dt == null || dt({ ReactiveElement: N }), (L.reactiveElementVersions ?? (L.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = globalThis, Pt = (i) => i, rt = G.trustedTypes, Tt = rt ? rt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Rt = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, jt = "?" + D, ne = `<${jt}>`, z = document, X = () => z.createComment(""), Y = (i) => i === null || typeof i != "object" && typeof i != "function", $t = Array.isArray, re = (i) => $t(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", pt = `[ 	
\f\r]`, W = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Dt = /-->/g, Lt = />/g, O = RegExp(`>|${pt}(?:([^\\s"'>=/]+)(${pt}*=${pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ot = /'/g, Ut = /"/g, Vt = /^(?:script|style|textarea|title)$/i, oe = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), p = oe(1), R = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), It = /* @__PURE__ */ new WeakMap(), U = z.createTreeWalker(z, 129);
function Bt(i, t) {
  if (!$t(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Tt !== void 0 ? Tt.createHTML(t) : t;
}
const le = (i, t) => {
  const e = i.length - 1, s = [];
  let a, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = W;
  for (let l = 0; l < e; l++) {
    const o = i[l];
    let c, d, h = -1, f = 0;
    for (; f < o.length && (r.lastIndex = f, d = r.exec(o), d !== null); ) f = r.lastIndex, r === W ? d[1] === "!--" ? r = Dt : d[1] !== void 0 ? r = Lt : d[2] !== void 0 ? (Vt.test(d[2]) && (a = RegExp("</" + d[2], "g")), r = O) : d[3] !== void 0 && (r = O) : r === O ? d[0] === ">" ? (r = a ?? W, h = -1) : d[1] === void 0 ? h = -2 : (h = r.lastIndex - d[2].length, c = d[1], r = d[3] === void 0 ? O : d[3] === '"' ? Ut : Ot) : r === Ut || r === Ot ? r = O : r === Dt || r === Lt ? r = W : (r = O, a = void 0);
    const v = r === O && i[l + 1].startsWith("/>") ? " " : "";
    n += r === W ? o + ne : h >= 0 ? (s.push(c), o.slice(0, h) + Rt + o.slice(h) + D + v) : o + D + (h === -2 ? l : v);
  }
  return [Bt(i, n + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class K {
  constructor({ strings: t, _$litType$: e }, s) {
    let a;
    this.parts = [];
    let n = 0, r = 0;
    const l = t.length - 1, o = this.parts, [c, d] = le(t, e);
    if (this.el = K.createElement(c, s), U.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (a = U.nextNode()) !== null && o.length < l; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const h of a.getAttributeNames()) if (h.endsWith(Rt)) {
          const f = d[r++], v = a.getAttribute(h).split(D), y = /([.?@])?(.*)/.exec(f);
          o.push({ type: 1, index: n, name: y[2], strings: v, ctor: y[1] === "." ? he : y[1] === "?" ? de : y[1] === "@" ? pe : ct }), a.removeAttribute(h);
        } else h.startsWith(D) && (o.push({ type: 6, index: n }), a.removeAttribute(h));
        if (Vt.test(a.tagName)) {
          const h = a.textContent.split(D), f = h.length - 1;
          if (f > 0) {
            a.textContent = rt ? rt.emptyScript : "";
            for (let v = 0; v < f; v++) a.append(h[v], X()), U.nextNode(), o.push({ type: 2, index: ++n });
            a.append(h[f], X());
          }
        }
      } else if (a.nodeType === 8) if (a.data === jt) o.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = a.data.indexOf(D, h + 1)) !== -1; ) o.push({ type: 7, index: n }), h += D.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = z.createElement("template");
    return s.innerHTML = t, s;
  }
}
function j(i, t, e = i, s) {
  var r, l;
  if (t === R) return t;
  let a = s !== void 0 ? (r = e._$Co) == null ? void 0 : r[s] : e._$Cl;
  const n = Y(t) ? void 0 : t._$litDirective$;
  return (a == null ? void 0 : a.constructor) !== n && ((l = a == null ? void 0 : a._$AO) == null || l.call(a, !1), n === void 0 ? a = void 0 : (a = new n(i), a._$AT(i, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = a : e._$Cl = a), a !== void 0 && (t = j(i, a._$AS(i, t.values), a, s)), t;
}
class ce {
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
    const { el: { content: e }, parts: s } = this._$AD, a = ((t == null ? void 0 : t.creationScope) ?? z).importNode(e, !0);
    U.currentNode = a;
    let n = U.nextNode(), r = 0, l = 0, o = s[0];
    for (; o !== void 0; ) {
      if (r === o.index) {
        let c;
        o.type === 2 ? c = new Q(n, n.nextSibling, this, t) : o.type === 1 ? c = new o.ctor(n, o.name, o.strings, this, t) : o.type === 6 && (c = new ue(n, this, t)), this._$AV.push(c), o = s[++l];
      }
      r !== (o == null ? void 0 : o.index) && (n = U.nextNode(), r++);
    }
    return U.currentNode = z, a;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class Q {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, a) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = a, this._$Cv = (a == null ? void 0 : a.isConnected) ?? !0;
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
    t = j(this, t, e), Y(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== R && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : re(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && Y(this._$AH) ? this._$AA.nextSibling.data = t : this.T(z.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: e, _$litType$: s } = t, a = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = K.createElement(Bt(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === a) this._$AH.p(e);
    else {
      const r = new ce(a, this), l = r.u(this.options);
      r.p(e), this.T(l), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = It.get(t.strings);
    return e === void 0 && It.set(t.strings, e = new K(t)), e;
  }
  k(t) {
    $t(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, a = 0;
    for (const n of t) a === e.length ? e.push(s = new Q(this.O(X()), this.O(X()), this, this.options)) : s = e[a], s._$AI(n), a++;
    a < e.length && (this._$AR(s && s._$AB.nextSibling, a), e.length = a);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const a = Pt(t).nextSibling;
      Pt(t).remove(), t = a;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ct {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, a, n) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = e, this._$AM = a, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = m;
  }
  _$AI(t, e = this, s, a) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = j(this, t, e, 0), r = !Y(t) || t !== this._$AH && t !== R, r && (this._$AH = t);
    else {
      const l = t;
      let o, c;
      for (t = n[0], o = 0; o < n.length - 1; o++) c = j(this, l[s + o], e, o), c === R && (c = this._$AH[o]), r || (r = !Y(c) || c !== this._$AH[o]), c === m ? t = m : t !== m && (t += (c ?? "") + n[o + 1]), this._$AH[o] = c;
    }
    r && !a && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class he extends ct {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class de extends ct {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class pe extends ct {
  constructor(t, e, s, a, n) {
    super(t, e, s, a, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = j(this, t, e, 0) ?? m) === R) return;
    const s = this._$AH, a = t === m && s !== m || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== m && (s === m || a);
    a && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ue {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    j(this, t);
  }
}
const ut = G.litHtmlPolyfillSupport;
ut == null || ut(K, Q), (G.litHtmlVersions ?? (G.litHtmlVersions = [])).push("3.3.3");
const fe = (i, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let a = s._$litPart$;
  if (a === void 0) {
    const n = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = a = new Q(t.insertBefore(X(), n), n, void 0, e ?? {});
  }
  return a._$AI(i), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const I = globalThis;
class C extends N {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = fe(e, this.renderRoot, this.renderOptions);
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
    return R;
  }
}
var Nt;
C._$litElement$ = !0, C.finalized = !0, (Nt = I.litElementHydrateSupport) == null || Nt.call(I, { LitElement: C });
const ft = I.litElementPolyfillSupport;
ft == null || ft({ LitElement: C });
(I.litElementVersions ?? (I.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const B = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const me = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: yt }, ve = (i = me, t, e) => {
  const { kind: s, metadata: a } = e;
  let n = globalThis.litPropertyMetadata.get(a);
  if (n === void 0 && globalThis.litPropertyMetadata.set(a, n = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(e.name, i), s === "accessor") {
    const { name: r } = e;
    return { set(l) {
      const o = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(r, o, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: r } = e;
    return function(l) {
      const o = this[r];
      t.call(this, l), this.requestUpdate(r, o, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function u(i) {
  return (t, e) => typeof e == "object" ? ve(i, t, e) : ((s, a, n) => {
    const r = a.hasOwnProperty(n);
    return a.constructor.createProperty(n, s), r ? Object.getOwnPropertyDescriptor(a, n) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function g(i) {
  return u({ ...i, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = (i, t, e) => (e.configurable = !0, e.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(i, t, e), e);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function wt(i, t) {
  return (e, s, a) => {
    const n = (r) => {
      var l;
      return ((l = r.renderRoot) == null ? void 0 : l.querySelector(i)) ?? null;
    };
    return ge(e, s, { get() {
      return n(this);
    } });
  };
}
const Z = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, _t = ["24h", "6h", "1h", "15m", "5m"], ot = 120 * 1e3, lt = 2880 * 60 * 1e3, it = [0.5, 1, 2, 4, 8], H = [
  "person",
  "vehicle",
  "animal",
  "package",
  "face",
  "license_plate",
  "ring",
  "motion",
  "audio"
], P = {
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
};
function xt(i, t, e) {
  const s = Math.max(ot, Math.min(lt, t - i));
  let a = Math.min(t, e), n = a - s;
  return n < 0 && (n = 0, a = s), { start: Math.round(n), end: Math.round(a) };
}
function be(i, t, e, s, a) {
  const n = Math.max(ot, Math.min(lt, e)), r = Math.max(0, Math.min(1, s)), o = i + (t - i) * r - n * r, c = o + n;
  return xt(o, c, a);
}
function ye(i, t, e, s) {
  return xt(i + e, t + e, s);
}
function at(i, t, e) {
  const s = e - t;
  return s <= 0 ? 0 : (i - t) / s;
}
function $e(i, t, e) {
  return Math.round(t + i * (e - t));
}
const mt = [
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
function we(i, t, e) {
  const s = t - i;
  if (s <= 0 || e <= 0) return [];
  const a = Math.max(3, Math.floor(e / 110)), n = s / a, r = mt.find((h) => h >= n) ?? mt[mt.length - 1], l = r / 4, o = new Date(i).getTimezoneOffset() * 60 * 1e3, c = Math.ceil((i - o) / l) * l + o, d = [];
  for (let h = c; h <= t; h += l) {
    const f = Math.abs((h - o) % r), v = f < 1e3 || Math.abs(r - f) < 1e3;
    d.push({
      time: h,
      ratio: at(h, i, t),
      major: v,
      label: v ? _e(h, s) : ""
    });
  }
  return d;
}
function _e(i, t) {
  const e = new Date(i), s = String(e.getHours()).padStart(2, "0"), a = String(e.getMinutes()).padStart(2, "0"), n = String(e.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && e.getSeconds() !== 0 ? `${s}:${a}:${n}` : s === "00" && a === "00" ? e.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${s}:${a}`;
}
function xe(i) {
  return new Date(i).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function Wt(i) {
  return new Date(i).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function Zt(i) {
  const t = Math.max(0, Math.round(i / 1e3));
  if (t < 60) return `${t}s`;
  const e = Math.floor(t / 60), s = t % 60;
  return s > 0 ? `${e}m ${s}s` : `${e}m`;
}
function Me(i) {
  const t = new Date(i), e = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), a = String(t.getDate()).padStart(2, "0");
  return `${e}-${s}-${a}`;
}
function Se(i) {
  const t = new Date(i), e = String(t.getHours()).padStart(2, "0"), s = String(t.getMinutes()).padStart(2, "0");
  return `${e}:${s}`;
}
function Ee(i, t) {
  if (!i) return null;
  const e = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", s = /* @__PURE__ */ new Date(`${i}T${e}:00`);
  return Number.isNaN(s.getTime()) ? null : s.getTime();
}
var ke = Object.defineProperty, Ce = Object.getOwnPropertyDescriptor, A = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? Ce(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && ke(t, e, a), a;
};
let E = class extends C {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.activeZoom = "1h", this.focusTimeMs = Date.now(), this.visibleFilters = H, this.activeFilters = ["all"], this.filteredEventCount = 0, this.drawerOpen = !1;
  }
  emit(i, t) {
    this.dispatchEvent(
      new CustomEvent(i, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  handleDateOrTimeChange() {
    const i = this.renderRoot.querySelector("#upt-date"), t = this.renderRoot.querySelector("#upt-time"), e = Ee(
      (i == null ? void 0 : i.value) ?? "",
      (t == null ? void 0 : t.value) ?? "12:00"
    );
    e !== null && this.emit("jump-to-time", { timeMs: e });
  }
  shiftDay(i) {
    this.emit("jump-to-time", {
      timeMs: this.focusTimeMs + i * 24 * 60 * 60 * 1e3
    });
  }
  jumpQuickDay(i) {
    const t = /* @__PURE__ */ new Date();
    if (i === "today") {
      this.emit("return-to-live");
      return;
    }
    const e = new Date(t);
    e.setDate(t.getDate() - 1), this.emit("jump-to-time", { timeMs: e.getTime() });
  }
  toggleFilter(i) {
    if (i === "all") {
      this.emit("filters-change", { filters: ["all"] });
      return;
    }
    const t = new Set(this.activeFilters.filter((s) => s !== "all"));
    t.has(i) ? t.delete(i) : t.add(i);
    const e = t.size === 0 ? ["all"] : Array.from(t);
    this.emit("filters-change", { filters: e });
  }
  render() {
    const i = Me(this.focusTimeMs), t = Se(this.focusTimeMs), e = this.activeFilters.length === 0 || this.activeFilters.includes("all");
    return p`
      <div class="controls-root">
        <div class="row">
          <div class="group">
            ${this.cameras.length > 1 ? p`
                  <select
                    aria-label="Camera switcher"
                    .value=${this.activeCameraId}
                    @change=${(s) => this.emit("select-camera", {
      cameraId: s.target.value
    })}
                  >
                    ${this.cameras.map(
      (s) => p`
                        <option
                          value=${s.camera_id}
                          ?selected=${s.camera_id === this.activeCameraId}
                        >
                          ${s.name}
                        </option>
                      `
    )}
                  </select>
                ` : m}

            <button
              class="btn"
              @click=${() => this.shiftDay(-1)}
              title="Previous day"
            >
              &lt;
            </button>
            <input
              id="upt-date"
              type="date"
              .value=${i}
              @change=${this.handleDateOrTimeChange}
              aria-label="Date picker"
            />
            <input
              id="upt-time"
              type="time"
              .value=${t}
              @change=${this.handleDateOrTimeChange}
              aria-label="Time picker"
            />
            <button class="btn" @click=${() => this.shiftDay(1)} title="Next day">
              &gt;
            </button>
            <button class="btn" @click=${() => this.jumpQuickDay("today")}>
              Today
            </button>
            <button class="btn" @click=${() => this.jumpQuickDay("yesterday")}>
              Yesterday
            </button>
          </div>

          <div class="group">
            <button
              class="btn"
              @click=${() => this.emit("step-zoom", { direction: "out" })}
              title="Zoom out"
            >
              -
            </button>
            ${_t.map(
      (s) => p`
                <button
                  class="btn ${this.activeZoom === s ? "active" : ""}"
                  @click=${() => this.emit("select-zoom", { preset: s })}
                >
                  ${s}
                </button>
              `
    )}
            <button
              class="btn"
              @click=${() => this.emit("step-zoom", { direction: "in" })}
              title="Zoom in"
            >
              +
            </button>
          </div>
        </div>

        <div class="row">
          <div class="group">
            <button
              class="chip ${e ? "active" : ""}"
              @click=${() => this.toggleFilter("all")}
            >
              All
            </button>
            ${this.visibleFilters.map((s) => {
      const a = P[s], n = !e && this.activeFilters.includes(s);
      return p`
                <button
                  class="chip ${n ? "active" : ""}"
                  style="--chip-color: ${a.color}"
                  @click=${() => this.toggleFilter(s)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${a.iconPath}></path>
                  </svg>
                  <span>${a.label}</span>
                </button>
              `;
    })}
          </div>

          <div class="group">
            <button
              class="btn"
              @click=${() => this.emit("step-event", { direction: "prev" })}
              title="Jump to previous filtered event"
            >
              &larr; Prev Event
            </button>
            <button
              class="btn"
              @click=${() => this.emit("step-event", { direction: "next" })}
              title="Jump to next filtered event"
            >
              Next Event &rarr;
            </button>
            <button
              class="btn ${this.drawerOpen ? "active" : ""}"
              @click=${() => this.emit("toggle-drawer")}
            >
              Events
              <span class="count-pill">${this.filteredEventCount}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
};
E.styles = V`
    :host {
      display: block;
    }

    .controls-root {
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .btn,
    select,
    input[type="date"],
    input[type="time"] {
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      color: var(--upt-text, inherit);
      border-radius: 8px;
      padding: 4px 8px;
      font-size: 12px;
      font-family: inherit;
      height: 28px;
      box-sizing: border-box;
    }

    .btn {
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .btn:hover {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.16));
    }

    .btn.active {
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: #ffffff;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      font-size: 11px;
      font-weight: 600;
      height: 26px;
      box-sizing: border-box;
    }

    .chip.active {
      border-color: var(--chip-color, var(--upt-primary, #03a9f4));
      background: color-mix(
        in srgb,
        var(--chip-color, var(--upt-primary, #03a9f4)) 18%,
        transparent
      );
    }

    .chip svg {
      width: 13px;
      height: 13px;
      fill: var(--chip-color, currentColor);
    }

    .count-pill {
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(127, 127, 127, 0.2);
      font-size: 11px;
    }
  `;
A([
  u({ attribute: !1 })
], E.prototype, "cameras", 2);
A([
  u({ type: String })
], E.prototype, "activeCameraId", 2);
A([
  u({ type: String })
], E.prototype, "mode", 2);
A([
  u({ type: String })
], E.prototype, "activeZoom", 2);
A([
  u({ type: Number })
], E.prototype, "focusTimeMs", 2);
A([
  u({ attribute: !1 })
], E.prototype, "visibleFilters", 2);
A([
  u({ attribute: !1 })
], E.prototype, "activeFilters", 2);
A([
  u({ type: Number })
], E.prototype, "filteredEventCount", 2);
A([
  u({ type: Boolean })
], E.prototype, "drawerOpen", 2);
E = A([
  B("upt-controls-bar")
], E);
function ht(i) {
  const t = [];
  for (const e of i.smart_detect_types)
    t.includes(e) || t.push(e);
  return t.includes(i.type) || t.push(i.type), t;
}
function qt(i) {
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
  ], e = ht(i);
  for (const s of t)
    if (e.includes(s)) return s;
  return i.type;
}
function Ae(i, t) {
  return t.length === 0 || t.includes("all") ? !0 : ht(i).some((s) => t.includes(s));
}
function Mt(i, t) {
  return i.filter((e) => Ae(e, t));
}
function Gt(i) {
  const t = /* @__PURE__ */ new Map();
  for (const e of i)
    t.set(e.id, e);
  return Array.from(t.values()).sort((e, s) => e.start - s.start);
}
function Pe(i, t, e, s) {
  const a = Gt(Mt(i, s));
  if (a.length === 0) return null;
  if (e === "prev") {
    for (let n = a.length - 1; n >= 0; n--)
      if (a[n].start < t - 1500)
        return a[n];
    return a[0].start < t ? a[0] : null;
  }
  for (let n = 0; n < a.length; n++)
    if (a[n].start > t + 1500)
      return a[n];
  return null;
}
var Te = Object.defineProperty, De = Object.getOwnPropertyDescriptor, tt = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? De(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && Te(t, e, a), a;
};
let F = class extends C {
  constructor() {
    super(...arguments), this.open = !1, this.events = [], this.cameras = [], this.showCameraName = !1;
  }
  render() {
    if (!this.open) return m;
    if (this.events.length === 0)
      return p`
        <div class="drawer">
          <div class="empty">No events match the active filters in this window.</div>
        </div>
      `;
    const i = new Map(this.cameras.map((e) => [e.camera_id, e.name])), t = [...this.events].reverse();
    return p`
      <div class="drawer">
        ${t.map((e) => {
      const s = qt(e), a = P[s] ?? P.motion, n = ht(e).map((l) => {
        var o;
        return ((o = P[l]) == null ? void 0 : o.label) ?? l;
      }).join(", "), r = i.get(e.camera_id) ?? e.camera_id;
      return p`
            <button
              class="event-row"
              @click=${() => this.dispatchEvent(
        new CustomEvent("select-event", {
          detail: { event: e },
          bubbles: !0,
          composed: !0
        })
      )}
            >
              ${e.thumbnail_url ? p`
                    <img
                      class="thumb"
                      src=${e.thumbnail_url}
                      alt=${n}
                      loading="lazy"
                      @error=${(l) => {
        l.target.style.display = "none";
      }}
                    />
                  ` : p`
                    <div
                      class="thumb-placeholder"
                      style="background:${a.color}"
                    >
                      <svg viewBox="0 0 24 24">
                        <path d=${a.iconPath}></path>
                      </svg>
                    </div>
                  `}

              <div class="meta">
                <div class="title-line">
                  <span>${n}</span>
                  ${this.showCameraName ? p`<span class="sub-line">• ${r}</span>` : m}
                </div>
                <div class="sub-line">
                  ${xe(e.start)} (${Zt(e.end - e.start)})
                </div>
              </div>

              ${e.score !== null ? p`<span class="score">${e.score}%</span>` : m}
            </button>
          `;
    })}
      </div>
    `;
  }
};
F.styles = V`
    :host {
      display: block;
    }

    .drawer {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      max-height: 240px;
      overflow-y: auto;
      background: var(--upt-surface, rgba(127, 127, 127, 0.05));
    }

    .empty {
      padding: 16px;
      text-align: center;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
    }

    .event-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      cursor: pointer;
      width: 100%;
      background: transparent;
      border-left: none;
      border-right: none;
      border-top: none;
      text-align: left;
    }

    .event-row:hover {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.12));
    }

    .thumb {
      width: 64px;
      height: 36px;
      border-radius: 6px;
      object-fit: cover;
      background: #0f172a;
      flex-shrink: 0;
    }

    .thumb-placeholder {
      width: 64px;
      height: 36px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      flex-shrink: 0;
    }

    .thumb-placeholder svg {
      width: 18px;
      height: 18px;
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
    }

    .sub-line {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      font-variant-numeric: tabular-nums;
    }

    .score {
      font-size: 11px;
      font-weight: 600;
      color: var(--upt-text-muted, #6b7280);
    }
  `;
tt([
  u({ type: Boolean })
], F.prototype, "open", 2);
tt([
  u({ attribute: !1 })
], F.prototype, "events", 2);
tt([
  u({ attribute: !1 })
], F.prototype, "cameras", 2);
tt([
  u({ type: Boolean })
], F.prototype, "showCameraName", 2);
F = tt([
  B("upt-event-drawer")
], F);
var Le = Object.defineProperty, Oe = Object.getOwnPropertyDescriptor, S = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? Oe(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && Le(t, e, a), a;
};
let _ = class extends C {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.viewStart = Date.now() - 36e5, this.viewEnd = Date.now(), this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.heightPx = 150, this.dataMode = "enhanced", this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 800, this.activePointers = /* @__PURE__ */ new Map(), this.dragStartX = 0, this.dragStartTime = 0, this.isDragging = !1, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver((i) => {
      for (const t of i)
        t.contentRect.width > 0 && (this.canvasWidth = t.contentRect.width);
    });
  }
  firstUpdated() {
    this.lanesEl && this.resizeObserver && (this.resizeObserver.observe(this.lanesEl), this.canvasWidth = this.lanesEl.clientWidth || 800);
  }
  disconnectedCallback() {
    var i;
    super.disconnectedCallback(), (i = this.resizeObserver) == null || i.disconnect();
  }
  getDisplayedCameras() {
    if (this.mode === "multi" && this.cameras.length > 0)
      return this.cameras;
    const i = this.cameras.find((t) => t.camera_id === this.activeCameraId) ?? this.cameras[0];
    return i ? [i] : [];
  }
  handleWheel(i) {
    var r;
    i.preventDefault();
    const t = (r = this.lanesEl) == null ? void 0 : r.getBoundingClientRect(), e = t && t.width > 0 ? (i.clientX - t.left) / t.width : 0.5, s = this.viewEnd - this.viewStart, a = i.deltaY > 0 ? 1.25 : 0.8, n = Math.max(
      ot,
      Math.min(lt, s * a)
    );
    this.dispatchEvent(
      new CustomEvent("zoom-change", {
        detail: { targetSpanMs: n, anchorRatio: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handlePointerDown(i) {
    var t;
    if (!(i.button !== 0 && i.pointerType === "mouse")) {
      if ((t = this.lanesEl) == null || t.setPointerCapture(i.pointerId), this.activePointers.set(i.pointerId, { x: i.clientX, y: i.clientY }), this.activePointers.size === 2) {
        const e = Array.from(this.activePointers.values());
        this.pinchStartDist = Math.hypot(e[1].x - e[0].x, e[1].y - e[0].y), this.pinchStartSpan = this.viewEnd - this.viewStart, this.isDragging = !1;
        return;
      }
      this.isDragging = !0, this.didMove = !1, this.dragStartX = i.clientX, this.dragStartTime = this.playheadMs;
    }
  }
  handlePointerMove(i) {
    if (this.activePointers.has(i.pointerId) && this.activePointers.set(i.pointerId, { x: i.clientX, y: i.clientY }), this.activePointers.size === 2 && this.pinchStartDist > 10) {
      const r = Array.from(this.activePointers.values()), l = Math.hypot(r[1].x - r[0].x, r[1].y - r[0].y), o = this.pinchStartDist / Math.max(10, l), c = Math.max(
        ot,
        Math.min(lt, this.pinchStartSpan * o)
      );
      this.dispatchEvent(
        new CustomEvent("zoom-change", {
          detail: { targetSpanMs: c, anchorRatio: 0.5 },
          bubbles: !0,
          composed: !0
        })
      );
      return;
    }
    if (!this.isDragging || !this.lanesEl) return;
    const t = i.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const e = Math.max(100, this.lanesEl.clientWidth), s = this.viewEnd - this.viewStart, a = -(t / e) * s, n = Math.min(this.nowMs, Math.max(0, this.dragStartTime + a));
    this.dispatchEvent(
      new CustomEvent("scrub-move", {
        detail: { playheadMs: Math.round(n), panDeltaMs: a },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handlePointerUp(i, t) {
    if (this.activePointers.delete(i.pointerId), !this.isDragging) return;
    if (this.isDragging = !1, this.didMove) {
      this.dispatchEvent(
        new CustomEvent("scrub-end", {
          detail: { playheadMs: this.playheadMs },
          bubbles: !0,
          composed: !0
        })
      );
      return;
    }
    if (!this.lanesEl) return;
    const e = this.lanesEl.getBoundingClientRect(), s = Math.max(0, Math.min(1, (i.clientX - e.left) / e.width)), a = Math.min(
      this.nowMs,
      $e(s, this.viewStart, this.viewEnd)
    );
    this.dispatchEvent(
      new CustomEvent("seek-time", {
        detail: { playheadMs: a, cameraId: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handleEventClick(i, t) {
    i.stopPropagation(), this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handleEventHover(i, t) {
    this.hoveredEvent = t, this.hoverThumbFailed = !1, this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, i.clientX - 115)), this.hoverY = Math.max(12, i.clientY - 190);
  }
  render() {
    const i = this.getDisplayedCameras(), t = we(this.viewStart, this.viewEnd, this.canvasWidth), e = Mt(this.events, this.activeFilters), s = Math.max(1, this.viewEnd - this.viewStart), a = at(this.nowMs, this.viewStart, this.viewEnd), n = at(
      this.isLive ? this.nowMs : this.playheadMs,
      this.viewStart,
      this.viewEnd
    ), r = i.length > 1 ? Math.max(48, Math.floor(this.heightPx / i.length)) : Math.max(64, this.heightPx - 26);
    return p`
      <div class="timeline-wrapper">
        <div class="axis-row">
          ${t.map(
      (l) => p`
              <div
                class="tick ${l.major ? "major" : ""}"
                style="left: ${(l.ratio * 100).toFixed(4)}%"
              >
                ${l.label ? p`<span class="tick-label">${l.label}</span>` : m}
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
          ${i.map((l) => {
      const o = e.filter(
        (c) => c.camera_id === l.camera_id || c.entity_id === l.entity_id
      );
      return p`
              <div
                class="lane ${l.camera_id === this.activeCameraId ? "focused" : ""}"
                style="min-height: ${r}px"
                @pointerup=${(c) => this.handlePointerUp(c, l.camera_id)}
              >
                <div class="lane-label">
                  <span
                    class="lane-dot ${l.is_connected ? "" : "offline"}"
                  ></span>
                  <span>${l.name}</span>
                </div>

                ${this.dataMode === "enhanced" && l.is_recording ? p`<div
                      class="recording-bar"
                      style="right: ${Math.max(0, (1 - a) * 100).toFixed(2)}%"
                    ></div>` : m}

                ${o.map((c) => {
        const d = Math.max(
          0,
          at(c.start, this.viewStart, this.viewEnd) * 100
        ), h = Math.max(
          0.4,
          (Math.min(c.end, this.viewEnd) - Math.max(c.start, this.viewStart)) / s * 100
        );
        if (d > 100 || d + h < 0) return m;
        const f = qt(c), v = P[f] ?? P.motion;
        return p`
                    <div
                      class="event-marker"
                      style="left: ${d.toFixed(3)}%; width: ${h.toFixed(
          3
        )}%; background: ${v.color};"
                      @pointerdown=${(y) => y.stopPropagation()}
                      @pointerup=${(y) => y.stopPropagation()}
                      @click=${(y) => this.handleEventClick(y, c)}
                      @mousemove=${(y) => this.handleEventHover(y, c)}
                      @mouseleave=${(y) => this.handleEventHover(y, null)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${v.iconPath}></path>
                      </svg>
                    </div>
                  `;
      })}
              </div>
            `;
    })}

          ${a >= 0 && a <= 1 ? p`
                <div
                  class="now-marker"
                  style="left: ${(a * 100).toFixed(3)}%"
                >
                  <span class="now-tag">NOW</span>
                </div>
              ` : m}

          ${n >= 0 && n <= 1 ? p`
                <div
                  class="playhead"
                  style="left: ${(n * 100).toFixed(3)}%"
                >
                  <div class="playhead-knob"></div>
                </div>
              ` : m}
        </div>
      </div>

      ${this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : m}
    `;
  }
  renderHoverTooltip(i) {
    const t = ht(i);
    return p`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${i.thumbnail_url && !this.hoverThumbFailed ? p`
              <img
                src=${i.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : m}
        <div class="tooltip-body">
          <strong>${Wt(i.start)}</strong>
          <span>Duration: ${Zt(i.end - i.start)}</span>
          <div class="tooltip-badges">
            ${t.map((e) => {
      const s = P[e] ?? P.motion;
      return p`
                <span class="tooltip-badge" style="background:${s.color}">
                  ${s.label}
                </span>
              `;
    })}
          </div>
        </div>
      </div>
    `;
  }
};
_.styles = V`
    :host {
      display: block;
      position: relative;
      user-select: none;
      touch-action: none;
    }

    .timeline-wrapper {
      position: relative;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      display: flex;
      flex-direction: column;
    }

    .axis-row {
      position: relative;
      height: 26px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      overflow: hidden;
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
    }

    .tick {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      pointer-events: none;
    }

    .tick.major {
      border-left-color: rgba(127, 127, 127, 0.45);
    }

    .tick-label {
      position: absolute;
      top: 4px;
      left: 4px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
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
      min-height: 54px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      display: flex;
      align-items: center;
    }

    .lane:last-child {
      border-bottom: none;
    }

    .lane.focused {
      background: rgba(3, 169, 244, 0.05);
    }

    .lane-label {
      position: absolute;
      left: 8px;
      top: 6px;
      z-index: 2;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 4px;
      background: var(--upt-bg, #ffffff);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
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
      background: #10b981;
    }

    .lane-dot.offline {
      background: #ef4444;
    }

    .recording-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 8px;
      height: 4px;
      background: rgba(3, 169, 244, 0.25);
      pointer-events: none;
    }

    .event-marker {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      height: 24px;
      min-width: 18px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 3px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      z-index: 1;
      opacity: 0.92;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 0.1s ease, opacity 0.1s ease;
    }

    .event-marker:hover {
      transform: translateY(-50%) scale(1.08);
      opacity: 1;
      z-index: 4;
    }

    .event-marker svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .now-marker {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: #ef4444;
      z-index: 3;
      pointer-events: none;
    }

    .now-tag {
      position: absolute;
      top: 2px;
      right: 4px;
      background: #ef4444;
      color: #ffffff;
      font-size: 9px;
      font-weight: 700;
      padding: 1px 4px;
      border-radius: 3px;
      letter-spacing: 0.04em;
    }

    .playhead {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--upt-primary, #03a9f4);
      z-index: 4;
      pointer-events: none;
    }

    .playhead-knob {
      position: absolute;
      top: 0;
      left: -5px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--upt-primary, #03a9f4);
      border: 2px solid #ffffff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }

    .tooltip {
      position: fixed;
      z-index: 50;
      width: 230px;
      background: var(--upt-bg, #1e293b);
      color: var(--upt-text, #f8fafc);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.3));
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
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
      padding: 2px 6px;
      border-radius: 999px;
      color: #fff;
    }
  `;
S([
  u({ attribute: !1 })
], _.prototype, "cameras", 2);
S([
  u({ type: String })
], _.prototype, "activeCameraId", 2);
S([
  u({ type: String })
], _.prototype, "mode", 2);
S([
  u({ attribute: !1 })
], _.prototype, "events", 2);
S([
  u({ attribute: !1 })
], _.prototype, "activeFilters", 2);
S([
  u({ type: Number })
], _.prototype, "viewStart", 2);
S([
  u({ type: Number })
], _.prototype, "viewEnd", 2);
S([
  u({ type: Number })
], _.prototype, "playheadMs", 2);
S([
  u({ type: Number })
], _.prototype, "nowMs", 2);
S([
  u({ type: Boolean })
], _.prototype, "isLive", 2);
S([
  u({ type: Number })
], _.prototype, "heightPx", 2);
S([
  u({ type: String })
], _.prototype, "dataMode", 2);
S([
  g()
], _.prototype, "hoveredEvent", 2);
S([
  g()
], _.prototype, "hoverX", 2);
S([
  g()
], _.prototype, "hoverY", 2);
S([
  g()
], _.prototype, "hoverThumbFailed", 2);
S([
  g()
], _.prototype, "canvasWidth", 2);
S([
  wt(".lanes-area")
], _.prototype, "lanesEl", 2);
_ = S([
  B("upt-timeline-canvas")
], _);
var Ue = Object.defineProperty, Ie = Object.getOwnPropertyDescriptor, M = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? Ie(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && Ue(t, e, a), a;
};
let w = class extends C {
  constructor() {
    super(...arguments), this.cameras = [], this.isLive = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.dataMode = "enhanced", this.activeChannel = 0, this.playing = !0, this.muted = !0, this.speedIndex = 1;
  }
  updated(i) {
    i.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl && this.syncVideoOffsetAndPlay(), i.has("isLive") && this.isLive && this.videoEl && this.videoEl.pause();
  }
  syncVideoOffsetAndPlay() {
    const i = this.videoEl;
    if (!i) return;
    i.playbackRate = it[this.speedIndex], i.muted = this.muted;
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
  togglePlayPause() {
    if (this.isLive) {
      this.dispatchEvent(
        new CustomEvent("skip-seconds", {
          detail: { deltaSeconds: -10 },
          bubbles: !0,
          composed: !0
        })
      );
      return;
    }
    this.playing = !this.playing;
    const i = this.videoEl;
    i && (this.playing ? i.play().catch(() => {
    }) : i.pause());
  }
  cycleSpeed() {
    this.speedIndex = (this.speedIndex + 1) % it.length, this.videoEl && (this.videoEl.playbackRate = it[this.speedIndex]);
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
  emitSkip(i) {
    this.dispatchEvent(
      new CustomEvent("skip-seconds", {
        detail: { deltaSeconds: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  emitSelectCamera(i) {
    this.dispatchEvent(
      new CustomEvent("select-camera", {
        detail: { cameraId: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  renderHaStream(i) {
    var n, r, l;
    const t = (i == null ? void 0 : i.entity_id) ?? "", e = t ? (r = (n = this.hass) == null ? void 0 : n.states) == null ? void 0 : r[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && e)
      return p`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${e}
          .muted=${this.muted}
          controls
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const a = ((l = e == null ? void 0 : e.attributes) == null ? void 0 : l.entity_picture) ?? "";
    return p`
      <div class="mock-live-stage">
        ${a ? p`<img
              src=${a}
              alt=${(i == null ? void 0 : i.name) ?? "Camera"}
              style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;"
            />` : m}
        <div class="cam-label">${(i == null ? void 0 : i.name) ?? "No Camera Selected"}</div>
        <div class="cam-sub">
          ${i ? `${i.model || "UniFi Protect"} • ${i.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
        </div>
      </div>
    `;
  }
  render() {
    const i = this.camera, t = this.isLive && this.showLiveGrid && this.cameras.length > 1, e = it[this.speedIndex];
    return p`
      <div class="player-root">
        <div class="top-overlay">
          <button
            class="live-pill ${this.isLive ? "is-live" : ""}"
            @click=${this.emitReturnToLive}
            title=${this.isLive ? "Streaming Live" : "Jump back to Live"}
          >
            <span class="live-dot"></span>
            <span>${this.isLive ? "LIVE" : "RETURN TO LIVE"}</span>
          </button>

          <div class="time-badge">
            ${this.isLive ? (i == null ? void 0 : i.name) ?? "Live" : `${Wt(this.playheadMs)} • Ch ${this.activeChannel}`}
          </div>
        </div>

        ${t ? p`
              <div class="live-grid">
                ${this.cameras.map(
      (s) => p`
                    <div
                      class="grid-tile ${s.camera_id === (i == null ? void 0 : i.camera_id) ? "active" : ""}"
                      @click=${() => this.emitSelectCamera(s.camera_id)}
                    >
                      ${this.renderHaStream(s)}
                      <span class="grid-tile-label">${s.name}</span>
                    </div>
                  `
    )}
              </div>
            ` : this.isLive ? this.renderHaStream(i) : p`
                <video
                  .src=${this.playbackUrl ?? ""}
                  ?muted=${this.muted}
                  playsinline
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

        ${!this.isLive && this.loadingChunk ? p`<div class="status-banner">Loading recorded footage…</div>` : m}
        ${!this.isLive && !this.loadingChunk && this.footageGap ? p`
              <div class="status-banner">
                <strong>No recorded footage at this timestamp</strong>
                <span>
                  ${this.dataMode === "basic" ? "Basic Mode only plays recorded event clips. Click an event marker on the timeline." : "There is a recording gap here. Scrub to another point or click an event."}
                </span>
              </div>
            ` : m}

        <div class="controls-overlay">
          <div class="ctrl-group">
            <button
              class="ctrl-btn"
              @click=${this.togglePlayPause}
              title=${this.isLive ? "Step back 10s" : this.playing ? "Pause" : "Play"}
            >
              ${this.isLive ? "Replay -10s" : this.playing ? "Pause" : "Play"}
            </button>
            <button class="ctrl-btn" @click=${() => this.emitSkip(-10)}>-10s</button>
            <button
              class="ctrl-btn"
              @click=${() => this.emitSkip(10)}
              ?disabled=${this.isLive}
            >
              +10s
            </button>
            ${this.isLive ? m : p`
                  <button class="ctrl-btn" @click=${this.cycleSpeed} title="Playback speed">
                    ${e}x
                  </button>
                `}
          </div>

          <div class="ctrl-group">
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced" ? p`
                  <a
                    class="ctrl-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                  >
                    Download Clip
                  </a>
                ` : m}
            <button class="ctrl-btn" @click=${this.toggleMute}>
              ${this.muted ? "Unmute" : "Mute"}
            </button>
            <button class="ctrl-btn" @click=${this.toggleFullscreen}>
              Fullscreen
            </button>
          </div>
        </div>
      </div>
    `;
  }
};
w.styles = V`
    :host {
      display: block;
    }

    .player-root {
      position: relative;
      background: #090b10;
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
      background: #090b10;
    }

    .mock-live-stage {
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

    .mock-live-stage .cam-label {
      font-size: 16px;
      font-weight: 600;
    }

    .mock-live-stage .cam-sub {
      font-size: 12px;
      color: #94a3b8;
    }

    .live-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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
    }

    .grid-tile.active {
      border-color: var(--upt-primary, #03a9f4);
    }

    .grid-tile-label {
      position: absolute;
      left: 8px;
      bottom: 6px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
    }

    .top-overlay {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      pointer-events: none;
      z-index: 3;
      gap: 8px;
    }

    .live-pill {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(15, 23, 42, 0.78);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      backdrop-filter: blur(6px);
    }

    .live-pill.is-live {
      background: rgba(220, 38, 38, 0.9);
      border-color: rgba(255, 255, 255, 0.25);
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #94a3b8;
    }

    .live-pill.is-live .live-dot {
      background: #ffffff;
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

    .time-badge {
      padding: 4px 10px;
      border-radius: 6px;
      background: rgba(15, 23, 42, 0.76);
      color: #f8fafc;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      backdrop-filter: blur(6px);
    }

    .status-banner {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(9, 11, 16, 0.72);
      color: #e2e8f0;
      font-size: 13px;
      gap: 8px;
      z-index: 2;
      pointer-events: none;
    }

    .controls-overlay {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 8px 12px;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.82));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      z-index: 3;
      color: #f8fafc;
    }

    .ctrl-group {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .ctrl-btn {
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #f8fafc;
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      text-decoration: none;
    }

    .ctrl-btn:hover {
      background: rgba(255, 255, 255, 0.24);
    }

    .ctrl-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  `;
M([
  u({ attribute: !1 })
], w.prototype, "hass", 2);
M([
  u({ attribute: !1 })
], w.prototype, "camera", 2);
M([
  u({ attribute: !1 })
], w.prototype, "cameras", 2);
M([
  u({ type: Boolean })
], w.prototype, "isLive", 2);
M([
  u({ type: Boolean })
], w.prototype, "showLiveGrid", 2);
M([
  u({ type: Number })
], w.prototype, "playheadMs", 2);
M([
  u({ type: String })
], w.prototype, "playbackUrl", 2);
M([
  u({ type: String })
], w.prototype, "downloadUrl", 2);
M([
  u({ type: Number })
], w.prototype, "chunkStartMs", 2);
M([
  u({ type: Number })
], w.prototype, "chunkEndMs", 2);
M([
  u({ type: Boolean })
], w.prototype, "loadingChunk", 2);
M([
  u({ type: Boolean })
], w.prototype, "footageGap", 2);
M([
  u({ type: String })
], w.prototype, "dataMode", 2);
M([
  u({ type: Number })
], w.prototype, "activeChannel", 2);
M([
  g()
], w.prototype, "playing", 2);
M([
  g()
], w.prototype, "muted", 2);
M([
  g()
], w.prototype, "speedIndex", 2);
M([
  wt("video")
], w.prototype, "videoEl", 2);
M([
  wt(".player-root")
], w.prototype, "rootEl", 2);
w = M([
  B("upt-video-player")
], w);
function ze(i, t = "") {
  const e = `${i} ${t}`.toLowerCase();
  return e.includes("doorbell") || e.includes("ring") ? "ring" : e.includes("license_plate") || e.includes("vehicle_plate") ? "license_plate" : e.includes("face") ? "face" : e.includes("package") ? "package" : e.includes("person") || e.includes("human") ? "person" : e.includes("vehicle") || e.includes("car") ? "vehicle" : e.includes("animal") || e.includes("pet") ? "animal" : e.includes("audio") || e.includes("speak") || e.includes("bark") || e.includes("cry") || e.includes("alarm") ? "audio" : e.includes("motion") ? "motion" : null;
}
function Fe(i) {
  if (typeof i == "number" && Number.isFinite(i))
    return i < 1e11 ? Math.round(i * 1e3) : Math.round(i);
  if (typeof i == "string") {
    const t = Date.parse(i);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class Ne {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var r, l;
    let e = [];
    try {
      e = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      e = [];
    }
    const s = new Map(e.map((o) => [o.entity_id, o])), a = t.length > 0 ? t : Object.keys(this.hass.states).filter((o) => o.startsWith("camera.")), n = [];
    this.sensorMap.clear();
    for (const o of a) {
      const c = this.hass.states[o], d = s.get(o), h = (d == null ? void 0 : d.device_id) ?? null, f = String(
        ((r = c == null ? void 0 : c.attributes) == null ? void 0 : r.friendly_name) ?? (d == null ? void 0 : d.name) ?? (d == null ? void 0 : d.original_name) ?? o
      ), v = [], y = [];
      for (const x of e) {
        if (h && x.device_id !== h) continue;
        if (!h) {
          const Xt = o.replace(/^camera\./, "").split("_")[0];
          if (!x.entity_id.includes(Xt)) continue;
        }
        if (!x.entity_id.startsWith("binary_sensor.") && !x.entity_id.startsWith("event."))
          continue;
        const k = ((l = this.hass.states[x.entity_id]) == null ? void 0 : l.attributes) ?? {}, et = ze(
          x.entity_id,
          String(k.friendly_name ?? x.original_name ?? "")
        );
        et && (v.push({ entityId: x.entity_id, type: et }), y.includes(et) || y.push(et));
      }
      this.sensorMap.set(o, v), n.push({
        camera_id: o,
        entity_id: o,
        entity_ids: [o],
        name: f,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (c == null ? void 0 : c.state) !== "unavailable",
        is_recording: (c == null ? void 0 : c.state) === "recording",
        smart_detect_types: y.length > 0 ? y : ["motion", "person"],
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
  async getEvents(t, e, s, a) {
    var c;
    const n = /* @__PURE__ */ new Map();
    for (const d of t)
      for (const h of this.sensorMap.get(d) ?? [])
        (!a || a.length === 0 || a.includes(h.type)) && n.set(h.entityId, { cameraId: d, type: h.type });
    const r = Array.from(n.keys());
    if (r.length === 0) return [];
    let l = {};
    try {
      l = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(e).toISOString(),
        end_time: new Date(s).toISOString(),
        entity_ids: r,
        minimal_response: !1,
        significant_changes_only: !1
      });
    } catch {
      return [];
    }
    const o = [];
    for (const [d, h] of Object.entries(l)) {
      const f = n.get(d);
      if (!f || !Array.isArray(h)) continue;
      let v = null;
      for (let y = 0; y < h.length; y++) {
        const x = h[y], k = Fe(x.lc ?? x.lu ?? ((c = x.a) == null ? void 0 : c.last_triggered));
        if (k !== null) {
          if (d.startsWith("event.")) {
            x.s && x.s !== "unavailable" && x.s !== "unknown" && o.push({
              id: `${d}_${k}`,
              camera_id: f.cameraId,
              entity_id: f.cameraId,
              type: f.type,
              smart_detect_types: f.type === "motion" ? [] : [f.type],
              start: k,
              end: k + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          x.s === "on" ? v === null && (v = k) : v !== null && (o.push({
            id: `${d}_${v}`,
            camera_id: f.cameraId,
            entity_id: f.cameraId,
            type: f.type,
            smart_detect_types: f.type === "motion" ? [] : [f.type],
            start: v,
            end: Math.max(v + 5e3, k),
            score: null,
            thumbnail_url: null
          }), v = null);
        }
      }
      v !== null && o.push({
        id: `${d}_${v}`,
        camera_id: f.cameraId,
        entity_id: f.cameraId,
        type: f.type,
        smart_detect_types: f.type === "motion" ? [] : [f.type],
        start: v,
        end: Math.min(s, v + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return o.sort((d, h) => d.start - h.start), o;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], e = /* @__PURE__ */ new Set(), s = ["media-source://unifiprotect"];
    let a = 0;
    for (; s.length > 0 && a < 12; ) {
      a++;
      const n = s.shift();
      if (!e.has(n)) {
        e.add(n);
        try {
          const r = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: n
          });
          for (const l of r.children ?? [])
            l.can_play ? t.push({
              title: l.title,
              mediaContentId: l.media_content_id,
              startMs: He(l.title)
            }) : l.can_expand && s.length < 20 && s.push(l.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, e, s, a, n) {
    const r = (n == null ? void 0 : n.start) ?? e;
    let o = (n == null ? void 0 : n.media_content_id) ?? null;
    if (!o) {
      const c = await this._loadProtectMediaClips(), d = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let h = 1 / 0;
      for (const f of c) {
        const v = f.title.toLowerCase();
        if (!(d.length === 0 || d.some((k) => v.includes(k)))) continue;
        const x = f.startMs !== null ? Math.abs(f.startMs - r) : 6e4;
        x < 300 * 1e3 && x < h && (h = x, o = f.mediaContentId);
      }
    }
    if (!o) return null;
    try {
      const c = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: o
      });
      return c != null && c.url ? {
        url: c.url,
        download_url: null,
        start: e,
        end: s,
        channel: a
      } : null;
    } catch {
      return null;
    }
  }
}
function He(i) {
  const t = i.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const e = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(e) ? null : e;
}
class Re {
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
    const s = new Set(t), a = e.cameras.filter(
      (n) => n.entity_id && s.has(n.entity_id) || n.entity_ids.some((r) => s.has(r)) || s.has(n.camera_id)
    );
    return a.length === 0 ? e.cameras : a.sort((n, r) => {
      const l = t.findIndex(
        (c) => c === n.entity_id || n.entity_ids.includes(c) || c === n.camera_id
      ), o = t.findIndex(
        (c) => c === r.entity_id || r.entity_ids.includes(c) || c === r.camera_id
      );
      return l - o;
    });
  }
  async getEvents(t, e, s, a) {
    const n = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(e),
      end: Math.round(s)
    };
    return a && a.length > 0 && (n.types = a), (await this.hass.callWS(n)).events ?? [];
  }
  async getVideoUrl(t, e, s, a) {
    return s <= e ? null : await this.hass.callWS({
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(e),
      end: Math.round(s),
      channel: a
    });
  }
}
async function je(i, t) {
  const e = new Re(i);
  try {
    const n = await e.initialize(t);
    if (e.isConnected)
      return { source: e, cameras: n };
  } catch {
  }
  const s = new Ne(i), a = await s.initialize(t);
  return { source: s, cameras: a };
}
var Ve = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, St = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? Be(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && Ve(t, e, a), a;
};
let J = class extends C {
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
      var s, a;
      return {
        entityId: e,
        name: String(((a = (s = i[e]) == null ? void 0 : s.attributes) == null ? void 0 : a.friendly_name) ?? e)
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
      this._config.visible_filters ?? H
    );
    t ? e.add(i) : e.delete(i), this.updateConfig({
      visible_filters: H.filter((s) => e.has(s))
    });
  }
  render() {
    const i = this.getCameraEntities(), t = this._config.mode ?? "single", e = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    ), s = new Set(
      this._config.visible_filters ?? H
    );
    return p`
      <div class="editor-form">
        <div class="field">
          <label>Title (optional)</label>
          <input
            type="text"
            .value=${this._config.title ?? ""}
            placeholder="UniFi Protect Timeline"
            @input=${(a) => this.updateConfig({
      title: a.target.value
    })}
          />
        </div>

        <div class="field">
          <label>View Mode</label>
          <select
            .value=${t}
            @change=${(a) => this.updateConfig({
      mode: a.target.value
    })}
          >
            <option value="single">Single-Camera Timeline</option>
            <option value="multi">Multi-Camera Stacked Lanes</option>
          </select>
        </div>

        ${t === "single" ? p`
              <div class="field">
                <label>Primary Camera</label>
                <select
                  .value=${this._config.camera ?? ""}
                  @change=${(a) => this.updateConfig({
      camera: a.target.value
    })}
                >
                  <option value="">Auto-select first camera</option>
                  ${i.map(
      (a) => p`
                      <option value=${a.entityId}>
                        ${a.name} (${a.entityId})
                      </option>
                    `
    )}
                </select>
              </div>
            ` : p`
              <div class="field">
                <label>Cameras (Multi-Lane)</label>
                <div class="checkbox-grid">
                  ${i.map(
      (a) => p`
                      <label class="check-item">
                        <input
                          type="checkbox"
                          .checked=${e.has(a.entityId)}
                          @change=${(n) => this.toggleMultiCamera(
        a.entityId,
        n.target.checked
      )}
                        />
                        <span>${a.name}</span>
                      </label>
                    `
    )}
                </div>
              </div>

              <label class="check-item">
                <input
                  type="checkbox"
                  .checked=${!!this._config.show_live_grid}
                  @change=${(a) => this.updateConfig({
      show_live_grid: a.target.checked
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
              @change=${(a) => this.updateConfig({
      default_zoom: a.target.value
    })}
            >
              ${_t.map(
      (a) => p`<option value=${a}>${a}</option>`
    )}
            </select>
          </div>

          <div class="field" style="flex:1">
            <label>Playback Quality</label>
            <select
              .value=${this._config.playback_quality ?? "auto"}
              @change=${(a) => this.updateConfig({
      playback_quality: a.target.value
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
              @change=${(a) => this.updateConfig({
      timeline_height: Number(
        a.target.value || 150
      )
    })}
            />
          </div>

          <label class="check-item" style="margin-top:16px">
            <input
              type="checkbox"
              .checked=${!!this._config.show_event_drawer}
              @change=${(a) => this.updateConfig({
      show_event_drawer: a.target.checked
    })}
            />
            <span>Expand event drawer by default</span>
          </label>
        </div>

        ${i.length === 0 ? p`<small>No camera.* entities found in Home Assistant state.</small>` : m}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${H.map(
      (a) => p`
                <label class="check-item">
                  <input
                    type="checkbox"
                    .checked=${s.has(a)}
                    @change=${(n) => this.toggleVisibleFilter(
        a,
        n.target.checked
      )}
                  />
                  <span>${P[a].label}</span>
                </label>
              `
    )}
          </div>
        </div>
      </div>
    `;
  }
};
J.styles = V`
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
St([
  u({ attribute: !1 })
], J.prototype, "hass", 2);
St([
  g()
], J.prototype, "_config", 2);
J = St([
  B("unifi-protect-timeline-card-editor")
], J);
const We = V`
  :host {
    display: block;
    --upt-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
    --upt-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --upt-surface-strong: rgba(127, 127, 127, 0.14);
    --upt-text: var(--primary-text-color, #1f2937);
    --upt-text-muted: var(--secondary-text-color, #6b7280);
    --upt-primary: var(--primary-color, #03a9f4);
    --upt-divider: var(--divider-color, rgba(127, 127, 127, 0.22));
    --upt-radius: var(--ha-card-border-radius, 12px);
    --upt-danger: var(--error-color, #ef4444);
    --upt-live-red: #ef4444;
    color: var(--upt-text);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
  }

  ha-card,
  .card-shell {
    background: var(--upt-bg);
    border-radius: var(--upt-radius);
    border: 1px solid var(--ha-card-border-color, var(--upt-divider));
    box-shadow: var(--ha-card-box-shadow, none);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-bottom: 1px solid var(--upt-divider);
    gap: 8px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mode-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--upt-surface);
    color: var(--upt-text-muted);
    border: 1px solid var(--upt-divider);
    white-space: nowrap;
  }

  .mode-badge.basic {
    color: #f59e0b;
    border-color: rgba(245, 158, 11, 0.4);
  }

  button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:focus-visible,
  select:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--upt-primary);
    outline-offset: 1px;
  }
`, vt = 180 * 1e3, Ze = 25 * 1e3, qe = 4 * 1e3;
function T(i, t) {
  return t - i <= qe;
}
function zt(i, t, e = vt) {
  const s = Math.max(0, Math.round(i));
  if (T(s, t))
    return null;
  const a = Math.min(t, s + Math.max(3e4, e));
  return a <= s ? null : { start: s, end: a };
}
function Ge(i, t, e) {
  return T(t, e) ? !1 : t - i <= Ze;
}
function Ft(i, t, e) {
  var l;
  const s = (e == null ? void 0 : e.high_channel) ?? 0, a = (e == null ? void 0 : e.scrub_channel) ?? s, n = (e == null ? void 0 : e.channels) ?? [], r = ((l = n.find((o) => o.enabled && o.name.toLowerCase().includes("medium"))) == null ? void 0 : l.id) ?? (n.length > 1 ? n[1].id : s);
  switch (t) {
    case "high":
      return s;
    case "medium":
      return r;
    case "low":
      return a;
    case "auto":
    default:
      return i === "scrub" ? a : s;
  }
}
var Xe = Object.defineProperty, Ye = Object.getOwnPropertyDescriptor, $ = (i, t, e, s) => {
  for (var a = s > 1 ? void 0 : s ? Ye(t, e) : t, n = i.length - 1, r; n >= 0; n--)
    (r = i[n]) && (a = (s ? r(t, e, a) : r(a)) || a);
  return s && a && Xe(t, e, a), a;
};
let b = class extends C {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.dataMode = "enhanced", this.cameras = [], this.activeCameraId = "", this.events = [], this.activeFilters = ["all"], this.drawerOpen = !1, this.isLive = !0, this.nowMs = Date.now(), this.viewStart = Date.now() - Z["1h"], this.viewEnd = Date.now(), this.playheadMs = Date.now(), this.activeZoom = "1h", this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.activeChannel = 0, this.loadingChunk = !1, this.footageGap = !1, this.initializing = !1, this.dataSource = null, this.initializedHassRef = null, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.lastEventFetchKey = "";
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
      show_event_drawer: !1,
      timeline_height: 150
    };
  }
  setConfig(i) {
    const t = i.default_zoom ?? "1h", e = Z[t] ?? Z["1h"], s = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      timeline_height: 150,
      ...i
    }, this.activeZoom = t, this.drawerOpen = !!i.show_event_drawer, this.nowMs = s, this.viewEnd = s, this.viewStart = s - e, this.playheadMs = s, this.initializedHassRef = null, this.hass && this.initDataSource();
  }
  getCardSize() {
    return this.drawerOpen ? 8 : 6;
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
        const { source: i, cameras: t } = await je(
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
    const i = this.nowMs, t = Date.now(), e = t - i;
    this.nowMs = t, this.isLive && (this.playheadMs = t, Math.abs(this.viewEnd - i) < 1e4 && (this.viewStart += e, this.viewEnd += e));
  }
  scheduleEventFetch() {
    this.eventFetchTimer && window.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = window.setTimeout(() => {
      this.fetchEventsImmediate();
    }, 220);
  }
  async fetchEventsImmediate() {
    var l;
    if (!this.dataSource || this.cameras.length === 0) return;
    const i = this.config.mode === "multi" ? this.cameras.map((o) => o.camera_id) : [((l = this.getActiveCamera()) == null ? void 0 : l.camera_id) ?? this.cameras[0].camera_id], t = this.viewEnd - this.viewStart, e = Math.min(7200 * 1e3, Math.round(t * 0.25)), s = Math.max(0, Math.round(this.viewStart - e)), a = Math.round(Math.min(this.nowMs, this.viewEnd + e)), n = `${i.join(",")}:${Math.floor(s / 3e4)}:${Math.floor(
      a / 3e4
    )}`;
    if (n === this.lastEventFetchKey) return;
    this.lastEventFetchKey = n;
    const r = await this.dataSource.getEvents(i, s, a);
    this.events = Gt(r);
  }
  async loadPlaybackAt(i, t, e) {
    const s = this.getActiveCamera();
    if (!this.dataSource || !s) return;
    const a = Date.now();
    if (this.nowMs = a, T(i, a)) {
      this.returnToLive();
      return;
    }
    const n = zt(i, a, vt);
    if (!n) {
      this.returnToLive();
      return;
    }
    const r = this.config.playback_quality ?? "auto", l = Ft(t, r, s);
    this.isLive = !1, this.playheadMs = i, this.activeChannel = l, this.loadingChunk = !0, this.footageGap = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    try {
      const o = await this.dataSource.getVideoUrl(
        s,
        n.start,
        n.end,
        l,
        e
      );
      if (!o || !o.url) {
        this.playbackUrl = null, this.downloadUrl = null, this.footageGap = !0;
        return;
      }
      this.playbackUrl = o.url, this.downloadUrl = o.download_url, this.chunkStartMs = o.start, this.chunkEndMs = o.end, this.activeChannel = o.channel, this.footageGap = !1;
    } catch {
      this.playbackUrl = null, this.downloadUrl = null, this.footageGap = !0;
    } finally {
      this.loadingChunk = !1;
    }
  }
  async maybePrefetchNext(i) {
    const t = this.getActiveCamera();
    if (!this.dataSource || !t || !this.chunkEndMs || !Ge(i, this.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this.chunkEndMs || this.prefetchingStartMs === this.chunkEndMs) return;
    const e = zt(
      this.chunkEndMs,
      Date.now(),
      vt
    );
    if (!e) return;
    this.prefetchingStartMs = e.start;
    const s = Ft(
      "play",
      this.config.playback_quality ?? "auto",
      t
    );
    try {
      const a = await this.dataSource.getVideoUrl(
        t,
        e.start,
        e.end,
        s
      );
      a && a.url && (this.prefetchedChunk = a);
    } catch {
    } finally {
      this.prefetchingStartMs = null;
    }
  }
  returnToLive() {
    const i = Date.now();
    this.nowMs = i, this.isLive = !0, this.playheadMs = i, this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.footageGap = !1, this.loadingChunk = !1, this.prefetchedChunk = null;
    const t = this.viewEnd - this.viewStart;
    this.viewEnd = i, this.viewStart = i - t, this.scheduleEventFetch();
  }
  ensurePlayheadVisible(i) {
    const t = this.viewEnd - this.viewStart;
    if (i >= this.viewStart && i <= this.viewEnd) return;
    const e = xt(
      i - t / 2,
      i + t / 2,
      this.nowMs
    );
    this.viewStart = e.start, this.viewEnd = e.end, this.scheduleEventFetch();
  }
  handleSelectCamera(i) {
    !i || i === this.activeCameraId || (this.activeCameraId = i, this.lastEventFetchKey = "", this.fetchEventsImmediate(), this.isLive || this.loadPlaybackAt(this.playheadMs, "play"));
  }
  handleZoomChange(i, t) {
    const e = be(
      this.viewStart,
      this.viewEnd,
      i,
      t,
      this.nowMs
    );
    this.viewStart = e.start, this.viewEnd = e.end, this.activeZoom = _t.find(
      (s) => Math.abs(Z[s] - (e.end - e.start)) < 2e3
    ) ?? null, this.scheduleEventFetch();
  }
  handleScrubMove(i) {
    if (this.isLive = !1, this.playheadMs = i, i < this.viewStart || i > this.viewEnd) {
      const t = ye(
        this.viewStart,
        this.viewEnd,
        i < this.viewStart ? i - this.viewStart : i - this.viewEnd,
        this.nowMs
      );
      this.viewStart = t.start, this.viewEnd = t.end;
    }
    this.dataMode === "enhanced" && (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), this.scrubFetchTimer = window.setTimeout(() => {
      this.loadPlaybackAt(i, "scrub");
    }, 180));
  }
  handleScrubEnd(i) {
    if (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), T(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.loadPlaybackAt(i, "play");
  }
  handleSeekTime(i, t) {
    if (t && t !== this.activeCameraId && (this.activeCameraId = t), T(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.ensurePlayheadVisible(i), this.loadPlaybackAt(i, "play");
  }
  handleSelectEvent(i) {
    i.camera_id && i.camera_id !== this.activeCameraId && (this.activeCameraId = i.camera_id), this.ensurePlayheadVisible(i.start), this.loadPlaybackAt(i.start, "play", i);
  }
  handleStepEvent(i) {
    const t = this.getActiveCamera(), e = this.config.mode === "multi" || !t ? this.events : this.events.filter((a) => a.camera_id === t.camera_id), s = Pe(
      e,
      this.isLive ? this.nowMs : this.playheadMs,
      i,
      this.activeFilters
    );
    s && this.handleSelectEvent(s);
  }
  handleSkipSeconds(i) {
    const t = this.isLive ? this.nowMs : this.playheadMs, e = Math.min(Date.now(), Math.max(0, t + i * 1e3));
    if (T(e, Date.now())) {
      this.returnToLive();
      return;
    }
    this.ensurePlayheadVisible(e), this.loadPlaybackAt(e, "play");
  }
  handleChunkEnded(i) {
    const t = Date.now();
    if (T(i, t)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === i) {
      const e = this.prefetchedChunk;
      this.prefetchedChunk = null, this.playbackUrl = e.url, this.downloadUrl = e.download_url, this.chunkStartMs = e.start, this.chunkEndMs = e.end, this.playheadMs = e.start, this.activeChannel = e.channel;
      return;
    }
    this.loadPlaybackAt(i, "play");
  }
  render() {
    const i = this.getActiveCamera(), t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : H, e = Mt(this.events, this.activeFilters).filter(
      (s) => s.end >= this.viewStart && s.start <= this.viewEnd
    );
    return p`
      <ha-card class="card-shell">
        ${this.config.title || this.dataMode === "basic" ? p`
              <div class="card-header">
                <h2 class="card-title">
                  ${this.config.title || (i == null ? void 0 : i.name) || "UniFi Protect Timeline"}
                </h2>
                <span class="mode-badge ${this.dataMode}">
                  ${this.dataMode === "basic" ? "Basic Mode (Event Clips Only)" : "Enhanced Mode"}
                </span>
              </div>
            ` : m}

        <upt-video-player
          .hass=${this.hass}
          .camera=${i}
          .cameras=${this.cameras}
          .isLive=${this.isLive}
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
          @skip-seconds=${(s) => this.handleSkipSeconds(s.detail.deltaSeconds)}
          @select-camera=${(s) => this.handleSelectCamera(s.detail.cameraId)}
          @playback-progress=${(s) => {
      this.playheadMs = s.detail.playheadMs, T(this.playheadMs, Date.now()) ? this.returnToLive() : this.maybePrefetchNext(this.playheadMs);
    }}
          @chunk-ended=${(s) => this.handleChunkEnded(s.detail.chunkEndMs)}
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
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${this.dataMode}
          @zoom-change=${(s) => this.handleZoomChange(s.detail.targetSpanMs, s.detail.anchorRatio)}
          @scrub-move=${(s) => this.handleScrubMove(s.detail.playheadMs)}
          @scrub-end=${(s) => this.handleScrubEnd(s.detail.playheadMs)}
          @seek-time=${(s) => this.handleSeekTime(s.detail.playheadMs, s.detail.cameraId)}
          @select-event=${(s) => this.handleSelectEvent(s.detail.event)}
        ></upt-timeline-canvas>

        <upt-controls-bar
          .cameras=${this.cameras}
          .activeCameraId=${(i == null ? void 0 : i.camera_id) ?? ""}
          .mode=${this.config.mode ?? "single"}
          .activeZoom=${this.activeZoom}
          .focusTimeMs=${this.isLive ? this.nowMs : this.playheadMs}
          .visibleFilters=${t}
          .activeFilters=${this.activeFilters}
          .filteredEventCount=${e.length}
          .drawerOpen=${this.drawerOpen}
          @select-camera=${(s) => this.handleSelectCamera(s.detail.cameraId)}
          @jump-to-time=${(s) => this.handleSeekTime(s.detail.timeMs)}
          @return-to-live=${this.returnToLive}
          @select-zoom=${(s) => this.handleZoomChange(Z[s.detail.preset], 0.5)}
          @step-zoom=${(s) => {
      const a = this.viewEnd - this.viewStart, n = s.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(a * n, 0.5);
    }}
          @filters-change=${(s) => {
      this.activeFilters = s.detail.filters;
    }}
          @step-event=${(s) => this.handleStepEvent(s.detail.direction)}
          @toggle-drawer=${() => {
      this.drawerOpen = !this.drawerOpen;
    }}
        ></upt-controls-bar>

        <upt-event-drawer
          .open=${this.drawerOpen}
          .events=${e}
          .cameras=${this.cameras}
          .showCameraName=${this.config.mode === "multi"}
          @select-event=${(s) => this.handleSelectEvent(s.detail.event)}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
};
b.styles = We;
$([
  u({ attribute: !1 })
], b.prototype, "hass", 2);
$([
  g()
], b.prototype, "config", 2);
$([
  g()
], b.prototype, "dataMode", 2);
$([
  g()
], b.prototype, "cameras", 2);
$([
  g()
], b.prototype, "activeCameraId", 2);
$([
  g()
], b.prototype, "events", 2);
$([
  g()
], b.prototype, "activeFilters", 2);
$([
  g()
], b.prototype, "drawerOpen", 2);
$([
  g()
], b.prototype, "isLive", 2);
$([
  g()
], b.prototype, "nowMs", 2);
$([
  g()
], b.prototype, "viewStart", 2);
$([
  g()
], b.prototype, "viewEnd", 2);
$([
  g()
], b.prototype, "playheadMs", 2);
$([
  g()
], b.prototype, "activeZoom", 2);
$([
  g()
], b.prototype, "playbackUrl", 2);
$([
  g()
], b.prototype, "downloadUrl", 2);
$([
  g()
], b.prototype, "chunkStartMs", 2);
$([
  g()
], b.prototype, "chunkEndMs", 2);
$([
  g()
], b.prototype, "activeChannel", 2);
$([
  g()
], b.prototype, "loadingChunk", 2);
$([
  g()
], b.prototype, "footageGap", 2);
$([
  g()
], b.prototype, "initializing", 2);
b = $([
  B("unifi-protect-timeline-card")
], b);
window.customCards = window.customCards || [];
window.customCards.some(
  (i) => i.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "UniFi Protect-style live view and interactive 24/7 timeline with smart-detection filters.",
  preview: !0
});
export {
  b as UnifiProtectTimelineCard
};
