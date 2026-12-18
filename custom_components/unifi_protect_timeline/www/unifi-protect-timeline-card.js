/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt = globalThis, Et = pt.ShadowRoot && (pt.ShadyCSS === void 0 || pt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Pt = Symbol(), Lt = /* @__PURE__ */ new WeakMap();
let Kt = class {
  constructor(e, i, a) {
    if (this._$cssResult$ = !0, a !== Pt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (Et && e === void 0) {
      const a = i !== void 0 && i.length === 1;
      a && (e = Lt.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), a && Lt.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ae = (t) => new Kt(typeof t == "string" ? t : t + "", void 0, Pt), K = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((a, s, r) => a + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[r + 1], t[0]);
  return new Kt(i, t, Pt);
}, re = (t, e) => {
  if (Et) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const a = document.createElement("style"), s = pt.litNonce;
    s !== void 0 && a.setAttribute("nonce", s), a.textContent = i.cssText, t.appendChild(a);
  }
}, Ft = Et ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const a of e.cssRules) i += a.cssText;
  return ae(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ne, defineProperty: oe, getOwnPropertyDescriptor: le, getOwnPropertyNames: de, getOwnPropertySymbols: ce, getPrototypeOf: he } = Object, H = globalThis, Ht = H.trustedTypes, pe = Ht ? Ht.emptyScript : "", bt = H.reactiveElementPolyfillSupport, et = (t, e) => t, ut = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? pe : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, Tt = (t, e) => !ne(t, e), Vt = { attribute: !0, type: String, converter: ut, reflect: !1, useDefault: !1, hasChanged: Tt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), H.litPropertyMetadata ?? (H.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Z = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Vt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const a = Symbol(), s = this.getPropertyDescriptor(e, a, i);
      s !== void 0 && oe(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, i, a) {
    const { get: s, set: r } = le(this.prototype, e) ?? { get() {
      return this[i];
    }, set(n) {
      this[i] = n;
    } };
    return { get: s, set(n) {
      const o = s == null ? void 0 : s.call(this);
      r == null || r.call(this, n), this.requestUpdate(e, o, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(et("elementProperties"))) return;
    const e = he(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(et("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(et("properties"))) {
      const i = this.properties, a = [...de(i), ...ce(i)];
      for (const s of a) this.createProperty(s, i[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [a, s] of i) this.elementProperties.set(a, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, a] of this.elementProperties) {
      const s = this._$Eu(i, a);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const a = new Set(e.flat(1 / 0).reverse());
      for (const s of a) i.unshift(Ft(s));
    } else e !== void 0 && i.push(Ft(e));
    return i;
  }
  static _$Eu(e, i) {
    const a = i.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((i) => i(this));
  }
  addController(e) {
    var i;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((i = e.hostConnected) == null || i.call(e));
  }
  removeController(e) {
    var i;
    (i = this._$EO) == null || i.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const a of i.keys()) this.hasOwnProperty(a) && (e.set(a, this[a]), delete this[a]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return re(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((i) => {
      var a;
      return (a = i.hostConnected) == null ? void 0 : a.call(i);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var a;
      return (a = i.hostDisconnected) == null ? void 0 : a.call(i);
    });
  }
  attributeChangedCallback(e, i, a) {
    this._$AK(e, a);
  }
  _$ET(e, i) {
    var r;
    const a = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, a);
    if (s !== void 0 && a.reflect === !0) {
      const n = (((r = a.converter) == null ? void 0 : r.toAttribute) !== void 0 ? a.converter : ut).toAttribute(i, a.type);
      this._$Em = e, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(e, i) {
    var r, n;
    const a = this.constructor, s = a._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = a.getPropertyOptions(s), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((r = o.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? o.converter : ut;
      this._$Em = s;
      const p = l.fromAttribute(i, o.type);
      this[s] = p ?? ((n = this._$Ej) == null ? void 0 : n.get(s)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(e, i, a, s = !1, r) {
    var n;
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[e]), a ?? (a = o.getPropertyOptions(e)), !((a.hasChanged ?? Tt)(r, i) || a.useDefault && a.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(o._$Eu(e, a)))) return;
      this.C(e, i, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: a, reflect: s, wrapped: r }, n) {
    a && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? i ?? this[e]), r !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || a || (i = void 0), this._$AL.set(e, i)), s === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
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
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), (a = this._$EO) == null || a.forEach((s) => {
        var r;
        return (r = s.hostUpdate) == null ? void 0 : r.call(s);
      }), this.update(i)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var i;
    (i = this._$EO) == null || i.forEach((a) => {
      var s;
      return (s = a.hostUpdated) == null ? void 0 : s.call(a);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Z.elementStyles = [], Z.shadowRootOptions = { mode: "open" }, Z[et("elementProperties")] = /* @__PURE__ */ new Map(), Z[et("finalized")] = /* @__PURE__ */ new Map(), bt == null || bt({ ReactiveElement: Z }), (H.reactiveElementVersions ?? (H.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const it = globalThis, Nt = (t) => t, ft = it.trustedTypes, Bt = ft ? ft.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Jt = "$lit$", F = `lit$${Math.random().toFixed(9).slice(2)}$`, Qt = "?" + F, ue = `<${Qt}>`, R = document, at = () => R.createComment(""), rt = (t) => t === null || typeof t != "object" && typeof t != "function", At = Array.isArray, fe = (t) => At(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", yt = `[ 	
\f\r]`, tt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ut = /-->/g, Rt = />/g, V = RegExp(`>|${yt}(?:([^\\s"'>=/]+)(${yt}*=${yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), jt = /'/g, Zt = /"/g, te = /^(?:script|style|textarea|title)$/i, ve = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), h = ve(1), G = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), Yt = /* @__PURE__ */ new WeakMap(), B = R.createTreeWalker(R, 129);
function ee(t, e) {
  if (!At(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bt !== void 0 ? Bt.createHTML(e) : e;
}
const me = (t, e) => {
  const i = t.length - 1, a = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = tt;
  for (let o = 0; o < i; o++) {
    const l = t[o];
    let p, c, u = -1, v = 0;
    for (; v < l.length && (n.lastIndex = v, c = n.exec(l), c !== null); ) v = n.lastIndex, n === tt ? c[1] === "!--" ? n = Ut : c[1] !== void 0 ? n = Rt : c[2] !== void 0 ? (te.test(c[2]) && (s = RegExp("</" + c[2], "g")), n = V) : c[3] !== void 0 && (n = V) : n === V ? c[0] === ">" ? (n = s ?? tt, u = -1) : c[1] === void 0 ? u = -2 : (u = n.lastIndex - c[2].length, p = c[1], n = c[3] === void 0 ? V : c[3] === '"' ? Zt : jt) : n === Zt || n === jt ? n = V : n === Ut || n === Rt ? n = tt : (n = V, s = void 0);
    const x = n === V && t[o + 1].startsWith("/>") ? " " : "";
    r += n === tt ? l + ue : u >= 0 ? (a.push(p), l.slice(0, u) + Jt + l.slice(u) + F + x) : l + F + (u === -2 ? o : x);
  }
  return [ee(t, r + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), a];
};
class nt {
  constructor({ strings: e, _$litType$: i }, a) {
    let s;
    this.parts = [];
    let r = 0, n = 0;
    const o = e.length - 1, l = this.parts, [p, c] = me(e, i);
    if (this.el = nt.createElement(p, a), B.currentNode = this.el.content, i === 2 || i === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = B.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Jt)) {
          const v = c[n++], x = s.getAttribute(u).split(F), M = /([.?@])?(.*)/.exec(v);
          l.push({ type: 1, index: r, name: M[2], strings: x, ctor: M[1] === "." ? be : M[1] === "?" ? ye : M[1] === "@" ? xe : mt }), s.removeAttribute(u);
        } else u.startsWith(F) && (l.push({ type: 6, index: r }), s.removeAttribute(u));
        if (te.test(s.tagName)) {
          const u = s.textContent.split(F), v = u.length - 1;
          if (v > 0) {
            s.textContent = ft ? ft.emptyScript : "";
            for (let x = 0; x < v; x++) s.append(u[x], at()), B.nextNode(), l.push({ type: 2, index: ++r });
            s.append(u[v], at());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Qt) l.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(F, u + 1)) !== -1; ) l.push({ type: 7, index: r }), u += F.length - 1;
      }
      r++;
    }
  }
  static createElement(e, i) {
    const a = R.createElement("template");
    return a.innerHTML = e, a;
  }
}
function q(t, e, i = t, a) {
  var n, o;
  if (e === G) return e;
  let s = a !== void 0 ? (n = i._$Co) == null ? void 0 : n[a] : i._$Cl;
  const r = rt(e) ? void 0 : e._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((o = s == null ? void 0 : s._$AO) == null || o.call(s, !1), r === void 0 ? s = void 0 : (s = new r(t), s._$AT(t, i, a)), a !== void 0 ? (i._$Co ?? (i._$Co = []))[a] = s : i._$Cl = s), s !== void 0 && (e = q(t, s._$AS(t, e.values), s, a)), e;
}
class ge {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: a } = this._$AD, s = ((e == null ? void 0 : e.creationScope) ?? R).importNode(i, !0);
    B.currentNode = s;
    let r = B.nextNode(), n = 0, o = 0, l = a[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let p;
        l.type === 2 ? p = new lt(r, r.nextSibling, this, e) : l.type === 1 ? p = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (p = new we(r, this, e)), this._$AV.push(p), l = a[++o];
      }
      n !== (l == null ? void 0 : l.index) && (r = B.nextNode(), n++);
    }
    return B.currentNode = R, s;
  }
  p(e) {
    let i = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(e, a, i), i += a.strings.length - 2) : a._$AI(e[i])), i++;
  }
}
class lt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, i, a, s) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = a, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = q(this, e, i), rt(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== G && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : fe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && rt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(R.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: i, _$litType$: a } = e, s = typeof a == "number" ? this._$AC(e) : (a.el === void 0 && (a.el = nt.createElement(ee(a.h, a.h[0]), this.options)), a);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(i);
    else {
      const n = new ge(s, this), o = n.u(this.options);
      n.p(i), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let i = Yt.get(e.strings);
    return i === void 0 && Yt.set(e.strings, i = new nt(e)), i;
  }
  k(e) {
    At(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let a, s = 0;
    for (const r of e) s === i.length ? i.push(a = new lt(this.O(at()), this.O(at()), this, this.options)) : a = i[s], a._$AI(r), s++;
    s < i.length && (this._$AR(a && a._$AB.nextSibling, s), i.length = s);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var a;
    for ((a = this._$AP) == null ? void 0 : a.call(this, !1, !0, i); e !== this._$AB; ) {
      const s = Nt(e).nextSibling;
      Nt(e).remove(), e = s;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class mt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, a, s, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = i, this._$AM = s, this.options = r, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = m;
  }
  _$AI(e, i = this, a, s) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) e = q(this, e, i, 0), n = !rt(e) || e !== this._$AH && e !== G, n && (this._$AH = e);
    else {
      const o = e;
      let l, p;
      for (e = r[0], l = 0; l < r.length - 1; l++) p = q(this, o[a + l], i, l), p === G && (p = this._$AH[l]), n || (n = !rt(p) || p !== this._$AH[l]), p === m ? e = m : e !== m && (e += (p ?? "") + r[l + 1]), this._$AH[l] = p;
    }
    n && !s && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class be extends mt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class ye extends mt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class xe extends mt {
  constructor(e, i, a, s, r) {
    super(e, i, a, s, r), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = q(this, e, i, 0) ?? m) === G) return;
    const a = this._$AH, s = e === m && a !== m || e.capture !== a.capture || e.once !== a.once || e.passive !== a.passive, r = e !== m && (a === m || s);
    s && this.element.removeEventListener(this.name, this, a), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class we {
  constructor(e, i, a) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    q(this, e);
  }
}
const xt = it.litHtmlPolyfillSupport;
xt == null || xt(nt, lt), (it.litHtmlVersions ?? (it.litHtmlVersions = [])).push("3.3.3");
const $e = (t, e, i) => {
  const a = (i == null ? void 0 : i.renderBefore) ?? e;
  let s = a._$litPart$;
  if (s === void 0) {
    const r = (i == null ? void 0 : i.renderBefore) ?? null;
    a._$litPart$ = s = new lt(e.insertBefore(at(), r), r, void 0, i ?? {});
  }
  return s._$AI(t), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis;
class D extends Z {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const e = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = e.firstChild), e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = $e(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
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
const J = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ke = { attribute: !0, type: String, converter: ut, reflect: !1, hasChanged: Tt }, Me = (t = ke, e, i) => {
  const { kind: a, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), a === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(i.name, t), a === "accessor") {
    const { name: n } = i;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(n, l, t, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, t, o), o;
    } };
  }
  if (a === "setter") {
    const { name: n } = i;
    return function(o) {
      const l = this[n];
      e.call(this, o), this.requestUpdate(n, l, t, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function f(t) {
  return (e, i) => typeof i == "object" ? Me(t, e, i) : ((a, s, r) => {
    const n = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, a), n ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function g(t) {
  return f({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _e = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function dt(t, e) {
  return (i, a, s) => {
    const r = (n) => {
      var o;
      return ((o = n.renderRoot) == null ? void 0 : o.querySelector(t)) ?? null;
    };
    return _e(i, a, { get() {
      return r(this);
    } });
  };
}
const I = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, zt = ["24h", "6h", "1h", "15m", "5m"], Y = 120 * 1e3, st = 2880 * 60 * 1e3, O = [0.5, 1, 2, 4, 8], X = [
  "person",
  "vehicle",
  "animal",
  "package",
  "face",
  "license_plate",
  "ring",
  "motion",
  "audio"
], E = {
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
}, w = {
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
var Se = Object.defineProperty, Ce = Object.getOwnPropertyDescriptor, ct = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Ce(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && Se(e, i, s), s;
};
let j = class extends D {
  constructor() {
    super(...arguments), this.isLive = !0, this.playing = !0, this.visibleFilters = X, this.activeFilters = ["all"];
  }
  emit(t, e) {
    this.dispatchEvent(
      new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 })
    );
  }
  toggleFilter(t) {
    if (t === "all") {
      this.emit("filters-change", { filters: ["all"] });
      return;
    }
    const e = new Set(this.activeFilters.filter((a) => a !== "all"));
    e.has(t) ? e.delete(t) : e.add(t);
    const i = e.size === 0 ? ["all"] : Array.from(e);
    this.emit("filters-change", { filters: i });
  }
  handlePrimaryCenterClick() {
    this.isLive ? this.emit("skip-seconds", { deltaSeconds: -10 }) : this.emit("toggle-play-pause");
  }
  handleFilterWheel(t) {
    const e = t.currentTarget;
    !e || e.scrollWidth <= e.clientWidth + 1 || Math.abs(t.deltaY) > Math.abs(t.deltaX) && t.deltaY !== 0 && (t.preventDefault(), e.scrollLeft += t.deltaY);
  }
  render() {
    const t = this.activeFilters.length === 0 || this.activeFilters.includes("all");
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
              <path d=${w.skipPrevious}></path>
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
              <path d=${w.rewind10}></path>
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
                      d=${this.playing ? w.pause : w.play}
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
              <path d=${w.forward10}></path>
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
              <path d=${w.skipNext}></path>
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
            class="chip ${t ? "all-active" : ""}"
            aria-pressed=${String(t)}
            @click=${() => this.toggleFilter("all")}
          >
            All
          </button>
          ${this.visibleFilters.map((e) => {
      const i = E[e], a = !t && this.activeFilters.includes(e);
      return h`
              <button
                type="button"
                class="chip ${a ? "active" : ""}"
                style="--chip-color: ${i.color}"
                aria-pressed=${String(a)}
                @click=${() => this.toggleFilter(e)}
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
j.styles = K`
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
ct([
  f({ type: Boolean })
], j.prototype, "isLive", 2);
ct([
  f({ type: Boolean })
], j.prototype, "playing", 2);
ct([
  f({ attribute: !1 })
], j.prototype, "visibleFilters", 2);
ct([
  f({ attribute: !1 })
], j.prototype, "activeFilters", 2);
j = ct([
  J("upt-controls-bar")
], j);
const vt = [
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
function W(t) {
  const e = vt.indexOf(t);
  return e === -1 ? vt.length : e;
}
function Q(t) {
  const e = [];
  for (const i of t.smart_detect_types)
    e.includes(i) || e.push(i);
  return e.includes(t.type) || e.push(t.type), e.sort((i, a) => W(i) - W(a));
}
function N(t) {
  const e = Q(t);
  for (const i of vt)
    if (e.includes(i)) return i;
  return t.type;
}
function Ee(t, e = ["all"]) {
  const i = [];
  if (t.smart_detect_types.length > 0) {
    for (const r of t.smart_detect_types)
      i.includes(r) || i.push(r);
    t.type !== "motion" && !i.includes(t.type) && i.push(t.type);
  } else
    i.push(t.type);
  const a = e.length === 0 || e.includes("all"), s = a ? i : i.filter((r) => e.includes(r));
  return s.length > 0 ? s : a ? [t.type] : Q(t).filter((r) => e.includes(r));
}
const Pe = 22;
function Te(t, e, i, a, s, r = Pe) {
  const n = Math.max(1, a - i), o = Math.max(1, s), l = /* @__PURE__ */ new Map();
  for (const c of t) {
    if (c.end < i || c.start > a) continue;
    const u = Math.max(c.start, i), v = Math.max(u, Math.min(c.end, a)), x = Math.max(0, (u - i) / n * 100), M = (v - u) / n * 100, d = M / 100 * o, $ = d >= r, A = Ee(c, e);
    for (const P of A) {
      const ht = l.get(P) ?? [];
      ht.push({
        event: c,
        type: P,
        leftPct: x,
        widthPct: M,
        widthPx: d,
        showIcon: $
      }), l.set(P, ht);
    }
  }
  const p = [];
  for (const c of vt) {
    const u = l.get(c);
    !u || u.length === 0 || p.push({
      type: c,
      hasIcons: u.some((v) => v.showIcon),
      segments: u
    });
  }
  return p;
}
function Ae(t, e) {
  const i = Math.min(t.end, e.end) - Math.max(t.start, e.start);
  if (i <= 0) return 0;
  const a = Math.max(1, t.end - t.start), s = Math.max(1, e.end - e.start);
  return i / Math.min(a, s);
}
function ze(t, e = 0.5) {
  const i = It(t), a = [];
  for (const s of i) {
    const r = N(s);
    let n = null;
    for (let o = a.length - 1; o >= 0; o--) {
      const l = a[o];
      if (l.cameraId !== s.camera_id || s.start > l.end) continue;
      if (l.members.some((c) => N(c) === r ? !1 : Ae(c, s) >= e)) {
        n = l;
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
    var x, M;
    const r = /* @__PURE__ */ new Set();
    for (const d of s.members)
      for (const $ of Q(d))
        r.add($);
    const n = Array.from(r).sort(
      (d, $) => W(d) - W($)
    ), o = [...s.members].sort((d, $) => {
      const A = W(N(d)) - W(N($));
      if (A !== 0) return A;
      const P = +!!$.thumbnail_url - +!!d.thumbnail_url;
      return P !== 0 ? P : $.end - $.start - (d.end - d.start);
    })[0], l = o.thumbnail_url ?? ((x = s.members.find((d) => !!d.thumbnail_url)) == null ? void 0 : x.thumbnail_url) ?? null, p = o.media_content_id ?? ((M = s.members.find((d) => !!d.media_content_id)) == null ? void 0 : M.media_content_id) ?? null, c = s.members.filter((d) => N(d) !== "motion" && d.score !== null).map((d) => d.score), u = s.members.filter((d) => d.score !== null).map((d) => d.score), v = c.length > 0 ? Math.max(...c) : u.length > 0 ? Math.max(...u) : null;
    return {
      id: o.id,
      camera_id: o.camera_id,
      entity_id: o.entity_id,
      type: n[0] ?? o.type,
      smart_detect_types: n.filter((d) => d !== "motion"),
      start: s.start,
      end: s.end,
      score: v,
      thumbnail_url: l,
      media_content_id: p,
      merged_types: n,
      member_event_ids: s.members.map((d) => d.id)
    };
  }).sort((s, r) => s.start - r.start);
}
function De(t, e) {
  return e.length === 0 || e.includes("all") ? !0 : Q(t).some((a) => e.includes(a));
}
function Dt(t, e) {
  return t.filter((i) => De(i, e));
}
function It(t) {
  const e = /* @__PURE__ */ new Map();
  for (const i of t)
    e.set(i.id, i);
  return Array.from(e.values()).sort((i, a) => i.start - a.start);
}
function Ie(t, e, i, a) {
  const s = It(Dt(t, a));
  if (s.length === 0) return null;
  if (i === "prev") {
    for (let r = s.length - 1; r >= 0; r--)
      if (s[r].start < e - 1500)
        return s[r];
    return s[0].start < e ? s[0] : null;
  }
  for (let r = 0; r < s.length; r++)
    if (s[r].start > e + 1500)
      return s[r];
  return null;
}
function ie(t, e, i) {
  const a = i - e;
  return a <= 0 ? 0 : (t - e) / a;
}
function Oe(t, e, i) {
  return Math.round(e + t * (i - e));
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
function Le(t, e, i) {
  const a = e - t;
  if (a <= 0 || i <= 0) return [];
  const s = Math.max(3, Math.floor(i / 110)), r = a / s, n = $t.find((u) => u >= r) ?? $t[$t.length - 1], o = n / 4, l = new Date(t).getTimezoneOffset() * 60 * 1e3, p = Math.ceil((t - l) / o) * o + l, c = [];
  for (let u = p; u <= e; u += o) {
    const v = Math.abs((u - l) % n), x = v < 1e3 || Math.abs(n - v) < 1e3;
    c.push({
      time: u,
      ratio: ie(u, t, e),
      major: x,
      label: x ? Fe(u, a) : ""
    });
  }
  return c;
}
function Fe(t, e) {
  const i = new Date(t), a = String(i.getHours()).padStart(2, "0"), s = String(i.getMinutes()).padStart(2, "0"), r = String(i.getSeconds()).padStart(2, "0");
  return e <= 600 * 1e3 && i.getSeconds() !== 0 ? `${a}:${s}:${r}` : a === "00" && s === "00" ? i.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${a}:${s}`;
}
function se(t) {
  return new Date(t).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function kt(t) {
  return new Date(t).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function St(t) {
  const e = Math.max(0, Math.round(t / 1e3));
  if (e < 60) return `${e}s`;
  const i = Math.floor(e / 60), a = e % 60;
  return a > 0 ? `${i}m ${a}s` : `${i}m`;
}
function He(t) {
  const e = new Date(t), i = e.getFullYear(), a = String(e.getMonth() + 1).padStart(2, "0"), s = String(e.getDate()).padStart(2, "0");
  return `${i}-${a}-${s}`;
}
function Ve(t) {
  const e = new Date(t), i = String(e.getHours()).padStart(2, "0"), a = String(e.getMinutes()).padStart(2, "0");
  return `${i}:${a}`;
}
function Ne(t, e) {
  if (!t) return null;
  const i = e && /^\d{2}:\d{2}$/.test(e) ? e : "12:00", a = /* @__PURE__ */ new Date(`${t}T${i}:00`);
  return Number.isNaN(a.getTime()) ? null : a.getTime();
}
function Be(t, e) {
  const i = Math.max(Y, Math.min(st, e)), a = i / 2, s = Math.max(0, Math.round(t - a));
  return { start: s, end: Math.round(s + i) };
}
function Xt(t, e = Date.now()) {
  const i = new Date(t), a = new Date(e), s = se(t);
  if (i.getFullYear() === a.getFullYear() && i.getMonth() === a.getMonth() && i.getDate() === a.getDate())
    return `Today • ${s}`;
  const n = new Date(a);
  return n.setDate(a.getDate() - 1), i.getFullYear() === n.getFullYear() && i.getMonth() === n.getMonth() && i.getDate() === n.getDate() ? `Yesterday • ${s}` : `${i.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${s}`;
}
var Ue = Object.defineProperty, Re = Object.getOwnPropertyDescriptor, z = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Re(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && Ue(e, i, s), s;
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
    var t;
    super.disconnectedCallback(), (t = this.resizeObserver) == null || t.disconnect(), this.observedStripEl = void 0;
  }
  updated() {
    const t = this.filmstripEl;
    t !== this.observedStripEl && (this.observedStripEl && this.resizeObserver && this.resizeObserver.unobserve(this.observedStripEl), this.observedStripEl = t, t && this.resizeObserver && this.resizeObserver.observe(t)), this.updateStripScrollButtons();
  }
  updateStripScrollButtons() {
    const t = this.filmstripEl;
    if (!t) {
      this.canScrollLeft = !1, this.canScrollRight = !1;
      return;
    }
    const e = Math.max(0, t.scrollWidth - t.clientWidth), i = t.scrollLeft > 2, a = e > 2 && t.scrollLeft < e - 2;
    i !== this.canScrollLeft && (this.canScrollLeft = i), a !== this.canScrollRight && (this.canScrollRight = a);
  }
  scrollStripBy(t) {
    const e = this.filmstripEl;
    if (!e) return;
    const i = Math.max(180, Math.round(e.clientWidth * 0.75));
    e.scrollBy({ left: t * i, behavior: "smooth" });
  }
  handleStripWheel(t) {
    const e = this.filmstripEl;
    !e || e.scrollWidth <= e.clientWidth + 1 || Math.abs(t.deltaY) > Math.abs(t.deltaX) && t.deltaY !== 0 && (t.preventDefault(), e.scrollLeft += t.deltaY, this.updateStripScrollButtons());
  }
  handleStripPointerDown(t) {
    t.pointerType !== "mouse" || t.button !== 0 || !this.filmstripEl || this.filmstripEl.scrollWidth <= this.filmstripEl.clientWidth + 1 || (this.stripPointerId = t.pointerId, this.stripDragStartX = t.clientX, this.stripDragStartScrollLeft = this.filmstripEl.scrollLeft, this.stripDidDrag = !1, this.suppressNextClick = !1);
  }
  handleStripPointerMove(t) {
    if (t.pointerType !== "mouse" || this.stripPointerId !== t.pointerId || !this.filmstripEl)
      return;
    if (t.buttons === 0) {
      this.endStripDrag(t);
      return;
    }
    const e = t.clientX - this.stripDragStartX;
    if (!this.stripDidDrag && Math.abs(e) > 5) {
      this.stripDidDrag = !0, this.isDraggingStrip = !0;
      try {
        this.filmstripEl.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    this.stripDidDrag && (this.filmstripEl.scrollLeft = this.stripDragStartScrollLeft - e, this.updateStripScrollButtons());
  }
  endStripDrag(t) {
    var e;
    if (this.stripPointerId === t.pointerId) {
      try {
        (e = this.filmstripEl) != null && e.hasPointerCapture(t.pointerId) && this.filmstripEl.releasePointerCapture(t.pointerId);
      } catch {
      }
      this.stripDidDrag && (this.suppressNextClick = !0), this.stripPointerId = null, this.stripDidDrag = !1, this.isDraggingStrip = !1;
    }
  }
  handleStripLostPointerCapture(t) {
    t.target === t.currentTarget && this.endStripDrag(t);
  }
  handleStripCardClick(t) {
    if (this.suppressNextClick) {
      this.suppressNextClick = !1;
      return;
    }
    this.emitSelect(t);
  }
  emitSelect(t) {
    this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: t },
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
  formatShortClock(t) {
    return new Date(t).toLocaleTimeString(void 0, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1
    });
  }
  getDisplayTypes(t) {
    return "merged_types" in t && t.merged_types.length > 0 ? t.merged_types : Q(t);
  }
  isEventActive(t) {
    return this.activeEventId ? t.id === this.activeEventId ? !0 : "member_event_ids" in t && t.member_event_ids.includes(this.activeEventId) : !1;
  }
  renderStripChips(t) {
    const e = t.length <= 2 ? t : t.slice(0, 1), i = t.length - e.length, a = t.map((s) => {
      var r;
      return ((r = E[s]) == null ? void 0 : r.label) ?? s;
    }).join(", ");
    return h`
      <div class="strip-tags-stack" title=${a}>
        ${e.map((s) => {
      const r = E[s] ?? E.motion;
      return h`
            <span class="strip-tag" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? h`<span class="strip-tag overflow">+${i}</span>` : m}
      </div>
    `;
  }
  renderListChips(t) {
    const e = t.length <= 3 ? t : t.slice(0, 2), i = t.length - e.length, a = t.map((s) => {
      var r;
      return ((r = E[s]) == null ? void 0 : r.label) ?? s;
    }).join(", ");
    return h`
      <div class="list-chips" title=${a}>
        ${e.map((s) => {
      const r = E[s] ?? E.motion;
      return h`
            <span class="list-chip" style="background:${r.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${r.iconPath}></path>
              </svg>
              <span>${r.label}</span>
            </span>
          `;
    })}
        ${i > 0 ? h`<span class="list-chip overflow">+${i}</span>` : m}
      </div>
    `;
  }
  render() {
    if (!this.visible) return m;
    const t = new Map(this.cameras.map((i) => [i.camera_id, i.name])), e = [...this.events].reverse();
    return h`
      <div class="detections-section">
        <div class="section-header">
          <div class="header-title">
            <span>Detections</span>
            <span class="count-badge">${e.length}</span>
          </div>

          <button
            type="button"
            class="mode-toggle-btn"
            @click=${this.emitToggleMode}
            aria-label=${this.listExpanded ? "Switch to filmstrip view" : "Switch to list view"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d=${this.listExpanded ? w.viewCarousel : w.formatList}
              ></path>
            </svg>
            <span>${this.listExpanded ? "Strip" : "List"}</span>
          </button>
        </div>

        ${e.length === 0 ? h`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? h`
                <div class="list-drawer">
                  ${e.map((i) => {
      const a = this.getDisplayTypes(i), s = a[0] ?? N(i), r = E[s] ?? E.motion, n = a.map((p) => {
        var c;
        return ((c = E[p]) == null ? void 0 : c.label) ?? p;
      }).join(", "), o = t.get(i.camera_id) ?? i.camera_id, l = this.isEventActive(i);
      return h`
                      <button
                        type="button"
                        class="event-row ${l ? "active" : ""}"
                        @click=${() => this.emitSelect(i)}
                      >
                        ${i.thumbnail_url ? h`
                              <img
                                class="thumb"
                                src=${i.thumbnail_url}
                                alt=${n}
                                loading="lazy"
                                @error=${(p) => {
        p.target.style.display = "none";
      }}
                              />
                            ` : h`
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
                            ${St(i.end - i.start)}${this.showCameraName ? ` • ${o}` : ""}
                          </div>
                        </div>

                        ${i.score !== null ? h`<span class="score">${i.score}%</span>` : m}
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
                            <path d=${w.chevronLeft}></path>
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
                    ${e.map((i) => {
      const a = this.getDisplayTypes(i), s = a[0] ?? N(i), r = E[s] ?? E.motion, n = t.get(i.camera_id) ?? i.camera_id, o = this.isEventActive(i);
      return h`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${o ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(i)}
                        >
                          <div class="strip-media">
                            ${i.thumbnail_url ? h`
                                  <img
                                    src=${i.thumbnail_url}
                                    alt=${r.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(l) => {
        l.target.style.display = "none";
      }}
                                  />
                                ` : h`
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
                            ${this.showCameraName ? h`<div class="strip-cam">${n}</div>` : m}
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
                            <path d=${w.chevronRight}></path>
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
  dt(".filmstrip")
], T.prototype, "filmstripEl", 2);
T = z([
  J("upt-event-drawer")
], T);
var je = Object.defineProperty, Ze = Object.getOwnPropertyDescriptor, C = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Ze(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && je(e, i, s), s;
};
let _ = class extends D {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.collapsed = !1, this.compact = !1, this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.isActivelyDragging = !1, this.activePointers = /* @__PURE__ */ new Map(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartX = 0, this.dragStartTime = 0, this.dragStartEventId = null, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0, this.doubleTapStartY = 0, this.doubleTapStartSpan = 0, this.lastTapTime = 0, this.lastTapX = 0, this.lastTapY = 0, this.eventLookup = /* @__PURE__ */ new Map();
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObserver = new ResizeObserver((t) => {
      for (const e of t)
        e.contentRect.width > 0 && (this.canvasWidth = e.contentRect.width);
    });
  }
  updated() {
    this.syncResizeObserver();
  }
  syncResizeObserver() {
    const t = this.lanesEl;
    t !== this.observedEl && (this.observedEl && this.resizeObserver && this.resizeObserver.unobserve(this.observedEl), this.observedEl = t, t && this.resizeObserver && (this.resizeObserver.observe(t), t.clientWidth > 0 && (this.canvasWidth = t.clientWidth)));
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.resizeObserver) == null || t.disconnect(), this.observedEl = void 0, this.resetGestureState();
  }
  emit(t, e) {
    this.dispatchEvent(
      new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 })
    );
  }
  resetGestureState() {
    this.activePointers.clear(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartEventId = null, this.dragStartCameraId = void 0, this.didMove = !1, this.isActivelyDragging = !1;
  }
  releaseCaptureSafe(t) {
    var e;
    try {
      (e = this.lanesEl) != null && e.hasPointerCapture(t) && this.lanesEl.releasePointerCapture(t);
    } catch {
    }
  }
  getDisplayedCameras() {
    if (!this.compact && this.mode === "multi" && this.cameras.length > 0)
      return this.cameras;
    const t = this.cameras.find((e) => e.camera_id === this.activeCameraId) ?? this.cameras[0];
    return t ? [t] : [];
  }
  handleWheel(t) {
    t.preventDefault();
    const e = this.viewEnd - this.viewStart, i = t.deltaY > 0 ? 1.25 : 0.8, a = Math.max(
      Y,
      Math.min(st, e * i)
    );
    this.emit("zoom-change", { targetSpanMs: a, anchorRatio: 0.5 });
  }
  handlePointerDown(t) {
    var n;
    if (t.pointerType === "mouse" && t.button !== 0) return;
    t.pointerType === "mouse" && this.activePointers.clear();
    try {
      (n = this.lanesEl) == null || n.setPointerCapture(t.pointerId);
    } catch {
    }
    if (this.activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY }), this.activePointers.size >= 2) {
      const o = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.max(
        12,
        Math.hypot(o[1].x - o[0].x, o[1].y - o[0].y)
      ), this.pinchStartSpan = this.viewEnd - this.viewStart, this.gestureMode = "pinch", this.dragPointerId = null, this.dragStartEventId = null, this.didMove = !0, this.lastTapTime = 0, this.isActivelyDragging = !1, this.hoveredEvent = null;
      return;
    }
    const e = t.target, i = e == null ? void 0 : e.closest(".lane"), a = e == null ? void 0 : e.closest(".event-bar");
    this.dragStartCameraId = (i == null ? void 0 : i.dataset.cameraId) || void 0, this.dragStartEventId = (a == null ? void 0 : a.dataset.eventId) || null;
    const s = Date.now(), r = !this.dragStartEventId && s - this.lastTapTime < 340 && Math.hypot(t.clientX - this.lastTapX, t.clientY - this.lastTapY) < 44;
    if (this.dragPointerId = t.pointerId, this.didMove = !1, this.hoveredEvent = null, r) {
      this.gestureMode = "double-tap-zoom", this.doubleTapStartY = t.clientY, this.doubleTapStartSpan = this.viewEnd - this.viewStart, this.isActivelyDragging = !0;
      return;
    }
    this.gestureMode = "scrub", this.dragStartX = t.clientX, this.dragStartTime = this.isLive ? this.nowMs : this.playheadMs, this.isActivelyDragging = !0;
  }
  handlePointerMove(t) {
    if (t.pointerType === "mouse" && t.buttons === 0 && this.gestureMode !== "none") {
      this.handlePointerCancel(t);
      return;
    }
    if (this.activePointers.has(t.pointerId) && this.activePointers.set(t.pointerId, { x: t.clientX, y: t.clientY }), this.gestureMode === "pinch") {
      if (this.activePointers.size >= 2 && this.pinchStartDist >= 12) {
        const n = Array.from(this.activePointers.values()), o = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), l = this.pinchStartDist / Math.max(12, o), p = Math.max(
          Y,
          Math.min(st, this.pinchStartSpan * l)
        );
        this.emit("zoom-change", { targetSpanMs: p, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && t.pointerId === this.dragPointerId) {
      const n = t.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const o = Math.pow(2, -n / 90), l = Math.max(
        Y,
        Math.min(st, this.doubleTapStartSpan * o)
      );
      this.emit("zoom-change", { targetSpanMs: l, anchorRatio: 0.5 });
      return;
    }
    if (this.gestureMode !== "scrub" || t.pointerId !== this.dragPointerId || !this.lanesEl)
      return;
    const e = t.clientX - this.dragStartX;
    if (Math.abs(e) > 4 && (this.didMove = !0), !this.didMove) return;
    const i = Math.max(100, this.lanesEl.clientWidth), a = this.viewEnd - this.viewStart, s = -(e / i) * a, r = Math.min(
      this.nowMs,
      Math.max(0, this.dragStartTime + s)
    );
    this.emit("scrub-move", {
      playheadMs: Math.round(r),
      panDeltaMs: s
    });
  }
  handlePointerUp(t) {
    if (this.releaseCaptureSafe(t.pointerId), this.activePointers.delete(t.pointerId), this.gestureMode === "pinch") {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && t.pointerId === this.dragPointerId) {
      const o = this.didMove;
      if (this.lastTapTime = 0, this.resetGestureState(), !o) {
        const l = this.viewEnd - this.viewStart, p = Math.max(Y, l * 0.5);
        this.emit("zoom-change", { targetSpanMs: p, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode !== "scrub" || t.pointerId !== this.dragPointerId) {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    const e = this.didMove, i = this.dragStartEventId, a = this.dragStartCameraId;
    if (this.resetGestureState(), e) {
      this.lastTapTime = 0, this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }
    if (this.lastTapTime = Date.now(), this.lastTapX = t.clientX, this.lastTapY = t.clientY, i) {
      const o = this.eventLookup.get(i);
      if (o) {
        this.emit("select-event", { event: o });
        return;
      }
    }
    if (!this.lanesEl) return;
    const s = this.lanesEl.getBoundingClientRect(), r = Math.max(0, Math.min(1, (t.clientX - s.left) / s.width)), n = Math.min(
      this.nowMs,
      Math.max(0, Oe(r, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: n, cameraId: a });
  }
  handlePointerCancel(t) {
    this.releaseCaptureSafe(t.pointerId), this.activePointers.delete(t.pointerId);
    const e = this.gestureMode === "scrub" && t.pointerId === this.dragPointerId && this.didMove;
    (this.activePointers.size === 0 || t.pointerId === this.dragPointerId) && this.resetGestureState(), e && this.emit("scrub-end", { playheadMs: this.playheadMs });
  }
  handleLostPointerCapture(t) {
    t.target === t.currentTarget && this.handlePointerCancel(t);
  }
  handleEventHover(t, e) {
    "ontouchstart" in window && e !== null || this.isActivelyDragging && e !== null || (this.hoveredEvent = e, this.hoverThumbFailed = !1, this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, t.clientX - 115)), this.hoverY = Math.max(12, t.clientY - 190));
  }
  handleDateOrTimeChange() {
    const t = this.renderRoot.querySelector("#upt-jump-date"), e = this.renderRoot.querySelector("#upt-jump-time"), i = Ne(
      (t == null ? void 0 : t.value) ?? "",
      (e == null ? void 0 : e.value) ?? "12:00"
    );
    i !== null && this.emit("jump-to-time", { timeMs: Math.min(this.nowMs, i) });
  }
  shiftFocus(t) {
    const e = this.isLive ? this.nowMs : this.playheadMs, i = Math.min(this.nowMs, Math.max(0, e + t));
    this.emit("jump-to-time", { timeMs: i });
  }
  handleToggleCollapse() {
    this.collapsed || (this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.hoveredEvent = null), this.emit("toggle-collapse");
  }
  render() {
    const t = this.getDisplayedCameras(), e = Le(this.viewStart, this.viewEnd, this.canvasWidth), i = Dt(this.events, this.activeFilters), a = ie(this.nowMs, this.viewStart, this.viewEnd), s = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const c of i)
      this.eventLookup.set(c.id, c);
    const r = !this.compact && this.collapsed, n = this.compact ? 44 : t.length > 1 ? Math.max(54, Math.floor(this.heightPx / t.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), o = Math.max(0, Math.min(100, a * 100)), l = He(s), p = Ve(s);
    return h`
      <div
        class="scrubber-section ${r ? "collapsed" : ""} ${this.compact ? "compact" : ""}"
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
                      <path d=${w.zoomOut}></path>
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
                      <path d=${w.zoomIn}></path>
                    </svg>
                  </button>
                ` : r ? h`
                    <button
                      type="button"
                      class="header-pill-btn"
                      aria-expanded="false"
                      aria-label="Expand timeline scrub bar"
                      @click=${this.handleToggleCollapse}
                    >
                      <span>Timeline</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${w.chevronDown}></path>
                      </svg>
                    </button>
                  ` : h`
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
                        <path d=${w.chevronDown}></path>
                      </svg>
                    </button>
                  `}
          </div>

          ${r ? h`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${kt(s)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${Xt(s, this.nowMs)}
                </button>
              ` : h`
                <div class="timestamp-pill" title=${kt(s)}>
                  ${Xt(s, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${this.isLive ? m : h`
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
            ${!this.compact && !r ? h`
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
                      <path d=${w.calendarClock}></path>
                    </svg>
                  </button>
                ` : m}
            ${this.compact ? m : h`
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
                        d=${r ? w.chevronDown : w.chevronUp}
                      ></path>
                    </svg>
                  </button>
                `}
          </div>
        </div>

        ${!this.compact && !r && this.zoomMenuOpen ? h`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${w.zoomOut}></path>
                    </svg>
                  </button>
                  ${zt.map(
      (c) => h`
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
                      <path d=${w.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : m}

        ${!this.compact && !r && this.jumpSheetOpen ? h`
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
                    .value=${p}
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
                      <path d=${w.chevronLeft}></path>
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
                      <path d=${w.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : m}

        ${r ? m : h`
              <div class="timeline-well">
                <div class="axis-row">
                  ${e.map(
      (c) => h`
                      <div
                        class="tick ${c.major ? "major" : ""}"
                        style="left: ${(c.ratio * 100).toFixed(4)}%"
                      >
                        ${c.label ? h`<span class="tick-label">${c.label}</span>` : m}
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
                  ${t.map((c) => {
      const u = i.filter(
        (d) => d.camera_id === c.camera_id || d.entity_id === c.entity_id
      ), v = Te(
        u,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), x = t.length > 1, M = v.length > 4;
      return h`
                      <div
                        class="lane ${x ? "has-badge" : ""} ${c.camera_id === this.activeCameraId && t.length > 1 ? "focused" : ""}"
                        data-camera-id=${c.camera_id}
                        style="min-height: ${n}px"
                      >
                        ${x ? h`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${c.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${c.name}</span>
                              </div>
                            ` : m}

                        ${this.dataMode === "enhanced" && c.is_recording ? h`<div
                              class="recording-bar"
                              style="width: ${o.toFixed(2)}%"
                            ></div>` : m}

                        <div class="track-stack">
                          ${v.map((d) => {
        const $ = E[d.type] ?? E.motion, A = d.hasIcons ? M ? 14 : 16 : M ? 5 : 7;
        return h`
                              <div
                                class="detection-track"
                                style="height: ${A}px"
                                data-track-type=${d.type}
                              >
                                ${d.segments.map((P) => {
          const ht = P.event.id === this.activeEventId;
          return h`
                                    <div
                                      class="event-bar ${ht ? "active" : ""}"
                                      data-event-id=${P.event.id}
                                      style="left: ${P.leftPct.toFixed(
            3
          )}%; width: max(3px, ${P.widthPct.toFixed(
            3
          )}%); background: ${$.color}; --bar-color: ${$.color};"
                                      @mousemove=${(gt) => this.handleEventHover(gt, P.event)}
                                      @mouseleave=${(gt) => this.handleEventHover(gt, null)}
                                    >
                                      ${P.showIcon ? h`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${$.iconPath}></path>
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

                  ${o < 100 ? h`<div
                        class="future-shade"
                        style="left: ${o.toFixed(3)}%"
                      ></div>` : m}

                  ${a >= 0 && a <= 1 ? h`<div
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
  renderHoverTooltip(t) {
    const e = Q(t);
    return h`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${t.thumbnail_url && !this.hoverThumbFailed ? h`
              <img
                src=${t.thumbnail_url}
                alt="Event preview"
                @error=${() => {
      this.hoverThumbFailed = !0;
    }}
              />
            ` : m}
        <div class="tooltip-body">
          <strong>${kt(t.start)}</strong>
          <span>Duration: ${St(t.end - t.start)}</span>
          <div class="tooltip-badges">
            ${e.map((i) => {
      const a = E[i] ?? E.motion;
      return h`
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
_.styles = K`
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
C([
  f({ attribute: !1 })
], _.prototype, "cameras", 2);
C([
  f({ type: String })
], _.prototype, "activeCameraId", 2);
C([
  f({ type: String })
], _.prototype, "mode", 2);
C([
  f({ attribute: !1 })
], _.prototype, "events", 2);
C([
  f({ attribute: !1 })
], _.prototype, "activeFilters", 2);
C([
  f({ type: String })
], _.prototype, "activeEventId", 2);
C([
  f({ type: Number })
], _.prototype, "viewStart", 2);
C([
  f({ type: Number })
], _.prototype, "viewEnd", 2);
C([
  f({ type: Number })
], _.prototype, "playheadMs", 2);
C([
  f({ type: Number })
], _.prototype, "nowMs", 2);
C([
  f({ type: Boolean })
], _.prototype, "isLive", 2);
C([
  f({ type: String })
], _.prototype, "activeZoom", 2);
C([
  f({ type: Number })
], _.prototype, "heightPx", 2);
C([
  f({ type: String })
], _.prototype, "dataMode", 2);
C([
  f({ type: Boolean })
], _.prototype, "collapsed", 2);
C([
  f({ type: Boolean })
], _.prototype, "compact", 2);
C([
  g()
], _.prototype, "hoveredEvent", 2);
C([
  g()
], _.prototype, "hoverX", 2);
C([
  g()
], _.prototype, "hoverY", 2);
C([
  g()
], _.prototype, "hoverThumbFailed", 2);
C([
  g()
], _.prototype, "canvasWidth", 2);
C([
  g()
], _.prototype, "zoomMenuOpen", 2);
C([
  g()
], _.prototype, "jumpSheetOpen", 2);
C([
  g()
], _.prototype, "isActivelyDragging", 2);
C([
  dt(".lanes-area")
], _.prototype, "lanesEl", 2);
_ = C([
  J("upt-timeline-canvas")
], _);
var Ye = Object.defineProperty, Xe = Object.getOwnPropertyDescriptor, y = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? Xe(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && Ye(e, i, s), s;
};
const Mt = 1, _t = 5, We = 2.5, Ge = 3500, qe = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%230a0c10'/%3E%3C/svg%3E";
let b = class extends D {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.previewThumbnailUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.dataMode = "enhanced", this.activeChannel = 0, this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.nowMs = Date.now(), this.activeZoom = "1h", this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.isFullscreen = !1, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.zoomScale = 1, this.panX = 0, this.panY = 0, this.isPanningVideo = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.videoPointers = /* @__PURE__ */ new Map(), this.videoPinchStartDist = 0, this.videoPinchStartScale = 1, this.videoPinchStartPanX = 0, this.videoPinchStartPanY = 0, this.videoPinchStartMidX = 0, this.videoPinchStartMidY = 0, this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoPanStartX = 0, this.videoPanStartY = 0, this.videoPanOriginX = 0, this.videoPanOriginY = 0, this.videoDidMove = !1, this.lastVideoTapTime = 0, this.lastVideoTapX = 0, this.lastVideoTapY = 0, this.fsHudHovered = !1, this.boundFullscreenChange = () => {
      const t = this.isNativeFullscreenOnRoot;
      if (this.isFullscreen = t, t)
        this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls();
      else {
        if (this.nativeFsRequestedAt > 0 && Date.now() - this.nativeFsRequestedAt < 400) {
          this.nativeFsRequestedAt = 0, this.enterPseudoFullscreen();
          return;
        }
        this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.clearFsHideTimer();
      }
    }, this.boundKeyDown = (t) => {
      const e = t.target;
      if (e && (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT")) {
        t.key === "Escape" && (this.cameraMenuOpen || this.speedMenuOpen) && (this.cameraMenuOpen = !1, this.speedMenuOpen = !1);
        return;
      }
      if (t.key === "Escape") {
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
        switch (t.key) {
          case " ":
            t.preventDefault(), this.emitTogglePlayPause(), this.revealFsControls();
            break;
          case "ArrowLeft":
            t.preventDefault(), t.shiftKey ? this.emit("step-event", { direction: "prev" }) : this.emit("skip-seconds", { deltaSeconds: -10 }), this.revealFsControls();
            break;
          case "ArrowRight":
            t.preventDefault(), t.shiftKey ? this.isLive || this.emit("step-event", { direction: "next" }) : this.isLive || this.emit("skip-seconds", { deltaSeconds: 10 }), this.revealFsControls();
            break;
          case "t":
          case "T":
            t.preventDefault(), this.toggleFsTimeline();
            break;
          case "m":
          case "M":
            t.preventDefault(), this.toggleMute(), this.revealFsControls();
            break;
          case "f":
          case "F":
            t.preventDefault(), this.toggleFullscreen();
            break;
          case "+":
          case "=":
            t.preventDefault(), this.stepZoom(0.5), this.revealFsControls();
            break;
          case "-":
            t.preventDefault(), this.stepZoom(-0.5), this.revealFsControls();
            break;
          case "0":
            t.preventDefault(), this.resetZoom(), this.revealFsControls();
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
  updated(t) {
    var e;
    if (t.has("playbackUrl") && (!this.isLive && this.playbackUrl ? (this.videoBuffering = !0, this.hasVideoFrame = !1, this.videoEl && this.syncVideoOffsetAndPlay()) : (this.videoBuffering = !1, this.hasVideoFrame = !1)), t.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.videoEl && this.videoEl.pause()), t.has("camera")) {
      const i = t.get("camera");
      i != null && i.camera_id && i.camera_id !== ((e = this.camera) == null ? void 0 : e.camera_id) && this.resetZoom();
    }
    t.has("playing") && !this.isLive && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
  }
  emit(t, e) {
    this.dispatchEvent(
      new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 })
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
    const t = this.videoEl;
    if (!t) return;
    t.playbackRate = O[this.speedIndex], t.muted = this.muted;
    const e = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1e3), i = () => {
      Number.isFinite(t.duration) && e > 0.25 && e < t.duration && (t.currentTime = e), this.playing && t.play().catch(() => {
      });
    };
    t.readyState >= 1 ? i() : t.addEventListener("loadedmetadata", i, { once: !0 });
  }
  handleTimeUpdate() {
    const t = this.videoEl;
    if (!t || this.isLive || !this.chunkStartMs) return;
    const e = this.chunkStartMs + t.currentTime * 1e3;
    this.emit("playback-progress", { playheadMs: Math.round(e) });
  }
  handleEnded() {
    this.isLive || this.emit("chunk-ended", { chunkEndMs: this.chunkEndMs });
  }
  setSpeedIndex(t) {
    const e = Math.max(
      0,
      Math.min(O.length - 1, Math.round(t))
    );
    this.speedIndex = e, this.videoEl && (this.videoEl.playbackRate = O[this.speedIndex]);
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
    const t = this.rootEl;
    if (t) {
      if (this.pseudoFullscreen) {
        this.exitPseudoFullscreen();
        return;
      }
      if (this.isNativeFullscreenOnRoot || document.fullscreenElement) {
        document.exitFullscreen().catch(() => {
        });
        return;
      }
      if (document.fullscreenEnabled !== !1 && typeof t.requestFullscreen == "function") {
        this.nativeFsRequestedAt = Date.now();
        let e = !1;
        const i = window.setTimeout(() => {
          !e && !this.isNativeFullscreenOnRoot && (e = !0, this.enterPseudoFullscreen());
        }, 300);
        t.requestFullscreen().then(() => {
          window.clearTimeout(i), !e && (e = !0, this.isNativeFullscreenOnRoot ? (this.isFullscreen = !0, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls()) : this.enterPseudoFullscreen());
        }).catch(() => {
          window.clearTimeout(i), !e && (e = !0, this.enterPseudoFullscreen());
        });
      } else
        this.enterPseudoFullscreen();
    }
  }
  // ---- Digital Zoom & Pan ----
  clampPan(t, e, i) {
    const a = this.viewportEl;
    if (!a || i <= 1) return { x: 0, y: 0 };
    const s = Math.max(0, (i - 1) * a.clientWidth / 2), r = Math.max(0, (i - 1) * a.clientHeight / 2);
    return {
      x: Math.max(-s, Math.min(s, t)),
      y: Math.max(-r, Math.min(r, e))
    };
  }
  setZoomAtPoint(t, e, i) {
    const a = Math.max(
      Mt,
      Math.min(_t, Math.round(t * 100) / 100)
    );
    if (a <= 1.02) {
      this.zoomScale = 1, this.panX = 0, this.panY = 0;
      return;
    }
    const s = this.viewportEl, r = this.zoomScale || 1, n = a / r;
    let o = this.panX * n, l = this.panY * n;
    if (s && e !== void 0 && i !== void 0) {
      const c = s.getBoundingClientRect(), u = e - (c.left + c.width / 2), v = i - (c.top + c.height / 2);
      o = u - (u - this.panX) * n, l = v - (v - this.panY) * n;
    }
    const p = this.clampPan(o, l, a);
    this.zoomScale = a, this.panX = p.x, this.panY = p.y;
  }
  stepZoom(t) {
    const e = Math.round((this.zoomScale + t) * 2) / 2;
    this.setZoomAtPoint(e);
  }
  resetZoom() {
    this.zoomScale = 1, this.panX = 0, this.panY = 0;
  }
  resetVideoGestureState() {
    this.videoPointers.clear(), this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoDidMove = !1, this.isPanningVideo = !1;
  }
  releaseVideoCaptureSafe(t) {
    var e;
    try {
      (e = this.viewportEl) != null && e.hasPointerCapture(t) && this.viewportEl.releasePointerCapture(t);
    } catch {
    }
  }
  handleViewportPointerDown(t) {
    var e, i;
    if (!(this.showLiveGrid && this.isLive && this.cameras.length > 1) && !(t.pointerType === "mouse" && t.button !== 0)) {
      if (t.pointerType === "mouse" && this.videoPointers.clear(), this.videoPointers.set(t.pointerId, { x: t.clientX, y: t.clientY }), this.videoPointers.size >= 2) {
        const a = Array.from(this.videoPointers.values());
        this.videoPinchStartDist = Math.max(
          12,
          Math.hypot(a[1].x - a[0].x, a[1].y - a[0].y)
        ), this.videoPinchStartScale = this.zoomScale, this.videoPinchStartPanX = this.panX, this.videoPinchStartPanY = this.panY, this.videoPinchStartMidX = (a[0].x + a[1].x) / 2, this.videoPinchStartMidY = (a[0].y + a[1].y) / 2, this.videoGestureMode = "pinch", this.videoPanPointerId = null, this.videoDidMove = !0, this.isPanningVideo = !0, this.lastVideoTapTime = 0, this.singleTapTimer && window.clearTimeout(this.singleTapTimer);
        try {
          (e = this.viewportEl) == null || e.setPointerCapture(t.pointerId);
        } catch {
        }
        return;
      }
      if (this.videoGestureMode = "pan", this.videoPanPointerId = t.pointerId, this.videoPanStartX = t.clientX, this.videoPanStartY = t.clientY, this.videoPanOriginX = this.panX, this.videoPanOriginY = this.panY, this.videoDidMove = !1, this.zoomScale > 1.02)
        try {
          (i = this.viewportEl) == null || i.setPointerCapture(t.pointerId);
        } catch {
        }
    }
  }
  handleViewportPointerMove(t) {
    var a;
    if (this.fullscreenActive && t.pointerType === "mouse" && this.revealFsControls(), t.pointerType === "mouse" && t.buttons === 0 && this.videoGestureMode !== "none") {
      this.handleViewportPointerCancel(t);
      return;
    }
    if (this.videoPointers.has(t.pointerId) && this.videoPointers.set(t.pointerId, { x: t.clientX, y: t.clientY }), this.videoGestureMode === "pinch" && this.videoPointers.size >= 2) {
      const s = Array.from(this.videoPointers.values()), r = Math.max(
        12,
        Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y)
      ), n = (s[0].x + s[1].x) / 2, o = (s[0].y + s[1].y) / 2, l = Math.max(
        Mt,
        Math.min(
          _t,
          this.videoPinchStartScale * (r / this.videoPinchStartDist)
        )
      );
      if (l <= 1.02) {
        this.zoomScale = 1, this.panX = 0, this.panY = 0;
        return;
      }
      const p = this.viewportEl;
      if (p) {
        const c = p.getBoundingClientRect(), u = this.videoPinchStartMidX - (c.left + c.width / 2), v = this.videoPinchStartMidY - (c.top + c.height / 2), x = l / this.videoPinchStartScale, M = u - (u - this.videoPinchStartPanX) * x + (n - this.videoPinchStartMidX), d = v - (v - this.videoPinchStartPanY) * x + (o - this.videoPinchStartMidY), $ = this.clampPan(M, d, l);
        this.zoomScale = Math.round(l * 100) / 100, this.panX = $.x, this.panY = $.y;
      }
      return;
    }
    if (this.videoGestureMode !== "pan" || t.pointerId !== this.videoPanPointerId || this.zoomScale <= 1)
      return;
    const e = t.clientX - this.videoPanStartX, i = t.clientY - this.videoPanStartY;
    if (!this.videoDidMove && Math.hypot(e, i) > 5) {
      this.videoDidMove = !0, this.isPanningVideo = !0;
      try {
        (a = this.viewportEl) == null || a.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    if (this.videoDidMove) {
      const s = this.clampPan(
        this.videoPanOriginX + e,
        this.videoPanOriginY + i,
        this.zoomScale
      );
      this.panX = s.x, this.panY = s.y;
    }
  }
  handleViewportPointerUp(t) {
    if (this.releaseVideoCaptureSafe(t.pointerId), this.videoPointers.delete(t.pointerId), this.videoGestureMode === "pinch") {
      this.videoPointers.size === 0 && this.resetVideoGestureState();
      return;
    }
    if (this.videoGestureMode !== "pan" || t.pointerId !== this.videoPanPointerId) {
      this.videoPointers.size === 0 && this.resetVideoGestureState();
      return;
    }
    const e = this.videoDidMove;
    if (this.resetVideoGestureState(), e) return;
    const i = Date.now();
    if (i - this.lastVideoTapTime < 280 && Math.hypot(t.clientX - this.lastVideoTapX, t.clientY - this.lastVideoTapY) < 40) {
      this.singleTapTimer && (window.clearTimeout(this.singleTapTimer), this.singleTapTimer = void 0), this.lastVideoTapTime = 0, this.zoomScale > 1.05 ? this.resetZoom() : this.setZoomAtPoint(We, t.clientX, t.clientY), this.fullscreenActive && this.revealFsControls();
      return;
    }
    this.lastVideoTapTime = i, this.lastVideoTapX = t.clientX, this.lastVideoTapY = t.clientY, this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.singleTapTimer = window.setTimeout(() => {
      this.singleTapTimer = void 0, this.fullscreenActive ? (this.fsControlsVisible = !this.fsControlsVisible, this.fsControlsVisible ? this.scheduleFsHide() : this.clearFsHideTimer()) : this.isLive || this.emitTogglePlayPause();
    }, 240);
  }
  handleViewportPointerCancel(t) {
    this.releaseVideoCaptureSafe(t.pointerId), this.videoPointers.delete(t.pointerId), (this.videoPointers.size === 0 || t.pointerId === this.videoPanPointerId) && this.resetVideoGestureState();
  }
  handleViewportLostPointerCapture(t) {
    t.target === t.currentTarget && this.handleViewportPointerCancel(t);
  }
  emitReturnToLive() {
    this.emit("return-to-live");
  }
  emitTogglePlayPause() {
    this.emit("toggle-play-pause");
  }
  emitSelectCamera(t) {
    this.cameraMenuOpen = !1, this.emit("select-camera", { cameraId: t });
  }
  renderHaStream(t) {
    var r, n, o;
    const e = (t == null ? void 0 : t.entity_id) ?? "", i = e ? (n = (r = this.hass) == null ? void 0 : r.states) == null ? void 0 : n[e] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && i)
      return h`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${i}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const s = ((o = i == null ? void 0 : i.attributes) == null ? void 0 : o.entity_picture) ?? "";
    return h`
      <div class="mock-live-stage">
        ${s ? h`<img src=${s} alt=${(t == null ? void 0 : t.name) ?? "Camera"} draggable="false" />` : m}
        ${s ? m : h`
              <div class="cam-label">${(t == null ? void 0 : t.name) ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${t ? `${t.model || "UniFi Protect"} • ${t.is_connected ? "Live Stream Ready" : "Camera Offline"}` : "Configure a camera entity in card settings"}
              </div>
            `}
      </div>
    `;
  }
  renderZoomControls() {
    if (this.showLiveGrid && this.isLive && this.cameras.length > 1)
      return m;
    if (this.zoomScale <= 1.02)
      return h`
        <div class="zoom-controls">
          <button
            type="button"
            class="zoom-trigger-btn"
            aria-label="Zoom in video"
            title="Zoom in (or double-tap / pinch)"
            @click=${() => this.setZoomAtPoint(2)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${w.magnifyPlus}></path>
            </svg>
          </button>
        </div>
      `;
    const t = `${Number(this.zoomScale.toFixed(1))}x`;
    return h`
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
              <path d=${w.zoomOut}></path>
            </svg>
          </button>
          <button
            type="button"
            class="zoom-pill-label"
            aria-label="Reset video zoom to 1x"
            title="Reset zoom to 1x"
            @click=${this.resetZoom}
          >
            ${t}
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
              <path d=${w.zoomIn}></path>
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
              <path d=${w.close}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
  render() {
    const t = this.camera, e = this.isLive && this.showLiveGrid && this.cameras.length > 1, i = O[this.speedIndex], a = (t == null ? void 0 : t.name) || this.cardTitle || "UniFi Protect", s = this.cameras.length > 1, r = this.fullscreenActive, n = this.zoomScale > 1.02;
    return h`
      <div
        class="player-root ${r ? "is-fullscreen" : ""} ${this.pseudoFullscreen ? "pseudo-fullscreen" : ""} ${r && !this.fsControlsVisible ? "hud-hidden" : ""}"
      >
        ${this.cameraMenuOpen || this.speedMenuOpen ? h`<div
              class="popover-backdrop"
              @click=${() => {
      this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.scheduleFsHide();
    }}
            ></div>` : m}

        <div class="top-overlay">
          <div class="cam-selector-wrap">
            ${s ? h`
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
                      class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${w.chevronDown}></path>
                    </svg>
                  </button>
                  ${this.cameraMenuOpen ? h`
                        <div class="camera-popover" role="listbox">
                          ${this.cameras.map(
      (o) => h`
                              <button
                                type="button"
                                role="option"
                                aria-selected=${String(
        o.camera_id === (t == null ? void 0 : t.camera_id)
      )}
                                class="camera-option ${o.camera_id === (t == null ? void 0 : t.camera_id) ? "active" : ""}"
                                @click=${() => this.emitSelectCamera(o.camera_id)}
                              >
                                <span class="camera-option-left">
                                  <span
                                    class="cam-status-dot ${o.is_connected ? "" : "offline"}"
                                  ></span>
                                  <span class="camera-option-name"
                                    >${o.name}</span
                                  >
                                </span>
                              </button>
                            `
    )}
                        </div>
                      ` : m}
                ` : h`
                  <div class="glass-pill">
                    <span
                      class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
                    ></span>
                    <span class="cam-name-text">${a}</span>
                  </div>
                `}
          </div>

          <div class="action-cluster">
            ${this.isLive ? m : h`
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
            ${!this.isLive && this.speedMenuOpen ? h`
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
                        style="width: ${(this.speedIndex / (O.length - 1) * 100).toFixed(2)}%"
                      ></div>
                      ${O.map(
      (o, l) => h`
                          <span
                            class="speed-notch-dot ${l <= this.speedIndex ? "passed" : ""} ${l === this.speedIndex ? "selected" : ""}"
                            style="left: ${(l / (O.length - 1) * 100).toFixed(2)}%"
                          ></span>
                        `
    )}
                      <input
                        class="speed-range"
                        type="range"
                        min="0"
                        max=${String(O.length - 1)}
                        step="1"
                        .value=${String(this.speedIndex)}
                        aria-label="Playback speed"
                        aria-valuetext="${i}x"
                        @input=${(o) => this.setSpeedIndex(
      Number(o.target.value)
    )}
                      />
                    </div>
                  </div>
                ` : m}
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced" ? h`
                  <a
                    class="icon-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                    aria-label="Download clip"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${w.download}></path>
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
                  d=${this.muted ? w.volumeOff : w.volumeHigh}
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
                  d=${r ? w.fullscreenExit : w.fullscreen}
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
          @lostpointercapture=${this.handleViewportLostPointerCapture}
        >
          <div
            class="media-zoom-stage ${this.isPanningVideo ? "interacting" : ""}"
            style="transform: translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(
      1
    )}px, 0) scale(${this.zoomScale});"
          >
            ${e ? h`
                  <div class="live-grid">
                    ${this.cameras.map(
      (o) => h`
                        <div
                          class="grid-tile ${o.camera_id === (t == null ? void 0 : t.camera_id) ? "active" : ""}"
                          @click=${() => this.emitSelectCamera(o.camera_id)}
                        >
                          ${this.renderHaStream(o)}
                          <span class="grid-tile-label">${o.name}</span>
                        </div>
                      `
    )}
                  </div>
                ` : this.isLive ? this.renderHaStream(t) : h`
                    <video
                      .src=${this.playbackUrl ?? ""}
                      poster=${qe}
                      ?muted=${this.muted}
                      playsinline
                      preload="auto"
                      @loadstart=${() => {
      this.playbackUrl && (this.videoBuffering = !0);
    }}
                      @waiting=${() => {
      this.playbackUrl && (this.videoBuffering = !0);
    }}
                      @loadeddata=${() => {
      this.hasVideoFrame = !0, this.videoBuffering = !1;
    }}
                      @canplay=${() => {
      this.hasVideoFrame = !0, this.videoBuffering = !1;
    }}
                      @playing=${() => {
      this.hasVideoFrame = !0, this.videoBuffering = !1;
    }}
                      @timeupdate=${this.handleTimeUpdate}
                      @ended=${this.handleEnded}
                      @error=${() => {
      this.videoBuffering = !1, this.emit("video-error");
    }}
                    ></video>
                  `}
          </div>
        </div>

        ${!this.isLive && !this.footageGap && (this.loadingChunk || this.videoBuffering) ? h`
              <div
                class="loading-overlay ${this.hasVideoFrame ? "" : "opaque"}"
                role="status"
                aria-live="polite"
              >
                ${!this.hasVideoFrame && this.previewThumbnailUrl ? h`<img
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
        ${!this.isLive && !this.loadingChunk && this.footageGap ? h`
              <div class="status-banner">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${w.alertCircle}></path>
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

        ${r ? h`
              <div
                class="fs-hud"
                @pointerenter=${() => {
      this.fsHudHovered = !0, this.clearFsHideTimer();
    }}
                @pointerleave=${() => {
      this.fsHudHovered = !1, this.scheduleFsHide();
    }}
              >
                ${this.fsTimelineOpen ? h`
                      <div class="fs-timeline-wrap">
                        <upt-timeline-canvas
                          .compact=${!0}
                          .cameras=${this.cameras}
                          .activeCameraId=${this.activeCameraId || (t == null ? void 0 : t.camera_id) || ""}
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
                  ${this.isLive ? h`
                        <div class="status-pill is-live">
                          <span class="status-dot"></span>
                          <span>LIVE</span>
                        </div>
                      ` : h`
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
                        <path d=${w.skipPrevious}></path>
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
                        <path d=${w.rewind10}></path>
                      </svg>
                    </button>

                    <button
                      type="button"
                      class="fs-btn primary ${this.isLive ? "is-live" : ""}"
                      @click=${this.emitTogglePlayPause}
                      title=${this.isLive ? "Tap to instant-replay -10s (Space)" : this.playing ? "Pause (Space)" : "Play (Space)"}
                      aria-label=${this.isLive ? "Live streaming, tap to replay 10 seconds" : this.playing ? "Pause" : "Play"}
                    >
                      ${this.isLive ? h`
                            <span class="status-dot"></span>
                            <span>LIVE</span>
                          ` : h`
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                d=${this.playing ? w.pause : w.play}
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
                        <path d=${w.forward10}></path>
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
                        <path d=${w.skipNext}></path>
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
                        <path d=${w.timeline}></path>
                      </svg>
                    </button>
                  </div>

                  ${this.renderZoomControls()}
                </div>
              </div>
            ` : h`
              <div class="bottom-badge-row">
                ${this.isLive ? h`
                      <div class="status-pill is-live">
                        <span class="status-dot"></span>
                        <span>LIVE</span>
                      </div>
                    ` : h`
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
  f({ type: String })
], b.prototype, "previewThumbnailUrl", 2);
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
  g()
], b.prototype, "videoBuffering", 2);
y([
  g()
], b.prototype, "hasVideoFrame", 2);
y([
  dt("video")
], b.prototype, "videoEl", 2);
y([
  dt(".player-root")
], b.prototype, "rootEl", 2);
y([
  dt(".media-viewport")
], b.prototype, "viewportEl", 2);
b = y([
  J("upt-video-player")
], b);
function Ke(t, e = "") {
  const i = `${t} ${e}`.toLowerCase();
  return i.includes("doorbell") || i.includes("ring") ? "ring" : i.includes("license_plate") || i.includes("vehicle_plate") ? "license_plate" : i.includes("face") ? "face" : i.includes("package") ? "package" : i.includes("person") || i.includes("human") ? "person" : i.includes("vehicle") || i.includes("car") ? "vehicle" : i.includes("animal") || i.includes("pet") ? "animal" : i.includes("audio") || i.includes("speak") || i.includes("bark") || i.includes("cry") || i.includes("alarm") ? "audio" : i.includes("motion") ? "motion" : null;
}
function Je(t) {
  if (typeof t == "number" && Number.isFinite(t))
    return t < 1e11 ? Math.round(t * 1e3) : Math.round(t);
  if (typeof t == "string") {
    const e = Date.parse(t);
    return Number.isNaN(e) ? null : e;
  }
  return null;
}
class Qe {
  constructor(e) {
    this.hass = e, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(e) {
    var n, o;
    let i = [];
    try {
      i = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      i = [];
    }
    const a = new Map(i.map((l) => [l.entity_id, l])), s = e.length > 0 ? e : Object.keys(this.hass.states).filter((l) => l.startsWith("camera.")), r = [];
    this.sensorMap.clear();
    for (const l of s) {
      const p = this.hass.states[l], c = a.get(l), u = (c == null ? void 0 : c.device_id) ?? null, v = String(
        ((n = p == null ? void 0 : p.attributes) == null ? void 0 : n.friendly_name) ?? (c == null ? void 0 : c.name) ?? (c == null ? void 0 : c.original_name) ?? l
      ), x = [], M = [];
      for (const d of i) {
        if (u && d.device_id !== u) continue;
        if (!u) {
          const P = l.replace(/^camera\./, "").split("_")[0];
          if (!d.entity_id.includes(P)) continue;
        }
        if (!d.entity_id.startsWith("binary_sensor.") && !d.entity_id.startsWith("event."))
          continue;
        const $ = ((o = this.hass.states[d.entity_id]) == null ? void 0 : o.attributes) ?? {}, A = Ke(
          d.entity_id,
          String($.friendly_name ?? d.original_name ?? "")
        );
        A && (x.push({ entityId: d.entity_id, type: A }), M.includes(A) || M.push(A));
      }
      this.sensorMap.set(l, x), r.push({
        camera_id: l,
        entity_id: l,
        entity_ids: [l],
        name: v,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (p == null ? void 0 : p.state) !== "unavailable",
        is_recording: (p == null ? void 0 : p.state) === "recording",
        smart_detect_types: M.length > 0 ? M : ["motion", "person"],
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
  async getEvents(e, i, a, s) {
    var p;
    const r = /* @__PURE__ */ new Map();
    for (const c of e)
      for (const u of this.sensorMap.get(c) ?? [])
        (!s || s.length === 0 || s.includes(u.type)) && r.set(u.entityId, { cameraId: c, type: u.type });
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
    for (const [c, u] of Object.entries(o)) {
      const v = r.get(c);
      if (!v || !Array.isArray(u)) continue;
      let x = null;
      for (let M = 0; M < u.length; M++) {
        const d = u[M], $ = Je(d.lc ?? d.lu ?? ((p = d.a) == null ? void 0 : p.last_triggered));
        if ($ !== null) {
          if (c.startsWith("event.")) {
            d.s && d.s !== "unavailable" && d.s !== "unknown" && l.push({
              id: `${c}_${$}`,
              camera_id: v.cameraId,
              entity_id: v.cameraId,
              type: v.type,
              smart_detect_types: v.type === "motion" ? [] : [v.type],
              start: $,
              end: $ + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          d.s === "on" ? x === null && (x = $) : x !== null && (l.push({
            id: `${c}_${x}`,
            camera_id: v.cameraId,
            entity_id: v.cameraId,
            type: v.type,
            smart_detect_types: v.type === "motion" ? [] : [v.type],
            start: x,
            end: Math.max(x + 5e3, $),
            score: null,
            thumbnail_url: null
          }), x = null);
        }
      }
      x !== null && l.push({
        id: `${c}_${x}`,
        camera_id: v.cameraId,
        entity_id: v.cameraId,
        type: v.type,
        smart_detect_types: v.type === "motion" ? [] : [v.type],
        start: x,
        end: Math.min(a, x + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return l.sort((c, u) => c.start - u.start), l;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const e = [], i = /* @__PURE__ */ new Set(), a = ["media-source://unifiprotect"];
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
            o.can_play ? e.push({
              title: o.title,
              mediaContentId: o.media_content_id,
              startMs: ti(o.title)
            }) : o.can_expand && a.length < 20 && a.push(o.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: e }, e;
  }
  async getVideoUrl(e, i, a, s, r) {
    const n = (r == null ? void 0 : r.start) ?? i;
    let l = (r == null ? void 0 : r.media_content_id) ?? null;
    if (!l) {
      const p = await this._loadProtectMediaClips(), c = e.name.toLowerCase().split(/\s+/).filter(Boolean);
      let u = 1 / 0;
      for (const v of p) {
        const x = v.title.toLowerCase();
        if (!(c.length === 0 || c.some(($) => x.includes($)))) continue;
        const d = v.startMs !== null ? Math.abs(v.startMs - n) : 6e4;
        d < 300 * 1e3 && d < u && (u = d, l = v.mediaContentId);
      }
    }
    if (!l) return null;
    try {
      const p = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: l
      });
      return p != null && p.url ? {
        url: p.url,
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
function ti(t) {
  const e = t.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!e) return null;
  const i = Date.parse(e[0].replace(" ", "T"));
  return Number.isNaN(i) ? null : i;
}
class ei {
  constructor(e) {
    this.hass = e, this.mode = "enhanced", this.status = null;
  }
  get isConnected() {
    var e;
    return !!((e = this.status) != null && e.connected);
  }
  async initialize(e) {
    const i = await this.hass.callWS({
      type: "unifi_protect_timeline/status"
    });
    if (this.status = i, e.length === 0)
      return i.cameras;
    const a = new Set(e), s = i.cameras.filter(
      (r) => r.entity_id && a.has(r.entity_id) || r.entity_ids.some((n) => a.has(n)) || a.has(r.camera_id)
    );
    return s.length === 0 ? i.cameras : s.sort((r, n) => {
      const o = e.findIndex(
        (p) => p === r.entity_id || r.entity_ids.includes(p) || p === r.camera_id
      ), l = e.findIndex(
        (p) => p === n.entity_id || n.entity_ids.includes(p) || p === n.camera_id
      );
      return o - l;
    });
  }
  async getEvents(e, i, a, s) {
    const r = {
      type: "unifi_protect_timeline/events",
      camera_ids: e,
      start: Math.round(i),
      end: Math.round(a)
    };
    return s && s.length > 0 && (r.types = s), (await this.hass.callWS(r)).events ?? [];
  }
  async getVideoUrl(e, i, a, s) {
    return a <= i ? null : await this.hass.callWS({
      type: "unifi_protect_timeline/video_url",
      camera_id: e.camera_id,
      start: Math.round(i),
      end: Math.round(a),
      channel: s
    });
  }
}
async function ii(t, e) {
  const i = new ei(t);
  try {
    const r = await i.initialize(e);
    if (i.isConnected)
      return { source: i, cameras: r };
  } catch {
  }
  const a = new Qe(t), s = await a.initialize(e);
  return { source: a, cameras: s };
}
var si = Object.defineProperty, ai = Object.getOwnPropertyDescriptor, Ot = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? ai(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && si(e, i, s), s;
};
let ot = class extends D {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:unifi-protect-timeline-card"
    };
  }
  setConfig(t) {
    this._config = { ...t };
  }
  getCameraEntities() {
    var e;
    const t = ((e = this.hass) == null ? void 0 : e.states) ?? {};
    return Object.keys(t).filter((i) => i.startsWith("camera.")).sort().map((i) => {
      var a, s;
      return {
        entityId: i,
        name: String(((s = (a = t[i]) == null ? void 0 : a.attributes) == null ? void 0 : s.friendly_name) ?? i)
      };
    });
  }
  updateConfig(t) {
    this._config = { ...this._config, ...t }, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
  toggleMultiCamera(t, e) {
    const i = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    );
    e ? i.add(t) : i.delete(t), this.updateConfig({ cameras: Array.from(i) });
  }
  toggleVisibleFilter(t, e) {
    const i = new Set(
      this._config.visible_filters ?? X
    );
    e ? i.add(t) : i.delete(t), this.updateConfig({
      visible_filters: X.filter((a) => i.has(a))
    });
  }
  render() {
    const t = this.getCameraEntities(), e = this._config.mode ?? "single", i = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    ), a = new Set(
      this._config.visible_filters ?? X
    );
    return h`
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
            .value=${e}
            @change=${(s) => this.updateConfig({
      mode: s.target.value
    })}
          >
            <option value="single">Single-Camera Timeline</option>
            <option value="multi">Multi-Camera Stacked Lanes</option>
          </select>
        </div>

        ${e === "single" ? h`
              <div class="field">
                <label>Primary Camera</label>
                <select
                  .value=${this._config.camera ?? ""}
                  @change=${(s) => this.updateConfig({
      camera: s.target.value
    })}
                >
                  <option value="">Auto-select first camera</option>
                  ${t.map(
      (s) => h`
                      <option value=${s.entityId}>
                        ${s.name} (${s.entityId})
                      </option>
                    `
    )}
                </select>
              </div>
            ` : h`
              <div class="field">
                <label>Cameras (Multi-Lane)</label>
                <div class="checkbox-grid">
                  ${t.map(
      (s) => h`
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
      (s) => h`<option value=${s}>${s}</option>`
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

        ${t.length === 0 ? h`<small>No camera.* entities found in Home Assistant state.</small>` : m}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${X.map(
      (s) => h`
                <label class="check-item">
                  <input
                    type="checkbox"
                    .checked=${a.has(s)}
                    @change=${(r) => this.toggleVisibleFilter(
        s,
        r.target.checked
      )}
                  />
                  <span>${E[s].label}</span>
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
Ot([
  f({ attribute: !1 })
], ot.prototype, "hass", 2);
Ot([
  g()
], ot.prototype, "_config", 2);
ot = Ot([
  J("unifi-protect-timeline-card-editor")
], ot);
const ri = K`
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
`, Ct = 180 * 1e3, ni = 25 * 1e3, oi = 4 * 1e3;
function L(t, e) {
  return e - t <= oi;
}
function Wt(t, e, i = Ct) {
  const a = Math.max(0, Math.round(t));
  if (L(a, e))
    return null;
  const s = Math.min(e, a + Math.max(3e4, i));
  return s <= a ? null : { start: a, end: s };
}
function li(t, e, i) {
  return L(e, i) ? !1 : e - t <= ni;
}
function Gt(t, e, i) {
  var o;
  const a = (i == null ? void 0 : i.high_channel) ?? 0, s = (i == null ? void 0 : i.scrub_channel) ?? a, r = (i == null ? void 0 : i.channels) ?? [], n = ((o = r.find((l) => l.enabled && l.name.toLowerCase().includes("medium"))) == null ? void 0 : o.id) ?? (r.length > 1 ? r[1].id : a);
  switch (e) {
    case "high":
      return a;
    case "medium":
      return n;
    case "low":
      return s;
    case "auto":
    default:
      return t === "scrub" ? s : a;
  }
}
var di = Object.defineProperty, ci = Object.getOwnPropertyDescriptor, S = (t, e, i, a) => {
  for (var s = a > 1 ? void 0 : a ? ci(e, i) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (s = (a ? n(e, i, s) : n(s)) || s);
  return a && s && di(e, i, s), s;
};
let k = class extends D {
  constructor() {
    super(...arguments), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.dataMode = "enhanced", this.cameras = [], this.activeCameraId = "", this.events = [], this.activeFilters = ["all"], this.drawerOpen = !1, this.timelineCollapsed = !1, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.nowMs = Date.now(), this.spanMs = I["1h"], this.viewStart = Date.now() - I["1h"] / 2, this.viewEnd = Date.now() + I["1h"] / 2, this.playheadMs = Date.now(), this.activeZoom = "1h", this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.activeChannel = 0, this.loadingChunk = !1, this.footageGap = !1, this.initializing = !1, this.dataSource = null, this.initializedHassRef = null, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.lastEventFetchKey = "";
  }
  static getConfigElement() {
    return document.createElement("unifi-protect-timeline-card-editor");
  }
  static getStubConfig(t) {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: Object.keys((t == null ? void 0 : t.states) ?? {}).find(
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
  setConfig(t) {
    const e = t.default_zoom ?? "1h", i = I[e] ?? I["1h"], a = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_filmstrip: !0,
      detections_view: "strip",
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      ...t
    }, this.activeZoom = e, this.spanMs = i, this.drawerOpen = t.detections_view ? t.detections_view === "list" : !!t.show_event_drawer, this.timelineCollapsed = !!t.timeline_collapsed, this.nowMs = a, this.playheadMs = a, this.playing = !0, this.syncCenteredWindow(a), this.initializedHassRef = null, this.hass && this.initDataSource();
  }
  getCardSize() {
    let t = this.drawerOpen ? 9 : this.config.show_filmstrip === !1 ? 6 : 8;
    return this.timelineCollapsed && (t -= 2), Math.max(4, t);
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
  updated(t) {
    t.has("hass") && this.hass && this.hass !== this.initializedHassRef && (!this.dataSource || this.initializedHassRef === null) && this.initDataSource();
  }
  syncCenteredWindow(t) {
    const e = Be(t, this.spanMs);
    this.viewStart = e.start, this.viewEnd = e.end;
  }
  getConfiguredEntityIds() {
    const t = [];
    this.config.camera && t.push(this.config.camera);
    for (const e of this.config.cameras ?? [])
      e && !t.includes(e) && t.push(e);
    return t;
  }
  async initDataSource() {
    if (!(!this.hass || this.initializing)) {
      this.initializing = !0, this.initializedHassRef = this.hass;
      try {
        const { source: t, cameras: e } = await ii(
          this.hass,
          this.getConfiguredEntityIds()
        );
        this.dataSource = t, this.dataMode = t.mode, this.cameras = e, e.length > 0 && !e.some((i) => i.camera_id === this.activeCameraId) && (this.activeCameraId = e[0].camera_id), await this.fetchEventsImmediate();
      } finally {
        this.initializing = !1;
      }
    }
  }
  getActiveCamera() {
    return this.cameras.find((t) => t.camera_id === this.activeCameraId) ?? this.cameras[0];
  }
  handleClockTick() {
    const t = Date.now();
    this.nowMs = t, this.isLive && (this.playheadMs = t, this.syncCenteredWindow(t));
  }
  scheduleEventFetch() {
    this.eventFetchTimer && window.clearTimeout(this.eventFetchTimer), this.eventFetchTimer = window.setTimeout(() => {
      this.fetchEventsImmediate();
    }, 220);
  }
  async fetchEventsImmediate() {
    var o;
    if (!this.dataSource || this.cameras.length === 0) return;
    const t = this.config.mode === "multi" ? this.cameras.map((l) => l.camera_id) : [((o = this.getActiveCamera()) == null ? void 0 : o.camera_id) ?? this.cameras[0].camera_id], e = this.viewEnd - this.viewStart, i = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(e * 0.5))
    ), a = Math.max(0, Math.round(this.viewStart - i)), s = Math.round(Math.min(this.nowMs, this.viewEnd + i)), r = `${t.join(",")}:${Math.floor(a / 3e4)}:${Math.floor(
      s / 3e4
    )}`;
    if (r === this.lastEventFetchKey) return;
    this.lastEventFetchKey = r;
    const n = await this.dataSource.getEvents(t, a, s);
    this.events = It(n);
  }
  async loadPlaybackAt(t, e, i) {
    const a = this.getActiveCamera();
    if (!this.dataSource || !a) return;
    const s = Date.now();
    if (this.nowMs = s, L(t, s)) {
      this.returnToLive();
      return;
    }
    const r = Wt(t, s, Ct);
    if (!r) {
      this.returnToLive();
      return;
    }
    const n = this.config.playback_quality ?? "auto", o = Gt(e, n, a);
    this.isLive = !1, this.playing = !0, this.playheadMs = t, this.activeEventId = (i == null ? void 0 : i.id) ?? null, this.syncCenteredWindow(t), this.activeChannel = o, this.loadingChunk = !0, this.footageGap = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null;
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
  async maybePrefetchNext(t) {
    const e = this.getActiveCamera();
    if (!this.dataSource || !e || !this.chunkEndMs || !li(t, this.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this.chunkEndMs || this.prefetchingStartMs === this.chunkEndMs) return;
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
      e
    );
    try {
      const s = await this.dataSource.getVideoUrl(
        e,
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
    const t = Date.now();
    this.nowMs = t, this.isLive = !0, this.playing = !0, this.activeEventId = null, this.playheadMs = t, this.playbackUrl = null, this.downloadUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.footageGap = !1, this.loadingChunk = !1, this.prefetchedChunk = null, this.syncCenteredWindow(t), this.scheduleEventFetch();
  }
  handleSelectCamera(t) {
    !t || t === this.activeCameraId || (this.activeCameraId = t, this.activeEventId = null, this.lastEventFetchKey = "", this.fetchEventsImmediate(), this.isLive || this.loadPlaybackAt(this.playheadMs, "play"));
  }
  handleZoomChange(t) {
    const e = Math.max(
      Y,
      Math.min(st, t)
    );
    this.spanMs = e, this.syncCenteredWindow(this.isLive ? this.nowMs : this.playheadMs), this.activeZoom = zt.find(
      (i) => Math.abs(I[i] - e) < 2e3
    ) ?? null, this.scheduleEventFetch();
  }
  handleScrubMove(t) {
    const e = Math.min(this.nowMs, Math.max(0, t));
    this.isLive = !1, this.activeEventId = null, this.playheadMs = e, this.syncCenteredWindow(e), this.scheduleEventFetch(), this.dataMode === "enhanced" && (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), this.scrubFetchTimer = window.setTimeout(() => {
      this.loadPlaybackAt(e, "scrub");
    }, 180));
  }
  handleScrubEnd(t) {
    if (this.scrubFetchTimer && window.clearTimeout(this.scrubFetchTimer), L(t, Date.now())) {
      this.returnToLive();
      return;
    }
    this.loadPlaybackAt(t, "play");
  }
  handleSeekTime(t, e) {
    e && e !== this.activeCameraId && (this.activeCameraId = e, this.lastEventFetchKey = "");
    const i = Math.min(Date.now(), Math.max(0, t));
    if (L(i, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = i, this.syncCenteredWindow(i), this.scheduleEventFetch(), this.loadPlaybackAt(i, "play");
  }
  handleSelectEvent(t) {
    t.camera_id && t.camera_id !== this.activeCameraId && (this.activeCameraId = t.camera_id), this.activeEventId = t.id, this.playheadMs = t.start, this.syncCenteredWindow(t.start), this.scheduleEventFetch(), this.loadPlaybackAt(t.start, "play", t);
  }
  handleStepEvent(t) {
    const e = this.getActiveCamera(), i = this.config.mode === "multi" || !e ? this.events : this.events.filter((s) => s.camera_id === e.camera_id), a = Ie(
      i,
      this.isLive ? this.nowMs : this.playheadMs,
      t,
      this.activeFilters
    );
    a && this.handleSelectEvent(a);
  }
  handleSkipSeconds(t) {
    const e = this.isLive ? this.nowMs : this.playheadMs, i = Math.min(Date.now(), Math.max(0, e + t * 1e3));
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
  handleChunkEnded(t) {
    const e = Date.now();
    if (L(t, e)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === t) {
      const i = this.prefetchedChunk;
      this.prefetchedChunk = null, this.playbackUrl = i.url, this.downloadUrl = i.download_url, this.chunkStartMs = i.start, this.chunkEndMs = i.end, this.playheadMs = i.start, this.syncCenteredWindow(i.start), this.activeChannel = i.channel;
      return;
    }
    this.loadPlaybackAt(t, "play");
  }
  render() {
    var p, c, u, v, x, M;
    const t = this.getActiveCamera(), e = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : X, i = Dt(this.events, this.activeFilters), a = Math.min(this.viewEnd, this.nowMs), s = i.filter(
      (d) => d.end >= this.viewStart && d.start <= a
    ), r = s.length > 0 ? s : i, n = this.config.group_overlapping_events !== !1 ? ze(r) : r, o = this.config.show_filmstrip !== !1 || this.drawerOpen, l = (this.activeEventId ? ((p = this.events.find((d) => d.id === this.activeEventId)) == null ? void 0 : p.thumbnail_url) ?? ((c = n.find((d) => d.id === this.activeEventId)) == null ? void 0 : c.thumbnail_url) : null) ?? (t != null && t.entity_id ? (M = (x = (v = (u = this.hass) == null ? void 0 : u.states) == null ? void 0 : v[t.entity_id]) == null ? void 0 : x.attributes) == null ? void 0 : M.entity_picture : void 0) ?? null;
    return h`
      <ha-card class="card-shell">
        ${this.dataMode === "basic" ? h`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${w.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : m}

        <upt-video-player
          .hass=${this.hass}
          .camera=${t}
          .cameras=${this.cameras}
          .cardTitle=${this.config.title ?? ""}
          .isLive=${this.isLive}
          .playing=${this.playing}
          .showLiveGrid=${!!(this.config.mode === "multi" && this.config.show_live_grid)}
          .playheadMs=${this.playheadMs}
          .playbackUrl=${this.playbackUrl}
          .downloadUrl=${this.downloadUrl}
          .previewThumbnailUrl=${l}
          .chunkStartMs=${this.chunkStartMs}
          .chunkEndMs=${this.chunkEndMs}
          .loadingChunk=${this.loadingChunk}
          .footageGap=${this.footageGap}
          .dataMode=${this.dataMode}
          .activeChannel=${this.activeChannel}
          .activeCameraId=${(t == null ? void 0 : t.camera_id) ?? ""}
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
          @skip-seconds=${(d) => this.handleSkipSeconds(d.detail.deltaSeconds)}
          @step-event=${(d) => this.handleStepEvent(d.detail.direction)}
          @zoom-change=${(d) => this.handleZoomChange(d.detail.targetSpanMs)}
          @select-zoom=${(d) => this.handleZoomChange(I[d.detail.preset])}
          @step-zoom=${(d) => {
      const $ = d.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(this.spanMs * $);
    }}
          @scrub-move=${(d) => this.handleScrubMove(d.detail.playheadMs)}
          @scrub-end=${(d) => this.handleScrubEnd(d.detail.playheadMs)}
          @seek-time=${(d) => this.handleSeekTime(d.detail.playheadMs, d.detail.cameraId)}
          @select-event=${(d) => this.handleSelectEvent(d.detail.event)}
          @select-camera=${(d) => this.handleSelectCamera(d.detail.cameraId)}
          @playback-progress=${(d) => {
      this.playheadMs = d.detail.playheadMs, this.syncCenteredWindow(this.playheadMs), L(this.playheadMs, Date.now()) ? this.returnToLive() : this.maybePrefetchNext(this.playheadMs);
    }}
          @chunk-ended=${(d) => this.handleChunkEnded(d.detail.chunkEndMs)}
          @video-error=${() => {
      this.footageGap = !0;
    }}
        ></upt-video-player>

        <upt-timeline-canvas
          .cameras=${this.cameras}
          .activeCameraId=${(t == null ? void 0 : t.camera_id) ?? ""}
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
          @zoom-change=${(d) => this.handleZoomChange(d.detail.targetSpanMs)}
          @select-zoom=${(d) => this.handleZoomChange(I[d.detail.preset])}
          @step-zoom=${(d) => {
      const $ = d.detail.direction === "in" ? 0.5 : 2;
      this.handleZoomChange(this.spanMs * $);
    }}
          @jump-to-time=${(d) => this.handleSeekTime(d.detail.timeMs)}
          @return-to-live=${this.returnToLive}
          @scrub-move=${(d) => this.handleScrubMove(d.detail.playheadMs)}
          @scrub-end=${(d) => this.handleScrubEnd(d.detail.playheadMs)}
          @seek-time=${(d) => this.handleSeekTime(d.detail.playheadMs, d.detail.cameraId)}
          @select-event=${(d) => this.handleSelectEvent(d.detail.event)}
        ></upt-timeline-canvas>

        <upt-controls-bar
          .isLive=${this.isLive}
          .playing=${this.playing}
          .visibleFilters=${e}
          .activeFilters=${this.activeFilters}
          @skip-seconds=${(d) => this.handleSkipSeconds(d.detail.deltaSeconds)}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @filters-change=${(d) => {
      this.activeFilters = d.detail.filters;
    }}
          @step-event=${(d) => this.handleStepEvent(d.detail.direction)}
        ></upt-controls-bar>

        <upt-event-drawer
          .visible=${o}
          .listExpanded=${this.drawerOpen}
          .events=${n}
          .cameras=${this.cameras}
          .showCameraName=${this.config.mode === "multi"}
          .activeEventId=${this.activeEventId}
          @select-event=${(d) => this.handleSelectEvent(d.detail.event)}
          @toggle-drawer=${() => {
      this.drawerOpen = !this.drawerOpen;
    }}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
};
k.styles = ri;
S([
  f({ attribute: !1 })
], k.prototype, "hass", 2);
S([
  g()
], k.prototype, "config", 2);
S([
  g()
], k.prototype, "dataMode", 2);
S([
  g()
], k.prototype, "cameras", 2);
S([
  g()
], k.prototype, "activeCameraId", 2);
S([
  g()
], k.prototype, "events", 2);
S([
  g()
], k.prototype, "activeFilters", 2);
S([
  g()
], k.prototype, "drawerOpen", 2);
S([
  g()
], k.prototype, "timelineCollapsed", 2);
S([
  g()
], k.prototype, "isLive", 2);
S([
  g()
], k.prototype, "playing", 2);
S([
  g()
], k.prototype, "activeEventId", 2);
S([
  g()
], k.prototype, "nowMs", 2);
S([
  g()
], k.prototype, "spanMs", 2);
S([
  g()
], k.prototype, "viewStart", 2);
S([
  g()
], k.prototype, "viewEnd", 2);
S([
  g()
], k.prototype, "playheadMs", 2);
S([
  g()
], k.prototype, "activeZoom", 2);
S([
  g()
], k.prototype, "playbackUrl", 2);
S([
  g()
], k.prototype, "downloadUrl", 2);
S([
  g()
], k.prototype, "chunkStartMs", 2);
S([
  g()
], k.prototype, "chunkEndMs", 2);
S([
  g()
], k.prototype, "activeChannel", 2);
S([
  g()
], k.prototype, "loadingChunk", 2);
S([
  g()
], k.prototype, "footageGap", 2);
S([
  g()
], k.prototype, "initializing", 2);
k = S([
  J("unifi-protect-timeline-card")
], k);
window.customCards = window.customCards || [];
window.customCards.some(
  (t) => t.type === "unifi-protect-timeline-card"
) || window.customCards.push({
  type: "unifi-protect-timeline-card",
  name: "UniFi Protect Timeline Card",
  description: "Home Assistant-native UniFi Protect live view with a center-locked mobile scrubber, smart-detection filters, and detections filmstrip.",
  preview: !0
});
export {
  k as UnifiProtectTimelineCard
};
