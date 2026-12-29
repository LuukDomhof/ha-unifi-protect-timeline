/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qe = globalThis, vt = qe.ShadowRoot && (qe.ShadyCSS === void 0 || qe.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, gt = Symbol(), It = /* @__PURE__ */ new WeakMap();
let ci = class {
  constructor(t, i, s) {
    if (this._$cssResult$ = !0, s !== gt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (vt && t === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (t = It.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && It.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Pi = (e) => new ci(typeof e == "string" ? e : e + "", void 0, gt), I = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((s, r, a) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[a + 1], e[0]);
  return new ci(i, e, gt);
}, Ai = (e, t) => {
  if (vt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const s = document.createElement("style"), r = qe.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, e.appendChild(s);
  }
}, Ht = vt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const s of t.cssRules) i += s.cssText;
  return Pi(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: zi, defineProperty: Oi, getOwnPropertyDescriptor: Di, getOwnPropertyNames: Fi, getOwnPropertySymbols: Li, getPrototypeOf: Ii } = Object, Q = globalThis, Nt = Q.trustedTypes, Hi = Nt ? Nt.emptyScript : "", lt = Q.reactiveElementPolyfillSupport, Ce = (e, t) => e, Qe = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Hi : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, bt = (e, t) => !zi(e, t), Rt = { attribute: !0, type: String, converter: Qe, reflect: !1, useDefault: !1, hasChanged: bt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Q.litPropertyMetadata ?? (Q.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let le = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Rt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, i);
      r !== void 0 && Oi(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, i, s) {
    const { get: r, set: a } = Di(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: r, set(n) {
      const o = r == null ? void 0 : r.call(this);
      a == null || a.call(this, n), this.requestUpdate(t, o, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Rt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ce("elementProperties"))) return;
    const t = Ii(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ce("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ce("properties"))) {
      const i = this.properties, s = [...Fi(i), ...Li(i)];
      for (const r of s) this.createProperty(r, i[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [s, r] of i) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const r = this._$Eu(i, s);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) i.unshift(Ht(r));
    } else t !== void 0 && i.push(Ht(t));
    return i;
  }
  static _$Eu(t, i) {
    const s = i.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((i) => i(this));
  }
  addController(t) {
    var i;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((i = t.hostConnected) == null || i.call(t));
  }
  removeController(t) {
    var i;
    (i = this._$EO) == null || i.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const s of i.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ai(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((i) => {
      var s;
      return (s = i.hostConnected) == null ? void 0 : s.call(i);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((i) => {
      var s;
      return (s = i.hostDisconnected) == null ? void 0 : s.call(i);
    });
  }
  attributeChangedCallback(t, i, s) {
    this._$AK(t, s);
  }
  _$ET(t, i) {
    var a;
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : Qe).toAttribute(i, s.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    var a, n;
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const o = s.getPropertyOptions(r), c = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((a = o.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? o.converter : Qe;
      this._$Em = r;
      const m = c.fromAttribute(i, o.type);
      this[r] = m ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(t, i, s, r = !1, a) {
    var n;
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (a = this[t]), s ?? (s = o.getPropertyOptions(t)), !((s.hasChanged ?? bt)(a, i) || s.useDefault && s.reflect && a === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(o._$Eu(t, s)))) return;
      this.C(t, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: s, reflect: r, wrapped: a }, n) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? i ?? this[t]), a !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (i = void 0), this._$AL.set(t, i)), r === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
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
        for (const [a, n] of this._$Ep) this[a] = n;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [a, n] of r) {
        const { wrapped: o } = n, c = this[a];
        o !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, n, c);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), (s = this._$EO) == null || s.forEach((r) => {
        var a;
        return (a = r.hostUpdate) == null ? void 0 : a.call(r);
      }), this.update(i)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var i;
    (i = this._$EO) == null || i.forEach((s) => {
      var r;
      return (r = s.hostUpdated) == null ? void 0 : r.call(s);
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
le.elementStyles = [], le.shadowRootOptions = { mode: "open" }, le[Ce("elementProperties")] = /* @__PURE__ */ new Map(), le[Ce("finalized")] = /* @__PURE__ */ new Map(), lt == null || lt({ ReactiveElement: le }), (Q.reactiveElementVersions ?? (Q.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = globalThis, Vt = (e) => e, Je = Te.trustedTypes, Ut = Je ? Je.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, di = "$lit$", X = `lit$${Math.random().toFixed(9).slice(2)}$`, hi = "?" + X, Ni = `<${hi}>`, re = document, Ae = () => re.createComment(""), ze = (e) => e === null || typeof e != "object" && typeof e != "function", yt = Array.isArray, Ri = (e) => yt(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", ct = `[ 	
\f\r]`, $e = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Zt = /-->/g, Bt = />/g, J = RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), jt = /'/g, Wt = /"/g, pi = /^(?:script|style|textarea|title)$/i, Vi = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), h = Vi(1), pe = Symbol.for("lit-noChange"), v = Symbol.for("lit-nothing"), Gt = /* @__PURE__ */ new WeakMap(), te = re.createTreeWalker(re, 129);
function ui(e, t) {
  if (!yt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ut !== void 0 ? Ut.createHTML(t) : t;
}
const Ui = (e, t) => {
  const i = e.length - 1, s = [];
  let r, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = $e;
  for (let o = 0; o < i; o++) {
    const c = e[o];
    let m, d, l = -1, u = 0;
    for (; u < c.length && (n.lastIndex = u, d = n.exec(c), d !== null); ) u = n.lastIndex, n === $e ? d[1] === "!--" ? n = Zt : d[1] !== void 0 ? n = Bt : d[2] !== void 0 ? (pi.test(d[2]) && (r = RegExp("</" + d[2], "g")), n = J) : d[3] !== void 0 && (n = J) : n === J ? d[0] === ">" ? (n = r ?? $e, l = -1) : d[1] === void 0 ? l = -2 : (l = n.lastIndex - d[2].length, m = d[1], n = d[3] === void 0 ? J : d[3] === '"' ? Wt : jt) : n === Wt || n === jt ? n = J : n === Zt || n === Bt ? n = $e : (n = J, r = void 0);
    const p = n === J && e[o + 1].startsWith("/>") ? " " : "";
    a += n === $e ? c + Ni : l >= 0 ? (s.push(m), c.slice(0, l) + di + c.slice(l) + X + p) : c + X + (l === -2 ? o : p);
  }
  return [ui(e, a + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class Oe {
  constructor({ strings: t, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let a = 0, n = 0;
    const o = t.length - 1, c = this.parts, [m, d] = Ui(t, i);
    if (this.el = Oe.createElement(m, s), te.currentNode = this.el.content, i === 2 || i === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (r = te.nextNode()) !== null && c.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const l of r.getAttributeNames()) if (l.endsWith(di)) {
          const u = d[n++], p = r.getAttribute(l).split(X), f = /([.?@])?(.*)/.exec(u);
          c.push({ type: 1, index: a, name: f[2], strings: p, ctor: f[1] === "." ? Bi : f[1] === "?" ? ji : f[1] === "@" ? Wi : it }), r.removeAttribute(l);
        } else l.startsWith(X) && (c.push({ type: 6, index: a }), r.removeAttribute(l));
        if (pi.test(r.tagName)) {
          const l = r.textContent.split(X), u = l.length - 1;
          if (u > 0) {
            r.textContent = Je ? Je.emptyScript : "";
            for (let p = 0; p < u; p++) r.append(l[p], Ae()), te.nextNode(), c.push({ type: 2, index: ++a });
            r.append(l[u], Ae());
          }
        }
      } else if (r.nodeType === 8) if (r.data === hi) c.push({ type: 2, index: a });
      else {
        let l = -1;
        for (; (l = r.data.indexOf(X, l + 1)) !== -1; ) c.push({ type: 7, index: a }), l += X.length - 1;
      }
      a++;
    }
  }
  static createElement(t, i) {
    const s = re.createElement("template");
    return s.innerHTML = t, s;
  }
}
function ue(e, t, i = e, s) {
  var n, o;
  if (t === pe) return t;
  let r = s !== void 0 ? (n = i._$Co) == null ? void 0 : n[s] : i._$Cl;
  const a = ze(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== a && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), a === void 0 ? r = void 0 : (r = new a(e), r._$AT(e, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = r : i._$Cl = r), r !== void 0 && (t = ue(e, r._$AS(e, t.values), r, s)), t;
}
class Zi {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: s } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? re).importNode(i, !0);
    te.currentNode = r;
    let a = te.nextNode(), n = 0, o = 0, c = s[0];
    for (; c !== void 0; ) {
      if (n === c.index) {
        let m;
        c.type === 2 ? m = new Re(a, a.nextSibling, this, t) : c.type === 1 ? m = new c.ctor(a, c.name, c.strings, this, t) : c.type === 6 && (m = new Gi(a, this, t)), this._$AV.push(m), c = s[++o];
      }
      n !== (c == null ? void 0 : c.index) && (a = te.nextNode(), n++);
    }
    return te.currentNode = re, r;
  }
  p(t) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, i), i += s.strings.length - 2) : s._$AI(t[i])), i++;
  }
}
class Re {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, i, s, r) {
    this.type = 2, this._$AH = v, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = ue(this, t, i), ze(t) ? t === v || t == null || t === "" ? (this._$AH !== v && this._$AR(), this._$AH = v) : t !== this._$AH && t !== pe && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ri(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== v && ze(this._$AH) ? this._$AA.nextSibling.data = t : this.T(re.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: i, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = Oe.createElement(ui(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === r) this._$AH.p(i);
    else {
      const n = new Zi(r, this), o = n.u(this.options);
      n.p(i), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = Gt.get(t.strings);
    return i === void 0 && Gt.set(t.strings, i = new Oe(t)), i;
  }
  k(t) {
    yt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const a of t) r === i.length ? i.push(s = new Re(this.O(Ae()), this.O(Ae()), this, this.options)) : s = i[r], s._$AI(a), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); t !== this._$AB; ) {
      const r = Vt(t).nextSibling;
      Vt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var i;
    this._$AM === void 0 && (this._$Cv = t, (i = this._$AP) == null || i.call(this, t));
  }
}
class it {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, s, r, a) {
    this.type = 1, this._$AH = v, this._$AN = void 0, this.element = t, this.name = i, this._$AM = r, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = v;
  }
  _$AI(t, i = this, s, r) {
    const a = this.strings;
    let n = !1;
    if (a === void 0) t = ue(this, t, i, 0), n = !ze(t) || t !== this._$AH && t !== pe, n && (this._$AH = t);
    else {
      const o = t;
      let c, m;
      for (t = a[0], c = 0; c < a.length - 1; c++) m = ue(this, o[s + c], i, c), m === pe && (m = this._$AH[c]), n || (n = !ze(m) || m !== this._$AH[c]), m === v ? t = v : t !== v && (t += (m ?? "") + a[c + 1]), this._$AH[c] = m;
    }
    n && !r && this.j(t);
  }
  j(t) {
    t === v ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Bi extends it {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === v ? void 0 : t;
  }
}
class ji extends it {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== v);
  }
}
class Wi extends it {
  constructor(t, i, s, r, a) {
    super(t, i, s, r, a), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = ue(this, t, i, 0) ?? v) === pe) return;
    const s = this._$AH, r = t === v && s !== v || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== v && (s === v || r);
    r && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Gi {
  constructor(t, i, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    ue(this, t);
  }
}
const dt = Te.litHtmlPolyfillSupport;
dt == null || dt(Oe, Re), (Te.litHtmlVersions ?? (Te.litHtmlVersions = [])).push("3.3.3");
const Yi = (e, t, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const a = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = r = new Re(t.insertBefore(Ae(), a), a, void 0, i ?? {});
  }
  return r._$AI(e), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const se = globalThis;
class O extends le {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const t = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = t.firstChild), t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Yi(i, this.renderRoot, this.renderOptions);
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
    return pe;
  }
}
var li;
O._$litElement$ = !0, O.finalized = !0, (li = se.litElementHydrateSupport) == null || li.call(se, { LitElement: O });
const ht = se.litElementPolyfillSupport;
ht == null || ht({ LitElement: O });
(se.litElementVersions ?? (se.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const P = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qi = { attribute: !0, type: String, converter: Qe, reflect: !1, hasChanged: bt }, Xi = (e = qi, t, i) => {
  const { kind: s, metadata: r } = i;
  let a = globalThis.litPropertyMetadata.get(r);
  if (a === void 0 && globalThis.litPropertyMetadata.set(r, a = /* @__PURE__ */ new Map()), s === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(i.name, e), s === "accessor") {
    const { name: n } = i;
    return { set(o) {
      const c = t.get.call(this);
      t.set.call(this, o), this.requestUpdate(n, c, e, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, e, o), o;
    } };
  }
  if (s === "setter") {
    const { name: n } = i;
    return function(o) {
      const c = this[n];
      t.call(this, o), this.requestUpdate(n, c, e, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function g(e) {
  return (t, i) => typeof i == "object" ? Xi(e, t, i) : ((s, r, a) => {
    const n = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, s), n ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function S(e) {
  return g({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ki = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ae(e, t) {
  return (i, s, r) => {
    const a = (n) => {
      var o;
      return ((o = n.renderRoot) == null ? void 0 : o.querySelector(e)) ?? null;
    };
    return Ki(i, s, { get() {
      return a(this);
    } });
  };
}
const R = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "3h": 10800 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, ee = ["24h", "6h", "3h", "1h", "15m", "5m"], ie = [
  "video",
  "timeline",
  "controls",
  "filters",
  "events"
], mi = [
  "camera_name",
  "live_badge",
  "last_event",
  "audio",
  "fullscreen",
  "zoom",
  "speed",
  "download"
], Qi = [
  ...mi,
  "transport",
  "timeline_toggle"
], V = [
  "top_left",
  "top_center",
  "top_right",
  "middle_left",
  "middle_right",
  "bottom_left",
  "bottom_center",
  "bottom_right"
], Se = {
  top_left: "Top left",
  top_center: "Top center",
  top_right: "Top right",
  middle_left: "Middle left",
  middle_right: "Middle right",
  bottom_left: "Bottom left",
  bottom_center: "Bottom center",
  bottom_right: "Bottom right"
}, Ji = {}, fi = {
  bottom_left: ["live_badge"],
  bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"]
}, es = {
  top_left: ["camera_name"],
  bottom_left: ["live_badge"],
  bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"]
}, vi = {}, gi = {}, bi = {
  top_left: ["camera_name"],
  top_right: ["speed", "download", "audio", "fullscreen"],
  bottom_left: ["live_badge"],
  bottom_center: ["transport", "timeline_toggle"],
  bottom_right: ["zoom"]
}, ce = 120 * 1e3, Ee = 2880 * 60 * 1e3, Y = [0.5, 1, 2, 4, 8], me = [
  "person",
  "vehicle",
  "animal",
  "package",
  "face",
  "license_plate",
  "ring",
  "motion",
  "audio"
], z = {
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
}, b = {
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
  chevronUp: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41Z",
  chevronLeft: "M15.41 16.58 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.42Z",
  chevronRight: "M8.59 16.58 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.42Z",
  cctv: "M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4Z",
  formatList: "M3 4h18v2H3V4m0 7h18v2H3v-2m0 7h18v2H3v-2Z",
  viewCarousel: "M2 7h4v10H2V7m5-2h10v14H7V5m11 2h4v10h-4V7Z",
  zoomIn: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z",
  zoomOut: "M19 13H5v-2h14v2Z",
  magnifyPlus: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14ZM12 10h-2v2H9v-2H7V9h2V7h1v2h2v1Z",
  timeline: "M2 5h14v2H2V5m4 6h16v2H6v-2m-4 6h12v2H2v-2Z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z",
  alertCircle: "M13 13h-2V7h2m0 10h-2v-2h2M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z",
  drag: "M9 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4m6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4M9 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4m6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4M9 17a2 2 0 1 1 0 4 2 2 0 0 1 0-4m6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
  arrowUp: "M13 20h-2V8l-5.5 5.5-1.42-1.42L12 4.16l7.92 7.92-1.42 1.42L13 8v12Z",
  arrowDown: "M11 4h2v12l5.5-5.5 1.42 1.42L12 19.84l-7.92-7.92L5.5 10.5 11 16V4Z",
  check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17Z",
  filter: "M14 12v7.88c.04.3-.06.62-.29.83a.996.996 0 0 1-1.41 0l-2.01-2.01a.989.989 0 0 1-.29-.83V12h-.03L4.21 4.62a1 1 0 0 1 .17-1.4c.19-.14.4-.22.62-.22h14c.22 0 .43.08.62.22a1 1 0 0 1 .17 1.4L14.03 12H14Z",
  gestureTap: "M10 9a1 1 0 0 1 1-1 1 1 0 0 1 1 1v4.47l1.21.13 4.94 2.19c.53.24.85.77.85 1.35v4.36c-.03.82-.68 1.47-1.5 1.5H11c-.38 0-.74-.15-1-.43l-4.9-4.2.74-.77c.19-.21.46-.32.74-.32h.22L10 19V9m1-5a5 5 0 0 1 5 5c0 1.36-.55 2.59-1.43 3.49l-1.42-1.42A3 3 0 0 0 14 9a3 3 0 0 0-3-3 3 3 0 0 0-3 3c0 .83.34 1.58.88 2.12l-1.42 1.42A4.978 4.978 0 0 1 6 9a5 5 0 0 1 5-5Z"
}, ts = 60 * 1e3, yi = 180 * 1e3, is = 25 * 1e3, ss = 4 * 1e3, rs = 1500, as = 5e3;
function q(e, t) {
  return t - e <= ss;
}
function Xe(e, t, i, s = rs) {
  if (t <= 0 || i <= t) return !1;
  const r = Math.max(t, i - s);
  return e >= t && e <= r;
}
function Yt(e, t, i = yi) {
  const s = Math.max(0, Math.round(e));
  if (q(s, t))
    return null;
  const r = Math.min(t, s + Math.max(3e4, i));
  return r <= s ? null : { start: s, end: r };
}
function ns(e, t, i) {
  const s = Math.max(0, Math.round(i - as)), r = Math.max(6e4, t - e);
  let a, n, o;
  r <= 5400 * 1e3 ? (a = 3600 * 1e3, n = 900 * 1e3, o = 4) : r <= 14400 * 1e3 ? (a = 10800 * 1e3, n = 1800 * 1e3, o = 8) : (a = 360 * 60 * 1e3, n = 3600 * 1e3, o = 20);
  const c = Math.min(s, (e + t) / 2);
  let m = Math.max(
    0,
    Math.floor((c - a / 2) / n) * n
  ), d = Math.min(s, m + a);
  return d - m < a && d === s && (m = Math.max(0, Math.floor((s - a) / n) * n), d = s), d === s && (d = Math.floor(s / 3e4) * 3e4), d - m < 6e4 ? null : {
    start: Math.round(m),
    end: Math.round(d),
    fps: o
  };
}
function os(e, t, i) {
  return q(t, i) ? !1 : t - e <= is;
}
function qt(e, t, i) {
  var o;
  const s = (i == null ? void 0 : i.high_channel) ?? 0, r = (i == null ? void 0 : i.scrub_channel) ?? s, a = (i == null ? void 0 : i.channels) ?? [], n = ((o = a.find((c) => c.enabled && c.name.toLowerCase().includes("medium"))) == null ? void 0 : o.id) ?? (a.length > 1 ? a[1].id : s);
  switch (t) {
    case "high":
      return s;
    case "medium":
      return n;
    case "low":
      return r;
    case "auto":
    default:
      return e === "scrub" ? r : s;
  }
}
const et = [
  "ring",
  "package",
  "face",
  "license_plate",
  "person",
  "vehicle",
  "animal",
  "audio",
  "motion"
];
function de(e) {
  const t = et.indexOf(e);
  return t === -1 ? et.length : t;
}
function be(e) {
  const t = [];
  for (const i of e.smart_detect_types)
    t.includes(i) || t.push(i);
  return t.includes(e.type) || t.push(e.type), t.sort((i, s) => de(i) - de(s));
}
function K(e) {
  const t = be(e);
  for (const i of et)
    if (t.includes(i)) return i;
  return e.type;
}
function ls(e, t = ["all"]) {
  const i = [];
  if (e.smart_detect_types.length > 0) {
    for (const a of e.smart_detect_types)
      i.includes(a) || i.push(a);
    e.type !== "motion" && !i.includes(e.type) && i.push(e.type);
  } else
    i.push(e.type);
  const s = t.length === 0 || t.includes("all"), r = s ? i : i.filter((a) => t.includes(a));
  return r.length > 0 ? r : s ? [e.type] : be(e).filter((a) => t.includes(a));
}
const cs = 22;
function ds(e, t, i, s, r, a = cs) {
  const n = Math.max(1, s - i), o = Math.max(1, r), c = /* @__PURE__ */ new Map();
  for (const d of e) {
    if (d.end < i || d.start > s) continue;
    const l = Math.max(d.start, i), u = Math.max(l, Math.min(d.end, s)), p = Math.max(0, (l - i) / n * 100), f = (u - l) / n * 100, y = f / 100 * o, _ = y >= a, E = ls(d, t);
    for (const T of E) {
      const $ = c.get(T) ?? [];
      $.push({
        event: d,
        type: T,
        leftPct: p,
        widthPct: f,
        widthPx: y,
        showIcon: _
      }), c.set(T, $);
    }
  }
  const m = [];
  for (const d of et) {
    const l = c.get(d);
    !l || l.length === 0 || m.push({
      type: d,
      hasIcons: l.some((u) => u.showIcon),
      segments: l
    });
  }
  return m;
}
function hs(e, t) {
  const i = Math.min(e.end, t.end) - Math.max(e.start, t.start);
  if (i <= 0) return 0;
  const s = Math.max(1, e.end - e.start), r = Math.max(1, t.end - t.start);
  return i / Math.min(s, r);
}
function ps(e, t = 0.5) {
  const i = wt(e), s = [];
  for (const r of i) {
    const a = K(r);
    let n = null;
    for (let o = s.length - 1; o >= 0; o--) {
      const c = s[o];
      if (c.cameraId !== r.camera_id || r.start > c.end) continue;
      if (c.members.some((d) => K(d) === a ? !1 : hs(d, r) >= t)) {
        n = c;
        break;
      }
    }
    n ? (n.members.push(r), n.start = Math.min(n.start, r.start), n.end = Math.max(n.end, r.end), n.primaryTypes.add(a)) : s.push({
      cameraId: r.camera_id,
      members: [r],
      start: r.start,
      end: r.end,
      primaryTypes: /* @__PURE__ */ new Set([a])
    });
  }
  return s.map((r) => {
    var p, f;
    const a = /* @__PURE__ */ new Set();
    for (const y of r.members)
      for (const _ of be(y))
        a.add(_);
    const n = Array.from(a).sort(
      (y, _) => de(y) - de(_)
    ), o = [...r.members].sort((y, _) => {
      const E = de(K(y)) - de(K(_));
      if (E !== 0) return E;
      const T = +!!_.thumbnail_url - +!!y.thumbnail_url;
      return T !== 0 ? T : _.end - _.start - (y.end - y.start);
    })[0], c = o.thumbnail_url ?? ((p = r.members.find((y) => !!y.thumbnail_url)) == null ? void 0 : p.thumbnail_url) ?? null, m = o.media_content_id ?? ((f = r.members.find((y) => !!y.media_content_id)) == null ? void 0 : f.media_content_id) ?? null, d = r.members.filter((y) => K(y) !== "motion" && y.score !== null).map((y) => y.score), l = r.members.filter((y) => y.score !== null).map((y) => y.score), u = d.length > 0 ? Math.max(...d) : l.length > 0 ? Math.max(...l) : null;
    return {
      id: o.id,
      camera_id: o.camera_id,
      entity_id: o.entity_id,
      type: n[0] ?? o.type,
      smart_detect_types: n.filter((y) => y !== "motion"),
      start: r.start,
      end: r.end,
      score: u,
      thumbnail_url: c,
      media_content_id: m,
      merged_types: n,
      member_event_ids: r.members.map((y) => y.id)
    };
  }).sort((r, a) => r.start - a.start);
}
function us(e, t) {
  return t.length === 0 || t.includes("all") ? !0 : be(e).some((s) => t.includes(s));
}
function xt(e, t) {
  return e.filter((i) => us(i, t));
}
function wt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e)
    t.set(i.id, i);
  return Array.from(t.values()).sort((i, s) => i.start - s.start);
}
function ms(e, t, i, s) {
  const r = wt(xt(e, s));
  if (r.length === 0) return null;
  if (i === "prev") {
    for (let a = r.length - 1; a >= 0; a--)
      if (r[a].start < t - 1500)
        return r[a];
    return r[0].start < t ? r[0] : null;
  }
  for (let a = 0; a < r.length; a++)
    if (r[a].start > t + 1500)
      return r[a];
  return null;
}
const fs = new Set(ie), Ve = new Set(mi), vs = new Set(
  Qi
), gs = "button, a, input, select, textarea, .no-card-action";
function U(e) {
  return !!(e && e.action && e.action !== "none");
}
function _t(e, t, i, s) {
  const r = i === "tap" ? s.tap_action : i === "hold" ? s.hold_action : s.double_tap_action;
  return U(r) ? (e.dispatchEvent(
    new CustomEvent("hass-action", {
      detail: {
        config: {
          entity: t,
          ...s
        },
        action: i
      },
      bubbles: !0,
      composed: !0
    })
  ), !0) : !1;
}
function st(e) {
  const t = (e == null ? void 0 : e.states) ?? {}, i = (e == null ? void 0 : e.entities) ?? {}, s = Object.keys(i).filter((n) => {
    var o;
    return n.startsWith("camera.") && ((o = i[n]) == null ? void 0 : o.platform) === "unifiprotect";
  }).sort(), r = s.find((n) => n in t);
  return r || (s.length > 0 ? s[0] : Object.keys(t).filter((n) => n.startsWith("camera.")).sort()[0] ?? "");
}
function Pe(e) {
  if (Array.isArray(e.sections)) {
    const t = /* @__PURE__ */ new Set(), i = [];
    for (const s of e.sections)
      fs.has(s) && !t.has(s) && (t.add(s), i.push(s));
    return i;
  }
  return ie.filter((t) => {
    if (t === "video" && e.show_video === !1 || t === "timeline" && e.show_timeline === !1 || t === "controls" && e.show_controls === !1) return !1;
    if (t === "events") {
      if (e.show_events === !1) return !1;
      const i = e.detections_view === "list" || !!e.show_event_drawer;
      if (e.show_events === void 0 && e.show_filmstrip === !1 && !i)
        return !1;
    }
    return !0;
  });
}
function fe(e, t) {
  if (!Array.isArray(e)) return [];
  const i = /* @__PURE__ */ new Set(), s = [];
  for (const r of e)
    typeof r == "string" && t.has(r) && !i.has(r) && (i.add(r), s.push(r));
  return s;
}
function bs(e) {
  return fe(e, Ve);
}
function $t(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const i = e, s = /* @__PURE__ */ new Set(), r = {};
  for (const a of V) {
    const n = fe(i[a], t).filter((o) => s.has(o) ? !1 : (s.add(o), !0));
    n.length > 0 && (r[a] = n);
  }
  return r;
}
function Ye(e) {
  if (!e) return {};
  if (Array.isArray(e)) {
    const t = bs(e), i = {}, s = [], r = [], a = [];
    for (const n of t)
      n === "camera_name" ? s.push(n) : n === "live_badge" || n === "last_event" ? r.push(n) : a.push(n);
    return s.length > 0 && (i.top_left = s), r.length > 0 && (i.bottom_left = r), a.length > 0 && (i.bottom_right = a), i;
  }
  return $t(e, Ve);
}
function ut(e) {
  return $t(e, vs);
}
function ys(e, t, i, s = Ve) {
  const r = fe(i, s), a = new Set(r), n = {};
  for (const o of V) {
    if (o === t) {
      r.length > 0 && (n[o] = r);
      continue;
    }
    const c = fe(e[o], s).filter(
      (m) => !a.has(m)
    );
    c.length > 0 && (n[o] = c);
  }
  return n;
}
function xs(e, t, i = Ve) {
  const s = {};
  for (const r of V) {
    if (r === t) continue;
    const a = fe(e[r], i);
    a.length > 0 && (s[r] = a);
  }
  return s;
}
function he(e, t, i, s, r = Ve) {
  if (!r.has(t))
    return $t(e, r);
  const a = {};
  for (const n of V) {
    const o = fe(e[n], r).filter(
      (c) => c !== t
    );
    if (n === i) {
      const c = s === void 0 ? o.length : Math.max(0, Math.min(o.length, s));
      o.splice(c, 0, t), a[i] = o;
    } else o.length > 0 && (a[n] = o);
  }
  return a;
}
function St(e, t) {
  return {
    inactive: e.inactive_controls !== void 0 ? Ye(e.inactive_controls) : Ye(t.inactive),
    active: e.active_controls !== void 0 ? Ye(e.active_controls) : Ye(t.active)
  };
}
function xi(e) {
  var s;
  const t = [], i = (s = e.camera) == null ? void 0 : s.trim();
  i && t.push(i);
  for (const r of e.cameras ?? []) {
    const a = r == null ? void 0 : r.trim();
    a && !t.includes(a) && t.push(a);
  }
  return t;
}
function ws(e) {
  return e.mode === "multi" || xi(e).length > 1;
}
function _s(e) {
  const t = xi(e);
  return t.length > 1 || e.mode === "multi" && t.length === 0;
}
function kt(e) {
  return St(e, {
    inactive: Ji,
    active: ws(e) ? es : fi
  });
}
function $s(e, t) {
  return Mt(t) > 0 ? L(t, "camera_name") : L(e, "camera_name");
}
function Ss(e, t) {
  const i = t ?? kt(e);
  return Pe(e).includes("video") && !e.show_live_grid && _s(e) && !$s(i.inactive, i.active);
}
function ks(e) {
  return {
    inactive_controls: L(e.inactive, "camera_name") ? e.inactive : he(e.inactive, "camera_name", "top_left", 0),
    active_controls: L(e.active, "camera_name") ? e.active : he(e.active, "camera_name", "top_left", 0)
  };
}
function rt(e, t = bi) {
  return e.fullscreen_controls !== void 0 ? ut(e.fullscreen_controls) : ut(t);
}
function L(e, t) {
  var i;
  for (const s of V)
    if ((i = e[s]) != null && i.includes(t)) return !0;
  return !1;
}
function Mt(e) {
  var i;
  let t = 0;
  for (const s of V)
    t += ((i = e[s]) == null ? void 0 : i.length) ?? 0;
  return t;
}
function Ms(e, t) {
  if (Mt(t) === 0) return !1;
  for (const i of V) {
    const s = e[i] ?? [], r = t[i] ?? [];
    if (s.length !== r.length) return !0;
    for (let a = 0; a < s.length; a++)
      if (s[a] !== r[a]) return !0;
  }
  return !1;
}
function Cs(e, t, i) {
  return i && Mt(t) > 0 ? t : e;
}
function Ts(e, t = Date.now()) {
  const i = Math.max(0, Math.floor((t - e) / 1e3));
  if (i < 45) return "Just now";
  const s = Math.floor(i / 60);
  if (s < 60) return `${s}m ago`;
  const r = Math.floor(s / 60);
  return r < 24 ? `${r}h ago` : `${Math.floor(r / 24)}d ago`;
}
class wi {
  constructor(t, i, s) {
    this.onAction = t, this.getActions = i, this.isDisabled = s, this.holdTimer = null, this.tapTimer = null, this.startX = 0, this.startY = 0, this.pointerDown = !1, this.holdFired = !1, this.movedTooFar = !1, this.activePointers = /* @__PURE__ */ new Set(), this.multiTouch = !1, this.handlePointerDown = (r) => {
      var n;
      if ((n = this.isDisabled) != null && n.call(this)) {
        this.handlePointerCancel();
        return;
      }
      if (r.pointerType === "mouse" && r.button !== 0 || this.shouldIgnore(r)) return;
      if (this.activePointers.add(r.pointerId), this.activePointers.size > 1) {
        this.multiTouch = !0, this.pointerDown = !1, this.clearHoldTimer();
        return;
      }
      this.pointerDown = !0, this.holdFired = !1, this.movedTooFar = !1, this.startX = r.clientX, this.startY = r.clientY, this.clearHoldTimer();
      const a = this.getActions();
      U(a.hold_action) && (this.holdTimer = globalThis.setTimeout(() => {
        this.holdTimer = null, this.pointerDown && !this.movedTooFar && !this.multiTouch && (this.holdFired = !0, this.onAction("hold"));
      }, 500));
    }, this.handlePointerMove = (r) => {
      if (!this.pointerDown || this.movedTooFar) return;
      Math.hypot(r.clientX - this.startX, r.clientY - this.startY) > 8 && (this.movedTooFar = !0, this.clearHoldTimer());
    }, this.handlePointerUp = (r) => {
      var c;
      if (this.activePointers.delete(r.pointerId), this.clearHoldTimer(), this.multiTouch) {
        this.pointerDown = !1, this.activePointers.size === 0 && (this.multiTouch = !1);
        return;
      }
      if ((c = this.isDisabled) != null && c.call(this)) {
        this.pointerDown = !1, this.tapTimer !== null && (globalThis.clearTimeout(this.tapTimer), this.tapTimer = null);
        return;
      }
      if (!this.pointerDown || (this.pointerDown = !1, this.holdFired || this.movedTooFar || this.shouldIgnore(r)))
        return;
      const a = this.getActions(), n = U(a.double_tap_action), o = U(a.tap_action);
      if (!(!o && !n)) {
        if (!n) {
          this.onAction("tap");
          return;
        }
        if (this.tapTimer !== null) {
          globalThis.clearTimeout(this.tapTimer), this.tapTimer = null, this.onAction("double_tap");
          return;
        }
        this.tapTimer = globalThis.setTimeout(() => {
          var m;
          this.tapTimer = null, o && !((m = this.isDisabled) != null && m.call(this)) && this.onAction("tap");
        }, 260);
      }
    }, this.handlePointerCancel = (r) => {
      r ? this.activePointers.delete(r.pointerId) : this.activePointers.clear(), this.activePointers.size === 0 && (this.multiTouch = !1), this.pointerDown = !1, this.movedTooFar = !1, this.holdFired = !1, this.clearHoldTimer();
    };
  }
  shouldIgnore(t) {
    const i = typeof t.composedPath == "function" ? t.composedPath() : [];
    for (const s of i)
      if (typeof Element < "u" && s instanceof Element && s.matches(gs))
        return !0;
    return !1;
  }
  clearHoldTimer() {
    this.holdTimer !== null && (globalThis.clearTimeout(this.holdTimer), this.holdTimer = null);
  }
  destroy() {
    this.activePointers.clear(), this.multiTouch = !1, this.clearHoldTimer(), this.tapTimer !== null && (globalThis.clearTimeout(this.tapTimer), this.tapTimer = null);
  }
}
function Es(e, t, i, s = {}) {
  const r = s.gap ?? 6, a = s.margin ?? 8, n = s.maxHeightCap ?? 320, o = s.maxViewportHeightRatio ?? 0.45, c = Math.max(0, i.width), m = Math.max(0, i.height), d = Math.max(160, Math.min(280, c - a * 2)), l = Math.min(210, d), u = Math.min(
    d,
    Math.max(l, s.popoverWidth ?? 240)
  );
  let p;
  if (t === "middle_left") {
    const A = e.right + r, N = e.left - r - u;
    A + u <= c - a ? p = A : N >= a ? p = N : p = e.left;
  } else if (t === "middle_right") {
    const A = e.left - r - u, N = e.right + r;
    A >= a ? p = A : N + u <= c - a ? p = N : p = e.right - u;
  } else t.endsWith("_right") ? p = e.right - u : t.endsWith("_center") ? p = e.left + e.width / 2 - u / 2 : p = e.left;
  p = Math.round(Math.max(a, Math.min(p, c - u - a)));
  const f = Math.max(
    120,
    Math.min(n, Math.floor(m * o))
  );
  if (t === "middle_left" || t === "middle_right") {
    const A = Math.max(
      96,
      Math.min(f, Math.max(96, m - a * 2))
    ), N = Math.min(s.popoverHeight || A, A), We = e.top + e.height / 2, Ge = Math.round(
      Math.max(a, Math.min(We - N / 2, m - N - a))
    );
    return { left: p, top: Ge, maxHeight: A, maxWidth: d };
  }
  const y = Math.max(0, Math.floor(m - e.bottom - r - a)), _ = Math.max(0, Math.floor(e.top - r - a));
  if (t.startsWith("bottom_") ? !(_ < 140 && y > _) : y < 160 && _ > y) {
    const A = _ > 0 ? Math.min(f, Math.max(80, _)) : 120, N = Math.round(Math.max(a, m - e.top + r));
    return { left: p, bottom: N, maxHeight: A, maxWidth: d };
  }
  const $ = y > 0 ? Math.min(f, Math.max(80, y)) : 120, k = Math.round(Math.max(a, e.bottom + r));
  return { left: p, top: k, maxHeight: $, maxWidth: d };
}
function _i(e, t, i) {
  const s = i - t;
  return s <= 0 ? 0 : (e - t) / s;
}
function Ps(e, t, i) {
  return Math.round(t + e * (i - t));
}
const pt = [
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
function As(e, t, i) {
  const s = t - e;
  if (s <= 0 || i <= 0) return [];
  const r = Math.max(3, Math.floor(i / 110)), a = s / r, n = pt.find((l) => l >= a) ?? pt[pt.length - 1], o = n / 4, c = new Date(e).getTimezoneOffset() * 60 * 1e3, m = Math.ceil((e - c) / o) * o + c, d = [];
  for (let l = m; l <= t; l += o) {
    const u = Math.abs((l - c) % n), p = u < 1e3 || Math.abs(n - u) < 1e3;
    d.push({
      time: l,
      ratio: _i(l, e, t),
      major: p,
      label: p ? zs(l, s) : ""
    });
  }
  return d;
}
function zs(e, t) {
  const i = new Date(e), s = String(i.getHours()).padStart(2, "0"), r = String(i.getMinutes()).padStart(2, "0"), a = String(i.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && i.getSeconds() !== 0 ? `${s}:${r}:${a}` : s === "00" && r === "00" ? i.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${s}:${r}`;
}
function $i(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function Ke(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function mt(e) {
  const t = Math.max(0, Math.round(e / 1e3));
  if (t < 60) return `${t}s`;
  const i = Math.floor(t / 60), s = t % 60;
  return s > 0 ? `${i}m ${s}s` : `${i}m`;
}
function Os(e) {
  const t = new Date(e), i = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
  return `${i}-${s}-${r}`;
}
function Ds(e) {
  const t = new Date(e), i = String(t.getHours()).padStart(2, "0"), s = String(t.getMinutes()).padStart(2, "0");
  return `${i}:${s}`;
}
function Fs(e, t) {
  if (!e) return null;
  const i = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", s = /* @__PURE__ */ new Date(`${e}T${i}:00`);
  return Number.isNaN(s.getTime()) ? null : s.getTime();
}
function H(e, t) {
  const i = Math.max(ce, Math.min(Ee, t)), s = i / 2, r = Math.max(0, Math.round(e - s));
  return { start: r, end: Math.round(r + i) };
}
function Xt(e, t = Date.now()) {
  const i = new Date(e), s = new Date(t), r = $i(e);
  if (i.getFullYear() === s.getFullYear() && i.getMonth() === s.getMonth() && i.getDate() === s.getDate())
    return `Today • ${r}`;
  const n = new Date(s);
  return n.setDate(s.getDate() - 1), i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate() ? `Yesterday • ${r}` : `${i.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${r}`;
}
function Ls(e) {
  const t = Math.max(6e4, e);
  if (t >= 3600 * 1e3) {
    const i = t / 36e5;
    return Math.abs(i - Math.round(i)) < 0.08 ? `${Math.round(i)}h` : `${Number(i.toFixed(1))}h`;
  }
  return `${Math.max(1, Math.round(t / 6e4))}m`;
}
var Is = Object.defineProperty, Hs = Object.getOwnPropertyDescriptor, w = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Hs(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && Is(t, i, r), r;
};
const oe = 1, ke = 5, Ns = 2.5, Rs = 3500, Kt = 2500, Vs = 300, Qt = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "1:1": "1 / 1",
  "21:9": "21 / 9"
}, Jt = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%230a0c10'/%3E%3C/svg%3E";
let x = class extends O {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.previewThumbnailUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.isScrubbing = !1, this.seekSeq = 0, this.scrubTrackUrl = null, this.scrubTrackStartMs = 0, this.scrubTrackEndMs = 0, this.dataMode = "enhanced", this.activeChannel = 0, this.inactiveControls = {}, this.activeControls = {
      ...fi
    }, this.fullscreenControls = {
      ...bi
    }, this.lastEvent = null, this.enableZoom = !0, this.aspectRatio = "16:9", this.hasTapAction = !1, this.hasDoubleTapAction = !1, this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.nowMs = Date.now(), this.activeZoom = "1h", this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.cameraMenuZone = "top_left", this.speedMenuOpen = !1, this.zoomMenuOpen = !1, this.isFullscreen = !1, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.cardControlsVisible = !1, this.zoomScale = 1, this.panX = 0, this.panY = 0, this.isPanningVideo = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.cameraTriggerEl = null, this.cameraListenersAttached = !1, this.pendingMainSeekSec = null, this.pendingScrubSeekSec = null, this.videoPointers = /* @__PURE__ */ new Map(), this.videoPinchStartDist = 0, this.videoPinchStartScale = 1, this.videoPinchStartPanX = 0, this.videoPinchStartPanY = 0, this.videoPinchStartMidX = 0, this.videoPinchStartMidY = 0, this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoPanStartX = 0, this.videoPanStartY = 0, this.videoPanOriginX = 0, this.videoPanOriginY = 0, this.videoDidMove = !1, this.lastVideoTapTime = 0, this.lastVideoTapX = 0, this.lastVideoTapY = 0, this.fsHudHovered = !1, this.cardHudHovered = !1, this.lastNotifiedFullscreen = !1, this.boundFullscreenChange = () => {
      const e = this.isNativeFullscreenOnRoot;
      if (this.isFullscreen = e, this.cameraMenuOpen = !1, e)
        this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls();
      else {
        if (this.nativeFsRequestedAt > 0 && Date.now() - this.nativeFsRequestedAt < 400) {
          this.nativeFsRequestedAt = 0, this.enterPseudoFullscreen();
          return;
        }
        this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.clearFsHideTimer();
      }
      this.notifyFullscreenChange();
    }, this.boundKeyDown = (e) => {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
        e.key === "Escape" && (this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) && (this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.zoomMenuOpen = !1);
        return;
      }
      if (e.key === "Escape") {
        if (this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) {
          this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.zoomMenuOpen = !1;
          return;
        }
        if (this.pseudoFullscreen) {
          this.exitPseudoFullscreen();
          return;
        }
      }
      if (this.fullscreenActive)
        switch (e.key) {
          case " ":
            e.preventDefault(), this.emitTogglePlayPause(), this.revealFsControls();
            break;
          case "ArrowLeft":
            e.preventDefault(), e.shiftKey ? this.emit("step-event", { direction: "prev" }) : this.emit("skip-seconds", { deltaSeconds: -10 }), this.revealFsControls();
            break;
          case "ArrowRight":
            e.preventDefault(), e.shiftKey ? this.isLive || this.emit("step-event", { direction: "next" }) : this.isLive || this.emit("skip-seconds", { deltaSeconds: 10 }), this.revealFsControls();
            break;
          case "t":
          case "T":
            e.preventDefault(), this.toggleFsTimeline();
            break;
          case "m":
          case "M":
            e.preventDefault(), this.toggleMute(), this.revealFsControls();
            break;
          case "f":
          case "F":
            e.preventDefault(), this.toggleFullscreen();
            break;
          case "+":
          case "=":
            e.preventDefault(), this.stepZoom(0.5), this.revealFsControls();
            break;
          case "-":
            e.preventDefault(), this.stepZoom(-0.5), this.revealFsControls();
            break;
          case "0":
            e.preventDefault(), this.resetZoom(), this.revealFsControls();
            break;
        }
    }, this.boundWindowPointerDown = (e) => {
      if (!this.cameraMenuOpen) return;
      const t = typeof e.composedPath == "function" ? e.composedPath() : [];
      this.cameraPopoverEl && t.includes(this.cameraPopoverEl) || this.cameraTriggerEl && t.includes(this.cameraTriggerEl) || (this.cameraMenuOpen = !1, this.scheduleFsHide(), this.scheduleCardHide());
    }, this.boundWindowViewportChange = (e) => {
      this.cameraMenuOpen && (e.type === "scroll" && this.cameraPopoverEl && (typeof e.composedPath == "function" ? e.composedPath() : []).includes(this.cameraPopoverEl) || this.positionCameraPopover());
    }, this.handleRootPointerEnter = (e) => {
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerMove = (e) => {
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerLeave = (e) => {
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || (this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) && (this.cardLeaveTimer !== void 0 && window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = window.setTimeout(() => {
        this.cardLeaveTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.zoomMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
      }, Vs)));
    }, this.stopOverlayPointer = (e) => {
      e.stopPropagation(), !this.fullscreenActive && this.hasActiveControlsSwap && this.revealCardControls();
    }, this.nativeFsRequestedAt = 0, this.onOverlayPointerEnter = () => {
      if (this.fullscreenActive) {
        this.fsHudHovered = !0, this.clearFsHideTimer();
        return;
      }
      this.cardHudHovered = !0, this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0);
    }, this.onOverlayPointerLeave = () => {
      if (this.fullscreenActive) {
        this.fsHudHovered = !1, this.scheduleFsHide();
        return;
      }
      this.cardHudHovered = !1, this.scheduleCardHide();
    };
  }
  get fullscreenActive() {
    return this.isFullscreen || this.pseudoFullscreen;
  }
  get isMultiLiveGrid() {
    return this.showLiveGrid && this.isLive && this.cameras.length > 1;
  }
  get canZoomNow() {
    return !this.isMultiLiveGrid && (this.fullscreenActive || this.enableZoom);
  }
  get canDoubleTapZoomNow() {
    return this.canZoomNow && (this.fullscreenActive || !this.hasDoubleTapAction);
  }
  get hasActiveControlsSwap() {
    return Ms(this.inactiveControls, this.activeControls);
  }
  notifyFullscreenChange() {
    const e = this.fullscreenActive;
    e !== this.lastNotifiedFullscreen && (this.lastNotifiedFullscreen = e, this.emit("fullscreen-change", { fullscreen: e }));
  }
  get isNativeFullscreenOnRoot() {
    return this.rootEl ? (this.renderRoot instanceof ShadowRoot ? this.renderRoot.fullscreenElement : document.fullscreenElement) === this.rootEl || document.fullscreenElement === this.rootEl : !1;
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("fullscreenchange", this.boundFullscreenChange), document.addEventListener("keydown", this.boundKeyDown);
  }
  firstUpdated() {
    this.renderRoot.addEventListener(
      "fullscreenchange",
      this.boundFullscreenChange
    );
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("fullscreenchange", this.boundFullscreenChange), this.renderRoot.removeEventListener(
      "fullscreenchange",
      this.boundFullscreenChange
    ), document.removeEventListener("keydown", this.boundKeyDown), this.detachCameraMenuListeners(), this.clearFsHideTimer(), this.clearCardTimers(), this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.lastNotifiedFullscreen && (this.isFullscreen = !1, this.pseudoFullscreen = !1, this.notifyFullscreenChange());
  }
  attachCameraMenuListeners() {
    this.cameraListenersAttached || (this.cameraListenersAttached = !0, window.addEventListener("pointerdown", this.boundWindowPointerDown, !0), window.addEventListener("resize", this.boundWindowViewportChange), window.addEventListener("scroll", this.boundWindowViewportChange, !0));
  }
  detachCameraMenuListeners() {
    this.cameraListenersAttached && (this.cameraListenersAttached = !1, window.removeEventListener("pointerdown", this.boundWindowPointerDown, !0), window.removeEventListener("resize", this.boundWindowViewportChange), window.removeEventListener("scroll", this.boundWindowViewportChange, !0));
  }
  openAndPositionCameraPopover(e = !1) {
    const t = this.cameraPopoverEl;
    if (!t) return;
    this.attachCameraMenuListeners();
    const i = t;
    if (typeof i.showPopover == "function")
      try {
        t.matches(":popover-open") || i.showPopover();
      } catch {
      }
    if (this.positionCameraPopover(), e) {
      const s = t.querySelector(".camera-option.active");
      s == null || s.scrollIntoView({ block: "nearest" });
    }
  }
  positionCameraPopover() {
    const e = this.cameraPopoverEl;
    if (!e) return;
    const t = this.cameraTriggerEl && this.cameraTriggerEl.isConnected ? this.cameraTriggerEl : this.renderRoot.querySelector(
      "[data-camera-trigger]"
    );
    if (!t) {
      this.cameraMenuOpen = !1;
      return;
    }
    const i = t.getBoundingClientRect(), s = window.innerWidth, r = window.innerHeight;
    if (i.width === 0 && i.height === 0 && i.top === 0 && i.left === 0)
      return;
    if (i.bottom < 0 || i.top > r || i.right < 0 || i.left > s) {
      this.cameraMenuOpen = !1;
      return;
    }
    const a = Es(
      i,
      this.cameraMenuZone,
      { width: s, height: r },
      {
        popoverWidth: e.offsetWidth || 240,
        popoverHeight: e.scrollHeight || e.offsetHeight || 0
      }
    );
    e.style.left = `${a.left}px`, e.style.right = "auto", e.style.maxWidth = `${a.maxWidth}px`, e.style.maxHeight = `${a.maxHeight}px`, a.top !== void 0 ? (e.style.top = `${a.top}px`, e.style.bottom = "auto") : a.bottom !== void 0 && (e.style.bottom = `${a.bottom}px`, e.style.top = "auto");
  }
  clearCardTimers() {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0);
  }
  scheduleCardHide(e = Kt) {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(!this.hasActiveControlsSwap || this.fullscreenActive || this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen || this.cardHudHovered) && (this.cardHideTimer = window.setTimeout(() => {
      this.cardHideTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.zoomMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
    }, e));
  }
  revealCardControls(e = Kt) {
    !this.hasActiveControlsSwap || this.fullscreenActive || (this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0), this.cardControlsVisible = !0, this.scheduleCardHide(e));
  }
  updated(e) {
    var t;
    if (e.has("cameraMenuOpen") ? this.cameraMenuOpen ? this.openAndPositionCameraPopover(!0) : (this.detachCameraMenuListeners(), this.cameraTriggerEl = null) : this.cameraMenuOpen && (e.has("cameras") || e.has("isFullscreen") || e.has("pseudoFullscreen")) && this.openAndPositionCameraPopover(!1), (e.has("showLiveGrid") || e.has("isLive") || e.has("cameras")) && this.isMultiLiveGrid && (this.zoomMenuOpen = !1), (e.has("inactiveControls") || e.has("activeControls")) && !this.hasActiveControlsSwap && (this.clearCardTimers(), this.cardControlsVisible = !1), e.has("scrubTrackUrl") && (this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.pendingScrubSeekSec = null, this.scrubTrackUrl && this.scrubVideoEl && this.scrubVideoEl.load()), e.has("playbackUrl") && (this.pendingMainSeekSec = null, !this.isLive && this.playbackUrl ? (this.videoBuffering = !0, this.hasVideoFrame = !1, this.videoEl && this.syncVideoOffsetAndPlay()) : (this.videoBuffering = !1, this.hasVideoFrame = !1)), e.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.holdScrubFrame = !1, this.pendingMainSeekSec = null, this.videoEl && this.videoEl.pause()), e.has("footageGap") && this.footageGap && (this.holdScrubFrame = !1), e.has("camera")) {
      const i = e.get("camera");
      i != null && i.camera_id && i.camera_id !== ((t = this.camera) == null ? void 0 : t.camera_id) && this.resetZoom();
    }
    if (e.has("isScrubbing") && (this.isScrubbing ? (this.holdScrubFrame = !1, this.videoEl && this.videoEl.pause()) : this.isLive || (!this.isPlayheadInMainChunk() && this.scrubTrackReady ? this.holdScrubFrame = !0 : this.videoEl && this.playbackUrl && this.playing && this.videoEl.play().catch(() => {
    }))), e.has("seekSeq") && !e.has("playbackUrl") && !this.isLive && this.playbackUrl && this.videoEl) {
      const i = Math.max(
        0,
        (this.playheadMs - this.chunkStartMs) / 1e3
      );
      this.seekVideoElement(this.videoEl, i, "main"), !this.isScrubbing && this.playing && this.videoEl.paused && this.videoEl.play().catch(() => {
      });
    }
    this.isScrubbing && !this.isLive && !this.isPlayheadInMainChunk() && (e.has("playheadMs") || e.has("isScrubbing") || e.has("scrubTrackReady") || e.has("scrubTrackStartMs") || e.has("scrubTrackEndMs")) && this.syncScrubVideoToPlayhead(), e.has("playing") && !this.isLive && !this.isScrubbing && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
  }
  isPlayheadInMainChunk() {
    return !!this.playbackUrl && this.hasVideoFrame && Xe(this.playheadMs, this.chunkStartMs, this.chunkEndMs);
  }
  isPlayheadInScrubTrack() {
    return !!this.scrubTrackUrl && this.scrubTrackReady && this.scrubTrackEndMs > this.scrubTrackStartMs && this.playheadMs >= this.scrubTrackStartMs && this.playheadMs <= this.scrubTrackEndMs;
  }
  shouldShowScrubPreview() {
    return this.isLive || !this.scrubTrackReady ? !1 : this.isScrubbing ? !this.isPlayheadInMainChunk() && this.isPlayheadInScrubTrack() : this.holdScrubFrame;
  }
  seekVideoElement(e, t, i) {
    if (!e || e.readyState < 1 || !Number.isFinite(e.duration) || e.duration <= 0)
      return;
    const s = Math.max(0, Math.min(e.duration, t));
    if (!(Math.abs(e.currentTime - s) < 0.04)) {
      if (e.seeking) {
        i === "main" ? this.pendingMainSeekSec = s : this.pendingScrubSeekSec = s;
        return;
      }
      i === "main" ? this.pendingMainSeekSec = null : this.pendingScrubSeekSec = null;
      try {
        const r = e;
        i === "scrub" && typeof r.fastSeek == "function" ? r.fastSeek(s) : e.currentTime = s;
      } catch {
      }
    }
  }
  syncScrubVideoToPlayhead() {
    const e = this.scrubVideoEl;
    if (!e || !this.scrubTrackReady || this.scrubTrackEndMs <= this.scrubTrackStartMs || !Number.isFinite(e.duration) || e.duration <= 0)
      return;
    const t = Math.max(
      0,
      Math.min(
        1,
        (this.playheadMs - this.scrubTrackStartMs) / (this.scrubTrackEndMs - this.scrubTrackStartMs)
      )
    );
    this.seekVideoElement(e, t * e.duration, "scrub");
  }
  handleMainSeeked() {
    if (this.pendingMainSeekSec !== null && this.videoEl) {
      const e = this.pendingMainSeekSec;
      this.pendingMainSeekSec = null, this.seekVideoElement(this.videoEl, e, "main");
    }
  }
  handleScrubSeeked() {
    if (this.pendingScrubSeekSec !== null && this.scrubVideoEl) {
      const e = this.pendingScrubSeekSec;
      this.pendingScrubSeekSec = null, this.seekVideoElement(this.scrubVideoEl, e, "scrub");
    }
  }
  emit(e, t) {
    this.dispatchEvent(
      new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  clearFsHideTimer() {
    this.fsHideTimer && (window.clearTimeout(this.fsHideTimer), this.fsHideTimer = void 0);
  }
  revealFsControls() {
    this.fullscreenActive && (this.fsControlsVisible = !0, this.scheduleFsHide());
  }
  scheduleFsHide() {
    this.clearFsHideTimer(), !(!this.fullscreenActive || this.fsHudHovered || this.fsTimelineOpen || this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) && (this.fsHideTimer = window.setTimeout(() => {
      this.fullscreenActive && !this.fsHudHovered && !this.fsTimelineOpen && !this.cameraMenuOpen && !this.speedMenuOpen && !this.zoomMenuOpen && (this.fsControlsVisible = !1);
    }, Rs));
  }
  toggleFsTimeline() {
    this.fsTimelineOpen = !this.fsTimelineOpen, this.fsControlsVisible = !0, this.fsTimelineOpen ? this.clearFsHideTimer() : this.scheduleFsHide();
  }
  exitPseudoFullscreen() {
    this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.clearFsHideTimer(), this.notifyFullscreenChange();
  }
  syncVideoOffsetAndPlay() {
    const e = this.videoEl;
    if (!e) return;
    e.playbackRate = Y[this.speedIndex], e.muted = this.muted;
    const t = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1e3), i = () => {
      Number.isFinite(e.duration) && t > 0.25 && t < e.duration && (e.currentTime = t), this.playing && !this.isScrubbing && e.play().catch(() => {
      });
    };
    e.readyState >= 1 ? i() : e.addEventListener("loadedmetadata", i, { once: !0 });
  }
  handleTimeUpdate() {
    const e = this.videoEl;
    if (!e || this.isLive || this.isScrubbing || !this.chunkStartMs) return;
    const t = this.chunkStartMs + e.currentTime * 1e3;
    this.emit("playback-progress", { playheadMs: Math.round(t) });
  }
  handleEnded() {
    this.isLive || this.emit("chunk-ended", { chunkEndMs: this.chunkEndMs });
  }
  setSpeedIndex(e) {
    const t = Math.max(
      0,
      Math.min(Y.length - 1, Math.round(e))
    );
    this.speedIndex = t, this.videoEl && (this.videoEl.playbackRate = Y[this.speedIndex]);
  }
  toggleSpeedMenu() {
    this.speedMenuOpen = !this.speedMenuOpen, this.speedMenuOpen ? (this.cameraMenuOpen = !1, this.zoomMenuOpen = !1, this.clearFsHideTimer(), this.clearCardTimers()) : (this.scheduleFsHide(), this.scheduleCardHide());
  }
  toggleZoomMenu() {
    !this.zoomMenuOpen && this.zoomScale <= 1.02 ? (this.setZoomAtPoint(2), this.zoomMenuOpen = !0) : this.zoomMenuOpen = !this.zoomMenuOpen, this.zoomMenuOpen ? (this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.clearFsHideTimer(), this.clearCardTimers()) : (this.scheduleFsHide(), this.scheduleCardHide());
  }
  toggleMute() {
    this.muted = !this.muted, this.videoEl && (this.videoEl.muted = this.muted);
  }
  enterPseudoFullscreen() {
    this.pseudoFullscreen = !0, this.fsTimelineOpen = !1, this.revealFsControls(), this.notifyFullscreenChange();
  }
  toggleFullscreen() {
    const e = this.rootEl;
    if (e) {
      if (this.pseudoFullscreen) {
        this.exitPseudoFullscreen();
        return;
      }
      if (this.isNativeFullscreenOnRoot || document.fullscreenElement) {
        document.exitFullscreen().catch(() => {
        });
        return;
      }
      if (document.fullscreenEnabled !== !1 && typeof e.requestFullscreen == "function") {
        this.nativeFsRequestedAt = Date.now();
        let t = !1;
        const i = window.setTimeout(() => {
          !t && !this.isNativeFullscreenOnRoot && (t = !0, this.enterPseudoFullscreen());
        }, 300);
        e.requestFullscreen().then(() => {
          window.clearTimeout(i), !t && (t = !0, this.isNativeFullscreenOnRoot ? (this.isFullscreen = !0, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls(), this.notifyFullscreenChange()) : this.enterPseudoFullscreen());
        }).catch(() => {
          window.clearTimeout(i), !t && (t = !0, this.enterPseudoFullscreen());
        });
      } else
        this.enterPseudoFullscreen();
    }
  }
  // ---- Digital Zoom & Pan ----
  clampPan(e, t, i) {
    const s = this.viewportEl;
    if (!s || i <= 1) return { x: 0, y: 0 };
    const r = Math.max(0, (i - 1) * s.clientWidth / 2), a = Math.max(0, (i - 1) * s.clientHeight / 2);
    return {
      x: Math.max(-r, Math.min(r, e)),
      y: Math.max(-a, Math.min(a, t))
    };
  }
  setZoomAtPoint(e, t, i) {
    const s = Math.max(
      oe,
      Math.min(ke, Math.round(e * 100) / 100)
    );
    if (s <= 1.02) {
      this.zoomScale = 1, this.panX = 0, this.panY = 0;
      return;
    }
    const r = this.viewportEl, a = this.zoomScale || 1, n = s / a;
    let o = this.panX * n, c = this.panY * n;
    if (r && t !== void 0 && i !== void 0) {
      const d = r.getBoundingClientRect(), l = t - (d.left + d.width / 2), u = i - (d.top + d.height / 2);
      o = l - (l - this.panX) * n, c = u - (u - this.panY) * n;
    }
    const m = this.clampPan(o, c, s);
    this.zoomScale = s, this.panX = m.x, this.panY = m.y;
  }
  stepZoom(e) {
    const t = Math.round((this.zoomScale + e) * 2) / 2;
    this.setZoomAtPoint(t);
  }
  resetZoom() {
    this.zoomScale = 1, this.panX = 0, this.panY = 0, this.zoomMenuOpen = !1, this.scheduleFsHide(), this.scheduleCardHide();
  }
  resetVideoGestureState() {
    this.videoPointers.clear(), this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoDidMove = !1, this.isPanningVideo = !1;
  }
  releaseVideoCaptureSafe(e) {
    var t;
    try {
      (t = this.viewportEl) != null && t.hasPointerCapture(e) && this.viewportEl.releasePointerCapture(e);
    } catch {
    }
  }
  handleViewportPointerDown(e) {
    var t, i;
    if (!this.isMultiLiveGrid && !(e.pointerType === "mouse" && e.button !== 0)) {
      if (e.pointerType === "mouse" && this.videoPointers.clear(), this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoPointers.size >= 2) {
        if (this.lastVideoTapTime = 0, this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.videoDidMove = !0, !this.canZoomNow)
          return;
        const s = Array.from(this.videoPointers.values());
        this.videoPinchStartDist = Math.max(
          12,
          Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y)
        ), this.videoPinchStartScale = this.zoomScale, this.videoPinchStartPanX = this.panX, this.videoPinchStartPanY = this.panY, this.videoPinchStartMidX = (s[0].x + s[1].x) / 2, this.videoPinchStartMidY = (s[0].y + s[1].y) / 2, this.videoGestureMode = "pinch", this.videoPanPointerId = null, this.isPanningVideo = !0;
        try {
          (t = this.viewportEl) == null || t.setPointerCapture(e.pointerId);
        } catch {
        }
        return;
      }
      if (this.videoGestureMode = "pan", this.videoPanPointerId = e.pointerId, this.videoPanStartX = e.clientX, this.videoPanStartY = e.clientY, this.videoPanOriginX = this.panX, this.videoPanOriginY = this.panY, this.videoDidMove = !1, this.canZoomNow && this.zoomScale > 1.02)
        try {
          (i = this.viewportEl) == null || i.setPointerCapture(e.pointerId);
        } catch {
        }
    }
  }
  handleViewportPointerMove(e) {
    var s;
    if (this.fullscreenActive && e.pointerType === "mouse" && this.revealFsControls(), e.pointerType === "mouse" && e.buttons === 0 && this.videoGestureMode !== "none") {
      this.handleViewportPointerCancel(e);
      return;
    }
    if (this.videoPointers.has(e.pointerId) && this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoGestureMode === "pinch" && this.videoPointers.size >= 2) {
      const r = Array.from(this.videoPointers.values()), a = Math.max(
        12,
        Math.hypot(r[1].x - r[0].x, r[1].y - r[0].y)
      ), n = (r[0].x + r[1].x) / 2, o = (r[0].y + r[1].y) / 2, c = Math.max(
        oe,
        Math.min(
          ke,
          this.videoPinchStartScale * (a / this.videoPinchStartDist)
        )
      );
      if (c <= 1.02) {
        this.zoomScale = 1, this.panX = 0, this.panY = 0;
        return;
      }
      const m = this.viewportEl;
      if (m) {
        const d = m.getBoundingClientRect(), l = this.videoPinchStartMidX - (d.left + d.width / 2), u = this.videoPinchStartMidY - (d.top + d.height / 2), p = c / this.videoPinchStartScale, f = l - (l - this.videoPinchStartPanX) * p + (n - this.videoPinchStartMidX), y = u - (u - this.videoPinchStartPanY) * p + (o - this.videoPinchStartMidY), _ = this.clampPan(f, y, c);
        this.zoomScale = Math.round(c * 100) / 100, this.panX = _.x, this.panY = _.y;
      }
      return;
    }
    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId)
      return;
    const t = e.clientX - this.videoPanStartX, i = e.clientY - this.videoPanStartY;
    if (!this.canZoomNow || this.zoomScale <= 1.02) {
      !this.videoDidMove && Math.hypot(t, i) > 8 && (this.videoDidMove = !0);
      return;
    }
    if (!this.videoDidMove && Math.hypot(t, i) > 5) {
      this.videoDidMove = !0, this.isPanningVideo = !0;
      try {
        (s = this.viewportEl) == null || s.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    if (this.videoDidMove) {
      const r = this.clampPan(
        this.videoPanOriginX + t,
        this.videoPanOriginY + i,
        this.zoomScale
      );
      this.panX = r.x, this.panY = r.y;
    }
  }
  handleViewportPointerUp(e) {
    if (this.releaseVideoCaptureSafe(e.pointerId), this.videoPointers.delete(e.pointerId), this.videoGestureMode === "pinch") {
      this.videoPointers.size === 0 && this.resetVideoGestureState();
      return;
    }
    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId) {
      this.videoPointers.size === 0 && this.resetVideoGestureState();
      return;
    }
    const t = this.videoDidMove;
    if (this.resetVideoGestureState(), t || !this.fullscreenActive && this.hasTapAction)
      return;
    const i = Date.now();
    if (i - this.lastVideoTapTime < 280 && Math.hypot(e.clientX - this.lastVideoTapX, e.clientY - this.lastVideoTapY) < 40) {
      this.singleTapTimer && (window.clearTimeout(this.singleTapTimer), this.singleTapTimer = void 0), this.lastVideoTapTime = 0, this.canDoubleTapZoomNow && (this.zoomScale > 1.05 ? this.resetZoom() : this.setZoomAtPoint(Ns, e.clientX, e.clientY), this.fullscreenActive && this.revealFsControls());
      return;
    }
    this.lastVideoTapTime = i, this.lastVideoTapX = e.clientX, this.lastVideoTapY = e.clientY;
    const r = this.canDoubleTapZoomNow || !this.fullscreenActive && this.hasDoubleTapAction ? 240 : 0;
    this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.singleTapTimer = window.setTimeout(() => {
      this.singleTapTimer = void 0, this.fullscreenActive ? (this.fsControlsVisible = !this.fsControlsVisible, this.fsControlsVisible ? this.scheduleFsHide() : this.clearFsHideTimer()) : this.hasActiveControlsSwap ? this.cardControlsVisible && !this.isLive ? (this.emitTogglePlayPause(), this.revealCardControls()) : this.cardControlsVisible ? (this.clearCardTimers(), this.cardControlsVisible = !1) : this.revealCardControls(3e3) : this.isLive || this.emitTogglePlayPause();
    }, r);
  }
  handleViewportPointerCancel(e) {
    this.releaseVideoCaptureSafe(e.pointerId), this.videoPointers.delete(e.pointerId), (this.videoPointers.size === 0 || e.pointerId === this.videoPanPointerId) && this.resetVideoGestureState();
  }
  handleViewportLostPointerCapture(e) {
    e.target === e.currentTarget && this.handleViewportPointerCancel(e);
  }
  emitReturnToLive() {
    this.emit("return-to-live");
  }
  emitTogglePlayPause() {
    this.emit("toggle-play-pause");
  }
  emitSelectCamera(e) {
    this.cameraMenuOpen = !1, this.emit("select-camera", { cameraId: e });
  }
  renderHaStream(e) {
    var a, n, o;
    const t = (e == null ? void 0 : e.entity_id) ?? "", i = t ? (n = (a = this.hass) == null ? void 0 : a.states) == null ? void 0 : n[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && i)
      return h`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${i}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const r = ((o = i == null ? void 0 : i.attributes) == null ? void 0 : o.entity_picture) ?? "";
    return h`
      <div class="mock-live-stage">
        ${r ? h`<img src=${r} alt=${(e == null ? void 0 : e.name) ?? "Camera"} draggable="false" />` : v}
        ${r ? v : h`
              <div class="cam-label">${(e == null ? void 0 : e.name) ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${e ? `${e.model || "UniFi Protect"} • ${e.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
              </div>
            `}
      </div>
    `;
  }
  renderZoomControls(e) {
    if (this.showLiveGrid && this.isLive && this.cameras.length > 1)
      return v;
    const t = this.zoomScale > 1.02, i = `${Number(this.zoomScale.toFixed(1))}x`, s = this.popoverDirClass(e), r = (this.zoomScale - oe) / (ke - oe) * 100;
    return h`
      <div class="control-anchor">
        ${t ? h`
              <button
                type="button"
                class="speed-btn ${this.zoomMenuOpen ? "active" : "modified"}"
                aria-haspopup="dialog"
                aria-expanded=${String(this.zoomMenuOpen)}
                aria-label=${`Video zoom ${i}`}
                title="Adjust video zoom"
                @pointerdown=${this.stopOverlayPointer}
                @click=${(a) => {
      a.stopPropagation(), this.toggleZoomMenu();
    }}
              >
                ${i}
              </button>
            ` : h`
              <button
                type="button"
                class="icon-btn ${this.zoomMenuOpen ? "active" : ""}"
                aria-haspopup="dialog"
                aria-expanded=${String(this.zoomMenuOpen)}
                aria-label="Zoom in video"
                title="Zoom in (or double-tap / pinch)"
                @pointerdown=${this.stopOverlayPointer}
                @click=${(a) => {
      a.stopPropagation(), this.toggleZoomMenu();
    }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${b.magnifyPlus}></path>
                </svg>
              </button>
            `}
        ${this.zoomMenuOpen ? h`
              <div
                class="zoom-popover ${s}"
                role="dialog"
                aria-label="Video zoom controls"
                @pointerdown=${(a) => a.stopPropagation()}
                @click=${(a) => a.stopPropagation()}
              >
                <div class="speed-popover-header">
                  <span>Zoom</span>
                  <div class="zoom-popover-right">
                    <span class="speed-current-badge">${i}</span>
                    <button
                      type="button"
                      class="zoom-reset-btn"
                      ?disabled=${!t}
                      @click=${this.resetZoom}
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <div class="zoom-slider-row">
                  <button
                    type="button"
                    class="zoom-step-btn"
                    ?disabled=${this.zoomScale <= oe}
                    aria-label="Zoom out video"
                    title="Zoom out"
                    @click=${() => this.stepZoom(-0.5)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${b.zoomOut}></path>
                    </svg>
                  </button>
                  <div class="speed-slider-shell zoom-slider-shell">
                    <div class="speed-track-bg"></div>
                    <div
                      class="speed-track-fill"
                      style="width: ${Math.max(0, Math.min(100, r)).toFixed(2)}%"
                    ></div>
                    <input
                      class="speed-range"
                      type="range"
                      min=${String(oe)}
                      max=${String(ke)}
                      step="0.1"
                      .value=${String(this.zoomScale)}
                      aria-label="Video zoom level"
                      aria-valuetext=${i}
                      @input=${(a) => this.setZoomAtPoint(
      Number(a.target.value)
    )}
                    />
                  </div>
                  <button
                    type="button"
                    class="zoom-step-btn"
                    ?disabled=${this.zoomScale >= ke}
                    aria-label="Zoom in video"
                    title="Zoom in"
                    @click=${() => this.stepZoom(0.5)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${b.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : v}
      </div>
    `;
  }
  popoverDirClass(e) {
    if (e === "middle_left") return "pop-right";
    if (e === "middle_right") return "pop-left";
    const t = e.startsWith("bottom_") ? "pop-up" : "pop-down", i = e.endsWith("_left") ? "align-left" : e.endsWith("_right") ? "align-right" : "align-center";
    return `${t} ${i}`;
  }
  renderLastEventPill() {
    if (!this.lastEvent) return null;
    const e = K(this.lastEvent), t = z[e] ?? z.motion, i = Ts(this.lastEvent.start);
    return h`
      <div
        class="last-event-pill"
        style="--ev-color: ${t.color}"
        title=${`${t.label} at ${Ke(this.lastEvent.start)}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${t.iconPath}></path>
        </svg>
        <span>${t.label} • ${i}</span>
      </div>
    `;
  }
  renderCameraControl(e) {
    const t = this.camera, i = (t == null ? void 0 : t.name) || this.cardTitle || "UniFi Protect";
    return this.cameras.length > 1 ? h`
      <div class="control-anchor">
        <button
          class="glass-pill"
          type="button"
          data-camera-trigger="true"
          aria-haspopup="listbox"
          aria-expanded=${String(this.cameraMenuOpen)}
          aria-label="Switch camera"
          @pointerdown=${this.stopOverlayPointer}
          @click=${(r) => {
      r.stopPropagation();
      const a = r.currentTarget;
      this.cameraMenuOpen = !this.cameraMenuOpen, this.cameraMenuOpen ? (this.cameraTriggerEl = a, this.cameraMenuZone = e, this.speedMenuOpen = !1, this.zoomMenuOpen = !1, this.clearFsHideTimer(), this.clearCardTimers()) : (this.scheduleFsHide(), this.scheduleCardHide());
    }}
        >
          <span
            class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
          ></span>
          <span class="cam-name-text">${i}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.chevronDown}></path>
          </svg>
        </button>
      </div>
    ` : h`
        <div class="glass-pill">
          <span
            class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
          ></span>
          <span class="cam-name-text">${i}</span>
        </div>
      `;
  }
  renderCameraPopover(e) {
    return !this.cameraMenuOpen || this.cameras.length <= 1 ? v : h`
      <div
        class="camera-popover"
        popover="manual"
        role="listbox"
        aria-label="Select camera"
        @pointerdown=${(t) => t.stopPropagation()}
        @click=${(t) => t.stopPropagation()}
        @wheel=${(t) => t.stopPropagation()}
        @touchmove=${(t) => t.stopPropagation()}
      >
        ${this.cameras.map(
      (t) => h`
            <button
              type="button"
              role="option"
              aria-selected=${String(t.camera_id === (e == null ? void 0 : e.camera_id))}
              class="camera-option ${t.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
              @click=${() => this.emitSelectCamera(t.camera_id)}
            >
              <span class="camera-option-left">
                <span
                  class="cam-status-dot ${t.is_connected ? "" : "offline"}"
                ></span>
                <span class="camera-option-name">${t.name}</span>
              </span>
            </button>
          `
    )}
      </div>
    `;
  }
  renderSpeedControl(e) {
    if (this.isLive) return null;
    const t = Y[this.speedIndex], i = this.popoverDirClass(e);
    return h`
      <div class="control-anchor">
        <button
          type="button"
          class="speed-btn ${this.speedMenuOpen ? "active" : t !== 1 ? "modified" : ""}"
          aria-haspopup="dialog"
          aria-expanded=${String(this.speedMenuOpen)}
          @pointerdown=${this.stopOverlayPointer}
          @click=${(s) => {
      s.stopPropagation(), this.toggleSpeedMenu();
    }}
          title="Adjust playback speed"
          aria-label="Playback speed ${t}x"
        >
          ${t}x
        </button>
        ${this.speedMenuOpen ? h`
              <div
                class="speed-popover ${i}"
                role="dialog"
                aria-label="Playback speed selector"
                @pointerdown=${(s) => s.stopPropagation()}
                @click=${(s) => s.stopPropagation()}
              >
                <div class="speed-popover-header">
                  <span>Playback speed</span>
                  <span class="speed-current-badge">${t}x</span>
                </div>

                <div class="speed-slider-shell">
                  <div class="speed-track-bg"></div>
                  <div
                    class="speed-track-fill"
                    style="width: ${(this.speedIndex / (Y.length - 1) * 100).toFixed(2)}%"
                  ></div>
                  ${Y.map(
      (s, r) => h`
                      <span
                        class="speed-notch-dot ${r <= this.speedIndex ? "passed" : ""} ${r === this.speedIndex ? "selected" : ""}"
                        style="left: ${(r / (Y.length - 1) * 100).toFixed(2)}%"
                      ></span>
                    `
    )}
                  <input
                    class="speed-range"
                    type="range"
                    min="0"
                    max=${String(Y.length - 1)}
                    step="1"
                    .value=${String(this.speedIndex)}
                    aria-label="Playback speed"
                    aria-valuetext="${t}x"
                    @input=${(s) => this.setSpeedIndex(
      Number(s.target.value)
    )}
                  />
                </div>
              </div>
            ` : v}
      </div>
    `;
  }
  renderStatusBadge() {
    const e = this.isScrubbing ? "SCRUBBING" : this.playing ? "PLAYBACK" : "PAUSED";
    return this.isLive ? h`
        <div class="status-pill is-live">
          <span class="status-dot"></span>
          <span>LIVE</span>
        </div>
      ` : h`
      <button
        type="button"
        class="status-pill"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(t) => {
      t.stopPropagation(), this.emitReturnToLive();
    }}
        title="Jump back to Live"
      >
        <span class="status-dot"></span>
        <span>${e}</span>
      </button>
    `;
  }
  renderDownloadButton() {
    return this.isLive || !this.downloadUrl || this.dataMode !== "enhanced" ? null : h`
      <a
        class="icon-btn"
        href=${this.downloadUrl}
        download
        title="Download MP4 clip"
        aria-label="Download clip"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e) => e.stopPropagation()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${b.download}></path>
        </svg>
      </a>
    `;
  }
  renderAudioButton() {
    return h`
      <button
        type="button"
        class="icon-btn"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e) => {
      e.stopPropagation(), this.toggleMute();
    }}
        title=${this.muted ? "Unmute" : "Mute"}
        aria-label=${this.muted ? "Unmute" : "Mute"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d=${this.muted ? b.volumeOff : b.volumeHigh}
          ></path>
        </svg>
      </button>
    `;
  }
  renderFullscreenButton(e) {
    return h`
      <button
        type="button"
        class="icon-btn"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(t) => {
      t.stopPropagation(), this.toggleFullscreen();
    }}
        title=${e ? "Exit fullscreen" : "Fullscreen"}
        aria-label=${e ? "Exit fullscreen" : "Fullscreen"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d=${e ? b.fullscreenExit : b.fullscreen}
          ></path>
        </svg>
      </button>
    `;
  }
  renderTransportDock(e) {
    const t = e === "middle_left" || e === "middle_right";
    return h`
      <div
        class="fs-transport ${t ? "vertical" : ""}"
        role="toolbar"
        aria-label="Fullscreen playback controls"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(i) => i.stopPropagation()}
      >
        <button
          type="button"
          class="fs-btn"
          @click=${() => {
      this.emit("step-event", { direction: "prev" }), this.revealFsControls();
    }}
          title="Previous detection (Shift+←)"
          aria-label="Previous detection"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.skipPrevious}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn"
          @click=${() => {
      this.emit("skip-seconds", { deltaSeconds: -10 }), this.revealFsControls();
    }}
          title="Rewind 10 seconds (←)"
          aria-label="Rewind 10 seconds"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.rewind10}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn primary ${this.isLive ? "is-live" : ""}"
          @click=${() => {
      this.emitTogglePlayPause(), this.revealFsControls();
    }}
          title=${this.isLive ? "Tap to instant-replay -10s (Space)" : this.playing ? "Pause (Space)" : "Play (Space)"}
          aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
        >
          ${this.isLive ? h`
                <span class="status-dot"></span>
                ${t ? v : h`<span>LIVE</span>`}
              ` : h`
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d=${this.playing ? b.pause : b.play}
                  ></path>
                </svg>
                ${t ? v : h`<span>${this.playing ? "Pause" : "Play"}</span>`}
              `}
        </button>

        <button
          type="button"
          class="fs-btn"
          ?disabled=${this.isLive}
          @click=${() => {
      this.emit("skip-seconds", { deltaSeconds: 10 }), this.revealFsControls();
    }}
          title="Forward 10 seconds (→)"
          aria-label="Forward 10 seconds"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.forward10}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn"
          ?disabled=${this.isLive}
          @click=${() => {
      this.emit("step-event", { direction: "next" }), this.revealFsControls();
    }}
          title="Next detection (Shift+→)"
          aria-label="Next detection"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.skipNext}></path>
          </svg>
        </button>
      </div>
    `;
  }
  renderTimelineToggleButton() {
    return h`
      <button
        type="button"
        class="icon-btn ${this.fsTimelineOpen ? "active" : ""}"
        aria-pressed=${String(this.fsTimelineOpen)}
        aria-label="Toggle fullscreen timeline"
        title="Toggle timeline (T)"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e) => {
      e.stopPropagation(), this.toggleFsTimeline();
    }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${b.timeline}></path>
        </svg>
      </button>
    `;
  }
  renderControlItem(e, t, i) {
    switch (e) {
      case "camera_name":
        return this.renderCameraControl(t);
      case "live_badge":
        return this.renderStatusBadge();
      case "last_event":
        return this.renderLastEventPill();
      case "audio":
        return this.renderAudioButton();
      case "fullscreen":
        return this.renderFullscreenButton(i);
      case "zoom":
        return this.isMultiLiveGrid || !this.canZoomNow && this.zoomScale <= 1.02 ? null : this.renderZoomControls(t);
      case "speed":
        return this.renderSpeedControl(t);
      case "download":
        return this.renderDownloadButton();
      case "transport":
        return i ? this.renderTransportDock(t) : null;
      case "timeline_toggle":
        return i ? this.renderTimelineToggleButton() : null;
      default:
        return null;
    }
  }
  collectZoneTemplates(e, t, i) {
    return (e[t] ?? []).map((r) => this.renderControlItem(r, t, i)).filter((r) => r !== null);
  }
  renderZoneSlot(e, t, i) {
    const s = this.collectZoneTemplates(e, t, i);
    return s.length === 0 ? v : h`
      <div
        class="overlay-slot slot-${t}"
        @pointerenter=${this.onOverlayPointerEnter}
        @pointerleave=${this.onOverlayPointerLeave}
      >
        ${s}
      </div>
    `;
  }
  render() {
    const e = this.camera, t = this.isMultiLiveGrid, i = this.fullscreenActive, s = this.zoomScale > 1.02, r = !t && this.shouldShowScrubPreview(), a = this.isScrubbing && (this.isPlayheadInMainChunk() || this.isPlayheadInScrubTrack()), n = this.cardControlsVisible || this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen;
    let o = {};
    if (i)
      o = { ...ut(this.fullscreenControls) }, L(o, "fullscreen") || (o.top_right = [
        ...o.top_right ?? [],
        "fullscreen"
      ]), s && !t && !L(o, "zoom") && (o.bottom_right = [
        ...o.bottom_right ?? [],
        "zoom"
      ]);
    else {
      const p = Cs(
        this.inactiveControls,
        this.activeControls,
        n
      );
      s && !t && !L(p, "zoom") ? o = {
        ...p,
        bottom_right: [...p.bottom_right ?? [], "zoom"]
      } : o = p;
    }
    const c = this.collectZoneTemplates(o, "top_center", i).length > 0, m = this.collectZoneTemplates(o, "bottom_center", i).length > 0, d = this.collectZoneTemplates(o, "top_left", i).length > 0 || c || this.collectZoneTemplates(o, "top_right", i).length > 0, l = this.collectZoneTemplates(o, "bottom_left", i).length > 0 || m || this.collectZoneTemplates(o, "bottom_right", i).length > 0, u = !i && this.aspectRatio !== "auto" && Qt[this.aspectRatio] ? `aspect-ratio: ${Qt[this.aspectRatio]};` : "";
    return h`
      <div
        class="player-root ${!i && this.aspectRatio === "auto" ? "ratio-auto" : ""} ${i ? "is-fullscreen" : ""} ${this.pseudoFullscreen ? "pseudo-fullscreen" : ""} ${i && !this.fsControlsVisible ? "hud-hidden" : ""}"
        style=${u}
        @pointerenter=${this.handleRootPointerEnter}
        @pointermove=${this.handleRootPointerMove}
        @pointerleave=${this.handleRootPointerLeave}
      >
        ${this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen ? h`<div
              class="popover-backdrop"
              @pointerdown=${(p) => p.stopPropagation()}
              @click=${(p) => {
      p.stopPropagation(), this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.zoomMenuOpen = !1, this.scheduleFsHide(), this.scheduleCardHide();
    }}
            ></div>` : v}
        ${this.renderCameraPopover(e)}

        ${d ? h`
              <div
                class="overlay-row overlay-top ${i ? "fs-top-row" : ""} ${c ? "" : "no-center"}"
              >
                ${this.renderZoneSlot(o, "top_left", i)}
                ${this.renderZoneSlot(o, "top_center", i)}
                ${this.renderZoneSlot(o, "top_right", i)}
              </div>
            ` : v}
        ${this.renderZoneSlot(o, "middle_left", i)}
        ${this.renderZoneSlot(o, "middle_right", i)}
        ${!i && l ? h`
              <div
                class="overlay-row overlay-bottom ${m ? "" : "no-center"}"
              >
                ${this.renderZoneSlot(o, "bottom_left", !1)}
                ${this.renderZoneSlot(o, "bottom_center", !1)}
                ${this.renderZoneSlot(o, "bottom_right", !1)}
              </div>
            ` : v}

        <div
          class="media-viewport ${s ? "zoomed" : ""} ${this.isPanningVideo ? "panning" : ""}"
          @pointerdown=${this.handleViewportPointerDown}
          @pointermove=${this.handleViewportPointerMove}
          @pointerup=${this.handleViewportPointerUp}
          @pointercancel=${this.handleViewportPointerCancel}
          @lostpointercapture=${this.handleViewportLostPointerCapture}
        >
          <div
            class="media-zoom-stage ${this.isPanningVideo ? "interacting" : ""}"
            style="transform: translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(
      1
    )}px, 0) scale(${this.zoomScale});"
          >
            ${t ? h`
                  <div class="live-grid">
                    ${this.cameras.map(
      (p) => h`
                        <div
                          class="grid-tile ${p.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                          @click=${() => this.emitSelectCamera(p.camera_id)}
                        >
                          ${this.renderHaStream(p)}
                          <span class="grid-tile-label">${p.name}</span>
                        </div>
                      `
    )}
                  </div>
                ` : this.isLive ? this.renderHaStream(e) : h`
                    <video
                      class="main-video"
                      .src=${this.playbackUrl ?? ""}
                      poster=${Jt}
                      ?muted=${this.muted}
                      playsinline
                      preload="auto"
                      @loadstart=${() => {
      this.playbackUrl && (this.videoBuffering = !0);
    }}
                      @waiting=${() => {
      this.playbackUrl && !this.isScrubbing && (this.videoBuffering = !0);
    }}
                      @loadeddata=${() => {
      this.hasVideoFrame = !0, this.holdScrubFrame = !1, this.videoBuffering = !1;
    }}
                      @canplay=${() => {
      this.hasVideoFrame = !0, this.holdScrubFrame = !1, this.videoBuffering = !1;
    }}
                      @playing=${() => {
      this.hasVideoFrame = !0, this.holdScrubFrame = !1, this.videoBuffering = !1;
    }}
                      @seeked=${this.handleMainSeeked}
                      @timeupdate=${this.handleTimeUpdate}
                      @ended=${this.handleEnded}
                      @error=${() => {
      this.videoBuffering = !1, this.holdScrubFrame = !1, this.emit("video-error");
    }}
                    ></video>
                  `}
            ${!t && this.scrubTrackUrl ? h`
                  <video
                    class="scrub-preview-video ${r ? "visible" : ""}"
                    .src=${this.scrubTrackUrl}
                    poster=${Jt}
                    muted
                    playsinline
                    preload="auto"
                    aria-hidden="true"
                    @loadeddata=${() => {
      this.scrubTrackReady = !0, this.isScrubbing && !this.isPlayheadInMainChunk() && this.syncScrubVideoToPlayhead();
    }}
                    @seeked=${this.handleScrubSeeked}
                    @error=${() => {
      this.scrubTrackReady = !1, this.holdScrubFrame = !1;
    }}
                  ></video>
                ` : v}
          </div>
        </div>

        ${!this.isLive && !this.footageGap && !a && (this.loadingChunk || this.videoBuffering) ? h`
              <div
                class="loading-overlay ${!this.hasVideoFrame && !r ? "opaque" : ""}"
                role="status"
                aria-live="polite"
              >
                ${!this.hasVideoFrame && !r && this.previewThumbnailUrl ? h`<img
                      class="loading-backdrop-img"
                      src=${this.previewThumbnailUrl}
                      alt=""
                      aria-hidden="true"
                    />` : v}
                <div class="loading-pill">
                  <div class="spinner" aria-hidden="true"></div>
                  <span>Loading clip…</span>
                </div>
              </div>
            ` : v}
        ${!this.isLive && !this.loadingChunk && this.footageGap ? h`
              <div class="status-banner">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${b.alertCircle}></path>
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
            ` : v}

        ${i && (l || this.fsTimelineOpen) ? h`
              <div class="fs-bottom-stack">
                ${this.fsTimelineOpen ? h`
                      <div
                        class="fs-timeline-wrap"
                        @pointerenter=${this.onOverlayPointerEnter}
                        @pointerleave=${this.onOverlayPointerLeave}
                      >
                        <upt-timeline-canvas
                          .compact=${!0}
                          .cameras=${this.cameras}
                          .activeCameraId=${this.activeCameraId || (e == null ? void 0 : e.camera_id) || ""}
                          .mode=${this.mode}
                          .events=${this.events}
                          .activeFilters=${this.activeFilters}
                          .activeEventId=${this.activeEventId}
                          .viewStart=${this.viewStart}
                          .viewEnd=${this.viewEnd}
                          .playheadMs=${this.playheadMs}
                          .nowMs=${this.nowMs}
                          .isLive=${this.isLive}
                          .activeZoom=${this.activeZoom}
                          .dataMode=${this.dataMode}
                        ></upt-timeline-canvas>
                      </div>
                    ` : v}
                ${l ? h`
                      <div
                        class="overlay-row overlay-bottom fs-bottom-row ${m ? "" : "no-center"}"
                      >
                        ${this.renderZoneSlot(o, "bottom_left", !0)}
                        ${this.renderZoneSlot(o, "bottom_center", !0)}
                        ${this.renderZoneSlot(o, "bottom_right", !0)}
                      </div>
                    ` : v}
              </div>
            ` : v}
      </div>
    `;
  }
};
x.styles = I`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .player-root {
      --upt-ctrl-size: 36px;
      --upt-ctrl-icon: 18px;
      --upt-ctrl-font: 12px;
      position: relative;
      background: #0a0c10;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      user-select: none;
      container-type: inline-size;
    }

    .player-root.ratio-auto {
      aspect-ratio: auto;
      height: 100%;
      min-height: 120px;
    }

    .player-root.is-fullscreen {
      --upt-ctrl-size: 40px;
      --upt-ctrl-icon: 20px;
      --upt-ctrl-font: 13px;
      aspect-ratio: auto;
      width: 100%;
      height: 100%;
    }

    .player-root.pseudo-fullscreen {
      position: fixed;
      inset: 0;
      z-index: 9999;
      width: 100vw;
      height: 100dvh;
      aspect-ratio: auto;
    }

    .media-viewport {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      touch-action: pan-y;
    }

    .media-viewport.zoomed,
    .media-viewport.zoomed * {
      touch-action: none;
    }

    .media-viewport.zoomed {
      cursor: grab;
    }

    .media-viewport.panning {
      cursor: grabbing;
    }

    .media-zoom-stage {
      position: relative;
      width: 100%;
      height: 100%;
      transform-origin: center center;
      transition: transform 0.16s ease-out;
      will-change: transform;
    }

    .media-zoom-stage.interacting {
      transition: none;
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

    .scrub-preview-video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #0a0c10;
      pointer-events: none;
      opacity: 0;
      z-index: 2;
    }

    .scrub-preview-video.visible {
      opacity: 1;
    }

    .media-viewport.zoomed video {
      cursor: inherit;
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
      pointer-events: none;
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

    .player-root.is-fullscreen.hud-hidden .overlay-row,
    .player-root.is-fullscreen.hud-hidden .slot-middle_left,
    .player-root.is-fullscreen.hud-hidden .slot-middle_right,
    .player-root.is-fullscreen.hud-hidden .fs-bottom-stack {
      opacity: 0;
      pointer-events: none;
    }

    .cam-selector-wrap {
      position: relative;
      pointer-events: auto;
      min-width: 0;
      max-width: 62%;
    }

    .glass-pill {
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      box-sizing: border-box;
      transition: background 0.15s ease;
    }

    button.glass-pill {
      cursor: pointer;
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
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
      flex-shrink: 0;
      opacity: 0.88;
    }

    .camera-popover {
      position: fixed;
      inset: auto;
      margin: 0;
      min-width: 210px;
      max-width: min(280px, calc(100vw - 16px));
      max-height: min(45vh, 320px);
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.36);
      padding: 6px;
      box-sizing: border-box;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .camera-option {
      flex-shrink: 0;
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
      cursor: pointer;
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
      position: relative;
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .icon-btn {
      width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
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
      box-sizing: border-box;
      text-decoration: none;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease, border-color 0.15s ease;
    }

    .icon-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .icon-btn.active {
      border-color: var(--upt-primary, #41bdf5);
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, rgba(15, 18, 24, 0.82));
      color: #ffffff;
    }

    .icon-btn:active {
      transform: scale(0.95);
    }

    .icon-btn svg {
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
    }

    .speed-btn {
      min-width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .speed-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .speed-btn.active,
    .speed-btn.modified {
      border-color: var(--upt-primary, #41bdf5);
      background: rgba(15, 18, 24, 0.84);
    }

    .speed-popover {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 212px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .speed-popover-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 600;
      color: rgba(248, 250, 252, 0.78);
    }

    .speed-current-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, transparent);
      color: var(--upt-primary, #41bdf5);
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .speed-slider-shell {
      position: relative;
      height: 28px;
      margin: 0 9px;
      display: flex;
      align-items: center;
    }

    .speed-track-bg {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.22);
      pointer-events: none;
    }

    .speed-track-fill {
      position: absolute;
      left: 0;
      height: 4px;
      border-radius: 999px;
      background: var(--upt-primary, #41bdf5);
      pointer-events: none;
    }

    .speed-notch-dot {
      position: absolute;
      top: 50%;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 255, 255, 0.42);
      pointer-events: none;
      transition: background 0.12s ease, transform 0.12s ease;
    }

    .speed-notch-dot.passed {
      background: var(--upt-primary, #41bdf5);
    }

    .speed-notch-dot.selected {
      transform: translate(-50%, -50%) scale(1.25);
    }

    .speed-range {
      position: relative;
      z-index: 2;
      width: calc(100% + 18px);
      margin: 0 -9px;
      height: 28px;
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      cursor: pointer;
    }

    .speed-range::-webkit-slider-runnable-track {
      height: 4px;
      background: transparent;
    }

    .speed-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
      border: 2px solid #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
      cursor: pointer;
    }

    .speed-range::-moz-range-track {
      height: 4px;
      background: transparent;
    }

    .speed-range::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
      border: 2px solid #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
      cursor: pointer;
    }

    .status-pill {
      pointer-events: auto;
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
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
      box-sizing: border-box;
    }

    button.status-pill {
      cursor: pointer;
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

    /* Digital Zoom Popover */
    .zoom-popover {
      position: absolute;
      width: 224px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .zoom-popover-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .zoom-reset-btn {
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: transparent;
      color: rgba(248, 250, 252, 0.88);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.12s ease, opacity 0.12s ease;
    }

    .zoom-reset-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.14);
    }

    .zoom-reset-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-slider-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .zoom-step-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      flex-shrink: 0;
      cursor: pointer;
      transition: background 0.12s ease, opacity 0.12s ease;
    }

    .zoom-step-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.18);
    }

    .zoom-step-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-step-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .zoom-slider-shell {
      flex: 1 1 auto;
      min-width: 0;
    }

    /* Fullscreen Bottom Stack */
    .fs-bottom-stack {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 6;
      padding: 28px max(12px, env(safe-area-inset-right))
        max(14px, env(safe-area-inset-bottom))
        max(12px, env(safe-area-inset-left));
      background: linear-gradient(
        to top,
        rgba(6, 9, 14, 0.88) 0%,
        rgba(6, 9, 14, 0.52) 65%,
        transparent 100%
      );
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }

    .fs-timeline-wrap {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      pointer-events: auto;
    }

    .fs-transport {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      justify-content: center;
    }

    .fs-transport.vertical {
      flex-direction: column;
    }

    .fs-btn {
      min-width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
    }

    .fs-btn:hover:not(:disabled) {
      background: rgba(28, 34, 46, 0.9);
    }

    .fs-btn:active:not(:disabled) {
      transform: scale(0.95);
    }

    .fs-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .fs-btn.primary {
      min-width: 96px;
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 14px;
    }

    .fs-transport.vertical .fs-btn.primary {
      min-width: var(--upt-ctrl-size);
      padding: 0 10px;
    }

    .fs-btn.primary.is-live {
      background: rgba(3, 169, 244, 0.24);
      border-color: rgba(65, 189, 245, 0.45);
      color: #7dd3fc;
    }

    .fs-btn.active {
      border-color: var(--upt-primary, #41bdf5);
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, rgba(15, 18, 24, 0.82));
      color: #ffffff;
    }

    .fs-btn svg {
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
      flex-shrink: 0;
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
      cursor: pointer;
    }

    .loading-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
      pointer-events: none;
      overflow: hidden;
    }

    .loading-overlay.opaque {
      background: #0a0c10;
    }

    .loading-backdrop-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(10px) brightness(0.45);
      transform: scale(1.08);
      pointer-events: none;
    }

    .loading-pill {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 9px 16px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.74);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #f8fafc;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.01em;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.24);
      border-top-color: var(--upt-primary, #41bdf5);
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
      flex-shrink: 0;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .popover-backdrop {
      position: absolute;
      inset: 0;
      z-index: 4;
    }

    .overlay-row {
      position: absolute;
      left: 10px;
      right: 10px;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 6px;
      pointer-events: none;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .overlay-row.no-center {
      display: flex;
      justify-content: space-between;
    }

    .overlay-row.no-center .slot-top_right,
    .overlay-row.no-center .slot-bottom_right {
      margin-left: auto;
    }

    .overlay-top {
      top: 10px;
      align-items: flex-start;
    }

    .player-root.is-fullscreen .fs-top-row {
      top: max(12px, env(safe-area-inset-top));
      left: max(12px, env(safe-area-inset-left));
      right: max(12px, env(safe-area-inset-right));
    }

    .overlay-bottom {
      bottom: 10px;
      align-items: flex-end;
    }

    .fs-bottom-row {
      position: relative;
      left: auto;
      right: auto;
      bottom: auto;
      align-items: center;
      pointer-events: none;
    }

    .overlay-slot {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      pointer-events: auto;
      min-width: 0;
      max-width: 100%;
    }

    .slot-top_left,
    .slot-bottom_left {
      grid-column: 1;
      justify-self: start;
      justify-content: flex-start;
    }

    .slot-top_center,
    .slot-bottom_center {
      grid-column: 2;
      justify-self: center;
      justify-content: center;
    }

    .slot-top_right,
    .slot-bottom_right {
      grid-column: 3;
      justify-self: end;
      justify-content: flex-end;
    }

    .slot-middle_left {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      align-items: flex-start;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .player-root.is-fullscreen .slot-middle_left {
      left: max(12px, env(safe-area-inset-left));
    }

    .slot-middle_right {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      align-items: flex-end;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .player-root.is-fullscreen .slot-middle_right {
      right: max(12px, env(safe-area-inset-right));
    }

    .control-anchor {
      position: relative;
      display: inline-flex;
      align-items: center;
      max-width: 100%;
    }

    .speed-popover.pop-down,
    .zoom-popover.pop-down {
      top: calc(100% + 6px);
      bottom: auto;
    }

    .speed-popover.pop-up,
    .zoom-popover.pop-up {
      bottom: calc(100% + 6px);
      top: auto;
    }

    .speed-popover.align-left,
    .zoom-popover.align-left {
      left: 0;
      right: auto;
    }

    .speed-popover.align-center,
    .zoom-popover.align-center {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }

    .speed-popover.align-right,
    .zoom-popover.align-right {
      right: 0;
      left: auto;
    }

    .speed-popover.pop-right,
    .zoom-popover.pop-right {
      left: calc(100% + 8px);
      right: auto;
      top: 50%;
      bottom: auto;
      transform: translateY(-50%);
    }

    .speed-popover.pop-left,
    .zoom-popover.pop-left {
      right: calc(100% + 8px);
      left: auto;
      top: 50%;
      bottom: auto;
      transform: translateY(-50%);
    }

    .last-event-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.68);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 600;
      pointer-events: none;
      box-sizing: border-box;
      white-space: nowrap;
    }

    .last-event-pill svg {
      width: 14px;
      height: 14px;
      fill: var(--ev-color, #41bdf5);
      flex-shrink: 0;
    }

    @container (max-width: 640px) {
      .player-root.is-fullscreen .fs-bottom-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .player-root.is-fullscreen .fs-bottom-row .slot-bottom_center {
        order: -1;
        flex: 1 0 100%;
        justify-content: center;
      }
    }

    @container (max-width: 380px) {
      .player-root {
        --upt-ctrl-size: 30px;
        --upt-ctrl-icon: 16px;
        --upt-ctrl-font: 11px;
      }

      .overlay-row {
        left: 6px;
        right: 6px;
        gap: 4px;
      }

      .overlay-top {
        top: 6px;
      }

      .overlay-bottom {
        bottom: 6px;
      }

      .slot-middle_left {
        left: 6px;
      }

      .slot-middle_right {
        right: 6px;
      }

      .overlay-slot {
        gap: 4px;
      }

      .glass-pill {
        padding: 0 9px;
      }

      .speed-btn {
        padding: 0 8px;
      }

      .status-pill {
        padding: 0 9px;
        font-size: 10px;
      }

      .last-event-pill {
        padding: 0 8px;
        font-size: 10px;
      }
    }
  `;
w([
  g({ attribute: !1 })
], x.prototype, "hass", 2);
w([
  g({ attribute: !1 })
], x.prototype, "camera", 2);
w([
  g({ attribute: !1 })
], x.prototype, "cameras", 2);
w([
  g({ type: String })
], x.prototype, "cardTitle", 2);
w([
  g({ type: Boolean })
], x.prototype, "isLive", 2);
w([
  g({ type: Boolean })
], x.prototype, "playing", 2);
w([
  g({ type: Boolean })
], x.prototype, "showLiveGrid", 2);
w([
  g({ type: Number })
], x.prototype, "playheadMs", 2);
w([
  g({ type: String })
], x.prototype, "playbackUrl", 2);
w([
  g({ type: String })
], x.prototype, "downloadUrl", 2);
w([
  g({ type: String })
], x.prototype, "previewThumbnailUrl", 2);
w([
  g({ type: Number })
], x.prototype, "chunkStartMs", 2);
w([
  g({ type: Number })
], x.prototype, "chunkEndMs", 2);
w([
  g({ type: Boolean })
], x.prototype, "loadingChunk", 2);
w([
  g({ type: Boolean })
], x.prototype, "footageGap", 2);
w([
  g({ type: Boolean })
], x.prototype, "isScrubbing", 2);
w([
  g({ type: Number })
], x.prototype, "seekSeq", 2);
w([
  g({ type: String })
], x.prototype, "scrubTrackUrl", 2);
w([
  g({ type: Number })
], x.prototype, "scrubTrackStartMs", 2);
w([
  g({ type: Number })
], x.prototype, "scrubTrackEndMs", 2);
w([
  g({ type: String })
], x.prototype, "dataMode", 2);
w([
  g({ type: Number })
], x.prototype, "activeChannel", 2);
w([
  g({ attribute: !1 })
], x.prototype, "inactiveControls", 2);
w([
  g({ attribute: !1 })
], x.prototype, "activeControls", 2);
w([
  g({ attribute: !1 })
], x.prototype, "fullscreenControls", 2);
w([
  g({ attribute: !1 })
], x.prototype, "lastEvent", 2);
w([
  g({ type: Boolean })
], x.prototype, "enableZoom", 2);
w([
  g({ type: String })
], x.prototype, "aspectRatio", 2);
w([
  g({ type: Boolean })
], x.prototype, "hasTapAction", 2);
w([
  g({ type: Boolean })
], x.prototype, "hasDoubleTapAction", 2);
w([
  g({ type: String })
], x.prototype, "activeCameraId", 2);
w([
  g({ type: String })
], x.prototype, "mode", 2);
w([
  g({ attribute: !1 })
], x.prototype, "events", 2);
w([
  g({ attribute: !1 })
], x.prototype, "activeFilters", 2);
w([
  g({ type: String })
], x.prototype, "activeEventId", 2);
w([
  g({ type: Number })
], x.prototype, "viewStart", 2);
w([
  g({ type: Number })
], x.prototype, "viewEnd", 2);
w([
  g({ type: Number })
], x.prototype, "nowMs", 2);
w([
  g({ type: String })
], x.prototype, "activeZoom", 2);
w([
  S()
], x.prototype, "muted", 2);
w([
  S()
], x.prototype, "speedIndex", 2);
w([
  S()
], x.prototype, "cameraMenuOpen", 2);
w([
  S()
], x.prototype, "cameraMenuZone", 2);
w([
  S()
], x.prototype, "speedMenuOpen", 2);
w([
  S()
], x.prototype, "zoomMenuOpen", 2);
w([
  S()
], x.prototype, "isFullscreen", 2);
w([
  S()
], x.prototype, "pseudoFullscreen", 2);
w([
  S()
], x.prototype, "fsTimelineOpen", 2);
w([
  S()
], x.prototype, "fsControlsVisible", 2);
w([
  S()
], x.prototype, "cardControlsVisible", 2);
w([
  S()
], x.prototype, "zoomScale", 2);
w([
  S()
], x.prototype, "panX", 2);
w([
  S()
], x.prototype, "panY", 2);
w([
  S()
], x.prototype, "isPanningVideo", 2);
w([
  S()
], x.prototype, "videoBuffering", 2);
w([
  S()
], x.prototype, "hasVideoFrame", 2);
w([
  S()
], x.prototype, "scrubTrackReady", 2);
w([
  S()
], x.prototype, "holdScrubFrame", 2);
w([
  ae(".main-video")
], x.prototype, "videoEl", 2);
w([
  ae(".scrub-preview-video")
], x.prototype, "scrubVideoEl", 2);
w([
  ae(".player-root")
], x.prototype, "rootEl", 2);
w([
  ae(".media-viewport")
], x.prototype, "viewportEl", 2);
w([
  ae(".camera-popover")
], x.prototype, "cameraPopoverEl", 2);
x = w([
  P("upt-video-player")
], x);
function Us(e, t = "") {
  const i = `${e} ${t}`.toLowerCase();
  return i.includes("doorbell") || i.includes("ring") ? "ring" : i.includes("license_plate") || i.includes("vehicle_plate") ? "license_plate" : i.includes("face") ? "face" : i.includes("package") ? "package" : i.includes("person") || i.includes("human") ? "person" : i.includes("vehicle") || i.includes("car") ? "vehicle" : i.includes("animal") || i.includes("pet") ? "animal" : i.includes("audio") || i.includes("speak") || i.includes("bark") || i.includes("cry") || i.includes("alarm") ? "audio" : i.includes("motion") ? "motion" : null;
}
function Zs(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e < 1e11 ? Math.round(e * 1e3) : Math.round(e);
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class Bs {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var n, o;
    let i = [];
    try {
      i = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      i = [];
    }
    const s = new Map(i.map((c) => [c.entity_id, c])), r = t.length > 0 ? t : Object.keys(this.hass.states).filter((c) => c.startsWith("camera.")), a = [];
    this.sensorMap.clear();
    for (const c of r) {
      const m = this.hass.states[c], d = s.get(c), l = (d == null ? void 0 : d.device_id) ?? null, u = String(
        ((n = m == null ? void 0 : m.attributes) == null ? void 0 : n.friendly_name) ?? (d == null ? void 0 : d.name) ?? (d == null ? void 0 : d.original_name) ?? c
      ), p = [], f = [];
      for (const y of i) {
        if (l && y.device_id !== l) continue;
        if (!l) {
          const T = c.replace(/^camera\./, "").split("_")[0];
          if (!y.entity_id.includes(T)) continue;
        }
        if (!y.entity_id.startsWith("binary_sensor.") && !y.entity_id.startsWith("event."))
          continue;
        const _ = ((o = this.hass.states[y.entity_id]) == null ? void 0 : o.attributes) ?? {}, E = Us(
          y.entity_id,
          String(_.friendly_name ?? y.original_name ?? "")
        );
        E && (p.push({ entityId: y.entity_id, type: E }), f.includes(E) || f.push(E));
      }
      this.sensorMap.set(c, p), a.push({
        camera_id: c,
        entity_id: c,
        entity_ids: [c],
        name: u,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (m == null ? void 0 : m.state) !== "unavailable",
        is_recording: (m == null ? void 0 : m.state) === "recording",
        smart_detect_types: f.length > 0 ? f : ["motion", "person"],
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
    return a;
  }
  async getEvents(t, i, s, r) {
    var m;
    const a = /* @__PURE__ */ new Map();
    for (const d of t)
      for (const l of this.sensorMap.get(d) ?? [])
        (!r || r.length === 0 || r.includes(l.type)) && a.set(l.entityId, { cameraId: d, type: l.type });
    const n = Array.from(a.keys());
    if (n.length === 0) return [];
    let o = {};
    try {
      o = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(i).toISOString(),
        end_time: new Date(s).toISOString(),
        entity_ids: n,
        minimal_response: !1,
        significant_changes_only: !1
      });
    } catch {
      return [];
    }
    const c = [];
    for (const [d, l] of Object.entries(o)) {
      const u = a.get(d);
      if (!u || !Array.isArray(l)) continue;
      let p = null;
      for (let f = 0; f < l.length; f++) {
        const y = l[f], _ = Zs(y.lc ?? y.lu ?? ((m = y.a) == null ? void 0 : m.last_triggered));
        if (_ !== null) {
          if (d.startsWith("event.")) {
            y.s && y.s !== "unavailable" && y.s !== "unknown" && c.push({
              id: `${d}_${_}`,
              camera_id: u.cameraId,
              entity_id: u.cameraId,
              type: u.type,
              smart_detect_types: u.type === "motion" ? [] : [u.type],
              start: _,
              end: _ + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          y.s === "on" ? p === null && (p = _) : p !== null && (c.push({
            id: `${d}_${p}`,
            camera_id: u.cameraId,
            entity_id: u.cameraId,
            type: u.type,
            smart_detect_types: u.type === "motion" ? [] : [u.type],
            start: p,
            end: Math.max(p + 5e3, _),
            score: null,
            thumbnail_url: null
          }), p = null);
        }
      }
      p !== null && c.push({
        id: `${d}_${p}`,
        camera_id: u.cameraId,
        entity_id: u.cameraId,
        type: u.type,
        smart_detect_types: u.type === "motion" ? [] : [u.type],
        start: p,
        end: Math.min(s, p + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return c.sort((d, l) => d.start - l.start), c;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], i = /* @__PURE__ */ new Set(), s = ["media-source://unifiprotect"];
    let r = 0;
    for (; s.length > 0 && r < 12; ) {
      r++;
      const a = s.shift();
      if (!i.has(a)) {
        i.add(a);
        try {
          const n = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: a
          });
          for (const o of n.children ?? [])
            o.can_play ? t.push({
              title: o.title,
              mediaContentId: o.media_content_id,
              startMs: js(o.title)
            }) : o.can_expand && s.length < 20 && s.push(o.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, i, s, r, a, n) {
    if (n !== void 0) return null;
    const o = (a == null ? void 0 : a.start) ?? i;
    let m = (a == null ? void 0 : a.media_content_id) ?? null;
    if (!m) {
      const d = await this._loadProtectMediaClips(), l = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let u = 1 / 0;
      for (const p of d) {
        const f = p.title.toLowerCase();
        if (!(l.length === 0 || l.some((E) => f.includes(E)))) continue;
        const _ = p.startMs !== null ? Math.abs(p.startMs - o) : 6e4;
        _ < 300 * 1e3 && _ < u && (u = _, m = p.mediaContentId);
      }
    }
    if (!m) return null;
    try {
      const d = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: m
      });
      return d != null && d.url ? {
        url: d.url,
        download_url: null,
        start: i,
        end: s,
        channel: r
      } : null;
    } catch {
      return null;
    }
  }
}
function js(e) {
  const t = e.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const i = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(i) ? null : i;
}
class Ws {
  constructor(t) {
    this.hass = t, this.mode = "enhanced", this.status = null;
  }
  get isConnected() {
    var t;
    return !!((t = this.status) != null && t.connected);
  }
  async initialize(t) {
    const i = await this.hass.callWS({
      type: "unifi_protect_timeline/status"
    });
    if (this.status = i, t.length === 0)
      return i.cameras;
    const s = new Set(t), r = i.cameras.filter(
      (a) => a.entity_id && s.has(a.entity_id) || a.entity_ids.some((n) => s.has(n)) || s.has(a.camera_id)
    );
    return r.length === 0 ? i.cameras : r.sort((a, n) => {
      const o = t.findIndex(
        (m) => m === a.entity_id || a.entity_ids.includes(m) || m === a.camera_id
      ), c = t.findIndex(
        (m) => m === n.entity_id || n.entity_ids.includes(m) || m === n.camera_id
      );
      return o - c;
    });
  }
  async getEvents(t, i, s, r) {
    const a = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(i),
      end: Math.round(s)
    };
    return r && r.length > 0 && (a.types = r), (await this.hass.callWS(a)).events ?? [];
  }
  async getVideoUrl(t, i, s, r, a, n) {
    if (s <= i) return null;
    const o = {
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(i),
      end: Math.round(s),
      channel: r
    };
    return n !== void 0 && (o.fps = Math.round(n)), await this.hass.callWS(o);
  }
}
async function Gs(e, t) {
  const i = new Ws(e);
  try {
    const a = await i.initialize(t);
    if (i.isConnected)
      return { source: i, cameras: a };
  } catch {
  }
  const s = new Bs(e), r = await s.initialize(t);
  return { source: s, cameras: r };
}
const ft = /* @__PURE__ */ new Map();
function ye(e) {
  const t = e == null ? void 0 : e.trim();
  if (!t)
    return new ei();
  const i = ft.get(t);
  if (i)
    return i;
  const s = new ei(t);
  return ft.set(t, s), s;
}
function Ys() {
  return Array.from(ft.keys()).sort((e, t) => e.localeCompare(t));
}
class ei {
  constructor(t) {
    this.subscribers = /* @__PURE__ */ new Map(), this.dataSource = null, this.mergedEntityIds = [], this.initializedEntityKey = null, this.needsReinit = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.tickTimer = null, this.eventFetchTimer = null, this.scrubTrackTimer = null, this.lastEventFetchKey = "", this.lastScrubTrackKey = "", this.loadPlaybackSeq = 0, this.scrubTrackSeq = 0, this.userAdjustedWindow = !1, this.userAdjustedFilters = !1, this.hasExplicitZoom = !1, this.drawerInitialized = !1, this.collapsedInitialized = !1, this.syncGroup = t;
    const i = Date.now(), s = R["1h"], r = H(i, s);
    this._state = {
      dataMode: "enhanced",
      cameras: [],
      activeCameraId: "",
      events: [],
      activeFilters: ["all"],
      drawerOpen: !1,
      timelineCollapsed: !1,
      isLive: !0,
      playing: !0,
      activeEventId: null,
      nowMs: i,
      spanMs: s,
      viewStart: r.start,
      viewEnd: r.end,
      playheadMs: i,
      activeZoom: "1h",
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      activeChannel: 0,
      loadingChunk: !1,
      footageGap: !1,
      initializing: !1,
      isScrubbing: !1,
      seekSeq: 0,
      scrubTrackUrl: null,
      scrubTrackStartMs: 0,
      scrubTrackEndMs: 0,
      mode: "single",
      playbackQuality: "auto"
    };
  }
  get state() {
    return this._state;
  }
  get subscriberCount() {
    return this.subscribers.size;
  }
  get hasTickTimer() {
    return this.tickTimer !== null;
  }
  attachSubscriber(t, i, s) {
    return this.subscribers.set(t, { opts: { ...i }, listener: s }), this.reconcileConfig(), this.syncTimers(), this.maybeEnsureDataSource(), this.maybeFetchEventsIfNeeded(), this.maybeFetchScrubTrackIfNeeded(), () => {
      this.subscribers.delete(t), this.subscribers.size === 0 ? this.clearAllTimers() : (this.reconcileConfig(), this.syncTimers());
    };
  }
  updateSubscriber(t, i) {
    const s = this.subscribers.get(t);
    s && (s.opts = { ...i }, this.reconcileConfig(), this.syncTimers(), this.maybeEnsureDataSource(), this.maybeFetchEventsIfNeeded(), this.maybeFetchScrubTrackIfNeeded());
  }
  dispose() {
    this.clearAllTimers(), this.subscribers.clear();
  }
  clearAllTimers() {
    this.tickTimer !== null && (globalThis.clearInterval(this.tickTimer), this.tickTimer = null), this.eventFetchTimer !== null && (globalThis.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = null), this.scrubTrackTimer !== null && (globalThis.clearTimeout(this.scrubTrackTimer), this.scrubTrackTimer = null);
  }
  anySubscriberNeedsDataSource() {
    for (const { opts: t } of this.subscribers.values())
      if (t.needsDataSource || t.needsEvents || t.needsScrubTrack)
        return !0;
    return !1;
  }
  anySubscriberNeedsEvents() {
    for (const { opts: t } of this.subscribers.values())
      if (t.needsEvents) return !0;
    return !1;
  }
  anySubscriberNeedsScrubTrack() {
    for (const { opts: t } of this.subscribers.values())
      if (t.needsScrubTrack) return !0;
    return !1;
  }
  syncTimers() {
    const t = this.subscribers.size > 0 && (this.anySubscriberNeedsEvents() || this.anySubscriberNeedsScrubTrack() || !this._state.isLive || this.anySubscriberNeedsDataSource());
    t && this.tickTimer === null ? this.tickTimer = globalThis.setInterval(() => this.handleClockTick(), 2e3) : !t && this.tickTimer !== null && (globalThis.clearInterval(this.tickTimer), this.tickTimer = null);
  }
  reconcileConfig() {
    const t = [];
    let i = "single", s = "auto", r, a = null, n = !1, o = this._state;
    for (const { opts: d } of this.subscribers.values()) {
      d.hass && (r = d.hass);
      for (const l of d.entityIds) {
        const u = l == null ? void 0 : l.trim();
        u && !t.includes(u) && t.push(u);
      }
      if (d.mode === "multi" && (i = "multi"), d.playbackQuality && d.playbackQuality !== "auto" && s === "auto" && (s = d.playbackQuality), !this.userAdjustedFilters && a === null && Array.isArray(d.defaultFilters) && d.defaultFilters.length > 0) {
        const l = [];
        let u = !1;
        for (const p of d.defaultFilters) {
          const f = String(p ?? "").trim();
          if (f) {
            if (f === "all") {
              u = !0;
              break;
            }
            l.includes(f) || l.push(f);
          }
        }
        a = u || l.length === 0 ? ["all"] : l;
      }
      if (!this.userAdjustedWindow && d.defaultZoom && !this.hasExplicitZoom) {
        const l = R[d.defaultZoom] ?? R["1h"], u = Date.now(), p = o.isLive ? u : o.playheadMs, f = H(p, l);
        this.hasExplicitZoom = !0, o = {
          ...o,
          activeZoom: d.defaultZoom,
          spanMs: l,
          nowMs: u,
          viewStart: f.start,
          viewEnd: f.end,
          playheadMs: p
        }, n = !0;
      }
      !this.drawerInitialized && typeof d.drawerOpen == "boolean" && (this.drawerInitialized = !0, o = { ...o, drawerOpen: d.drawerOpen }, n = !0), !this.collapsedInitialized && typeof d.timelineCollapsed == "boolean" && (this.collapsedInitialized = !0, o = {
        ...o,
        timelineCollapsed: d.timelineCollapsed
      }, n = !0);
    }
    if (!this.userAdjustedFilters) {
      const d = a ?? ["all"];
      d.length === o.activeFilters.length && d.every((u, p) => u === o.activeFilters[p]) || (o = { ...o, activeFilters: d }, n = !0);
    }
    r && (this.hass = r);
    const c = i !== o.mode, m = s !== o.playbackQuality;
    this.mergedEntityIds = t, (c || m) && (o = {
      ...o,
      mode: i,
      playbackQuality: s
    }, c && (this.lastEventFetchKey = ""), n = !0), n && (this._state = o, this.notify());
  }
  getEntityKey() {
    return this.mergedEntityIds.join(",");
  }
  maybeEnsureDataSource() {
    if (!this.hass || !this.anySubscriberNeedsDataSource()) return;
    const t = this.getEntityKey();
    if (!(this.dataSource && this.initializedEntityKey === t)) {
      if (this._state.initializing) {
        this.needsReinit = !0;
        return;
      }
      this.initDataSource();
    }
  }
  maybeFetchEventsIfNeeded() {
    !this.dataSource || !this.anySubscriberNeedsEvents() || this._state.cameras.length !== 0 && this.lastEventFetchKey === "" && this.fetchEventsImmediate();
  }
  maybeFetchScrubTrackIfNeeded() {
    !this.dataSource || this._state.dataMode !== "enhanced" || !this.anySubscriberNeedsScrubTrack() || this._state.cameras.length !== 0 && this.lastScrubTrackKey === "" && this.scrubTrackTimer === null && this.scheduleScrubTrackFetch(250);
  }
  async initDataSource() {
    if (!this.hass || this._state.initializing) return;
    const t = this.hass, i = [...this.mergedEntityIds], s = i.join(",");
    this.needsReinit = !1, this.initializedEntityKey = s, this.setState({ initializing: !0 });
    try {
      const { source: r, cameras: a } = await Gs(t, i);
      this.dataSource = r;
      const n = a.length > 0 && !a.some((o) => o.camera_id === this._state.activeCameraId) ? a[0].camera_id : this._state.activeCameraId;
      this.lastEventFetchKey = "", this.lastScrubTrackKey = "", this.setState({
        dataMode: r.mode,
        cameras: a,
        activeCameraId: n,
        initializing: !1
      }), this.anySubscriberNeedsEvents() && await this.fetchEventsImmediate(), this.anySubscriberNeedsScrubTrack() && this.scheduleScrubTrackFetch(250);
    } catch {
      this.setState({ initializing: !1 });
    } finally {
      this.needsReinit && this.subscribers.size > 0 && (this.needsReinit = !1, this.maybeEnsureDataSource());
    }
  }
  setState(t) {
    this._state = { ...this._state, ...t }, this.notify();
  }
  notify() {
    for (const { listener: t } of this.subscribers.values())
      t();
  }
  getActiveCamera() {
    return this._state.cameras.find((t) => t.camera_id === this._state.activeCameraId) ?? this._state.cameras[0];
  }
  getFilteredEvents() {
    return xt(this._state.events, this._state.activeFilters);
  }
  getWindowEvents() {
    const t = Math.min(this._state.viewEnd, this._state.nowMs);
    return this.getFilteredEvents().filter(
      (i) => i.end >= this._state.viewStart && i.start <= t
    );
  }
  getDisplayEvents(t = !0) {
    const i = this.getFilteredEvents(), s = Math.min(this._state.viewEnd, this._state.nowMs), r = i.filter(
      (n) => n.end >= this._state.viewStart && n.start <= s
    ), a = r.length > 0 ? r : i;
    return t ? ps(a) : a;
  }
  getLatestEvent(t) {
    const i = t ? this._state.events.filter(
      (s) => s.camera_id === t || s.entity_id === t
    ) : this._state.events;
    return i.length === 0 ? null : i.reduce((s, r) => r.start > s.start ? r : s);
  }
  getActiveEventThumb(t, i = []) {
    var o, c, m, d, l;
    const s = this.getActiveCamera(), r = this._state.activeEventId, a = r ? ((o = this._state.events.find((u) => u.id === r)) == null ? void 0 : o.thumbnail_url) ?? ((c = i.find((u) => u.id === r)) == null ? void 0 : c.thumbnail_url) : null;
    return a || ((s != null && s.entity_id ? (l = (d = (m = t == null ? void 0 : t.states) == null ? void 0 : m[s.entity_id]) == null ? void 0 : d.attributes) == null ? void 0 : l.entity_picture : void 0) ?? null);
  }
  handleClockTick() {
    const t = Date.now();
    if (this._state.isLive) {
      const i = H(t, this._state.spanMs);
      this.setState({
        nowMs: t,
        playheadMs: t,
        viewStart: i.start,
        viewEnd: i.end
      }), this._state.dataMode === "enhanced" && this.anySubscriberNeedsScrubTrack() && this._state.scrubTrackEndMs > 0 && t - this._state.scrubTrackEndMs > 9e4 && this.scheduleScrubTrackFetch(0);
    } else
      this.setState({ nowMs: t });
  }
  resetScrubTrack() {
    return this.scrubTrackTimer !== null && (globalThis.clearTimeout(this.scrubTrackTimer), this.scrubTrackTimer = null), this.scrubTrackSeq += 1, this.lastScrubTrackKey = "", {
      scrubTrackUrl: null,
      scrubTrackStartMs: 0,
      scrubTrackEndMs: 0
    };
  }
  scheduleScrubTrackFetch(t = 500) {
    this._state.dataMode !== "enhanced" || !this.anySubscriberNeedsScrubTrack() || (this.scrubTrackTimer !== null && globalThis.clearTimeout(this.scrubTrackTimer), this.scrubTrackTimer = globalThis.setTimeout(() => {
      this.scrubTrackTimer = null, this.fetchScrubTrackImmediate();
    }, t));
  }
  async fetchScrubTrackImmediate() {
    if (this._state.dataMode !== "enhanced" || !this.dataSource || !this.anySubscriberNeedsScrubTrack())
      return;
    const t = this.getActiveCamera();
    if (!t) return;
    const i = Date.now(), s = ns(this._state.viewStart, this._state.viewEnd, i);
    if (!s) return;
    const r = t.scrub_channel ?? t.high_channel ?? 0, a = `${t.camera_id}:${s.start}:${s.end}:${r}:${s.fps}`;
    if (a === this.lastScrubTrackKey) return;
    this.lastScrubTrackKey = a;
    const n = ++this.scrubTrackSeq;
    try {
      const o = await this.dataSource.getVideoUrl(
        t,
        s.start,
        s.end,
        r,
        void 0,
        s.fps
      );
      if (n !== this.scrubTrackSeq || t.camera_id !== this._state.activeCameraId)
        return;
      o && o.url ? this.setState({
        scrubTrackUrl: o.url,
        scrubTrackStartMs: o.start,
        scrubTrackEndMs: o.end
      }) : this.lastScrubTrackKey = "";
    } catch {
      n === this.scrubTrackSeq && (this.lastScrubTrackKey = "");
    }
  }
  scheduleEventFetch() {
    this.anySubscriberNeedsEvents() && (this.eventFetchTimer !== null && globalThis.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = globalThis.setTimeout(() => {
      this.eventFetchTimer = null, this.fetchEventsImmediate();
    }, 220));
  }
  async fetchEventsImmediate() {
    var c;
    if (!this.dataSource || this._state.cameras.length === 0 || !this.anySubscriberNeedsEvents())
      return;
    const t = this._state.mode === "multi" ? this._state.cameras.map((m) => m.camera_id) : [((c = this.getActiveCamera()) == null ? void 0 : c.camera_id) ?? this._state.cameras[0].camera_id], i = this._state.viewEnd - this._state.viewStart, s = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(i * 0.5))
    ), r = Math.max(0, Math.round(this._state.viewStart - s)), a = Math.round(
      Math.min(this._state.nowMs, this._state.viewEnd + s)
    ), n = `${t.join(",")}:${Math.floor(r / 3e4)}:${Math.floor(
      a / 3e4
    )}`;
    if (n === this.lastEventFetchKey) return;
    this.lastEventFetchKey = n;
    const o = await this.dataSource.getEvents(t, r, a);
    this.setState({ events: wt(o) });
  }
  async loadPlaybackAt(t, i, s) {
    const r = this.getActiveCamera();
    if (!this.dataSource || !r) return;
    const a = Date.now();
    if (q(t, a)) {
      this.returnToLive();
      return;
    }
    const n = qt(
      i,
      this._state.playbackQuality,
      r
    );
    if (this._state.dataMode === "enhanced" && !this._state.isLive && this._state.playbackUrl && this._state.activeChannel === n && Xe(
      t,
      this._state.chunkStartMs,
      this._state.chunkEndMs
    )) {
      const d = H(t, this._state.spanMs);
      this.setState({
        nowMs: a,
        playing: !0,
        playheadMs: t,
        activeEventId: (s == null ? void 0 : s.id) ?? null,
        viewStart: d.start,
        viewEnd: d.end,
        footageGap: !1,
        loadingChunk: !1,
        seekSeq: this._state.seekSeq + 1
      }), this.maybePrefetchNext(t);
      return;
    }
    if (this._state.dataMode === "enhanced" && this.prefetchedChunk && this.prefetchedChunk.channel === n && Xe(
      t,
      this.prefetchedChunk.start,
      this.prefetchedChunk.end
    )) {
      const d = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const l = H(t, this._state.spanMs);
      this.setState({
        nowMs: a,
        isLive: !1,
        playing: !0,
        playheadMs: t,
        activeEventId: (s == null ? void 0 : s.id) ?? null,
        viewStart: l.start,
        viewEnd: l.end,
        playbackUrl: d.url,
        downloadUrl: d.download_url,
        chunkStartMs: d.start,
        chunkEndMs: d.end,
        activeChannel: d.channel,
        footageGap: !1,
        loadingChunk: !1
      }), this.syncTimers(), this.maybePrefetchNext(t);
      return;
    }
    const o = Yt(t, a, ts);
    if (!o) {
      this.returnToLive();
      return;
    }
    const c = ++this.loadPlaybackSeq, m = H(t, this._state.spanMs);
    this.prefetchedChunk = null, this.prefetchingStartMs = null, this.setState({
      nowMs: a,
      isLive: !1,
      playing: !0,
      playheadMs: t,
      activeEventId: (s == null ? void 0 : s.id) ?? null,
      viewStart: m.start,
      viewEnd: m.end,
      activeChannel: n,
      loadingChunk: !0,
      footageGap: !1
    }), this.syncTimers();
    try {
      const d = await this.dataSource.getVideoUrl(
        r,
        o.start,
        o.end,
        n,
        s
      );
      if (c !== this.loadPlaybackSeq || this._state.isLive)
        return;
      if (!d || !d.url) {
        this.setState({
          playbackUrl: null,
          downloadUrl: null,
          chunkStartMs: 0,
          chunkEndMs: 0,
          footageGap: !0
        });
        return;
      }
      this.setState({
        playbackUrl: d.url,
        downloadUrl: d.download_url,
        chunkStartMs: d.start,
        chunkEndMs: d.end,
        activeChannel: d.channel,
        footageGap: !1
      });
    } catch {
      if (c !== this.loadPlaybackSeq || this._state.isLive)
        return;
      this.setState({
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        footageGap: !0
      });
    } finally {
      c === this.loadPlaybackSeq && this.setState({ loadingChunk: !1 });
    }
  }
  async maybePrefetchNext(t) {
    const i = this.getActiveCamera();
    if (!this.dataSource || !i || !this._state.chunkEndMs || !os(t, this._state.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this._state.chunkEndMs || this.prefetchingStartMs === this._state.chunkEndMs) return;
    const s = Yt(
      this._state.chunkEndMs,
      Date.now(),
      yi
    );
    if (!s) return;
    this.prefetchingStartMs = s.start;
    const r = qt(
      "play",
      this._state.playbackQuality,
      i
    );
    try {
      const a = await this.dataSource.getVideoUrl(
        i,
        s.start,
        s.end,
        r
      );
      a && a.url && (this.prefetchedChunk = a);
    } catch {
    } finally {
      this.prefetchingStartMs = null;
    }
  }
  returnToLive() {
    const t = Date.now();
    this.loadPlaybackSeq += 1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    const i = H(t, this._state.spanMs);
    this.setState({
      nowMs: t,
      isLive: !0,
      isScrubbing: !1,
      playing: !0,
      activeEventId: null,
      playheadMs: t,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      footageGap: !1,
      loadingChunk: !1,
      viewStart: i.start,
      viewEnd: i.end
    }), this.syncTimers(), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(300);
  }
  selectCamera(t) {
    if (!t || t === this._state.activeCameraId) return;
    this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null;
    const i = this.resetScrubTrack();
    this.setState({
      activeCameraId: t,
      activeEventId: null,
      isScrubbing: !1,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...i
    }), this.fetchEventsImmediate(), this.scheduleScrubTrackFetch(200), this._state.isLive || this.loadPlaybackAt(this._state.playheadMs, "play");
  }
  zoom(t) {
    this.userAdjustedWindow = !0;
    const i = Math.max(
      ce,
      Math.min(Ee, t)
    ), s = this._state.isLive ? this._state.nowMs : this._state.playheadMs, r = H(s, i), a = ee.find(
      (n) => Math.abs(R[n] - i) < 2e3
    ) ?? null;
    this.setState({
      spanMs: i,
      viewStart: r.start,
      viewEnd: r.end,
      activeZoom: a
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(550);
  }
  selectZoomPreset(t) {
    this.zoom(R[t]);
  }
  stepZoom(t) {
    const i = this._state.spanMs;
    if (t === "in") {
      const n = ee.find(
        (o) => R[o] < i - 2e3
      ) ?? ee[ee.length - 1];
      this.zoom(R[n]);
      return;
    }
    const r = [...ee].reverse().find((a) => R[a] > i + 2e3) ?? ee[0];
    this.zoom(R[r]);
  }
  scrubMove(t) {
    this.userAdjustedWindow = !0;
    const i = Math.min(this._state.nowMs, Math.max(0, t)), s = H(i, this._state.spanMs), r = this._state.dataMode === "enhanced" && !!this._state.playbackUrl && Xe(
      i,
      this._state.chunkStartMs,
      this._state.chunkEndMs
    );
    this.setState({
      isScrubbing: !0,
      isLive: !1,
      activeEventId: null,
      footageGap: !1,
      playheadMs: i,
      viewStart: s.start,
      viewEnd: s.end,
      seekSeq: r ? this._state.seekSeq + 1 : this._state.seekSeq
    }), this.syncTimers(), this.scheduleEventFetch(), this._state.dataMode === "enhanced" && !r && (!this._state.scrubTrackUrl || i < this._state.scrubTrackStartMs || i > this._state.scrubTrackEndMs) && this.scheduleScrubTrackFetch(450);
  }
  scrubEnd(t) {
    const i = Date.now(), s = Math.min(i, Math.max(0, t));
    if (this.setState({ isScrubbing: !1, nowMs: i }), q(s, i)) {
      this.returnToLive();
      return;
    }
    this.scheduleScrubTrackFetch(300), this.loadPlaybackAt(s, "play");
  }
  seekTime(t, i) {
    const s = { isScrubbing: !1 };
    i && i !== this._state.activeCameraId && (this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null, Object.assign(s, {
      activeCameraId: i,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...this.resetScrubTrack()
    }));
    const r = Date.now(), a = Math.min(r, Math.max(0, t));
    if (q(a, r)) {
      Object.keys(s).length > 1 && this.setState(s), this.returnToLive();
      return;
    }
    const n = H(a, this._state.spanMs);
    this.setState({
      ...s,
      nowMs: r,
      playheadMs: a,
      viewStart: n.start,
      viewEnd: n.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(a, "play");
  }
  selectEvent(t) {
    const i = { isScrubbing: !1 };
    t.camera_id && t.camera_id !== this._state.activeCameraId && (this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null, Object.assign(i, {
      activeCameraId: t.camera_id,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...this.resetScrubTrack()
    }));
    const s = H(t.start, this._state.spanMs);
    this.setState({
      ...i,
      activeEventId: t.id,
      playheadMs: t.start,
      viewStart: s.start,
      viewEnd: s.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(t.start, "play", t);
  }
  stepEvent(t) {
    const i = this.getActiveCamera(), s = this._state.mode === "multi" || !i ? this._state.events : this._state.events.filter((a) => a.camera_id === i.camera_id), r = ms(
      s,
      this._state.isLive ? this._state.nowMs : this._state.playheadMs,
      t,
      this._state.activeFilters
    );
    r && this.selectEvent(r);
  }
  skipSeconds(t) {
    const i = Date.now(), s = this._state.isLive ? this._state.nowMs : this._state.playheadMs, r = Math.min(i, Math.max(0, s + t * 1e3));
    if (q(r, i)) {
      this.returnToLive();
      return;
    }
    const a = H(r, this._state.spanMs);
    this.setState({
      isScrubbing: !1,
      nowMs: i,
      playheadMs: r,
      viewStart: a.start,
      viewEnd: a.end
    }), this.scheduleEventFetch(), this.loadPlaybackAt(r, "play");
  }
  togglePlayPause() {
    if (this._state.isLive) {
      this.skipSeconds(-10);
      return;
    }
    this.setState({ playing: !this._state.playing });
  }
  setFilters(t) {
    this.userAdjustedFilters = !0, this.setState({ activeFilters: t });
  }
  toggleDrawer() {
    this.drawerInitialized = !0, this.setState({ drawerOpen: !this._state.drawerOpen });
  }
  setDrawerOpen(t) {
    this.drawerInitialized = !0, this.setState({ drawerOpen: t });
  }
  toggleTimelineCollapsed() {
    this.collapsedInitialized = !0, this.setState({ timelineCollapsed: !this._state.timelineCollapsed });
  }
  setTimelineCollapsed(t) {
    this.collapsedInitialized = !0, this.setState({ timelineCollapsed: t });
  }
  reportPlaybackProgress(t) {
    if (this._state.isScrubbing) return;
    if (q(t, Date.now())) {
      this.returnToLive();
      return;
    }
    const i = H(t, this._state.spanMs);
    this.setState({
      playheadMs: t,
      viewStart: i.start,
      viewEnd: i.end
    }), this.maybePrefetchNext(t);
  }
  reportChunkEnded(t) {
    const i = Date.now();
    if (q(t, i)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === t) {
      const s = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const r = H(s.start, this._state.spanMs);
      this.setState({
        playbackUrl: s.url,
        downloadUrl: s.download_url,
        chunkStartMs: s.start,
        chunkEndMs: s.end,
        playheadMs: s.start,
        viewStart: r.start,
        viewEnd: r.end,
        activeChannel: s.channel
      });
      return;
    }
    this.loadPlaybackAt(t, "play");
  }
  reportVideoError() {
    this.setState({ footageGap: !0 });
  }
}
const xe = I`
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
    overflow: visible;
    display: flex;
    flex-direction: column;
  }

  .basic-notice:first-child {
    border-top-left-radius: var(--upt-radius);
    border-top-right-radius: var(--upt-radius);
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
`;
var qs = Object.defineProperty, Xs = Object.getOwnPropertyDescriptor, at = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Xs(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && qs(t, i, r), r;
};
let ve = class extends O {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-camera-card"
    }, this.isFullscreen = !1, this.subscriberId = `upt_cam_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new wi(
      (e) => {
        const t = this.getActiveEntityId();
        _t(this, t, e, {
          tap_action: this.config.tap_action,
          hold_action: this.config.hold_action,
          double_tap_action: this.config.double_tap_action
        });
      },
      () => ({
        tap_action: this.config.tap_action,
        hold_action: this.config.hold_action,
        double_tap_action: this.config.double_tap_action
      }),
      () => this.isFullscreen
    );
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-camera-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-camera-card",
      camera: st(e),
      aspect_ratio: "16:9",
      inactive_controls: {},
      active_controls: {},
      enable_zoom: !0
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      aspect_ratio: "16:9",
      enable_zoom: !0,
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return {
      columns: 6,
      rows: 3,
      min_columns: 3,
      min_rows: 2
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession(), this.gestureHandler.destroy();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getResolvedControls() {
    return St(this.config, {
      inactive: vi,
      active: gi
    });
  }
  wantsLastEvent() {
    const { inactive: e, active: t } = this.getResolvedControls();
    return L(e, "last_event") || L(t, "last_event");
  }
  getConfiguredEntityIds() {
    var i;
    const e = [];
    if (this.config.show_live_grid) {
      for (const s of this.config.cameras ?? [])
        s && !e.includes(s) && e.push(s);
      return e.length === 0 && this.config.camera && e.push(this.config.camera), e;
    }
    const t = this.config.camera ?? ((i = this.config.cameras) == null ? void 0 : i[0]);
    return t && e.push(t), e;
  }
  needsSession() {
    var i, s;
    const e = !!((i = this.config.sync_group) != null && i.trim()), t = !!(this.config.show_live_grid && (((s = this.config.cameras) == null ? void 0 : s.length) ?? 0) > 1);
    return e || this.wantsLastEvent() || t || this.isFullscreen;
  }
  getSessionOptions() {
    var e;
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.show_live_grid && (((e = this.config.cameras) == null ? void 0 : e.length) ?? 0) > 1 ? "multi" : "single",
      playbackQuality: this.config.playback_quality ?? "auto",
      needsEvents: this.wantsLastEvent() || this.isFullscreen,
      needsDataSource: this.needsSession(),
      needsScrubTrack: this.isFullscreen
    };
  }
  handleFullscreenChange(e) {
    var i, s, r;
    this.isFullscreen = e;
    const t = !!((i = this.config.sync_group) != null && i.trim()) || this.wantsLastEvent() || !!(this.config.show_live_grid && (((s = this.config.cameras) == null ? void 0 : s.length) ?? 0) > 1);
    !e && !t && ((r = this.session) == null || r.returnToLive()), this.syncSessionAttachment();
  }
  syncSessionAttachment() {
    if (this.isConnected) {
      if (!this.needsSession()) {
        this.detachSession();
        return;
      }
      this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
        this.subscriberId,
        this.getSessionOptions(),
        () => this.requestUpdate()
      ));
    }
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  buildDirectCamera() {
    var i, s, r, a;
    const e = this.config.camera ?? ((i = this.config.cameras) == null ? void 0 : i[0]) ?? "";
    if (!e) return;
    const t = (r = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : r[e];
    return {
      camera_id: e,
      entity_id: e,
      entity_ids: [e],
      name: String(((a = t == null ? void 0 : t.attributes) == null ? void 0 : a.friendly_name) ?? e),
      model: "UniFi Protect Camera",
      is_connected: (t == null ? void 0 : t.state) !== "unavailable",
      is_recording: (t == null ? void 0 : t.state) === "recording",
      smart_detect_types: [],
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
    };
  }
  getActiveCamera() {
    return this.session ? this.session.getActiveCamera() ?? this.buildDirectCamera() : this.buildDirectCamera();
  }
  getActiveEntityId() {
    var e;
    return ((e = this.getActiveCamera()) == null ? void 0 : e.entity_id) ?? this.config.camera;
  }
  render() {
    var l, u;
    const e = (l = this.session) == null ? void 0 : l.state, t = this.getActiveCamera(), i = (u = e == null ? void 0 : e.cameras) != null && u.length ? e.cameras : t ? [t] : [], s = this.getResolvedControls(), r = rt(this.config), a = this.wantsLastEvent() || this.isFullscreen && L(r, "last_event"), n = U(this.config.tap_action), o = U(this.config.double_tap_action), c = n || U(this.config.hold_action) || o, m = a && this.session ? this.session.getLatestEvent(t == null ? void 0 : t.camera_id) : null, d = this.session ? this.session.getActiveEventThumb(this.hass) : null;
    return h`
      <ha-card class="card-shell camera-shell">
        <div
          class="camera-tap-surface ${c && !this.isFullscreen ? "clickable" : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${t}
            .cameras=${i}
            .isLive=${(e == null ? void 0 : e.isLive) ?? !0}
            .playing=${(e == null ? void 0 : e.playing) ?? !0}
            .showLiveGrid=${!!(this.config.show_live_grid && i.length > 1)}
            .playheadMs=${(e == null ? void 0 : e.playheadMs) ?? Date.now()}
            .playbackUrl=${(e == null ? void 0 : e.playbackUrl) ?? null}
            .downloadUrl=${(e == null ? void 0 : e.downloadUrl) ?? null}
            .previewThumbnailUrl=${d}
            .chunkStartMs=${(e == null ? void 0 : e.chunkStartMs) ?? 0}
            .chunkEndMs=${(e == null ? void 0 : e.chunkEndMs) ?? 0}
            .loadingChunk=${(e == null ? void 0 : e.loadingChunk) ?? !1}
            .footageGap=${(e == null ? void 0 : e.footageGap) ?? !1}
            .isScrubbing=${(e == null ? void 0 : e.isScrubbing) ?? !1}
            .seekSeq=${(e == null ? void 0 : e.seekSeq) ?? 0}
            .scrubTrackUrl=${(e == null ? void 0 : e.scrubTrackUrl) ?? null}
            .scrubTrackStartMs=${(e == null ? void 0 : e.scrubTrackStartMs) ?? 0}
            .scrubTrackEndMs=${(e == null ? void 0 : e.scrubTrackEndMs) ?? 0}
            .dataMode=${(e == null ? void 0 : e.dataMode) ?? "enhanced"}
            .activeChannel=${(e == null ? void 0 : e.activeChannel) ?? 0}
            .activeCameraId=${(t == null ? void 0 : t.camera_id) ?? ""}
            .mode=${(e == null ? void 0 : e.mode) ?? "single"}
            .events=${(e == null ? void 0 : e.events) ?? []}
            .activeFilters=${(e == null ? void 0 : e.activeFilters) ?? ["all"]}
            .activeEventId=${(e == null ? void 0 : e.activeEventId) ?? null}
            .viewStart=${(e == null ? void 0 : e.viewStart) ?? Date.now() - 18e5}
            .viewEnd=${(e == null ? void 0 : e.viewEnd) ?? Date.now() + 18e5}
            .nowMs=${(e == null ? void 0 : e.nowMs) ?? Date.now()}
            .activeZoom=${e ? e.activeZoom : "1h"}
            .inactiveControls=${s.inactive}
            .activeControls=${s.active}
            .fullscreenControls=${r}
            .enableZoom=${this.config.enable_zoom !== !1}
            .lastEvent=${m}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .hasTapAction=${n}
            .hasDoubleTapAction=${o}
            @fullscreen-change=${(p) => this.handleFullscreenChange(p.detail.fullscreen)}
            @return-to-live=${() => {
      var p;
      return (p = this.session) == null ? void 0 : p.returnToLive();
    }}
            @toggle-play-pause=${() => {
      var p;
      return (p = this.session) == null ? void 0 : p.togglePlayPause();
    }}
            @skip-seconds=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.skipSeconds(p.detail.deltaSeconds);
    }}
            @step-event=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.stepEvent(p.detail.direction);
    }}
            @zoom-change=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.zoom(p.detail.targetSpanMs);
    }}
            @select-zoom=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.zoom(R[p.detail.preset]);
    }}
            @step-zoom=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.stepZoom(p.detail.direction);
    }}
            @scrub-move=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.scrubMove(p.detail.playheadMs);
    }}
            @scrub-end=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.scrubEnd(p.detail.playheadMs);
    }}
            @seek-time=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.seekTime(p.detail.playheadMs, p.detail.cameraId);
    }}
            @select-event=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.selectEvent(p.detail.event);
    }}
            @select-camera=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.selectCamera(p.detail.cameraId);
    }}
            @playback-progress=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.reportPlaybackProgress(p.detail.playheadMs);
    }}
            @chunk-ended=${(p) => {
      var f;
      return (f = this.session) == null ? void 0 : f.reportChunkEnded(p.detail.chunkEndMs);
    }}
            @video-error=${() => {
      var p;
      return (p = this.session) == null ? void 0 : p.reportVideoError();
    }}
          ></upt-video-player>
        </div>
      </ha-card>
    `;
  }
};
ve.styles = [
  xe,
  I`
      ha-card.camera-shell {
        height: 100%;
        padding: 0;
        background: #0a0c10;
        overflow: hidden;
      }

      .camera-tap-surface {
        width: 100%;
        height: 100%;
      }

      .camera-tap-surface.clickable {
        cursor: pointer;
      }
    `
];
at([
  g({ attribute: !1 })
], ve.prototype, "hass", 2);
at([
  S()
], ve.prototype, "config", 2);
at([
  S()
], ve.prototype, "isFullscreen", 2);
ve = at([
  P("unifi-protect-camera-card")
], ve);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-camera-card") || window.customCards.push({
  type: "unifi-protect-camera-card",
  name: "UniFi Protect Camera",
  description: "Minimal blank-by-default UniFi Protect live viewer with optional badges, controls, Bubble Card-ready actions, and sync_group support.",
  preview: !0
});
var Ks = Object.defineProperty, Qs = Object.getOwnPropertyDescriptor, Ct = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Qs(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && Ks(t, i, r), r;
};
let De = class extends O {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0;
  }
  emit(e, t) {
    this.dispatchEvent(
      new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  handlePrimaryCenterClick() {
    this.isLive ? this.emit("skip-seconds", { deltaSeconds: -10 }) : this.emit("toggle-play-pause");
  }
  render() {
    return h`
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
              <path d=${b.skipPrevious}></path>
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
              <path d=${b.rewind10}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn dock-primary ${this.isLive ? "is-live" : ""}"
            @click=${this.handlePrimaryCenterClick}
            title=${this.isLive ? "Streaming Live (tap to instant-replay -10s)" : this.playing ? "Pause playback" : "Resume playback"}
            aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
          >
            ${this.isLive ? h`
                  <span class="live-dot"></span>
                  <span>LIVE</span>
                ` : h`
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.playing ? b.pause : b.play}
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
              <path d=${b.forward10}></path>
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
              <path d=${b.skipNext}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
};
De.styles = I`
    :host {
      display: block;
    }

    .controls-root {
      padding: 8px 12px;
      background: var(--upt-bg, #ffffff);
      border-radius: inherit;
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
      cursor: pointer;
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
  `;
Ct([
  g({ type: Boolean })
], De.prototype, "isLive", 2);
Ct([
  g({ type: Boolean })
], De.prototype, "playing", 2);
De = Ct([
  P("upt-controls-bar")
], De);
var Js = Object.defineProperty, er = Object.getOwnPropertyDescriptor, Tt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? er(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && Js(t, i, r), r;
};
let Fe = class extends O {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-controls-card"
    }, this.subscriberId = `upt_controls_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null;
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-controls-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:unifi-protect-controls-card"
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = { ...e }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 6
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode,
      needsEvents: !0,
      needsDataSource: !0,
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  render() {
    var t;
    const e = (t = this.session) == null ? void 0 : t.state;
    return h`
      <ha-card class="card-shell controls-shell">
        ${this.config.title ? h`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : v}
        <upt-controls-bar
          .isLive=${(e == null ? void 0 : e.isLive) ?? !0}
          .playing=${(e == null ? void 0 : e.playing) ?? !0}
          @skip-seconds=${(i) => {
      var s;
      return (s = this.session) == null ? void 0 : s.skipSeconds(i.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var i;
      return (i = this.session) == null ? void 0 : i.togglePlayPause();
    }}
          @step-event=${(i) => {
      var s;
      return (s = this.session) == null ? void 0 : s.stepEvent(i.detail.direction);
    }}
        ></upt-controls-bar>
      </ha-card>
    `;
  }
};
Fe.styles = [
  xe,
  I`
      ha-card.controls-shell {
        overflow: hidden;
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
      }
    `
];
Tt([
  g({ attribute: !1 })
], Fe.prototype, "hass", 2);
Tt([
  S()
], Fe.prototype, "config", 2);
Fe = Tt([
  P("unifi-protect-controls-card")
], Fe);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-controls-card") || window.customCards.push({
  type: "unifi-protect-controls-card",
  name: "UniFi Protect Controls",
  description: "Standalone 5-button playback transport dock synced via sync_group.",
  preview: !0
});
var tr = Object.defineProperty, ir = Object.getOwnPropertyDescriptor, F = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ir(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && tr(t, i, r), r;
};
let D = class extends O {
  constructor() {
    super(...arguments), this.visible = !0, this.listExpanded = !1, this.events = [], this.cameras = [], this.showCameraName = !1, this.activeEventId = null, this.standalone = !1, this.showHeader = !0, this.headerTitle = "Detections", this.maxHeightPx = 320, this.maxEvents = 0, this.canScrollLeft = !1, this.canScrollRight = !1, this.isDraggingStrip = !1, this.stripPointerId = null, this.stripDragStartX = 0, this.stripDragStartScrollLeft = 0, this.stripDidDrag = !1, this.suppressNextClick = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver(() => {
      this.updateStripScrollButtons();
    });
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this.resizeObserver) == null || e.disconnect(), this.observedStripEl = void 0;
  }
  updated() {
    const e = this.filmstripEl;
    e !== this.observedStripEl && (this.observedStripEl && this.resizeObserver && this.resizeObserver.unobserve(this.observedStripEl), this.observedStripEl = e, e && this.resizeObserver && this.resizeObserver.observe(e)), this.updateStripScrollButtons();
  }
  updateStripScrollButtons() {
    const e = this.filmstripEl;
    if (!e) {
      this.canScrollLeft = !1, this.canScrollRight = !1;
      return;
    }
    const t = Math.max(0, e.scrollWidth - e.clientWidth), i = e.scrollLeft > 2, s = t > 2 && e.scrollLeft < t - 2;
    i !== this.canScrollLeft && (this.canScrollLeft = i), s !== this.canScrollRight && (this.canScrollRight = s);
  }
  scrollStripBy(e) {
    const t = this.filmstripEl;
    if (!t) return;
    const i = Math.max(180, Math.round(t.clientWidth * 0.75));
    t.scrollBy({ left: e * i, behavior: "smooth" });
  }
  handleStripWheel(e) {
    const t = this.filmstripEl;
    !t || t.scrollWidth <= t.clientWidth + 1 || Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0 && (e.preventDefault(), t.scrollLeft += e.deltaY, this.updateStripScrollButtons());
  }
  handleStripPointerDown(e) {
    e.pointerType !== "mouse" || e.button !== 0 || !this.filmstripEl || this.filmstripEl.scrollWidth <= this.filmstripEl.clientWidth + 1 || (this.stripPointerId = e.pointerId, this.stripDragStartX = e.clientX, this.stripDragStartScrollLeft = this.filmstripEl.scrollLeft, this.stripDidDrag = !1, this.suppressNextClick = !1);
  }
  handleStripPointerMove(e) {
    if (e.pointerType !== "mouse" || this.stripPointerId !== e.pointerId || !this.filmstripEl)
      return;
    if (e.buttons === 0) {
      this.endStripDrag(e);
      return;
    }
    const t = e.clientX - this.stripDragStartX;
    if (!this.stripDidDrag && Math.abs(t) > 5) {
      this.stripDidDrag = !0, this.isDraggingStrip = !0;
      try {
        this.filmstripEl.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    this.stripDidDrag && (this.filmstripEl.scrollLeft = this.stripDragStartScrollLeft - t, this.updateStripScrollButtons());
  }
  endStripDrag(e) {
    var t;
    if (this.stripPointerId === e.pointerId) {
      try {
        (t = this.filmstripEl) != null && t.hasPointerCapture(e.pointerId) && this.filmstripEl.releasePointerCapture(e.pointerId);
      } catch {
      }
      this.stripDidDrag && (this.suppressNextClick = !0), this.stripPointerId = null, this.stripDidDrag = !1, this.isDraggingStrip = !1;
    }
  }
  handleStripLostPointerCapture(e) {
    e.target === e.currentTarget && this.endStripDrag(e);
  }
  handleStripCardClick(e) {
    if (this.suppressNextClick) {
      this.suppressNextClick = !1;
      return;
    }
    this.emitSelect(e);
  }
  emitSelect(e) {
    this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: e },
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
  formatShortClock(e) {
    return new Date(e).toLocaleTimeString(void 0, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1
    });
  }
  getDisplayTypes(e) {
    return "merged_types" in e && e.merged_types.length > 0 ? e.merged_types : be(e);
  }
  isEventActive(e) {
    return this.activeEventId ? e.id === this.activeEventId ? !0 : "member_event_ids" in e && e.member_event_ids.includes(this.activeEventId) : !1;
  }
  renderStripChips(e) {
    const t = e.length <= 2 ? e : e.slice(0, 1), i = e.length - t.length, s = e.map((r) => {
      var a;
      return ((a = z[r]) == null ? void 0 : a.label) ?? r;
    }).join(", ");
    return h`
      <div class="strip-tags-stack" title=${s}>
        ${t.map((r) => {
      const a = z[r] ?? z.motion;
      return h`
            <span class="strip-tag" style="background:${a.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${a.iconPath}></path>
              </svg>
              <span>${a.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? h`<span class="strip-tag overflow">+${i}</span>` : v}
      </div>
    `;
  }
  renderListChips(e) {
    const t = e.length <= 3 ? e : e.slice(0, 2), i = e.length - t.length, s = e.map((r) => {
      var a;
      return ((a = z[r]) == null ? void 0 : a.label) ?? r;
    }).join(", ");
    return h`
      <div class="list-chips" title=${s}>
        ${t.map((r) => {
      const a = z[r] ?? z.motion;
      return h`
            <span class="list-chip" style="background:${a.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${a.iconPath}></path>
              </svg>
              <span>${a.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? h`<span class="list-chip overflow">+${i}</span>` : v}
      </div>
    `;
  }
  render() {
    if (!this.visible) return v;
    const e = new Map(this.cameras.map((r) => [r.camera_id, r.name])), t = [...this.events].reverse(), i = this.maxEvents > 0 ? t.slice(0, this.maxEvents) : t, s = this.maxHeightPx > 0 ? `max-height: ${this.maxHeightPx}px;` : "max-height: none;";
    return h`
      <div class="detections-section ${this.standalone ? "standalone" : ""}">
        ${this.showHeader ? h`
              <div class="section-header">
                <div class="header-title">
                  <span>${this.headerTitle}</span>
                  <span class="count-badge">${i.length}</span>
                </div>

                <button
                  type="button"
                  class="mode-toggle-btn"
                  @click=${this.emitToggleMode}
                  aria-label=${this.listExpanded ? "Switch to filmstrip view" : "Switch to list view"}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.listExpanded ? b.viewCarousel : b.formatList}
                    ></path>
                  </svg>
                  <span>${this.listExpanded ? "Strip" : "List"}</span>
                </button>
              </div>
            ` : v}

        ${i.length === 0 ? h`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? h`
                <div class="list-drawer" style=${s}>
                  ${i.map((r) => {
      const a = this.getDisplayTypes(r), n = a[0] ?? K(r), o = z[n] ?? z.motion, c = a.map((l) => {
        var u;
        return ((u = z[l]) == null ? void 0 : u.label) ?? l;
      }).join(", "), m = e.get(r.camera_id) ?? r.camera_id, d = this.isEventActive(r);
      return h`
                      <button
                        type="button"
                        class="event-row ${d ? "active" : ""}"
                        @click=${() => this.emitSelect(r)}
                      >
                        ${r.thumbnail_url ? h`
                              <img
                                class="thumb"
                                src=${r.thumbnail_url}
                                alt=${c}
                                loading="lazy"
                                @error=${(l) => {
        l.target.style.display = "none";
      }}
                              />
                            ` : h`
                              <div
                                class="thumb-placeholder"
                                style="background:${o.color}"
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${o.iconPath}></path>
                                </svg>
                              </div>
                            `}

                        <div class="meta">
                          ${this.renderListChips(a)}
                          <div class="sub-line">
                            ${$i(r.start)} •
                            ${mt(r.end - r.start)}${this.showCameraName ? ` • ${m}` : ""}
                          </div>
                        </div>

                        ${r.score !== null ? h`<span class="score">${r.score}%</span>` : v}
                      </button>
                    `;
    })}
                </div>
              ` : h`
                <div class="filmstrip-wrap">
                  ${this.canScrollLeft ? h`
                        <button
                          type="button"
                          class="strip-nav-btn prev"
                          aria-label="Scroll detections left"
                          @click=${() => this.scrollStripBy(-1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${b.chevronLeft}></path>
                          </svg>
                        </button>
                      ` : v}

                  <div
                    class="filmstrip ${this.isDraggingStrip ? "dragging" : ""}"
                    role="list"
                    aria-label="Recent detections"
                    @scroll=${this.updateStripScrollButtons}
                    @wheel=${this.handleStripWheel}
                    @pointerdown=${this.handleStripPointerDown}
                    @pointermove=${this.handleStripPointerMove}
                    @pointerup=${this.endStripDrag}
                    @pointercancel=${this.endStripDrag}
                    @lostpointercapture=${this.handleStripLostPointerCapture}
                  >
                    ${i.map((r) => {
      const a = this.getDisplayTypes(r), n = a[0] ?? K(r), o = z[n] ?? z.motion, c = e.get(r.camera_id) ?? r.camera_id, m = this.isEventActive(r);
      return h`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${m ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(r)}
                        >
                          <div class="strip-media">
                            ${r.thumbnail_url ? h`
                                  <img
                                    src=${r.thumbnail_url}
                                    alt=${o.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(d) => {
        d.target.style.display = "none";
      }}
                                  />
                                ` : h`
                                  <div
                                    class="strip-fallback"
                                    style="background:${o.color}"
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path d=${o.iconPath}></path>
                                    </svg>
                                  </div>
                                `}
                            ${this.renderStripChips(a)}
                          </div>

                          <div class="strip-info">
                            <div class="strip-time-row">
                              <span class="strip-time"
                                >${this.formatShortClock(r.start)}</span
                              >
                              <span class="strip-dur"
                                >${mt(r.end - r.start)}</span
                              >
                            </div>
                            ${this.showCameraName ? h`<div class="strip-cam">${c}</div>` : v}
                          </div>
                        </button>
                      `;
    })}
                  </div>

                  ${this.canScrollRight ? h`
                        <button
                          type="button"
                          class="strip-nav-btn next"
                          aria-label="Scroll detections right"
                          @click=${() => this.scrollStripBy(1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${b.chevronRight}></path>
                          </svg>
                        </button>
                      ` : v}
                </div>
              `}
      </div>
    `;
  }
};
D.styles = I`
    :host {
      display: block;
    }

    button {
      font-family: inherit;
      color: var(--upt-text, inherit);
      cursor: pointer;
    }

    .detections-section {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-bg, #ffffff);
      display: flex;
      flex-direction: column;
    }

    .detections-section.standalone {
      border-top: none;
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

    /* Horizontal swipeable / scrollable filmstrip */
    .filmstrip-wrap {
      position: relative;
      width: 100%;
    }

    .filmstrip {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 4px 12px 12px;
      scroll-padding-inline: 12px;
      box-sizing: border-box;
      scroll-snap-type: x proximity;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      user-select: none;
    }

    .filmstrip::-webkit-scrollbar {
      display: none;
    }

    @media (pointer: fine) {
      .filmstrip {
        cursor: grab;
        scrollbar-width: thin;
        scrollbar-color: rgba(127, 127, 127, 0.35) transparent;
        padding-bottom: 10px;
      }

      .filmstrip::-webkit-scrollbar {
        display: block;
        height: 6px;
      }

      .filmstrip::-webkit-scrollbar-track {
        background: transparent;
        margin: 0 12px;
      }

      .filmstrip::-webkit-scrollbar-thumb {
        background: rgba(127, 127, 127, 0.32);
        border-radius: 999px;
      }

      .filmstrip::-webkit-scrollbar-thumb:hover {
        background: rgba(127, 127, 127, 0.52);
      }
    }

    .filmstrip.dragging {
      cursor: grabbing;
      scroll-snap-type: none;
    }

    .strip-nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-56%);
      z-index: 3;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      background: color-mix(in srgb, var(--upt-bg, #1c1c1c) 90%, transparent);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--upt-text, inherit);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0;
      opacity: 0.92;
      transition: opacity 0.15s ease, background 0.15s ease, transform 0.12s ease;
    }

    @media (hover: hover) and (pointer: fine) {
      .strip-nav-btn {
        display: inline-flex;
      }
    }

    .strip-nav-btn:hover {
      opacity: 1;
      background: var(--upt-bg, #1c1c1c);
      transform: translateY(-56%) scale(1.06);
    }

    .strip-nav-btn.prev {
      left: 6px;
    }

    .strip-nav-btn.next {
      right: 6px;
    }

    .strip-nav-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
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
      pointer-events: none;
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

    .strip-tags-stack {
      position: absolute;
      top: 6px;
      left: 6px;
      right: 6px;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 4px;
      pointer-events: none;
    }

    .strip-tag {
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
      line-height: 1.3;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      box-sizing: border-box;
    }

    .strip-tag.overflow {
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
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
      gap: 4px;
    }

    .list-chips {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }

    .list-chip {
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.3;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .list-chip.overflow {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.24));
      color: var(--upt-text, inherit);
    }

    .list-chip svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
      flex-shrink: 0;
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
F([
  g({ type: Boolean })
], D.prototype, "visible", 2);
F([
  g({ type: Boolean })
], D.prototype, "listExpanded", 2);
F([
  g({ attribute: !1 })
], D.prototype, "events", 2);
F([
  g({ attribute: !1 })
], D.prototype, "cameras", 2);
F([
  g({ type: Boolean })
], D.prototype, "showCameraName", 2);
F([
  g({ type: String })
], D.prototype, "activeEventId", 2);
F([
  g({ type: Boolean })
], D.prototype, "standalone", 2);
F([
  g({ type: Boolean })
], D.prototype, "showHeader", 2);
F([
  g({ type: String })
], D.prototype, "headerTitle", 2);
F([
  g({ type: Number })
], D.prototype, "maxHeightPx", 2);
F([
  g({ type: Number })
], D.prototype, "maxEvents", 2);
F([
  S()
], D.prototype, "canScrollLeft", 2);
F([
  S()
], D.prototype, "canScrollRight", 2);
F([
  S()
], D.prototype, "isDraggingStrip", 2);
F([
  ae(".filmstrip")
], D.prototype, "filmstripEl", 2);
D = F([
  P("upt-event-drawer")
], D);
var sr = Object.defineProperty, rr = Object.getOwnPropertyDescriptor, Et = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? rr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && sr(t, i, r), r;
};
let Le = class extends O {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-events-card"
    }, this.subscriberId = `upt_events_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null;
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-events-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-events-card",
      camera: st(e),
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      max_height: 360,
      max_events: 0
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      max_height: 360,
      max_events: 0,
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    return 5;
  }
  getGridOptions() {
    return {
      columns: 6,
      rows: "auto",
      min_columns: 4
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom ?? "6h",
      drawerOpen: this.config.detections_view === "list",
      needsEvents: !0,
      needsDataSource: !0,
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  handleSelectEvent(e) {
    var t, i, s;
    if ((t = this.session) == null || t.selectEvent(e), U(this.config.tap_action)) {
      const r = e.entity_id ?? ((s = (i = this.session) == null ? void 0 : i.getActiveCamera()) == null ? void 0 : s.entity_id) ?? this.config.camera;
      _t(this, r ?? void 0, "tap", {
        tap_action: this.config.tap_action
      });
    }
  }
  render() {
    var s, r;
    const e = (s = this.session) == null ? void 0 : s.state, t = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [], i = (this.config.mode ?? (e == null ? void 0 : e.mode) ?? "single") === "multi" || (((r = e == null ? void 0 : e.cameras) == null ? void 0 : r.length) ?? 0) > 1;
    return h`
      <ha-card class="card-shell events-shell">
        ${this.config.title ? h`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : v}
        <upt-event-drawer
          .visible=${!0}
          .standalone=${!0}
          .showHeader=${!0}
          .headerTitle=${"Detections"}
          .listExpanded=${(e == null ? void 0 : e.drawerOpen) ?? this.config.detections_view === "list"}
          .maxHeightPx=${this.config.max_height ?? 360}
          .maxEvents=${this.config.max_events ?? 0}
          .events=${t}
          .cameras=${(e == null ? void 0 : e.cameras) ?? []}
          .showCameraName=${i}
          .activeEventId=${(e == null ? void 0 : e.activeEventId) ?? null}
          @select-event=${(a) => this.handleSelectEvent(a.detail.event)}
          @toggle-drawer=${() => {
      var a;
      return (a = this.session) == null ? void 0 : a.toggleDrawer();
    }}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
};
Le.styles = [
  xe,
  I`
      ha-card.events-shell {
        overflow: hidden;
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
      }
    `
];
Et([
  g({ attribute: !1 })
], Le.prototype, "hass", 2);
Et([
  S()
], Le.prototype, "config", 2);
Le = Et([
  P("unifi-protect-events-card")
], Le);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-events-card") || window.customCards.push({
  type: "unifi-protect-events-card",
  name: "UniFi Protect Events",
  description: "Standalone Recent Detections filmstrip and list with overlapping event grouping, tap actions, and sync_group support.",
  preview: !0
});
var ar = Object.defineProperty, nr = Object.getOwnPropertyDescriptor, Pt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? nr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && ar(t, i, r), r;
};
let Ie = class extends O {
  constructor() {
    super(...arguments), this.visibleFilters = me, this.activeFilters = ["all"];
  }
  emit(e, t) {
    this.dispatchEvent(
      new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  toggleFilter(e) {
    if (e === "all") {
      this.emit("filters-change", { filters: ["all"] });
      return;
    }
    const t = new Set(this.activeFilters.filter((s) => s !== "all"));
    t.has(e) ? t.delete(e) : t.add(e);
    const i = t.size === 0 ? ["all"] : Array.from(t);
    this.emit("filters-change", { filters: i });
  }
  handleFilterWheel(e) {
    const t = e.currentTarget;
    !t || t.scrollWidth <= t.clientWidth + 1 || Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0 && (e.preventDefault(), t.scrollLeft += e.deltaY);
  }
  render() {
    const e = this.activeFilters.length === 0 || this.activeFilters.includes("all"), t = this.visibleFilters && this.visibleFilters.length > 0 ? this.visibleFilters : me;
    return h`
      <div class="filters-root">
        <div
          class="filter-strip"
          role="group"
          aria-label="Detection filters"
          @wheel=${this.handleFilterWheel}
        >
          <button
            type="button"
            class="chip ${e ? "all-active" : ""}"
            aria-pressed=${String(e)}
            @click=${() => this.toggleFilter("all")}
          >
            All
          </button>
          ${t.map((i) => {
      const s = z[i], r = !e && this.activeFilters.includes(i);
      return h`
              <button
                type="button"
                class="chip ${r ? "active" : ""}"
                style="--chip-color: ${s.color}"
                aria-pressed=${String(r)}
                @click=${() => this.toggleFilter(i)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${s.iconPath}></path>
                </svg>
                <span>${s.label}</span>
              </button>
            `;
    })}
        </div>
      </div>
    `;
  }
};
Ie.styles = I`
    :host {
      display: block;
    }

    .filters-root {
      padding: 8px 12px;
      background: var(--upt-bg, #ffffff);
    }

    .filter-strip {
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: 8px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }

    .filter-strip::-webkit-scrollbar {
      display: none;
    }

    .chip {
      min-height: 36px;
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
      cursor: pointer;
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
Pt([
  g({ attribute: !1 })
], Ie.prototype, "visibleFilters", 2);
Pt([
  g({ attribute: !1 })
], Ie.prototype, "activeFilters", 2);
Ie = Pt([
  P("upt-filter-bar")
], Ie);
var or = Object.defineProperty, lr = Object.getOwnPropertyDescriptor, At = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? lr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && or(t, i, r), r;
};
let He = class extends O {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-filters-card"
    }, this.subscriberId = `upt_filters_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null;
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-filters-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:unifi-protect-filters-card"
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = { ...e }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 4
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: [],
      defaultFilters: this.config.default_filters,
      needsEvents: !1,
      needsDataSource: !1,
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  render() {
    var i;
    const e = (i = this.session) == null ? void 0 : i.state, t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : me;
    return h`
      <ha-card class="card-shell filters-shell">
        ${this.config.title ? h`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : v}
        <upt-filter-bar
          .visibleFilters=${t}
          .activeFilters=${(e == null ? void 0 : e.activeFilters) ?? ["all"]}
          @filters-change=${(s) => {
      var r;
      return (r = this.session) == null ? void 0 : r.setFilters(s.detail.filters);
    }}
        ></upt-filter-bar>
      </ha-card>
    `;
  }
};
He.styles = [
  xe,
  I`
      ha-card.filters-shell {
        overflow: hidden;
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
      }
    `
];
At([
  g({ attribute: !1 })
], He.prototype, "hass", 2);
At([
  S()
], He.prototype, "config", 2);
He = At([
  P("unifi-protect-filters-card")
], He);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-filters-card") || window.customCards.push({
  type: "unifi-protect-filters-card",
  name: "UniFi Protect Filters",
  description: "Standalone detection filter chip strip synced via sync_group to filter Timeline Scrubber and Events cards together.",
  preview: !0
});
var cr = Object.defineProperty, dr = Object.getOwnPropertyDescriptor, C = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? dr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && cr(t, i, r), r;
};
let M = class extends O {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.collapsed = !1, this.compact = !1, this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.isActivelyDragging = !1, this.activePointers = /* @__PURE__ */ new Map(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartX = 0, this.dragStartTime = 0, this.dragStartEventId = null, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0, this.doubleTapStartY = 0, this.doubleTapStartSpan = 0, this.lastTapTime = 0, this.lastTapX = 0, this.lastTapY = 0, this.eventLookup = /* @__PURE__ */ new Map(), this.boundWindowPointerDown = (e) => {
      if (!this.zoomMenuOpen) return;
      (typeof e.composedPath == "function" ? e.composedPath() : []).some(
        (s) => {
          var r;
          return s instanceof HTMLElement && ((r = s.classList) == null ? void 0 : r.contains("zoom-dropdown-wrap"));
        }
      ) || (this.zoomMenuOpen = !1);
    }, this.boundWindowKeyDown = (e) => {
      e.key === "Escape" && (this.zoomMenuOpen || this.jumpSheetOpen) && (this.zoomMenuOpen = !1, this.jumpSheetOpen = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("pointerdown", this.boundWindowPointerDown), window.addEventListener("keydown", this.boundWindowKeyDown), this.resizeObserver = new ResizeObserver((e) => {
      for (const t of e)
        t.contentRect.width > 0 && (this.canvasWidth = t.contentRect.width);
    });
  }
  updated() {
    this.syncResizeObserver();
  }
  syncResizeObserver() {
    const e = this.lanesEl;
    e !== this.observedEl && (this.observedEl && this.resizeObserver && this.resizeObserver.unobserve(this.observedEl), this.observedEl = e, e && this.resizeObserver && (this.resizeObserver.observe(e), e.clientWidth > 0 && (this.canvasWidth = e.clientWidth)));
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), window.removeEventListener("pointerdown", this.boundWindowPointerDown), window.removeEventListener("keydown", this.boundWindowKeyDown), (e = this.resizeObserver) == null || e.disconnect(), this.observedEl = void 0, this.resetGestureState();
  }
  emit(e, t) {
    this.dispatchEvent(
      new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 })
    );
  }
  resetGestureState() {
    this.activePointers.clear(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartEventId = null, this.dragStartCameraId = void 0, this.didMove = !1, this.isActivelyDragging = !1;
  }
  releaseCaptureSafe(e) {
    var t;
    try {
      (t = this.lanesEl) != null && t.hasPointerCapture(e) && this.lanesEl.releasePointerCapture(e);
    } catch {
    }
  }
  getDisplayedCameras() {
    if (!this.compact && this.mode === "multi" && this.cameras.length > 0)
      return this.cameras;
    const e = this.cameras.find((t) => t.camera_id === this.activeCameraId) ?? this.cameras[0];
    return e ? [e] : [];
  }
  handleWheel(e) {
    e.preventDefault();
    const t = this.viewEnd - this.viewStart, i = e.deltaY > 0 ? 1.25 : 0.8, s = Math.max(
      ce,
      Math.min(Ee, t * i)
    );
    this.emit("zoom-change", { targetSpanMs: s, anchorRatio: 0.5 });
  }
  handlePointerDown(e) {
    var n;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.pointerType === "mouse" && this.activePointers.clear();
    try {
      (n = this.lanesEl) == null || n.setPointerCapture(e.pointerId);
    } catch {
    }
    if (this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.activePointers.size >= 2) {
      const o = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.max(
        12,
        Math.hypot(o[1].x - o[0].x, o[1].y - o[0].y)
      ), this.pinchStartSpan = this.viewEnd - this.viewStart, this.gestureMode = "pinch", this.dragPointerId = null, this.dragStartEventId = null, this.didMove = !0, this.lastTapTime = 0, this.isActivelyDragging = !1, this.hoveredEvent = null;
      return;
    }
    const t = e.target, i = t == null ? void 0 : t.closest(".lane"), s = t == null ? void 0 : t.closest(".event-bar");
    this.dragStartCameraId = (i == null ? void 0 : i.dataset.cameraId) || void 0, this.dragStartEventId = (s == null ? void 0 : s.dataset.eventId) || null;
    const r = Date.now(), a = !this.dragStartEventId && r - this.lastTapTime < 340 && Math.hypot(e.clientX - this.lastTapX, e.clientY - this.lastTapY) < 44;
    if (this.dragPointerId = e.pointerId, this.didMove = !1, this.hoveredEvent = null, a) {
      this.gestureMode = "double-tap-zoom", this.doubleTapStartY = e.clientY, this.doubleTapStartSpan = this.viewEnd - this.viewStart, this.isActivelyDragging = !0;
      return;
    }
    this.gestureMode = "scrub", this.dragStartX = e.clientX, this.dragStartTime = this.isLive ? this.nowMs : this.playheadMs, this.isActivelyDragging = !0;
  }
  handlePointerMove(e) {
    if (e.pointerType === "mouse" && e.buttons === 0 && this.gestureMode !== "none") {
      this.handlePointerCancel(e);
      return;
    }
    if (this.activePointers.has(e.pointerId) && this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.gestureMode === "pinch") {
      if (this.activePointers.size >= 2 && this.pinchStartDist >= 12) {
        const n = Array.from(this.activePointers.values()), o = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), c = this.pinchStartDist / Math.max(12, o), m = Math.max(
          ce,
          Math.min(Ee, this.pinchStartSpan * c)
        );
        this.emit("zoom-change", { targetSpanMs: m, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const n = e.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const o = Math.pow(2, -n / 90), c = Math.max(
        ce,
        Math.min(Ee, this.doubleTapStartSpan * o)
      );
      this.emit("zoom-change", { targetSpanMs: c, anchorRatio: 0.5 });
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId || !this.lanesEl)
      return;
    const t = e.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const i = Math.max(100, this.lanesEl.clientWidth), s = this.viewEnd - this.viewStart, r = -(t / i) * s, a = Math.min(
      this.nowMs,
      Math.max(0, this.dragStartTime + r)
    );
    this.emit("scrub-move", {
      playheadMs: Math.round(a),
      panDeltaMs: r
    });
  }
  handlePointerUp(e) {
    if (this.releaseCaptureSafe(e.pointerId), this.activePointers.delete(e.pointerId), this.gestureMode === "pinch") {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const o = this.didMove;
      if (this.lastTapTime = 0, this.resetGestureState(), !o) {
        const c = this.viewEnd - this.viewStart, m = Math.max(ce, c * 0.5);
        this.emit("zoom-change", { targetSpanMs: m, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId) {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    const t = this.didMove, i = this.dragStartEventId, s = this.dragStartCameraId;
    if (this.resetGestureState(), t) {
      this.lastTapTime = 0, this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }
    if (this.lastTapTime = Date.now(), this.lastTapX = e.clientX, this.lastTapY = e.clientY, i) {
      const o = this.eventLookup.get(i);
      if (o) {
        this.emit("select-event", { event: o });
        return;
      }
    }
    if (!this.lanesEl) return;
    const r = this.lanesEl.getBoundingClientRect(), a = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), n = Math.min(
      this.nowMs,
      Math.max(0, Ps(a, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: n, cameraId: s });
  }
  handlePointerCancel(e) {
    this.releaseCaptureSafe(e.pointerId), this.activePointers.delete(e.pointerId);
    const t = this.gestureMode === "scrub" && e.pointerId === this.dragPointerId && this.didMove;
    (this.activePointers.size === 0 || e.pointerId === this.dragPointerId) && this.resetGestureState(), t && this.emit("scrub-end", { playheadMs: this.playheadMs });
  }
  handleLostPointerCapture(e) {
    e.target === e.currentTarget && this.handlePointerCancel(e);
  }
  handleEventHover(e, t) {
    "ontouchstart" in window && t !== null || this.isActivelyDragging && t !== null || (this.hoveredEvent = t, this.hoverThumbFailed = !1, this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, e.clientX - 115)), this.hoverY = Math.max(12, e.clientY - 190));
  }
  handleDateOrTimeChange() {
    const e = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), i = Fs(
      (e == null ? void 0 : e.value) ?? "",
      (t == null ? void 0 : t.value) ?? "12:00"
    );
    i !== null && this.emit("jump-to-time", { timeMs: Math.min(this.nowMs, i) });
  }
  shiftFocus(e) {
    const t = this.isLive ? this.nowMs : this.playheadMs, i = Math.min(this.nowMs, Math.max(0, t + e));
    this.emit("jump-to-time", { timeMs: i });
  }
  handleToggleCollapse() {
    this.collapsed || (this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.hoveredEvent = null), this.emit("toggle-collapse");
  }
  render() {
    const e = this.getDisplayedCameras(), t = As(this.viewStart, this.viewEnd, this.canvasWidth), i = xt(this.events, this.activeFilters), s = _i(this.nowMs, this.viewStart, this.viewEnd), r = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const l of i)
      this.eventLookup.set(l.id, l);
    const a = !this.compact && this.collapsed, n = this.compact ? 44 : e.length > 1 ? Math.max(54, Math.floor(this.heightPx / e.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), o = Math.max(0, Math.min(100, s * 100)), c = Os(r), m = Ds(r), d = this.activeZoom ?? Ls(this.viewEnd - this.viewStart);
    return h`
      <div
        class="scrubber-section ${a ? "collapsed" : ""} ${this.compact ? "compact" : ""}"
      >
        <div class="scrubber-header">
          <div class="header-left">
            ${this.compact ? h`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-label="Zoom out timeline"
                    title="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${b.zoomOut}></path>
                    </svg>
                  </button>
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-label="Zoom in timeline"
                    title="Zoom in"
                    @click=${() => this.emit("step-zoom", { direction: "in" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${b.zoomIn}></path>
                    </svg>
                  </button>
                ` : a ? v : h`
                    <div class="zoom-dropdown-wrap">
                      <button
                        type="button"
                        class="header-pill-btn ${this.zoomMenuOpen ? "active" : ""}"
                        aria-haspopup="listbox"
                        aria-expanded=${String(this.zoomMenuOpen)}
                        aria-label="Timeline zoom range"
                        @click=${() => {
      this.zoomMenuOpen = !this.zoomMenuOpen, this.zoomMenuOpen && (this.jumpSheetOpen = !1);
    }}
                      >
                        <span>${d}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d=${b.chevronDown}></path>
                        </svg>
                      </button>
                      ${this.zoomMenuOpen ? h`
                            <div
                              class="zoom-popover"
                              role="listbox"
                              aria-label="Timeline zoom range"
                            >
                              ${ee.map((l) => {
      const u = this.activeZoom === l;
      return h`
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected=${String(u)}
                                    class="zoom-option ${u ? "active" : ""}"
                                    @click=${() => {
        this.emit("select-zoom", { preset: l }), this.zoomMenuOpen = !1;
      }}
                                  >
                                    <span>${l}</span>
                                    ${u ? h`
                                          <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d=${b.check}></path>
                                          </svg>
                                        ` : v}
                                  </button>
                                `;
    })}
                            </div>
                          ` : v}
                    </div>
                  `}
          </div>

          ${a ? h`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${Ke(r)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${Xt(r, this.nowMs)}
                </button>
              ` : h`
                <div class="timestamp-pill" title=${Ke(r)}>
                  ${Xt(r, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${this.isLive ? v : h`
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
            ${!this.compact && !a ? h`
                  <button
                    type="button"
                    class="header-pill-btn icon-only ${this.jumpSheetOpen ? "active" : ""}"
                    aria-expanded=${String(this.jumpSheetOpen)}
                    aria-label="Jump to date and time"
                    title="Jump to date & time"
                    @click=${() => {
      this.jumpSheetOpen = !this.jumpSheetOpen, this.jumpSheetOpen && (this.zoomMenuOpen = !1);
    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${b.calendarClock}></path>
                    </svg>
                  </button>
                ` : v}
            ${this.compact ? v : h`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-expanded=${String(!a)}
                    aria-label=${a ? "Expand scrub bar" : "Collapse scrub bar"}
                    title=${a ? "Expand scrub bar" : "Collapse scrub bar"}
                    @click=${this.handleToggleCollapse}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d=${a ? b.chevronDown : b.chevronUp}
                      ></path>
                    </svg>
                  </button>
                `}
          </div>
        </div>

        ${!this.compact && !a && this.jumpSheetOpen ? h`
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
                    .value=${c}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Date picker"
                  />
                  <input
                    id="upt-jump-time"
                    class="sheet-input"
                    type="time"
                    .value=${m}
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
                      <path d=${b.chevronLeft}></path>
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
                      <path d=${b.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : v}

        ${a ? v : h`
              <div class="timeline-well">
                <div class="axis-row">
                  ${t.map(
      (l) => h`
                      <div
                        class="tick ${l.major ? "major" : ""}"
                        style="left: ${(l.ratio * 100).toFixed(4)}%"
                      >
                        ${l.label ? h`<span class="tick-label">${l.label}</span>` : v}
                      </div>
                    `
    )}
                </div>

                <div
                  class="lanes-area ${this.isActivelyDragging ? "dragging" : ""}"
                  style="max-height: ${Math.max(120, this.heightPx)}px"
                  @wheel=${this.handleWheel}
                  @pointerdown=${this.handlePointerDown}
                  @pointermove=${this.handlePointerMove}
                  @pointerup=${this.handlePointerUp}
                  @pointercancel=${this.handlePointerCancel}
                  @lostpointercapture=${this.handleLostPointerCapture}
                >
                  ${e.map((l) => {
      const u = i.filter(
        (_) => _.camera_id === l.camera_id || _.entity_id === l.entity_id
      ), p = ds(
        u,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), f = e.length > 1, y = p.length > 4;
      return h`
                      <div
                        class="lane ${f ? "has-badge" : ""} ${l.camera_id === this.activeCameraId && e.length > 1 ? "focused" : ""}"
                        data-camera-id=${l.camera_id}
                        style="min-height: ${n}px"
                      >
                        ${f ? h`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${l.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${l.name}</span>
                              </div>
                            ` : v}

                        ${this.dataMode === "enhanced" && l.is_recording ? h`<div
                              class="recording-bar"
                              style="width: ${o.toFixed(2)}%"
                            ></div>` : v}

                        <div class="track-stack">
                          ${p.map((_) => {
        const E = z[_.type] ?? z.motion, T = _.hasIcons ? y ? 14 : 16 : y ? 5 : 7;
        return h`
                              <div
                                class="detection-track"
                                style="height: ${T}px"
                                data-track-type=${_.type}
                              >
                                ${_.segments.map(($) => {
          const k = $.event.id === this.activeEventId;
          return h`
                                    <div
                                      class="event-bar ${k ? "active" : ""}"
                                      data-event-id=${$.event.id}
                                      style="left: ${$.leftPct.toFixed(
            3
          )}%; width: max(3px, ${$.widthPct.toFixed(
            3
          )}%); background: ${E.color}; --bar-color: ${E.color};"
                                      @mousemove=${(A) => this.handleEventHover(A, $.event)}
                                      @mouseleave=${(A) => this.handleEventHover(A, null)}
                                    >
                                      ${$.showIcon ? h`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${E.iconPath}></path>
                                            </svg>
                                          ` : v}
                                    </div>
                                  `;
        })}
                              </div>
                            `;
      })}
                        </div>
                      </div>
                    `;
    })}

                  ${o < 100 ? h`<div
                        class="future-shade"
                        style="left: ${o.toFixed(3)}%"
                      ></div>` : v}

                  ${s >= 0 && s <= 1 ? h`<div
                        class="now-marker"
                        style="left: ${(s * 100).toFixed(3)}%"
                      ></div>` : v}
                </div>

                <div class="center-needle">
                  <div class="center-needle-cap"></div>
                </div>
              </div>
            `}
      </div>

      ${!this.collapsed && this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : v}
    `;
  }
  renderHoverTooltip(e) {
    const t = be(e);
    return h`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${e.thumbnail_url && !this.hoverThumbFailed ? h`
              <img
                src=${e.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : v}
        <div class="tooltip-body">
          <strong>${Ke(e.start)}</strong>
          <span>Duration: ${mt(e.end - e.start)}</span>
          <div class="tooltip-badges">
            ${t.map((i) => {
      const s = z[i] ?? z.motion;
      return h`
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
M.styles = I`
    :host {
      display: block;
      position: relative;
      user-select: none;
    }

    .scrubber-section {
      padding: 8px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
      border-radius: var(--upt-scrubber-radius, 0);
    }

    .scrubber-section.collapsed {
      padding: 8px 12px;
      gap: 0;
    }

    .scrubber-section.compact {
      padding: 0;
      gap: 6px;
      background: transparent;
      color: #f8fafc;
    }

    .scrubber-section.compact .header-pill-btn {
      height: 30px;
      min-height: 30px;
      min-width: 30px;
      padding: 0 8px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f8fafc;
      font-size: 12px;
    }

    .scrubber-section.compact .header-pill-btn.icon-only {
      width: 30px;
      padding: 0;
    }

    .scrubber-section.compact .timestamp-pill {
      height: 30px;
      min-height: 30px;
      background: rgba(15, 18, 24, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #e2e8f0;
    }

    .scrubber-section.compact .live-jump-chip {
      height: 30px;
      min-height: 30px;
      background: rgba(239, 68, 68, 0.24);
      border: 1px solid rgba(239, 68, 68, 0.35);
      color: #fca5a5;
    }

    .scrubber-section.compact .timeline-well {
      background: rgba(12, 16, 23, 0.76);
      border-color: rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .scrubber-section.compact .axis-row {
      height: 20px;
      font-size: 10px;
      color: rgba(241, 245, 249, 0.72);
      border-bottom-color: rgba(255, 255, 255, 0.12);
    }

    .scrubber-section.compact .tick {
      border-left-color: rgba(255, 255, 255, 0.12);
    }

    .scrubber-section.compact .tick.major {
      border-left-color: rgba(255, 255, 255, 0.28);
    }

    .scrubber-section.compact .lane {
      min-height: 44px;
      padding: 6px 0 10px;
    }

    .scrubber-header {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 8px;
      position: relative;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .header-left {
      justify-self: start;
    }

    .header-right {
      justify-self: end;
    }

    .zoom-dropdown-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .zoom-popover {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      min-width: 112px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.22));
      border-radius: 12px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      padding: 4px;
      z-index: 30;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .zoom-option {
      min-height: 36px;
      padding: 0 10px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 13px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      text-align: left;
      cursor: pointer;
    }

    .zoom-option:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .zoom-option.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .zoom-option svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .header-pill-btn {
      height: 36px;
      min-height: 36px;
      min-width: 36px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .header-pill-btn.icon-only {
      padding: 0;
      width: 36px;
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
      justify-self: center;
      height: 36px;
      min-height: 36px;
      padding: 0 12px;
      margin: 0;
      border-radius: 999px;
      border: none;
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    button.timestamp-pill {
      cursor: pointer;
    }

    .live-jump-chip {
      height: 36px;
      min-height: 36px;
      padding: 0 10px;
      border-radius: 999px;
      border: none;
      background: var(--upt-danger-soft, rgba(239, 68, 68, 0.16));
      color: var(--upt-danger, #ef4444);
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.03em;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-sizing: border-box;
      flex-shrink: 0;
      cursor: pointer;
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
      cursor: pointer;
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
      touch-action: none;
    }

    .lanes-area.dragging {
      cursor: grabbing;
    }

    .lane {
      position: relative;
      min-height: 58px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.12));
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: 8px 0 14px;
    }

    .lane.has-badge {
      padding-top: 26px;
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
      top: 5px;
      z-index: 3;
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
      bottom: 5px;
      height: 4px;
      border-radius: 0 999px 999px 0;
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 38%, transparent);
      pointer-events: none;
    }

    .track-stack {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      z-index: 2;
    }

    .detection-track {
      position: relative;
      width: 100%;
      flex-shrink: 0;
    }

    .event-bar {
      position: absolute;
      top: 0;
      bottom: 0;
      min-width: 3px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 3px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      opacity: 0.92;
      transition: opacity 0.12s ease, filter 0.12s ease;
    }

    .event-bar::before {
      content: "";
      position: absolute;
      inset: -3px -2px;
    }

    .event-bar:hover {
      opacity: 1;
      filter: brightness(1.12);
      z-index: 4;
    }

    .event-bar.active {
      opacity: 1;
      z-index: 4;
      box-shadow: 0 0 0 1.5px #ffffff, 0 0 0 3px var(--bar-color, #03a9f4);
    }

    .event-bar svg {
      width: 11px;
      height: 11px;
      fill: currentColor;
      flex-shrink: 0;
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
C([
  g({ attribute: !1 })
], M.prototype, "cameras", 2);
C([
  g({ type: String })
], M.prototype, "activeCameraId", 2);
C([
  g({ type: String })
], M.prototype, "mode", 2);
C([
  g({ attribute: !1 })
], M.prototype, "events", 2);
C([
  g({ attribute: !1 })
], M.prototype, "activeFilters", 2);
C([
  g({ type: String })
], M.prototype, "activeEventId", 2);
C([
  g({ type: Number })
], M.prototype, "viewStart", 2);
C([
  g({ type: Number })
], M.prototype, "viewEnd", 2);
C([
  g({ type: Number })
], M.prototype, "playheadMs", 2);
C([
  g({ type: Number })
], M.prototype, "nowMs", 2);
C([
  g({ type: Boolean })
], M.prototype, "isLive", 2);
C([
  g({ type: String })
], M.prototype, "activeZoom", 2);
C([
  g({ type: Number })
], M.prototype, "heightPx", 2);
C([
  g({ type: String })
], M.prototype, "dataMode", 2);
C([
  g({ type: Boolean })
], M.prototype, "collapsed", 2);
C([
  g({ type: Boolean })
], M.prototype, "compact", 2);
C([
  S()
], M.prototype, "hoveredEvent", 2);
C([
  S()
], M.prototype, "hoverX", 2);
C([
  S()
], M.prototype, "hoverY", 2);
C([
  S()
], M.prototype, "hoverThumbFailed", 2);
C([
  S()
], M.prototype, "canvasWidth", 2);
C([
  S()
], M.prototype, "zoomMenuOpen", 2);
C([
  S()
], M.prototype, "jumpSheetOpen", 2);
C([
  S()
], M.prototype, "isActivelyDragging", 2);
C([
  ae(".lanes-area")
], M.prototype, "lanesEl", 2);
M = C([
  P("upt-timeline-canvas")
], M);
var hr = Object.defineProperty, pr = Object.getOwnPropertyDescriptor, zt = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? pr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && hr(t, i, r), r;
};
let Ne = class extends O {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-scrubber-card"
    }, this.subscriberId = `upt_scrubber_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null;
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-scrubber-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-scrubber-card",
      camera: st(e),
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: !1
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: !1,
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    var e;
    return (e = this.session) != null && e.state.timelineCollapsed ? 1 : 3;
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 6
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom,
      playbackQuality: this.config.playback_quality ?? "auto",
      timelineCollapsed: typeof this.config.timeline_collapsed == "boolean" ? this.config.timeline_collapsed : void 0,
      needsEvents: !0,
      needsDataSource: !0,
      needsScrubTrack: !0
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  render() {
    var i, s;
    const e = (i = this.session) == null ? void 0 : i.state, t = (s = this.session) == null ? void 0 : s.getActiveCamera();
    return h`
      <ha-card class="card-shell">
        ${this.config.title ? h`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : v}
        <upt-timeline-canvas
          .cameras=${(e == null ? void 0 : e.cameras) ?? []}
          .activeCameraId=${(t == null ? void 0 : t.camera_id) ?? ""}
          .mode=${this.config.mode ?? (e == null ? void 0 : e.mode) ?? "single"}
          .events=${(e == null ? void 0 : e.events) ?? []}
          .activeFilters=${(e == null ? void 0 : e.activeFilters) ?? ["all"]}
          .activeEventId=${(e == null ? void 0 : e.activeEventId) ?? null}
          .viewStart=${(e == null ? void 0 : e.viewStart) ?? Date.now() - 18e5}
          .viewEnd=${(e == null ? void 0 : e.viewEnd) ?? Date.now() + 18e5}
          .playheadMs=${(e == null ? void 0 : e.playheadMs) ?? Date.now()}
          .nowMs=${(e == null ? void 0 : e.nowMs) ?? Date.now()}
          .isLive=${(e == null ? void 0 : e.isLive) ?? !0}
          .activeZoom=${e ? e.activeZoom : "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${(e == null ? void 0 : e.dataMode) ?? "enhanced"}
          .collapsed=${(e == null ? void 0 : e.timelineCollapsed) ?? !1}
          @toggle-collapse=${() => {
      var r;
      return (r = this.session) == null ? void 0 : r.toggleTimelineCollapsed();
    }}
          @zoom-change=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.zoom(r.detail.targetSpanMs);
    }}
          @select-zoom=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.zoom(R[r.detail.preset]);
    }}
          @step-zoom=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.stepZoom(r.detail.direction);
    }}
          @jump-to-time=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.seekTime(r.detail.timeMs);
    }}
          @return-to-live=${() => {
      var r;
      return (r = this.session) == null ? void 0 : r.returnToLive();
    }}
          @scrub-move=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.scrubMove(r.detail.playheadMs);
    }}
          @scrub-end=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.scrubEnd(r.detail.playheadMs);
    }}
          @seek-time=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.seekTime(r.detail.playheadMs, r.detail.cameraId);
    }}
          @select-event=${(r) => {
      var a;
      return (a = this.session) == null ? void 0 : a.selectEvent(r.detail.event);
    }}
        ></upt-timeline-canvas>
      </ha-card>
    `;
  }
};
Ne.styles = [
  xe,
  I`
      upt-timeline-canvas {
        --upt-scrubber-radius: var(--upt-radius, 12px);
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
      }
    `
];
zt([
  g({ attribute: !1 })
], Ne.prototype, "hass", 2);
zt([
  S()
], Ne.prototype, "config", 2);
Ne = zt([
  P("unifi-protect-scrubber-card")
], Ne);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-scrubber-card") || window.customCards.push({
  type: "unifi-protect-scrubber-card",
  name: "UniFi Protect Timeline Scrubber",
  description: "Standalone center-locked timeline scrubber with multi-track detections, zoom/jump sheets, and sync_group support.",
  preview: !0
});
const Si = "upt_recent_sync_groups", ur = 30, mr = 25, fr = /* @__PURE__ */ new Set([
  "lovelace",
  "config",
  "developer-tools",
  "hacs",
  "media-browser",
  "history",
  "logbook",
  "map",
  "energy",
  "profile"
]);
function Ot(e) {
  const t = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (typeof i != "string") continue;
    const s = i.trim();
    s && t.add(s);
  }
  return Array.from(t).sort((i, s) => i.localeCompare(s));
}
function vr(e) {
  const t = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new WeakSet(), s = (r, a) => {
    if (a > mr || !r || typeof r != "object" || i.has(r))
      return;
    if (i.add(r), Array.isArray(r)) {
      for (const o of r)
        s(o, a + 1);
      return;
    }
    const n = r;
    if (typeof n.type == "string" && n.type.startsWith("custom:unifi-protect-") && typeof n.sync_group == "string") {
      const o = n.sync_group.trim();
      o && t.add(o);
    }
    for (const o of Object.values(n))
      o && typeof o == "object" && s(o, a + 1);
  };
  return s(e, 0), Array.from(t).sort((r, a) => r.localeCompare(a));
}
function ki() {
  var e;
  try {
    const t = (e = globalThis.localStorage) == null ? void 0 : e.getItem(Si);
    if (!t) return [];
    const i = JSON.parse(t);
    return Array.isArray(i) ? Ot(i.filter((s) => typeof s == "string")) : [];
  } catch {
    return [];
  }
}
function gr(e) {
  var i;
  const t = e == null ? void 0 : e.trim();
  if (t)
    try {
      const s = ki().filter((a) => a !== t), r = [t, ...s].slice(0, ur);
      (i = globalThis.localStorage) == null || i.setItem(
        Si,
        JSON.stringify(r)
      );
    } catch {
    }
}
function br(e) {
  const i = (typeof window < "u" ? window.location.pathname : "").split("/").filter(Boolean);
  if (i.length === 0) return null;
  const s = i[0];
  return fr.has(s) ? null : s;
}
async function yr(e, t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of Ys())
    i.add(r);
  for (const r of ki())
    i.add(r);
  const s = t == null ? void 0 : t.trim();
  if (s && i.add(s), e != null && e.callWS) {
    const r = br();
    let a = null;
    try {
      a = await e.callWS({ type: "lovelace/config", url_path: r });
    } catch {
      if (r !== null)
        try {
          a = await e.callWS({ type: "lovelace/config", url_path: null });
        } catch {
          a = null;
        }
    }
    if (a)
      for (const n of vr(a))
        i.add(n);
  }
  return Ot(i);
}
function we(e) {
  return {
    select: {
      mode: "dropdown",
      custom_value: !0,
      options: Ot(e).map((i) => ({ value: i, label: i }))
    }
  };
}
var xr = Object.defineProperty, Ue = (e, t, i, s) => {
  for (var r = void 0, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(t, i, r) || r);
  return r && xr(t, i, r), r;
};
function ti(e, t) {
  const i = (e == null ? void 0 : e.entities) ?? {};
  if (Object.keys(i).some(
    (r) => {
      var a;
      return r.startsWith("camera.") && ((a = i[r]) == null ? void 0 : a.platform) === "unifiprotect";
    }
  ))
    return {
      kind: "entity_integration",
      filter: { domain: "camera", integration: "unifiprotect" }
    };
  if (t && t.length > 0) {
    const r = (e == null ? void 0 : e.states) ?? {}, a = [];
    for (const n of t) {
      const o = [
        ...n.entity_id ? [n.entity_id] : [],
        ...n.entity_ids ?? []
      ];
      for (const c of o)
        c && c in r && !a.includes(c) && a.push(c);
    }
    return a.length > 0 ? {
      kind: "entity_include",
      includeEntities: a
    } : {
      kind: "select_camera_id",
      options: t.map((n) => ({
        value: n.camera_id,
        label: n.name || n.camera_id
      }))
    };
  }
  return {
    kind: "entity_domain",
    filter: { domain: "camera" }
  };
}
function j(e, t) {
  return e.kind === "entity_integration" ? {
    entity: {
      multiple: t,
      filter: e.filter
    }
  } : e.kind === "entity_include" ? {
    entity: {
      multiple: t,
      include_entities: e.includeEntities,
      filter: { domain: "camera" }
    }
  } : e.kind === "select_camera_id" ? {
    select: {
      multiple: t,
      mode: "dropdown",
      options: e.options
    }
  } : {
    entity: {
      multiple: t,
      filter: e.filter
    }
  };
}
let Me = null;
async function wr() {
  return typeof customElements > "u" ? !1 : customElements.get("ha-form") ? !0 : Me || (Me = (async () => {
    var t, i, s;
    try {
      const r = await ((t = window.loadCardHelpers) == null ? void 0 : t.call(window));
      if (r) {
        const a = r.createCardElement({ type: "entities", entities: [] });
        await ((s = (i = a == null ? void 0 : a.constructor) == null ? void 0 : i.getConfigElement) == null ? void 0 : s.call(i));
      }
    } catch {
    }
    const e = !!customElements.get("ha-form");
    return e || (Me = null), e;
  })(), Me);
}
const tt = [
  { value: "person", label: "Person" },
  { value: "vehicle", label: "Vehicle" },
  { value: "animal", label: "Animal" },
  { value: "package", label: "Package" },
  { value: "face", label: "Face" },
  { value: "license_plate", label: "License Plate" },
  { value: "ring", label: "Ring" },
  { value: "motion", label: "Motion" },
  { value: "audio", label: "Audio" }
], Dt = [
  { value: "24h", label: "24h" },
  { value: "6h", label: "6h" },
  { value: "3h", label: "3h" },
  { value: "1h", label: "1h" },
  { value: "15m", label: "15m" },
  { value: "5m", label: "5m" }
], Mi = [
  { value: "16:9", label: "16:9 (Widescreen)" },
  { value: "4:3", label: "4:3 (Standard)" },
  { value: "1:1", label: "1:1 (Square)" },
  { value: "21:9", label: "21:9 (Ultrawide)" },
  { value: "auto", label: "Auto (Fill container)" }
], Ft = [
  { value: "auto", label: "Auto (Low/Med scrub, High play)" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" }
], nt = [
  { value: "single", label: "Single Camera" },
  { value: "multi", label: "Multi-Camera Stacked Lanes" }
], Ci = [
  { value: "camera_name", label: "Camera name / switcher" },
  { value: "live_badge", label: "Status badge (LIVE / PLAYBACK)" },
  { value: "last_event", label: "Last event pill" },
  { value: "audio", label: "Audio (Mute / Unmute)" },
  { value: "fullscreen", label: "Fullscreen" },
  { value: "zoom", label: "Zoom button" },
  { value: "speed", label: "Playback speed" },
  { value: "download", label: "Download clip" }
], Ti = [
  ...Ci,
  { value: "transport", label: "Playback transport dock" },
  { value: "timeline_toggle", label: "Timeline toggle button" }
], Ei = "Double-tap action is configured and will override inline double-tap zoom. Pinch-to-zoom still works on the card, and double-tap zoom remains available in fullscreen.", _r = [
  { value: "none", label: "No action" },
  { value: "navigate", label: "Navigate (supports Bubble Card #popup)" },
  { value: "more-info", label: "More info" },
  { value: "url", label: "Open URL" },
  { value: "perform-action", label: "Perform action / Service" },
  { value: "toggle", label: "Toggle" },
  { value: "assist", label: "Assist" }
], Lt = class Lt extends O {
  constructor(t) {
    super(), this._haFormReady = !1, this._protectCameras = [], this._syncGroups = [], this._probedStatus = !1, this._loadedSyncGroups = !1, this.computeLabel = (i) => i.name ? this.getLabel(i.name) : "", this.computeHelper = (i) => i.name ? this.getHelper(i.name) : void 0, this.handleHaFormValueChanged = (i) => {
      i.stopPropagation(), !(!i.detail || typeof i.detail.value != "object") && this.emitConfigValues(i.detail.value);
    }, this._config = { type: t };
  }
  mergeSyncGroup(t) {
    const i = t == null ? void 0 : t.trim();
    !i || this._syncGroups.includes(i) || (this._syncGroups = [...this._syncGroups, i].sort(
      (s, r) => s.localeCompare(r)
    ));
  }
  setConfig(t) {
    this._config = { ...t };
    const i = t.sync_group;
    typeof i == "string" && i.trim() && this.mergeSyncGroup(i);
  }
  connectedCallback() {
    super.connectedCallback(), this.initEditor();
  }
  updated(t) {
    t.has("hass") && this.hass && (this._probedStatus || this.probeProtectStatus(), this._loadedSyncGroups || this.refreshSyncGroups());
  }
  async initEditor() {
    this._haFormReady = await wr(), this.refreshSyncGroups(), this.hass && !this._probedStatus && await this.probeProtectStatus();
  }
  async refreshSyncGroups() {
    this.hass && (this._loadedSyncGroups = !0);
    const t = this._config.sync_group, i = await yr(this.hass, t);
    if (i.length > 0) {
      const s = /* @__PURE__ */ new Set([...this._syncGroups, ...i]);
      this._syncGroups = Array.from(s).sort((r, a) => r.localeCompare(a));
    }
  }
  async probeProtectStatus() {
    if (!(!this.hass || this._probedStatus)) {
      this._probedStatus = !0;
      try {
        const t = await this.hass.callWS({
          type: "unifi_protect_timeline/status"
        });
        t != null && t.connected && Array.isArray(t.cameras) && (this._protectCameras = t.cameras);
      } catch {
      }
    }
  }
  getHelper(t) {
  }
  getWarnings(t) {
    return [];
  }
  get haFormReady() {
    return this._haFormReady;
  }
  renderAfterForm() {
    return v;
  }
  renderSubForm(t, i, s) {
    if (this._haFormReady)
      return h`
        <ha-form
          .hass=${this.hass}
          .data=${i}
          .schema=${t}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.handleHaFormValueChanged}
        ></ha-form>
      `;
    const r = s ?? ti(this.hass, this._protectCameras);
    return h`
      <div class="fallback-form">
        ${t.map((a) => this.renderFallbackField(a, i, r))}
      </div>
    `;
  }
  emitConfigValues(t) {
    const i = {
      ...this._config,
      ...t,
      type: this._config.type
    };
    if (typeof i.sync_group == "string") {
      const s = i.sync_group.trim();
      s ? (i.sync_group = s, gr(s), this.mergeSyncGroup(s)) : delete i.sync_group;
    }
    Array.isArray(i.default_filters) && i.default_filters.length === 0 && delete i.default_filters;
    for (const [s, r] of Object.entries(i))
      s !== "type" && (r === void 0 || r === "") && delete i[s];
    JSON.stringify(i) !== JSON.stringify(this._config) && (this._config = i, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  getFallbackCameraOptions(t) {
    var a, n;
    const i = ((a = this.hass) == null ? void 0 : a.states) ?? {}, s = ((n = this.hass) == null ? void 0 : n.entities) ?? {};
    return t.kind === "select_camera_id" ? t.options : t.kind === "entity_include" ? t.includeEntities.map((o) => {
      var c, m;
      return {
        value: o,
        label: String(((m = (c = i[o]) == null ? void 0 : c.attributes) == null ? void 0 : m.friendly_name) ?? o)
      };
    }) : Object.keys(i).filter((o) => {
      var c;
      return o.startsWith("camera.") ? t.kind === "entity_integration" ? ((c = s[o]) == null ? void 0 : c.platform) === "unifiprotect" : !0 : !1;
    }).sort().map((o) => {
      var c, m;
      return {
        value: o,
        label: String(((m = (c = i[o]) == null ? void 0 : c.attributes) == null ? void 0 : m.friendly_name) ?? o)
      };
    });
  }
  renderFallbackField(t, i, s) {
    if ("type" in t && t.type === "grid")
      return h`
        <div class="fallback-grid">
          ${t.schema.map(
        (l) => this.renderFallbackField(l, i, s)
      )}
        </div>
      `;
    if ("type" in t && t.type === "expandable")
      return h`
        <details class="fallback-expand" ?open=${!!t.expanded}>
          <summary>${t.title}</summary>
          <div class="fallback-expand-body">
            ${t.schema.map(
        (l) => this.renderFallbackField(l, i, s)
      )}
          </div>
        </details>
      `;
    const r = t, a = r.name, n = r.selector, o = this.getLabel(a), c = this.getHelper(a), m = i[a], d = (l) => {
      this.emitConfigValues({ ...i, [a]: l });
    };
    if ("boolean" in n)
      return h`
        <div class="field">
          <div class="bool-row">
            <label for="f-${a}">${o}</label>
            <input
              id="f-${a}"
              type="checkbox"
              .checked=${!!m}
              @change=${(l) => d(l.target.checked)}
            />
          </div>
          ${c ? h`<span class="helper">${c}</span>` : v}
        </div>
      `;
    if ("entity" in n) {
      const l = n.entity, u = this.getFallbackCameraOptions(s);
      if (l.multiple) {
        const p = new Set(Array.isArray(m) ? m : []);
        return h`
          <div class="field">
            <label>${o}</label>
            <div class="check-grid">
              ${u.map(
          (f) => h`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${p.has(f.value)}
                      @change=${(y) => {
            const _ = new Set(p);
            y.target.checked ? _.add(f.value) : _.delete(f.value), d(Array.from(_));
          }}
                    />
                    <span>${f.label}</span>
                  </label>
                `
        )}
            </div>
            ${c ? h`<span class="helper">${c}</span>` : v}
          </div>
        `;
      }
      return h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <select
            id="f-${a}"
            .value=${String(m ?? "")}
            @change=${(p) => d(p.target.value)}
          >
            <option value="">Auto-select UniFi camera</option>
            ${u.map(
        (p) => h`
                <option value=${p.value} ?selected=${m === p.value}>
                  ${p.label} (${p.value})
                </option>
              `
      )}
          </select>
          ${c ? h`<span class="helper">${c}</span>` : v}
        </div>
      `;
    }
    if ("select" in n) {
      const l = n.select, u = l.options ?? [];
      if (l.multiple) {
        const p = new Set(Array.isArray(m) ? m : []);
        return h`
          <div class="field">
            <label>${o}</label>
            <div class="check-grid">
              ${u.map(
          (f) => h`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${p.has(f.value)}
                      @change=${(y) => {
            const _ = new Set(p);
            y.target.checked ? _.add(f.value) : _.delete(f.value), d(Array.from(_));
          }}
                    />
                    <span>${f.label}</span>
                  </label>
                `
        )}
            </div>
            ${c ? h`<span class="helper">${c}</span>` : v}
          </div>
        `;
      }
      return l.custom_value ? h`
          <div class="field">
            <label for="f-${a}">${o}</label>
            <input
              id="f-${a}"
              type="text"
              list="dl-${a}"
              placeholder="Select existing or type a new group"
              .value=${String(m ?? "")}
              @change=${(p) => d(p.target.value)}
            />
            <datalist id="dl-${a}">
              ${u.map(
        (p) => h`<option value=${p.value}>${p.label}</option>`
      )}
            </datalist>
            ${c ? h`<span class="helper">${c}</span>` : v}
          </div>
        ` : h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <select
            id="f-${a}"
            .value=${String(m ?? "")}
            @change=${(p) => d(p.target.value)}
          >
            ${u.map(
        (p) => h`
                <option value=${p.value} ?selected=${m === p.value}>
                  ${p.label}
                </option>
              `
      )}
          </select>
          ${c ? h`<span class="helper">${c}</span>` : v}
        </div>
      `;
    }
    if ("number" in n) {
      const l = n.number;
      return h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <input
            id="f-${a}"
            type="number"
            min=${l.min ?? v}
            max=${l.max ?? v}
            step=${l.step ?? 1}
            .value=${m !== void 0 ? String(m) : ""}
            @change=${(u) => {
        const p = u.target.value;
        d(p === "" ? void 0 : Number(p));
      }}
          />
          ${c ? h`<span class="helper">${c}</span>` : v}
        </div>
      `;
    }
    if ("ui_action" in n) {
      const l = m ?? { action: "none" }, u = l.action ?? "none";
      return h`
        <div class="field">
          <label>${o}</label>
          <div class="action-box">
            <select
              .value=${u}
              @change=${(p) => {
        const f = p.target.value;
        d(
          f === "none" ? void 0 : { action: f }
        );
      }}
            >
              ${_r.map(
        (p) => h`
                  <option value=${p.value} ?selected=${u === p.value}>
                    ${p.label}
                  </option>
                `
      )}
            </select>
            ${u === "navigate" ? h`
                  <input
                    type="text"
                    placeholder="#popup-hash or /lovelace/cameras"
                    .value=${l.navigation_path ?? ""}
                    @change=${(p) => d({
        ...l,
        action: "navigate",
        navigation_path: p.target.value
      })}
                  />
                ` : v}
            ${u === "url" ? h`
                  <input
                    type="text"
                    placeholder="https://..."
                    .value=${l.url_path ?? ""}
                    @change=${(p) => d({
        ...l,
        action: "url",
        url_path: p.target.value
      })}
                  />
                ` : v}
            ${u === "perform-action" || u === "call-service" ? h`
                  <input
                    type="text"
                    placeholder="light.toggle"
                    .value=${l.perform_action ?? l.service ?? ""}
                    @change=${(p) => d({
        ...l,
        action: "perform-action",
        perform_action: p.target.value
      })}
                  />
                ` : v}
          </div>
          ${c ? h`<span class="helper">${c}</span>` : v}
        </div>
      `;
    }
    return h`
      <div class="field">
        <label for="f-${a}">${o}</label>
        <input
          id="f-${a}"
          type="text"
          .value=${String(m ?? "")}
          @change=${(l) => d(l.target.value)}
        />
        ${c ? h`<span class="helper">${c}</span>` : v}
      </div>
    `;
  }
  render() {
    const t = ti(
      this.hass,
      this._protectCameras
    ), i = this.getSchema(this._config, t, this._syncGroups), s = this.getFormData(this._config), a = this.getWarnings(this._config).map(
      (n) => h`
        <div class="editor-warning" role="alert">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${b.alertCircle}></path>
          </svg>
          <span>${n}</span>
        </div>
      `
    );
    return this._haFormReady ? h`
        ${a}
        <ha-form
          .hass=${this.hass}
          .data=${s}
          .schema=${i}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.handleHaFormValueChanged}
        ></ha-form>
        ${this.renderAfterForm()}
      ` : h`
      <div class="fallback-form">
        <div class="preview-note">
          Native Home Assistant &lt;ha-form&gt; preview fallback (uses HA form automatically inside Home Assistant).
        </div>
        ${a}
        ${i.map(
      (n) => this.renderFallbackField(n, s, t)
    )}
      </div>
      ${this.renderAfterForm()}
    `;
  }
};
Lt.styles = I`
    :host {
      display: block;
      color: var(--primary-text-color, inherit);
      font-family: inherit;
    }

    ha-form {
      display: block;
    }

    .fallback-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 4px 0;
    }

    .fallback-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }

    details.fallback-expand {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      padding: 8px 12px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.05));
    }

    details.fallback-expand > summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
      padding: 2px 0;
      user-select: none;
    }

    .fallback-expand-body {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-top: 10px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field label {
      font-size: 12px;
      font-weight: 600;
    }

    .helper {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
    }

    input[type="text"],
    input[type="number"],
    select {
      padding: 7px 9px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: var(--card-background-color, transparent);
      color: inherit;
      font-size: 13px;
      font-family: inherit;
    }

    .bool-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 2px 0;
      font-size: 13px;
    }

    .bool-row label {
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
    }

    .check-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .action-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }

    .preview-note {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      padding-bottom: 4px;
    }

    .editor-warning {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px 12px;
      margin-bottom: 12px;
      border-radius: 10px;
      border: 1px solid rgba(245, 158, 11, 0.45);
      background: rgba(245, 158, 11, 0.12);
      color: var(--primary-text-color, #78350f);
      font-size: 12px;
      line-height: 1.4;
    }

    .editor-warning svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      fill: #d97706;
      margin-top: 1px;
    }

    .editor-warning-inline {
      margin-top: 12px;
      margin-bottom: 0;
    }

    .editor-warning-body {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      flex: 1;
      min-width: 0;
    }

    .editor-warning-btn {
      min-height: 30px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(217, 119, 6, 0.55);
      background: rgba(245, 158, 11, 0.18);
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .editor-warning-btn:hover {
      background: rgba(245, 158, 11, 0.3);
    }

    .upt-panels {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 16px;
    }

    details.upt-expand {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      background: var(--card-background-color, transparent);
      overflow: visible;
    }

    details.upt-expand > summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      user-select: none;
      color: var(--primary-text-color, inherit);
    }

    details.upt-expand[open] > summary {
      border-radius: 10px 10px 0 0;
    }

    details.upt-expand > summary::-webkit-details-marker {
      display: none;
    }

    details.upt-expand > summary:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.06));
    }

    .upt-expand-title {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    .upt-expand-title svg {
      width: 20px;
      height: 20px;
      fill: var(--secondary-text-color, #6b7280);
      flex-shrink: 0;
    }

    .upt-expand-chevron {
      width: 20px;
      height: 20px;
      fill: var(--secondary-text-color, #6b7280);
      transition: transform 0.15s ease;
      flex-shrink: 0;
    }

    details.upt-expand[open] .upt-expand-chevron {
      transform: rotate(180deg);
    }

    .upt-expand-body {
      padding: 4px 14px 14px;
    }
  `;
let Z = Lt;
Ue([
  g({ attribute: !1 })
], Z.prototype, "hass");
Ue([
  S()
], Z.prototype, "_config");
Ue([
  S()
], Z.prototype, "_haFormReady");
Ue([
  S()
], Z.prototype, "_protectCameras");
Ue([
  S()
], Z.prototype, "_syncGroups");
var $r = Object.defineProperty, Sr = Object.getOwnPropertyDescriptor, W = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Sr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && $r(t, i, r), r;
};
const kr = {
  camera_name: "Camera name",
  live_badge: "Status badge",
  last_event: "Last event",
  audio: "Audio",
  fullscreen: "Fullscreen",
  zoom: "Zoom",
  speed: "Speed",
  download: "Download",
  transport: "Transport dock",
  timeline_toggle: "Timeline toggle"
};
let B = class extends O {
  constructor() {
    super(...arguments), this.haFormReady = !1, this.value = {}, this.controlOptions = Ci, this.emptyHint = "No controls configured — viewer stays clean.", this.hint = "", this.addedZones = [], this.dragged = null, this.dropTarget = null, this.handleDragEnd = () => {
      this.dragged = null, this.dropTarget = null;
    };
  }
  get allowedSet() {
    return new Set(this.controlOptions.map((e) => e.value));
  }
  getOptionLabel(e) {
    var t;
    return ((t = this.controlOptions.find((i) => i.value === e)) == null ? void 0 : t.label) ?? e;
  }
  getChipLabel(e) {
    return kr[e] ?? this.getOptionLabel(e);
  }
  findControlZone(e) {
    var t, i;
    for (const s of V)
      if ((i = (t = this.value) == null ? void 0 : t[s]) != null && i.includes(e)) return s;
    return null;
  }
  willUpdate(e) {
    if (e.has("value")) {
      const t = V.filter(
        (s) => {
          var r, a;
          return Array.isArray((r = this.value) == null ? void 0 : r[s]) && (((a = this.value[s]) == null ? void 0 : a.length) ?? 0) > 0;
        }
      ), i = /* @__PURE__ */ new Set([...this.addedZones, ...t]);
      this.addedZones = V.filter((s) => i.has(s));
    }
  }
  emitZones(e) {
    this.dispatchEvent(
      new CustomEvent("zones-changed", {
        detail: { zones: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  handleAddZone(e) {
    const t = e.target, i = t.value;
    t.value = "", !(!i || !V.includes(i)) && (this.addedZones.includes(i) || (this.addedZones = V.filter(
      (s) => s === i || this.addedZones.includes(s)
    )));
  }
  handleRemoveZone(e) {
    this.addedZones = this.addedZones.filter((t) => t !== e), this.emitZones(xs(this.value ?? {}, e, this.allowedSet));
  }
  handleAddControl(e, t) {
    const i = t.target, s = i.value;
    if (i.value = "", !s || !this.allowedSet.has(s)) return;
    const r = he(
      this.value ?? {},
      s,
      e,
      void 0,
      this.allowedSet
    );
    this.emitZones(r);
  }
  handleRemoveControl(e, t) {
    var r;
    const i = ((r = this.value) == null ? void 0 : r[e]) ?? [], s = ys(
      this.value ?? {},
      e,
      i.filter((a) => a !== t),
      this.allowedSet
    );
    this.emitZones(s);
  }
  handleStepControl(e, t, i) {
    var o;
    const s = ((o = this.value) == null ? void 0 : o[e]) ?? [], r = s.indexOf(t), a = r + i;
    if (r < 0 || a < 0 || a >= s.length) return;
    const n = he(
      this.value ?? {},
      t,
      e,
      a,
      this.allowedSet
    );
    this.emitZones(n);
  }
  handleChipDragStart(e, t, i) {
    const s = i.target;
    if (s != null && s.closest("button")) {
      i.preventDefault();
      return;
    }
    this.dragged = { zone: e, control: t }, i.dataTransfer && (i.dataTransfer.effectAllowed = "move", i.dataTransfer.setData("text/plain", t));
  }
  handleChipDragOver(e, t, i) {
    if (!this.dragged) return;
    if (i.preventDefault(), i.stopPropagation(), this.dragged.zone === e && this.dragged.control === t) {
      this.dropTarget = null;
      return;
    }
    const s = i.currentTarget.getBoundingClientRect(), r = i.clientX >= s.left + s.width / 2 ? "after" : "before";
    this.dropTarget = { zone: e, control: t, position: r };
  }
  handleChipDrop(e, t, i) {
    var d;
    i.preventDefault(), i.stopPropagation();
    const s = this.dragged, r = this.dropTarget;
    if (this.dragged = null, this.dropTarget = null, !s || s.zone === e && s.control === t) return;
    const a = ((d = this.value) == null ? void 0 : d[e]) ?? [], n = a.indexOf(t);
    if (n < 0) return;
    const o = r && r.zone === e && r.control === t ? r.position : "before";
    let c = n + (o === "after" ? 1 : 0);
    if (s.zone === e) {
      const l = a.indexOf(s.control);
      l >= 0 && l < c && (c -= 1);
    }
    const m = he(
      this.value ?? {},
      s.control,
      e,
      c,
      this.allowedSet
    );
    this.emitZones(m);
  }
  handleZoneDragOver(e, t) {
    this.dragged && (t.preventDefault(), this.dropTarget = { zone: e, position: "end" });
  }
  handleZoneDrop(e, t) {
    t.preventDefault();
    const i = this.dragged;
    if (this.dragged = null, this.dropTarget = null, !i) return;
    const s = he(
      this.value ?? {},
      i.control,
      e,
      void 0,
      this.allowedSet
    );
    this.emitZones(s);
  }
  render() {
    const e = this.addedZones, t = V.filter(
      (i) => !e.includes(i)
    );
    return h`
      <div class="zones-wrap">
        ${this.hint ? h`<div class="panel-hint">${this.hint}</div>` : v}
        ${e.length === 0 ? h`<div class="empty-hint">${this.emptyHint}</div>` : e.map((i) => {
      var o, c, m;
      const s = ((o = this.value) == null ? void 0 : o[i]) ?? [], r = this.controlOptions.filter(
        (d) => !s.includes(d.value)
      ), a = ((c = this.dropTarget) == null ? void 0 : c.zone) === i && ((m = this.dropTarget) == null ? void 0 : m.position) === "end", n = i === "middle_left" || i === "middle_right" ? "Top → Bottom" : "Left → Right";
      return h`
                <div
                  class="zone-card ${a ? "drop-zone-end" : ""}"
                  @dragover=${(d) => this.handleZoneDragOver(i, d)}
                  @drop=${(d) => this.handleZoneDrop(i, d)}
                >
                  <div class="zone-header">
                    <div class="zone-header-left">
                      <span class="zone-title">${Se[i]}</span>
                      ${s.length > 1 ? h`<span class="zone-order-hint">${n}</span>` : v}
                    </div>
                    <button
                      type="button"
                      class="remove-btn"
                      aria-label=${`Remove ${Se[i]} zone`}
                      title="Remove zone"
                      @click=${() => this.handleRemoveZone(i)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${b.close}></path>
                      </svg>
                    </button>
                  </div>

                  <div class="chip-list" role="list">
                    ${s.length === 0 ? h`
                          <div class="zone-empty">
                            No controls in this zone yet — add one below or drag one here.
                          </div>
                        ` : s.map((d, l) => {
        var E, T, $, k, A, N, We, Ge;
        const u = ((E = this.dragged) == null ? void 0 : E.zone) === i && ((T = this.dragged) == null ? void 0 : T.control) === d, p = (($ = this.dropTarget) == null ? void 0 : $.zone) === i && ((k = this.dropTarget) == null ? void 0 : k.control) === d && ((A = this.dropTarget) == null ? void 0 : A.position) === "before", f = ((N = this.dropTarget) == null ? void 0 : N.zone) === i && ((We = this.dropTarget) == null ? void 0 : We.control) === d && ((Ge = this.dropTarget) == null ? void 0 : Ge.position) === "after", y = this.getOptionLabel(d), _ = this.getChipLabel(d);
        return h`
                            <div
                              class="control-chip ${u ? "dragging" : ""} ${p ? "drop-before" : ""} ${f ? "drop-after" : ""}"
                              role="listitem"
                              draggable="true"
                              title=${`${y} — drag to reorder or move to another zone`}
                              @dragstart=${(_e) => this.handleChipDragStart(i, d, _e)}
                              @dragover=${(_e) => this.handleChipDragOver(i, d, _e)}
                              @drop=${(_e) => this.handleChipDrop(i, d, _e)}
                              @dragend=${this.handleDragEnd}
                            >
                              <span class="chip-grip" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d=${b.drag}></path>
                                </svg>
                              </span>
                              <span class="chip-label">${_}</span>
                              <span class="chip-actions">
                                ${s.length > 1 ? h`
                                      <button
                                        type="button"
                                        class="chip-btn"
                                        ?disabled=${l === 0}
                                        aria-label=${`Move ${_} earlier`}
                                        title="Move earlier"
                                        @click=${() => this.handleStepControl(
          i,
          d,
          -1
        )}
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <path d=${b.chevronLeft}></path>
                                        </svg>
                                      </button>
                                      <button
                                        type="button"
                                        class="chip-btn"
                                        ?disabled=${l === s.length - 1}
                                        aria-label=${`Move ${_} later`}
                                        title="Move later"
                                        @click=${() => this.handleStepControl(
          i,
          d,
          1
        )}
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <path d=${b.chevronRight}></path>
                                        </svg>
                                      </button>
                                    ` : v}
                                <button
                                  type="button"
                                  class="chip-btn remove"
                                  aria-label=${`Remove ${_}`}
                                  title=${`Remove ${_}`}
                                  @click=${() => this.handleRemoveControl(i, d)}
                                >
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d=${b.close}></path>
                                  </svg>
                                </button>
                              </span>
                            </div>
                          `;
      })}
                  </div>

                  ${r.length > 0 ? h`
                        <select
                          class="add-control-select"
                          aria-label=${`Add control to ${Se[i]}`}
                          @change=${(d) => this.handleAddControl(i, d)}
                        >
                          <option value="">+ Add control…</option>
                          ${r.map((d) => {
        const l = this.findControlZone(d.value), u = l && l !== i ? `${d.label} (move from ${Se[l]})` : d.label;
        return h`
                              <option value=${d.value}>${u}</option>
                            `;
      })}
                        </select>
                      ` : v}
                </div>
              `;
    })}
        ${t.length > 0 ? h`
              <div class="add-zone-row">
                <select
                  class="add-zone-select"
                  aria-label="Add overlay zone"
                  @change=${this.handleAddZone}
                >
                  <option value="">+ Add zone…</option>
                  ${t.map(
      (i) => h`
                      <option value=${i}>${Se[i]}</option>
                    `
    )}
                </select>
              </div>
            ` : v}
      </div>
    `;
  }
};
B.styles = I`
    :host {
      display: block;
    }

    .zones-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .panel-hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      line-height: 1.4;
    }

    .empty-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #6b7280);
      padding: 6px 2px;
    }

    .zone-card {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      padding: 10px 12px;
      background: var(--card-background-color, rgba(127, 127, 127, 0.03));
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .zone-card.drop-zone-end {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .zone-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .zone-header-left {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
      flex-wrap: wrap;
    }

    .zone-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
    }

    .zone-order-hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      white-space: nowrap;
    }

    .remove-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
      flex-shrink: 0;
    }

    .remove-btn:hover {
      background: rgba(239, 68, 68, 0.14);
      color: var(--error-color, #ef4444);
    }

    .remove-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .chip-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      min-height: 34px;
    }

    .zone-empty {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      padding: 6px 2px;
    }

    .control-chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 32px;
      padding: 2px 4px 2px 6px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-weight: 500;
      cursor: grab;
      user-select: none;
      transition: opacity 0.12s ease, border-color 0.12s ease, background 0.12s ease;
    }

    .control-chip:active {
      cursor: grabbing;
    }

    .control-chip.dragging {
      opacity: 0.4;
    }

    .control-chip.drop-before::before,
    .control-chip.drop-after::after {
      content: "";
      position: absolute;
      top: 2px;
      bottom: 2px;
      width: 3px;
      border-radius: 999px;
      background: var(--primary-color, #03a9f4);
      pointer-events: none;
    }

    .control-chip.drop-before::before {
      left: -5px;
    }

    .control-chip.drop-after::after {
      right: -5px;
    }

    .chip-grip {
      width: 14px;
      height: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color, #6b7280);
      flex-shrink: 0;
    }

    .chip-grip svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .chip-label {
      padding: 0 2px;
      white-space: nowrap;
    }

    .chip-actions {
      display: inline-flex;
      align-items: center;
      gap: 1px;
      margin-left: 2px;
    }

    .chip-btn {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
    }

    .chip-btn:hover:not(:disabled) {
      background: rgba(127, 127, 127, 0.2);
      color: var(--primary-text-color, inherit);
    }

    .chip-btn.remove:hover {
      background: rgba(239, 68, 68, 0.16);
      color: var(--error-color, #ef4444);
    }

    .chip-btn:disabled {
      opacity: 0.28;
      cursor: not-allowed;
    }

    .chip-btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .add-control-select {
      width: 100%;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-family: inherit;
      cursor: pointer;
    }

    .add-control-select:hover {
      border-color: var(--primary-color, #03a9f4);
    }

    .add-zone-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .add-zone-select {
      width: 100%;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.45));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      font-size: 13px;
      font-family: inherit;
      cursor: pointer;
    }

    .add-zone-select:hover {
      border-color: var(--primary-color, #03a9f4);
    }
  `;
W([
  g({ attribute: !1 })
], B.prototype, "hass", 2);
W([
  g({ type: Boolean })
], B.prototype, "haFormReady", 2);
W([
  g({ attribute: !1 })
], B.prototype, "value", 2);
W([
  g({ attribute: !1 })
], B.prototype, "controlOptions", 2);
W([
  g({ type: String })
], B.prototype, "emptyHint", 2);
W([
  g({ type: String })
], B.prototype, "hint", 2);
W([
  S()
], B.prototype, "addedZones", 2);
W([
  S()
], B.prototype, "dragged", 2);
W([
  S()
], B.prototype, "dropTarget", 2);
B = W([
  P("upt-overlay-zones-editor")
], B);
var Mr = Object.defineProperty, Cr = Object.getOwnPropertyDescriptor, ne = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Cr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && Mr(t, i, r), r;
};
const Tr = {
  video: {
    label: "Viewer",
    description: "Live stream & recorded clip playback",
    iconPath: b.cctv
  },
  timeline: {
    label: "Timeline Scrubber",
    description: "Center-locked multi-track scrub bar",
    iconPath: b.timeline
  },
  controls: {
    label: "Playback Controls",
    description: "5-button transport dock (Prev, -10s, Live/Play, +10s, Next)",
    iconPath: b.play
  },
  filters: {
    label: "Detection Filters",
    description: "Scrollable filter chips shared by timeline & detections",
    iconPath: b.filter
  },
  events: {
    label: "Recent Detections",
    description: "Filmstrip or vertical list of detections",
    iconPath: b.viewCarousel
  }
};
let G = class extends O {
  constructor() {
    super(...arguments), this.value = [
      ...ie
    ], this.configurableSections = [], this.orderedAll = [...ie], this.expandedSections = [], this.draggedSection = null, this.dragOverSection = null;
  }
  willUpdate(e) {
    if (e.has("value")) {
      const t = Array.isArray(this.value) ? this.value : [], i = [];
      for (const s of t)
        ie.includes(s) && !i.includes(s) && i.push(s);
      for (const s of this.orderedAll)
        i.includes(s) || i.push(s);
      for (const s of ie)
        i.includes(s) || i.push(s);
      this.orderedAll = i;
    }
  }
  emitFromOrder(e, t) {
    this.orderedAll = e;
    const i = e.filter((s) => t.has(s));
    this.dispatchEvent(
      new CustomEvent("sections-changed", {
        detail: { sections: i },
        bubbles: !0,
        composed: !0
      })
    );
  }
  toggleSection(e, t) {
    const i = new Set(Array.isArray(this.value) ? this.value : []);
    t ? i.add(e) : i.delete(e), this.emitFromOrder(this.orderedAll, i);
  }
  toggleExpanded(e) {
    this.expandedSections.includes(e) ? this.expandedSections = this.expandedSections.filter((t) => t !== e) : this.expandedSections = [...this.expandedSections, e];
  }
  moveSection(e, t) {
    const i = this.orderedAll.indexOf(e), s = i + t;
    if (i < 0 || s < 0 || s >= this.orderedAll.length) return;
    const r = [...this.orderedAll];
    [r[i], r[s]] = [
      r[s],
      r[i]
    ], this.emitFromOrder(
      r,
      new Set(Array.isArray(this.value) ? this.value : [])
    );
  }
  handleDragStart(e, t) {
    const i = t.target;
    if (i != null && i.closest("button, input, label, select, textarea")) {
      t.preventDefault();
      return;
    }
    this.draggedSection = e, t.dataTransfer && (t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e));
  }
  handleDragOver(e, t) {
    !this.draggedSection || this.draggedSection === e || (t.preventDefault(), this.dragOverSection = e);
  }
  handleDrop(e, t) {
    t.preventDefault();
    const i = this.draggedSection;
    if (this.draggedSection = null, this.dragOverSection = null, !i || i === e) return;
    const s = this.orderedAll.filter((a) => a !== i), r = s.indexOf(e);
    s.splice(r, 0, i), this.emitFromOrder(
      s,
      new Set(Array.isArray(this.value) ? this.value : [])
    );
  }
  handleDragEnd() {
    this.draggedSection = null, this.dragOverSection = null;
  }
  render() {
    const e = new Set(Array.isArray(this.value) ? this.value : []);
    return h`
      <div class="hint">
        Drag rows or use arrows to reorder card sections. Toggle switches to show or hide each section, and expand rows with settings to customize them.
      </div>
      <div class="list" role="list">
        ${this.orderedAll.map((t, i) => {
      const s = Tr[t], r = e.has(t), a = this.configurableSections.includes(t), n = a && this.expandedSections.includes(t);
      return h`
            <div
              class="section-item ${r ? "" : "disabled"} ${n ? "expanded" : ""} ${this.draggedSection === t ? "dragging" : ""} ${this.dragOverSection === t ? "drag-over" : ""}"
              role="listitem"
              @dragover=${(o) => this.handleDragOver(t, o)}
              @drop=${(o) => this.handleDrop(t, o)}
              @dragend=${this.handleDragEnd}
            >
              <div
                class="row-header"
                draggable="true"
                @dragstart=${(o) => this.handleDragStart(t, o)}
              >
                <span class="drag-handle" title="Drag to reorder" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d=${b.drag}></path></svg>
                </span>
                <span class="sec-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d=${s.iconPath}></path></svg>
                </span>
                <div
                  class="text ${a ? "clickable" : ""}"
                  @click=${() => {
        a && this.toggleExpanded(t);
      }}
                >
                  <span class="label">${s.label}</span>
                  <span class="desc">${s.description}</span>
                </div>
                <div class="row-actions">
                  ${a ? h`
                        <button
                          type="button"
                          class="expand-btn ${n ? "open" : ""}"
                          aria-expanded=${String(n)}
                          aria-label=${`${n ? "Hide" : "Show"} ${s.label} settings`}
                          title=${n ? "Hide settings" : "Section settings"}
                          @click=${() => this.toggleExpanded(t)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${b.chevronDown}></path>
                          </svg>
                        </button>
                      ` : v}
                  <div class="move-group">
                    <button
                      type="button"
                      class="move-btn"
                      ?disabled=${i === 0}
                      aria-label=${`Move ${s.label} up`}
                      title="Move up"
                      @click=${() => this.moveSection(t, -1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${b.arrowUp}></path>
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="move-btn"
                      ?disabled=${i === this.orderedAll.length - 1}
                      aria-label=${`Move ${s.label} down`}
                      title="Move down"
                      @click=${() => this.moveSection(t, 1)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${b.arrowDown}></path>
                      </svg>
                    </button>
                  </div>
                  <label class="switch" title=${r ? "Hide section" : "Show section"}>
                    <input
                      type="checkbox"
                      .checked=${r}
                      aria-label=${`Toggle ${s.label}`}
                      @change=${(o) => this.toggleSection(
        t,
        o.target.checked
      )}
                    />
                    <span class="track"></span>
                    <span class="thumb"></span>
                  </label>
                </div>
              </div>
              ${n ? h`
                    <div class="settings-drawer">
                      <slot name=${`settings-${t}`}></slot>
                    </div>
                  ` : v}
            </div>
          `;
    })}
      </div>
    `;
  }
};
G.styles = I`
    :host {
      display: block;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      margin-bottom: 6px;
    }

    .section-item {
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.22));
      background: var(--card-background-color, rgba(127, 127, 127, 0.04));
      overflow: visible;
      transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
    }

    .section-item.dragging {
      opacity: 0.4;
    }

    .section-item.drag-over {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
    }

    .row-header {
      display: grid;
      grid-template-columns: auto auto 1fr auto;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
    }

    .section-item.disabled .row-header {
      opacity: 0.6;
    }

    .section-item.expanded .row-header {
      border-radius: 10px 10px 0 0;
    }

    .drag-handle {
      width: 24px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color, #6b7280);
      cursor: grab;
      touch-action: none;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .drag-handle svg,
    .sec-icon svg,
    .move-btn svg,
    .expand-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .sec-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: rgba(127, 127, 127, 0.12);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-color, #03a9f4);
    }

    .text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .text.clickable {
      cursor: pointer;
    }

    .label {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
    }

    .desc {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .row-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .move-group {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .move-btn,
    .expand-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
    }

    .expand-btn svg {
      transition: transform 0.15s ease;
    }

    .expand-btn.open svg {
      transform: rotate(180deg);
    }

    .move-btn:hover:not(:disabled),
    .expand-btn:hover {
      background: rgba(127, 127, 127, 0.14);
      color: var(--primary-text-color, inherit);
    }

    .move-btn:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .switch {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 38px;
      height: 22px;
      flex-shrink: 0;
      cursor: pointer;
    }

    .switch input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .track {
      position: absolute;
      inset: 0;
      border-radius: 999px;
      background: var(--disabled-color, rgba(127, 127, 127, 0.35));
      transition: background 0.15s ease;
    }

    .thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 0.15s ease;
    }

    .switch input:checked + .track {
      background: var(--primary-color, #03a9f4);
    }

    .switch input:checked ~ .thumb {
      transform: translateX(16px);
    }

    .settings-drawer {
      padding: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.04));
      border-radius: 0 0 10px 10px;
    }
  `;
ne([
  g({ attribute: !1 })
], G.prototype, "value", 2);
ne([
  g({ attribute: !1 })
], G.prototype, "configurableSections", 2);
ne([
  S()
], G.prototype, "orderedAll", 2);
ne([
  S()
], G.prototype, "expandedSections", 2);
ne([
  S()
], G.prototype, "draggedSection", 2);
ne([
  S()
], G.prototype, "dragOverSection", 2);
G = ne([
  P("upt-sections-order-editor")
], G);
var Er = Object.getOwnPropertyDescriptor, Pr = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Er(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(r) || r);
  return r;
};
const Ar = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" }
], zr = [
  "video",
  "timeline",
  "filters",
  "events"
], Or = {
  mode: "View mode",
  camera: "Camera",
  cameras: "Cameras",
  title: "Title (optional)",
  show_live_grid: "Show multi-camera live grid",
  aspect_ratio: "Aspect ratio",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections in strip & list",
  enable_zoom: "Enable pinch & double-tap zoom",
  default_zoom: "Default zoom",
  playback_quality: "Playback quality",
  visible_filters: "Visible detection filter chips",
  default_filters: "Default active filters",
  sync_group: "Sync group (optional)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, Dr = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for stacked lanes or quick switching.",
  default_filters: "Pre-selected detection types when the card loads. Leave empty to show all events.",
  sync_group: "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action: "Tip: Use Navigate with #popup-name to open a Bubble Card popup.",
  double_tap_action: "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen)."
};
let ii = class extends Z {
  constructor() {
    super("custom:unifi-protect-timeline-card");
  }
  getLabel(e) {
    return Or[e] ?? e;
  }
  getHelper(e) {
    return Dr[e];
  }
  getWarnings(e) {
    return e.enable_zoom !== !1 && U(e.double_tap_action) ? [Ei] : [];
  }
  emitConfigValues(e) {
    var r, a;
    const t = { ...e }, i = this._config.mode ?? "single", s = t.mode ?? i;
    i !== "multi" && s === "multi" ? (t.cameras = Array.isArray(t.cameras) && t.cameras.length > 0 ? t.cameras : (r = this._config.cameras) != null && r.length ? this._config.cameras : this._config.camera ? [this._config.camera] : [], t.camera = void 0) : i === "multi" && s === "single" && (t.camera = typeof t.camera == "string" && t.camera ? t.camera : this._config.camera || ((a = this._config.cameras) == null ? void 0 : a[0]) || "", t.cameras = void 0), (t.detections_view === "strip" || t.detections_view === "list") && (t.show_event_drawer = t.detections_view === "list"), super.emitConfigValues(t);
  }
  getFormData(e) {
    const t = e.mode ?? "single";
    return t === "single" ? {
      mode: t,
      camera: e.camera ?? "",
      title: e.title ?? ""
    } : {
      mode: t,
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      title: e.title ?? ""
    };
  }
  getSchema(e, t, i) {
    const s = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: nt }
        }
      },
      s === "single" ? {
        name: "camera",
        selector: j(t, !1)
      } : {
        name: "cameras",
        selector: j(t, !0)
      },
      { name: "title", selector: { text: {} } }
    ];
  }
  renderAfterForm() {
    const e = this._config, t = e.mode ?? "single", i = Pe(e), s = kt(e), r = Ss(e, s), a = rt(e), n = [
      ...t === "multi" ? [{ name: "show_live_grid", selector: { boolean: {} } }] : [],
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: Mi }
        }
      },
      { name: "enable_zoom", selector: { boolean: {} } }
    ], o = {
      show_live_grid: !!e.show_live_grid,
      aspect_ratio: e.aspect_ratio ?? "16:9",
      enable_zoom: e.enable_zoom !== !1
    }, c = [
      { name: "timeline_collapsed", selector: { boolean: {} } },
      {
        name: "default_zoom",
        selector: {
          select: { mode: "dropdown", options: Dt }
        }
      },
      {
        name: "timeline_height",
        selector: {
          number: {
            min: 80,
            max: 500,
            step: 10,
            mode: "slider",
            unit_of_measurement: "px"
          }
        }
      }
    ], m = {
      timeline_collapsed: !!e.timeline_collapsed,
      default_zoom: e.default_zoom ?? "1h",
      timeline_height: e.timeline_height ?? 150
    }, d = [
      {
        name: "visible_filters",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: tt
          }
        }
      },
      {
        name: "default_filters",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: tt
          }
        }
      }
    ], l = {
      visible_filters: e.visible_filters ?? me,
      default_filters: e.default_filters ?? []
    }, u = [
      {
        name: "detections_view",
        selector: {
          select: { mode: "dropdown", options: Ar }
        }
      },
      { name: "group_overlapping_events", selector: { boolean: {} } }
    ], p = {
      detections_view: e.detections_view ?? (e.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: e.group_overlapping_events !== !1
    }, f = [
      { name: "tap_action", selector: { ui_action: {} } },
      { name: "hold_action", selector: { ui_action: {} } },
      { name: "double_tap_action", selector: { ui_action: {} } }
    ], y = {
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    }, _ = [
      { name: "sync_group", selector: we(this._syncGroups) },
      {
        name: "playback_quality",
        selector: {
          select: { mode: "dropdown", options: Ft }
        }
      }
    ], E = {
      sync_group: e.sync_group ?? "",
      playback_quality: e.playback_quality ?? "auto"
    };
    return h`
      ${r ? h`
            <div class="editor-warning editor-warning-inline" role="alert">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.alertCircle}></path>
              </svg>
              <div class="editor-warning-body">
                <span>
                  Multiple cameras are configured, but <strong>Camera name / switcher</strong> isn't enabled in your viewer overlay controls, so you won't be able to switch cameras outside fullscreen.
                </span>
                <button
                  type="button"
                  class="editor-warning-btn"
                  @click=${() => this.emitConfigValues(ks(s))}
                >
                  Add to Top left
                </button>
              </div>
            </div>
          ` : v}
      <div class="upt-panels">
        <details class="upt-expand" open>
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.formatList}></path>
              </svg>
              <span>Sections &amp; Order</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-sections-order-editor
              .value=${i}
              .configurableSections=${zr}
              @sections-changed=${(T) => {
      this.emitConfigValues({
        sections: T.detail.sections,
        show_video: void 0,
        show_timeline: void 0,
        show_controls: void 0,
        show_events: void 0,
        show_filmstrip: void 0
      });
    }}
            >
              <div slot="settings-video">
                ${this.renderSubForm(n, o)}
              </div>
              <div slot="settings-timeline">
                ${this.renderSubForm(c, m)}
              </div>
              <div slot="settings-filters">
                ${this.renderSubForm(d, l)}
              </div>
              <div slot="settings-events">
                ${this.renderSubForm(u, p)}
              </div>
            </upt-sections-order-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.cctv}></path>
              </svg>
              <span>Controls when idle</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${s.inactive}
              emptyHint="No controls shown at rest — viewer stays completely clean."
              @zones-changed=${(T) => {
      this.emitConfigValues({ inactive_controls: T.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.magnifyPlus}></path>
              </svg>
              <span>Controls on hover / tap</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${s.active}
              emptyHint="No hover/tap zones — idle controls remain static without flickering."
              @zones-changed=${(T) => {
      this.emitConfigValues({ active_controls: T.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.fullscreen}></path>
              </svg>
              <span>Controls in fullscreen</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .controlOptions=${Ti}
              .value=${a}
              emptyHint="No custom fullscreen zones — only the Exit Fullscreen safety button will appear."
              hint="Exit Fullscreen is always kept available as a safety hatch if omitted."
              @zones-changed=${(T) => {
      this.emitConfigValues({ fullscreen_controls: T.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.gestureTap}></path>
              </svg>
              <span>Interactions</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            ${this.renderSubForm(f, y)}
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.timeline}></path>
              </svg>
              <span>Playback &amp; Sync</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            ${this.renderSubForm(_, E)}
          </div>
        </details>
      </div>
    `;
  }
};
ii = Pr([
  P("unifi-protect-timeline-card-editor")
], ii);
var Fr = Object.getOwnPropertyDescriptor, Ze = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Fr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(r) || r);
  return r;
};
const Lr = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" }
], Be = {
  title: "Title (optional)",
  camera: "Camera",
  cameras: "Cameras",
  mode: "View mode",
  sync_group: "Sync group (optional)",
  aspect_ratio: "Aspect ratio",
  playback_quality: "Playback quality",
  enable_zoom: "Enable pinch & double-tap zoom",
  show_live_grid: "Show multi-camera live grid",
  default_zoom: "Default zoom",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  visible_filters: "Visible detection filter chips",
  default_filters: "Default active filters",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections",
  max_height: "Max list height (px, 0 = unlimited)",
  max_events: "Max events shown (0 = unlimited)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, je = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for multi-camera display.",
  default_filters: "Pre-selected detection types when the card loads. Leave empty to show all events.",
  sync_group: "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action: "Use Navigate with #popup-name to open a Bubble Card popup directly.",
  double_tap_action: "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen)."
};
let si = class extends Z {
  constructor() {
    super("custom:unifi-protect-camera-card");
  }
  getLabel(e) {
    return Be[e] ?? e;
  }
  getHelper(e) {
    return je[e];
  }
  getWarnings(e) {
    return e.enable_zoom !== !1 && U(e.double_tap_action) ? [Ei] : [];
  }
  getFormData(e) {
    return {
      camera: e.camera ?? "",
      cameras: e.cameras && e.cameras.length > 0 ? e.cameras : e.camera ? [e.camera] : [],
      show_live_grid: !!e.show_live_grid,
      aspect_ratio: e.aspect_ratio ?? "16:9",
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action,
      enable_zoom: e.enable_zoom !== !1,
      sync_group: e.sync_group ?? "",
      playback_quality: e.playback_quality ?? "auto"
    };
  }
  getSchema(e, t, i) {
    return [
      e.show_live_grid ? {
        name: "cameras",
        selector: j(t, !0)
      } : {
        name: "camera",
        selector: j(t, !1)
      },
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: Mi }
        }
      },
      { name: "show_live_grid", selector: { boolean: {} } },
      {
        type: "expandable",
        title: "Interactions",
        icon: "mdi:gesture-tap",
        expanded: !0,
        schema: [
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } }
        ]
      },
      {
        type: "expandable",
        title: "Zoom, Sync & Playback",
        icon: "mdi:sync",
        schema: [
          { name: "enable_zoom", selector: { boolean: {} } },
          { name: "sync_group", selector: we(i) },
          {
            name: "playback_quality",
            selector: {
              select: { mode: "dropdown", options: Ft }
            }
          }
        ]
      }
    ];
  }
  renderAfterForm() {
    const e = St(this._config, {
      inactive: vi,
      active: gi
    }), t = rt(this._config);
    return h`
      <div class="upt-panels">
        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.cctv}></path>
              </svg>
              <span>Controls when idle</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${e.inactive}
              emptyHint="No controls shown at rest — viewer stays completely clean."
              @zones-changed=${(i) => {
      this.emitConfigValues({ inactive_controls: i.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.magnifyPlus}></path>
              </svg>
              <span>Controls on hover / tap</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${e.active}
              emptyHint="No hover/tap zones — idle controls remain static without flickering."
              @zones-changed=${(i) => {
      this.emitConfigValues({ active_controls: i.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${b.fullscreen}></path>
              </svg>
              <span>Controls in fullscreen</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${b.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .controlOptions=${Ti}
              .value=${t}
              emptyHint="No custom fullscreen zones — only the Exit Fullscreen safety button will appear."
              hint="Exit Fullscreen is always kept available as a safety hatch if omitted."
              @zones-changed=${(i) => {
      this.emitConfigValues({ fullscreen_controls: i.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>
      </div>
    `;
  }
};
si = Ze([
  P("unifi-protect-camera-card-editor")
], si);
let ri = class extends Z {
  constructor() {
    super("custom:unifi-protect-scrubber-card");
  }
  getLabel(e) {
    return Be[e] ?? e;
  }
  getHelper(e) {
    return je[e];
  }
  getFormData(e) {
    return {
      mode: e.mode ?? "single",
      camera: e.camera ?? "",
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      sync_group: e.sync_group ?? "",
      title: e.title ?? "",
      default_zoom: e.default_zoom ?? "1h",
      timeline_height: e.timeline_height ?? 150,
      timeline_collapsed: !!e.timeline_collapsed,
      playback_quality: e.playback_quality ?? "auto"
    };
  }
  getSchema(e, t, i) {
    const s = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: nt }
        }
      },
      s === "single" ? { name: "camera", selector: j(t, !1) } : { name: "cameras", selector: j(t, !0) },
      { name: "sync_group", selector: we(i) },
      {
        type: "expandable",
        title: "Timeline Options",
        icon: "mdi:timeline-clock-outline",
        schema: [
          { name: "title", selector: { text: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: Dt } }
          },
          {
            name: "timeline_height",
            selector: {
              number: {
                min: 80,
                max: 500,
                step: 10,
                mode: "slider",
                unit_of_measurement: "px"
              }
            }
          },
          { name: "timeline_collapsed", selector: { boolean: {} } },
          {
            name: "playback_quality",
            selector: { select: { mode: "dropdown", options: Ft } }
          }
        ]
      }
    ];
  }
};
ri = Ze([
  P("unifi-protect-scrubber-card-editor")
], ri);
let ai = class extends Z {
  constructor() {
    super("custom:unifi-protect-controls-card");
  }
  getLabel(e) {
    return Be[e] ?? e;
  }
  getHelper(e) {
    return je[e];
  }
  getFormData(e) {
    return {
      sync_group: e.sync_group ?? "",
      mode: e.mode ?? "single",
      camera: e.camera ?? "",
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      title: e.title ?? ""
    };
  }
  getSchema(e, t, i) {
    const s = e.mode ?? "single";
    return [
      { name: "sync_group", selector: we(i) },
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: nt }
        }
      },
      s === "single" ? { name: "camera", selector: j(t, !1) } : { name: "cameras", selector: j(t, !0) },
      { name: "title", selector: { text: {} } }
    ];
  }
};
ai = Ze([
  P("unifi-protect-controls-card-editor")
], ai);
let ni = class extends Z {
  constructor() {
    super("custom:unifi-protect-filters-card");
  }
  getLabel(e) {
    return Be[e] ?? e;
  }
  getHelper(e) {
    return je[e];
  }
  getFormData(e) {
    return {
      sync_group: e.sync_group ?? "",
      title: e.title ?? "",
      visible_filters: e.visible_filters ?? me,
      default_filters: e.default_filters ?? []
    };
  }
  getSchema(e, t, i) {
    return [
      { name: "sync_group", selector: we(i) },
      { name: "title", selector: { text: {} } },
      {
        name: "visible_filters",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: tt
          }
        }
      },
      {
        name: "default_filters",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: tt
          }
        }
      }
    ];
  }
};
ni = Ze([
  P("unifi-protect-filters-card-editor")
], ni);
let oi = class extends Z {
  constructor() {
    super("custom:unifi-protect-events-card");
  }
  getLabel(e) {
    return Be[e] ?? e;
  }
  getHelper(e) {
    return e === "tap_action" ? "Optional action executed after selecting an event (e.g., navigate to a Bubble Card #popup)." : je[e];
  }
  getFormData(e) {
    return {
      mode: e.mode ?? "single",
      camera: e.camera ?? "",
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      sync_group: e.sync_group ?? "",
      title: e.title ?? "",
      detections_view: e.detections_view ?? "strip",
      group_overlapping_events: e.group_overlapping_events !== !1,
      default_zoom: e.default_zoom ?? "6h",
      max_height: e.max_height ?? 360,
      max_events: e.max_events ?? 0,
      tap_action: e.tap_action
    };
  }
  getSchema(e, t, i) {
    const s = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: nt }
        }
      },
      s === "single" ? { name: "camera", selector: j(t, !1) } : { name: "cameras", selector: j(t, !0) },
      { name: "sync_group", selector: we(i) },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Display Options",
        icon: "mdi:format-list-bulleted",
        schema: [
          {
            name: "detections_view",
            selector: {
              select: { mode: "dropdown", options: Lr }
            }
          },
          { name: "group_overlapping_events", selector: { boolean: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: Dt } }
          },
          {
            name: "max_height",
            selector: {
              number: {
                min: 0,
                max: 1200,
                step: 20,
                mode: "box",
                unit_of_measurement: "px"
              }
            }
          },
          {
            name: "max_events",
            selector: {
              number: { min: 0, max: 500, step: 5, mode: "box" }
            }
          }
        ]
      },
      {
        type: "expandable",
        title: "Interactions",
        icon: "mdi:gesture-tap",
        schema: [{ name: "tap_action", selector: { ui_action: {} } }]
      }
    ];
  }
};
oi = Ze([
  P("unifi-protect-events-card-editor")
], oi);
var Ir = Object.defineProperty, Hr = Object.getOwnPropertyDescriptor, ot = (e, t, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Hr(t, i) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (s ? n(t, i, r) : n(r)) || r);
  return s && r && Ir(t, i, r), r;
};
let ge = class extends O {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.isFullscreen = !1, this.subscriberId = `upt_main_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new wi(
      (e) => {
        var i, s;
        const t = ((s = (i = this.session) == null ? void 0 : i.getActiveCamera()) == null ? void 0 : s.entity_id) ?? this.config.camera;
        _t(this, t ?? void 0, e, {
          tap_action: this.config.tap_action,
          hold_action: this.config.hold_action,
          double_tap_action: this.config.double_tap_action
        });
      },
      () => ({
        tap_action: this.config.tap_action,
        hold_action: this.config.hold_action,
        double_tap_action: this.config.double_tap_action
      }),
      () => this.isFullscreen
    );
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-timeline-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: st(e),
      mode: "single",
      sections: [...ie],
      default_zoom: "1h",
      playback_quality: "auto",
      detections_view: "strip",
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      enable_zoom: !0,
      aspect_ratio: "16:9"
    };
  }
  setConfig(e) {
    var s, r;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      detections_view: "strip",
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      enable_zoom: !0,
      aspect_ratio: "16:9",
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    var i, s;
    const e = Pe(this.config);
    let t = 0;
    return e.includes("video") && (t += 3), e.includes("timeline") && (t += (i = this.session) != null && i.state.timelineCollapsed ? 1 : 2), e.includes("controls") && (t += 1), e.includes("filters") && (t += 1), e.includes("events") && (t += (s = this.session) != null && s.state.drawerOpen ? 3 : 2), Math.max(2, t);
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto"
    };
  }
  connectedCallback() {
    super.connectedCallback(), this.syncSessionAttachment();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.detachSession(), this.gestureHandler.destroy();
  }
  updated(e) {
    e.has("hass") && this.hass && this.syncSessionAttachment();
  }
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  getResolvedControls() {
    return kt(this.config);
  }
  getSessionOptions() {
    const e = Pe(this.config), t = this.getResolvedControls(), i = L(t.inactive, "last_event") || L(t.active, "last_event"), s = e.includes("timeline") || e.includes("events") || e.includes("controls") || e.includes("filters") || i, r = e.includes("timeline") || e.includes("video"), a = this.config.detections_view ? this.config.detections_view === "list" : !!this.config.show_event_drawer;
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom,
      defaultFilters: this.config.default_filters,
      playbackQuality: this.config.playback_quality ?? "auto",
      drawerOpen: a,
      timelineCollapsed: !!this.config.timeline_collapsed,
      needsEvents: s,
      needsDataSource: !0,
      needsScrubTrack: r
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = ye(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  renderSection(e, t, i) {
    var c, m, d;
    const s = (c = this.session) == null ? void 0 : c.state, r = (m = this.session) == null ? void 0 : m.getActiveCamera(), a = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : me, n = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [], o = `${t ? "section-first" : ""} ${i ? "section-last" : ""}`.trim();
    if (e === "video") {
      const l = this.getResolvedControls(), u = rt(this.config), p = L(l.inactive, "last_event") || L(l.active, "last_event") || this.isFullscreen && L(u, "last_event"), f = U(this.config.tap_action), y = U(this.config.double_tap_action), _ = f || U(this.config.hold_action) || y, E = p ? ((d = this.session) == null ? void 0 : d.getLatestEvent(r == null ? void 0 : r.camera_id)) ?? null : null, T = this.session ? this.session.getActiveEventThumb(this.hass, n) : null;
      return h`
        <div
          class="video-tap-surface ${o} ${_ && !this.isFullscreen ? "clickable" : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${r}
            .cameras=${(s == null ? void 0 : s.cameras) ?? []}
            .cardTitle=${this.config.title ?? ""}
            .isLive=${(s == null ? void 0 : s.isLive) ?? !0}
            .playing=${(s == null ? void 0 : s.playing) ?? !0}
            .showLiveGrid=${!!((this.config.mode ?? (s == null ? void 0 : s.mode)) === "multi" && this.config.show_live_grid)}
            .playheadMs=${(s == null ? void 0 : s.playheadMs) ?? Date.now()}
            .playbackUrl=${(s == null ? void 0 : s.playbackUrl) ?? null}
            .downloadUrl=${(s == null ? void 0 : s.downloadUrl) ?? null}
            .previewThumbnailUrl=${T}
            .chunkStartMs=${(s == null ? void 0 : s.chunkStartMs) ?? 0}
            .chunkEndMs=${(s == null ? void 0 : s.chunkEndMs) ?? 0}
            .loadingChunk=${(s == null ? void 0 : s.loadingChunk) ?? !1}
            .footageGap=${(s == null ? void 0 : s.footageGap) ?? !1}
            .isScrubbing=${(s == null ? void 0 : s.isScrubbing) ?? !1}
            .seekSeq=${(s == null ? void 0 : s.seekSeq) ?? 0}
            .scrubTrackUrl=${(s == null ? void 0 : s.scrubTrackUrl) ?? null}
            .scrubTrackStartMs=${(s == null ? void 0 : s.scrubTrackStartMs) ?? 0}
            .scrubTrackEndMs=${(s == null ? void 0 : s.scrubTrackEndMs) ?? 0}
            .dataMode=${(s == null ? void 0 : s.dataMode) ?? "enhanced"}
            .activeChannel=${(s == null ? void 0 : s.activeChannel) ?? 0}
            .activeCameraId=${(r == null ? void 0 : r.camera_id) ?? ""}
            .mode=${this.config.mode ?? (s == null ? void 0 : s.mode) ?? "single"}
            .events=${(s == null ? void 0 : s.events) ?? []}
            .activeFilters=${(s == null ? void 0 : s.activeFilters) ?? ["all"]}
            .activeEventId=${(s == null ? void 0 : s.activeEventId) ?? null}
            .viewStart=${(s == null ? void 0 : s.viewStart) ?? Date.now() - 18e5}
            .viewEnd=${(s == null ? void 0 : s.viewEnd) ?? Date.now() + 18e5}
            .nowMs=${(s == null ? void 0 : s.nowMs) ?? Date.now()}
            .activeZoom=${s ? s.activeZoom : "1h"}
            .inactiveControls=${l.inactive}
            .activeControls=${l.active}
            .fullscreenControls=${u}
            .enableZoom=${this.config.enable_zoom !== !1}
            .lastEvent=${E}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .hasTapAction=${f}
            .hasDoubleTapAction=${y}
            @fullscreen-change=${($) => {
        this.isFullscreen = $.detail.fullscreen;
      }}
            @return-to-live=${() => {
        var $;
        return ($ = this.session) == null ? void 0 : $.returnToLive();
      }}
            @toggle-play-pause=${() => {
        var $;
        return ($ = this.session) == null ? void 0 : $.togglePlayPause();
      }}
            @skip-seconds=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.skipSeconds($.detail.deltaSeconds);
      }}
            @step-event=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.stepEvent($.detail.direction);
      }}
            @zoom-change=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.zoom($.detail.targetSpanMs);
      }}
            @select-zoom=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.zoom(R[$.detail.preset]);
      }}
            @step-zoom=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.stepZoom($.detail.direction);
      }}
            @scrub-move=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.scrubMove($.detail.playheadMs);
      }}
            @scrub-end=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.scrubEnd($.detail.playheadMs);
      }}
            @seek-time=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.seekTime($.detail.playheadMs, $.detail.cameraId);
      }}
            @select-event=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.selectEvent($.detail.event);
      }}
            @select-camera=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.selectCamera($.detail.cameraId);
      }}
            @playback-progress=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.reportPlaybackProgress($.detail.playheadMs);
      }}
            @chunk-ended=${($) => {
        var k;
        return (k = this.session) == null ? void 0 : k.reportChunkEnded($.detail.chunkEndMs);
      }}
            @video-error=${() => {
        var $;
        return ($ = this.session) == null ? void 0 : $.reportVideoError();
      }}
          ></upt-video-player>
        </div>
      `;
    }
    return e === "timeline" ? h`
        <upt-timeline-canvas
          class=${o}
          .cameras=${(s == null ? void 0 : s.cameras) ?? []}
          .activeCameraId=${(r == null ? void 0 : r.camera_id) ?? ""}
          .mode=${this.config.mode ?? (s == null ? void 0 : s.mode) ?? "single"}
          .events=${(s == null ? void 0 : s.events) ?? []}
          .activeFilters=${(s == null ? void 0 : s.activeFilters) ?? ["all"]}
          .activeEventId=${(s == null ? void 0 : s.activeEventId) ?? null}
          .viewStart=${(s == null ? void 0 : s.viewStart) ?? Date.now() - 18e5}
          .viewEnd=${(s == null ? void 0 : s.viewEnd) ?? Date.now() + 18e5}
          .playheadMs=${(s == null ? void 0 : s.playheadMs) ?? Date.now()}
          .nowMs=${(s == null ? void 0 : s.nowMs) ?? Date.now()}
          .isLive=${(s == null ? void 0 : s.isLive) ?? !0}
          .activeZoom=${s ? s.activeZoom : "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${(s == null ? void 0 : s.dataMode) ?? "enhanced"}
          .collapsed=${(s == null ? void 0 : s.timelineCollapsed) ?? !1}
          @toggle-collapse=${() => {
      var l;
      return (l = this.session) == null ? void 0 : l.toggleTimelineCollapsed();
    }}
          @zoom-change=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.zoom(l.detail.targetSpanMs);
    }}
          @select-zoom=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.zoom(R[l.detail.preset]);
    }}
          @step-zoom=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.stepZoom(l.detail.direction);
    }}
          @jump-to-time=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.seekTime(l.detail.timeMs);
    }}
          @return-to-live=${() => {
      var l;
      return (l = this.session) == null ? void 0 : l.returnToLive();
    }}
          @scrub-move=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.scrubMove(l.detail.playheadMs);
    }}
          @scrub-end=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.scrubEnd(l.detail.playheadMs);
    }}
          @seek-time=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.seekTime(l.detail.playheadMs, l.detail.cameraId);
    }}
          @select-event=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.selectEvent(l.detail.event);
    }}
        ></upt-timeline-canvas>
      ` : e === "controls" ? h`
        <upt-controls-bar
          class=${o}
          .isLive=${(s == null ? void 0 : s.isLive) ?? !0}
          .playing=${(s == null ? void 0 : s.playing) ?? !0}
          @skip-seconds=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.skipSeconds(l.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var l;
      return (l = this.session) == null ? void 0 : l.togglePlayPause();
    }}
          @step-event=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.stepEvent(l.detail.direction);
    }}
        ></upt-controls-bar>
      ` : e === "filters" ? h`
        <upt-filter-bar
          class=${o}
          .visibleFilters=${a}
          .activeFilters=${(s == null ? void 0 : s.activeFilters) ?? ["all"]}
          @filters-change=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.setFilters(l.detail.filters);
    }}
        ></upt-filter-bar>
      ` : e === "events" ? h`
        <upt-event-drawer
          class=${o}
          .visible=${!0}
          .listExpanded=${(s == null ? void 0 : s.drawerOpen) ?? !1}
          .events=${n}
          .cameras=${(s == null ? void 0 : s.cameras) ?? []}
          .showCameraName=${(this.config.mode ?? (s == null ? void 0 : s.mode)) === "multi"}
          .activeEventId=${(s == null ? void 0 : s.activeEventId) ?? null}
          @select-event=${(l) => {
      var u;
      return (u = this.session) == null ? void 0 : u.selectEvent(l.detail.event);
    }}
          @toggle-drawer=${() => {
      var l;
      return (l = this.session) == null ? void 0 : l.toggleDrawer();
    }}
        ></upt-event-drawer>
      ` : v;
  }
  render() {
    var s;
    const e = (s = this.session) == null ? void 0 : s.state, t = Pe(this.config), i = (e == null ? void 0 : e.dataMode) === "basic";
    return h`
      <ha-card class="card-shell">
        ${i ? h`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${b.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : v}
        ${t.map(
      (r, a) => this.renderSection(
        r,
        !i && a === 0,
        a === t.length - 1
      )
    )}
      </ha-card>
    `;
  }
};
ge.styles = [
  xe,
  I`
      .video-tap-surface {
        width: 100%;
        overflow: hidden;
      }

      .section-first {
        border-top-left-radius: var(--upt-radius, 12px);
        border-top-right-radius: var(--upt-radius, 12px);
        overflow: hidden;
      }

      .section-last {
        border-bottom-left-radius: var(--upt-radius, 12px);
        border-bottom-right-radius: var(--upt-radius, 12px);
      }

      .section-last:not(upt-timeline-canvas) {
        overflow: hidden;
      }

      upt-timeline-canvas.section-first {
        overflow: visible;
        --upt-scrubber-radius: var(--upt-radius, 12px) var(--upt-radius, 12px) 0 0;
      }

      upt-timeline-canvas.section-last {
        --upt-scrubber-radius: 0 0 var(--upt-radius, 12px) var(--upt-radius, 12px);
      }

      upt-timeline-canvas.section-first.section-last {
        --upt-scrubber-radius: var(--upt-radius, 12px);
      }

      .video-tap-surface.clickable {
        cursor: pointer;
      }
    `
];
ot([
  g({ attribute: !1 })
], ge.prototype, "hass", 2);
ot([
  S()
], ge.prototype, "config", 2);
ot([
  S()
], ge.prototype, "isFullscreen", 2);
ge = ot([
  P("unifi-protect-timeline-card")
], ge);
window.customCards = window.customCards || [];
window.customCards.some(
  (e) => e.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "Home Assistant-native UniFi Protect live view with reorderable sections, 8-zone modular overlays, floating zoom dropdown, filters, and sync_group support.",
  preview: !0
});
export {
  ge as UnifiProtectTimelineCard
};
