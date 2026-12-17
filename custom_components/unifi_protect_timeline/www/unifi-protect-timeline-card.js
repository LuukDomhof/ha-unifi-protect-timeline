/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct = globalThis, $t = ct.ShadowRoot && (ct.ShadyCSS === void 0 || ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, _t = Symbol(), Pt = /* @__PURE__ */ new WeakMap();
let Wt = class {
  constructor(t, i, a) {
    if (this._$cssResult$ = !0, a !== _t) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if ($t && t === void 0) {
      const a = i !== void 0 && i.length === 1;
      a && (t = Pt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && Pt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const te = (e) => new Wt(typeof e == "string" ? e : e + "", void 0, _t), q = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((a, s, r) => a + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[r + 1], e[0]);
  return new Wt(i, e, _t);
}, ee = (e, t) => {
  if ($t) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const a = document.createElement("style"), s = ct.litNonce;
    s !== void 0 && a.setAttribute("nonce", s), a.textContent = i.cssText, e.appendChild(a);
  }
}, At = $t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const a of t.cssRules) i += a.cssText;
  return te(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ie, defineProperty: se, getOwnPropertyDescriptor: ae, getOwnPropertyNames: re, getOwnPropertySymbols: ne, getPrototypeOf: oe } = Object, z = globalThis, Tt = z.trustedTypes, le = Tt ? Tt.emptyScript : "", ft = z.reactiveElementPolyfillSupport, Q = (e, t) => e, dt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? le : null;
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
} }, kt = (e, t) => !ie(e, t), Dt = { attribute: !0, type: String, converter: dt, reflect: !1, useDefault: !1, hasChanged: kt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), z.litPropertyMetadata ?? (z.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let W = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Dt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const a = Symbol(), s = this.getPropertyDescriptor(t, a, i);
      s !== void 0 && se(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, a) {
    const { get: s, set: r } = ae(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: s, set(n) {
      const o = s == null ? void 0 : s.call(this);
      r == null || r.call(this, n), this.requestUpdate(t, o, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Dt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Q("elementProperties"))) return;
    const t = oe(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Q("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Q("properties"))) {
      const i = this.properties, a = [...re(i), ...ne(i)];
      for (const s of a) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [a, s] of i) this.elementProperties.set(a, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, a] of this.elementProperties) {
      const s = this._$Eu(i, a);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const a = new Set(t.flat(1 / 0).reverse());
      for (const s of a) i.unshift(At(s));
    } else t !== void 0 && i.push(At(t));
    return i;
  }
  static _$Eu(t, i) {
    const a = i.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const a of i.keys()) this.hasOwnProperty(a) && (t.set(a, this[a]), delete this[a]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ee(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((i) => {
      var a;
      return (a = i.hostConnected) == null ? void 0 : a.call(i);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((i) => {
      var a;
      return (a = i.hostDisconnected) == null ? void 0 : a.call(i);
    });
  }
  attributeChangedCallback(t, i, a) {
    this._$AK(t, a);
  }
  _$ET(t, i) {
    var r;
    const a = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, a);
    if (s !== void 0 && a.reflect === !0) {
      const n = (((r = a.converter) == null ? void 0 : r.toAttribute) !== void 0 ? a.converter : dt).toAttribute(i, a.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    var r, n;
    const a = this.constructor, s = a._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = a.getPropertyOptions(s), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((r = o.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? o.converter : dt;
      this._$Em = s;
      const c = l.fromAttribute(i, o.type);
      this[s] = c ?? ((n = this._$Ej) == null ? void 0 : n.get(s)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, i, a, s = !1, r) {
    var n;
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[t]), a ?? (a = o.getPropertyOptions(t)), !((a.hasChanged ?? kt)(r, i) || a.useDefault && a.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(o._$Eu(t, a)))) return;
      this.C(t, i, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: a, reflect: s, wrapped: r }, n) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? i ?? this[t]), r !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || a || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
    var a;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: o } = n, l = this[r];
        o !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, n, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), (a = this._$EO) == null || a.forEach((s) => {
        var r;
        return (r = s.hostUpdate) == null ? void 0 : r.call(s);
      }), this.update(i)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var i;
    (i = this._$EO) == null || i.forEach((a) => {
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
W.elementStyles = [], W.shadowRootOptions = { mode: "open" }, W[Q("elementProperties")] = /* @__PURE__ */ new Map(), W[Q("finalized")] = /* @__PURE__ */ new Map(), ft == null || ft({ ReactiveElement: W }), (z.reactiveElementVersions ?? (z.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const tt = globalThis, Lt = (e) => e, ht = tt.trustedTypes, It = ht ? ht.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Zt = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, Yt = "?" + O, ce = `<${Yt}>`, R = document, it = () => R.createComment(""), st = (e) => e === null || typeof e != "object" && typeof e != "function", Mt = Array.isArray, de = (e) => Mt(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", vt = `[ 	
\f\r]`, J = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ot = /-->/g, zt = />/g, H = RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ft = /'/g, Ht = /"/g, Gt = /^(?:script|style|textarea|title)$/i, he = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), d = he(1), G = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Ut = /* @__PURE__ */ new WeakMap(), j = R.createTreeWalker(R, 129);
function Xt(e, t) {
  if (!Mt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return It !== void 0 ? It.createHTML(t) : t;
}
const pe = (e, t) => {
  const i = e.length - 1, a = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = J;
  for (let o = 0; o < i; o++) {
    const l = e[o];
    let c, p, h = -1, v = 0;
    for (; v < l.length && (n.lastIndex = v, p = n.exec(l), p !== null); ) v = n.lastIndex, n === J ? p[1] === "!--" ? n = Ot : p[1] !== void 0 ? n = zt : p[2] !== void 0 ? (Gt.test(p[2]) && (s = RegExp("</" + p[2], "g")), n = H) : p[3] !== void 0 && (n = H) : n === H ? p[0] === ">" ? (n = s ?? J, h = -1) : p[1] === void 0 ? h = -2 : (h = n.lastIndex - p[2].length, c = p[1], n = p[3] === void 0 ? H : p[3] === '"' ? Ht : Ft) : n === Ht || n === Ft ? n = H : n === Ot || n === zt ? n = J : (n = H, s = void 0);
    const g = n === H && e[o + 1].startsWith("/>") ? " " : "";
    r += n === J ? l + ce : h >= 0 ? (a.push(c), l.slice(0, h) + Zt + l.slice(h) + O + g) : l + O + (h === -2 ? o : g);
  }
  return [Xt(e, r + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class at {
  constructor({ strings: t, _$litType$: i }, a) {
    let s;
    this.parts = [];
    let r = 0, n = 0;
    const o = t.length - 1, l = this.parts, [c, p] = pe(t, i);
    if (this.el = at.createElement(c, a), j.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = j.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Zt)) {
          const v = p[n++], g = s.getAttribute(h).split(O), k = /([.?@])?(.*)/.exec(v);
          l.push({ type: 1, index: r, name: k[2], strings: g, ctor: k[1] === "." ? fe : k[1] === "?" ? ve : k[1] === "@" ? me : pt }), s.removeAttribute(h);
        } else h.startsWith(O) && (l.push({ type: 6, index: r }), s.removeAttribute(h));
        if (Gt.test(s.tagName)) {
          const h = s.textContent.split(O), v = h.length - 1;
          if (v > 0) {
            s.textContent = ht ? ht.emptyScript : "";
            for (let g = 0; g < v; g++) s.append(h[g], it()), j.nextNode(), l.push({ type: 2, index: ++r });
            s.append(h[v], it());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Yt) l.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(O, h + 1)) !== -1; ) l.push({ type: 7, index: r }), h += O.length - 1;
      }
      r++;
    }
  }
  static createElement(t, i) {
    const a = R.createElement("template");
    return a.innerHTML = t, a;
  }
}
function X(e, t, i = e, a) {
  var n, o;
  if (t === G) return t;
  let s = a !== void 0 ? (n = i._$Co) == null ? void 0 : n[a] : i._$Cl;
  const r = st(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((o = s == null ? void 0 : s._$AO) == null || o.call(s, !1), r === void 0 ? s = void 0 : (s = new r(e), s._$AT(e, i, a)), a !== void 0 ? (i._$Co ?? (i._$Co = []))[a] = s : i._$Cl = s), s !== void 0 && (t = X(e, s._$AS(e, t.values), s, a)), t;
}
class ue {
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
    const { el: { content: i }, parts: a } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? R).importNode(i, !0);
    j.currentNode = s;
    let r = j.nextNode(), n = 0, o = 0, l = a[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let c;
        l.type === 2 ? c = new nt(r, r.nextSibling, this, t) : l.type === 1 ? c = new l.ctor(r, l.name, l.strings, this, t) : l.type === 6 && (c = new ge(r, this, t)), this._$AV.push(c), l = a[++o];
      }
      n !== (l == null ? void 0 : l.index) && (r = j.nextNode(), n++);
    }
    return j.currentNode = R, s;
  }
  p(t) {
    let i = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, i), i += a.strings.length - 2) : a._$AI(t[i])), i++;
  }
}
class nt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, i, a, s) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = a, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    t = X(this, t, i), st(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== G && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : de(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== u && st(this._$AH) ? this._$AA.nextSibling.data = t : this.T(R.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: i, _$litType$: a } = t, s = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = at.createElement(Xt(a.h, a.h[0]), this.options)), a);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(i);
    else {
      const n = new ue(s, this), o = n.u(this.options);
      n.p(i), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = Ut.get(t.strings);
    return i === void 0 && Ut.set(t.strings, i = new at(t)), i;
  }
  k(t) {
    Mt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let a, s = 0;
    for (const r of t) s === i.length ? i.push(a = new nt(this.O(it()), this.O(it()), this, this.options)) : a = i[s], a._$AI(r), s++;
    s < i.length && (this._$AR(a && a._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, i); t !== this._$AB; ) {
      const s = Lt(t).nextSibling;
      Lt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var i;
    this._$AM === void 0 && (this._$Cv = t, (i = this._$AP) == null || i.call(this, t));
  }
}
class pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, a, s, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = r, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = u;
  }
  _$AI(t, i = this, a, s) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = X(this, t, i, 0), n = !st(t) || t !== this._$AH && t !== G, n && (this._$AH = t);
    else {
      const o = t;
      let l, c;
      for (t = r[0], l = 0; l < r.length - 1; l++) c = X(this, o[a + l], i, l), c === G && (c = this._$AH[l]), n || (n = !st(c) || c !== this._$AH[l]), c === u ? t = u : t !== u && (t += (c ?? "") + r[l + 1]), this._$AH[l] = c;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class fe extends pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class ve extends pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class me extends pt {
  constructor(t, i, a, s, r) {
    super(t, i, a, s, r), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = X(this, t, i, 0) ?? u) === G) return;
    const a = this._$AH, s = t === u && a !== u || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, r = t !== u && (a === u || s);
    s && this.element.removeEventListener(this.name, this, a), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ge {
  constructor(t, i, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    X(this, t);
  }
}
const mt = tt.litHtmlPolyfillSupport;
mt == null || mt(at, nt), (tt.litHtmlVersions ?? (tt.litHtmlVersions = [])).push("3.3.3");
const be = (e, t, i) => {
  const a = (i == null ? void 0 : i.renderBefore) ?? t;
  let s = a._$litPart$;
  if (s === void 0) {
    const r = (i == null ? void 0 : i.renderBefore) ?? null;
    a._$litPart$ = s = new nt(t.insertBefore(it(), r), r, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis;
class D extends W {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = be(i, this.renderRoot, this.renderOptions);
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
    return G;
  }
}
var Vt;
D._$litElement$ = !0, D.finalized = !0, (Vt = N.litElementHydrateSupport) == null || Vt.call(N, { LitElement: D });
const gt = N.litElementPolyfillSupport;
gt == null || gt({ LitElement: D });
(N.litElementVersions ?? (N.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const K = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ye = { attribute: !0, type: String, converter: dt, reflect: !1, hasChanged: kt }, xe = (e = ye, t, i) => {
  const { kind: a, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), a === "setter" && ((e = Object.create(e)).wrapped = !0), r.set(i.name, e), a === "accessor") {
    const { name: n } = i;
    return { set(o) {
      const l = t.get.call(this);
      t.set.call(this, o), this.requestUpdate(n, l, e, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, e, o), o;
    } };
  }
  if (a === "setter") {
    const { name: n } = i;
    return function(o) {
      const l = this[n];
      t.call(this, o), this.requestUpdate(n, l, e, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function f(e) {
  return (t, i) => typeof i == "object" ? xe(e, t, i) : ((a, s, r) => {
    const n = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, a), n ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function m(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const we = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ut(e, t) {
  return (i, a, s) => {
    const r = (n) => {
      var o;
      return ((o = n.renderRoot) == null ? void 0 : o.querySelector(e)) ?? null;
    };
    return we(i, a, { get() {
      return r(this);
    } });
  };
}
const U = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, St = ["24h", "6h", "1h", "15m", "5m"], Z = 120 * 1e3, et = 2880 * 60 * 1e3, L = [0.5, 1, 2, 4, 8], Y = [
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
  alertCircle: "M13 13h-2V7h2m0 10h-2v-2h2M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z"
};
var $e = Object.defineProperty, _e = Object.getOwnPropertyDescriptor, ot = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? _e(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && $e(t, i, s), s;
};
let B = class extends D {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0, this.visibleFilters = Y, this.activeFilters = ["all"];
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
    const t = new Set(this.activeFilters.filter((a) => a !== "all"));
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
    const e = this.activeFilters.length === 0 || this.activeFilters.includes("all");
    return d`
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
            ${this.isLive ? d`
                  <span class="live-dot"></span>
                  <span>LIVE</span>
                ` : d`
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
      const i = A[t], a = !e && this.activeFilters.includes(t);
      return d`
              <button
                type="button"
                class="chip ${a ? "active" : ""}"
                style="--chip-color: ${i.color}"
                aria-pressed=${String(a)}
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
      </div>
    `;
  }
};
B.styles = q`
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
ot([
  f({ type: Boolean })
], B.prototype, "isLive", 2);
ot([
  f({ type: Boolean })
], B.prototype, "playing", 2);
ot([
  f({ attribute: !1 })
], B.prototype, "visibleFilters", 2);
ot([
  f({ attribute: !1 })
], B.prototype, "activeFilters", 2);
B = ot([
  K("upt-controls-bar")
], B);
const qt = [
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
function lt(e) {
  const t = [];
  for (const i of e.smart_detect_types)
    t.includes(i) || t.push(i);
  return t.includes(e.type) || t.push(e.type), t;
}
function jt(e) {
  const t = lt(e);
  for (const i of qt)
    if (t.includes(i)) return i;
  return e.type;
}
function ke(e, t = ["all"]) {
  const i = [];
  if (e.smart_detect_types.length > 0) {
    for (const r of e.smart_detect_types)
      i.includes(r) || i.push(r);
    e.type !== "motion" && !i.includes(e.type) && i.push(e.type);
  } else
    i.push(e.type);
  const a = t.length === 0 || t.includes("all"), s = a ? i : i.filter((r) => t.includes(r));
  return s.length > 0 ? s : a ? [e.type] : lt(e).filter((r) => t.includes(r));
}
const Me = 22;
function Se(e, t, i, a, s, r = Me) {
  const n = Math.max(1, a - i), o = Math.max(1, s), l = /* @__PURE__ */ new Map();
  for (const p of e) {
    if (p.end < i || p.start > a) continue;
    const h = Math.max(p.start, i), v = Math.max(h, Math.min(p.end, a)), g = Math.max(0, (h - i) / n * 100), k = (v - h) / n * 100, y = k / 100 * o, C = y >= r, E = ke(p, t);
    for (const F of E) {
      const V = l.get(F) ?? [];
      V.push({
        event: p,
        type: F,
        leftPct: g,
        widthPct: k,
        widthPx: y,
        showIcon: C
      }), l.set(F, V);
    }
  }
  const c = [];
  for (const p of qt) {
    const h = l.get(p);
    !h || h.length === 0 || c.push({
      type: p,
      hasIcons: h.some((v) => v.showIcon),
      segments: h
    });
  }
  return c;
}
function Ce(e, t) {
  return t.length === 0 || t.includes("all") ? !0 : lt(e).some((a) => t.includes(a));
}
function Ct(e, t) {
  return e.filter((i) => Ce(i, t));
}
function Kt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e)
    t.set(i.id, i);
  return Array.from(t.values()).sort((i, a) => i.start - a.start);
}
function Ee(e, t, i, a) {
  const s = Kt(Ct(e, a));
  if (s.length === 0) return null;
  if (i === "prev") {
    for (let r = s.length - 1; r >= 0; r--)
      if (s[r].start < t - 1500)
        return s[r];
    return s[0].start < t ? s[0] : null;
  }
  for (let r = 0; r < s.length; r++)
    if (s[r].start > t + 1500)
      return s[r];
  return null;
}
function Jt(e, t, i) {
  const a = i - t;
  return a <= 0 ? 0 : (e - t) / a;
}
function Pe(e, t, i) {
  return Math.round(t + e * (i - t));
}
const bt = [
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
function Ae(e, t, i) {
  const a = t - e;
  if (a <= 0 || i <= 0) return [];
  const s = Math.max(3, Math.floor(i / 110)), r = a / s, n = bt.find((h) => h >= r) ?? bt[bt.length - 1], o = n / 4, l = new Date(e).getTimezoneOffset() * 60 * 1e3, c = Math.ceil((e - l) / o) * o + l, p = [];
  for (let h = c; h <= t; h += o) {
    const v = Math.abs((h - l) % n), g = v < 1e3 || Math.abs(n - v) < 1e3;
    p.push({
      time: h,
      ratio: Jt(h, e, t),
      major: g,
      label: g ? Te(h, a) : ""
    });
  }
  return p;
}
function Te(e, t) {
  const i = new Date(e), a = String(i.getHours()).padStart(2, "0"), s = String(i.getMinutes()).padStart(2, "0"), r = String(i.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && i.getSeconds() !== 0 ? `${a}:${s}:${r}` : a === "00" && s === "00" ? i.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${a}:${s}`;
}
function Qt(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function yt(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function xt(e) {
  const t = Math.max(0, Math.round(e / 1e3));
  if (t < 60) return `${t}s`;
  const i = Math.floor(t / 60), a = t % 60;
  return a > 0 ? `${i}m ${a}s` : `${i}m`;
}
function De(e) {
  const t = new Date(e), i = t.getFullYear(), a = String(t.getMonth() + 1).padStart(2, "0"), s = String(t.getDate()).padStart(2, "0");
  return `${i}-${a}-${s}`;
}
function Le(e) {
  const t = new Date(e), i = String(t.getHours()).padStart(2, "0"), a = String(t.getMinutes()).padStart(2, "0");
  return `${i}:${a}`;
}
function Ie(e, t) {
  if (!e) return null;
  const i = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", a = /* @__PURE__ */ new Date(`${e}T${i}:00`);
  return Number.isNaN(a.getTime()) ? null : a.getTime();
}
function Oe(e, t) {
  const i = Math.max(Z, Math.min(et, t)), a = i / 2, s = Math.max(0, Math.round(e - a));
  return { start: s, end: Math.round(s + i) };
}
function Nt(e, t = Date.now()) {
  const i = new Date(e), a = new Date(t), s = Qt(e);
  if (i.getFullYear() === a.getFullYear() && i.getMonth() === a.getMonth() && i.getDate() === a.getDate())
    return `Today • ${s}`;
  const n = new Date(a);
  return n.setDate(a.getDate() - 1), i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate() ? `Yesterday • ${s}` : `${i.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${s}`;
}
var ze = Object.defineProperty, Fe = Object.getOwnPropertyDescriptor, T = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Fe(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && ze(t, i, s), s;
};
let P = class extends D {
  constructor() {
    super(...arguments), this.visible = !0, this.listExpanded = !1, this.events = [], this.cameras = [], this.showCameraName = !1, this.activeEventId = null, this.canScrollLeft = !1, this.canScrollRight = !1, this.isDraggingStrip = !1, this.stripPointerId = null, this.stripDragStartX = 0, this.stripDragStartScrollLeft = 0, this.stripDidDrag = !1, this.suppressNextClick = !1;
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
    const t = Math.max(0, e.scrollWidth - e.clientWidth), i = e.scrollLeft > 2, a = t > 2 && e.scrollLeft < t - 2;
    i !== this.canScrollLeft && (this.canScrollLeft = i), a !== this.canScrollRight && (this.canScrollRight = a);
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
  render() {
    if (!this.visible) return u;
    const e = new Map(this.cameras.map((i) => [i.camera_id, i.name])), t = [...this.events].reverse();
    return d`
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
                d=${this.listExpanded ? x.viewCarousel : x.formatList}
              ></path>
            </svg>
            <span>${this.listExpanded ? "Strip" : "List"}</span>
          </button>
        </div>

        ${t.length === 0 ? d`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? d`
                <div class="list-drawer">
                  ${t.map((i) => {
      const a = jt(i), s = A[a] ?? A.motion, r = lt(i).map((l) => {
        var c;
        return ((c = A[l]) == null ? void 0 : c.label) ?? l;
      }).join(", "), n = e.get(i.camera_id) ?? i.camera_id, o = i.id === this.activeEventId;
      return d`
                      <button
                        type="button"
                        class="event-row ${o ? "active" : ""}"
                        @click=${() => this.emitSelect(i)}
                      >
                        ${i.thumbnail_url ? d`
                              <img
                                class="thumb"
                                src=${i.thumbnail_url}
                                alt=${r}
                                loading="lazy"
                                @error=${(l) => {
        l.target.style.display = "none";
      }}
                              />
                            ` : d`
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
                            <span class="title-text">${r}</span>
                            ${this.showCameraName ? d`<span class="sub-line">• ${n}</span>` : u}
                          </div>
                          <div class="sub-line">
                            ${Qt(i.start)} •
                            ${xt(i.end - i.start)}
                          </div>
                        </div>

                        ${i.score !== null ? d`<span class="score">${i.score}%</span>` : u}
                      </button>
                    `;
    })}
                </div>
              ` : d`
                <div class="filmstrip-wrap">
                  ${this.canScrollLeft ? d`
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
                      ` : u}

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
                    @lostpointercapture=${this.endStripDrag}
                  >
                    ${t.map((i) => {
      const a = jt(i), s = A[a] ?? A.motion, r = e.get(i.camera_id) ?? i.camera_id, n = i.id === this.activeEventId;
      return d`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${n ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(i)}
                        >
                          <div class="strip-media">
                            ${i.thumbnail_url ? d`
                                  <img
                                    src=${i.thumbnail_url}
                                    alt=${s.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(o) => {
        o.target.style.display = "none";
      }}
                                  />
                                ` : d`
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
                                >${this.formatShortClock(i.start)}</span
                              >
                              <span class="strip-dur"
                                >${xt(i.end - i.start)}</span
                              >
                            </div>
                            ${this.showCameraName ? d`<div class="strip-cam">${r}</div>` : u}
                          </div>
                        </button>
                      `;
    })}
                  </div>

                  ${this.canScrollRight ? d`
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
                      ` : u}
                </div>
              `}
      </div>
    `;
  }
};
P.styles = q`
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
T([
  f({ type: Boolean })
], P.prototype, "visible", 2);
T([
  f({ type: Boolean })
], P.prototype, "listExpanded", 2);
T([
  f({ attribute: !1 })
], P.prototype, "events", 2);
T([
  f({ attribute: !1 })
], P.prototype, "cameras", 2);
T([
  f({ type: Boolean })
], P.prototype, "showCameraName", 2);
T([
  f({ type: String })
], P.prototype, "activeEventId", 2);
T([
  m()
], P.prototype, "canScrollLeft", 2);
T([
  m()
], P.prototype, "canScrollRight", 2);
T([
  m()
], P.prototype, "isDraggingStrip", 2);
T([
  ut(".filmstrip")
], P.prototype, "filmstripEl", 2);
P = T([
  K("upt-event-drawer")
], P);
var He = Object.defineProperty, Ue = Object.getOwnPropertyDescriptor, M = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Ue(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && He(t, i, s), s;
};
let w = class extends D {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.collapsed = !1, this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.isActivelyDragging = !1, this.activePointers = /* @__PURE__ */ new Map(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartX = 0, this.dragStartTime = 0, this.dragStartEventId = null, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0, this.doubleTapStartY = 0, this.doubleTapStartSpan = 0, this.lastTapTime = 0, this.lastTapX = 0, this.lastTapY = 0, this.eventLookup = /* @__PURE__ */ new Map();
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
    if (this.mode === "multi" && this.cameras.length > 0)
      return this.cameras;
    const e = this.cameras.find((t) => t.camera_id === this.activeCameraId) ?? this.cameras[0];
    return e ? [e] : [];
  }
  handleWheel(e) {
    e.preventDefault();
    const t = this.viewEnd - this.viewStart, i = e.deltaY > 0 ? 1.25 : 0.8, a = Math.max(
      Z,
      Math.min(et, t * i)
    );
    this.emit("zoom-change", { targetSpanMs: a, anchorRatio: 0.5 });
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
    const t = e.target, i = t == null ? void 0 : t.closest(".lane"), a = t == null ? void 0 : t.closest(".event-bar");
    this.dragStartCameraId = (i == null ? void 0 : i.dataset.cameraId) || void 0, this.dragStartEventId = (a == null ? void 0 : a.dataset.eventId) || null;
    const s = Date.now(), r = !this.dragStartEventId && s - this.lastTapTime < 340 && Math.hypot(e.clientX - this.lastTapX, e.clientY - this.lastTapY) < 44;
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
        const n = Array.from(this.activePointers.values()), o = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), l = this.pinchStartDist / Math.max(12, o), c = Math.max(
          Z,
          Math.min(et, this.pinchStartSpan * l)
        );
        this.emit("zoom-change", { targetSpanMs: c, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const n = e.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const o = Math.pow(2, -n / 90), l = Math.max(
        Z,
        Math.min(et, this.doubleTapStartSpan * o)
      );
      this.emit("zoom-change", { targetSpanMs: l, anchorRatio: 0.5 });
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId || !this.lanesEl)
      return;
    const t = e.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const i = Math.max(100, this.lanesEl.clientWidth), a = this.viewEnd - this.viewStart, s = -(t / i) * a, r = Math.min(
      this.nowMs,
      Math.max(0, this.dragStartTime + s)
    );
    this.emit("scrub-move", {
      playheadMs: Math.round(r),
      panDeltaMs: s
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
        const l = this.viewEnd - this.viewStart, c = Math.max(Z, l * 0.5);
        this.emit("zoom-change", { targetSpanMs: c, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId) {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    const t = this.didMove, i = this.dragStartEventId, a = this.dragStartCameraId;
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
    const s = this.lanesEl.getBoundingClientRect(), r = Math.max(0, Math.min(1, (e.clientX - s.left) / s.width)), n = Math.min(
      this.nowMs,
      Math.max(0, Pe(r, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: n, cameraId: a });
  }
  handlePointerCancel(e) {
    this.releaseCaptureSafe(e.pointerId), this.activePointers.delete(e.pointerId);
    const t = this.gestureMode === "scrub" && e.pointerId === this.dragPointerId && this.didMove;
    (this.activePointers.size === 0 || e.pointerId === this.dragPointerId) && this.resetGestureState(), t && this.emit("scrub-end", { playheadMs: this.playheadMs });
  }
  handleEventHover(e, t) {
    "ontouchstart" in window && t !== null || this.isActivelyDragging && t !== null || (this.hoveredEvent = t, this.hoverThumbFailed = !1, this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, e.clientX - 115)), this.hoverY = Math.max(12, e.clientY - 190));
  }
  handleDateOrTimeChange() {
    const e = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), i = Ie(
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
    const e = this.getDisplayedCameras(), t = Ae(this.viewStart, this.viewEnd, this.canvasWidth), i = Ct(this.events, this.activeFilters), a = Jt(this.nowMs, this.viewStart, this.viewEnd), s = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const c of i)
      this.eventLookup.set(c.id, c);
    const r = e.length > 1 ? Math.max(54, Math.floor(this.heightPx / e.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), n = Math.max(0, Math.min(100, a * 100)), o = De(s), l = Le(s);
    return d`
      <div class="scrubber-section ${this.collapsed ? "collapsed" : ""}">
        <div class="scrubber-header">
          <div class="header-left">
            ${this.collapsed ? d`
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
                ` : d`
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

          ${this.collapsed ? d`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${yt(s)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${Nt(s, this.nowMs)}
                </button>
              ` : d`
                <div class="timestamp-pill" title=${yt(s)}>
                  ${Nt(s, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${this.isLive ? u : d`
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
            ${this.collapsed ? u : d`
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
                `}
            <button
              type="button"
              class="header-pill-btn icon-only"
              aria-expanded=${String(!this.collapsed)}
              aria-label=${this.collapsed ? "Expand scrub bar" : "Collapse scrub bar"}
              title=${this.collapsed ? "Expand scrub bar" : "Collapse scrub bar"}
              @click=${this.handleToggleCollapse}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d=${this.collapsed ? x.chevronDown : x.chevronUp}
                ></path>
              </svg>
            </button>
          </div>
        </div>

        ${!this.collapsed && this.zoomMenuOpen ? d`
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
                  ${St.map(
      (c) => d`
                      <button
                        type="button"
                        class="sheet-btn ${this.activeZoom === c ? "active" : ""}"
                        @click=${() => {
        this.emit("select-zoom", { preset: c }), this.zoomMenuOpen = !1;
      }}
                      >
                        ${c}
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
            ` : u}

        ${!this.collapsed && this.jumpSheetOpen ? d`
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
            ` : u}

        ${this.collapsed ? u : d`
              <div class="timeline-well">
                <div class="axis-row">
                  ${t.map(
      (c) => d`
                      <div
                        class="tick ${c.major ? "major" : ""}"
                        style="left: ${(c.ratio * 100).toFixed(4)}%"
                      >
                        ${c.label ? d`<span class="tick-label">${c.label}</span>` : u}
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
                  @lostpointercapture=${this.handlePointerCancel}
                >
                  ${e.map((c) => {
      const p = i.filter(
        (k) => k.camera_id === c.camera_id || k.entity_id === c.entity_id
      ), h = Se(
        p,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), v = e.length > 1, g = h.length > 4;
      return d`
                      <div
                        class="lane ${v ? "has-badge" : ""} ${c.camera_id === this.activeCameraId && e.length > 1 ? "focused" : ""}"
                        data-camera-id=${c.camera_id}
                        style="min-height: ${r}px"
                      >
                        ${v ? d`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${c.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${c.name}</span>
                              </div>
                            ` : u}

                        ${this.dataMode === "enhanced" && c.is_recording ? d`<div
                              class="recording-bar"
                              style="width: ${n.toFixed(2)}%"
                            ></div>` : u}

                        <div class="track-stack">
                          ${h.map((k) => {
        const y = A[k.type] ?? A.motion, C = k.hasIcons ? g ? 14 : 16 : g ? 5 : 7;
        return d`
                              <div
                                class="detection-track"
                                style="height: ${C}px"
                                data-track-type=${k.type}
                              >
                                ${k.segments.map((E) => {
          const F = E.event.id === this.activeEventId;
          return d`
                                    <div
                                      class="event-bar ${F ? "active" : ""}"
                                      data-event-id=${E.event.id}
                                      style="left: ${E.leftPct.toFixed(
            3
          )}%; width: max(3px, ${E.widthPct.toFixed(
            3
          )}%); background: ${y.color}; --bar-color: ${y.color};"
                                      @mousemove=${(V) => this.handleEventHover(V, E.event)}
                                      @mouseleave=${(V) => this.handleEventHover(V, null)}
                                    >
                                      ${E.showIcon ? d`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${y.iconPath}></path>
                                            </svg>
                                          ` : u}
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

                  ${n < 100 ? d`<div
                        class="future-shade"
                        style="left: ${n.toFixed(3)}%"
                      ></div>` : u}

                  ${a >= 0 && a <= 1 ? d`<div
                        class="now-marker"
                        style="left: ${(a * 100).toFixed(3)}%"
                      ></div>` : u}
                </div>

                <div class="center-needle">
                  <div class="center-needle-cap"></div>
                </div>
              </div>
            `}
      </div>

      ${!this.collapsed && this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : u}
    `;
  }
  renderHoverTooltip(e) {
    const t = lt(e);
    return d`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${e.thumbnail_url && !this.hoverThumbFailed ? d`
              <img
                src=${e.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : u}
        <div class="tooltip-body">
          <strong>${yt(e.start)}</strong>
          <span>Duration: ${xt(e.end - e.start)}</span>
          <div class="tooltip-badges">
            ${t.map((i) => {
      const a = A[i] ?? A.motion;
      return d`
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

    .scrubber-section.collapsed {
      padding: 8px 12px 4px;
      gap: 0;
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
  f({ type: String })
], w.prototype, "activeEventId", 2);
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
  f({ type: Boolean })
], w.prototype, "collapsed", 2);
M([
  m()
], w.prototype, "hoveredEvent", 2);
M([
  m()
], w.prototype, "hoverX", 2);
M([
  m()
], w.prototype, "hoverY", 2);
M([
  m()
], w.prototype, "hoverThumbFailed", 2);
M([
  m()
], w.prototype, "canvasWidth", 2);
M([
  m()
], w.prototype, "zoomMenuOpen", 2);
M([
  m()
], w.prototype, "jumpSheetOpen", 2);
M([
  m()
], w.prototype, "isActivelyDragging", 2);
M([
  ut(".lanes-area")
], w.prototype, "lanesEl", 2);
w = M([
  K("upt-timeline-canvas")
], w);
var je = Object.defineProperty, Ne = Object.getOwnPropertyDescriptor, S = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Ne(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && je(t, i, s), s;
};
let _ = class extends D {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.dataMode = "enhanced", this.activeChannel = 0, this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.isFullscreen = !1, this.boundFullscreenChange = () => {
      this.isFullscreen = document.fullscreenElement === this.rootEl;
    }, this.boundKeyDown = (e) => {
      e.key === "Escape" && (this.cameraMenuOpen || this.speedMenuOpen) && (this.cameraMenuOpen = !1, this.speedMenuOpen = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("fullscreenchange", this.boundFullscreenChange), document.addEventListener("keydown", this.boundKeyDown);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("fullscreenchange", this.boundFullscreenChange), document.removeEventListener("keydown", this.boundKeyDown);
  }
  updated(e) {
    e.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl && this.syncVideoOffsetAndPlay(), e.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoEl && this.videoEl.pause()), e.has("playing") && !this.isLive && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
  }
  syncVideoOffsetAndPlay() {
    const e = this.videoEl;
    if (!e) return;
    e.playbackRate = L[this.speedIndex], e.muted = this.muted;
    const t = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1e3), i = () => {
      Number.isFinite(e.duration) && t > 0.25 && t < e.duration && (e.currentTime = t), this.playing && e.play().catch(() => {
      });
    };
    e.readyState >= 1 ? i() : e.addEventListener("loadedmetadata", i, { once: !0 });
  }
  handleTimeUpdate() {
    const e = this.videoEl;
    if (!e || this.isLive || !this.chunkStartMs) return;
    const t = this.chunkStartMs + e.currentTime * 1e3;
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
  setSpeedIndex(e) {
    const t = Math.max(
      0,
      Math.min(L.length - 1, Math.round(e))
    );
    this.speedIndex = t, this.videoEl && (this.videoEl.playbackRate = L[this.speedIndex]);
  }
  toggleSpeedMenu() {
    this.speedMenuOpen = !this.speedMenuOpen, this.speedMenuOpen && (this.cameraMenuOpen = !1);
  }
  toggleMute() {
    this.muted = !this.muted, this.videoEl && (this.videoEl.muted = this.muted);
  }
  toggleFullscreen() {
    const e = this.rootEl;
    e && (document.fullscreenElement ? document.exitFullscreen().catch(() => {
    }) : e.requestFullscreen && e.requestFullscreen().catch(() => {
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
  emitSelectCamera(e) {
    this.cameraMenuOpen = !1, this.dispatchEvent(
      new CustomEvent("select-camera", {
        detail: { cameraId: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  renderHaStream(e) {
    var r, n, o;
    const t = (e == null ? void 0 : e.entity_id) ?? "", i = t ? (n = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : n[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && i)
      return d`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${i}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const s = ((o = i == null ? void 0 : i.attributes) == null ? void 0 : o.entity_picture) ?? "";
    return d`
      <div class="mock-live-stage">
        ${s ? d`<img src=${s} alt=${(e == null ? void 0 : e.name) ?? "Camera"} />` : u}
        ${s ? u : d`
              <div class="cam-label">${(e == null ? void 0 : e.name) ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${e ? `${e.model || "UniFi Protect"} • ${e.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
              </div>
            `}
      </div>
    `;
  }
  render() {
    const e = this.camera, t = this.isLive && this.showLiveGrid && this.cameras.length > 1, i = L[this.speedIndex], a = (e == null ? void 0 : e.name) || this.cardTitle || "UniFi Protect", s = this.cameras.length > 1;
    return d`
      <div class="player-root">
        ${this.cameraMenuOpen || this.speedMenuOpen ? d`<div
              class="popover-backdrop"
              @click=${() => {
      this.cameraMenuOpen = !1, this.speedMenuOpen = !1;
    }}
            ></div>` : u}

        <div class="top-overlay">
          <div class="cam-selector-wrap">
            ${s ? d`
                  <button
                    class="glass-pill"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded=${String(this.cameraMenuOpen)}
                    aria-label="Switch camera"
                    @click=${() => {
      this.cameraMenuOpen = !this.cameraMenuOpen, this.cameraMenuOpen && (this.speedMenuOpen = !1);
    }}
                  >
                    <span
                      class="cam-status-dot ${(e == null ? void 0 : e.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${x.chevronDown}></path>
                    </svg>
                  </button>
                  ${this.cameraMenuOpen ? d`
                        <div class="camera-popover" role="listbox">
                          ${this.cameras.map(
      (r) => d`
                              <button
                                type="button"
                                role="option"
                                aria-selected=${String(
        r.camera_id === (e == null ? void 0 : e.camera_id)
      )}
                                class="camera-option ${r.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                                @click=${() => this.emitSelectCamera(r.camera_id)}
                              >
                                <span class="camera-option-left">
                                  <span
                                    class="cam-status-dot ${r.is_connected ? "" : "offline"}"
                                  ></span>
                                  <span class="camera-option-name"
                                    >${r.name}</span
                                  >
                                </span>
                              </button>
                            `
    )}
                        </div>
                      ` : u}
                ` : d`
                  <div class="glass-pill">
                    <span
                      class="cam-status-dot ${(e == null ? void 0 : e.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                  </div>
                `}
          </div>

          <div class="action-cluster">
            ${this.isLive ? u : d`
                  <button
                    type="button"
                    class="speed-btn ${this.speedMenuOpen ? "active" : i !== 1 ? "modified" : ""}"
                    aria-haspopup="dialog"
                    aria-expanded=${String(this.speedMenuOpen)}
                    @click=${this.toggleSpeedMenu}
                    title="Adjust playback speed"
                    aria-label="Playback speed ${i}x"
                  >
                    ${i}x
                  </button>
                `}
            ${!this.isLive && this.speedMenuOpen ? d`
                  <div
                    class="speed-popover"
                    role="dialog"
                    aria-label="Playback speed selector"
                  >
                    <div class="speed-popover-header">
                      <span>Playback speed</span>
                      <span class="speed-current-badge">${i}x</span>
                    </div>

                    <div class="speed-slider-shell">
                      <div class="speed-track-bg"></div>
                      <div
                        class="speed-track-fill"
                        style="width: ${(this.speedIndex / (L.length - 1) * 100).toFixed(2)}%"
                      ></div>
                      ${L.map(
      (r, n) => d`
                          <span
                            class="speed-notch-dot ${n <= this.speedIndex ? "passed" : ""} ${n === this.speedIndex ? "selected" : ""}"
                            style="left: ${(n / (L.length - 1) * 100).toFixed(2)}%"
                          ></span>
                        `
    )}
                      <input
                        class="speed-range"
                        type="range"
                        min="0"
                        max=${String(L.length - 1)}
                        step="1"
                        .value=${String(this.speedIndex)}
                        aria-label="Playback speed"
                        aria-valuetext="${i}x"
                        @input=${(r) => this.setSpeedIndex(
      Number(r.target.value)
    )}
                      />
                    </div>

                    <div class="speed-notches-row">
                      ${L.map(
      (r, n) => d`
                          <button
                            type="button"
                            class="speed-notch-btn ${n === this.speedIndex ? "active" : ""}"
                            @click=${() => this.setSpeedIndex(n)}
                          >
                            ${r}x
                          </button>
                        `
    )}
                    </div>
                  </div>
                ` : u}
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced" ? d`
                  <a
                    class="icon-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                    aria-label="Download clip"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${x.download}></path>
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
                  d=${this.muted ? x.volumeOff : x.volumeHigh}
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
                  d=${this.isFullscreen ? x.fullscreenExit : x.fullscreen}
                ></path>
              </svg>
            </button>
          </div>
        </div>

        ${t ? d`
              <div class="live-grid">
                ${this.cameras.map(
      (r) => d`
                    <div
                      class="grid-tile ${r.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                      @click=${() => this.emitSelectCamera(r.camera_id)}
                    >
                      ${this.renderHaStream(r)}
                      <span class="grid-tile-label">${r.name}</span>
                    </div>
                  `
    )}
              </div>
            ` : this.isLive ? this.renderHaStream(e) : d`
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

        ${!this.isLive && this.loadingChunk ? d`
              <div class="status-banner">
                <div class="spinner" aria-hidden="true"></div>
                <span>Loading recorded footage…</span>
              </div>
            ` : u}
        ${!this.isLive && !this.loadingChunk && this.footageGap ? d`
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
            ` : u}

        <div class="bottom-badge-row">
          ${this.isLive ? d`
                <div class="status-pill is-live">
                  <span class="status-dot"></span>
                  <span>LIVE</span>
                </div>
              ` : d`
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
_.styles = q`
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
      width: 236px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px 10px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 8px;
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

    .speed-notches-row {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 2px;
    }

    .speed-notch-btn {
      min-height: 28px;
      padding: 0 2px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: rgba(248, 250, 252, 0.72);
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition: background 0.12s ease, color 0.12s ease;
    }

    .speed-notch-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }

    .speed-notch-btn.active {
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, transparent);
      color: var(--upt-primary, #41bdf5);
      font-weight: 700;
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
S([
  f({ attribute: !1 })
], _.prototype, "hass", 2);
S([
  f({ attribute: !1 })
], _.prototype, "camera", 2);
S([
  f({ attribute: !1 })
], _.prototype, "cameras", 2);
S([
  f({ type: String })
], _.prototype, "cardTitle", 2);
S([
  f({ type: Boolean })
], _.prototype, "isLive", 2);
S([
  f({ type: Boolean })
], _.prototype, "playing", 2);
S([
  f({ type: Boolean })
], _.prototype, "showLiveGrid", 2);
S([
  f({ type: Number })
], _.prototype, "playheadMs", 2);
S([
  f({ type: String })
], _.prototype, "playbackUrl", 2);
S([
  f({ type: String })
], _.prototype, "downloadUrl", 2);
S([
  f({ type: Number })
], _.prototype, "chunkStartMs", 2);
S([
  f({ type: Number })
], _.prototype, "chunkEndMs", 2);
S([
  f({ type: Boolean })
], _.prototype, "loadingChunk", 2);
S([
  f({ type: Boolean })
], _.prototype, "footageGap", 2);
S([
  f({ type: String })
], _.prototype, "dataMode", 2);
S([
  f({ type: Number })
], _.prototype, "activeChannel", 2);
S([
  m()
], _.prototype, "muted", 2);
S([
  m()
], _.prototype, "speedIndex", 2);
S([
  m()
], _.prototype, "cameraMenuOpen", 2);
S([
  m()
], _.prototype, "speedMenuOpen", 2);
S([
  m()
], _.prototype, "isFullscreen", 2);
S([
  ut("video")
], _.prototype, "videoEl", 2);
S([
  ut(".player-root")
], _.prototype, "rootEl", 2);
_ = S([
  K("upt-video-player")
], _);
function Re(e, t = "") {
  const i = `${e} ${t}`.toLowerCase();
  return i.includes("doorbell") || i.includes("ring") ? "ring" : i.includes("license_plate") || i.includes("vehicle_plate") ? "license_plate" : i.includes("face") ? "face" : i.includes("package") ? "package" : i.includes("person") || i.includes("human") ? "person" : i.includes("vehicle") || i.includes("car") ? "vehicle" : i.includes("animal") || i.includes("pet") ? "animal" : i.includes("audio") || i.includes("speak") || i.includes("bark") || i.includes("cry") || i.includes("alarm") ? "audio" : i.includes("motion") ? "motion" : null;
}
function Be(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e < 1e11 ? Math.round(e * 1e3) : Math.round(e);
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class Ve {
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
    const a = new Map(i.map((l) => [l.entity_id, l])), s = t.length > 0 ? t : Object.keys(this.hass.states).filter((l) => l.startsWith("camera.")), r = [];
    this.sensorMap.clear();
    for (const l of s) {
      const c = this.hass.states[l], p = a.get(l), h = (p == null ? void 0 : p.device_id) ?? null, v = String(
        ((n = c == null ? void 0 : c.attributes) == null ? void 0 : n.friendly_name) ?? (p == null ? void 0 : p.name) ?? (p == null ? void 0 : p.original_name) ?? l
      ), g = [], k = [];
      for (const y of i) {
        if (h && y.device_id !== h) continue;
        if (!h) {
          const F = l.replace(/^camera\./, "").split("_")[0];
          if (!y.entity_id.includes(F)) continue;
        }
        if (!y.entity_id.startsWith("binary_sensor.") && !y.entity_id.startsWith("event."))
          continue;
        const C = ((o = this.hass.states[y.entity_id]) == null ? void 0 : o.attributes) ?? {}, E = Re(
          y.entity_id,
          String(C.friendly_name ?? y.original_name ?? "")
        );
        E && (g.push({ entityId: y.entity_id, type: E }), k.includes(E) || k.push(E));
      }
      this.sensorMap.set(l, g), r.push({
        camera_id: l,
        entity_id: l,
        entity_ids: [l],
        name: v,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (c == null ? void 0 : c.state) !== "unavailable",
        is_recording: (c == null ? void 0 : c.state) === "recording",
        smart_detect_types: k.length > 0 ? k : ["motion", "person"],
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
  async getEvents(t, i, a, s) {
    var c;
    const r = /* @__PURE__ */ new Map();
    for (const p of t)
      for (const h of this.sensorMap.get(p) ?? [])
        (!s || s.length === 0 || s.includes(h.type)) && r.set(h.entityId, { cameraId: p, type: h.type });
    const n = Array.from(r.keys());
    if (n.length === 0) return [];
    let o = {};
    try {
      o = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(i).toISOString(),
        end_time: new Date(a).toISOString(),
        entity_ids: n,
        minimal_response: !1,
        significant_changes_only: !1
      });
    } catch {
      return [];
    }
    const l = [];
    for (const [p, h] of Object.entries(o)) {
      const v = r.get(p);
      if (!v || !Array.isArray(h)) continue;
      let g = null;
      for (let k = 0; k < h.length; k++) {
        const y = h[k], C = Be(y.lc ?? y.lu ?? ((c = y.a) == null ? void 0 : c.last_triggered));
        if (C !== null) {
          if (p.startsWith("event.")) {
            y.s && y.s !== "unavailable" && y.s !== "unknown" && l.push({
              id: `${p}_${C}`,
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
          y.s === "on" ? g === null && (g = C) : g !== null && (l.push({
            id: `${p}_${g}`,
            camera_id: v.cameraId,
            entity_id: v.cameraId,
            type: v.type,
            smart_detect_types: v.type === "motion" ? [] : [v.type],
            start: g,
            end: Math.max(g + 5e3, C),
            score: null,
            thumbnail_url: null
          }), g = null);
        }
      }
      g !== null && l.push({
        id: `${p}_${g}`,
        camera_id: v.cameraId,
        entity_id: v.cameraId,
        type: v.type,
        smart_detect_types: v.type === "motion" ? [] : [v.type],
        start: g,
        end: Math.min(a, g + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return l.sort((p, h) => p.start - h.start), l;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], i = /* @__PURE__ */ new Set(), a = ["media-source://unifiprotect"];
    let s = 0;
    for (; a.length > 0 && s < 12; ) {
      s++;
      const r = a.shift();
      if (!i.has(r)) {
        i.add(r);
        try {
          const n = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: r
          });
          for (const o of n.children ?? [])
            o.can_play ? t.push({
              title: o.title,
              mediaContentId: o.media_content_id,
              startMs: We(o.title)
            }) : o.can_expand && a.length < 20 && a.push(o.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, i, a, s, r) {
    const n = (r == null ? void 0 : r.start) ?? i;
    let l = (r == null ? void 0 : r.media_content_id) ?? null;
    if (!l) {
      const c = await this._loadProtectMediaClips(), p = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let h = 1 / 0;
      for (const v of c) {
        const g = v.title.toLowerCase();
        if (!(p.length === 0 || p.some((C) => g.includes(C)))) continue;
        const y = v.startMs !== null ? Math.abs(v.startMs - n) : 6e4;
        y < 300 * 1e3 && y < h && (h = y, l = v.mediaContentId);
      }
    }
    if (!l) return null;
    try {
      const c = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: l
      });
      return c != null && c.url ? {
        url: c.url,
        download_url: null,
        start: i,
        end: a,
        channel: s
      } : null;
    } catch {
      return null;
    }
  }
}
function We(e) {
  const t = e.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const i = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(i) ? null : i;
}
class Ze {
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
    const a = new Set(t), s = i.cameras.filter(
      (r) => r.entity_id && a.has(r.entity_id) || r.entity_ids.some((n) => a.has(n)) || a.has(r.camera_id)
    );
    return s.length === 0 ? i.cameras : s.sort((r, n) => {
      const o = t.findIndex(
        (c) => c === r.entity_id || r.entity_ids.includes(c) || c === r.camera_id
      ), l = t.findIndex(
        (c) => c === n.entity_id || n.entity_ids.includes(c) || c === n.camera_id
      );
      return o - l;
    });
  }
  async getEvents(t, i, a, s) {
    const r = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(i),
      end: Math.round(a)
    };
    return s && s.length > 0 && (r.types = s), (await this.hass.callWS(r)).events ?? [];
  }
  async getVideoUrl(t, i, a, s) {
    return a <= i ? null : await this.hass.callWS({
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(i),
      end: Math.round(a),
      channel: s
    });
  }
}
async function Ye(e, t) {
  const i = new Ze(e);
  try {
    const r = await i.initialize(t);
    if (i.isConnected)
      return { source: i, cameras: r };
  } catch {
  }
  const a = new Ve(e), s = await a.initialize(t);
  return { source: a, cameras: s };
}
var Ge = Object.defineProperty, Xe = Object.getOwnPropertyDescriptor, Et = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Xe(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && Ge(t, i, s), s;
};
let rt = class extends D {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:unifi-protect-timeline-card"
    };
  }
  setConfig(e) {
    this._config = { ...e };
  }
  getCameraEntities() {
    var t;
    const e = ((t = this.hass) == null ? void 0 : t.states) ?? {};
    return Object.keys(e).filter((i) => i.startsWith("camera.")).sort().map((i) => {
      var a, s;
      return {
        entityId: i,
        name: String(((s = (a = e[i]) == null ? void 0 : a.attributes) == null ? void 0 : s.friendly_name) ?? i)
      };
    });
  }
  updateConfig(e) {
    this._config = { ...this._config, ...e }, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
  toggleMultiCamera(e, t) {
    const i = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    );
    t ? i.add(e) : i.delete(e), this.updateConfig({ cameras: Array.from(i) });
  }
  toggleVisibleFilter(e, t) {
    const i = new Set(
      this._config.visible_filters ?? Y
    );
    t ? i.add(e) : i.delete(e), this.updateConfig({
      visible_filters: Y.filter((a) => i.has(a))
    });
  }
  render() {
    const e = this.getCameraEntities(), t = this._config.mode ?? "single", i = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    ), a = new Set(
      this._config.visible_filters ?? Y
    );
    return d`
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

        ${t === "single" ? d`
              <div class="field">
                <label>Primary Camera</label>
                <select
                  .value=${this._config.camera ?? ""}
                  @change=${(s) => this.updateConfig({
      camera: s.target.value
    })}
                >
                  <option value="">Auto-select first camera</option>
                  ${e.map(
      (s) => d`
                      <option value=${s.entityId}>
                        ${s.name} (${s.entityId})
                      </option>
                    `
    )}
                </select>
              </div>
            ` : d`
              <div class="field">
                <label>Cameras (Multi-Lane)</label>
                <div class="checkbox-grid">
                  ${e.map(
      (s) => d`
                      <label class="check-item">
                        <input
                          type="checkbox"
                          .checked=${i.has(s.entityId)}
                          @change=${(r) => this.toggleMultiCamera(
        s.entityId,
        r.target.checked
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
      (s) => d`<option value=${s}>${s}</option>`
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

          <div class="field" style="flex:1">
            <label>Default Detections Layout</label>
            <select
              .value=${this._config.detections_view ?? (this._config.show_event_drawer ? "list" : "strip")}
              @change=${(s) => {
      const r = s.target.value;
      this.updateConfig({
        detections_view: r,
        show_event_drawer: r === "list"
      });
    }}
            >
              <option value="strip">Strip (Horizontal Filmstrip)</option>
              <option value="list">List (Vertical Drawer)</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${!!this._config.timeline_collapsed}
              @change=${(s) => this.updateConfig({
      timeline_collapsed: s.target.checked
    })}
            />
            <span>Collapse timeline scrub bar by default</span>
          </label>
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${this._config.show_filmstrip !== !1}
              @change=${(s) => this.updateConfig({
      show_filmstrip: s.target.checked
    })}
            />
            <span>Show recent detections section</span>
          </label>
        </div>

        ${e.length === 0 ? d`<small>No camera.* entities found in Home Assistant state.</small>` : u}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${Y.map(
      (s) => d`
                <label class="check-item">
                  <input
                    type="checkbox"
                    .checked=${a.has(s)}
                    @change=${(r) => this.toggleVisibleFilter(
        s,
        r.target.checked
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
rt.styles = q`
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
], rt.prototype, "hass", 2);
Et([
  m()
], rt.prototype, "_config", 2);
rt = Et([
  K("unifi-protect-timeline-card-editor")
], rt);
const qe = q`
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
`, wt = 180 * 1e3, Ke = 25 * 1e3, Je = 4 * 1e3;
function I(e, t) {
  return t - e <= Je;
}
function Rt(e, t, i = wt) {
  const a = Math.max(0, Math.round(e));
  if (I(a, t))
    return null;
  const s = Math.min(t, a + Math.max(3e4, i));
  return s <= a ? null : { start: a, end: s };
}
function Qe(e, t, i) {
  return I(t, i) ? !1 : t - e <= Ke;
}
function Bt(e, t, i) {
  var o;
  const a = (i == null ? void 0 : i.high_channel) ?? 0, s = (i == null ? void 0 : i.scrub_channel) ?? a, r = (i == null ? void 0 : i.channels) ?? [], n = ((o = r.find((l) => l.enabled && l.name.toLowerCase().includes("medium"))) == null ? void 0 : o.id) ?? (r.length > 1 ? r[1].id : a);
  switch (t) {
    case "high":
      return a;
    case "medium":
      return n;
    case "low":
      return s;
    case "auto":
    default:
      return e === "scrub" ? s : a;
  }
}
var ti = Object.defineProperty, ei = Object.getOwnPropertyDescriptor, $ = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? ei(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && ti(t, i, s), s;
};
let b = class extends D {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.dataMode = "enhanced", this.cameras = [], this.activeCameraId = "", this.events = [], this.activeFilters = ["all"], this.drawerOpen = !1, this.timelineCollapsed = !1, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.nowMs = Date.now(), this.spanMs = U["1h"], this.viewStart = Date.now() - U["1h"] / 2, this.viewEnd = Date.now() + U["1h"] / 2, this.playheadMs = Date.now(), this.activeZoom = "1h", this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.activeChannel = 0, this.loadingChunk = !1, this.footageGap = !1, this.initializing = !1, this.dataSource = null, this.initializedHassRef = null, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.lastEventFetchKey = "";
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-timeline-card-editor");
  }
  static getStubConfig(e) {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: Object.keys((e == null ? void 0 : e.states) ?? {}).find(
        (i) => i.startsWith("camera.")
      ) ?? "",
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      show_event_drawer: !1,
      timeline_collapsed: !1,
      timeline_height: 150
    };
  }
  setConfig(e) {
    const t = e.default_zoom ?? "1h", i = U[t] ?? U["1h"], a = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      timeline_collapsed: !1,
      timeline_height: 150,
      ...e
    }, this.activeZoom = t, this.spanMs = i, this.drawerOpen = e.detections_view ? e.detections_view === "list" : !!e.show_event_drawer, this.timelineCollapsed = !!e.timeline_collapsed, this.nowMs = a, this.playheadMs = a, this.playing = !0, this.syncCenteredWindow(a), this.initializedHassRef = null, this.hass && this.initDataSource();
  }
  getCardSize() {
    let e = this.drawerOpen ? 9 : this.config.show_filmstrip === !1 ? 6 : 8;
    return this.timelineCollapsed && (e -= 2), Math.max(4, e);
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
  updated(e) {
    e.has("hass") && this.hass && this.hass !== this.initializedHassRef && (!this.dataSource || this.initializedHassRef === null) && this.initDataSource();
  }
  syncCenteredWindow(e) {
    const t = Oe(e, this.spanMs);
    this.viewStart = t.start, this.viewEnd = t.end;
  }
  getConfiguredEntityIds() {
    const e = [];
    this.config.camera && e.push(this.config.camera);
    for (const t of this.config.cameras ?? [])
      t && !e.includes(t) && e.push(t);
    return e;
  }
  async initDataSource() {
    if (!(!this.hass || this.initializing)) {
      this.initializing = !0, this.initializedHassRef = this.hass;
      try {
        const { source: e, cameras: t } = await Ye(
          this.hass,
          this.getConfiguredEntityIds()
        );
        this.dataSource = e, this.dataMode = e.mode, this.cameras = t, t.length > 0 && !t.some((i) => i.camera_id === this.activeCameraId) && (this.activeCameraId = t[0].camera_id), await this.fetchEventsImmediate();
      } finally {
        this.initializing = !1;
      }
    }
  }
  getActiveCamera() {
    return this.cameras.find((e) => e.camera_id === this.activeCameraId) ?? this.cameras[0];
  }
  handleClockTick() {
    const e = Date.now();
    this.nowMs = e, this.isLive && (this.playheadMs = e, this.syncCenteredWindow(e));
  }
  scheduleEventFetch() {
    this.eventFetchTimer && window.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = window.setTimeout(() => {
      this.fetchEventsImmediate();
    }, 220);
  }
  async fetchEventsImmediate() {
    var o;
    if (!this.dataSource || this.cameras.length === 0) return;
    const e = this.config.mode === "multi" ? this.cameras.map((l) => l.camera_id) : [((o = this.getActiveCamera()) == null ? void 0 : o.camera_id) ?? this.cameras[0].camera_id], t = this.viewEnd - this.viewStart, i = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(t * 0.5))
    ), a = Math.max(0, Math.round(this.viewStart - i)), s = Math.round(Math.min(this.nowMs, this.viewEnd + i)), r = `${e.join(",")}:${Math.floor(a / 3e4)}:${Math.floor(
      s / 3e4
    )}`;
    if (r === this.lastEventFetchKey) return;
    this.lastEventFetchKey = r;
    const n = await this.dataSource.getEvents(e, a, s);
    this.events = Kt(n);
  }
  async loadPlaybackAt(e, t, i) {
    const a = this.getActiveCamera();
    if (!this.dataSource || !a) return;
    const s = Date.now();
    if (this.nowMs = s, I(e, s)) {
      this.returnToLive();
      return;
    }
    const r = Rt(e, s, wt);
    if (!r) {
      this.returnToLive();
      return;
    }
    const n = this.config.playback_quality ?? "auto", o = Bt(t, n, a);
    this.isLive = !1, this.playing = !0, this.playheadMs = e, this.activeEventId = (i == null ? void 0 : i.id) ?? null, this.syncCenteredWindow(e), this.activeChannel = o, this.loadingChunk = !0, this.footageGap = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    try {
      const l = await this.dataSource.getVideoUrl(
        a,
        r.start,
        r.end,
        o,
        i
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
  async maybePrefetchNext(e) {
    const t = this.getActiveCamera();
    if (!this.dataSource || !t || !this.chunkEndMs || !Qe(e, this.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this.chunkEndMs || this.prefetchingStartMs === this.chunkEndMs) return;
    const i = Rt(
      this.chunkEndMs,
      Date.now(),
      wt
    );
    if (!i) return;
    this.prefetchingStartMs = i.start;
    const a = Bt(
      "play",
      this.config.playback_quality ?? "auto",
      t
    );
    try {
      const s = await this.dataSource.getVideoUrl(
        t,
        i.start,
        i.end,
        a
      );
      s && s.url && (this.prefetchedChunk = s);
    } catch {
    } finally {
      this.prefetchingStartMs = null;
    }
  }
  returnToLive() {
    const e = Date.now();
    this.nowMs = e, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.playheadMs = e, this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.footageGap = !1, this.loadingChunk = !1, this.prefetchedChunk = null, this.syncCenteredWindow(e), this.scheduleEventFetch();
  }
  handleSelectCamera(e) {
    !e || e === this.activeCameraId || (this.activeCameraId = e, this.activeEventId = null, this.lastEventFetchKey = "", this.fetchEventsImmediate(), this.isLive || this.loadPlaybackAt(this.playheadMs, "play"));
  }
  handleZoomChange(e) {
    const t = Math.max(
      Z,
      Math.min(et, e)
    );
    this.spanMs = t, this.syncCenteredWindow(this.isLive ? this.nowMs : this.playheadMs), this.activeZoom = St.find(
      (i) => Math.abs(U[i] - t) < 2e3
    ) ?? null, this.scheduleEventFetch();
  }
  handleScrubMove(e) {
    const t = Math.min(this.nowMs, Math.max(0, e));
    this.isLive = !1, this.activeEventId = null, this.playheadMs = t, this.syncCenteredWindow(t), this.scheduleEventFetch(), this.dataMode === "enhanced" && (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), this.scrubFetchTimer = window.setTimeout(() => {
      this.loadPlaybackAt(t, "scrub");
    }, 180));
  }
  handleScrubEnd(e) {
    if (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), I(e, Date.now())) {
      this.returnToLive();
      return;
    }
    this.loadPlaybackAt(e, "play");
  }
  handleSeekTime(e, t) {
    t && t !== this.activeCameraId && (this.activeCameraId = t, this.lastEventFetchKey = "");
    const i = Math.min(Date.now(), Math.max(0, e));
    if (I(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = i, this.syncCenteredWindow(i), this.scheduleEventFetch(), this.loadPlaybackAt(i, "play");
  }
  handleSelectEvent(e) {
    e.camera_id && e.camera_id !== this.activeCameraId && (this.activeCameraId = e.camera_id), this.activeEventId = e.id, this.playheadMs = e.start, this.syncCenteredWindow(e.start), this.scheduleEventFetch(), this.loadPlaybackAt(e.start, "play", e);
  }
  handleStepEvent(e) {
    const t = this.getActiveCamera(), i = this.config.mode === "multi" || !t ? this.events : this.events.filter((s) => s.camera_id === t.camera_id), a = Ee(
      i,
      this.isLive ? this.nowMs : this.playheadMs,
      e,
      this.activeFilters
    );
    a && this.handleSelectEvent(a);
  }
  handleSkipSeconds(e) {
    const t = this.isLive ? this.nowMs : this.playheadMs, i = Math.min(Date.now(), Math.max(0, t + e * 1e3));
    if (I(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = i, this.syncCenteredWindow(i), this.scheduleEventFetch(), this.loadPlaybackAt(i, "play");
  }
  handleTogglePlayPause() {
    if (this.isLive) {
      this.handleSkipSeconds(-10);
      return;
    }
    this.playing = !this.playing;
  }
  handleChunkEnded(e) {
    const t = Date.now();
    if (I(e, t)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === e) {
      const i = this.prefetchedChunk;
      this.prefetchedChunk = null, this.playbackUrl = i.url, this.downloadUrl = i.download_url, this.chunkStartMs = i.start, this.chunkEndMs = i.end, this.playheadMs = i.start, this.syncCenteredWindow(i.start), this.activeChannel = i.channel;
      return;
    }
    this.loadPlaybackAt(e, "play");
  }
  render() {
    const e = this.getActiveCamera(), t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : Y, i = Ct(this.events, this.activeFilters), a = Math.min(this.viewEnd, this.nowMs), s = i.filter(
      (o) => o.end >= this.viewStart && o.start <= a
    ), r = s.length > 0 ? s : i, n = this.config.show_filmstrip !== !1 || this.drawerOpen;
    return d`
      <ha-card class="card-shell">
        ${this.dataMode === "basic" ? d`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${x.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : u}

        <upt-video-player
          .hass=${this.hass}
          .camera=${e}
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
      this.playheadMs = o.detail.playheadMs, this.syncCenteredWindow(this.playheadMs), I(this.playheadMs, Date.now()) ? this.returnToLive() : this.maybePrefetchNext(this.playheadMs);
    }}
          @chunk-ended=${(o) => this.handleChunkEnded(o.detail.chunkEndMs)}
          @video-error=${() => {
      this.footageGap = !0;
    }}
        ></upt-video-player>

        <upt-timeline-canvas
          .cameras=${this.cameras}
          .activeCameraId=${(e == null ? void 0 : e.camera_id) ?? ""}
          .mode=${this.config.mode ?? "single"}
          .events=${this.events}
          .activeFilters=${this.activeFilters}
          .activeEventId=${this.activeEventId}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .playheadMs=${this.playheadMs}
          .nowMs=${this.nowMs}
          .isLive=${this.isLive}
          .activeZoom=${this.activeZoom}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${this.dataMode}
          .collapsed=${this.timelineCollapsed}
          @toggle-collapse=${() => {
      this.timelineCollapsed = !this.timelineCollapsed;
    }}
          @zoom-change=${(o) => this.handleZoomChange(o.detail.targetSpanMs)}
          @select-zoom=${(o) => this.handleZoomChange(U[o.detail.preset])}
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
          .visible=${n}
          .listExpanded=${this.drawerOpen}
          .events=${r}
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
b.styles = qe;
$([
  f({ attribute: !1 })
], b.prototype, "hass", 2);
$([
  m()
], b.prototype, "config", 2);
$([
  m()
], b.prototype, "dataMode", 2);
$([
  m()
], b.prototype, "cameras", 2);
$([
  m()
], b.prototype, "activeCameraId", 2);
$([
  m()
], b.prototype, "events", 2);
$([
  m()
], b.prototype, "activeFilters", 2);
$([
  m()
], b.prototype, "drawerOpen", 2);
$([
  m()
], b.prototype, "timelineCollapsed", 2);
$([
  m()
], b.prototype, "isLive", 2);
$([
  m()
], b.prototype, "playing", 2);
$([
  m()
], b.prototype, "activeEventId", 2);
$([
  m()
], b.prototype, "nowMs", 2);
$([
  m()
], b.prototype, "spanMs", 2);
$([
  m()
], b.prototype, "viewStart", 2);
$([
  m()
], b.prototype, "viewEnd", 2);
$([
  m()
], b.prototype, "playheadMs", 2);
$([
  m()
], b.prototype, "activeZoom", 2);
$([
  m()
], b.prototype, "playbackUrl", 2);
$([
  m()
], b.prototype, "downloadUrl", 2);
$([
  m()
], b.prototype, "chunkStartMs", 2);
$([
  m()
], b.prototype, "chunkEndMs", 2);
$([
  m()
], b.prototype, "activeChannel", 2);
$([
  m()
], b.prototype, "loadingChunk", 2);
$([
  m()
], b.prototype, "footageGap", 2);
$([
  m()
], b.prototype, "initializing", 2);
b = $([
  K("unifi-protect-timeline-card")
], b);
window.customCards = window.customCards || [];
window.customCards.some(
  (e) => e.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "Home Assistant-native UniFi Protect live view with a center-locked mobile scrubber, smart-detection filters, and detections filmstrip.",
  preview: !0
});
export {
  b as UnifiProtectTimelineCard
};
