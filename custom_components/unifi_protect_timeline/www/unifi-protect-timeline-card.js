/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt = globalThis, Pt = pt.ShadowRoot && (pt.ShadyCSS === void 0 || pt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Et = Symbol(), Lt = /* @__PURE__ */ new WeakMap();
let Kt = class {
  constructor(t, i, a) {
    if (this._$cssResult$ = !0, a !== Et) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (Pt && t === void 0) {
      const a = i !== void 0 && i.length === 1;
      a && (t = Lt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), a && Lt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ae = (e) => new Kt(typeof e == "string" ? e : e + "", void 0, Et), K = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((a, s, r) => a + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[r + 1], e[0]);
  return new Kt(i, e, Et);
}, re = (e, t) => {
  if (Pt) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const a = document.createElement("style"), s = pt.litNonce;
    s !== void 0 && a.setAttribute("nonce", s), a.textContent = i.cssText, e.appendChild(a);
  }
}, Ft = Pt ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const a of t.cssRules) i += a.cssText;
  return ae(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ne, defineProperty: oe, getOwnPropertyDescriptor: le, getOwnPropertyNames: ce, getOwnPropertySymbols: de, getPrototypeOf: he } = Object, H = globalThis, Ht = H.trustedTypes, pe = Ht ? Ht.emptyScript : "", bt = H.reactiveElementPolyfillSupport, et = (e, t) => e, ut = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? pe : null;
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
} }, Tt = (e, t) => !ne(e, t), Vt = { attribute: !0, type: String, converter: ut, reflect: !1, useDefault: !1, hasChanged: Tt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), H.litPropertyMetadata ?? (H.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let B = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = Vt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const a = Symbol(), s = this.getPropertyDescriptor(t, a, i);
      s !== void 0 && oe(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, a) {
    const { get: s, set: r } = le(this.prototype, t) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: s, set(n) {
      const l = s == null ? void 0 : s.call(this);
      r == null || r.call(this, n), this.requestUpdate(t, l, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(et("elementProperties"))) return;
    const t = he(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(et("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(et("properties"))) {
      const i = this.properties, a = [...ce(i), ...de(i)];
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
      for (const s of a) i.unshift(Ft(s));
    } else t !== void 0 && i.push(Ft(t));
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
    return re(t, this.constructor.elementStyles), t;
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
      const n = (((r = a.converter) == null ? void 0 : r.toAttribute) !== void 0 ? a.converter : ut).toAttribute(i, a.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    var r, n;
    const a = this.constructor, s = a._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const l = a.getPropertyOptions(s), o = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : ut;
      this._$Em = s;
      const h = o.fromAttribute(i, l.type);
      this[s] = h ?? ((n = this._$Ej) == null ? void 0 : n.get(s)) ?? h, this._$Em = null;
    }
  }
  requestUpdate(t, i, a, s = !1, r) {
    var n;
    if (t !== void 0) {
      const l = this.constructor;
      if (s === !1 && (r = this[t]), a ?? (a = l.getPropertyOptions(t)), !((a.hasChanged ?? Tt)(r, i) || a.useDefault && a.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(l._$Eu(t, a)))) return;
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
        const { wrapped: l } = n, o = this[r];
        l !== !0 || this._$AL.has(r) || o === void 0 || this.C(r, void 0, n, o);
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
B.elementStyles = [], B.shadowRootOptions = { mode: "open" }, B[et("elementProperties")] = /* @__PURE__ */ new Map(), B[et("finalized")] = /* @__PURE__ */ new Map(), bt == null || bt({ ReactiveElement: B }), (H.reactiveElementVersions ?? (H.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const it = globalThis, Nt = (e) => e, ft = it.trustedTypes, Rt = ft ? ft.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Jt = "$lit$", F = `lit$${Math.random().toFixed(9).slice(2)}$`, Qt = "?" + F, ue = `<${Qt}>`, j = document, at = () => j.createComment(""), rt = (e) => e === null || typeof e != "object" && typeof e != "function", At = Array.isArray, fe = (e) => At(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", yt = `[ 	
\f\r]`, tt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ut = /-->/g, jt = />/g, V = RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Zt = /'/g, Bt = /"/g, te = /^(?:script|style|textarea|title)$/i, me = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), d = me(1), G = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), Yt = /* @__PURE__ */ new WeakMap(), R = j.createTreeWalker(j, 129);
function ee(e, t) {
  if (!At(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rt !== void 0 ? Rt.createHTML(t) : t;
}
const ve = (e, t) => {
  const i = e.length - 1, a = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = tt;
  for (let l = 0; l < i; l++) {
    const o = e[l];
    let h, c, p = -1, v = 0;
    for (; v < o.length && (n.lastIndex = v, c = n.exec(o), c !== null); ) v = n.lastIndex, n === tt ? c[1] === "!--" ? n = Ut : c[1] !== void 0 ? n = jt : c[2] !== void 0 ? (te.test(c[2]) && (s = RegExp("</" + c[2], "g")), n = V) : c[3] !== void 0 && (n = V) : n === V ? c[0] === ">" ? (n = s ?? tt, p = -1) : c[1] === void 0 ? p = -2 : (p = n.lastIndex - c[2].length, h = c[1], n = c[3] === void 0 ? V : c[3] === '"' ? Bt : Zt) : n === Bt || n === Zt ? n = V : n === Ut || n === jt ? n = tt : (n = V, s = void 0);
    const w = n === V && e[l + 1].startsWith("/>") ? " " : "";
    r += n === tt ? o + ue : p >= 0 ? (a.push(h), o.slice(0, p) + Jt + o.slice(p) + F + w) : o + F + (p === -2 ? l : w);
  }
  return [ee(e, r + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), a];
};
class nt {
  constructor({ strings: t, _$litType$: i }, a) {
    let s;
    this.parts = [];
    let r = 0, n = 0;
    const l = t.length - 1, o = this.parts, [h, c] = ve(t, i);
    if (this.el = nt.createElement(h, a), R.currentNode = this.el.content, i === 2 || i === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = R.nextNode()) !== null && o.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(Jt)) {
          const v = c[n++], w = s.getAttribute(p).split(F), C = /([.?@])?(.*)/.exec(v);
          o.push({ type: 1, index: r, name: C[2], strings: w, ctor: C[1] === "." ? be : C[1] === "?" ? ye : C[1] === "@" ? xe : vt }), s.removeAttribute(p);
        } else p.startsWith(F) && (o.push({ type: 6, index: r }), s.removeAttribute(p));
        if (te.test(s.tagName)) {
          const p = s.textContent.split(F), v = p.length - 1;
          if (v > 0) {
            s.textContent = ft ? ft.emptyScript : "";
            for (let w = 0; w < v; w++) s.append(p[w], at()), R.nextNode(), o.push({ type: 2, index: ++r });
            s.append(p[v], at());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Qt) o.push({ type: 2, index: r });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(F, p + 1)) !== -1; ) o.push({ type: 7, index: r }), p += F.length - 1;
      }
      r++;
    }
  }
  static createElement(t, i) {
    const a = j.createElement("template");
    return a.innerHTML = t, a;
  }
}
function q(e, t, i = e, a) {
  var n, l;
  if (t === G) return t;
  let s = a !== void 0 ? (n = i._$Co) == null ? void 0 : n[a] : i._$Cl;
  const r = rt(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((l = s == null ? void 0 : s._$AO) == null || l.call(s, !1), r === void 0 ? s = void 0 : (s = new r(e), s._$AT(e, i, a)), a !== void 0 ? (i._$Co ?? (i._$Co = []))[a] = s : i._$Cl = s), s !== void 0 && (t = q(e, s._$AS(e, t.values), s, a)), t;
}
class ge {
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
    const { el: { content: i }, parts: a } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? j).importNode(i, !0);
    R.currentNode = s;
    let r = R.nextNode(), n = 0, l = 0, o = a[0];
    for (; o !== void 0; ) {
      if (n === o.index) {
        let h;
        o.type === 2 ? h = new lt(r, r.nextSibling, this, t) : o.type === 1 ? h = new o.ctor(r, o.name, o.strings, this, t) : o.type === 6 && (h = new we(r, this, t)), this._$AV.push(h), o = a[++l];
      }
      n !== (o == null ? void 0 : o.index) && (r = R.nextNode(), n++);
    }
    return R.currentNode = j, s;
  }
  p(t) {
    let i = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(t, a, i), i += a.strings.length - 2) : a._$AI(t[i])), i++;
  }
}
class lt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, i, a, s) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = a, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    t = q(this, t, i), rt(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== G && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : fe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && rt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(j.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: i, _$litType$: a } = t, s = typeof a == "number" ? this._$AC(t) : (a.el === void 0 && (a.el = nt.createElement(ee(a.h, a.h[0]), this.options)), a);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(i);
    else {
      const n = new ge(s, this), l = n.u(this.options);
      n.p(i), this.T(l), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = Yt.get(t.strings);
    return i === void 0 && Yt.set(t.strings, i = new nt(t)), i;
  }
  k(t) {
    At(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let a, s = 0;
    for (const r of t) s === i.length ? i.push(a = new lt(this.O(at()), this.O(at()), this, this.options)) : a = i[s], a._$AI(r), s++;
    s < i.length && (this._$AR(a && a._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, i); t !== this._$AB; ) {
      const s = Nt(t).nextSibling;
      Nt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var i;
    this._$AM === void 0 && (this._$Cv = t, (i = this._$AP) == null || i.call(this, t));
  }
}
class vt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, a, s, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = r, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = m;
  }
  _$AI(t, i = this, a, s) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = q(this, t, i, 0), n = !rt(t) || t !== this._$AH && t !== G, n && (this._$AH = t);
    else {
      const l = t;
      let o, h;
      for (t = r[0], o = 0; o < r.length - 1; o++) h = q(this, l[a + o], i, o), h === G && (h = this._$AH[o]), n || (n = !rt(h) || h !== this._$AH[o]), h === m ? t = m : t !== m && (t += (h ?? "") + r[o + 1]), this._$AH[o] = h;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class be extends vt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class ye extends vt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class xe extends vt {
  constructor(t, i, a, s, r) {
    super(t, i, a, s, r), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = q(this, t, i, 0) ?? m) === G) return;
    const a = this._$AH, s = t === m && a !== m || t.capture !== a.capture || t.once !== a.once || t.passive !== a.passive, r = t !== m && (a === m || s);
    s && this.element.removeEventListener(this.name, this, a), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class we {
  constructor(t, i, a) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    q(this, t);
  }
}
const xt = it.litHtmlPolyfillSupport;
xt == null || xt(nt, lt), (it.litHtmlVersions ?? (it.litHtmlVersions = [])).push("3.3.3");
const $e = (e, t, i) => {
  const a = (i == null ? void 0 : i.renderBefore) ?? t;
  let s = a._$litPart$;
  if (s === void 0) {
    const r = (i == null ? void 0 : i.renderBefore) ?? null;
    a._$litPart$ = s = new lt(t.insertBefore(at(), r), r, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis;
class D extends B {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = $e(i, this.renderRoot, this.renderOptions);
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
var qt;
D._$litElement$ = !0, D.finalized = !0, (qt = U.litElementHydrateSupport) == null || qt.call(U, { LitElement: D });
const wt = U.litElementPolyfillSupport;
wt == null || wt({ LitElement: D });
(U.litElementVersions ?? (U.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const J = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ke = { attribute: !0, type: String, converter: ut, reflect: !1, hasChanged: Tt }, Me = (e = ke, t, i) => {
  const { kind: a, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), a === "setter" && ((e = Object.create(e)).wrapped = !0), r.set(i.name, e), a === "accessor") {
    const { name: n } = i;
    return { set(l) {
      const o = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(n, o, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(n, void 0, e, l), l;
    } };
  }
  if (a === "setter") {
    const { name: n } = i;
    return function(l) {
      const o = this[n];
      t.call(this, l), this.requestUpdate(n, o, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function f(e) {
  return (t, i) => typeof i == "object" ? Me(e, t, i) : ((a, s, r) => {
    const n = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, a), n ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function g(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _e = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ct(e, t) {
  return (i, a, s) => {
    const r = (n) => {
      var l;
      return ((l = n.renderRoot) == null ? void 0 : l.querySelector(e)) ?? null;
    };
    return _e(i, a, { get() {
      return r(this);
    } });
  };
}
const O = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, zt = ["24h", "6h", "1h", "15m", "5m"], Y = 120 * 1e3, st = 2880 * 60 * 1e3, I = [0.5, 1, 2, 4, 8], X = [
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
};
var Se = Object.defineProperty, Ce = Object.getOwnPropertyDescriptor, dt = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Ce(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && Se(t, i, s), s;
};
let Z = class extends D {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0, this.visibleFilters = X, this.activeFilters = ["all"];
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
      const i = P[t], a = !e && this.activeFilters.includes(t);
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
Z.styles = K`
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
dt([
  f({ type: Boolean })
], Z.prototype, "isLive", 2);
dt([
  f({ type: Boolean })
], Z.prototype, "playing", 2);
dt([
  f({ attribute: !1 })
], Z.prototype, "visibleFilters", 2);
dt([
  f({ attribute: !1 })
], Z.prototype, "activeFilters", 2);
Z = dt([
  J("upt-controls-bar")
], Z);
const mt = [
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
function W(e) {
  const t = mt.indexOf(e);
  return t === -1 ? mt.length : t;
}
function Q(e) {
  const t = [];
  for (const i of e.smart_detect_types)
    t.includes(i) || t.push(i);
  return t.includes(e.type) || t.push(e.type), t.sort((i, a) => W(i) - W(a));
}
function N(e) {
  const t = Q(e);
  for (const i of mt)
    if (t.includes(i)) return i;
  return e.type;
}
function Pe(e, t = ["all"]) {
  const i = [];
  if (e.smart_detect_types.length > 0) {
    for (const r of e.smart_detect_types)
      i.includes(r) || i.push(r);
    e.type !== "motion" && !i.includes(e.type) && i.push(e.type);
  } else
    i.push(e.type);
  const a = t.length === 0 || t.includes("all"), s = a ? i : i.filter((r) => t.includes(r));
  return s.length > 0 ? s : a ? [e.type] : Q(e).filter((r) => t.includes(r));
}
const Ee = 22;
function Te(e, t, i, a, s, r = Ee) {
  const n = Math.max(1, a - i), l = Math.max(1, s), o = /* @__PURE__ */ new Map();
  for (const c of e) {
    if (c.end < i || c.start > a) continue;
    const p = Math.max(c.start, i), v = Math.max(p, Math.min(c.end, a)), w = Math.max(0, (p - i) / n * 100), C = (v - p) / n * 100, u = C / 100 * l, k = u >= r, A = Pe(c, t);
    for (const E of A) {
      const ht = o.get(E) ?? [];
      ht.push({
        event: c,
        type: E,
        leftPct: w,
        widthPct: C,
        widthPx: u,
        showIcon: k
      }), o.set(E, ht);
    }
  }
  const h = [];
  for (const c of mt) {
    const p = o.get(c);
    !p || p.length === 0 || h.push({
      type: c,
      hasIcons: p.some((v) => v.showIcon),
      segments: p
    });
  }
  return h;
}
function Ae(e, t) {
  const i = Math.min(e.end, t.end) - Math.max(e.start, t.start);
  if (i <= 0) return 0;
  const a = Math.max(1, e.end - e.start), s = Math.max(1, t.end - t.start);
  return i / Math.min(a, s);
}
function ze(e, t = 0.5) {
  const i = Ot(e), a = [];
  for (const s of i) {
    const r = N(s);
    let n = null;
    for (let l = a.length - 1; l >= 0; l--) {
      const o = a[l];
      if (o.cameraId !== s.camera_id || s.start > o.end) continue;
      if (o.members.some((c) => N(c) === r ? !1 : Ae(c, s) >= t)) {
        n = o;
        break;
      }
    }
    n ? (n.members.push(s), n.start = Math.min(n.start, s.start), n.end = Math.max(n.end, s.end), n.primaryTypes.add(r)) : a.push({
      cameraId: s.camera_id,
      members: [s],
      start: s.start,
      end: s.end,
      primaryTypes: /* @__PURE__ */ new Set([r])
    });
  }
  return a.map((s) => {
    var w, C;
    const r = /* @__PURE__ */ new Set();
    for (const u of s.members)
      for (const k of Q(u))
        r.add(k);
    const n = Array.from(r).sort(
      (u, k) => W(u) - W(k)
    ), l = [...s.members].sort((u, k) => {
      const A = W(N(u)) - W(N(k));
      if (A !== 0) return A;
      const E = +!!k.thumbnail_url - +!!u.thumbnail_url;
      return E !== 0 ? E : k.end - k.start - (u.end - u.start);
    })[0], o = l.thumbnail_url ?? ((w = s.members.find((u) => !!u.thumbnail_url)) == null ? void 0 : w.thumbnail_url) ?? null, h = l.media_content_id ?? ((C = s.members.find((u) => !!u.media_content_id)) == null ? void 0 : C.media_content_id) ?? null, c = s.members.filter((u) => N(u) !== "motion" && u.score !== null).map((u) => u.score), p = s.members.filter((u) => u.score !== null).map((u) => u.score), v = c.length > 0 ? Math.max(...c) : p.length > 0 ? Math.max(...p) : null;
    return {
      id: l.id,
      camera_id: l.camera_id,
      entity_id: l.entity_id,
      type: n[0] ?? l.type,
      smart_detect_types: n.filter((u) => u !== "motion"),
      start: s.start,
      end: s.end,
      score: v,
      thumbnail_url: o,
      media_content_id: h,
      merged_types: n,
      member_event_ids: s.members.map((u) => u.id)
    };
  }).sort((s, r) => s.start - r.start);
}
function De(e, t) {
  return t.length === 0 || t.includes("all") ? !0 : Q(e).some((a) => t.includes(a));
}
function Dt(e, t) {
  return e.filter((i) => De(i, t));
}
function Ot(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e)
    t.set(i.id, i);
  return Array.from(t.values()).sort((i, a) => i.start - a.start);
}
function Oe(e, t, i, a) {
  const s = Ot(Dt(e, a));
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
function ie(e, t, i) {
  const a = i - t;
  return a <= 0 ? 0 : (e - t) / a;
}
function Ie(e, t, i) {
  return Math.round(t + e * (i - t));
}
const $t = [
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
function Le(e, t, i) {
  const a = t - e;
  if (a <= 0 || i <= 0) return [];
  const s = Math.max(3, Math.floor(i / 110)), r = a / s, n = $t.find((p) => p >= r) ?? $t[$t.length - 1], l = n / 4, o = new Date(e).getTimezoneOffset() * 60 * 1e3, h = Math.ceil((e - o) / l) * l + o, c = [];
  for (let p = h; p <= t; p += l) {
    const v = Math.abs((p - o) % n), w = v < 1e3 || Math.abs(n - v) < 1e3;
    c.push({
      time: p,
      ratio: ie(p, e, t),
      major: w,
      label: w ? Fe(p, a) : ""
    });
  }
  return c;
}
function Fe(e, t) {
  const i = new Date(e), a = String(i.getHours()).padStart(2, "0"), s = String(i.getMinutes()).padStart(2, "0"), r = String(i.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && i.getSeconds() !== 0 ? `${a}:${s}:${r}` : a === "00" && s === "00" ? i.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${a}:${s}`;
}
function se(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function kt(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function St(e) {
  const t = Math.max(0, Math.round(e / 1e3));
  if (t < 60) return `${t}s`;
  const i = Math.floor(t / 60), a = t % 60;
  return a > 0 ? `${i}m ${a}s` : `${i}m`;
}
function He(e) {
  const t = new Date(e), i = t.getFullYear(), a = String(t.getMonth() + 1).padStart(2, "0"), s = String(t.getDate()).padStart(2, "0");
  return `${i}-${a}-${s}`;
}
function Ve(e) {
  const t = new Date(e), i = String(t.getHours()).padStart(2, "0"), a = String(t.getMinutes()).padStart(2, "0");
  return `${i}:${a}`;
}
function Ne(e, t) {
  if (!e) return null;
  const i = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", a = /* @__PURE__ */ new Date(`${e}T${i}:00`);
  return Number.isNaN(a.getTime()) ? null : a.getTime();
}
function Re(e, t) {
  const i = Math.max(Y, Math.min(st, t)), a = i / 2, s = Math.max(0, Math.round(e - a));
  return { start: s, end: Math.round(s + i) };
}
function Xt(e, t = Date.now()) {
  const i = new Date(e), a = new Date(t), s = se(e);
  if (i.getFullYear() === a.getFullYear() && i.getMonth() === a.getMonth() && i.getDate() === a.getDate())
    return `Today • ${s}`;
  const n = new Date(a);
  return n.setDate(a.getDate() - 1), i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate() ? `Yesterday • ${s}` : `${i.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${s}`;
}
var Ue = Object.defineProperty, je = Object.getOwnPropertyDescriptor, z = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? je(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && Ue(t, i, s), s;
};
let T = class extends D {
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
  getDisplayTypes(e) {
    return "merged_types" in e && e.merged_types.length > 0 ? e.merged_types : Q(e);
  }
  isEventActive(e) {
    return this.activeEventId ? e.id === this.activeEventId ? !0 : "member_event_ids" in e && e.member_event_ids.includes(this.activeEventId) : !1;
  }
  renderStripChips(e) {
    const t = e.length <= 2 ? e : e.slice(0, 1), i = e.length - t.length, a = e.map((s) => {
      var r;
      return ((r = P[s]) == null ? void 0 : r.label) ?? s;
    }).join(", ");
    return d`
      <div class="strip-tags-stack" title=${a}>
        ${t.map((s) => {
      const r = P[s] ?? P.motion;
      return d`
            <span class="strip-tag" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? d`<span class="strip-tag overflow">+${i}</span>` : m}
      </div>
    `;
  }
  renderListChips(e) {
    const t = e.length <= 3 ? e : e.slice(0, 2), i = e.length - t.length, a = e.map((s) => {
      var r;
      return ((r = P[s]) == null ? void 0 : r.label) ?? s;
    }).join(", ");
    return d`
      <div class="list-chips" title=${a}>
        ${t.map((s) => {
      const r = P[s] ?? P.motion;
      return d`
            <span class="list-chip" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? d`<span class="list-chip overflow">+${i}</span>` : m}
      </div>
    `;
  }
  render() {
    if (!this.visible) return m;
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
      const a = this.getDisplayTypes(i), s = a[0] ?? N(i), r = P[s] ?? P.motion, n = a.map((h) => {
        var c;
        return ((c = P[h]) == null ? void 0 : c.label) ?? h;
      }).join(", "), l = e.get(i.camera_id) ?? i.camera_id, o = this.isEventActive(i);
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
                                alt=${n}
                                loading="lazy"
                                @error=${(h) => {
        h.target.style.display = "none";
      }}
                              />
                            ` : d`
                              <div
                                class="thumb-placeholder"
                                style="background:${r.color}"
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${r.iconPath}></path>
                                </svg>
                              </div>
                            `}

                        <div class="meta">
                          ${this.renderListChips(a)}
                          <div class="sub-line">
                            ${se(i.start)} •
                            ${St(i.end - i.start)}${this.showCameraName ? ` • ${l}` : ""}
                          </div>
                        </div>

                        ${i.score !== null ? d`<span class="score">${i.score}%</span>` : m}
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
                    @lostpointercapture=${this.endStripDrag}
                  >
                    ${t.map((i) => {
      const a = this.getDisplayTypes(i), s = a[0] ?? N(i), r = P[s] ?? P.motion, n = e.get(i.camera_id) ?? i.camera_id, l = this.isEventActive(i);
      return d`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${l ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(i)}
                        >
                          <div class="strip-media">
                            ${i.thumbnail_url ? d`
                                  <img
                                    src=${i.thumbnail_url}
                                    alt=${r.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(o) => {
        o.target.style.display = "none";
      }}
                                  />
                                ` : d`
                                  <div
                                    class="strip-fallback"
                                    style="background:${r.color}"
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path d=${r.iconPath}></path>
                                    </svg>
                                  </div>
                                `}
                            ${this.renderStripChips(a)}
                          </div>

                          <div class="strip-info">
                            <div class="strip-time-row">
                              <span class="strip-time"
                                >${this.formatShortClock(i.start)}</span
                              >
                              <span class="strip-dur"
                                >${St(i.end - i.start)}</span
                              >
                            </div>
                            ${this.showCameraName ? d`<div class="strip-cam">${n}</div>` : m}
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
                      ` : m}
                </div>
              `}
      </div>
    `;
  }
};
T.styles = K`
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
z([
  f({ type: Boolean })
], T.prototype, "visible", 2);
z([
  f({ type: Boolean })
], T.prototype, "listExpanded", 2);
z([
  f({ attribute: !1 })
], T.prototype, "events", 2);
z([
  f({ attribute: !1 })
], T.prototype, "cameras", 2);
z([
  f({ type: Boolean })
], T.prototype, "showCameraName", 2);
z([
  f({ type: String })
], T.prototype, "activeEventId", 2);
z([
  g()
], T.prototype, "canScrollLeft", 2);
z([
  g()
], T.prototype, "canScrollRight", 2);
z([
  g()
], T.prototype, "isDraggingStrip", 2);
z([
  ct(".filmstrip")
], T.prototype, "filmstripEl", 2);
T = z([
  J("upt-event-drawer")
], T);
var Ze = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, S = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Be(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && Ze(t, i, s), s;
};
let M = class extends D {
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
    const t = this.viewEnd - this.viewStart, i = e.deltaY > 0 ? 1.25 : 0.8, a = Math.max(
      Y,
      Math.min(st, t * i)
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
      const l = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.max(
        12,
        Math.hypot(l[1].x - l[0].x, l[1].y - l[0].y)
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
        const n = Array.from(this.activePointers.values()), l = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), o = this.pinchStartDist / Math.max(12, l), h = Math.max(
          Y,
          Math.min(st, this.pinchStartSpan * o)
        );
        this.emit("zoom-change", { targetSpanMs: h, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const n = e.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const l = Math.pow(2, -n / 90), o = Math.max(
        Y,
        Math.min(st, this.doubleTapStartSpan * l)
      );
      this.emit("zoom-change", { targetSpanMs: o, anchorRatio: 0.5 });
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
      const l = this.didMove;
      if (this.lastTapTime = 0, this.resetGestureState(), !l) {
        const o = this.viewEnd - this.viewStart, h = Math.max(Y, o * 0.5);
        this.emit("zoom-change", { targetSpanMs: h, anchorRatio: 0.5 });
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
      const l = this.eventLookup.get(i);
      if (l) {
        this.emit("select-event", { event: l });
        return;
      }
    }
    if (!this.lanesEl) return;
    const s = this.lanesEl.getBoundingClientRect(), r = Math.max(0, Math.min(1, (e.clientX - s.left) / s.width)), n = Math.min(
      this.nowMs,
      Math.max(0, Ie(r, this.viewStart, this.viewEnd))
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
    const e = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), i = Ne(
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
    const e = this.getDisplayedCameras(), t = Le(this.viewStart, this.viewEnd, this.canvasWidth), i = Dt(this.events, this.activeFilters), a = ie(this.nowMs, this.viewStart, this.viewEnd), s = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const c of i)
      this.eventLookup.set(c.id, c);
    const r = !this.compact && this.collapsed, n = this.compact ? 44 : e.length > 1 ? Math.max(54, Math.floor(this.heightPx / e.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), l = Math.max(0, Math.min(100, a * 100)), o = He(s), h = Ve(s);
    return d`
      <div
        class="scrubber-section ${r ? "collapsed" : ""} ${this.compact ? "compact" : ""}"
      >
        <div class="scrubber-header">
          <div class="header-left">
            ${this.compact ? d`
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
                ` : r ? d`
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

          ${r ? d`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${kt(s)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${Xt(s, this.nowMs)}
                </button>
              ` : d`
                <div class="timestamp-pill" title=${kt(s)}>
                  ${Xt(s, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${this.isLive ? m : d`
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
            ${!this.compact && !r ? d`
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
            ${this.compact ? m : d`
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

        ${!this.compact && !r && this.zoomMenuOpen ? d`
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
                  ${zt.map(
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
            ` : m}

        ${!this.compact && !r && this.jumpSheetOpen ? d`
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
                    .value=${h}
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

        ${r ? m : d`
              <div class="timeline-well">
                <div class="axis-row">
                  ${t.map(
      (c) => d`
                      <div
                        class="tick ${c.major ? "major" : ""}"
                        style="left: ${(c.ratio * 100).toFixed(4)}%"
                      >
                        ${c.label ? d`<span class="tick-label">${c.label}</span>` : m}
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
        (u) => u.camera_id === c.camera_id || u.entity_id === c.entity_id
      ), v = Te(
        p,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), w = e.length > 1, C = v.length > 4;
      return d`
                      <div
                        class="lane ${w ? "has-badge" : ""} ${c.camera_id === this.activeCameraId && e.length > 1 ? "focused" : ""}"
                        data-camera-id=${c.camera_id}
                        style="min-height: ${n}px"
                      >
                        ${w ? d`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${c.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${c.name}</span>
                              </div>
                            ` : m}

                        ${this.dataMode === "enhanced" && c.is_recording ? d`<div
                              class="recording-bar"
                              style="width: ${l.toFixed(2)}%"
                            ></div>` : m}

                        <div class="track-stack">
                          ${v.map((u) => {
        const k = P[u.type] ?? P.motion, A = u.hasIcons ? C ? 14 : 16 : C ? 5 : 7;
        return d`
                              <div
                                class="detection-track"
                                style="height: ${A}px"
                                data-track-type=${u.type}
                              >
                                ${u.segments.map((E) => {
          const ht = E.event.id === this.activeEventId;
          return d`
                                    <div
                                      class="event-bar ${ht ? "active" : ""}"
                                      data-event-id=${E.event.id}
                                      style="left: ${E.leftPct.toFixed(
            3
          )}%; width: max(3px, ${E.widthPct.toFixed(
            3
          )}%); background: ${k.color}; --bar-color: ${k.color};"
                                      @mousemove=${(gt) => this.handleEventHover(gt, E.event)}
                                      @mouseleave=${(gt) => this.handleEventHover(gt, null)}
                                    >
                                      ${E.showIcon ? d`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${k.iconPath}></path>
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

                  ${l < 100 ? d`<div
                        class="future-shade"
                        style="left: ${l.toFixed(3)}%"
                      ></div>` : m}

                  ${a >= 0 && a <= 1 ? d`<div
                        class="now-marker"
                        style="left: ${(a * 100).toFixed(3)}%"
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
    const t = Q(e);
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
            ` : m}
        <div class="tooltip-body">
          <strong>${kt(e.start)}</strong>
          <span>Duration: ${St(e.end - e.start)}</span>
          <div class="tooltip-badges">
            ${t.map((i) => {
      const a = P[i] ?? P.motion;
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
M.styles = K`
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
S([
  f({ attribute: !1 })
], M.prototype, "cameras", 2);
S([
  f({ type: String })
], M.prototype, "activeCameraId", 2);
S([
  f({ type: String })
], M.prototype, "mode", 2);
S([
  f({ attribute: !1 })
], M.prototype, "events", 2);
S([
  f({ attribute: !1 })
], M.prototype, "activeFilters", 2);
S([
  f({ type: String })
], M.prototype, "activeEventId", 2);
S([
  f({ type: Number })
], M.prototype, "viewStart", 2);
S([
  f({ type: Number })
], M.prototype, "viewEnd", 2);
S([
  f({ type: Number })
], M.prototype, "playheadMs", 2);
S([
  f({ type: Number })
], M.prototype, "nowMs", 2);
S([
  f({ type: Boolean })
], M.prototype, "isLive", 2);
S([
  f({ type: String })
], M.prototype, "activeZoom", 2);
S([
  f({ type: Number })
], M.prototype, "heightPx", 2);
S([
  f({ type: String })
], M.prototype, "dataMode", 2);
S([
  f({ type: Boolean })
], M.prototype, "collapsed", 2);
S([
  f({ type: Boolean })
], M.prototype, "compact", 2);
S([
  g()
], M.prototype, "hoveredEvent", 2);
S([
  g()
], M.prototype, "hoverX", 2);
S([
  g()
], M.prototype, "hoverY", 2);
S([
  g()
], M.prototype, "hoverThumbFailed", 2);
S([
  g()
], M.prototype, "canvasWidth", 2);
S([
  g()
], M.prototype, "zoomMenuOpen", 2);
S([
  g()
], M.prototype, "jumpSheetOpen", 2);
S([
  g()
], M.prototype, "isActivelyDragging", 2);
S([
  ct(".lanes-area")
], M.prototype, "lanesEl", 2);
M = S([
  J("upt-timeline-canvas")
], M);
var Ye = Object.defineProperty, Xe = Object.getOwnPropertyDescriptor, y = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Xe(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && Ye(t, i, s), s;
};
const Mt = 1, _t = 5, We = 2.5, Ge = 3500;
let b = class extends D {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.dataMode = "enhanced", this.activeChannel = 0, this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.nowMs = Date.now(), this.activeZoom = "1h", this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.isFullscreen = !1, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.zoomScale = 1, this.panX = 0, this.panY = 0, this.isPanningVideo = !1, this.videoPointers = /* @__PURE__ */ new Map(), this.videoPinchStartDist = 0, this.videoPinchStartScale = 1, this.videoPinchStartPanX = 0, this.videoPinchStartPanY = 0, this.videoPinchStartMidX = 0, this.videoPinchStartMidY = 0, this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoPanStartX = 0, this.videoPanStartY = 0, this.videoPanOriginX = 0, this.videoPanOriginY = 0, this.videoDidMove = !1, this.lastVideoTapTime = 0, this.lastVideoTapX = 0, this.lastVideoTapY = 0, this.fsHudHovered = !1, this.boundFullscreenChange = () => {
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
    }, this.nativeFsRequestedAt = 0;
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
    ), document.removeEventListener("keydown", this.boundKeyDown), this.clearFsHideTimer(), this.singleTapTimer && window.clearTimeout(this.singleTapTimer);
  }
  updated(e) {
    var t;
    if (e.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl && this.syncVideoOffsetAndPlay(), e.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoEl && this.videoEl.pause()), e.has("camera")) {
      const i = e.get("camera");
      i != null && i.camera_id && i.camera_id !== ((t = this.camera) == null ? void 0 : t.camera_id) && this.resetZoom();
    }
    e.has("playing") && !this.isLive && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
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
    }, Ge));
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
    e.playbackRate = I[this.speedIndex], e.muted = this.muted;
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
    this.emit("playback-progress", { playheadMs: Math.round(t) });
  }
  handleEnded() {
    this.isLive || this.emit("chunk-ended", { chunkEndMs: this.chunkEndMs });
  }
  setSpeedIndex(e) {
    const t = Math.max(
      0,
      Math.min(I.length - 1, Math.round(e))
    );
    this.speedIndex = t, this.videoEl && (this.videoEl.playbackRate = I[this.speedIndex]);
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
    const a = this.viewportEl;
    if (!a || i <= 1) return { x: 0, y: 0 };
    const s = Math.max(0, (i - 1) * a.clientWidth / 2), r = Math.max(0, (i - 1) * a.clientHeight / 2);
    return {
      x: Math.max(-s, Math.min(s, e)),
      y: Math.max(-r, Math.min(r, t))
    };
  }
  setZoomAtPoint(e, t, i) {
    const a = Math.max(
      Mt,
      Math.min(_t, Math.round(e * 100) / 100)
    );
    if (a <= 1.02) {
      this.zoomScale = 1, this.panX = 0, this.panY = 0;
      return;
    }
    const s = this.viewportEl, r = this.zoomScale || 1, n = a / r;
    let l = this.panX * n, o = this.panY * n;
    if (s && t !== void 0 && i !== void 0) {
      const c = s.getBoundingClientRect(), p = t - (c.left + c.width / 2), v = i - (c.top + c.height / 2);
      l = p - (p - this.panX) * n, o = v - (v - this.panY) * n;
    }
    const h = this.clampPan(l, o, a);
    this.zoomScale = a, this.panX = h.x, this.panY = h.y;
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
    var t;
    if (!(this.showLiveGrid && this.isLive && this.cameras.length > 1) && !(e.pointerType === "mouse" && e.button !== 0)) {
      if (e.pointerType === "mouse" && this.videoPointers.clear(), this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoPointers.size >= 2) {
        const i = Array.from(this.videoPointers.values());
        this.videoPinchStartDist = Math.max(
          12,
          Math.hypot(i[1].x - i[0].x, i[1].y - i[0].y)
        ), this.videoPinchStartScale = this.zoomScale, this.videoPinchStartPanX = this.panX, this.videoPinchStartPanY = this.panY, this.videoPinchStartMidX = (i[0].x + i[1].x) / 2, this.videoPinchStartMidY = (i[0].y + i[1].y) / 2, this.videoGestureMode = "pinch", this.videoPanPointerId = null, this.videoDidMove = !0, this.isPanningVideo = !0, this.lastVideoTapTime = 0, this.singleTapTimer && window.clearTimeout(this.singleTapTimer);
        try {
          (t = this.viewportEl) == null || t.setPointerCapture(e.pointerId);
        } catch {
        }
        return;
      }
      this.videoGestureMode = "pan", this.videoPanPointerId = e.pointerId, this.videoPanStartX = e.clientX, this.videoPanStartY = e.clientY, this.videoPanOriginX = this.panX, this.videoPanOriginY = this.panY, this.videoDidMove = !1;
    }
  }
  handleViewportPointerMove(e) {
    var a;
    if (this.fullscreenActive && e.pointerType === "mouse" && this.revealFsControls(), e.pointerType === "mouse" && e.buttons === 0 && this.videoGestureMode !== "none") {
      this.handleViewportPointerCancel(e);
      return;
    }
    if (this.videoPointers.has(e.pointerId) && this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoGestureMode === "pinch" && this.videoPointers.size >= 2) {
      const s = Array.from(this.videoPointers.values()), r = Math.max(
        12,
        Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y)
      ), n = (s[0].x + s[1].x) / 2, l = (s[0].y + s[1].y) / 2, o = Math.max(
        Mt,
        Math.min(
          _t,
          this.videoPinchStartScale * (r / this.videoPinchStartDist)
        )
      );
      if (o <= 1.02) {
        this.zoomScale = 1, this.panX = 0, this.panY = 0;
        return;
      }
      const h = this.viewportEl;
      if (h) {
        const c = h.getBoundingClientRect(), p = this.videoPinchStartMidX - (c.left + c.width / 2), v = this.videoPinchStartMidY - (c.top + c.height / 2), w = o / this.videoPinchStartScale, C = p - (p - this.videoPinchStartPanX) * w + (n - this.videoPinchStartMidX), u = v - (v - this.videoPinchStartPanY) * w + (l - this.videoPinchStartMidY), k = this.clampPan(C, u, o);
        this.zoomScale = Math.round(o * 100) / 100, this.panX = k.x, this.panY = k.y;
      }
      return;
    }
    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId || this.zoomScale <= 1)
      return;
    const t = e.clientX - this.videoPanStartX, i = e.clientY - this.videoPanStartY;
    if (!this.videoDidMove && Math.hypot(t, i) > 5) {
      this.videoDidMove = !0, this.isPanningVideo = !0;
      try {
        (a = this.viewportEl) == null || a.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    if (this.videoDidMove) {
      const s = this.clampPan(
        this.videoPanOriginX + t,
        this.videoPanOriginY + i,
        this.zoomScale
      );
      this.panX = s.x, this.panY = s.y;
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
    if (this.resetVideoGestureState(), t) return;
    const i = Date.now();
    if (i - this.lastVideoTapTime < 280 && Math.hypot(e.clientX - this.lastVideoTapX, e.clientY - this.lastVideoTapY) < 40) {
      this.singleTapTimer && (window.clearTimeout(this.singleTapTimer), this.singleTapTimer = void 0), this.lastVideoTapTime = 0, this.zoomScale > 1.05 ? this.resetZoom() : this.setZoomAtPoint(We, e.clientX, e.clientY), this.fullscreenActive && this.revealFsControls();
      return;
    }
    this.lastVideoTapTime = i, this.lastVideoTapX = e.clientX, this.lastVideoTapY = e.clientY, this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.singleTapTimer = window.setTimeout(() => {
      this.singleTapTimer = void 0, this.fullscreenActive ? (this.fsControlsVisible = !this.fsControlsVisible, this.fsControlsVisible ? this.scheduleFsHide() : this.clearFsHideTimer()) : this.isLive || this.emitTogglePlayPause();
    }, 240);
  }
  handleViewportPointerCancel(e) {
    this.releaseVideoCaptureSafe(e.pointerId), this.videoPointers.delete(e.pointerId), (this.videoPointers.size === 0 || e.pointerId === this.videoPanPointerId) && this.resetVideoGestureState();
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
    var r, n, l;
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
    const s = ((l = i == null ? void 0 : i.attributes) == null ? void 0 : l.entity_picture) ?? "";
    return d`
      <div class="mock-live-stage">
        ${s ? d`<img src=${s} alt=${(e == null ? void 0 : e.name) ?? "Camera"} draggable="false" />` : m}
        ${s ? m : d`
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
      return d`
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
    return d`
      <div class="zoom-controls">
        <div class="zoom-pill" role="group" aria-label="Video zoom controls">
          <button
            type="button"
            class="zoom-pill-btn"
            ?disabled=${this.zoomScale <= Mt}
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
            ?disabled=${this.zoomScale >= _t}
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
  render() {
    const e = this.camera, t = this.isLive && this.showLiveGrid && this.cameras.length > 1, i = I[this.speedIndex], a = (e == null ? void 0 : e.name) || this.cardTitle || "UniFi Protect", s = this.cameras.length > 1, r = this.fullscreenActive, n = this.zoomScale > 1.02;
    return d`
      <div
        class="player-root ${r ? "is-fullscreen" : ""} ${this.pseudoFullscreen ? "pseudo-fullscreen" : ""} ${r && !this.fsControlsVisible ? "hud-hidden" : ""}"
      >
        ${this.cameraMenuOpen || this.speedMenuOpen ? d`<div
              class="popover-backdrop"
              @click=${() => {
      this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.scheduleFsHide();
    }}
            ></div>` : m}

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
      this.cameraMenuOpen = !this.cameraMenuOpen, this.cameraMenuOpen ? (this.speedMenuOpen = !1, this.clearFsHideTimer()) : this.scheduleFsHide();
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
      (l) => d`
                              <button
                                type="button"
                                role="option"
                                aria-selected=${String(
        l.camera_id === (e == null ? void 0 : e.camera_id)
      )}
                                class="camera-option ${l.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                                @click=${() => this.emitSelectCamera(l.camera_id)}
                              >
                                <span class="camera-option-left">
                                  <span
                                    class="cam-status-dot ${l.is_connected ? "" : "offline"}"
                                  ></span>
                                  <span class="camera-option-name"
                                    >${l.name}</span
                                  >
                                </span>
                              </button>
                            `
    )}
                        </div>
                      ` : m}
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
            ${this.isLive ? m : d`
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
                        style="width: ${(this.speedIndex / (I.length - 1) * 100).toFixed(2)}%"
                      ></div>
                      ${I.map(
      (l, o) => d`
                          <span
                            class="speed-notch-dot ${o <= this.speedIndex ? "passed" : ""} ${o === this.speedIndex ? "selected" : ""}"
                            style="left: ${(o / (I.length - 1) * 100).toFixed(2)}%"
                          ></span>
                        `
    )}
                      <input
                        class="speed-range"
                        type="range"
                        min="0"
                        max=${String(I.length - 1)}
                        step="1"
                        .value=${String(this.speedIndex)}
                        aria-label="Playback speed"
                        aria-valuetext="${i}x"
                        @input=${(l) => this.setSpeedIndex(
      Number(l.target.value)
    )}
                      />
                    </div>
                  </div>
                ` : m}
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
                ` : m}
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
        </div>

        <div
          class="media-viewport ${n ? "zoomed" : ""} ${this.isPanningVideo ? "panning" : ""}"
          @pointerdown=${this.handleViewportPointerDown}
          @pointermove=${this.handleViewportPointerMove}
          @pointerup=${this.handleViewportPointerUp}
          @pointercancel=${this.handleViewportPointerCancel}
          @lostpointercapture=${this.handleViewportPointerCancel}
        >
          <div
            class="media-zoom-stage ${this.isPanningVideo ? "interacting" : ""}"
            style="transform: translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(
      1
    )}px, 0) scale(${this.zoomScale});"
          >
            ${t ? d`
                  <div class="live-grid">
                    ${this.cameras.map(
      (l) => d`
                        <div
                          class="grid-tile ${l.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                          @click=${() => this.emitSelectCamera(l.camera_id)}
                        >
                          ${this.renderHaStream(l)}
                          <span class="grid-tile-label">${l.name}</span>
                        </div>
                      `
    )}
                  </div>
                ` : this.isLive ? this.renderHaStream(e) : d`
                    <video
                      .src=${this.playbackUrl ?? ""}
                      ?muted=${this.muted}
                      playsinline
                      @timeupdate=${this.handleTimeUpdate}
                      @ended=${this.handleEnded}
                      @error=${() => this.emit("video-error")}
                    ></video>
                  `}
          </div>
        </div>

        ${!this.isLive && this.loadingChunk ? d`
              <div class="status-banner">
                <div class="spinner" aria-hidden="true"></div>
                <span>Loading recorded footage…</span>
              </div>
            ` : m}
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
            ` : m}

        ${r ? d`
              <div
                class="fs-hud"
                @pointerenter=${() => {
      this.fsHudHovered = !0, this.clearFsHideTimer();
    }}
                @pointerleave=${() => {
      this.fsHudHovered = !1, this.scheduleFsHide();
    }}
              >
                ${this.fsTimelineOpen ? d`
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
                      ${this.isLive ? d`
                            <span class="status-dot"></span>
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
            ` : d`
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
                ${this.renderZoomControls()}
              </div>
            `}
      </div>
    `;
  }
};
b.styles = K`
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

    .media-viewport.zoomed {
      touch-action: none;
      cursor: grab;
    }

    .media-viewport.panning {
      cursor: grabbing;
    }

    .media-zoom-stage {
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
      z-index: 4;
    }
  `;
y([
  f({ attribute: !1 })
], b.prototype, "hass", 2);
y([
  f({ attribute: !1 })
], b.prototype, "camera", 2);
y([
  f({ attribute: !1 })
], b.prototype, "cameras", 2);
y([
  f({ type: String })
], b.prototype, "cardTitle", 2);
y([
  f({ type: Boolean })
], b.prototype, "isLive", 2);
y([
  f({ type: Boolean })
], b.prototype, "playing", 2);
y([
  f({ type: Boolean })
], b.prototype, "showLiveGrid", 2);
y([
  f({ type: Number })
], b.prototype, "playheadMs", 2);
y([
  f({ type: String })
], b.prototype, "playbackUrl", 2);
y([
  f({ type: String })
], b.prototype, "downloadUrl", 2);
y([
  f({ type: Number })
], b.prototype, "chunkStartMs", 2);
y([
  f({ type: Number })
], b.prototype, "chunkEndMs", 2);
y([
  f({ type: Boolean })
], b.prototype, "loadingChunk", 2);
y([
  f({ type: Boolean })
], b.prototype, "footageGap", 2);
y([
  f({ type: String })
], b.prototype, "dataMode", 2);
y([
  f({ type: Number })
], b.prototype, "activeChannel", 2);
y([
  f({ type: String })
], b.prototype, "activeCameraId", 2);
y([
  f({ type: String })
], b.prototype, "mode", 2);
y([
  f({ attribute: !1 })
], b.prototype, "events", 2);
y([
  f({ attribute: !1 })
], b.prototype, "activeFilters", 2);
y([
  f({ type: String })
], b.prototype, "activeEventId", 2);
y([
  f({ type: Number })
], b.prototype, "viewStart", 2);
y([
  f({ type: Number })
], b.prototype, "viewEnd", 2);
y([
  f({ type: Number })
], b.prototype, "nowMs", 2);
y([
  f({ type: String })
], b.prototype, "activeZoom", 2);
y([
  g()
], b.prototype, "muted", 2);
y([
  g()
], b.prototype, "speedIndex", 2);
y([
  g()
], b.prototype, "cameraMenuOpen", 2);
y([
  g()
], b.prototype, "speedMenuOpen", 2);
y([
  g()
], b.prototype, "isFullscreen", 2);
y([
  g()
], b.prototype, "pseudoFullscreen", 2);
y([
  g()
], b.prototype, "fsTimelineOpen", 2);
y([
  g()
], b.prototype, "fsControlsVisible", 2);
y([
  g()
], b.prototype, "zoomScale", 2);
y([
  g()
], b.prototype, "panX", 2);
y([
  g()
], b.prototype, "panY", 2);
y([
  g()
], b.prototype, "isPanningVideo", 2);
y([
  ct("video")
], b.prototype, "videoEl", 2);
y([
  ct(".player-root")
], b.prototype, "rootEl", 2);
y([
  ct(".media-viewport")
], b.prototype, "viewportEl", 2);
b = y([
  J("upt-video-player")
], b);
function qe(e, t = "") {
  const i = `${e} ${t}`.toLowerCase();
  return i.includes("doorbell") || i.includes("ring") ? "ring" : i.includes("license_plate") || i.includes("vehicle_plate") ? "license_plate" : i.includes("face") ? "face" : i.includes("package") ? "package" : i.includes("person") || i.includes("human") ? "person" : i.includes("vehicle") || i.includes("car") ? "vehicle" : i.includes("animal") || i.includes("pet") ? "animal" : i.includes("audio") || i.includes("speak") || i.includes("bark") || i.includes("cry") || i.includes("alarm") ? "audio" : i.includes("motion") ? "motion" : null;
}
function Ke(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e < 1e11 ? Math.round(e * 1e3) : Math.round(e);
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class Je {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var n, l;
    let i = [];
    try {
      i = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      i = [];
    }
    const a = new Map(i.map((o) => [o.entity_id, o])), s = t.length > 0 ? t : Object.keys(this.hass.states).filter((o) => o.startsWith("camera.")), r = [];
    this.sensorMap.clear();
    for (const o of s) {
      const h = this.hass.states[o], c = a.get(o), p = (c == null ? void 0 : c.device_id) ?? null, v = String(
        ((n = h == null ? void 0 : h.attributes) == null ? void 0 : n.friendly_name) ?? (c == null ? void 0 : c.name) ?? (c == null ? void 0 : c.original_name) ?? o
      ), w = [], C = [];
      for (const u of i) {
        if (p && u.device_id !== p) continue;
        if (!p) {
          const E = o.replace(/^camera\./, "").split("_")[0];
          if (!u.entity_id.includes(E)) continue;
        }
        if (!u.entity_id.startsWith("binary_sensor.") && !u.entity_id.startsWith("event."))
          continue;
        const k = ((l = this.hass.states[u.entity_id]) == null ? void 0 : l.attributes) ?? {}, A = qe(
          u.entity_id,
          String(k.friendly_name ?? u.original_name ?? "")
        );
        A && (w.push({ entityId: u.entity_id, type: A }), C.includes(A) || C.push(A));
      }
      this.sensorMap.set(o, w), r.push({
        camera_id: o,
        entity_id: o,
        entity_ids: [o],
        name: v,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (h == null ? void 0 : h.state) !== "unavailable",
        is_recording: (h == null ? void 0 : h.state) === "recording",
        smart_detect_types: C.length > 0 ? C : ["motion", "person"],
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
    var h;
    const r = /* @__PURE__ */ new Map();
    for (const c of t)
      for (const p of this.sensorMap.get(c) ?? [])
        (!s || s.length === 0 || s.includes(p.type)) && r.set(p.entityId, { cameraId: c, type: p.type });
    const n = Array.from(r.keys());
    if (n.length === 0) return [];
    let l = {};
    try {
      l = await this.hass.callWS({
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
    const o = [];
    for (const [c, p] of Object.entries(l)) {
      const v = r.get(c);
      if (!v || !Array.isArray(p)) continue;
      let w = null;
      for (let C = 0; C < p.length; C++) {
        const u = p[C], k = Ke(u.lc ?? u.lu ?? ((h = u.a) == null ? void 0 : h.last_triggered));
        if (k !== null) {
          if (c.startsWith("event.")) {
            u.s && u.s !== "unavailable" && u.s !== "unknown" && o.push({
              id: `${c}_${k}`,
              camera_id: v.cameraId,
              entity_id: v.cameraId,
              type: v.type,
              smart_detect_types: v.type === "motion" ? [] : [v.type],
              start: k,
              end: k + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          u.s === "on" ? w === null && (w = k) : w !== null && (o.push({
            id: `${c}_${w}`,
            camera_id: v.cameraId,
            entity_id: v.cameraId,
            type: v.type,
            smart_detect_types: v.type === "motion" ? [] : [v.type],
            start: w,
            end: Math.max(w + 5e3, k),
            score: null,
            thumbnail_url: null
          }), w = null);
        }
      }
      w !== null && o.push({
        id: `${c}_${w}`,
        camera_id: v.cameraId,
        entity_id: v.cameraId,
        type: v.type,
        smart_detect_types: v.type === "motion" ? [] : [v.type],
        start: w,
        end: Math.min(a, w + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return o.sort((c, p) => c.start - p.start), o;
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
          for (const l of n.children ?? [])
            l.can_play ? t.push({
              title: l.title,
              mediaContentId: l.media_content_id,
              startMs: Qe(l.title)
            }) : l.can_expand && a.length < 20 && a.push(l.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, i, a, s, r) {
    const n = (r == null ? void 0 : r.start) ?? i;
    let o = (r == null ? void 0 : r.media_content_id) ?? null;
    if (!o) {
      const h = await this._loadProtectMediaClips(), c = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let p = 1 / 0;
      for (const v of h) {
        const w = v.title.toLowerCase();
        if (!(c.length === 0 || c.some((k) => w.includes(k)))) continue;
        const u = v.startMs !== null ? Math.abs(v.startMs - n) : 6e4;
        u < 300 * 1e3 && u < p && (p = u, o = v.mediaContentId);
      }
    }
    if (!o) return null;
    try {
      const h = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: o
      });
      return h != null && h.url ? {
        url: h.url,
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
function Qe(e) {
  const t = e.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const i = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(i) ? null : i;
}
class ti {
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
      const l = t.findIndex(
        (h) => h === r.entity_id || r.entity_ids.includes(h) || h === r.camera_id
      ), o = t.findIndex(
        (h) => h === n.entity_id || n.entity_ids.includes(h) || h === n.camera_id
      );
      return l - o;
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
async function ei(e, t) {
  const i = new ti(e);
  try {
    const r = await i.initialize(t);
    if (i.isConnected)
      return { source: i, cameras: r };
  } catch {
  }
  const a = new Je(e), s = await a.initialize(t);
  return { source: a, cameras: s };
}
var ii = Object.defineProperty, si = Object.getOwnPropertyDescriptor, It = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? si(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && ii(t, i, s), s;
};
let ot = class extends D {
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
      this._config.visible_filters ?? X
    );
    t ? i.add(e) : i.delete(e), this.updateConfig({
      visible_filters: X.filter((a) => i.has(a))
    });
  }
  render() {
    const e = this.getCameraEntities(), t = this._config.mode ?? "single", i = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    ), a = new Set(
      this._config.visible_filters ?? X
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
              ${zt.map(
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
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${this._config.group_overlapping_events !== !1}
              @change=${(s) => this.updateConfig({
      group_overlapping_events: s.target.checked
    })}
            />
            <span>Group overlapping detections in strip &amp; list</span>
          </label>
        </div>

        ${e.length === 0 ? d`<small>No camera.* entities found in Home Assistant state.</small>` : m}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${X.map(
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
                  <span>${P[s].label}</span>
                </label>
              `
    )}
          </div>
        </div>
      </div>
    `;
  }
};
ot.styles = K`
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
It([
  f({ attribute: !1 })
], ot.prototype, "hass", 2);
It([
  g()
], ot.prototype, "_config", 2);
ot = It([
  J("unifi-protect-timeline-card-editor")
], ot);
const ai = K`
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
`, Ct = 180 * 1e3, ri = 25 * 1e3, ni = 4 * 1e3;
function L(e, t) {
  return t - e <= ni;
}
function Wt(e, t, i = Ct) {
  const a = Math.max(0, Math.round(e));
  if (L(a, t))
    return null;
  const s = Math.min(t, a + Math.max(3e4, i));
  return s <= a ? null : { start: a, end: s };
}
function oi(e, t, i) {
  return L(t, i) ? !1 : t - e <= ri;
}
function Gt(e, t, i) {
  var l;
  const a = (i == null ? void 0 : i.high_channel) ?? 0, s = (i == null ? void 0 : i.scrub_channel) ?? a, r = (i == null ? void 0 : i.channels) ?? [], n = ((l = r.find((o) => o.enabled && o.name.toLowerCase().includes("medium"))) == null ? void 0 : l.id) ?? (r.length > 1 ? r[1].id : a);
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
var li = Object.defineProperty, ci = Object.getOwnPropertyDescriptor, _ = (e, t, i, a) => {
  for (var s = a > 1 ? void 0 : a ? ci(t, i) : t, r = e.length - 1, n; r >= 0; r--)
    (n = e[r]) && (s = (a ? n(t, i, s) : n(s)) || s);
  return a && s && li(t, i, s), s;
};
let $ = class extends D {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.dataMode = "enhanced", this.cameras = [], this.activeCameraId = "", this.events = [], this.activeFilters = ["all"], this.drawerOpen = !1, this.timelineCollapsed = !1, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.nowMs = Date.now(), this.spanMs = O["1h"], this.viewStart = Date.now() - O["1h"] / 2, this.viewEnd = Date.now() + O["1h"] / 2, this.playheadMs = Date.now(), this.activeZoom = "1h", this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.activeChannel = 0, this.loadingChunk = !1, this.footageGap = !1, this.initializing = !1, this.dataSource = null, this.initializedHassRef = null, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.lastEventFetchKey = "";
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
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150
    };
  }
  setConfig(e) {
    const t = e.default_zoom ?? "1h", i = O[t] ?? O["1h"], a = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      group_overlapping_events: !0,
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
    const t = Re(e, this.spanMs);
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
        const { source: e, cameras: t } = await ei(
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
    var l;
    if (!this.dataSource || this.cameras.length === 0) return;
    const e = this.config.mode === "multi" ? this.cameras.map((o) => o.camera_id) : [((l = this.getActiveCamera()) == null ? void 0 : l.camera_id) ?? this.cameras[0].camera_id], t = this.viewEnd - this.viewStart, i = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(t * 0.5))
    ), a = Math.max(0, Math.round(this.viewStart - i)), s = Math.round(Math.min(this.nowMs, this.viewEnd + i)), r = `${e.join(",")}:${Math.floor(a / 3e4)}:${Math.floor(
      s / 3e4
    )}`;
    if (r === this.lastEventFetchKey) return;
    this.lastEventFetchKey = r;
    const n = await this.dataSource.getEvents(e, a, s);
    this.events = Ot(n);
  }
  async loadPlaybackAt(e, t, i) {
    const a = this.getActiveCamera();
    if (!this.dataSource || !a) return;
    const s = Date.now();
    if (this.nowMs = s, L(e, s)) {
      this.returnToLive();
      return;
    }
    const r = Wt(e, s, Ct);
    if (!r) {
      this.returnToLive();
      return;
    }
    const n = this.config.playback_quality ?? "auto", l = Gt(t, n, a);
    this.isLive = !1, this.playing = !0, this.playheadMs = e, this.activeEventId = (i == null ? void 0 : i.id) ?? null, this.syncCenteredWindow(e), this.activeChannel = l, this.loadingChunk = !0, this.footageGap = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
    try {
      const o = await this.dataSource.getVideoUrl(
        a,
        r.start,
        r.end,
        l,
        i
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
  async maybePrefetchNext(e) {
    const t = this.getActiveCamera();
    if (!this.dataSource || !t || !this.chunkEndMs || !oi(e, this.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this.chunkEndMs || this.prefetchingStartMs === this.chunkEndMs) return;
    const i = Wt(
      this.chunkEndMs,
      Date.now(),
      Ct
    );
    if (!i) return;
    this.prefetchingStartMs = i.start;
    const a = Gt(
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
      Y,
      Math.min(st, e)
    );
    this.spanMs = t, this.syncCenteredWindow(this.isLive ? this.nowMs : this.playheadMs), this.activeZoom = zt.find(
      (i) => Math.abs(O[i] - t) < 2e3
    ) ?? null, this.scheduleEventFetch();
  }
  handleScrubMove(e) {
    const t = Math.min(this.nowMs, Math.max(0, e));
    this.isLive = !1, this.activeEventId = null, this.playheadMs = t, this.syncCenteredWindow(t), this.scheduleEventFetch(), this.dataMode === "enhanced" && (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), this.scrubFetchTimer = window.setTimeout(() => {
      this.loadPlaybackAt(t, "scrub");
    }, 180));
  }
  handleScrubEnd(e) {
    if (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), L(e, Date.now())) {
      this.returnToLive();
      return;
    }
    this.loadPlaybackAt(e, "play");
  }
  handleSeekTime(e, t) {
    t && t !== this.activeCameraId && (this.activeCameraId = t, this.lastEventFetchKey = "");
    const i = Math.min(Date.now(), Math.max(0, e));
    if (L(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = i, this.syncCenteredWindow(i), this.scheduleEventFetch(), this.loadPlaybackAt(i, "play");
  }
  handleSelectEvent(e) {
    e.camera_id && e.camera_id !== this.activeCameraId && (this.activeCameraId = e.camera_id), this.activeEventId = e.id, this.playheadMs = e.start, this.syncCenteredWindow(e.start), this.scheduleEventFetch(), this.loadPlaybackAt(e.start, "play", e);
  }
  handleStepEvent(e) {
    const t = this.getActiveCamera(), i = this.config.mode === "multi" || !t ? this.events : this.events.filter((s) => s.camera_id === t.camera_id), a = Oe(
      i,
      this.isLive ? this.nowMs : this.playheadMs,
      e,
      this.activeFilters
    );
    a && this.handleSelectEvent(a);
  }
  handleSkipSeconds(e) {
    const t = this.isLive ? this.nowMs : this.playheadMs, i = Math.min(Date.now(), Math.max(0, t + e * 1e3));
    if (L(i, Date.now())) {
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
    if (L(e, t)) {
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
    const e = this.getActiveCamera(), t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : X, i = Dt(this.events, this.activeFilters), a = Math.min(this.viewEnd, this.nowMs), s = i.filter(
      (o) => o.end >= this.viewStart && o.start <= a
    ), r = s.length > 0 ? s : i, n = this.config.group_overlapping_events !== !1 ? ze(r) : r, l = this.config.show_filmstrip !== !1 || this.drawerOpen;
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
            ` : m}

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
          .activeCameraId=${(e == null ? void 0 : e.camera_id) ?? ""}
          .mode=${this.config.mode ?? "single"}
          .events=${this.events}
          .activeFilters=${this.activeFilters}
          .activeEventId=${this.activeEventId}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .nowMs=${this.nowMs}
          .activeZoom=${this.activeZoom}
          @return-to-live=${this.returnToLive}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @skip-seconds=${(o) => this.handleSkipSeconds(o.detail.deltaSeconds)}
          @step-event=${(o) => this.handleStepEvent(o.detail.direction)}
          @zoom-change=${(o) => this.handleZoomChange(o.detail.targetSpanMs)}
          @select-zoom=${(o) => this.handleZoomChange(O[o.detail.preset])}
          @step-zoom=${(o) => {
      const h = o.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(this.spanMs * h);
    }}
          @scrub-move=${(o) => this.handleScrubMove(o.detail.playheadMs)}
          @scrub-end=${(o) => this.handleScrubEnd(o.detail.playheadMs)}
          @seek-time=${(o) => this.handleSeekTime(o.detail.playheadMs, o.detail.cameraId)}
          @select-event=${(o) => this.handleSelectEvent(o.detail.event)}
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
          @select-zoom=${(o) => this.handleZoomChange(O[o.detail.preset])}
          @step-zoom=${(o) => {
      const h = o.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(this.spanMs * h);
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
          .visible=${l}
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
$.styles = ai;
_([
  f({ attribute: !1 })
], $.prototype, "hass", 2);
_([
  g()
], $.prototype, "config", 2);
_([
  g()
], $.prototype, "dataMode", 2);
_([
  g()
], $.prototype, "cameras", 2);
_([
  g()
], $.prototype, "activeCameraId", 2);
_([
  g()
], $.prototype, "events", 2);
_([
  g()
], $.prototype, "activeFilters", 2);
_([
  g()
], $.prototype, "drawerOpen", 2);
_([
  g()
], $.prototype, "timelineCollapsed", 2);
_([
  g()
], $.prototype, "isLive", 2);
_([
  g()
], $.prototype, "playing", 2);
_([
  g()
], $.prototype, "activeEventId", 2);
_([
  g()
], $.prototype, "nowMs", 2);
_([
  g()
], $.prototype, "spanMs", 2);
_([
  g()
], $.prototype, "viewStart", 2);
_([
  g()
], $.prototype, "viewEnd", 2);
_([
  g()
], $.prototype, "playheadMs", 2);
_([
  g()
], $.prototype, "activeZoom", 2);
_([
  g()
], $.prototype, "playbackUrl", 2);
_([
  g()
], $.prototype, "downloadUrl", 2);
_([
  g()
], $.prototype, "chunkStartMs", 2);
_([
  g()
], $.prototype, "chunkEndMs", 2);
_([
  g()
], $.prototype, "activeChannel", 2);
_([
  g()
], $.prototype, "loadingChunk", 2);
_([
  g()
], $.prototype, "footageGap", 2);
_([
  g()
], $.prototype, "initializing", 2);
$ = _([
  J("unifi-protect-timeline-card")
], $);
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
  $ as UnifiProtectTimelineCard
};
