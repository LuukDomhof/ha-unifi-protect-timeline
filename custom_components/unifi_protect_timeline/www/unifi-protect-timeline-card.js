/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $e = globalThis, Ze = $e.ShadowRoot && ($e.ShadyCSS === void 0 || $e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ye = Symbol(), lt = /* @__PURE__ */ new WeakMap();
let It = class {
  constructor(t, i, s) {
    if (this._$cssResult$ = !0, s !== Ye) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Ze && t === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (t = lt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && lt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Xt = (e) => new It(typeof e == "string" ? e : e + "", void 0, Ye), L = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((s, a, r) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + e[r + 1], e[0]);
  return new It(i, e, Ye);
}, Wt = (e, t) => {
  if (Ze) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const s = document.createElement("style"), a = $e.litNonce;
    a !== void 0 && s.setAttribute("nonce", a), s.textContent = i.cssText, e.appendChild(s);
  }
}, ct = Ze ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const s of t.cssRules) i += s.cssText;
  return Xt(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Gt, defineProperty: Kt, getOwnPropertyDescriptor: Qt, getOwnPropertyNames: Jt, getOwnPropertySymbols: ei, getPrototypeOf: ti } = Object, Z = globalThis, dt = Z.trustedTypes, ii = dt ? dt.emptyScript : "", Fe = Z.reactiveElementPolyfillSupport, ce = (e, t) => e, Me = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ii : null;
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
} }, qe = (e, t) => !Gt(e, t), ht = { attribute: !0, type: String, converter: Me, reflect: !1, useDefault: !1, hasChanged: qe };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Z.litPropertyMetadata ?? (Z.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let J = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = ht) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const s = Symbol(), a = this.getPropertyDescriptor(t, s, i);
      a !== void 0 && Kt(this.prototype, t, a);
    }
  }
  static getPropertyDescriptor(t, i, s) {
    const { get: a, set: r } = Qt(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: a, set(n) {
      const c = a == null ? void 0 : a.call(this);
      r == null || r.call(this, n), this.requestUpdate(t, c, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ht;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ce("elementProperties"))) return;
    const t = ti(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ce("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ce("properties"))) {
      const i = this.properties, s = [...Jt(i), ...ei(i)];
      for (const a of s) this.createProperty(a, i[a]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [s, a] of i) this.elementProperties.set(s, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const a = this._$Eu(i, s);
      a !== void 0 && this._$Eh.set(a, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const a of s) i.unshift(ct(a));
    } else t !== void 0 && i.push(ct(t));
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
    return Wt(t, this.constructor.elementStyles), t;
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
    var r;
    const s = this.constructor.elementProperties.get(t), a = this.constructor._$Eu(t, s);
    if (a !== void 0 && s.reflect === !0) {
      const n = (((r = s.converter) == null ? void 0 : r.toAttribute) !== void 0 ? s.converter : Me).toAttribute(i, s.type);
      this._$Em = t, n == null ? this.removeAttribute(a) : this.setAttribute(a, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    var r, n;
    const s = this.constructor, a = s._$Eh.get(t);
    if (a !== void 0 && this._$Em !== a) {
      const c = s.getPropertyOptions(a), o = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((r = c.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? c.converter : Me;
      this._$Em = a;
      const l = o.fromAttribute(i, c.type);
      this[a] = l ?? ((n = this._$Ej) == null ? void 0 : n.get(a)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, s, a = !1, r) {
    var n;
    if (t !== void 0) {
      const c = this.constructor;
      if (a === !1 && (r = this[t]), s ?? (s = c.getPropertyOptions(t)), !((s.hasChanged ?? qe)(r, i) || s.useDefault && s.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(c._$Eu(t, s)))) return;
      this.C(t, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: s, reflect: a, wrapped: r }, n) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? i ?? this[t]), r !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (i = void 0), this._$AL.set(t, i)), a === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [r, n] of a) {
        const { wrapped: c } = n, o = this[r];
        c !== !0 || this._$AL.has(r) || o === void 0 || this.C(r, void 0, n, o);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), (s = this._$EO) == null || s.forEach((a) => {
        var r;
        return (r = a.hostUpdate) == null ? void 0 : r.call(a);
      }), this.update(i)) : this._$EM();
    } catch (a) {
      throw t = !1, this._$EM(), a;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var i;
    (i = this._$EO) == null || i.forEach((s) => {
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
J.elementStyles = [], J.shadowRootOptions = { mode: "open" }, J[ce("elementProperties")] = /* @__PURE__ */ new Map(), J[ce("finalized")] = /* @__PURE__ */ new Map(), Fe == null || Fe({ ReactiveElement: J }), (Z.reactiveElementVersions ?? (Z.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de = globalThis, pt = (e) => e, Te = de.trustedTypes, ut = Te ? Te.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Ot = "$lit$", R = `lit$${Math.random().toFixed(9).slice(2)}$`, Dt = "?" + R, si = `<${Dt}>`, W = document, pe = () => W.createComment(""), ue = (e) => e === null || typeof e != "object" && typeof e != "function", Xe = Array.isArray, ai = (e) => Xe(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Le = `[ 	
\f\r]`, oe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, mt = /-->/g, ft = />/g, Y = RegExp(`>|${Le}(?:([^\\s"'>=/]+)(${Le}*=${Le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), vt = /'/g, bt = /"/g, Ft = /^(?:script|style|textarea|title)$/i, ri = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), p = ri(1), ie = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), gt = /* @__PURE__ */ new WeakMap(), q = W.createTreeWalker(W, 129);
function Lt(e, t) {
  if (!Xe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ut !== void 0 ? ut.createHTML(t) : t;
}
const ni = (e, t) => {
  const i = e.length - 1, s = [];
  let a, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = oe;
  for (let c = 0; c < i; c++) {
    const o = e[c];
    let l, h, d = -1, u = 0;
    for (; u < o.length && (n.lastIndex = u, h = n.exec(o), h !== null); ) u = n.lastIndex, n === oe ? h[1] === "!--" ? n = mt : h[1] !== void 0 ? n = ft : h[2] !== void 0 ? (Ft.test(h[2]) && (a = RegExp("</" + h[2], "g")), n = Y) : h[3] !== void 0 && (n = Y) : n === Y ? h[0] === ">" ? (n = a ?? oe, d = -1) : h[1] === void 0 ? d = -2 : (d = n.lastIndex - h[2].length, l = h[1], n = h[3] === void 0 ? Y : h[3] === '"' ? bt : vt) : n === bt || n === vt ? n = Y : n === mt || n === ft ? n = oe : (n = Y, a = void 0);
    const f = n === Y && e[c + 1].startsWith("/>") ? " " : "";
    r += n === oe ? o + si : d >= 0 ? (s.push(l), o.slice(0, d) + Ot + o.slice(d) + R + f) : o + R + (d === -2 ? c : f);
  }
  return [Lt(e, r + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class me {
  constructor({ strings: t, _$litType$: i }, s) {
    let a;
    this.parts = [];
    let r = 0, n = 0;
    const c = t.length - 1, o = this.parts, [l, h] = ni(t, i);
    if (this.el = me.createElement(l, s), q.currentNode = this.el.content, i === 2 || i === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (a = q.nextNode()) !== null && o.length < c; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const d of a.getAttributeNames()) if (d.endsWith(Ot)) {
          const u = h[n++], f = a.getAttribute(d).split(R), w = /([.?@])?(.*)/.exec(u);
          o.push({ type: 1, index: r, name: w[2], strings: f, ctor: w[1] === "." ? li : w[1] === "?" ? ci : w[1] === "@" ? di : Ee }), a.removeAttribute(d);
        } else d.startsWith(R) && (o.push({ type: 6, index: r }), a.removeAttribute(d));
        if (Ft.test(a.tagName)) {
          const d = a.textContent.split(R), u = d.length - 1;
          if (u > 0) {
            a.textContent = Te ? Te.emptyScript : "";
            for (let f = 0; f < u; f++) a.append(d[f], pe()), q.nextNode(), o.push({ type: 2, index: ++r });
            a.append(d[u], pe());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Dt) o.push({ type: 2, index: r });
      else {
        let d = -1;
        for (; (d = a.data.indexOf(R, d + 1)) !== -1; ) o.push({ type: 7, index: r }), d += R.length - 1;
      }
      r++;
    }
  }
  static createElement(t, i) {
    const s = W.createElement("template");
    return s.innerHTML = t, s;
  }
}
function se(e, t, i = e, s) {
  var n, c;
  if (t === ie) return t;
  let a = s !== void 0 ? (n = i._$Co) == null ? void 0 : n[s] : i._$Cl;
  const r = ue(t) ? void 0 : t._$litDirective$;
  return (a == null ? void 0 : a.constructor) !== r && ((c = a == null ? void 0 : a._$AO) == null || c.call(a, !1), r === void 0 ? a = void 0 : (a = new r(e), a._$AT(e, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = a : i._$Cl = a), a !== void 0 && (t = se(e, a._$AS(e, t.values), a, s)), t;
}
class oi {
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
    const { el: { content: i }, parts: s } = this._$AD, a = ((t == null ? void 0 : t.creationScope) ?? W).importNode(i, !0);
    q.currentNode = a;
    let r = q.nextNode(), n = 0, c = 0, o = s[0];
    for (; o !== void 0; ) {
      if (n === o.index) {
        let l;
        o.type === 2 ? l = new we(r, r.nextSibling, this, t) : o.type === 1 ? l = new o.ctor(r, o.name, o.strings, this, t) : o.type === 6 && (l = new hi(r, this, t)), this._$AV.push(l), o = s[++c];
      }
      n !== (o == null ? void 0 : o.index) && (r = q.nextNode(), n++);
    }
    return q.currentNode = W, a;
  }
  p(t) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, i), i += s.strings.length - 2) : s._$AI(t[i])), i++;
  }
}
class we {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, i, s, a) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = s, this.options = a, this._$Cv = (a == null ? void 0 : a.isConnected) ?? !0;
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
    t = se(this, t, i), ue(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== ie && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ai(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && ue(this._$AH) ? this._$AA.nextSibling.data = t : this.T(W.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: i, _$litType$: s } = t, a = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = me.createElement(Lt(s.h, s.h[0]), this.options)), s);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === a) this._$AH.p(i);
    else {
      const n = new oi(a, this), c = n.u(this.options);
      n.p(i), this.T(c), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = gt.get(t.strings);
    return i === void 0 && gt.set(t.strings, i = new me(t)), i;
  }
  k(t) {
    Xe(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, a = 0;
    for (const r of t) a === i.length ? i.push(s = new we(this.O(pe()), this.O(pe()), this, this.options)) : s = i[a], s._$AI(r), a++;
    a < i.length && (this._$AR(s && s._$AB.nextSibling, a), i.length = a);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); t !== this._$AB; ) {
      const a = pt(t).nextSibling;
      pt(t).remove(), t = a;
    }
  }
  setConnected(t) {
    var i;
    this._$AM === void 0 && (this._$Cv = t, (i = this._$AP) == null || i.call(this, t));
  }
}
class Ee {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, s, a, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = i, this._$AM = a, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = m;
  }
  _$AI(t, i = this, s, a) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = se(this, t, i, 0), n = !ue(t) || t !== this._$AH && t !== ie, n && (this._$AH = t);
    else {
      const c = t;
      let o, l;
      for (t = r[0], o = 0; o < r.length - 1; o++) l = se(this, c[s + o], i, o), l === ie && (l = this._$AH[o]), n || (n = !ue(l) || l !== this._$AH[o]), l === m ? t = m : t !== m && (t += (l ?? "") + r[o + 1]), this._$AH[o] = l;
    }
    n && !a && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class li extends Ee {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class ci extends Ee {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class di extends Ee {
  constructor(t, i, s, a, r) {
    super(t, i, s, a, r), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = se(this, t, i, 0) ?? m) === ie) return;
    const s = this._$AH, a = t === m && s !== m || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, r = t !== m && (s === m || a);
    a && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class hi {
  constructor(t, i, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    se(this, t);
  }
}
const He = de.litHtmlPolyfillSupport;
He == null || He(me, we), (de.litHtmlVersions ?? (de.litHtmlVersions = [])).push("3.3.3");
const pi = (e, t, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? t;
  let a = s._$litPart$;
  if (a === void 0) {
    const r = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = a = new we(t.insertBefore(pe(), r), r, void 0, i ?? {});
  }
  return a._$AI(e), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const X = globalThis;
class I extends J {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = pi(i, this.renderRoot, this.renderOptions);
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
    return ie;
  }
}
var zt;
I._$litElement$ = !0, I.finalized = !0, (zt = X.litElementHydrateSupport) == null || zt.call(X, { LitElement: I });
const Ve = X.litElementPolyfillSupport;
Ve == null || Ve({ LitElement: I });
(X.litElementVersions ?? (X.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const O = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ui = { attribute: !0, type: String, converter: Me, reflect: !1, hasChanged: qe }, mi = (e = ui, t, i) => {
  const { kind: s, metadata: a } = i;
  let r = globalThis.litPropertyMetadata.get(a);
  if (r === void 0 && globalThis.litPropertyMetadata.set(a, r = /* @__PURE__ */ new Map()), s === "setter" && ((e = Object.create(e)).wrapped = !0), r.set(i.name, e), s === "accessor") {
    const { name: n } = i;
    return { set(c) {
      const o = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(n, o, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, e, c), c;
    } };
  }
  if (s === "setter") {
    const { name: n } = i;
    return function(c) {
      const o = this[n];
      t.call(this, c), this.requestUpdate(n, o, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function v(e) {
  return (t, i) => typeof i == "object" ? mi(e, t, i) : ((s, a, r) => {
    const n = a.hasOwnProperty(r);
    return a.constructor.createProperty(r, s), n ? Object.getOwnPropertyDescriptor(a, r) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function S(e) {
  return v({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fi = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ae(e, t) {
  return (i, s, a) => {
    const r = (n) => {
      var c;
      return ((c = n.renderRoot) == null ? void 0 : c.querySelector(e)) ?? null;
    };
    return fi(i, s, { get() {
      return r(this);
    } });
  };
}
const V = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, Ht = ["24h", "6h", "1h", "15m", "5m"], Vt = [
  "video",
  "timeline",
  "controls",
  "events"
], ee = 120 * 1e3, he = 2880 * 60 * 1e3, U = [0.5, 1, 2, 4, 8], G = [
  "person",
  "vehicle",
  "animal",
  "package",
  "face",
  "license_plate",
  "ring",
  "motion",
  "audio"
], T = {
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
}, x = {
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
  formatList: "M3 4h18v2H3V4m0 7h18v2H3v-2m0 7h18v2H3v-2Z",
  viewCarousel: "M2 7h4v10H2V7m5-2h10v14H7V5m11 2h4v10h-4V7Z",
  zoomIn: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z",
  zoomOut: "M19 13H5v-2h14v2Z",
  magnifyPlus: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14ZM12 10h-2v2H9v-2H7V9h2V7h1v2h2v1Z",
  timeline: "M2 5h14v2H2V5m4 6h16v2H6v-2m-4 6h12v2H2v-2Z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z",
  alertCircle: "M13 13h-2V7h2m0 10h-2v-2h2M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z"
}, vi = 60 * 1e3, Nt = 180 * 1e3, bi = 25 * 1e3, gi = 4 * 1e3, yi = 1500, wi = 5e3;
function B(e, t) {
  return t - e <= gi;
}
function Se(e, t, i, s = yi) {
  if (t <= 0 || i <= t) return !1;
  const a = Math.max(t, i - s);
  return e >= t && e <= a;
}
function yt(e, t, i = Nt) {
  const s = Math.max(0, Math.round(e));
  if (B(s, t))
    return null;
  const a = Math.min(t, s + Math.max(3e4, i));
  return a <= s ? null : { start: s, end: a };
}
function _i(e, t, i) {
  const s = Math.max(0, Math.round(i - wi)), a = Math.max(6e4, t - e);
  let r, n, c;
  a <= 5400 * 1e3 ? (r = 3600 * 1e3, n = 900 * 1e3, c = 4) : a <= 14400 * 1e3 ? (r = 10800 * 1e3, n = 1800 * 1e3, c = 8) : (r = 360 * 60 * 1e3, n = 3600 * 1e3, c = 20);
  const o = Math.min(s, (e + t) / 2);
  let l = Math.max(
    0,
    Math.floor((o - r / 2) / n) * n
  ), h = Math.min(s, l + r);
  return h - l < r && h === s && (l = Math.max(0, Math.floor((s - r) / n) * n), h = s), h === s && (h = Math.floor(s / 3e4) * 3e4), h - l < 6e4 ? null : {
    start: Math.round(l),
    end: Math.round(h),
    fps: c
  };
}
function xi(e, t, i) {
  return B(t, i) ? !1 : t - e <= bi;
}
function wt(e, t, i) {
  var c;
  const s = (i == null ? void 0 : i.high_channel) ?? 0, a = (i == null ? void 0 : i.scrub_channel) ?? s, r = (i == null ? void 0 : i.channels) ?? [], n = ((c = r.find((o) => o.enabled && o.name.toLowerCase().includes("medium"))) == null ? void 0 : c.id) ?? (r.length > 1 ? r[1].id : s);
  switch (t) {
    case "high":
      return s;
    case "medium":
      return n;
    case "low":
      return a;
    case "auto":
    default:
      return e === "scrub" ? a : s;
  }
}
const Ce = [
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
function te(e) {
  const t = Ce.indexOf(e);
  return t === -1 ? Ce.length : t;
}
function re(e) {
  const t = [];
  for (const i of e.smart_detect_types)
    t.includes(i) || t.push(i);
  return t.includes(e.type) || t.push(e.type), t.sort((i, s) => te(i) - te(s));
}
function j(e) {
  const t = re(e);
  for (const i of Ce)
    if (t.includes(i)) return i;
  return e.type;
}
function $i(e, t = ["all"]) {
  const i = [];
  if (e.smart_detect_types.length > 0) {
    for (const r of e.smart_detect_types)
      i.includes(r) || i.push(r);
    e.type !== "motion" && !i.includes(e.type) && i.push(e.type);
  } else
    i.push(e.type);
  const s = t.length === 0 || t.includes("all"), a = s ? i : i.filter((r) => t.includes(r));
  return a.length > 0 ? a : s ? [e.type] : re(e).filter((r) => t.includes(r));
}
const Si = 22;
function ki(e, t, i, s, a, r = Si) {
  const n = Math.max(1, s - i), c = Math.max(1, a), o = /* @__PURE__ */ new Map();
  for (const h of e) {
    if (h.end < i || h.start > s) continue;
    const d = Math.max(h.start, i), u = Math.max(d, Math.min(h.end, s)), f = Math.max(0, (d - i) / n * 100), w = (u - d) / n * 100, g = w / 100 * c, _ = g >= r, C = $i(h, t);
    for (const E of C) {
      const Q = o.get(E) ?? [];
      Q.push({
        event: h,
        type: E,
        leftPct: f,
        widthPct: w,
        widthPx: g,
        showIcon: _
      }), o.set(E, Q);
    }
  }
  const l = [];
  for (const h of Ce) {
    const d = o.get(h);
    !d || d.length === 0 || l.push({
      type: h,
      hasIcons: d.some((u) => u.showIcon),
      segments: d
    });
  }
  return l;
}
function Mi(e, t) {
  const i = Math.min(e.end, t.end) - Math.max(e.start, t.start);
  if (i <= 0) return 0;
  const s = Math.max(1, e.end - e.start), a = Math.max(1, t.end - t.start);
  return i / Math.min(s, a);
}
function Ti(e, t = 0.5) {
  const i = Ge(e), s = [];
  for (const a of i) {
    const r = j(a);
    let n = null;
    for (let c = s.length - 1; c >= 0; c--) {
      const o = s[c];
      if (o.cameraId !== a.camera_id || a.start > o.end) continue;
      if (o.members.some((h) => j(h) === r ? !1 : Mi(h, a) >= t)) {
        n = o;
        break;
      }
    }
    n ? (n.members.push(a), n.start = Math.min(n.start, a.start), n.end = Math.max(n.end, a.end), n.primaryTypes.add(r)) : s.push({
      cameraId: a.camera_id,
      members: [a],
      start: a.start,
      end: a.end,
      primaryTypes: /* @__PURE__ */ new Set([r])
    });
  }
  return s.map((a) => {
    var f, w;
    const r = /* @__PURE__ */ new Set();
    for (const g of a.members)
      for (const _ of re(g))
        r.add(_);
    const n = Array.from(r).sort(
      (g, _) => te(g) - te(_)
    ), c = [...a.members].sort((g, _) => {
      const C = te(j(g)) - te(j(_));
      if (C !== 0) return C;
      const E = +!!_.thumbnail_url - +!!g.thumbnail_url;
      return E !== 0 ? E : _.end - _.start - (g.end - g.start);
    })[0], o = c.thumbnail_url ?? ((f = a.members.find((g) => !!g.thumbnail_url)) == null ? void 0 : f.thumbnail_url) ?? null, l = c.media_content_id ?? ((w = a.members.find((g) => !!g.media_content_id)) == null ? void 0 : w.media_content_id) ?? null, h = a.members.filter((g) => j(g) !== "motion" && g.score !== null).map((g) => g.score), d = a.members.filter((g) => g.score !== null).map((g) => g.score), u = h.length > 0 ? Math.max(...h) : d.length > 0 ? Math.max(...d) : null;
    return {
      id: c.id,
      camera_id: c.camera_id,
      entity_id: c.entity_id,
      type: n[0] ?? c.type,
      smart_detect_types: n.filter((g) => g !== "motion"),
      start: a.start,
      end: a.end,
      score: u,
      thumbnail_url: o,
      media_content_id: l,
      merged_types: n,
      member_event_ids: a.members.map((g) => g.id)
    };
  }).sort((a, r) => a.start - r.start);
}
function Ci(e, t) {
  return t.length === 0 || t.includes("all") ? !0 : re(e).some((s) => t.includes(s));
}
function We(e, t) {
  return e.filter((i) => Ci(i, t));
}
function Ge(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e)
    t.set(i.id, i);
  return Array.from(t.values()).sort((i, s) => i.start - s.start);
}
function Ei(e, t, i, s) {
  const a = Ge(We(e, s));
  if (a.length === 0) return null;
  if (i === "prev") {
    for (let r = a.length - 1; r >= 0; r--)
      if (a[r].start < t - 1500)
        return a[r];
    return a[0].start < t ? a[0] : null;
  }
  for (let r = 0; r < a.length; r++)
    if (a[r].start > t + 1500)
      return a[r];
  return null;
}
const Pi = new Set(Vt), Ai = "button, a, input, select, textarea, .no-card-action";
function D(e) {
  return !!(e && e.action && e.action !== "none");
}
function Ke(e, t, i, s) {
  const a = i === "tap" ? s.tap_action : i === "hold" ? s.hold_action : s.double_tap_action;
  return D(a) ? (e.dispatchEvent(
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
function Pe(e) {
  const t = (e == null ? void 0 : e.states) ?? {}, i = (e == null ? void 0 : e.entities) ?? {}, s = Object.keys(i).filter((n) => {
    var c;
    return n.startsWith("camera.") && ((c = i[n]) == null ? void 0 : c.platform) === "unifiprotect";
  }).sort(), a = s.find((n) => n in t);
  return a || (s.length > 0 ? s[0] : Object.keys(t).filter((n) => n.startsWith("camera.")).sort()[0] ?? "");
}
function Ne(e) {
  const t = Array.isArray(e.sections) && e.sections.length > 0 ? e.sections : Vt, i = /* @__PURE__ */ new Set(), s = [];
  for (const a of t)
    Pi.has(a) && !i.has(a) && (i.add(a), s.push(a));
  return s.filter((a) => {
    if (a === "video" && e.show_video === !1 || a === "timeline" && e.show_timeline === !1 || a === "controls" && e.show_controls === !1) return !1;
    if (a === "events") {
      if (e.show_events === !1) return !1;
      const r = e.detections_view === "list" || !!e.show_event_drawer;
      if (e.show_events === void 0 && e.show_filmstrip === !1 && !r)
        return !1;
    }
    return !0;
  });
}
function zi(e, t, i, s) {
  return e === "never" ? i : e === "always" || s ? t : i;
}
function Ii(e, t = Date.now()) {
  const i = Math.max(0, Math.floor((t - e) / 1e3));
  if (i < 45) return "Just now";
  const s = Math.floor(i / 60);
  if (s < 60) return `${s}m ago`;
  const a = Math.floor(s / 60);
  return a < 24 ? `${a}h ago` : `${Math.floor(a / 24)}d ago`;
}
class Ut {
  constructor(t, i) {
    this.onAction = t, this.getActions = i, this.holdTimer = null, this.tapTimer = null, this.startX = 0, this.startY = 0, this.pointerDown = !1, this.holdFired = !1, this.movedTooFar = !1, this.handlePointerDown = (s) => {
      if (s.pointerType === "mouse" && s.button !== 0 || this.shouldIgnore(s)) return;
      this.pointerDown = !0, this.holdFired = !1, this.movedTooFar = !1, this.startX = s.clientX, this.startY = s.clientY, this.clearHoldTimer();
      const a = this.getActions();
      D(a.hold_action) && (this.holdTimer = globalThis.setTimeout(() => {
        this.holdTimer = null, this.pointerDown && !this.movedTooFar && (this.holdFired = !0, this.onAction("hold"));
      }, 500));
    }, this.handlePointerMove = (s) => {
      if (!this.pointerDown || this.movedTooFar) return;
      Math.hypot(s.clientX - this.startX, s.clientY - this.startY) > 8 && (this.movedTooFar = !0, this.clearHoldTimer());
    }, this.handlePointerUp = (s) => {
      if (this.clearHoldTimer(), !this.pointerDown || (this.pointerDown = !1, this.holdFired || this.movedTooFar || this.shouldIgnore(s)))
        return;
      const a = this.getActions(), r = D(a.double_tap_action), n = D(a.tap_action);
      if (!(!n && !r)) {
        if (!r) {
          this.onAction("tap");
          return;
        }
        if (this.tapTimer !== null) {
          globalThis.clearTimeout(this.tapTimer), this.tapTimer = null, this.onAction("double_tap");
          return;
        }
        this.tapTimer = globalThis.setTimeout(() => {
          this.tapTimer = null, n && this.onAction("tap");
        }, 260);
      }
    }, this.handlePointerCancel = () => {
      this.pointerDown = !1, this.movedTooFar = !1, this.holdFired = !1, this.clearHoldTimer();
    };
  }
  shouldIgnore(t) {
    const i = typeof t.composedPath == "function" ? t.composedPath() : [];
    for (const s of i)
      if (typeof Element < "u" && s instanceof Element && s.matches(Ai))
        return !0;
    return !1;
  }
  clearHoldTimer() {
    this.holdTimer !== null && (globalThis.clearTimeout(this.holdTimer), this.holdTimer = null);
  }
  destroy() {
    this.clearHoldTimer(), this.tapTimer !== null && (globalThis.clearTimeout(this.tapTimer), this.tapTimer = null);
  }
}
function Bt(e, t, i) {
  const s = i - t;
  return s <= 0 ? 0 : (e - t) / s;
}
function Oi(e, t, i) {
  return Math.round(t + e * (i - t));
}
const Ue = [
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
function Di(e, t, i) {
  const s = t - e;
  if (s <= 0 || i <= 0) return [];
  const a = Math.max(3, Math.floor(i / 110)), r = s / a, n = Ue.find((d) => d >= r) ?? Ue[Ue.length - 1], c = n / 4, o = new Date(e).getTimezoneOffset() * 60 * 1e3, l = Math.ceil((e - o) / c) * c + o, h = [];
  for (let d = l; d <= t; d += c) {
    const u = Math.abs((d - o) % n), f = u < 1e3 || Math.abs(n - u) < 1e3;
    h.push({
      time: d,
      ratio: Bt(d, e, t),
      major: f,
      label: f ? Fi(d, s) : ""
    });
  }
  return h;
}
function Fi(e, t) {
  const i = new Date(e), s = String(i.getHours()).padStart(2, "0"), a = String(i.getMinutes()).padStart(2, "0"), r = String(i.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && i.getSeconds() !== 0 ? `${s}:${a}:${r}` : s === "00" && a === "00" ? i.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${s}:${a}`;
}
function Rt(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function ke(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function je(e) {
  const t = Math.max(0, Math.round(e / 1e3));
  if (t < 60) return `${t}s`;
  const i = Math.floor(t / 60), s = t % 60;
  return s > 0 ? `${i}m ${s}s` : `${i}m`;
}
function Li(e) {
  const t = new Date(e), i = t.getFullYear(), s = String(t.getMonth() + 1).padStart(2, "0"), a = String(t.getDate()).padStart(2, "0");
  return `${i}-${s}-${a}`;
}
function Hi(e) {
  const t = new Date(e), i = String(t.getHours()).padStart(2, "0"), s = String(t.getMinutes()).padStart(2, "0");
  return `${i}:${s}`;
}
function Vi(e, t) {
  if (!e) return null;
  const i = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", s = /* @__PURE__ */ new Date(`${e}T${i}:00`);
  return Number.isNaN(s.getTime()) ? null : s.getTime();
}
function z(e, t) {
  const i = Math.max(ee, Math.min(he, t)), s = i / 2, a = Math.max(0, Math.round(e - s));
  return { start: a, end: Math.round(a + i) };
}
function _t(e, t = Date.now()) {
  const i = new Date(e), s = new Date(t), a = Rt(e);
  if (i.getFullYear() === s.getFullYear() && i.getMonth() === s.getMonth() && i.getDate() === s.getDate())
    return `Today • ${a}`;
  const n = new Date(s);
  return n.setDate(s.getDate() - 1), i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate() ? `Yesterday • ${a}` : `${i.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${a}`;
}
var Ni = Object.defineProperty, Ui = Object.getOwnPropertyDescriptor, y = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? Ui(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && Ni(t, i, a), a;
};
const Be = 1, Re = 5, Bi = 2.5, Ri = 3500, xt = 2500, ji = 300, $t = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "1:1": "1 / 1",
  "21:9": "21 / 9"
}, St = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%230a0c10'/%3E%3C/svg%3E";
let b = class extends I {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.previewThumbnailUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.isScrubbing = !1, this.seekSeq = 0, this.scrubTrackUrl = null, this.scrubTrackStartMs = 0, this.scrubTrackEndMs = 0, this.dataMode = "enhanced", this.activeChannel = 0, this.controlsVisibility = "auto", this.controlsStyle = "full", this.idleControls = "none", this.showCameraName = !1, this.showLiveBadge = !0, this.showZoomControls = !0, this.showLastEvent = !1, this.lastEvent = null, this.enableZoom = !0, this.aspectRatio = "16:9", this.interactiveTap = !1, this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.nowMs = Date.now(), this.activeZoom = "1h", this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.isFullscreen = !1, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.cardControlsVisible = !1, this.zoomScale = 1, this.panX = 0, this.panY = 0, this.isPanningVideo = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.pendingMainSeekSec = null, this.pendingScrubSeekSec = null, this.videoPointers = /* @__PURE__ */ new Map(), this.videoPinchStartDist = 0, this.videoPinchStartScale = 1, this.videoPinchStartPanX = 0, this.videoPinchStartPanY = 0, this.videoPinchStartMidX = 0, this.videoPinchStartMidY = 0, this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoPanStartX = 0, this.videoPanStartY = 0, this.videoPanOriginX = 0, this.videoPanOriginY = 0, this.videoDidMove = !1, this.lastVideoTapTime = 0, this.lastVideoTapX = 0, this.lastVideoTapY = 0, this.fsHudHovered = !1, this.cardHudHovered = !1, this.boundFullscreenChange = () => {
      const e = this.isNativeFullscreenOnRoot;
      if (this.isFullscreen = e, e)
        this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls();
      else {
        if (this.nativeFsRequestedAt > 0 && Date.now() - this.nativeFsRequestedAt < 400) {
          this.nativeFsRequestedAt = 0, this.enterPseudoFullscreen();
          return;
        }
        this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.clearFsHideTimer();
      }
    }, this.boundKeyDown = (e) => {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
        e.key === "Escape" && (this.cameraMenuOpen || this.speedMenuOpen) && (this.cameraMenuOpen = !1, this.speedMenuOpen = !1);
        return;
      }
      if (e.key === "Escape") {
        if (this.cameraMenuOpen || this.speedMenuOpen) {
          this.cameraMenuOpen = !1, this.speedMenuOpen = !1;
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
    }, this.handleRootPointerEnter = (e) => {
      this.fullscreenActive || this.controlsVisibility !== "auto" || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerMove = (e) => {
      this.fullscreenActive || this.controlsVisibility !== "auto" || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerLeave = (e) => {
      this.fullscreenActive || this.controlsVisibility !== "auto" || e.pointerType === "touch" || (this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(this.cameraMenuOpen || this.speedMenuOpen) && (this.cardLeaveTimer !== void 0 && window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = window.setTimeout(() => {
        this.cardLeaveTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
      }, ji)));
    }, this.stopOverlayPointer = (e) => {
      e.stopPropagation(), !this.fullscreenActive && this.controlsVisibility === "auto" && this.revealCardControls();
    }, this.nativeFsRequestedAt = 0, this.handleRootClick = () => {
      this.enableZoom || this.fullscreenActive || this.interactiveTap || this.controlsVisibility !== "auto" || (this.cardControlsVisible && !this.isLive ? (this.emitTogglePlayPause(), this.revealCardControls()) : this.cardControlsVisible ? (this.clearCardTimers(), this.cardControlsVisible = !1) : this.revealCardControls(3e3));
    };
  }
  get fullscreenActive() {
    return this.isFullscreen || this.pseudoFullscreen;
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
    ), document.removeEventListener("keydown", this.boundKeyDown), this.clearFsHideTimer(), this.clearCardTimers(), this.singleTapTimer && window.clearTimeout(this.singleTapTimer);
  }
  clearCardTimers() {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0);
  }
  scheduleCardHide(e = xt) {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(this.controlsVisibility !== "auto" || this.fullscreenActive || this.cameraMenuOpen || this.speedMenuOpen || this.cardHudHovered) && (this.cardHideTimer = window.setTimeout(() => {
      this.cardHideTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
    }, e));
  }
  revealCardControls(e = xt) {
    this.controlsVisibility !== "auto" || this.fullscreenActive || (this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0), this.cardControlsVisible = !0, this.scheduleCardHide(e));
  }
  updated(e) {
    var t;
    if (e.has("scrubTrackUrl") && (this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.pendingScrubSeekSec = null, this.scrubTrackUrl && this.scrubVideoEl && this.scrubVideoEl.load()), e.has("playbackUrl") && (this.pendingMainSeekSec = null, !this.isLive && this.playbackUrl ? (this.videoBuffering = !0, this.hasVideoFrame = !1, this.videoEl && this.syncVideoOffsetAndPlay()) : (this.videoBuffering = !1, this.hasVideoFrame = !1)), e.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.holdScrubFrame = !1, this.pendingMainSeekSec = null, this.videoEl && this.videoEl.pause()), e.has("footageGap") && this.footageGap && (this.holdScrubFrame = !1), e.has("camera")) {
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
    return !!this.playbackUrl && this.hasVideoFrame && Se(this.playheadMs, this.chunkStartMs, this.chunkEndMs);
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
        const a = e;
        i === "scrub" && typeof a.fastSeek == "function" ? a.fastSeek(s) : e.currentTime = s;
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
    this.clearFsHideTimer(), !(!this.fullscreenActive || this.fsHudHovered || this.fsTimelineOpen || this.cameraMenuOpen || this.speedMenuOpen) && (this.fsHideTimer = window.setTimeout(() => {
      this.fullscreenActive && !this.fsHudHovered && !this.fsTimelineOpen && !this.cameraMenuOpen && !this.speedMenuOpen && (this.fsControlsVisible = !1);
    }, Ri));
  }
  toggleFsTimeline() {
    this.fsTimelineOpen = !this.fsTimelineOpen, this.fsControlsVisible = !0, this.fsTimelineOpen ? this.clearFsHideTimer() : this.scheduleFsHide();
  }
  exitPseudoFullscreen() {
    this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.clearFsHideTimer();
  }
  syncVideoOffsetAndPlay() {
    const e = this.videoEl;
    if (!e) return;
    e.playbackRate = U[this.speedIndex], e.muted = this.muted;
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
      Math.min(U.length - 1, Math.round(e))
    );
    this.speedIndex = t, this.videoEl && (this.videoEl.playbackRate = U[this.speedIndex]);
  }
  toggleSpeedMenu() {
    this.speedMenuOpen = !this.speedMenuOpen, this.speedMenuOpen ? (this.cameraMenuOpen = !1, this.clearFsHideTimer()) : this.scheduleFsHide();
  }
  toggleMute() {
    this.muted = !this.muted, this.videoEl && (this.videoEl.muted = this.muted);
  }
  enterPseudoFullscreen() {
    this.pseudoFullscreen = !0, this.fsTimelineOpen = !1, this.revealFsControls();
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
          window.clearTimeout(i), !t && (t = !0, this.isNativeFullscreenOnRoot ? (this.isFullscreen = !0, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls()) : this.enterPseudoFullscreen());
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
    const a = Math.max(0, (i - 1) * s.clientWidth / 2), r = Math.max(0, (i - 1) * s.clientHeight / 2);
    return {
      x: Math.max(-a, Math.min(a, e)),
      y: Math.max(-r, Math.min(r, t))
    };
  }
  setZoomAtPoint(e, t, i) {
    const s = Math.max(
      Be,
      Math.min(Re, Math.round(e * 100) / 100)
    );
    if (s <= 1.02) {
      this.zoomScale = 1, this.panX = 0, this.panY = 0;
      return;
    }
    const a = this.viewportEl, r = this.zoomScale || 1, n = s / r;
    let c = this.panX * n, o = this.panY * n;
    if (a && t !== void 0 && i !== void 0) {
      const h = a.getBoundingClientRect(), d = t - (h.left + h.width / 2), u = i - (h.top + h.height / 2);
      c = d - (d - this.panX) * n, o = u - (u - this.panY) * n;
    }
    const l = this.clampPan(c, o, s);
    this.zoomScale = s, this.panX = l.x, this.panY = l.y;
  }
  stepZoom(e) {
    const t = Math.round((this.zoomScale + e) * 2) / 2;
    this.setZoomAtPoint(t);
  }
  resetZoom() {
    this.zoomScale = 1, this.panX = 0, this.panY = 0;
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
    if (this.enableZoom && !(this.showLiveGrid && this.isLive && this.cameras.length > 1) && !(e.pointerType === "mouse" && e.button !== 0)) {
      if (e.pointerType === "mouse" && this.videoPointers.clear(), this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoPointers.size >= 2) {
        const s = Array.from(this.videoPointers.values());
        this.videoPinchStartDist = Math.max(
          12,
          Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y)
        ), this.videoPinchStartScale = this.zoomScale, this.videoPinchStartPanX = this.panX, this.videoPinchStartPanY = this.panY, this.videoPinchStartMidX = (s[0].x + s[1].x) / 2, this.videoPinchStartMidY = (s[0].y + s[1].y) / 2, this.videoGestureMode = "pinch", this.videoPanPointerId = null, this.videoDidMove = !0, this.isPanningVideo = !0, this.lastVideoTapTime = 0, this.singleTapTimer && window.clearTimeout(this.singleTapTimer);
        try {
          (t = this.viewportEl) == null || t.setPointerCapture(e.pointerId);
        } catch {
        }
        return;
      }
      if (this.videoGestureMode = "pan", this.videoPanPointerId = e.pointerId, this.videoPanStartX = e.clientX, this.videoPanStartY = e.clientY, this.videoPanOriginX = this.panX, this.videoPanOriginY = this.panY, this.videoDidMove = !1, this.zoomScale > 1.02)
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
      const a = Array.from(this.videoPointers.values()), r = Math.max(
        12,
        Math.hypot(a[1].x - a[0].x, a[1].y - a[0].y)
      ), n = (a[0].x + a[1].x) / 2, c = (a[0].y + a[1].y) / 2, o = Math.max(
        Be,
        Math.min(
          Re,
          this.videoPinchStartScale * (r / this.videoPinchStartDist)
        )
      );
      if (o <= 1.02) {
        this.zoomScale = 1, this.panX = 0, this.panY = 0;
        return;
      }
      const l = this.viewportEl;
      if (l) {
        const h = l.getBoundingClientRect(), d = this.videoPinchStartMidX - (h.left + h.width / 2), u = this.videoPinchStartMidY - (h.top + h.height / 2), f = o / this.videoPinchStartScale, w = d - (d - this.videoPinchStartPanX) * f + (n - this.videoPinchStartMidX), g = u - (u - this.videoPinchStartPanY) * f + (c - this.videoPinchStartMidY), _ = this.clampPan(w, g, o);
        this.zoomScale = Math.round(o * 100) / 100, this.panX = _.x, this.panY = _.y;
      }
      return;
    }
    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId || this.zoomScale <= 1)
      return;
    const t = e.clientX - this.videoPanStartX, i = e.clientY - this.videoPanStartY;
    if (!this.videoDidMove && Math.hypot(t, i) > 5) {
      this.videoDidMove = !0, this.isPanningVideo = !0;
      try {
        (s = this.viewportEl) == null || s.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    if (this.videoDidMove) {
      const a = this.clampPan(
        this.videoPanOriginX + t,
        this.videoPanOriginY + i,
        this.zoomScale
      );
      this.panX = a.x, this.panY = a.y;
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
    if (this.resetVideoGestureState(), t || !this.fullscreenActive && this.interactiveTap)
      return;
    const i = Date.now();
    if (this.enableZoom && i - this.lastVideoTapTime < 280 && Math.hypot(e.clientX - this.lastVideoTapX, e.clientY - this.lastVideoTapY) < 40) {
      this.singleTapTimer && (window.clearTimeout(this.singleTapTimer), this.singleTapTimer = void 0), this.lastVideoTapTime = 0, this.zoomScale > 1.05 ? this.resetZoom() : this.setZoomAtPoint(Bi, e.clientX, e.clientY), this.fullscreenActive && this.revealFsControls();
      return;
    }
    this.lastVideoTapTime = i, this.lastVideoTapX = e.clientX, this.lastVideoTapY = e.clientY, this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.singleTapTimer = window.setTimeout(() => {
      this.singleTapTimer = void 0, this.fullscreenActive ? (this.fsControlsVisible = !this.fsControlsVisible, this.fsControlsVisible ? this.scheduleFsHide() : this.clearFsHideTimer()) : this.controlsVisibility === "auto" ? this.cardControlsVisible && !this.isLive ? (this.emitTogglePlayPause(), this.revealCardControls()) : this.cardControlsVisible ? (this.clearCardTimers(), this.cardControlsVisible = !1) : this.revealCardControls(3e3) : this.isLive || this.emitTogglePlayPause();
    }, this.enableZoom ? 240 : 0);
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
    var r, n, c;
    const t = (e == null ? void 0 : e.entity_id) ?? "", i = t ? (n = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : n[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && i)
      return p`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${i}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const a = ((c = i == null ? void 0 : i.attributes) == null ? void 0 : c.entity_picture) ?? "";
    return p`
      <div class="mock-live-stage">
        ${a ? p`<img src=${a} alt=${(e == null ? void 0 : e.name) ?? "Camera"} draggable="false" />` : m}
        ${a ? m : p`
              <div class="cam-label">${(e == null ? void 0 : e.name) ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${e ? `${e.model || "UniFi Protect"} • ${e.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
              </div>
            `}
      </div>
    `;
  }
  renderZoomControls() {
    if (this.showLiveGrid && this.isLive && this.cameras.length > 1)
      return m;
    if (this.zoomScale <= 1.02)
      return p`
        <div class="zoom-controls">
          <button
            type="button"
            class="zoom-trigger-btn"
            aria-label="Zoom in video"
            title="Zoom in (or double-tap / pinch)"
            @click=${() => this.setZoomAtPoint(2)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${x.magnifyPlus}></path>
            </svg>
          </button>
        </div>
      `;
    const e = `${Number(this.zoomScale.toFixed(1))}x`;
    return p`
      <div class="zoom-controls">
        <div class="zoom-pill" role="group" aria-label="Video zoom controls">
          <button
            type="button"
            class="zoom-pill-btn"
            ?disabled=${this.zoomScale <= Be}
            aria-label="Zoom out video"
            title="Zoom out"
            @click=${() => this.stepZoom(-0.5)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${x.zoomOut}></path>
            </svg>
          </button>
          <button
            type="button"
            class="zoom-pill-label"
            aria-label="Reset video zoom to 1x"
            title="Reset zoom to 1x"
            @click=${this.resetZoom}
          >
            ${e}
          </button>
          <button
            type="button"
            class="zoom-pill-btn"
            ?disabled=${this.zoomScale >= Re}
            aria-label="Zoom in video"
            title="Zoom in"
            @click=${() => this.stepZoom(0.5)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${x.zoomIn}></path>
            </svg>
          </button>
          <button
            type="button"
            class="zoom-pill-btn"
            aria-label="Reset zoom"
            title="Reset zoom"
            @click=${this.resetZoom}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${x.close}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
  renderLastEventPill(e) {
    if (!this.showLastEvent || !this.lastEvent) return m;
    const t = j(this.lastEvent), i = T[t] ?? T.motion, s = Ii(this.lastEvent.start);
    return p`
      <div
        class="last-event-pill ${e ? "lifted" : ""}"
        style="--ev-color: ${i.color}"
        title=${`${i.label} at ${ke(this.lastEvent.start)}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${i.iconPath}></path>
        </svg>
        <span>${i.label} • ${s}</span>
      </div>
    `;
  }
  render() {
    const e = this.camera, t = this.isLive && this.showLiveGrid && this.cameras.length > 1, i = U[this.speedIndex], s = (e == null ? void 0 : e.name) || this.cardTitle || "UniFi Protect", a = this.cameras.length > 1, r = this.fullscreenActive, n = this.zoomScale > 1.02, c = !t && this.shouldShowScrubPreview(), o = this.isScrubbing && (this.isPlayheadInMainChunk() || this.isPlayheadInScrubTrack()), l = this.isScrubbing ? "SCRUBBING" : this.playing ? "PLAYBACK" : "PAUSED", h = this.cardControlsVisible || this.cameraMenuOpen || this.speedMenuOpen, d = r ? "full" : zi(
      this.controlsVisibility,
      this.controlsStyle,
      this.idleControls,
      h
    ), u = !r && this.controlsVisibility === "never", f = r ? !0 : d === "full" ? this.showCameraName || a : d === "minimal" ? this.showCameraName : u && this.showCameraName, w = r || d === "full" || d === "minimal", g = r || d === "full", _ = f || w, C = r ? !1 : d === "full" || d === "minimal" ? this.showLiveBadge || !this.isLive : u && (this.showLiveBadge || !this.isLive), E = this.enableZoom && (r ? !0 : d === "full" ? this.showZoomControls : this.zoomScale > 1.02), Q = !r && this.showLastEvent && !!this.lastEvent && (d !== "none" || u), ne = !r && this.aspectRatio !== "auto" && $t[this.aspectRatio] ? `aspect-ratio: ${$t[this.aspectRatio]};` : "";
    return p`
      <div
        class="player-root ${!r && this.aspectRatio === "auto" ? "ratio-auto" : ""} ${r ? "is-fullscreen" : ""} ${this.pseudoFullscreen ? "pseudo-fullscreen" : ""} ${r && !this.fsControlsVisible ? "hud-hidden" : ""}"
        style=${ne}
        @pointerenter=${this.handleRootPointerEnter}
        @pointermove=${this.handleRootPointerMove}
        @pointerleave=${this.handleRootPointerLeave}
        @click=${this.handleRootClick}
      >
        ${this.cameraMenuOpen || this.speedMenuOpen ? p`<div
              class="popover-backdrop"
              @pointerdown=${($) => $.stopPropagation()}
              @click=${($) => {
      $.stopPropagation(), this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.scheduleFsHide(), this.scheduleCardHide();
    }}
            ></div>` : m}

        ${_ ? p`
              <div
                class="top-overlay"
                @pointerenter=${() => {
      this.cardHudHovered = !0, this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0);
    }}
                @pointerleave=${() => {
      this.cardHudHovered = !1, this.scheduleCardHide();
    }}
              >
                <div class="cam-selector-wrap">
                  ${f ? a ? p`
                          <button
                            class="glass-pill"
                            type="button"
                            aria-haspopup="listbox"
                            aria-expanded=${String(this.cameraMenuOpen)}
                            aria-label="Switch camera"
                            @pointerdown=${this.stopOverlayPointer}
                            @click=${($) => {
      $.stopPropagation(), this.cameraMenuOpen = !this.cameraMenuOpen, this.cameraMenuOpen ? (this.speedMenuOpen = !1, this.clearFsHideTimer(), this.clearCardTimers()) : (this.scheduleFsHide(), this.scheduleCardHide());
    }}
                          >
                            <span
                              class="cam-status-dot ${(e == null ? void 0 : e.is_connected) === !1 ? "offline" : ""}"
                            ></span>
                            <span class="cam-name-text">${s}</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d=${x.chevronDown}></path>
                            </svg>
                          </button>
                          ${this.cameraMenuOpen ? p`
                                <div
                                  class="camera-popover"
                                  role="listbox"
                                  @pointerdown=${($) => $.stopPropagation()}
                                  @click=${($) => $.stopPropagation()}
                                >
                                  ${this.cameras.map(
      ($) => p`
                                      <button
                                        type="button"
                                        role="option"
                                        aria-selected=${String(
        $.camera_id === (e == null ? void 0 : e.camera_id)
      )}
                                        class="camera-option ${$.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                                        @click=${() => this.emitSelectCamera($.camera_id)}
                                      >
                                        <span class="camera-option-left">
                                          <span
                                            class="cam-status-dot ${$.is_connected ? "" : "offline"}"
                                          ></span>
                                          <span class="camera-option-name"
                                            >${$.name}</span
                                          >
                                        </span>
                                      </button>
                                    `
    )}
                                </div>
                              ` : m}
                        ` : p`
                          <div class="glass-pill">
                            <span
                              class="cam-status-dot ${(e == null ? void 0 : e.is_connected) === !1 ? "offline" : ""}"
                            ></span>
                            <span class="cam-name-text">${s}</span>
                          </div>
                        ` : m}
                </div>

                ${w ? p`
                      <div class="action-cluster">
                        ${g && !this.isLive ? p`
                              <button
                                type="button"
                                class="speed-btn ${this.speedMenuOpen ? "active" : i !== 1 ? "modified" : ""}"
                                aria-haspopup="dialog"
                                aria-expanded=${String(this.speedMenuOpen)}
                                @pointerdown=${this.stopOverlayPointer}
                                @click=${($) => {
      $.stopPropagation(), this.toggleSpeedMenu();
    }}
                                title="Adjust playback speed"
                                aria-label="Playback speed ${i}x"
                              >
                                ${i}x
                              </button>
                            ` : m}
                        ${g && !this.isLive && this.speedMenuOpen ? p`
                              <div
                                class="speed-popover"
                                role="dialog"
                                aria-label="Playback speed selector"
                                @pointerdown=${($) => $.stopPropagation()}
                                @click=${($) => $.stopPropagation()}
                              >
                                <div class="speed-popover-header">
                                  <span>Playback speed</span>
                                  <span class="speed-current-badge">${i}x</span>
                                </div>

                                <div class="speed-slider-shell">
                                  <div class="speed-track-bg"></div>
                                  <div
                                    class="speed-track-fill"
                                    style="width: ${(this.speedIndex / (U.length - 1) * 100).toFixed(2)}%"
                                  ></div>
                                  ${U.map(
      ($, De) => p`
                                      <span
                                        class="speed-notch-dot ${De <= this.speedIndex ? "passed" : ""} ${De === this.speedIndex ? "selected" : ""}"
                                        style="left: ${(De / (U.length - 1) * 100).toFixed(2)}%"
                                      ></span>
                                    `
    )}
                                  <input
                                    class="speed-range"
                                    type="range"
                                    min="0"
                                    max=${String(U.length - 1)}
                                    step="1"
                                    .value=${String(this.speedIndex)}
                                    aria-label="Playback speed"
                                    aria-valuetext="${i}x"
                                    @input=${($) => this.setSpeedIndex(
      Number($.target.value)
    )}
                                  />
                                </div>
                              </div>
                            ` : m}
                        ${g && !this.isLive && this.downloadUrl && this.dataMode === "enhanced" ? p`
                              <a
                                class="icon-btn"
                                href=${this.downloadUrl}
                                download
                                title="Download MP4 clip"
                                aria-label="Download clip"
                                @pointerdown=${this.stopOverlayPointer}
                                @click=${($) => $.stopPropagation()}
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${x.download}></path>
                                </svg>
                              </a>
                            ` : m}
                        <button
                          type="button"
                          class="icon-btn"
                          @pointerdown=${this.stopOverlayPointer}
                          @click=${($) => {
      $.stopPropagation(), this.toggleMute();
    }}
                          title=${this.muted ? "Unmute" : "Mute"}
                          aria-label=${this.muted ? "Unmute" : "Mute"}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d=${this.muted ? x.volumeOff : x.volumeHigh}
                            ></path>
                          </svg>
                        </button>
                        <button
                          type="button"
                          class="icon-btn"
                          @pointerdown=${this.stopOverlayPointer}
                          @click=${($) => {
      $.stopPropagation(), this.toggleFullscreen();
    }}
                          title=${r ? "Exit fullscreen" : "Fullscreen"}
                          aria-label=${r ? "Exit fullscreen" : "Fullscreen"}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d=${r ? x.fullscreenExit : x.fullscreen}
                            ></path>
                          </svg>
                        </button>
                      </div>
                    ` : m}
              </div>
            ` : m}

        <div
          class="media-viewport ${n ? "zoomed" : ""} ${this.isPanningVideo ? "panning" : ""}"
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
            ${t ? p`
                  <div class="live-grid">
                    ${this.cameras.map(
      ($) => p`
                        <div
                          class="grid-tile ${$.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                          @click=${() => this.emitSelectCamera($.camera_id)}
                        >
                          ${this.renderHaStream($)}
                          <span class="grid-tile-label">${$.name}</span>
                        </div>
                      `
    )}
                  </div>
                ` : this.isLive ? this.renderHaStream(e) : p`
                    <video
                      class="main-video"
                      .src=${this.playbackUrl ?? ""}
                      poster=${St}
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
            ${!t && this.scrubTrackUrl ? p`
                  <video
                    class="scrub-preview-video ${c ? "visible" : ""}"
                    .src=${this.scrubTrackUrl}
                    poster=${St}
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
                ` : m}
          </div>
        </div>

        ${!this.isLive && !this.footageGap && !o && (this.loadingChunk || this.videoBuffering) ? p`
              <div
                class="loading-overlay ${!this.hasVideoFrame && !c ? "opaque" : ""}"
                role="status"
                aria-live="polite"
              >
                ${!this.hasVideoFrame && !c && this.previewThumbnailUrl ? p`<img
                      class="loading-backdrop-img"
                      src=${this.previewThumbnailUrl}
                      alt=""
                      aria-hidden="true"
                    />` : m}
                <div class="loading-pill">
                  <div class="spinner" aria-hidden="true"></div>
                  <span>Loading clip…</span>
                </div>
              </div>
            ` : m}
        ${!this.isLive && !this.loadingChunk && this.footageGap ? p`
              <div class="status-banner">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${x.alertCircle}></path>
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
            ` : m}

        ${Q ? this.renderLastEventPill(C) : m}

        ${!r && (C || E) ? p`
              <div
                class="bottom-badge-row"
                style=${C ? "" : "justify-content: flex-end;"}
                @pointerenter=${() => {
      this.cardHudHovered = !0, this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0);
    }}
                @pointerleave=${() => {
      this.cardHudHovered = !1, this.scheduleCardHide();
    }}
              >
                ${C ? this.isLive ? p`
                        <div class="status-pill is-live">
                          <span class="status-dot"></span>
                          <span>LIVE</span>
                        </div>
                      ` : p`
                        <button
                          type="button"
                          class="status-pill"
                          @pointerdown=${this.stopOverlayPointer}
                          @click=${($) => {
      $.stopPropagation(), this.emitReturnToLive();
    }}
                          title="Jump back to Live"
                        >
                          <span class="status-dot"></span>
                          <span>${l}</span>
                        </button>
                      ` : m}
                ${E ? p`<div
                      @pointerdown=${this.stopOverlayPointer}
                      @click=${($) => $.stopPropagation()}
                    >
                      ${this.renderZoomControls()}
                    </div>` : m}
              </div>
            ` : m}
        ${r ? p`
              <div
                class="fs-hud"
                @pointerenter=${() => {
      this.fsHudHovered = !0, this.clearFsHideTimer();
    }}
                @pointerleave=${() => {
      this.fsHudHovered = !1, this.scheduleFsHide();
    }}
              >
                ${this.fsTimelineOpen ? p`
                      <div class="fs-timeline-wrap">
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
                    ` : m}

                <div class="fs-bar-row">
                  ${this.isLive ? p`
                        <div class="status-pill is-live">
                          <span class="status-dot"></span>
                          <span>LIVE</span>
                        </div>
                      ` : p`
                        <button
                          type="button"
                          class="status-pill"
                          @click=${this.emitReturnToLive}
                          title="Jump back to Live"
                        >
                          <span class="status-dot"></span>
                          <span>${l}</span>
                        </button>
                      `}

                  <div
                    class="fs-transport"
                    role="toolbar"
                    aria-label="Fullscreen playback controls"
                  >
                    <button
                      type="button"
                      class="fs-btn"
                      @click=${() => this.emit("step-event", { direction: "prev" })}
                      title="Previous detection (Shift+←)"
                      aria-label="Previous detection"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.skipPrevious}></path>
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="fs-btn"
                      @click=${() => this.emit("skip-seconds", { deltaSeconds: -10 })}
                      title="Rewind 10 seconds (←)"
                      aria-label="Rewind 10 seconds"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.rewind10}></path>
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="fs-btn primary ${this.isLive ? "is-live" : ""}"
                      @click=${this.emitTogglePlayPause}
                      title=${this.isLive ? "Tap to instant-replay -10s (Space)" : this.playing ? "Pause (Space)" : "Play (Space)"}
                      aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
                    >
                      ${this.isLive ? p`
                            <span class="status-dot"></span>
                            <span>LIVE</span>
                          ` : p`
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                d=${this.playing ? x.pause : x.play}
                              ></path>
                            </svg>
                            <span>${this.playing ? "Pause" : "Play"}</span>
                          `}
                    </button>

                    <button
                      type="button"
                      class="fs-btn"
                      ?disabled=${this.isLive}
                      @click=${() => this.emit("skip-seconds", { deltaSeconds: 10 })}
                      title="Forward 10 seconds (→)"
                      aria-label="Forward 10 seconds"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.forward10}></path>
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="fs-btn"
                      ?disabled=${this.isLive}
                      @click=${() => this.emit("step-event", { direction: "next" })}
                      title="Next detection (Shift+→)"
                      aria-label="Next detection"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.skipNext}></path>
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="fs-btn ${this.fsTimelineOpen ? "active" : ""}"
                      aria-pressed=${String(this.fsTimelineOpen)}
                      aria-label="Toggle fullscreen timeline"
                      title="Toggle timeline (T)"
                      @click=${this.toggleFsTimeline}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.timeline}></path>
                      </svg>
                    </button>
                  </div>

                  ${this.renderZoomControls()}
                </div>
              </div>
            ` : m}
      </div>
    `;
  }
};
b.styles = L`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .player-root {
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

    .top-overlay {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      pointer-events: none;
      z-index: 5;
      gap: 8px;
      transition: opacity 0.2s ease;
    }

    .player-root.is-fullscreen.hud-hidden .top-overlay,
    .player-root.is-fullscreen.hud-hidden .fs-hud {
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
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease, border-color 0.15s ease;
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
      min-width: 42px;
      height: 40px;
      padding: 0 11px;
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

    .bottom-badge-row {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
      z-index: 4;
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

    /* Digital Zoom Pill */
    .zoom-controls {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
    }

    .zoom-trigger-btn {
      width: 34px;
      height: 34px;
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
      cursor: pointer;
      opacity: 0.72;
      transition: opacity 0.15s ease, background 0.15s ease;
    }

    .player-root:hover .zoom-trigger-btn,
    .zoom-trigger-btn:hover,
    .zoom-trigger-btn:focus-visible {
      opacity: 1;
      background: rgba(15, 18, 24, 0.84);
    }

    .zoom-trigger-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .zoom-pill {
      height: 34px;
      padding: 0 4px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(15, 18, 24, 0.78);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    }

    .zoom-pill-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
      transition: background 0.12s ease;
    }

    .zoom-pill-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.16);
    }

    .zoom-pill-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-pill-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .zoom-pill-label {
      padding: 0 6px;
      border: none;
      background: transparent;
      color: var(--upt-primary, #41bdf5);
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      min-height: 28px;
      border-radius: 999px;
    }

    .zoom-pill-label:hover {
      background: rgba(255, 255, 255, 0.12);
    }

    /* Fullscreen Bottom HUD */
    .fs-hud {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 6;
      padding: 28px 16px max(14px, env(safe-area-inset-bottom));
      background: linear-gradient(
        to top,
        rgba(6, 9, 14, 0.88) 0%,
        rgba(6, 9, 14, 0.56) 65%,
        transparent 100%
      );
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
      transition: opacity 0.2s ease;
    }

    .fs-timeline-wrap {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
    }

    .fs-bar-row {
      width: 100%;
      max-width: 720px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .fs-transport {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 1 1 auto;
      justify-content: center;
    }

    .fs-btn {
      min-width: 42px;
      height: 42px;
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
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
      min-width: 106px;
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 16px;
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
      width: 20px;
      height: 20px;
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

    .last-event-pill {
      position: absolute;
      left: 10px;
      bottom: 10px;
      z-index: 4;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.68);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 600;
      pointer-events: none;
      transition: bottom 0.2s ease;
    }

    .last-event-pill.lifted {
      bottom: 48px;
    }

    .last-event-pill svg {
      width: 14px;
      height: 14px;
      fill: var(--ev-color, #41bdf5);
      flex-shrink: 0;
    }

    @container (max-width: 380px) {
      .top-overlay {
        top: 6px;
        left: 6px;
        right: 6px;
        gap: 6px;
      }

      .bottom-badge-row {
        left: 6px;
        right: 6px;
        bottom: 6px;
      }

      .glass-pill {
        min-height: 32px;
        padding: 0 9px;
        font-size: 12px;
      }

      .icon-btn {
        width: 32px;
        height: 32px;
      }

      .icon-btn svg {
        width: 17px;
        height: 17px;
      }

      .speed-btn {
        min-width: 34px;
        height: 32px;
        padding: 0 8px;
        font-size: 11px;
      }

      .status-pill {
        min-height: 26px;
        padding: 0 9px;
        font-size: 10px;
      }

      .zoom-trigger-btn {
        width: 30px;
        height: 30px;
      }

      .zoom-pill {
        height: 30px;
      }

      .last-event-pill {
        left: 6px;
        bottom: 6px;
        font-size: 10px;
        padding: 3px 8px;
      }

      .last-event-pill.lifted {
        bottom: 38px;
      }
    }
  `;
y([
  v({ attribute: !1 })
], b.prototype, "hass", 2);
y([
  v({ attribute: !1 })
], b.prototype, "camera", 2);
y([
  v({ attribute: !1 })
], b.prototype, "cameras", 2);
y([
  v({ type: String })
], b.prototype, "cardTitle", 2);
y([
  v({ type: Boolean })
], b.prototype, "isLive", 2);
y([
  v({ type: Boolean })
], b.prototype, "playing", 2);
y([
  v({ type: Boolean })
], b.prototype, "showLiveGrid", 2);
y([
  v({ type: Number })
], b.prototype, "playheadMs", 2);
y([
  v({ type: String })
], b.prototype, "playbackUrl", 2);
y([
  v({ type: String })
], b.prototype, "downloadUrl", 2);
y([
  v({ type: String })
], b.prototype, "previewThumbnailUrl", 2);
y([
  v({ type: Number })
], b.prototype, "chunkStartMs", 2);
y([
  v({ type: Number })
], b.prototype, "chunkEndMs", 2);
y([
  v({ type: Boolean })
], b.prototype, "loadingChunk", 2);
y([
  v({ type: Boolean })
], b.prototype, "footageGap", 2);
y([
  v({ type: Boolean })
], b.prototype, "isScrubbing", 2);
y([
  v({ type: Number })
], b.prototype, "seekSeq", 2);
y([
  v({ type: String })
], b.prototype, "scrubTrackUrl", 2);
y([
  v({ type: Number })
], b.prototype, "scrubTrackStartMs", 2);
y([
  v({ type: Number })
], b.prototype, "scrubTrackEndMs", 2);
y([
  v({ type: String })
], b.prototype, "dataMode", 2);
y([
  v({ type: Number })
], b.prototype, "activeChannel", 2);
y([
  v({ type: String })
], b.prototype, "controlsVisibility", 2);
y([
  v({ type: String })
], b.prototype, "controlsStyle", 2);
y([
  v({ type: String })
], b.prototype, "idleControls", 2);
y([
  v({ type: Boolean })
], b.prototype, "showCameraName", 2);
y([
  v({ type: Boolean })
], b.prototype, "showLiveBadge", 2);
y([
  v({ type: Boolean })
], b.prototype, "showZoomControls", 2);
y([
  v({ type: Boolean })
], b.prototype, "showLastEvent", 2);
y([
  v({ attribute: !1 })
], b.prototype, "lastEvent", 2);
y([
  v({ type: Boolean })
], b.prototype, "enableZoom", 2);
y([
  v({ type: String })
], b.prototype, "aspectRatio", 2);
y([
  v({ type: Boolean })
], b.prototype, "interactiveTap", 2);
y([
  v({ type: String })
], b.prototype, "activeCameraId", 2);
y([
  v({ type: String })
], b.prototype, "mode", 2);
y([
  v({ attribute: !1 })
], b.prototype, "events", 2);
y([
  v({ attribute: !1 })
], b.prototype, "activeFilters", 2);
y([
  v({ type: String })
], b.prototype, "activeEventId", 2);
y([
  v({ type: Number })
], b.prototype, "viewStart", 2);
y([
  v({ type: Number })
], b.prototype, "viewEnd", 2);
y([
  v({ type: Number })
], b.prototype, "nowMs", 2);
y([
  v({ type: String })
], b.prototype, "activeZoom", 2);
y([
  S()
], b.prototype, "muted", 2);
y([
  S()
], b.prototype, "speedIndex", 2);
y([
  S()
], b.prototype, "cameraMenuOpen", 2);
y([
  S()
], b.prototype, "speedMenuOpen", 2);
y([
  S()
], b.prototype, "isFullscreen", 2);
y([
  S()
], b.prototype, "pseudoFullscreen", 2);
y([
  S()
], b.prototype, "fsTimelineOpen", 2);
y([
  S()
], b.prototype, "fsControlsVisible", 2);
y([
  S()
], b.prototype, "cardControlsVisible", 2);
y([
  S()
], b.prototype, "zoomScale", 2);
y([
  S()
], b.prototype, "panX", 2);
y([
  S()
], b.prototype, "panY", 2);
y([
  S()
], b.prototype, "isPanningVideo", 2);
y([
  S()
], b.prototype, "videoBuffering", 2);
y([
  S()
], b.prototype, "hasVideoFrame", 2);
y([
  S()
], b.prototype, "scrubTrackReady", 2);
y([
  S()
], b.prototype, "holdScrubFrame", 2);
y([
  ae(".main-video")
], b.prototype, "videoEl", 2);
y([
  ae(".scrub-preview-video")
], b.prototype, "scrubVideoEl", 2);
y([
  ae(".player-root")
], b.prototype, "rootEl", 2);
y([
  ae(".media-viewport")
], b.prototype, "viewportEl", 2);
b = y([
  O("upt-video-player")
], b);
function Zi(e, t = "") {
  const i = `${e} ${t}`.toLowerCase();
  return i.includes("doorbell") || i.includes("ring") ? "ring" : i.includes("license_plate") || i.includes("vehicle_plate") ? "license_plate" : i.includes("face") ? "face" : i.includes("package") ? "package" : i.includes("person") || i.includes("human") ? "person" : i.includes("vehicle") || i.includes("car") ? "vehicle" : i.includes("animal") || i.includes("pet") ? "animal" : i.includes("audio") || i.includes("speak") || i.includes("bark") || i.includes("cry") || i.includes("alarm") ? "audio" : i.includes("motion") ? "motion" : null;
}
function Yi(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e < 1e11 ? Math.round(e * 1e3) : Math.round(e);
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class qi {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var n, c;
    let i = [];
    try {
      i = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      i = [];
    }
    const s = new Map(i.map((o) => [o.entity_id, o])), a = t.length > 0 ? t : Object.keys(this.hass.states).filter((o) => o.startsWith("camera.")), r = [];
    this.sensorMap.clear();
    for (const o of a) {
      const l = this.hass.states[o], h = s.get(o), d = (h == null ? void 0 : h.device_id) ?? null, u = String(
        ((n = l == null ? void 0 : l.attributes) == null ? void 0 : n.friendly_name) ?? (h == null ? void 0 : h.name) ?? (h == null ? void 0 : h.original_name) ?? o
      ), f = [], w = [];
      for (const g of i) {
        if (d && g.device_id !== d) continue;
        if (!d) {
          const E = o.replace(/^camera\./, "").split("_")[0];
          if (!g.entity_id.includes(E)) continue;
        }
        if (!g.entity_id.startsWith("binary_sensor.") && !g.entity_id.startsWith("event."))
          continue;
        const _ = ((c = this.hass.states[g.entity_id]) == null ? void 0 : c.attributes) ?? {}, C = Zi(
          g.entity_id,
          String(_.friendly_name ?? g.original_name ?? "")
        );
        C && (f.push({ entityId: g.entity_id, type: C }), w.includes(C) || w.push(C));
      }
      this.sensorMap.set(o, f), r.push({
        camera_id: o,
        entity_id: o,
        entity_ids: [o],
        name: u,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (l == null ? void 0 : l.state) !== "unavailable",
        is_recording: (l == null ? void 0 : l.state) === "recording",
        smart_detect_types: w.length > 0 ? w : ["motion", "person"],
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
    return r;
  }
  async getEvents(t, i, s, a) {
    var l;
    const r = /* @__PURE__ */ new Map();
    for (const h of t)
      for (const d of this.sensorMap.get(h) ?? [])
        (!a || a.length === 0 || a.includes(d.type)) && r.set(d.entityId, { cameraId: h, type: d.type });
    const n = Array.from(r.keys());
    if (n.length === 0) return [];
    let c = {};
    try {
      c = await this.hass.callWS({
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
    const o = [];
    for (const [h, d] of Object.entries(c)) {
      const u = r.get(h);
      if (!u || !Array.isArray(d)) continue;
      let f = null;
      for (let w = 0; w < d.length; w++) {
        const g = d[w], _ = Yi(g.lc ?? g.lu ?? ((l = g.a) == null ? void 0 : l.last_triggered));
        if (_ !== null) {
          if (h.startsWith("event.")) {
            g.s && g.s !== "unavailable" && g.s !== "unknown" && o.push({
              id: `${h}_${_}`,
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
          g.s === "on" ? f === null && (f = _) : f !== null && (o.push({
            id: `${h}_${f}`,
            camera_id: u.cameraId,
            entity_id: u.cameraId,
            type: u.type,
            smart_detect_types: u.type === "motion" ? [] : [u.type],
            start: f,
            end: Math.max(f + 5e3, _),
            score: null,
            thumbnail_url: null
          }), f = null);
        }
      }
      f !== null && o.push({
        id: `${h}_${f}`,
        camera_id: u.cameraId,
        entity_id: u.cameraId,
        type: u.type,
        smart_detect_types: u.type === "motion" ? [] : [u.type],
        start: f,
        end: Math.min(s, f + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return o.sort((h, d) => h.start - d.start), o;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], i = /* @__PURE__ */ new Set(), s = ["media-source://unifiprotect"];
    let a = 0;
    for (; s.length > 0 && a < 12; ) {
      a++;
      const r = s.shift();
      if (!i.has(r)) {
        i.add(r);
        try {
          const n = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: r
          });
          for (const c of n.children ?? [])
            c.can_play ? t.push({
              title: c.title,
              mediaContentId: c.media_content_id,
              startMs: Xi(c.title)
            }) : c.can_expand && s.length < 20 && s.push(c.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, i, s, a, r, n) {
    if (n !== void 0) return null;
    const c = (r == null ? void 0 : r.start) ?? i;
    let l = (r == null ? void 0 : r.media_content_id) ?? null;
    if (!l) {
      const h = await this._loadProtectMediaClips(), d = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let u = 1 / 0;
      for (const f of h) {
        const w = f.title.toLowerCase();
        if (!(d.length === 0 || d.some((C) => w.includes(C)))) continue;
        const _ = f.startMs !== null ? Math.abs(f.startMs - c) : 6e4;
        _ < 300 * 1e3 && _ < u && (u = _, l = f.mediaContentId);
      }
    }
    if (!l) return null;
    try {
      const h = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: l
      });
      return h != null && h.url ? {
        url: h.url,
        download_url: null,
        start: i,
        end: s,
        channel: a
      } : null;
    } catch {
      return null;
    }
  }
}
function Xi(e) {
  const t = e.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const i = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(i) ? null : i;
}
class Wi {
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
    const s = new Set(t), a = i.cameras.filter(
      (r) => r.entity_id && s.has(r.entity_id) || r.entity_ids.some((n) => s.has(n)) || s.has(r.camera_id)
    );
    return a.length === 0 ? i.cameras : a.sort((r, n) => {
      const c = t.findIndex(
        (l) => l === r.entity_id || r.entity_ids.includes(l) || l === r.camera_id
      ), o = t.findIndex(
        (l) => l === n.entity_id || n.entity_ids.includes(l) || l === n.camera_id
      );
      return c - o;
    });
  }
  async getEvents(t, i, s, a) {
    const r = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(i),
      end: Math.round(s)
    };
    return a && a.length > 0 && (r.types = a), (await this.hass.callWS(r)).events ?? [];
  }
  async getVideoUrl(t, i, s, a, r, n) {
    if (s <= i) return null;
    const c = {
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(i),
      end: Math.round(s),
      channel: a
    };
    return n !== void 0 && (c.fps = Math.round(n)), await this.hass.callWS(c);
  }
}
async function Gi(e, t) {
  const i = new Wi(e);
  try {
    const r = await i.initialize(t);
    if (i.isConnected)
      return { source: i, cameras: r };
  } catch {
  }
  const s = new qi(e), a = await s.initialize(t);
  return { source: s, cameras: a };
}
const kt = /* @__PURE__ */ new Map();
function _e(e) {
  const t = e == null ? void 0 : e.trim();
  if (!t)
    return new Mt();
  const i = kt.get(t);
  if (i)
    return i;
  const s = new Mt(t);
  return kt.set(t, s), s;
}
class Mt {
  constructor(t) {
    this.subscribers = /* @__PURE__ */ new Map(), this.dataSource = null, this.mergedEntityIds = [], this.initializedEntityKey = null, this.needsReinit = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.tickTimer = null, this.eventFetchTimer = null, this.scrubTrackTimer = null, this.lastEventFetchKey = "", this.lastScrubTrackKey = "", this.loadPlaybackSeq = 0, this.scrubTrackSeq = 0, this.userAdjustedWindow = !1, this.hasExplicitZoom = !1, this.drawerInitialized = !1, this.collapsedInitialized = !1, this.syncGroup = t;
    const i = Date.now(), s = V["1h"], a = z(i, s);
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
      viewStart: a.start,
      viewEnd: a.end,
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
    let i = "single", s = "auto", a, r = !1, n = this._state;
    for (const { opts: l } of this.subscribers.values()) {
      l.hass && (a = l.hass);
      for (const h of l.entityIds) {
        const d = h == null ? void 0 : h.trim();
        d && !t.includes(d) && t.push(d);
      }
      if (l.mode === "multi" && (i = "multi"), l.playbackQuality && l.playbackQuality !== "auto" && s === "auto" && (s = l.playbackQuality), !this.userAdjustedWindow && l.defaultZoom && !this.hasExplicitZoom) {
        const h = V[l.defaultZoom] ?? V["1h"], d = Date.now(), u = n.isLive ? d : n.playheadMs, f = z(u, h);
        this.hasExplicitZoom = !0, n = {
          ...n,
          activeZoom: l.defaultZoom,
          spanMs: h,
          nowMs: d,
          viewStart: f.start,
          viewEnd: f.end,
          playheadMs: u
        }, r = !0;
      }
      !this.drawerInitialized && typeof l.drawerOpen == "boolean" && (this.drawerInitialized = !0, n = { ...n, drawerOpen: l.drawerOpen }, r = !0), !this.collapsedInitialized && typeof l.timelineCollapsed == "boolean" && (this.collapsedInitialized = !0, n = {
        ...n,
        timelineCollapsed: l.timelineCollapsed
      }, r = !0);
    }
    a && (this.hass = a);
    const c = i !== n.mode, o = s !== n.playbackQuality;
    this.mergedEntityIds = t, (c || o) && (n = {
      ...n,
      mode: i,
      playbackQuality: s
    }, c && (this.lastEventFetchKey = ""), r = !0), r && (this._state = n, this.notify());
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
      const { source: a, cameras: r } = await Gi(t, i);
      this.dataSource = a;
      const n = r.length > 0 && !r.some((c) => c.camera_id === this._state.activeCameraId) ? r[0].camera_id : this._state.activeCameraId;
      this.lastEventFetchKey = "", this.lastScrubTrackKey = "", this.setState({
        dataMode: a.mode,
        cameras: r,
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
    return We(this._state.events, this._state.activeFilters);
  }
  getWindowEvents() {
    const t = Math.min(this._state.viewEnd, this._state.nowMs);
    return this.getFilteredEvents().filter(
      (i) => i.end >= this._state.viewStart && i.start <= t
    );
  }
  getDisplayEvents(t = !0) {
    const i = this.getFilteredEvents(), s = Math.min(this._state.viewEnd, this._state.nowMs), a = i.filter(
      (n) => n.end >= this._state.viewStart && n.start <= s
    ), r = a.length > 0 ? a : i;
    return t ? Ti(r) : r;
  }
  getLatestEvent(t) {
    const i = t ? this._state.events.filter(
      (s) => s.camera_id === t || s.entity_id === t
    ) : this._state.events;
    return i.length === 0 ? null : i.reduce((s, a) => a.start > s.start ? a : s);
  }
  getActiveEventThumb(t, i = []) {
    var c, o, l, h, d;
    const s = this.getActiveCamera(), a = this._state.activeEventId, r = a ? ((c = this._state.events.find((u) => u.id === a)) == null ? void 0 : c.thumbnail_url) ?? ((o = i.find((u) => u.id === a)) == null ? void 0 : o.thumbnail_url) : null;
    return r || ((s != null && s.entity_id ? (d = (h = (l = t == null ? void 0 : t.states) == null ? void 0 : l[s.entity_id]) == null ? void 0 : h.attributes) == null ? void 0 : d.entity_picture : void 0) ?? null);
  }
  handleClockTick() {
    const t = Date.now();
    if (this._state.isLive) {
      const i = z(t, this._state.spanMs);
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
    const i = Date.now(), s = _i(this._state.viewStart, this._state.viewEnd, i);
    if (!s) return;
    const a = t.scrub_channel ?? t.high_channel ?? 0, r = `${t.camera_id}:${s.start}:${s.end}:${a}:${s.fps}`;
    if (r === this.lastScrubTrackKey) return;
    this.lastScrubTrackKey = r;
    const n = ++this.scrubTrackSeq;
    try {
      const c = await this.dataSource.getVideoUrl(
        t,
        s.start,
        s.end,
        a,
        void 0,
        s.fps
      );
      if (n !== this.scrubTrackSeq || t.camera_id !== this._state.activeCameraId)
        return;
      c && c.url ? this.setState({
        scrubTrackUrl: c.url,
        scrubTrackStartMs: c.start,
        scrubTrackEndMs: c.end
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
    var o;
    if (!this.dataSource || this._state.cameras.length === 0 || !this.anySubscriberNeedsEvents())
      return;
    const t = this._state.mode === "multi" ? this._state.cameras.map((l) => l.camera_id) : [((o = this.getActiveCamera()) == null ? void 0 : o.camera_id) ?? this._state.cameras[0].camera_id], i = this._state.viewEnd - this._state.viewStart, s = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(i * 0.5))
    ), a = Math.max(0, Math.round(this._state.viewStart - s)), r = Math.round(
      Math.min(this._state.nowMs, this._state.viewEnd + s)
    ), n = `${t.join(",")}:${Math.floor(a / 3e4)}:${Math.floor(
      r / 3e4
    )}`;
    if (n === this.lastEventFetchKey) return;
    this.lastEventFetchKey = n;
    const c = await this.dataSource.getEvents(t, a, r);
    this.setState({ events: Ge(c) });
  }
  async loadPlaybackAt(t, i, s) {
    const a = this.getActiveCamera();
    if (!this.dataSource || !a) return;
    const r = Date.now();
    if (B(t, r)) {
      this.returnToLive();
      return;
    }
    const n = wt(
      i,
      this._state.playbackQuality,
      a
    );
    if (this._state.dataMode === "enhanced" && !this._state.isLive && this._state.playbackUrl && this._state.activeChannel === n && Se(
      t,
      this._state.chunkStartMs,
      this._state.chunkEndMs
    )) {
      const h = z(t, this._state.spanMs);
      this.setState({
        nowMs: r,
        playing: !0,
        playheadMs: t,
        activeEventId: (s == null ? void 0 : s.id) ?? null,
        viewStart: h.start,
        viewEnd: h.end,
        footageGap: !1,
        loadingChunk: !1,
        seekSeq: this._state.seekSeq + 1
      }), this.maybePrefetchNext(t);
      return;
    }
    if (this._state.dataMode === "enhanced" && this.prefetchedChunk && this.prefetchedChunk.channel === n && Se(
      t,
      this.prefetchedChunk.start,
      this.prefetchedChunk.end
    )) {
      const h = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const d = z(t, this._state.spanMs);
      this.setState({
        nowMs: r,
        isLive: !1,
        playing: !0,
        playheadMs: t,
        activeEventId: (s == null ? void 0 : s.id) ?? null,
        viewStart: d.start,
        viewEnd: d.end,
        playbackUrl: h.url,
        downloadUrl: h.download_url,
        chunkStartMs: h.start,
        chunkEndMs: h.end,
        activeChannel: h.channel,
        footageGap: !1,
        loadingChunk: !1
      }), this.syncTimers(), this.maybePrefetchNext(t);
      return;
    }
    const c = yt(t, r, vi);
    if (!c) {
      this.returnToLive();
      return;
    }
    const o = ++this.loadPlaybackSeq, l = z(t, this._state.spanMs);
    this.prefetchedChunk = null, this.prefetchingStartMs = null, this.setState({
      nowMs: r,
      isLive: !1,
      playing: !0,
      playheadMs: t,
      activeEventId: (s == null ? void 0 : s.id) ?? null,
      viewStart: l.start,
      viewEnd: l.end,
      activeChannel: n,
      loadingChunk: !0,
      footageGap: !1
    }), this.syncTimers();
    try {
      const h = await this.dataSource.getVideoUrl(
        a,
        c.start,
        c.end,
        n,
        s
      );
      if (o !== this.loadPlaybackSeq || this._state.isLive)
        return;
      if (!h || !h.url) {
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
        playbackUrl: h.url,
        downloadUrl: h.download_url,
        chunkStartMs: h.start,
        chunkEndMs: h.end,
        activeChannel: h.channel,
        footageGap: !1
      });
    } catch {
      if (o !== this.loadPlaybackSeq || this._state.isLive)
        return;
      this.setState({
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        footageGap: !0
      });
    } finally {
      o === this.loadPlaybackSeq && this.setState({ loadingChunk: !1 });
    }
  }
  async maybePrefetchNext(t) {
    const i = this.getActiveCamera();
    if (!this.dataSource || !i || !this._state.chunkEndMs || !xi(t, this._state.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this._state.chunkEndMs || this.prefetchingStartMs === this._state.chunkEndMs) return;
    const s = yt(
      this._state.chunkEndMs,
      Date.now(),
      Nt
    );
    if (!s) return;
    this.prefetchingStartMs = s.start;
    const a = wt(
      "play",
      this._state.playbackQuality,
      i
    );
    try {
      const r = await this.dataSource.getVideoUrl(
        i,
        s.start,
        s.end,
        a
      );
      r && r.url && (this.prefetchedChunk = r);
    } catch {
    } finally {
      this.prefetchingStartMs = null;
    }
  }
  returnToLive() {
    const t = Date.now();
    this.loadPlaybackSeq += 1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    const i = z(t, this._state.spanMs);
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
      ee,
      Math.min(he, t)
    ), s = this._state.isLive ? this._state.nowMs : this._state.playheadMs, a = z(s, i), r = Ht.find(
      (n) => Math.abs(V[n] - i) < 2e3
    ) ?? null;
    this.setState({
      spanMs: i,
      viewStart: a.start,
      viewEnd: a.end,
      activeZoom: r
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(550);
  }
  selectZoomPreset(t) {
    this.zoom(V[t]);
  }
  stepZoom(t) {
    const i = t === "in" ? 0.5 : 2;
    this.zoom(this._state.spanMs * i);
  }
  scrubMove(t) {
    this.userAdjustedWindow = !0;
    const i = Math.min(this._state.nowMs, Math.max(0, t)), s = z(i, this._state.spanMs), a = this._state.dataMode === "enhanced" && !!this._state.playbackUrl && Se(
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
      seekSeq: a ? this._state.seekSeq + 1 : this._state.seekSeq
    }), this.syncTimers(), this.scheduleEventFetch(), this._state.dataMode === "enhanced" && !a && (!this._state.scrubTrackUrl || i < this._state.scrubTrackStartMs || i > this._state.scrubTrackEndMs) && this.scheduleScrubTrackFetch(450);
  }
  scrubEnd(t) {
    const i = Date.now(), s = Math.min(i, Math.max(0, t));
    if (this.setState({ isScrubbing: !1, nowMs: i }), B(s, i)) {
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
    const a = Date.now(), r = Math.min(a, Math.max(0, t));
    if (B(r, a)) {
      Object.keys(s).length > 1 && this.setState(s), this.returnToLive();
      return;
    }
    const n = z(r, this._state.spanMs);
    this.setState({
      ...s,
      nowMs: a,
      playheadMs: r,
      viewStart: n.start,
      viewEnd: n.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(r, "play");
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
    const s = z(t.start, this._state.spanMs);
    this.setState({
      ...i,
      activeEventId: t.id,
      playheadMs: t.start,
      viewStart: s.start,
      viewEnd: s.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(t.start, "play", t);
  }
  stepEvent(t) {
    const i = this.getActiveCamera(), s = this._state.mode === "multi" || !i ? this._state.events : this._state.events.filter((r) => r.camera_id === i.camera_id), a = Ei(
      s,
      this._state.isLive ? this._state.nowMs : this._state.playheadMs,
      t,
      this._state.activeFilters
    );
    a && this.selectEvent(a);
  }
  skipSeconds(t) {
    const i = Date.now(), s = this._state.isLive ? this._state.nowMs : this._state.playheadMs, a = Math.min(i, Math.max(0, s + t * 1e3));
    if (B(a, i)) {
      this.returnToLive();
      return;
    }
    const r = z(a, this._state.spanMs);
    this.setState({
      isScrubbing: !1,
      nowMs: i,
      playheadMs: a,
      viewStart: r.start,
      viewEnd: r.end
    }), this.scheduleEventFetch(), this.loadPlaybackAt(a, "play");
  }
  togglePlayPause() {
    if (this._state.isLive) {
      this.skipSeconds(-10);
      return;
    }
    this.setState({ playing: !this._state.playing });
  }
  setFilters(t) {
    this.setState({ activeFilters: t });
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
    if (B(t, Date.now())) {
      this.returnToLive();
      return;
    }
    const i = z(t, this._state.spanMs);
    this.setState({
      playheadMs: t,
      viewStart: i.start,
      viewEnd: i.end
    }), this.maybePrefetchNext(t);
  }
  reportChunkEnded(t) {
    const i = Date.now();
    if (B(t, i)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === t) {
      const s = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const a = z(s.start, this._state.spanMs);
      this.setState({
        playbackUrl: s.url,
        downloadUrl: s.download_url,
        chunkStartMs: s.start,
        chunkEndMs: s.end,
        playheadMs: s.start,
        viewStart: a.start,
        viewEnd: a.end,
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
const xe = L`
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
`;
var Ki = Object.defineProperty, Qi = Object.getOwnPropertyDescriptor, Qe = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? Qi(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && Ki(t, i, a), a;
};
let fe = class extends I {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-camera-card"
    }, this.subscriberId = `upt_cam_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new Ut(
      (e) => {
        const t = this.getActiveEntityId();
        Ke(this, t, e, {
          tap_action: this.config.tap_action,
          hold_action: this.config.hold_action,
          double_tap_action: this.config.double_tap_action
        });
      },
      () => ({
        tap_action: this.config.tap_action,
        hold_action: this.config.hold_action,
        double_tap_action: this.config.double_tap_action
      })
    );
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-camera-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-camera-card",
      camera: Pe(e),
      aspect_ratio: "16:9",
      controls_visibility: "never",
      controls_style: "none",
      idle_controls: "none",
      show_camera_name: !1,
      show_live_badge: !1,
      show_zoom_controls: !1,
      enable_zoom: !1,
      show_last_event: !1
    };
  }
  setConfig(e) {
    var s, a;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((a = e.sync_group) == null ? void 0 : a.trim()) ?? "";
    this.config = {
      aspect_ratio: "16:9",
      controls_visibility: "never",
      controls_style: "none",
      idle_controls: "none",
      show_camera_name: !1,
      show_live_badge: !1,
      show_zoom_controls: !1,
      enable_zoom: !1,
      show_last_event: !1,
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
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  needsSession() {
    var a, r;
    const e = !!((a = this.config.sync_group) != null && a.trim()), t = !!this.config.show_last_event, i = (this.config.controls_style ?? "none") !== "none" && (this.config.controls_visibility ?? "never") !== "never", s = !!(this.config.show_live_grid && (((r = this.config.cameras) == null ? void 0 : r.length) ?? 0) > 1);
    return e || t || i || s;
  }
  getSessionOptions() {
    var e;
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.show_live_grid && (((e = this.config.cameras) == null ? void 0 : e.length) ?? 0) > 1 ? "multi" : "single",
      playbackQuality: this.config.playback_quality ?? "auto",
      needsEvents: !!this.config.show_last_event,
      needsDataSource: this.needsSession(),
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    if (this.isConnected) {
      if (!this.needsSession()) {
        this.detachSession();
        return;
      }
      this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = _e(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    var i, s, a, r;
    const e = this.config.camera ?? ((i = this.config.cameras) == null ? void 0 : i[0]) ?? "";
    if (!e) return;
    const t = (a = (s = this.hass) == null ? void 0 : s.states) == null ? void 0 : a[e];
    return {
      camera_id: e,
      entity_id: e,
      entity_ids: [e],
      name: String(((r = t == null ? void 0 : t.attributes) == null ? void 0 : r.friendly_name) ?? e),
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
    var n, c;
    const e = (n = this.session) == null ? void 0 : n.state, t = this.getActiveCamera(), i = (c = e == null ? void 0 : e.cameras) != null && c.length ? e.cameras : t ? [t] : [], s = D(this.config.tap_action) || D(this.config.hold_action) || D(this.config.double_tap_action), a = this.config.show_last_event && this.session ? this.session.getLatestEvent(t == null ? void 0 : t.camera_id) : null, r = this.session ? this.session.getActiveEventThumb(this.hass) : null;
    return p`
      <ha-card class="card-shell camera-shell">
        <div
          class="camera-tap-surface ${s ? "clickable" : ""}"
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
            .previewThumbnailUrl=${r}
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
            .activeZoom=${(e == null ? void 0 : e.activeZoom) ?? "1h"}
            .controlsVisibility=${this.config.controls_visibility ?? "never"}
            .controlsStyle=${this.config.controls_style ?? "none"}
            .idleControls=${this.config.idle_controls ?? "none"}
            .showCameraName=${!!this.config.show_camera_name}
            .showLiveBadge=${!!this.config.show_live_badge}
            .showZoomControls=${!!this.config.show_zoom_controls}
            .enableZoom=${!!this.config.enable_zoom}
            .showLastEvent=${!!this.config.show_last_event}
            .lastEvent=${a}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .interactiveTap=${s}
            @return-to-live=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.returnToLive();
    }}
            @toggle-play-pause=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.togglePlayPause();
    }}
            @skip-seconds=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.skipSeconds(o.detail.deltaSeconds);
    }}
            @step-event=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.stepEvent(o.detail.direction);
    }}
            @zoom-change=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.zoom(o.detail.targetSpanMs);
    }}
            @select-zoom=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.zoom(V[o.detail.preset]);
    }}
            @step-zoom=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.stepZoom(o.detail.direction);
    }}
            @scrub-move=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.scrubMove(o.detail.playheadMs);
    }}
            @scrub-end=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.scrubEnd(o.detail.playheadMs);
    }}
            @seek-time=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.seekTime(o.detail.playheadMs, o.detail.cameraId);
    }}
            @select-event=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.selectEvent(o.detail.event);
    }}
            @select-camera=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.selectCamera(o.detail.cameraId);
    }}
            @playback-progress=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.reportPlaybackProgress(o.detail.playheadMs);
    }}
            @chunk-ended=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.reportChunkEnded(o.detail.chunkEndMs);
    }}
            @video-error=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.reportVideoError();
    }}
          ></upt-video-player>
        </div>
      </ha-card>
    `;
  }
};
fe.styles = [
  xe,
  L`
      ha-card.camera-shell {
        height: 100%;
        padding: 0;
        background: #0a0c10;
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
Qe([
  v({ attribute: !1 })
], fe.prototype, "hass", 2);
Qe([
  S()
], fe.prototype, "config", 2);
fe = Qe([
  O("unifi-protect-camera-card")
], fe);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-camera-card") || window.customCards.push({
  type: "unifi-protect-camera-card",
  name: "UniFi Protect Camera",
  description: "Minimal blank-by-default UniFi Protect live viewer with optional badges, controls, Bubble Card-ready actions, and sync_group support.",
  preview: !0
});
var Ji = Object.defineProperty, es = Object.getOwnPropertyDescriptor, K = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? es(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && Ji(t, i, a), a;
};
let N = class extends I {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0, this.visibleFilters = G, this.activeFilters = ["all"], this.showTransportDock = !0, this.showFilterChips = !0;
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
  handlePrimaryCenterClick() {
    this.isLive ? this.emit("skip-seconds", { deltaSeconds: -10 }) : this.emit("toggle-play-pause");
  }
  handleFilterWheel(e) {
    const t = e.currentTarget;
    !t || t.scrollWidth <= t.clientWidth + 1 || Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0 && (e.preventDefault(), t.scrollLeft += e.deltaY);
  }
  render() {
    if (!this.showTransportDock && !this.showFilterChips)
      return m;
    const e = this.activeFilters.length === 0 || this.activeFilters.includes("all");
    return p`
      <div class="controls-root">
        ${this.showTransportDock ? p`
              <div class="transport-dock" role="toolbar" aria-label="Playback controls">
                <button
                  type="button"
                  class="dock-btn"
                  @click=${() => this.emit("step-event", { direction: "prev" })}
                  title="Previous detection"
                  aria-label="Previous detection"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${x.skipPrevious}></path>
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
                    <path d=${x.rewind10}></path>
                  </svg>
                </button>

                <button
                  type="button"
                  class="dock-btn dock-primary ${this.isLive ? "is-live" : ""}"
                  @click=${this.handlePrimaryCenterClick}
                  title=${this.isLive ? "Streaming Live (tap to instant-replay -10s)" : this.playing ? "Pause playback" : "Resume playback"}
                  aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
                >
                  ${this.isLive ? p`
                        <span class="live-dot"></span>
                        <span>LIVE</span>
                      ` : p`
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            d=${this.playing ? x.pause : x.play}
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
                    <path d=${x.forward10}></path>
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
                    <path d=${x.skipNext}></path>
                  </svg>
                </button>
              </div>
            ` : m}

        ${this.showFilterChips ? p`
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
                ${this.visibleFilters.map((t) => {
      const i = T[t], s = !e && this.activeFilters.includes(t);
      return p`
                    <button
                      type="button"
                      class="chip ${s ? "active" : ""}"
                      style="--chip-color: ${i.color}"
                      aria-pressed=${String(s)}
                      @click=${() => this.toggleFilter(t)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${i.iconPath}></path>
                      </svg>
                      <span>${i.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : m}
      </div>
    `;
  }
};
N.styles = L`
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
K([
  v({ type: Boolean })
], N.prototype, "isLive", 2);
K([
  v({ type: Boolean })
], N.prototype, "playing", 2);
K([
  v({ attribute: !1 })
], N.prototype, "visibleFilters", 2);
K([
  v({ attribute: !1 })
], N.prototype, "activeFilters", 2);
K([
  v({ type: Boolean })
], N.prototype, "showTransportDock", 2);
K([
  v({ type: Boolean })
], N.prototype, "showFilterChips", 2);
N = K([
  O("upt-controls-bar")
], N);
var ts = Object.defineProperty, is = Object.getOwnPropertyDescriptor, Je = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? is(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && ts(t, i, a), a;
};
let ve = class extends I {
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
      type: "custom:unifi-protect-controls-card",
      show_transport_dock: !0,
      show_filter_chips: !0
    };
  }
  setConfig(e) {
    var s, a;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((a = e.sync_group) == null ? void 0 : a.trim()) ?? "";
    this.config = {
      show_transport_dock: !0,
      show_filter_chips: !0,
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    return 2;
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
      needsEvents: this.config.show_transport_dock !== !1,
      needsDataSource: !0,
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = _e(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    const e = (i = this.session) == null ? void 0 : i.state, t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : G;
    return p`
      <ha-card class="card-shell">
        ${this.config.title ? p`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : m}
        <upt-controls-bar
          .isLive=${(e == null ? void 0 : e.isLive) ?? !0}
          .playing=${(e == null ? void 0 : e.playing) ?? !0}
          .visibleFilters=${t}
          .activeFilters=${(e == null ? void 0 : e.activeFilters) ?? ["all"]}
          .showTransportDock=${this.config.show_transport_dock !== !1}
          .showFilterChips=${this.config.show_filter_chips !== !1}
          @skip-seconds=${(s) => {
      var a;
      return (a = this.session) == null ? void 0 : a.skipSeconds(s.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var s;
      return (s = this.session) == null ? void 0 : s.togglePlayPause();
    }}
          @filters-change=${(s) => {
      var a;
      return (a = this.session) == null ? void 0 : a.setFilters(s.detail.filters);
    }}
          @step-event=${(s) => {
      var a;
      return (a = this.session) == null ? void 0 : a.stepEvent(s.detail.direction);
    }}
        ></upt-controls-bar>
      </ha-card>
    `;
  }
};
ve.styles = [
  xe,
  L`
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
Je([
  v({ attribute: !1 })
], ve.prototype, "hass", 2);
Je([
  S()
], ve.prototype, "config", 2);
ve = Je([
  O("unifi-protect-controls-card")
], ve);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-controls-card") || window.customCards.push({
  type: "unifi-protect-controls-card",
  name: "UniFi Protect Controls",
  description: "Standalone 5-button playback transport dock and scrollable detection filter strip synced via sync_group.",
  preview: !0
});
var ss = Object.defineProperty, as = Object.getOwnPropertyDescriptor, A = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? as(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && ss(t, i, a), a;
};
let P = class extends I {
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
    return "merged_types" in e && e.merged_types.length > 0 ? e.merged_types : re(e);
  }
  isEventActive(e) {
    return this.activeEventId ? e.id === this.activeEventId ? !0 : "member_event_ids" in e && e.member_event_ids.includes(this.activeEventId) : !1;
  }
  renderStripChips(e) {
    const t = e.length <= 2 ? e : e.slice(0, 1), i = e.length - t.length, s = e.map((a) => {
      var r;
      return ((r = T[a]) == null ? void 0 : r.label) ?? a;
    }).join(", ");
    return p`
      <div class="strip-tags-stack" title=${s}>
        ${t.map((a) => {
      const r = T[a] ?? T.motion;
      return p`
            <span class="strip-tag" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? p`<span class="strip-tag overflow">+${i}</span>` : m}
      </div>
    `;
  }
  renderListChips(e) {
    const t = e.length <= 3 ? e : e.slice(0, 2), i = e.length - t.length, s = e.map((a) => {
      var r;
      return ((r = T[a]) == null ? void 0 : r.label) ?? a;
    }).join(", ");
    return p`
      <div class="list-chips" title=${s}>
        ${t.map((a) => {
      const r = T[a] ?? T.motion;
      return p`
            <span class="list-chip" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? p`<span class="list-chip overflow">+${i}</span>` : m}
      </div>
    `;
  }
  render() {
    if (!this.visible) return m;
    const e = new Map(this.cameras.map((a) => [a.camera_id, a.name])), t = [...this.events].reverse(), i = this.maxEvents > 0 ? t.slice(0, this.maxEvents) : t, s = this.maxHeightPx > 0 ? `max-height: ${this.maxHeightPx}px;` : "max-height: none;";
    return p`
      <div class="detections-section ${this.standalone ? "standalone" : ""}">
        ${this.showHeader ? p`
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
                      d=${this.listExpanded ? x.viewCarousel : x.formatList}
                    ></path>
                  </svg>
                  <span>${this.listExpanded ? "Strip" : "List"}</span>
                </button>
              </div>
            ` : m}

        ${i.length === 0 ? p`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? p`
                <div class="list-drawer" style=${s}>
                  ${i.map((a) => {
      const r = this.getDisplayTypes(a), n = r[0] ?? j(a), c = T[n] ?? T.motion, o = r.map((d) => {
        var u;
        return ((u = T[d]) == null ? void 0 : u.label) ?? d;
      }).join(", "), l = e.get(a.camera_id) ?? a.camera_id, h = this.isEventActive(a);
      return p`
                      <button
                        type="button"
                        class="event-row ${h ? "active" : ""}"
                        @click=${() => this.emitSelect(a)}
                      >
                        ${a.thumbnail_url ? p`
                              <img
                                class="thumb"
                                src=${a.thumbnail_url}
                                alt=${o}
                                loading="lazy"
                                @error=${(d) => {
        d.target.style.display = "none";
      }}
                              />
                            ` : p`
                              <div
                                class="thumb-placeholder"
                                style="background:${c.color}"
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${c.iconPath}></path>
                                </svg>
                              </div>
                            `}

                        <div class="meta">
                          ${this.renderListChips(r)}
                          <div class="sub-line">
                            ${Rt(a.start)} •
                            ${je(a.end - a.start)}${this.showCameraName ? ` • ${l}` : ""}
                          </div>
                        </div>

                        ${a.score !== null ? p`<span class="score">${a.score}%</span>` : m}
                      </button>
                    `;
    })}
                </div>
              ` : p`
                <div class="filmstrip-wrap">
                  ${this.canScrollLeft ? p`
                        <button
                          type="button"
                          class="strip-nav-btn prev"
                          aria-label="Scroll detections left"
                          @click=${() => this.scrollStripBy(-1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${x.chevronLeft}></path>
                          </svg>
                        </button>
                      ` : m}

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
                    ${i.map((a) => {
      const r = this.getDisplayTypes(a), n = r[0] ?? j(a), c = T[n] ?? T.motion, o = e.get(a.camera_id) ?? a.camera_id, l = this.isEventActive(a);
      return p`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${l ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(a)}
                        >
                          <div class="strip-media">
                            ${a.thumbnail_url ? p`
                                  <img
                                    src=${a.thumbnail_url}
                                    alt=${c.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(h) => {
        h.target.style.display = "none";
      }}
                                  />
                                ` : p`
                                  <div
                                    class="strip-fallback"
                                    style="background:${c.color}"
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path d=${c.iconPath}></path>
                                    </svg>
                                  </div>
                                `}
                            ${this.renderStripChips(r)}
                          </div>

                          <div class="strip-info">
                            <div class="strip-time-row">
                              <span class="strip-time"
                                >${this.formatShortClock(a.start)}</span
                              >
                              <span class="strip-dur"
                                >${je(a.end - a.start)}</span
                              >
                            </div>
                            ${this.showCameraName ? p`<div class="strip-cam">${o}</div>` : m}
                          </div>
                        </button>
                      `;
    })}
                  </div>

                  ${this.canScrollRight ? p`
                        <button
                          type="button"
                          class="strip-nav-btn next"
                          aria-label="Scroll detections right"
                          @click=${() => this.scrollStripBy(1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${x.chevronRight}></path>
                          </svg>
                        </button>
                      ` : m}
                </div>
              `}
      </div>
    `;
  }
};
P.styles = L`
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
A([
  v({ type: Boolean })
], P.prototype, "visible", 2);
A([
  v({ type: Boolean })
], P.prototype, "listExpanded", 2);
A([
  v({ attribute: !1 })
], P.prototype, "events", 2);
A([
  v({ attribute: !1 })
], P.prototype, "cameras", 2);
A([
  v({ type: Boolean })
], P.prototype, "showCameraName", 2);
A([
  v({ type: String })
], P.prototype, "activeEventId", 2);
A([
  v({ type: Boolean })
], P.prototype, "standalone", 2);
A([
  v({ type: Boolean })
], P.prototype, "showHeader", 2);
A([
  v({ type: String })
], P.prototype, "headerTitle", 2);
A([
  v({ type: Number })
], P.prototype, "maxHeightPx", 2);
A([
  v({ type: Number })
], P.prototype, "maxEvents", 2);
A([
  S()
], P.prototype, "canScrollLeft", 2);
A([
  S()
], P.prototype, "canScrollRight", 2);
A([
  S()
], P.prototype, "isDraggingStrip", 2);
A([
  ae(".filmstrip")
], P.prototype, "filmstripEl", 2);
P = A([
  O("upt-event-drawer")
], P);
var rs = Object.defineProperty, ns = Object.getOwnPropertyDescriptor, et = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? ns(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && rs(t, i, a), a;
};
let be = class extends I {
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
      camera: Pe(e),
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      show_filters: !0,
      max_height: 360,
      max_events: 0
    };
  }
  setConfig(e) {
    var s, a;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((a = e.sync_group) == null ? void 0 : a.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      show_filters: !0,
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
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = _e(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  toggleFilter(e) {
    if (!this.session) return;
    if (e === "all") {
      this.session.setFilters(["all"]);
      return;
    }
    const t = new Set(
      this.session.state.activeFilters.filter((s) => s !== "all")
    );
    t.has(e) ? t.delete(e) : t.add(e);
    const i = t.size === 0 ? ["all"] : Array.from(t);
    this.session.setFilters(i);
  }
  handleSelectEvent(e) {
    var t, i, s;
    if ((t = this.session) == null || t.selectEvent(e), D(this.config.tap_action)) {
      const a = e.entity_id ?? ((s = (i = this.session) == null ? void 0 : i.getActiveCamera()) == null ? void 0 : s.entity_id) ?? this.config.camera;
      Ke(this, a ?? void 0, "tap", {
        tap_action: this.config.tap_action
      });
    }
  }
  render() {
    var n, c;
    const e = (n = this.session) == null ? void 0 : n.state, t = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [], i = (e == null ? void 0 : e.activeFilters) ?? ["all"], s = i.length === 0 || i.includes("all"), a = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : G, r = (this.config.mode ?? (e == null ? void 0 : e.mode) ?? "single") === "multi" || (((c = e == null ? void 0 : e.cameras) == null ? void 0 : c.length) ?? 0) > 1;
    return p`
      <ha-card class="card-shell">
        ${this.config.title ? p`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : m}
        ${this.config.show_filters !== !1 ? p`
              <div
                class="filter-strip"
                role="group"
                aria-label="Detection filters"
              >
                <button
                  type="button"
                  class="chip ${s ? "all-active" : ""}"
                  aria-pressed=${String(s)}
                  @click=${() => this.toggleFilter("all")}
                >
                  All
                </button>
                ${a.map((o) => {
      const l = T[o], h = !s && i.includes(o);
      return p`
                    <button
                      type="button"
                      class="chip ${h ? "active" : ""}"
                      style="--chip-color: ${l.color}"
                      aria-pressed=${String(h)}
                      @click=${() => this.toggleFilter(o)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${l.iconPath}></path>
                      </svg>
                      <span>${l.label}</span>
                    </button>
                  `;
    })}
              </div>
            ` : m}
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
          .showCameraName=${r}
          .activeEventId=${(e == null ? void 0 : e.activeEventId) ?? null}
          @select-event=${(o) => this.handleSelectEvent(o.detail.event)}
          @toggle-drawer=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.toggleDrawer();
    }}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
};
be.styles = [
  xe,
  L`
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

      .filter-strip {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        padding: 8px 12px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .filter-strip::-webkit-scrollbar {
        display: none;
      }

      .chip {
        min-height: 32px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid transparent;
        background: var(--upt-surface, rgba(127, 127, 127, 0.08));
        color: var(--upt-text, inherit);
        font-size: 12px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
        flex-shrink: 0;
        box-sizing: border-box;
      }

      .chip.active {
        border-color: var(--chip-color, var(--upt-primary, #03a9f4));
        background: color-mix(
          in srgb,
          var(--chip-color, var(--upt-primary, #03a9f4)) 16%,
          transparent
        );
        font-weight: 600;
      }

      .chip.all-active {
        border-color: var(--upt-primary, #03a9f4);
        background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
        color: var(--upt-primary, #03a9f4);
        font-weight: 600;
      }

      .chip svg {
        width: 14px;
        height: 14px;
        fill: var(--chip-color, currentColor);
        flex-shrink: 0;
      }
    `
];
et([
  v({ attribute: !1 })
], be.prototype, "hass", 2);
et([
  S()
], be.prototype, "config", 2);
be = et([
  O("unifi-protect-events-card")
], be);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-events-card") || window.customCards.push({
  type: "unifi-protect-events-card",
  name: "UniFi Protect Events",
  description: "Standalone Recent Detections filmstrip and list with overlapping event grouping, inline filters, tap actions, and sync_group support.",
  preview: !0
});
var os = Object.defineProperty, ls = Object.getOwnPropertyDescriptor, M = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? ls(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && os(t, i, a), a;
};
let k = class extends I {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.collapsed = !1, this.compact = !1, this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.isActivelyDragging = !1, this.activePointers = /* @__PURE__ */ new Map(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartX = 0, this.dragStartTime = 0, this.dragStartEventId = null, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0, this.doubleTapStartY = 0, this.doubleTapStartSpan = 0, this.lastTapTime = 0, this.lastTapX = 0, this.lastTapY = 0, this.eventLookup = /* @__PURE__ */ new Map();
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver((e) => {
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
    super.disconnectedCallback(), (e = this.resizeObserver) == null || e.disconnect(), this.observedEl = void 0, this.resetGestureState();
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
      ee,
      Math.min(he, t * i)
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
      const c = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.max(
        12,
        Math.hypot(c[1].x - c[0].x, c[1].y - c[0].y)
      ), this.pinchStartSpan = this.viewEnd - this.viewStart, this.gestureMode = "pinch", this.dragPointerId = null, this.dragStartEventId = null, this.didMove = !0, this.lastTapTime = 0, this.isActivelyDragging = !1, this.hoveredEvent = null;
      return;
    }
    const t = e.target, i = t == null ? void 0 : t.closest(".lane"), s = t == null ? void 0 : t.closest(".event-bar");
    this.dragStartCameraId = (i == null ? void 0 : i.dataset.cameraId) || void 0, this.dragStartEventId = (s == null ? void 0 : s.dataset.eventId) || null;
    const a = Date.now(), r = !this.dragStartEventId && a - this.lastTapTime < 340 && Math.hypot(e.clientX - this.lastTapX, e.clientY - this.lastTapY) < 44;
    if (this.dragPointerId = e.pointerId, this.didMove = !1, this.hoveredEvent = null, r) {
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
        const n = Array.from(this.activePointers.values()), c = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), o = this.pinchStartDist / Math.max(12, c), l = Math.max(
          ee,
          Math.min(he, this.pinchStartSpan * o)
        );
        this.emit("zoom-change", { targetSpanMs: l, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const n = e.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const c = Math.pow(2, -n / 90), o = Math.max(
        ee,
        Math.min(he, this.doubleTapStartSpan * c)
      );
      this.emit("zoom-change", { targetSpanMs: o, anchorRatio: 0.5 });
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId || !this.lanesEl)
      return;
    const t = e.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const i = Math.max(100, this.lanesEl.clientWidth), s = this.viewEnd - this.viewStart, a = -(t / i) * s, r = Math.min(
      this.nowMs,
      Math.max(0, this.dragStartTime + a)
    );
    this.emit("scrub-move", {
      playheadMs: Math.round(r),
      panDeltaMs: a
    });
  }
  handlePointerUp(e) {
    if (this.releaseCaptureSafe(e.pointerId), this.activePointers.delete(e.pointerId), this.gestureMode === "pinch") {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const c = this.didMove;
      if (this.lastTapTime = 0, this.resetGestureState(), !c) {
        const o = this.viewEnd - this.viewStart, l = Math.max(ee, o * 0.5);
        this.emit("zoom-change", { targetSpanMs: l, anchorRatio: 0.5 });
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
      const c = this.eventLookup.get(i);
      if (c) {
        this.emit("select-event", { event: c });
        return;
      }
    }
    if (!this.lanesEl) return;
    const a = this.lanesEl.getBoundingClientRect(), r = Math.max(0, Math.min(1, (e.clientX - a.left) / a.width)), n = Math.min(
      this.nowMs,
      Math.max(0, Oi(r, this.viewStart, this.viewEnd))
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
    const e = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), i = Vi(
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
    const e = this.getDisplayedCameras(), t = Di(this.viewStart, this.viewEnd, this.canvasWidth), i = We(this.events, this.activeFilters), s = Bt(this.nowMs, this.viewStart, this.viewEnd), a = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const h of i)
      this.eventLookup.set(h.id, h);
    const r = !this.compact && this.collapsed, n = this.compact ? 44 : e.length > 1 ? Math.max(54, Math.floor(this.heightPx / e.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), c = Math.max(0, Math.min(100, s * 100)), o = Li(a), l = Hi(a);
    return p`
      <div
        class="scrubber-section ${r ? "collapsed" : ""} ${this.compact ? "compact" : ""}"
      >
        <div class="scrubber-header">
          <div class="header-left">
            ${this.compact ? p`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-label="Zoom out timeline"
                    title="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${x.zoomOut}></path>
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
                      <path d=${x.zoomIn}></path>
                    </svg>
                  </button>
                ` : r ? p`
                    <button
                      type="button"
                      class="header-pill-btn"
                      aria-expanded="false"
                      aria-label="Expand timeline scrub bar"
                      @click=${this.handleToggleCollapse}
                    >
                      <span>Timeline</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${x.chevronDown}></path>
                      </svg>
                    </button>
                  ` : p`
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
                        <path d=${x.chevronDown}></path>
                      </svg>
                    </button>
                  `}
          </div>

          ${r ? p`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${ke(a)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${_t(a, this.nowMs)}
                </button>
              ` : p`
                <div class="timestamp-pill" title=${ke(a)}>
                  ${_t(a, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${this.isLive ? m : p`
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
            ${!this.compact && !r ? p`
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
                      <path d=${x.calendarClock}></path>
                    </svg>
                  </button>
                ` : m}
            ${this.compact ? m : p`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-expanded=${String(!r)}
                    aria-label=${r ? "Expand scrub bar" : "Collapse scrub bar"}
                    title=${r ? "Expand scrub bar" : "Collapse scrub bar"}
                    @click=${this.handleToggleCollapse}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d=${r ? x.chevronDown : x.chevronUp}
                      ></path>
                    </svg>
                  </button>
                `}
          </div>
        </div>

        ${!this.compact && !r && this.zoomMenuOpen ? p`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${x.zoomOut}></path>
                    </svg>
                  </button>
                  ${Ht.map(
      (h) => p`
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
                      <path d=${x.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : m}

        ${!this.compact && !r && this.jumpSheetOpen ? p`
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
                    .value=${o}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Date picker"
                  />
                  <input
                    id="upt-jump-time"
                    class="sheet-input"
                    type="time"
                    .value=${l}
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
                      <path d=${x.chevronLeft}></path>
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
                      <path d=${x.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : m}

        ${r ? m : p`
              <div class="timeline-well">
                <div class="axis-row">
                  ${t.map(
      (h) => p`
                      <div
                        class="tick ${h.major ? "major" : ""}"
                        style="left: ${(h.ratio * 100).toFixed(4)}%"
                      >
                        ${h.label ? p`<span class="tick-label">${h.label}</span>` : m}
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
                  ${e.map((h) => {
      const d = i.filter(
        (g) => g.camera_id === h.camera_id || g.entity_id === h.entity_id
      ), u = ki(
        d,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), f = e.length > 1, w = u.length > 4;
      return p`
                      <div
                        class="lane ${f ? "has-badge" : ""} ${h.camera_id === this.activeCameraId && e.length > 1 ? "focused" : ""}"
                        data-camera-id=${h.camera_id}
                        style="min-height: ${n}px"
                      >
                        ${f ? p`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${h.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${h.name}</span>
                              </div>
                            ` : m}

                        ${this.dataMode === "enhanced" && h.is_recording ? p`<div
                              class="recording-bar"
                              style="width: ${c.toFixed(2)}%"
                            ></div>` : m}

                        <div class="track-stack">
                          ${u.map((g) => {
        const _ = T[g.type] ?? T.motion, C = g.hasIcons ? w ? 14 : 16 : w ? 5 : 7;
        return p`
                              <div
                                class="detection-track"
                                style="height: ${C}px"
                                data-track-type=${g.type}
                              >
                                ${g.segments.map((E) => {
          const Q = E.event.id === this.activeEventId;
          return p`
                                    <div
                                      class="event-bar ${Q ? "active" : ""}"
                                      data-event-id=${E.event.id}
                                      style="left: ${E.leftPct.toFixed(
            3
          )}%; width: max(3px, ${E.widthPct.toFixed(
            3
          )}%); background: ${_.color}; --bar-color: ${_.color};"
                                      @mousemove=${(ne) => this.handleEventHover(ne, E.event)}
                                      @mouseleave=${(ne) => this.handleEventHover(ne, null)}
                                    >
                                      ${E.showIcon ? p`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${_.iconPath}></path>
                                            </svg>
                                          ` : m}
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

                  ${c < 100 ? p`<div
                        class="future-shade"
                        style="left: ${c.toFixed(3)}%"
                      ></div>` : m}

                  ${s >= 0 && s <= 1 ? p`<div
                        class="now-marker"
                        style="left: ${(s * 100).toFixed(3)}%"
                      ></div>` : m}
                </div>

                <div class="center-needle">
                  <div class="center-needle-cap"></div>
                </div>
              </div>
            `}
      </div>

      ${!this.collapsed && this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : m}
    `;
  }
  renderHoverTooltip(e) {
    const t = re(e);
    return p`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${e.thumbnail_url && !this.hoverThumbFailed ? p`
              <img
                src=${e.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : m}
        <div class="tooltip-body">
          <strong>${ke(e.start)}</strong>
          <span>Duration: ${je(e.end - e.start)}</span>
          <div class="tooltip-badges">
            ${t.map((i) => {
      const s = T[i] ?? T.motion;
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
k.styles = L`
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

    .scrubber-section.collapsed {
      padding: 8px 12px 4px;
      gap: 0;
    }

    .scrubber-section.compact {
      padding: 0;
      gap: 6px;
      background: transparent;
      color: #f8fafc;
    }

    .scrubber-section.compact .header-pill-btn {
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
      min-height: 30px;
      background: rgba(15, 18, 24, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #e2e8f0;
    }

    .scrubber-section.compact .live-jump-chip {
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
      min-height: 36px;
      min-width: 36px;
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
      min-height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      border: none;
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

    button.timestamp-pill {
      cursor: pointer;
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
M([
  v({ attribute: !1 })
], k.prototype, "cameras", 2);
M([
  v({ type: String })
], k.prototype, "activeCameraId", 2);
M([
  v({ type: String })
], k.prototype, "mode", 2);
M([
  v({ attribute: !1 })
], k.prototype, "events", 2);
M([
  v({ attribute: !1 })
], k.prototype, "activeFilters", 2);
M([
  v({ type: String })
], k.prototype, "activeEventId", 2);
M([
  v({ type: Number })
], k.prototype, "viewStart", 2);
M([
  v({ type: Number })
], k.prototype, "viewEnd", 2);
M([
  v({ type: Number })
], k.prototype, "playheadMs", 2);
M([
  v({ type: Number })
], k.prototype, "nowMs", 2);
M([
  v({ type: Boolean })
], k.prototype, "isLive", 2);
M([
  v({ type: String })
], k.prototype, "activeZoom", 2);
M([
  v({ type: Number })
], k.prototype, "heightPx", 2);
M([
  v({ type: String })
], k.prototype, "dataMode", 2);
M([
  v({ type: Boolean })
], k.prototype, "collapsed", 2);
M([
  v({ type: Boolean })
], k.prototype, "compact", 2);
M([
  S()
], k.prototype, "hoveredEvent", 2);
M([
  S()
], k.prototype, "hoverX", 2);
M([
  S()
], k.prototype, "hoverY", 2);
M([
  S()
], k.prototype, "hoverThumbFailed", 2);
M([
  S()
], k.prototype, "canvasWidth", 2);
M([
  S()
], k.prototype, "zoomMenuOpen", 2);
M([
  S()
], k.prototype, "jumpSheetOpen", 2);
M([
  S()
], k.prototype, "isActivelyDragging", 2);
M([
  ae(".lanes-area")
], k.prototype, "lanesEl", 2);
k = M([
  O("upt-timeline-canvas")
], k);
var cs = Object.defineProperty, ds = Object.getOwnPropertyDescriptor, tt = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? ds(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && cs(t, i, a), a;
};
let ge = class extends I {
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
      camera: Pe(e),
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: !1
    };
  }
  setConfig(e) {
    var s, a;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((a = e.sync_group) == null ? void 0 : a.trim()) ?? "";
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
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = _e(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    return p`
      <ha-card class="card-shell">
        ${this.config.title ? p`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            ` : m}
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
          .activeZoom=${(e == null ? void 0 : e.activeZoom) ?? "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${(e == null ? void 0 : e.dataMode) ?? "enhanced"}
          .collapsed=${(e == null ? void 0 : e.timelineCollapsed) ?? !1}
          @toggle-collapse=${() => {
      var a;
      return (a = this.session) == null ? void 0 : a.toggleTimelineCollapsed();
    }}
          @zoom-change=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.zoom(a.detail.targetSpanMs);
    }}
          @select-zoom=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.zoom(V[a.detail.preset]);
    }}
          @step-zoom=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.stepZoom(a.detail.direction);
    }}
          @jump-to-time=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.seekTime(a.detail.timeMs);
    }}
          @return-to-live=${() => {
      var a;
      return (a = this.session) == null ? void 0 : a.returnToLive();
    }}
          @scrub-move=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.scrubMove(a.detail.playheadMs);
    }}
          @scrub-end=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.scrubEnd(a.detail.playheadMs);
    }}
          @seek-time=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.seekTime(a.detail.playheadMs, a.detail.cameraId);
    }}
          @select-event=${(a) => {
      var r;
      return (r = this.session) == null ? void 0 : r.selectEvent(a.detail.event);
    }}
        ></upt-timeline-canvas>
      </ha-card>
    `;
  }
};
ge.styles = [
  xe,
  L`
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
tt([
  v({ attribute: !1 })
], ge.prototype, "hass", 2);
tt([
  S()
], ge.prototype, "config", 2);
ge = tt([
  O("unifi-protect-scrubber-card")
], ge);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-scrubber-card") || window.customCards.push({
  type: "unifi-protect-scrubber-card",
  name: "UniFi Protect Timeline Scrubber",
  description: "Standalone center-locked timeline scrubber with multi-track detections, zoom/jump sheets, and sync_group support.",
  preview: !0
});
var hs = Object.defineProperty, Ae = (e, t, i, s) => {
  for (var a = void 0, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = n(t, i, a) || a);
  return a && hs(t, i, a), a;
};
function ps(e, t) {
  const i = (e == null ? void 0 : e.entities) ?? {};
  if (Object.keys(i).some(
    (a) => {
      var r;
      return a.startsWith("camera.") && ((r = i[a]) == null ? void 0 : r.platform) === "unifiprotect";
    }
  ))
    return {
      kind: "entity_integration",
      filter: { domain: "camera", integration: "unifiprotect" }
    };
  if (t && t.length > 0) {
    const a = (e == null ? void 0 : e.states) ?? {}, r = [];
    for (const n of t) {
      const c = [
        ...n.entity_id ? [n.entity_id] : [],
        ...n.entity_ids ?? []
      ];
      for (const o of c)
        o && o in a && !r.includes(o) && r.push(o);
    }
    return r.length > 0 ? {
      kind: "entity_include",
      includeEntities: r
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
function H(e, t) {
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
let le = null;
async function us() {
  return typeof customElements > "u" ? !1 : customElements.get("ha-form") ? !0 : le || (le = (async () => {
    var t, i, s;
    try {
      const a = await ((t = window.loadCardHelpers) == null ? void 0 : t.call(window));
      if (a) {
        const r = a.createCardElement({ type: "entities", entities: [] });
        await ((s = (i = r == null ? void 0 : r.constructor) == null ? void 0 : i.getConfigElement) == null ? void 0 : s.call(i));
      }
    } catch {
    }
    const e = !!customElements.get("ha-form");
    return e || (le = null), e;
  })(), le);
}
const it = [
  { value: "person", label: "Person" },
  { value: "vehicle", label: "Vehicle" },
  { value: "animal", label: "Animal" },
  { value: "package", label: "Package" },
  { value: "face", label: "Face" },
  { value: "license_plate", label: "License Plate" },
  { value: "ring", label: "Ring" },
  { value: "motion", label: "Motion" },
  { value: "audio", label: "Audio" }
], st = [
  { value: "24h", label: "24h" },
  { value: "6h", label: "6h" },
  { value: "1h", label: "1h" },
  { value: "15m", label: "15m" },
  { value: "5m", label: "5m" }
], jt = [
  { value: "16:9", label: "16:9 (Widescreen)" },
  { value: "4:3", label: "4:3 (Standard)" },
  { value: "1:1", label: "1:1 (Square)" },
  { value: "21:9", label: "21:9 (Ultrawide)" },
  { value: "auto", label: "Auto (Fill container)" }
], at = [
  { value: "auto", label: "Auto (Low/Med scrub, High play)" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" }
], rt = [
  { value: "single", label: "Single Camera" },
  { value: "multi", label: "Multi-Camera Stacked Lanes" }
], Zt = [
  { value: "auto", label: "Auto (Hover / Tap)" },
  { value: "always", label: "Always visible" },
  { value: "never", label: "Never" }
], Yt = [
  { value: "full", label: "Full toolbar" },
  { value: "minimal", label: "Minimal corner icons" },
  { value: "none", label: "None" }
], qt = [
  { value: "none", label: "Hide all" },
  { value: "minimal", label: "Minimal corner icons" }
], ms = [
  { value: "none", label: "No action" },
  { value: "navigate", label: "Navigate (supports Bubble Card #popup)" },
  { value: "more-info", label: "More info" },
  { value: "url", label: "Open URL" },
  { value: "perform-action", label: "Perform action / Service" },
  { value: "toggle", label: "Toggle" },
  { value: "assist", label: "Assist" }
], ot = class ot extends I {
  constructor(t) {
    super(), this._haFormReady = !1, this._protectCameras = [], this._probedStatus = !1, this.computeLabel = (i) => i.name ? this.getLabel(i.name) : "", this.computeHelper = (i) => i.name ? this.getHelper(i.name) : void 0, this.handleHaFormValueChanged = (i) => {
      !i.detail || typeof i.detail.value != "object" || this.emitConfigValues(i.detail.value);
    }, this._config = { type: t };
  }
  setConfig(t) {
    this._config = { ...t };
  }
  connectedCallback() {
    super.connectedCallback(), this.initEditor();
  }
  updated(t) {
    t.has("hass") && this.hass && !this._probedStatus && this.probeProtectStatus();
  }
  async initEditor() {
    this._haFormReady = await us(), this.hass && !this._probedStatus && await this.probeProtectStatus();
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
  emitConfigValues(t) {
    const i = {
      ...this._config,
      ...t,
      type: this._config.type
    };
    for (const [s, a] of Object.entries(i))
      s !== "type" && (a === void 0 || a === "") && delete i[s];
    JSON.stringify(i) !== JSON.stringify(this._config) && (this._config = i, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  getFallbackCameraOptions(t) {
    var r, n;
    const i = ((r = this.hass) == null ? void 0 : r.states) ?? {}, s = ((n = this.hass) == null ? void 0 : n.entities) ?? {};
    return t.kind === "select_camera_id" ? t.options : t.kind === "entity_include" ? t.includeEntities.map((c) => {
      var o, l;
      return {
        value: c,
        label: String(((l = (o = i[c]) == null ? void 0 : o.attributes) == null ? void 0 : l.friendly_name) ?? c)
      };
    }) : Object.keys(i).filter((c) => {
      var o;
      return c.startsWith("camera.") ? t.kind === "entity_integration" ? ((o = s[c]) == null ? void 0 : o.platform) === "unifiprotect" : !0 : !1;
    }).sort().map((c) => {
      var o, l;
      return {
        value: c,
        label: String(((l = (o = i[c]) == null ? void 0 : o.attributes) == null ? void 0 : l.friendly_name) ?? c)
      };
    });
  }
  renderFallbackField(t, i, s) {
    if ("type" in t && t.type === "grid")
      return p`
        <div class="fallback-grid">
          ${t.schema.map(
        (d) => this.renderFallbackField(d, i, s)
      )}
        </div>
      `;
    if ("type" in t && t.type === "expandable")
      return p`
        <details class="fallback-expand" ?open=${!!t.expanded}>
          <summary>${t.title}</summary>
          <div class="fallback-expand-body">
            ${t.schema.map(
        (d) => this.renderFallbackField(d, i, s)
      )}
          </div>
        </details>
      `;
    const a = t, r = a.name, n = a.selector, c = this.getLabel(r), o = this.getHelper(r), l = i[r], h = (d) => {
      this.emitConfigValues({ ...i, [r]: d });
    };
    if ("boolean" in n)
      return p`
        <div class="field">
          <div class="bool-row">
            <label for="f-${r}">${c}</label>
            <input
              id="f-${r}"
              type="checkbox"
              .checked=${!!l}
              @change=${(d) => h(d.target.checked)}
            />
          </div>
          ${o ? p`<span class="helper">${o}</span>` : m}
        </div>
      `;
    if ("entity" in n) {
      const d = n.entity, u = this.getFallbackCameraOptions(s);
      if (d.multiple) {
        const f = new Set(Array.isArray(l) ? l : []);
        return p`
          <div class="field">
            <label>${c}</label>
            <div class="check-grid">
              ${u.map(
          (w) => p`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${f.has(w.value)}
                      @change=${(g) => {
            const _ = new Set(f);
            g.target.checked ? _.add(w.value) : _.delete(w.value), h(Array.from(_));
          }}
                    />
                    <span>${w.label}</span>
                  </label>
                `
        )}
            </div>
            ${o ? p`<span class="helper">${o}</span>` : m}
          </div>
        `;
      }
      return p`
        <div class="field">
          <label for="f-${r}">${c}</label>
          <select
            id="f-${r}"
            .value=${String(l ?? "")}
            @change=${(f) => h(f.target.value)}
          >
            <option value="">Auto-select UniFi camera</option>
            ${u.map(
        (f) => p`
                <option value=${f.value} ?selected=${l === f.value}>
                  ${f.label} (${f.value})
                </option>
              `
      )}
          </select>
          ${o ? p`<span class="helper">${o}</span>` : m}
        </div>
      `;
    }
    if ("select" in n) {
      const d = n.select, u = d.options ?? [];
      if (d.multiple) {
        const f = new Set(Array.isArray(l) ? l : []);
        return p`
          <div class="field">
            <label>${c}</label>
            <div class="check-grid">
              ${u.map(
          (w) => p`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${f.has(w.value)}
                      @change=${(g) => {
            const _ = new Set(f);
            g.target.checked ? _.add(w.value) : _.delete(w.value), h(Array.from(_));
          }}
                    />
                    <span>${w.label}</span>
                  </label>
                `
        )}
            </div>
            ${o ? p`<span class="helper">${o}</span>` : m}
          </div>
        `;
      }
      return p`
        <div class="field">
          <label for="f-${r}">${c}</label>
          <select
            id="f-${r}"
            .value=${String(l ?? "")}
            @change=${(f) => h(f.target.value)}
          >
            ${u.map(
        (f) => p`
                <option value=${f.value} ?selected=${l === f.value}>
                  ${f.label}
                </option>
              `
      )}
          </select>
          ${o ? p`<span class="helper">${o}</span>` : m}
        </div>
      `;
    }
    if ("number" in n) {
      const d = n.number;
      return p`
        <div class="field">
          <label for="f-${r}">${c}</label>
          <input
            id="f-${r}"
            type="number"
            min=${d.min ?? m}
            max=${d.max ?? m}
            step=${d.step ?? 1}
            .value=${l !== void 0 ? String(l) : ""}
            @change=${(u) => {
        const f = u.target.value;
        h(f === "" ? void 0 : Number(f));
      }}
          />
          ${o ? p`<span class="helper">${o}</span>` : m}
        </div>
      `;
    }
    if ("ui_action" in n) {
      const d = l ?? { action: "none" }, u = d.action ?? "none";
      return p`
        <div class="field">
          <label>${c}</label>
          <div class="action-box">
            <select
              .value=${u}
              @change=${(f) => {
        const w = f.target.value;
        h(
          w === "none" ? void 0 : { action: w }
        );
      }}
            >
              ${ms.map(
        (f) => p`
                  <option value=${f.value} ?selected=${u === f.value}>
                    ${f.label}
                  </option>
                `
      )}
            </select>
            ${u === "navigate" ? p`
                  <input
                    type="text"
                    placeholder="#popup-hash or /lovelace/cameras"
                    .value=${d.navigation_path ?? ""}
                    @change=${(f) => h({
        ...d,
        action: "navigate",
        navigation_path: f.target.value
      })}
                  />
                ` : m}
            ${u === "url" ? p`
                  <input
                    type="text"
                    placeholder="https://..."
                    .value=${d.url_path ?? ""}
                    @change=${(f) => h({
        ...d,
        action: "url",
        url_path: f.target.value
      })}
                  />
                ` : m}
            ${u === "perform-action" || u === "call-service" ? p`
                  <input
                    type="text"
                    placeholder="light.toggle"
                    .value=${d.perform_action ?? d.service ?? ""}
                    @change=${(f) => h({
        ...d,
        action: "perform-action",
        perform_action: f.target.value
      })}
                  />
                ` : m}
          </div>
          ${o ? p`<span class="helper">${o}</span>` : m}
        </div>
      `;
    }
    return p`
      <div class="field">
        <label for="f-${r}">${c}</label>
        <input
          id="f-${r}"
          type="text"
          .value=${String(l ?? "")}
          @change=${(d) => h(d.target.value)}
        />
        ${o ? p`<span class="helper">${o}</span>` : m}
      </div>
    `;
  }
  render() {
    const t = ps(
      this.hass,
      this._protectCameras
    ), i = this.getSchema(this._config, t), s = this.getFormData(this._config);
    return this._haFormReady ? p`
        <ha-form
          .hass=${this.hass}
          .data=${s}
          .schema=${i}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.handleHaFormValueChanged}
        ></ha-form>
      ` : p`
      <div class="fallback-form">
        <div class="preview-note">
          Native Home Assistant &lt;ha-form&gt; preview fallback (uses HA form automatically inside Home Assistant).
        </div>
        ${i.map(
      (a) => this.renderFallbackField(a, s, t)
    )}
      </div>
    `;
  }
};
ot.styles = L`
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
  `;
let F = ot;
Ae([
  v({ attribute: !1 })
], F.prototype, "hass");
Ae([
  S()
], F.prototype, "_config");
Ae([
  S()
], F.prototype, "_haFormReady");
Ae([
  S()
], F.prototype, "_protectCameras");
var fs = Object.getOwnPropertyDescriptor, vs = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? fs(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = n(a) || a);
  return a;
};
const bs = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" }
], gs = {
  mode: "View mode",
  camera: "Camera",
  cameras: "Cameras",
  title: "Title (optional)",
  show_video: "Show live / recorded viewer",
  show_timeline: "Show timeline scrubber",
  show_controls: "Show transport & filter bar",
  show_events: "Show recent detections",
  show_live_grid: "Show multi-camera live grid",
  aspect_ratio: "Aspect ratio",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections in strip & list",
  controls_visibility: "Controls visibility",
  controls_style: "Active controls style",
  idle_controls: "Idle controls (when auto-hidden)",
  show_camera_name: "Show camera name overlay",
  show_live_badge: "Show LIVE badge",
  show_zoom_controls: "Show digital zoom button",
  enable_zoom: "Enable pinch / double-tap zoom",
  show_last_event: "Show last event badge",
  default_zoom: "Default zoom",
  playback_quality: "Playback quality",
  visible_filters: "Visible detection filter chips",
  sync_group: "Sync group (optional)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, ys = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for stacked lanes or quick switching.",
  sync_group: "Cards sharing the same sync group stay synchronized (camera, playhead, filters, and events).",
  tap_action: "Tip: Use Navigate with #popup-name to open a Bubble Card popup.",
  controls_visibility: "Auto shows Active controls on hover/tap and reverts to Idle controls after inactivity."
};
let Tt = class extends F {
  constructor() {
    super("custom:unifi-protect-timeline-card");
  }
  getLabel(e) {
    return gs[e] ?? e;
  }
  getHelper(e) {
    return ys[e];
  }
  emitConfigValues(e) {
    const t = { ...e };
    (t.detections_view === "strip" || t.detections_view === "list") && (t.show_event_drawer = t.detections_view === "list"), typeof t.show_events == "boolean" && (t.show_filmstrip = t.show_events), super.emitConfigValues(t);
  }
  getFormData(e) {
    const t = e.detections_view === "list" || !!e.show_event_drawer;
    return {
      mode: e.mode ?? "single",
      camera: e.camera ?? "",
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      title: e.title ?? "",
      show_video: e.show_video ?? !0,
      show_timeline: e.show_timeline ?? !0,
      show_controls: e.show_controls ?? !0,
      show_events: e.show_events ?? (e.show_filmstrip !== !1 || t),
      show_live_grid: !!e.show_live_grid,
      aspect_ratio: e.aspect_ratio ?? "16:9",
      timeline_height: e.timeline_height ?? 150,
      timeline_collapsed: !!e.timeline_collapsed,
      detections_view: e.detections_view ?? (e.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: e.group_overlapping_events !== !1,
      controls_visibility: e.controls_visibility ?? "auto",
      controls_style: e.controls_style ?? "full",
      idle_controls: e.idle_controls ?? "none",
      show_camera_name: !!e.show_camera_name,
      show_live_badge: e.show_live_badge ?? !0,
      show_zoom_controls: e.show_zoom_controls ?? !0,
      enable_zoom: e.enable_zoom ?? !0,
      show_last_event: !!e.show_last_event,
      default_zoom: e.default_zoom ?? "1h",
      playback_quality: e.playback_quality ?? "auto",
      visible_filters: e.visible_filters ?? G,
      sync_group: e.sync_group ?? "",
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    };
  }
  getSchema(e, t) {
    const i = e.mode ?? "single", s = e.controls_visibility ?? "auto", a = [
      { name: "show_video", selector: { boolean: {} } },
      { name: "show_timeline", selector: { boolean: {} } },
      { name: "show_controls", selector: { boolean: {} } },
      { name: "show_events", selector: { boolean: {} } },
      ...i === "multi" ? [{ name: "show_live_grid", selector: { boolean: {} } }] : [],
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: jt }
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
      },
      { name: "timeline_collapsed", selector: { boolean: {} } },
      {
        name: "detections_view",
        selector: {
          select: { mode: "dropdown", options: bs }
        }
      },
      { name: "group_overlapping_events", selector: { boolean: {} } }
    ], r = [
      {
        name: "controls_visibility",
        selector: {
          select: { mode: "dropdown", options: Zt }
        }
      },
      {
        name: "controls_style",
        selector: {
          select: { mode: "dropdown", options: Yt }
        }
      },
      ...s === "auto" ? [
        {
          name: "idle_controls",
          selector: {
            select: { mode: "dropdown", options: qt }
          }
        }
      ] : [],
      { name: "show_camera_name", selector: { boolean: {} } },
      { name: "show_live_badge", selector: { boolean: {} } },
      { name: "show_zoom_controls", selector: { boolean: {} } },
      { name: "enable_zoom", selector: { boolean: {} } },
      { name: "show_last_event", selector: { boolean: {} } }
    ];
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: rt }
        }
      },
      i === "single" ? {
        name: "camera",
        selector: H(t, !1)
      } : {
        name: "cameras",
        selector: H(t, !0)
      },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Sections & Layout",
        icon: "mdi:view-dashboard-outline",
        schema: a
      },
      {
        type: "expandable",
        title: "Viewer Overlays & Controls",
        icon: "mdi:television-play",
        schema: r
      },
      {
        type: "expandable",
        title: "Timeline & Playback",
        icon: "mdi:timeline-clock-outline",
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              {
                name: "default_zoom",
                selector: {
                  select: { mode: "dropdown", options: st }
                }
              },
              {
                name: "playback_quality",
                selector: {
                  select: { mode: "dropdown", options: at }
                }
              }
            ]
          },
          {
            name: "visible_filters",
            selector: {
              select: {
                multiple: !0,
                mode: "dropdown",
                options: it
              }
            }
          }
        ]
      },
      {
        type: "expandable",
        title: "Interactions & Sync",
        icon: "mdi:gesture-tap",
        schema: [
          { name: "sync_group", selector: { text: {} } },
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } }
        ]
      }
    ];
  }
};
Tt = vs([
  O("unifi-protect-timeline-card-editor")
], Tt);
var ws = Object.getOwnPropertyDescriptor, ze = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? ws(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = n(a) || a);
  return a;
};
const _s = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" }
], Ie = {
  title: "Title (optional)",
  camera: "Camera",
  cameras: "Cameras",
  mode: "View mode",
  sync_group: "Sync group (optional)",
  aspect_ratio: "Aspect ratio",
  playback_quality: "Playback quality",
  controls_visibility: "Controls visibility",
  controls_style: "Active controls style",
  idle_controls: "Idle controls (when auto-hidden)",
  show_camera_name: "Show camera name overlay",
  show_live_badge: "Show LIVE badge",
  show_zoom_controls: "Show digital zoom button",
  enable_zoom: "Enable pinch / double-tap zoom",
  show_last_event: "Show last event badge",
  show_live_grid: "Show multi-camera live grid",
  default_zoom: "Default zoom",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  show_transport_dock: "Show 5-button transport dock",
  show_filter_chips: "Show detection filter chips",
  visible_filters: "Visible detection filter chips",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections",
  show_filters: "Show inline filter chips",
  max_height: "Max list height (px, 0 = unlimited)",
  max_events: "Max events shown (0 = unlimited)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, Oe = {
  camera: "Filtered to UniFi Protect cameras when available.",
  sync_group: "Link this card with other UniFi Protect Timeline cards using the same group name.",
  tap_action: "Use Navigate with #popup-name to open a Bubble Card popup directly."
};
let Ct = class extends F {
  constructor() {
    super("custom:unifi-protect-camera-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Oe[e];
  }
  getFormData(e) {
    return {
      camera: e.camera ?? "",
      cameras: e.cameras ?? [],
      aspect_ratio: e.aspect_ratio ?? "16:9",
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action,
      show_camera_name: !!e.show_camera_name,
      show_live_badge: !!e.show_live_badge,
      show_last_event: !!e.show_last_event,
      controls_visibility: e.controls_visibility ?? "never",
      controls_style: e.controls_style ?? "none",
      idle_controls: e.idle_controls ?? "none",
      enable_zoom: !!e.enable_zoom,
      show_zoom_controls: !!e.show_zoom_controls,
      show_live_grid: !!e.show_live_grid,
      sync_group: e.sync_group ?? "",
      playback_quality: e.playback_quality ?? "auto"
    };
  }
  getSchema(e, t) {
    const i = e.controls_visibility ?? "never";
    return [
      {
        name: "camera",
        selector: H(t, !1)
      },
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: jt }
        }
      },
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
        title: "Overlays & Controls",
        icon: "mdi:television-play",
        schema: [
          { name: "show_camera_name", selector: { boolean: {} } },
          { name: "show_live_badge", selector: { boolean: {} } },
          { name: "show_last_event", selector: { boolean: {} } },
          {
            name: "controls_visibility",
            selector: {
              select: { mode: "dropdown", options: Zt }
            }
          },
          {
            name: "controls_style",
            selector: {
              select: { mode: "dropdown", options: Yt }
            }
          },
          ...i === "auto" ? [
            {
              name: "idle_controls",
              selector: {
                select: { mode: "dropdown", options: qt }
              }
            }
          ] : [],
          { name: "enable_zoom", selector: { boolean: {} } },
          { name: "show_zoom_controls", selector: { boolean: {} } },
          { name: "show_live_grid", selector: { boolean: {} } },
          {
            name: "cameras",
            selector: H(t, !0)
          }
        ]
      },
      {
        type: "expandable",
        title: "Sync & Playback",
        icon: "mdi:sync",
        schema: [
          { name: "sync_group", selector: { text: {} } },
          {
            name: "playback_quality",
            selector: {
              select: { mode: "dropdown", options: at }
            }
          }
        ]
      }
    ];
  }
};
Ct = ze([
  O("unifi-protect-camera-card-editor")
], Ct);
let Et = class extends F {
  constructor() {
    super("custom:unifi-protect-scrubber-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Oe[e];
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
  getSchema(e, t) {
    const i = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: rt }
        }
      },
      i === "single" ? { name: "camera", selector: H(t, !1) } : { name: "cameras", selector: H(t, !0) },
      { name: "sync_group", selector: { text: {} } },
      {
        type: "expandable",
        title: "Timeline Options",
        icon: "mdi:timeline-clock-outline",
        schema: [
          { name: "title", selector: { text: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: st } }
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
            selector: { select: { mode: "dropdown", options: at } }
          }
        ]
      }
    ];
  }
};
Et = ze([
  O("unifi-protect-scrubber-card-editor")
], Et);
let Pt = class extends F {
  constructor() {
    super("custom:unifi-protect-controls-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Oe[e];
  }
  getFormData(e) {
    return {
      sync_group: e.sync_group ?? "",
      camera: e.camera ?? "",
      cameras: e.cameras ?? [],
      title: e.title ?? "",
      show_transport_dock: e.show_transport_dock ?? !0,
      show_filter_chips: e.show_filter_chips ?? !0,
      visible_filters: e.visible_filters ?? G
    };
  }
  getSchema(e, t) {
    return [
      { name: "sync_group", selector: { text: {} } },
      { name: "camera", selector: H(t, !1) },
      { name: "cameras", selector: H(t, !0) },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Visible Controls",
        icon: "mdi:tune-variant",
        schema: [
          { name: "show_transport_dock", selector: { boolean: {} } },
          { name: "show_filter_chips", selector: { boolean: {} } },
          {
            name: "visible_filters",
            selector: {
              select: {
                multiple: !0,
                mode: "dropdown",
                options: it
              }
            }
          }
        ]
      }
    ];
  }
};
Pt = ze([
  O("unifi-protect-controls-card-editor")
], Pt);
let At = class extends F {
  constructor() {
    super("custom:unifi-protect-events-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return e === "tap_action" ? "Optional action executed after selecting an event (e.g., navigate to a Bubble Card #popup)." : Oe[e];
  }
  getFormData(e) {
    return {
      camera: e.camera ?? "",
      cameras: e.cameras ?? [],
      sync_group: e.sync_group ?? "",
      title: e.title ?? "",
      mode: e.mode ?? "single",
      detections_view: e.detections_view ?? "strip",
      group_overlapping_events: e.group_overlapping_events !== !1,
      default_zoom: e.default_zoom ?? "6h",
      max_height: e.max_height ?? 360,
      max_events: e.max_events ?? 0,
      show_filters: e.show_filters ?? !0,
      visible_filters: e.visible_filters ?? G,
      tap_action: e.tap_action
    };
  }
  getSchema(e, t) {
    return [
      { name: "camera", selector: H(t, !1) },
      { name: "cameras", selector: H(t, !0) },
      { name: "sync_group", selector: { text: {} } },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Display & Filters",
        icon: "mdi:format-list-bulleted",
        schema: [
          {
            name: "mode",
            selector: {
              select: { mode: "dropdown", options: rt }
            }
          },
          {
            name: "detections_view",
            selector: {
              select: { mode: "dropdown", options: _s }
            }
          },
          { name: "group_overlapping_events", selector: { boolean: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: st } }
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
          },
          { name: "show_filters", selector: { boolean: {} } },
          {
            name: "visible_filters",
            selector: {
              select: {
                multiple: !0,
                mode: "dropdown",
                options: it
              }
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
At = ze([
  O("unifi-protect-events-card-editor")
], At);
var xs = Object.defineProperty, $s = Object.getOwnPropertyDescriptor, nt = (e, t, i, s) => {
  for (var a = s > 1 ? void 0 : s ? $s(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (a = (s ? n(t, i, a) : n(a)) || a);
  return s && a && xs(t, i, a), a;
};
let ye = class extends I {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.subscriberId = `upt_main_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new Ut(
      (e) => {
        var i, s;
        const t = ((s = (i = this.session) == null ? void 0 : i.getActiveCamera()) == null ? void 0 : s.entity_id) ?? this.config.camera;
        Ke(this, t ?? void 0, e, {
          tap_action: this.config.tap_action,
          hold_action: this.config.hold_action,
          double_tap_action: this.config.double_tap_action
        });
      },
      () => ({
        tap_action: this.config.tap_action,
        hold_action: this.config.hold_action,
        double_tap_action: this.config.double_tap_action
      })
    );
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-timeline-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: Pe(e),
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      show_event_drawer: !1,
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      controls_visibility: "auto",
      controls_style: "full",
      idle_controls: "none",
      show_camera_name: !1,
      show_live_badge: !0,
      show_zoom_controls: !0,
      enable_zoom: !0,
      show_last_event: !1,
      aspect_ratio: "16:9"
    };
  }
  setConfig(e) {
    var s, a;
    const t = ((s = this.config.sync_group) == null ? void 0 : s.trim()) ?? "", i = ((a = e.sync_group) == null ? void 0 : a.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      controls_visibility: "auto",
      controls_style: "full",
      idle_controls: "none",
      show_live_badge: !0,
      show_zoom_controls: !0,
      enable_zoom: !0,
      aspect_ratio: "16:9",
      ...e
    }, this.session && t !== i && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    var i, s;
    const e = Ne(this.config);
    let t = 0;
    return e.includes("video") && (t += 3), e.includes("timeline") && (t += (i = this.session) != null && i.state.timelineCollapsed ? 1 : 2), e.includes("controls") && (t += 1), e.includes("events") && (t += (s = this.session) != null && s.state.drawerOpen ? 3 : 2), Math.max(2, t);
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
  getSessionOptions() {
    const e = Ne(this.config), t = e.includes("timeline") || e.includes("events") || e.includes("controls") || !!this.config.show_last_event, i = e.includes("timeline") || e.includes("video"), s = this.config.detections_view ? this.config.detections_view === "list" : !!this.config.show_event_drawer;
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom,
      playbackQuality: this.config.playback_quality ?? "auto",
      drawerOpen: s,
      timelineCollapsed: !!this.config.timeline_collapsed,
      needsEvents: t,
      needsDataSource: !0,
      needsScrubTrack: i
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = _e(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  renderSection(e) {
    var r, n, c;
    const t = (r = this.session) == null ? void 0 : r.state, i = (n = this.session) == null ? void 0 : n.getActiveCamera(), s = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : G, a = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [];
    if (e === "video") {
      const o = D(this.config.tap_action) || D(this.config.hold_action) || D(this.config.double_tap_action), l = this.config.show_last_event ? ((c = this.session) == null ? void 0 : c.getLatestEvent(i == null ? void 0 : i.camera_id)) ?? null : null, h = this.session ? this.session.getActiveEventThumb(this.hass, a) : null;
      return p`
        <div
          class="video-tap-surface ${o ? "clickable" : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${i}
            .cameras=${(t == null ? void 0 : t.cameras) ?? []}
            .cardTitle=${this.config.title ?? ""}
            .isLive=${(t == null ? void 0 : t.isLive) ?? !0}
            .playing=${(t == null ? void 0 : t.playing) ?? !0}
            .showLiveGrid=${!!((this.config.mode ?? (t == null ? void 0 : t.mode)) === "multi" && this.config.show_live_grid)}
            .playheadMs=${(t == null ? void 0 : t.playheadMs) ?? Date.now()}
            .playbackUrl=${(t == null ? void 0 : t.playbackUrl) ?? null}
            .downloadUrl=${(t == null ? void 0 : t.downloadUrl) ?? null}
            .previewThumbnailUrl=${h}
            .chunkStartMs=${(t == null ? void 0 : t.chunkStartMs) ?? 0}
            .chunkEndMs=${(t == null ? void 0 : t.chunkEndMs) ?? 0}
            .loadingChunk=${(t == null ? void 0 : t.loadingChunk) ?? !1}
            .footageGap=${(t == null ? void 0 : t.footageGap) ?? !1}
            .isScrubbing=${(t == null ? void 0 : t.isScrubbing) ?? !1}
            .seekSeq=${(t == null ? void 0 : t.seekSeq) ?? 0}
            .scrubTrackUrl=${(t == null ? void 0 : t.scrubTrackUrl) ?? null}
            .scrubTrackStartMs=${(t == null ? void 0 : t.scrubTrackStartMs) ?? 0}
            .scrubTrackEndMs=${(t == null ? void 0 : t.scrubTrackEndMs) ?? 0}
            .dataMode=${(t == null ? void 0 : t.dataMode) ?? "enhanced"}
            .activeChannel=${(t == null ? void 0 : t.activeChannel) ?? 0}
            .activeCameraId=${(i == null ? void 0 : i.camera_id) ?? ""}
            .mode=${this.config.mode ?? (t == null ? void 0 : t.mode) ?? "single"}
            .events=${(t == null ? void 0 : t.events) ?? []}
            .activeFilters=${(t == null ? void 0 : t.activeFilters) ?? ["all"]}
            .activeEventId=${(t == null ? void 0 : t.activeEventId) ?? null}
            .viewStart=${(t == null ? void 0 : t.viewStart) ?? Date.now() - 18e5}
            .viewEnd=${(t == null ? void 0 : t.viewEnd) ?? Date.now() + 18e5}
            .nowMs=${(t == null ? void 0 : t.nowMs) ?? Date.now()}
            .activeZoom=${(t == null ? void 0 : t.activeZoom) ?? "1h"}
            .controlsVisibility=${this.config.controls_visibility ?? "auto"}
            .controlsStyle=${this.config.controls_style ?? "full"}
            .idleControls=${this.config.idle_controls ?? "none"}
            .showCameraName=${!!this.config.show_camera_name}
            .showLiveBadge=${this.config.show_live_badge ?? !0}
            .showZoomControls=${this.config.show_zoom_controls ?? !0}
            .enableZoom=${this.config.enable_zoom ?? !0}
            .showLastEvent=${!!this.config.show_last_event}
            .lastEvent=${l}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .interactiveTap=${o}
            @return-to-live=${() => {
        var d;
        return (d = this.session) == null ? void 0 : d.returnToLive();
      }}
            @toggle-play-pause=${() => {
        var d;
        return (d = this.session) == null ? void 0 : d.togglePlayPause();
      }}
            @skip-seconds=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.skipSeconds(d.detail.deltaSeconds);
      }}
            @step-event=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.stepEvent(d.detail.direction);
      }}
            @zoom-change=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.zoom(d.detail.targetSpanMs);
      }}
            @select-zoom=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.zoom(V[d.detail.preset]);
      }}
            @step-zoom=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.stepZoom(d.detail.direction);
      }}
            @scrub-move=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.scrubMove(d.detail.playheadMs);
      }}
            @scrub-end=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.scrubEnd(d.detail.playheadMs);
      }}
            @seek-time=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.seekTime(d.detail.playheadMs, d.detail.cameraId);
      }}
            @select-event=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.selectEvent(d.detail.event);
      }}
            @select-camera=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.selectCamera(d.detail.cameraId);
      }}
            @playback-progress=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.reportPlaybackProgress(d.detail.playheadMs);
      }}
            @chunk-ended=${(d) => {
        var u;
        return (u = this.session) == null ? void 0 : u.reportChunkEnded(d.detail.chunkEndMs);
      }}
            @video-error=${() => {
        var d;
        return (d = this.session) == null ? void 0 : d.reportVideoError();
      }}
          ></upt-video-player>
        </div>
      `;
    }
    return e === "timeline" ? p`
        <upt-timeline-canvas
          .cameras=${(t == null ? void 0 : t.cameras) ?? []}
          .activeCameraId=${(i == null ? void 0 : i.camera_id) ?? ""}
          .mode=${this.config.mode ?? (t == null ? void 0 : t.mode) ?? "single"}
          .events=${(t == null ? void 0 : t.events) ?? []}
          .activeFilters=${(t == null ? void 0 : t.activeFilters) ?? ["all"]}
          .activeEventId=${(t == null ? void 0 : t.activeEventId) ?? null}
          .viewStart=${(t == null ? void 0 : t.viewStart) ?? Date.now() - 18e5}
          .viewEnd=${(t == null ? void 0 : t.viewEnd) ?? Date.now() + 18e5}
          .playheadMs=${(t == null ? void 0 : t.playheadMs) ?? Date.now()}
          .nowMs=${(t == null ? void 0 : t.nowMs) ?? Date.now()}
          .isLive=${(t == null ? void 0 : t.isLive) ?? !0}
          .activeZoom=${(t == null ? void 0 : t.activeZoom) ?? "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${(t == null ? void 0 : t.dataMode) ?? "enhanced"}
          .collapsed=${(t == null ? void 0 : t.timelineCollapsed) ?? !1}
          @toggle-collapse=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.toggleTimelineCollapsed();
    }}
          @zoom-change=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.zoom(o.detail.targetSpanMs);
    }}
          @select-zoom=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.zoom(V[o.detail.preset]);
    }}
          @step-zoom=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.stepZoom(o.detail.direction);
    }}
          @jump-to-time=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.seekTime(o.detail.timeMs);
    }}
          @return-to-live=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.returnToLive();
    }}
          @scrub-move=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.scrubMove(o.detail.playheadMs);
    }}
          @scrub-end=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.scrubEnd(o.detail.playheadMs);
    }}
          @seek-time=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.seekTime(o.detail.playheadMs, o.detail.cameraId);
    }}
          @select-event=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.selectEvent(o.detail.event);
    }}
        ></upt-timeline-canvas>
      ` : e === "controls" ? p`
        <upt-controls-bar
          .isLive=${(t == null ? void 0 : t.isLive) ?? !0}
          .playing=${(t == null ? void 0 : t.playing) ?? !0}
          .visibleFilters=${s}
          .activeFilters=${(t == null ? void 0 : t.activeFilters) ?? ["all"]}
          @skip-seconds=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.skipSeconds(o.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.togglePlayPause();
    }}
          @filters-change=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.setFilters(o.detail.filters);
    }}
          @step-event=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.stepEvent(o.detail.direction);
    }}
        ></upt-controls-bar>
      ` : e === "events" ? p`
        <upt-event-drawer
          .visible=${!0}
          .listExpanded=${(t == null ? void 0 : t.drawerOpen) ?? !1}
          .events=${a}
          .cameras=${(t == null ? void 0 : t.cameras) ?? []}
          .showCameraName=${(this.config.mode ?? (t == null ? void 0 : t.mode)) === "multi"}
          .activeEventId=${(t == null ? void 0 : t.activeEventId) ?? null}
          @select-event=${(o) => {
      var l;
      return (l = this.session) == null ? void 0 : l.selectEvent(o.detail.event);
    }}
          @toggle-drawer=${() => {
      var o;
      return (o = this.session) == null ? void 0 : o.toggleDrawer();
    }}
        ></upt-event-drawer>
      ` : m;
  }
  render() {
    var i;
    const e = (i = this.session) == null ? void 0 : i.state, t = Ne(this.config);
    return p`
      <ha-card class="card-shell">
        ${(e == null ? void 0 : e.dataMode) === "basic" ? p`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${x.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : m}
        ${t.map((s) => this.renderSection(s))}
      </ha-card>
    `;
  }
};
ye.styles = [
  xe,
  L`
      .video-tap-surface {
        width: 100%;
      }

      .video-tap-surface.clickable {
        cursor: pointer;
      }
    `
];
nt([
  v({ attribute: !1 })
], ye.prototype, "hass", 2);
nt([
  S()
], ye.prototype, "config", 2);
ye = nt([
  O("unifi-protect-timeline-card")
], ye);
window.customCards = window.customCards || [];
window.customCards.some(
  (e) => e.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "Home Assistant-native UniFi Protect live view with a center-locked mobile scrubber, smart-detection filters, detections filmstrip, auto-hiding controls, and sync_group support.",
  preview: !0
});
export {
  ye as UnifiProtectTimelineCard
};
