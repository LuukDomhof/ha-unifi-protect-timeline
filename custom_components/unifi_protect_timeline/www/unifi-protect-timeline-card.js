/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = globalThis, ct = He.ShadowRoot && (He.ShadyCSS === void 0 || He.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, dt = Symbol(), Mt = /* @__PURE__ */ new WeakMap();
let Qt = class {
  constructor(t, s, i) {
    if (this._$cssResult$ = !0, i !== dt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (ct && t === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (t = Mt.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Mt.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const vi = (e) => new Qt(typeof e == "string" ? e : e + "", void 0, dt), D = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((i, r, a) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[a + 1], e[0]);
  return new Qt(s, e, dt);
}, bi = (e, t) => {
  if (ct) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const i = document.createElement("style"), r = He.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = s.cssText, e.appendChild(i);
  }
}, Ct = ct ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const i of t.cssRules) s += i.cssText;
  return vi(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: gi, defineProperty: yi, getOwnPropertyDescriptor: xi, getOwnPropertyNames: wi, getOwnPropertySymbols: _i, getPrototypeOf: $i } = Object, j = globalThis, Tt = j.trustedTypes, Si = Tt ? Tt.emptyScript : "", Qe = j.reactiveElementPolyfillSupport, be = (e, t) => e, Ue = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Si : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let s = e;
  switch (t) {
    case Boolean:
      s = e !== null;
      break;
    case Number:
      s = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(e);
      } catch {
        s = null;
      }
  }
  return s;
} }, ht = (e, t) => !gi(e, t), Et = { attribute: !0, type: String, converter: Ue, reflect: !1, useDefault: !1, hasChanged: ht };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), j.litPropertyMetadata ?? (j.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let te = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = Et) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(t, i, s);
      r !== void 0 && yi(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, s, i) {
    const { get: r, set: a } = xi(this.prototype, t) ?? { get() {
      return this[s];
    }, set(n) {
      this[s] = n;
    } };
    return { get: r, set(n) {
      const o = r == null ? void 0 : r.call(this);
      a == null || a.call(this, n), this.requestUpdate(t, o, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Et;
  }
  static _$Ei() {
    if (this.hasOwnProperty(be("elementProperties"))) return;
    const t = $i(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(be("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(be("properties"))) {
      const s = this.properties, i = [...wi(s), ..._i(s)];
      for (const r of i) this.createProperty(r, s[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const s = litPropertyMetadata.get(t);
      if (s !== void 0) for (const [i, r] of s) this.elementProperties.set(i, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const r = this._$Eu(s, i);
      r !== void 0 && this._$Eh.set(r, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const s = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const r of i) s.unshift(Ct(r));
    } else t !== void 0 && s.push(Ct(t));
    return s;
  }
  static _$Eu(t, s) {
    const i = s.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((s) => s(this));
  }
  addController(t) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((s = t.hostConnected) == null || s.call(t));
  }
  removeController(t) {
    var s;
    (s = this._$EO) == null || s.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const i of s.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return bi(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((s) => {
      var i;
      return (i = s.hostConnected) == null ? void 0 : i.call(s);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var i;
      return (i = s.hostDisconnected) == null ? void 0 : i.call(s);
    });
  }
  attributeChangedCallback(t, s, i) {
    this._$AK(t, i);
  }
  _$ET(t, s) {
    var a;
    const i = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, i);
    if (r !== void 0 && i.reflect === !0) {
      const n = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : Ue).toAttribute(s, i.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var a, n;
    const i = this.constructor, r = i._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((a = o.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? o.converter : Ue;
      this._$Em = r;
      const p = l.fromAttribute(s, o.type);
      this[r] = p ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(t, s, i, r = !1, a) {
    var n;
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (a = this[t]), i ?? (i = o.getPropertyOptions(t)), !((i.hasChanged ?? ht)(a, s) || i.useDefault && i.reflect && a === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: i, reflect: r, wrapped: a }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? s ?? this[t]), a !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), r === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [a, n] of this._$Ep) this[a] = n;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [a, n] of r) {
        const { wrapped: o } = n, l = this[a];
        o !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, n, l);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((r) => {
        var a;
        return (a = r.hostUpdate) == null ? void 0 : a.call(r);
      }), this.update(s)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(s);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var r;
      return (r = i.hostUpdated) == null ? void 0 : r.call(i);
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
te.elementStyles = [], te.shadowRootOptions = { mode: "open" }, te[be("elementProperties")] = /* @__PURE__ */ new Map(), te[be("finalized")] = /* @__PURE__ */ new Map(), Qe == null || Qe({ ReactiveElement: te }), (j.reactiveElementVersions ?? (j.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ge = globalThis, Pt = (e) => e, Ze = ge.trustedTypes, At = Ze ? Ze.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Jt = "$lit$", Z = `lit$${Math.random().toFixed(9).slice(2)}$`, ei = "?" + Z, ki = `<${ei}>`, J = document, we = () => J.createComment(""), _e = (e) => e === null || typeof e != "object" && typeof e != "function", pt = Array.isArray, Mi = (e) => pt(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Je = `[ 	
\f\r]`, fe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, zt = /-->/g, Ot = />/g, G = RegExp(`>|${Je}(?:([^\\s"'>=/]+)(${Je}*=${Je}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Dt = /'/g, It = /"/g, ti = /^(?:script|style|textarea|title)$/i, Ci = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), h = Ci(1), re = Symbol.for("lit-noChange"), v = Symbol.for("lit-nothing"), Ft = /* @__PURE__ */ new WeakMap(), q = J.createTreeWalker(J, 129);
function ii(e, t) {
  if (!pt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return At !== void 0 ? At.createHTML(t) : t;
}
const Ti = (e, t) => {
  const s = e.length - 1, i = [];
  let r, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = fe;
  for (let o = 0; o < s; o++) {
    const l = e[o];
    let p, u, c = -1, d = 0;
    for (; d < l.length && (n.lastIndex = d, u = n.exec(l), u !== null); ) d = n.lastIndex, n === fe ? u[1] === "!--" ? n = zt : u[1] !== void 0 ? n = Ot : u[2] !== void 0 ? (ti.test(u[2]) && (r = RegExp("</" + u[2], "g")), n = G) : u[3] !== void 0 && (n = G) : n === G ? u[0] === ">" ? (n = r ?? fe, c = -1) : u[1] === void 0 ? c = -2 : (c = n.lastIndex - u[2].length, p = u[1], n = u[3] === void 0 ? G : u[3] === '"' ? It : Dt) : n === It || n === Dt ? n = G : n === zt || n === Ot ? n = fe : (n = G, r = void 0);
    const m = n === G && e[o + 1].startsWith("/>") ? " " : "";
    a += n === fe ? l + ki : c >= 0 ? (i.push(p), l.slice(0, c) + Jt + l.slice(c) + Z + m) : l + Z + (c === -2 ? o : m);
  }
  return [ii(e, a + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class $e {
  constructor({ strings: t, _$litType$: s }, i) {
    let r;
    this.parts = [];
    let a = 0, n = 0;
    const o = t.length - 1, l = this.parts, [p, u] = Ti(t, s);
    if (this.el = $e.createElement(p, i), q.currentNode = this.el.content, s === 2 || s === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = q.nextNode()) !== null && l.length < o; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(Jt)) {
          const d = u[n++], m = r.getAttribute(c).split(Z), k = /([.?@])?(.*)/.exec(d);
          l.push({ type: 1, index: a, name: k[2], strings: m, ctor: k[1] === "." ? Pi : k[1] === "?" ? Ai : k[1] === "@" ? zi : je }), r.removeAttribute(c);
        } else c.startsWith(Z) && (l.push({ type: 6, index: a }), r.removeAttribute(c));
        if (ti.test(r.tagName)) {
          const c = r.textContent.split(Z), d = c.length - 1;
          if (d > 0) {
            r.textContent = Ze ? Ze.emptyScript : "";
            for (let m = 0; m < d; m++) r.append(c[m], we()), q.nextNode(), l.push({ type: 2, index: ++a });
            r.append(c[d], we());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ei) l.push({ type: 2, index: a });
      else {
        let c = -1;
        for (; (c = r.data.indexOf(Z, c + 1)) !== -1; ) l.push({ type: 7, index: a }), c += Z.length - 1;
      }
      a++;
    }
  }
  static createElement(t, s) {
    const i = J.createElement("template");
    return i.innerHTML = t, i;
  }
}
function ae(e, t, s = e, i) {
  var n, o;
  if (t === re) return t;
  let r = i !== void 0 ? (n = s._$Co) == null ? void 0 : n[i] : s._$Cl;
  const a = _e(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== a && ((o = r == null ? void 0 : r._$AO) == null || o.call(r, !1), a === void 0 ? r = void 0 : (r = new a(e), r._$AT(e, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = r : s._$Cl = r), r !== void 0 && (t = ae(e, r._$AS(e, t.values), r, i)), t;
}
class Ei {
  constructor(t, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: s }, parts: i } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? J).importNode(s, !0);
    q.currentNode = r;
    let a = q.nextNode(), n = 0, o = 0, l = i[0];
    for (; l !== void 0; ) {
      if (n === l.index) {
        let p;
        l.type === 2 ? p = new Ae(a, a.nextSibling, this, t) : l.type === 1 ? p = new l.ctor(a, l.name, l.strings, this, t) : l.type === 6 && (p = new Oi(a, this, t)), this._$AV.push(p), l = i[++o];
      }
      n !== (l == null ? void 0 : l.index) && (a = q.nextNode(), n++);
    }
    return q.currentNode = J, r;
  }
  p(t) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, s), s += i.strings.length - 2) : i._$AI(t[s])), s++;
  }
}
class Ae {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, i, r) {
    this.type = 2, this._$AH = v, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = i, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = s.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, s = this) {
    t = ae(this, t, s), _e(t) ? t === v || t == null || t === "" ? (this._$AH !== v && this._$AR(), this._$AH = v) : t !== this._$AH && t !== re && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Mi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== v && _e(this._$AH) ? this._$AA.nextSibling.data = t : this.T(J.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: s, _$litType$: i } = t, r = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = $e.createElement(ii(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === r) this._$AH.p(s);
    else {
      const n = new Ei(r, this), o = n.u(this.options);
      n.p(s), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let s = Ft.get(t.strings);
    return s === void 0 && Ft.set(t.strings, s = new $e(t)), s;
  }
  k(t) {
    pt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, r = 0;
    for (const a of t) r === s.length ? s.push(i = new Ae(this.O(we()), this.O(we()), this, this.options)) : i = s[r], i._$AI(a), r++;
    r < s.length && (this._$AR(i && i._$AB.nextSibling, r), s.length = r);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); t !== this._$AB; ) {
      const r = Pt(t).nextSibling;
      Pt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class je {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, i, r, a) {
    this.type = 1, this._$AH = v, this._$AN = void 0, this.element = t, this.name = s, this._$AM = r, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = v;
  }
  _$AI(t, s = this, i, r) {
    const a = this.strings;
    let n = !1;
    if (a === void 0) t = ae(this, t, s, 0), n = !_e(t) || t !== this._$AH && t !== re, n && (this._$AH = t);
    else {
      const o = t;
      let l, p;
      for (t = a[0], l = 0; l < a.length - 1; l++) p = ae(this, o[i + l], s, l), p === re && (p = this._$AH[l]), n || (n = !_e(p) || p !== this._$AH[l]), p === v ? t = v : t !== v && (t += (p ?? "") + a[l + 1]), this._$AH[l] = p;
    }
    n && !r && this.j(t);
  }
  j(t) {
    t === v ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Pi extends je {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === v ? void 0 : t;
  }
}
class Ai extends je {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== v);
  }
}
class zi extends je {
  constructor(t, s, i, r, a) {
    super(t, s, i, r, a), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = ae(this, t, s, 0) ?? v) === re) return;
    const i = this._$AH, r = t === v && i !== v || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== v && (i === v || r);
    r && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Oi {
  constructor(t, s, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    ae(this, t);
  }
}
const et = ge.litHtmlPolyfillSupport;
et == null || et($e, Ae), (ge.litHtmlVersions ?? (ge.litHtmlVersions = [])).push("3.3.3");
const Di = (e, t, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? t;
  let r = i._$litPart$;
  if (r === void 0) {
    const a = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = r = new Ae(t.insertBefore(we(), a), a, void 0, s ?? {});
  }
  return r._$AI(e), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Q = globalThis;
class P extends te {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const t = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = t.firstChild), t;
  }
  update(t) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Di(s, this.renderRoot, this.renderOptions);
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
    return re;
  }
}
var Kt;
P._$litElement$ = !0, P.finalized = !0, (Kt = Q.litElementHydrateSupport) == null || Kt.call(Q, { LitElement: P });
const tt = Q.litElementPolyfillSupport;
tt == null || tt({ LitElement: P });
(Q.litElementVersions ?? (Q.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ii = { attribute: !0, type: String, converter: Ue, reflect: !1, hasChanged: ht }, Fi = (e = Ii, t, s) => {
  const { kind: i, metadata: r } = s;
  let a = globalThis.litPropertyMetadata.get(r);
  if (a === void 0 && globalThis.litPropertyMetadata.set(r, a = /* @__PURE__ */ new Map()), i === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(s.name, e), i === "accessor") {
    const { name: n } = s;
    return { set(o) {
      const l = t.get.call(this);
      t.set.call(this, o), this.requestUpdate(n, l, e, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(n, void 0, e, o), o;
    } };
  }
  if (i === "setter") {
    const { name: n } = s;
    return function(o) {
      const l = this[n];
      t.call(this, o), this.requestUpdate(n, l, e, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function f(e) {
  return (t, s) => typeof s == "object" ? Fi(e, t, s) : ((i, r, a) => {
    const n = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, i), n ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function S(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Li = (e, t, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ce(e, t) {
  return (s, i, r) => {
    const a = (n) => {
      var o;
      return ((o = n.renderRoot) == null ? void 0 : o.querySelector(e)) ?? null;
    };
    return Li(s, i, { get() {
      return a(this);
    } });
  };
}
const F = {
  "24h": 1440 * 60 * 1e3,
  "6h": 360 * 60 * 1e3,
  "3h": 10800 * 1e3,
  "1h": 3600 * 1e3,
  "15m": 900 * 1e3,
  "5m": 300 * 1e3
}, W = ["24h", "6h", "3h", "1h", "15m", "5m"], X = [
  "video",
  "timeline",
  "controls",
  "filters",
  "events"
], Hi = [
  "camera_name",
  "live_badge",
  "last_event",
  "audio",
  "fullscreen",
  "zoom",
  "speed",
  "download"
], N = [
  "top_left",
  "top_center",
  "top_right",
  "middle_left",
  "middle_right",
  "bottom_left",
  "bottom_center",
  "bottom_right"
], it = {
  top_left: "Top left",
  top_center: "Top center",
  top_right: "Top right",
  middle_left: "Middle left",
  middle_right: "Middle right",
  bottom_left: "Bottom left",
  bottom_center: "Bottom center",
  bottom_right: "Bottom right"
}, nt = {}, ye = {
  bottom_left: ["live_badge"],
  bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"]
}, si = {}, ri = {}, ie = 120 * 1e3, xe = 2880 * 60 * 1e3, V = [0.5, 1, 2, 4, 8], ne = [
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
}, y = {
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
  filter: "M14 12v7.88c.04.3-.06.62-.29.83a.996.996 0 0 1-1.41 0l-2.01-2.01a.989.989 0 0 1-.29-.83V12h-.03L4.21 4.62a1 1 0 0 1 .17-1.4c.19-.14.4-.22.62-.22h14c.22 0 .43.08.62.22a1 1 0 0 1 .17 1.4L14.03 12H14Z"
}, Ni = 60 * 1e3, ai = 180 * 1e3, Ri = 25 * 1e3, Vi = 4 * 1e3, Ui = 1500, Zi = 5e3;
function U(e, t) {
  return t - e <= Vi;
}
function Ne(e, t, s, i = Ui) {
  if (t <= 0 || s <= t) return !1;
  const r = Math.max(t, s - i);
  return e >= t && e <= r;
}
function Lt(e, t, s = ai) {
  const i = Math.max(0, Math.round(e));
  if (U(i, t))
    return null;
  const r = Math.min(t, i + Math.max(3e4, s));
  return r <= i ? null : { start: i, end: r };
}
function Bi(e, t, s) {
  const i = Math.max(0, Math.round(s - Zi)), r = Math.max(6e4, t - e);
  let a, n, o;
  r <= 5400 * 1e3 ? (a = 3600 * 1e3, n = 900 * 1e3, o = 4) : r <= 14400 * 1e3 ? (a = 10800 * 1e3, n = 1800 * 1e3, o = 8) : (a = 360 * 60 * 1e3, n = 3600 * 1e3, o = 20);
  const l = Math.min(i, (e + t) / 2);
  let p = Math.max(
    0,
    Math.floor((l - a / 2) / n) * n
  ), u = Math.min(i, p + a);
  return u - p < a && u === i && (p = Math.max(0, Math.floor((i - a) / n) * n), u = i), u === i && (u = Math.floor(i / 3e4) * 3e4), u - p < 6e4 ? null : {
    start: Math.round(p),
    end: Math.round(u),
    fps: o
  };
}
function ji(e, t, s) {
  return U(t, s) ? !1 : t - e <= Ri;
}
function Ht(e, t, s) {
  var o;
  const i = (s == null ? void 0 : s.high_channel) ?? 0, r = (s == null ? void 0 : s.scrub_channel) ?? i, a = (s == null ? void 0 : s.channels) ?? [], n = ((o = a.find((l) => l.enabled && l.name.toLowerCase().includes("medium"))) == null ? void 0 : o.id) ?? (a.length > 1 ? a[1].id : i);
  switch (t) {
    case "high":
      return i;
    case "medium":
      return n;
    case "low":
      return r;
    case "auto":
    default:
      return e === "scrub" ? r : i;
  }
}
const Be = [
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
function se(e) {
  const t = Be.indexOf(e);
  return t === -1 ? Be.length : t;
}
function de(e) {
  const t = [];
  for (const s of e.smart_detect_types)
    t.includes(s) || t.push(s);
  return t.includes(e.type) || t.push(e.type), t.sort((s, i) => se(s) - se(i));
}
function B(e) {
  const t = de(e);
  for (const s of Be)
    if (t.includes(s)) return s;
  return e.type;
}
function Yi(e, t = ["all"]) {
  const s = [];
  if (e.smart_detect_types.length > 0) {
    for (const a of e.smart_detect_types)
      s.includes(a) || s.push(a);
    e.type !== "motion" && !s.includes(e.type) && s.push(e.type);
  } else
    s.push(e.type);
  const i = t.length === 0 || t.includes("all"), r = i ? s : s.filter((a) => t.includes(a));
  return r.length > 0 ? r : i ? [e.type] : de(e).filter((a) => t.includes(a));
}
const Gi = 22;
function Wi(e, t, s, i, r, a = Gi) {
  const n = Math.max(1, i - s), o = Math.max(1, r), l = /* @__PURE__ */ new Map();
  for (const u of e) {
    if (u.end < s || u.start > i) continue;
    const c = Math.max(u.start, s), d = Math.max(c, Math.min(u.end, i)), m = Math.max(0, (c - s) / n * 100), k = (d - c) / n * 100, x = k / 100 * o, $ = x >= a, z = Yi(u, t);
    for (const w of z) {
      const _ = l.get(w) ?? [];
      _.push({
        event: u,
        type: w,
        leftPct: m,
        widthPct: k,
        widthPx: x,
        showIcon: $
      }), l.set(w, _);
    }
  }
  const p = [];
  for (const u of Be) {
    const c = l.get(u);
    !c || c.length === 0 || p.push({
      type: u,
      hasIcons: c.some((d) => d.showIcon),
      segments: c
    });
  }
  return p;
}
function qi(e, t) {
  const s = Math.min(e.end, t.end) - Math.max(e.start, t.start);
  if (s <= 0) return 0;
  const i = Math.max(1, e.end - e.start), r = Math.max(1, t.end - t.start);
  return s / Math.min(i, r);
}
function Xi(e, t = 0.5) {
  const s = mt(e), i = [];
  for (const r of s) {
    const a = B(r);
    let n = null;
    for (let o = i.length - 1; o >= 0; o--) {
      const l = i[o];
      if (l.cameraId !== r.camera_id || r.start > l.end) continue;
      if (l.members.some((u) => B(u) === a ? !1 : qi(u, r) >= t)) {
        n = l;
        break;
      }
    }
    n ? (n.members.push(r), n.start = Math.min(n.start, r.start), n.end = Math.max(n.end, r.end), n.primaryTypes.add(a)) : i.push({
      cameraId: r.camera_id,
      members: [r],
      start: r.start,
      end: r.end,
      primaryTypes: /* @__PURE__ */ new Set([a])
    });
  }
  return i.map((r) => {
    var m, k;
    const a = /* @__PURE__ */ new Set();
    for (const x of r.members)
      for (const $ of de(x))
        a.add($);
    const n = Array.from(a).sort(
      (x, $) => se(x) - se($)
    ), o = [...r.members].sort((x, $) => {
      const z = se(B(x)) - se(B($));
      if (z !== 0) return z;
      const w = +!!$.thumbnail_url - +!!x.thumbnail_url;
      return w !== 0 ? w : $.end - $.start - (x.end - x.start);
    })[0], l = o.thumbnail_url ?? ((m = r.members.find((x) => !!x.thumbnail_url)) == null ? void 0 : m.thumbnail_url) ?? null, p = o.media_content_id ?? ((k = r.members.find((x) => !!x.media_content_id)) == null ? void 0 : k.media_content_id) ?? null, u = r.members.filter((x) => B(x) !== "motion" && x.score !== null).map((x) => x.score), c = r.members.filter((x) => x.score !== null).map((x) => x.score), d = u.length > 0 ? Math.max(...u) : c.length > 0 ? Math.max(...c) : null;
    return {
      id: o.id,
      camera_id: o.camera_id,
      entity_id: o.entity_id,
      type: n[0] ?? o.type,
      smart_detect_types: n.filter((x) => x !== "motion"),
      start: r.start,
      end: r.end,
      score: d,
      thumbnail_url: l,
      media_content_id: p,
      merged_types: n,
      member_event_ids: r.members.map((x) => x.id)
    };
  }).sort((r, a) => r.start - a.start);
}
function Ki(e, t) {
  return t.length === 0 || t.includes("all") ? !0 : de(e).some((i) => t.includes(i));
}
function ut(e, t) {
  return e.filter((s) => Ki(s, t));
}
function mt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of e)
    t.set(s.id, s);
  return Array.from(t.values()).sort((s, i) => s.start - i.start);
}
function Qi(e, t, s, i) {
  const r = mt(ut(e, i));
  if (r.length === 0) return null;
  if (s === "prev") {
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
const Ji = new Set(X), es = new Set(Hi), ts = "button, a, input, select, textarea, .no-card-action";
function L(e) {
  return !!(e && e.action && e.action !== "none");
}
function ft(e, t, s, i) {
  const r = s === "tap" ? i.tap_action : s === "hold" ? i.hold_action : i.double_tap_action;
  return L(r) ? (e.dispatchEvent(
    new CustomEvent("hass-action", {
      detail: {
        config: {
          entity: t,
          ...i
        },
        action: s
      },
      bubbles: !0,
      composed: !0
    })
  ), !0) : !1;
}
function Ye(e) {
  const t = (e == null ? void 0 : e.states) ?? {}, s = (e == null ? void 0 : e.entities) ?? {}, i = Object.keys(s).filter((n) => {
    var o;
    return n.startsWith("camera.") && ((o = s[n]) == null ? void 0 : o.platform) === "unifiprotect";
  }).sort(), r = i.find((n) => n in t);
  return r || (i.length > 0 ? i[0] : Object.keys(t).filter((n) => n.startsWith("camera.")).sort()[0] ?? "");
}
function Re(e) {
  if (Array.isArray(e.sections)) {
    const t = /* @__PURE__ */ new Set(), s = [];
    for (const i of e.sections)
      Ji.has(i) && !t.has(i) && (t.add(i), s.push(i));
    return s;
  }
  return X.filter((t) => {
    if (t === "video" && e.show_video === !1 || t === "timeline" && e.show_timeline === !1 || t === "controls" && e.show_controls === !1) return !1;
    if (t === "events") {
      if (e.show_events === !1) return !1;
      const s = e.detections_view === "list" || !!e.show_event_drawer;
      if (e.show_events === void 0 && e.show_filmstrip === !1 && !s)
        return !1;
    }
    return !0;
  });
}
function Se(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const i of e)
    typeof i == "string" && es.has(i) && !t.has(i) && (t.add(i), s.push(i));
  return s;
}
function Le(e) {
  if (!e) return {};
  if (Array.isArray(e)) {
    const r = Se(e), a = {}, n = [], o = [], l = [];
    for (const p of r)
      p === "camera_name" ? n.push(p) : p === "live_badge" || p === "last_event" ? o.push(p) : l.push(p);
    return n.length > 0 && (a.top_left = n), o.length > 0 && (a.bottom_left = o), l.length > 0 && (a.bottom_right = l), a;
  }
  if (typeof e != "object") return {};
  const t = e, s = /* @__PURE__ */ new Set(), i = {};
  for (const r of N) {
    const a = Se(t[r]).filter((n) => s.has(n) ? !1 : (s.add(n), !0));
    a.length > 0 && (i[r] = a);
  }
  return i;
}
function is(e, t, s) {
  const i = Se(s), r = new Set(i), a = {};
  for (const n of N) {
    if (n === t) {
      i.length > 0 && (a[n] = i);
      continue;
    }
    const o = Se(e[n]).filter(
      (l) => !r.has(l)
    );
    o.length > 0 && (a[n] = o);
  }
  return a;
}
function ss(e, t) {
  const s = {};
  for (const i of N) {
    if (i === t) continue;
    const r = Se(e[i]);
    r.length > 0 && (s[i] = r);
  }
  return s;
}
function Ge(e, t) {
  return {
    inactive: e.inactive_controls !== void 0 ? Le(e.inactive_controls) : Le(t.inactive),
    active: e.active_controls !== void 0 ? Le(e.active_controls) : Le(t.active)
  };
}
function K(e, t) {
  var s;
  for (const i of N)
    if ((s = e[i]) != null && s.includes(t)) return !0;
  return !1;
}
function ni(e) {
  var s;
  let t = 0;
  for (const i of N)
    t += ((s = e[i]) == null ? void 0 : s.length) ?? 0;
  return t;
}
function rs(e, t) {
  if (ni(t) === 0) return !1;
  for (const s of N) {
    const i = e[s] ?? [], r = t[s] ?? [];
    if (i.length !== r.length) return !0;
    for (let a = 0; a < i.length; a++)
      if (i[a] !== r[a]) return !0;
  }
  return !1;
}
function as(e, t, s) {
  return s && ni(t) > 0 ? t : e;
}
function ns(e, t = Date.now()) {
  const s = Math.max(0, Math.floor((t - e) / 1e3));
  if (s < 45) return "Just now";
  const i = Math.floor(s / 60);
  if (i < 60) return `${i}m ago`;
  const r = Math.floor(i / 60);
  return r < 24 ? `${r}h ago` : `${Math.floor(r / 24)}d ago`;
}
class oi {
  constructor(t, s, i) {
    this.onAction = t, this.getActions = s, this.isDisabled = i, this.holdTimer = null, this.tapTimer = null, this.startX = 0, this.startY = 0, this.pointerDown = !1, this.holdFired = !1, this.movedTooFar = !1, this.activePointers = /* @__PURE__ */ new Set(), this.multiTouch = !1, this.handlePointerDown = (r) => {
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
      L(a.hold_action) && (this.holdTimer = globalThis.setTimeout(() => {
        this.holdTimer = null, this.pointerDown && !this.movedTooFar && !this.multiTouch && (this.holdFired = !0, this.onAction("hold"));
      }, 500));
    }, this.handlePointerMove = (r) => {
      if (!this.pointerDown || this.movedTooFar) return;
      Math.hypot(r.clientX - this.startX, r.clientY - this.startY) > 8 && (this.movedTooFar = !0, this.clearHoldTimer());
    }, this.handlePointerUp = (r) => {
      var l;
      if (this.activePointers.delete(r.pointerId), this.clearHoldTimer(), this.multiTouch) {
        this.pointerDown = !1, this.activePointers.size === 0 && (this.multiTouch = !1);
        return;
      }
      if ((l = this.isDisabled) != null && l.call(this)) {
        this.pointerDown = !1, this.tapTimer !== null && (globalThis.clearTimeout(this.tapTimer), this.tapTimer = null);
        return;
      }
      if (!this.pointerDown || (this.pointerDown = !1, this.holdFired || this.movedTooFar || this.shouldIgnore(r)))
        return;
      const a = this.getActions(), n = L(a.double_tap_action), o = L(a.tap_action);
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
          var p;
          this.tapTimer = null, o && !((p = this.isDisabled) != null && p.call(this)) && this.onAction("tap");
        }, 260);
      }
    }, this.handlePointerCancel = (r) => {
      r ? this.activePointers.delete(r.pointerId) : this.activePointers.clear(), this.activePointers.size === 0 && (this.multiTouch = !1), this.pointerDown = !1, this.movedTooFar = !1, this.holdFired = !1, this.clearHoldTimer();
    };
  }
  shouldIgnore(t) {
    const s = typeof t.composedPath == "function" ? t.composedPath() : [];
    for (const i of s)
      if (typeof Element < "u" && i instanceof Element && i.matches(ts))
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
function li(e, t, s) {
  const i = s - t;
  return i <= 0 ? 0 : (e - t) / i;
}
function os(e, t, s) {
  return Math.round(t + e * (s - t));
}
const st = [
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
function ls(e, t, s) {
  const i = t - e;
  if (i <= 0 || s <= 0) return [];
  const r = Math.max(3, Math.floor(s / 110)), a = i / r, n = st.find((c) => c >= a) ?? st[st.length - 1], o = n / 4, l = new Date(e).getTimezoneOffset() * 60 * 1e3, p = Math.ceil((e - l) / o) * o + l, u = [];
  for (let c = p; c <= t; c += o) {
    const d = Math.abs((c - l) % n), m = d < 1e3 || Math.abs(n - d) < 1e3;
    u.push({
      time: c,
      ratio: li(c, e, t),
      major: m,
      label: m ? cs(c, i) : ""
    });
  }
  return u;
}
function cs(e, t) {
  const s = new Date(e), i = String(s.getHours()).padStart(2, "0"), r = String(s.getMinutes()).padStart(2, "0"), a = String(s.getSeconds()).padStart(2, "0");
  return t <= 600 * 1e3 && s.getSeconds() !== 0 ? `${i}:${r}:${a}` : i === "00" && r === "00" ? s.toLocaleDateString(void 0, { month: "short", day: "numeric" }) : `${i}:${r}`;
}
function ci(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function Ve(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function ot(e) {
  const t = Math.max(0, Math.round(e / 1e3));
  if (t < 60) return `${t}s`;
  const s = Math.floor(t / 60), i = t % 60;
  return i > 0 ? `${s}m ${i}s` : `${s}m`;
}
function ds(e) {
  const t = new Date(e), s = t.getFullYear(), i = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
  return `${s}-${i}-${r}`;
}
function hs(e) {
  const t = new Date(e), s = String(t.getHours()).padStart(2, "0"), i = String(t.getMinutes()).padStart(2, "0");
  return `${s}:${i}`;
}
function ps(e, t) {
  if (!e) return null;
  const s = t && /^\d{2}:\d{2}$/.test(t) ? t : "12:00", i = /* @__PURE__ */ new Date(`${e}T${s}:00`);
  return Number.isNaN(i.getTime()) ? null : i.getTime();
}
function I(e, t) {
  const s = Math.max(ie, Math.min(xe, t)), i = s / 2, r = Math.max(0, Math.round(e - i));
  return { start: r, end: Math.round(r + s) };
}
function Nt(e, t = Date.now()) {
  const s = new Date(e), i = new Date(t), r = ci(e);
  if (s.getFullYear() === i.getFullYear() && s.getMonth() === i.getMonth() && s.getDate() === i.getDate())
    return `Today • ${r}`;
  const n = new Date(i);
  return n.setDate(i.getDate() - 1), s.getFullYear() === n.getFullYear() && s.getMonth() === n.getMonth() && s.getDate() === n.getDate() ? `Yesterday • ${r}` : `${s.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  })} • ${r}`;
}
function us(e) {
  const t = Math.max(6e4, e);
  if (t >= 3600 * 1e3) {
    const s = t / 36e5;
    return Math.abs(s - Math.round(s)) < 0.08 ? `${Math.round(s)}h` : `${Number(s.toFixed(1))}h`;
  }
  return `${Math.max(1, Math.round(t / 6e4))}m`;
}
var ms = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, g = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? fs(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && ms(t, s, r), r;
};
const rt = 1, at = 5, vs = 2.5, bs = 3500, Rt = 2500, gs = 300, Vt = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "1:1": "1 / 1",
  "21:9": "21 / 9"
}, Ut = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%230a0c10'/%3E%3C/svg%3E";
let b = class extends P {
  constructor() {
    super(...arguments), this.cameras = [], this.cardTitle = "", this.isLive = !0, this.playing = !0, this.showLiveGrid = !1, this.playheadMs = Date.now(), this.playbackUrl = null, this.downloadUrl = null, this.previewThumbnailUrl = null, this.chunkStartMs = 0, this.chunkEndMs = 0, this.loadingChunk = !1, this.footageGap = !1, this.isScrubbing = !1, this.seekSeq = 0, this.scrubTrackUrl = null, this.scrubTrackStartMs = 0, this.scrubTrackEndMs = 0, this.dataMode = "enhanced", this.activeChannel = 0, this.inactiveControls = {}, this.activeControls = {
      ...ye
    }, this.lastEvent = null, this.enableZoom = !0, this.aspectRatio = "16:9", this.hasTapAction = !1, this.hasDoubleTapAction = !1, this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.nowMs = Date.now(), this.activeZoom = "1h", this.muted = !0, this.speedIndex = 1, this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.isFullscreen = !1, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.fsControlsVisible = !0, this.cardControlsVisible = !1, this.zoomScale = 1, this.panX = 0, this.panY = 0, this.isPanningVideo = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.pendingMainSeekSec = null, this.pendingScrubSeekSec = null, this.videoPointers = /* @__PURE__ */ new Map(), this.videoPinchStartDist = 0, this.videoPinchStartScale = 1, this.videoPinchStartPanX = 0, this.videoPinchStartPanY = 0, this.videoPinchStartMidX = 0, this.videoPinchStartMidY = 0, this.videoGestureMode = "none", this.videoPanPointerId = null, this.videoPanStartX = 0, this.videoPanStartY = 0, this.videoPanOriginX = 0, this.videoPanOriginY = 0, this.videoDidMove = !1, this.lastVideoTapTime = 0, this.lastVideoTapX = 0, this.lastVideoTapY = 0, this.fsHudHovered = !1, this.cardHudHovered = !1, this.lastNotifiedFullscreen = !1, this.boundFullscreenChange = () => {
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
      this.notifyFullscreenChange();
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
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerMove = (e) => {
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || this.revealCardControls();
    }, this.handleRootPointerLeave = (e) => {
      this.fullscreenActive || !this.hasActiveControlsSwap || e.pointerType === "touch" || (this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(this.cameraMenuOpen || this.speedMenuOpen) && (this.cardLeaveTimer !== void 0 && window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = window.setTimeout(() => {
        this.cardLeaveTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
      }, gs)));
    }, this.stopOverlayPointer = (e) => {
      e.stopPropagation(), !this.fullscreenActive && this.hasActiveControlsSwap && this.revealCardControls();
    }, this.nativeFsRequestedAt = 0, this.onOverlayPointerEnter = () => {
      this.cardHudHovered = !0, this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0);
    }, this.onOverlayPointerLeave = () => {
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
    return rs(this.inactiveControls, this.activeControls);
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
    ), document.removeEventListener("keydown", this.boundKeyDown), this.clearFsHideTimer(), this.clearCardTimers(), this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.lastNotifiedFullscreen && (this.isFullscreen = !1, this.pseudoFullscreen = !1, this.notifyFullscreenChange());
  }
  clearCardTimers() {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0);
  }
  scheduleCardHide(e = Rt) {
    this.cardHideTimer !== void 0 && (window.clearTimeout(this.cardHideTimer), this.cardHideTimer = void 0), !(!this.hasActiveControlsSwap || this.fullscreenActive || this.cameraMenuOpen || this.speedMenuOpen || this.cardHudHovered) && (this.cardHideTimer = window.setTimeout(() => {
      this.cardHideTimer = void 0, !this.cameraMenuOpen && !this.speedMenuOpen && !this.cardHudHovered && (this.cardControlsVisible = !1);
    }, e));
  }
  revealCardControls(e = Rt) {
    !this.hasActiveControlsSwap || this.fullscreenActive || (this.cardLeaveTimer !== void 0 && (window.clearTimeout(this.cardLeaveTimer), this.cardLeaveTimer = void 0), this.cardControlsVisible = !0, this.scheduleCardHide(e));
  }
  updated(e) {
    var t;
    if ((e.has("inactiveControls") || e.has("activeControls")) && !this.hasActiveControlsSwap && (this.clearCardTimers(), this.cardControlsVisible = !1), e.has("scrubTrackUrl") && (this.scrubTrackReady = !1, this.holdScrubFrame = !1, this.pendingScrubSeekSec = null, this.scrubTrackUrl && this.scrubVideoEl && this.scrubVideoEl.load()), e.has("playbackUrl") && (this.pendingMainSeekSec = null, !this.isLive && this.playbackUrl ? (this.videoBuffering = !0, this.hasVideoFrame = !1, this.videoEl && this.syncVideoOffsetAndPlay()) : (this.videoBuffering = !1, this.hasVideoFrame = !1)), e.has("isLive") && this.isLive && (this.speedMenuOpen = !1, this.videoBuffering = !1, this.hasVideoFrame = !1, this.holdScrubFrame = !1, this.pendingMainSeekSec = null, this.videoEl && this.videoEl.pause()), e.has("footageGap") && this.footageGap && (this.holdScrubFrame = !1), e.has("camera")) {
      const s = e.get("camera");
      s != null && s.camera_id && s.camera_id !== ((t = this.camera) == null ? void 0 : t.camera_id) && this.resetZoom();
    }
    if (e.has("isScrubbing") && (this.isScrubbing ? (this.holdScrubFrame = !1, this.videoEl && this.videoEl.pause()) : this.isLive || (!this.isPlayheadInMainChunk() && this.scrubTrackReady ? this.holdScrubFrame = !0 : this.videoEl && this.playbackUrl && this.playing && this.videoEl.play().catch(() => {
    }))), e.has("seekSeq") && !e.has("playbackUrl") && !this.isLive && this.playbackUrl && this.videoEl) {
      const s = Math.max(
        0,
        (this.playheadMs - this.chunkStartMs) / 1e3
      );
      this.seekVideoElement(this.videoEl, s, "main"), !this.isScrubbing && this.playing && this.videoEl.paused && this.videoEl.play().catch(() => {
      });
    }
    this.isScrubbing && !this.isLive && !this.isPlayheadInMainChunk() && (e.has("playheadMs") || e.has("isScrubbing") || e.has("scrubTrackReady") || e.has("scrubTrackStartMs") || e.has("scrubTrackEndMs")) && this.syncScrubVideoToPlayhead(), e.has("playing") && !this.isLive && !this.isScrubbing && this.videoEl && this.playbackUrl && (this.playing ? this.videoEl.play().catch(() => {
    }) : this.videoEl.pause());
  }
  isPlayheadInMainChunk() {
    return !!this.playbackUrl && this.hasVideoFrame && Ne(this.playheadMs, this.chunkStartMs, this.chunkEndMs);
  }
  isPlayheadInScrubTrack() {
    return !!this.scrubTrackUrl && this.scrubTrackReady && this.scrubTrackEndMs > this.scrubTrackStartMs && this.playheadMs >= this.scrubTrackStartMs && this.playheadMs <= this.scrubTrackEndMs;
  }
  shouldShowScrubPreview() {
    return this.isLive || !this.scrubTrackReady ? !1 : this.isScrubbing ? !this.isPlayheadInMainChunk() && this.isPlayheadInScrubTrack() : this.holdScrubFrame;
  }
  seekVideoElement(e, t, s) {
    if (!e || e.readyState < 1 || !Number.isFinite(e.duration) || e.duration <= 0)
      return;
    const i = Math.max(0, Math.min(e.duration, t));
    if (!(Math.abs(e.currentTime - i) < 0.04)) {
      if (e.seeking) {
        s === "main" ? this.pendingMainSeekSec = i : this.pendingScrubSeekSec = i;
        return;
      }
      s === "main" ? this.pendingMainSeekSec = null : this.pendingScrubSeekSec = null;
      try {
        const r = e;
        s === "scrub" && typeof r.fastSeek == "function" ? r.fastSeek(i) : e.currentTime = i;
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
    }, bs));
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
    e.playbackRate = V[this.speedIndex], e.muted = this.muted;
    const t = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1e3), s = () => {
      Number.isFinite(e.duration) && t > 0.25 && t < e.duration && (e.currentTime = t), this.playing && !this.isScrubbing && e.play().catch(() => {
      });
    };
    e.readyState >= 1 ? s() : e.addEventListener("loadedmetadata", s, { once: !0 });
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
      Math.min(V.length - 1, Math.round(e))
    );
    this.speedIndex = t, this.videoEl && (this.videoEl.playbackRate = V[this.speedIndex]);
  }
  toggleSpeedMenu() {
    this.speedMenuOpen = !this.speedMenuOpen, this.speedMenuOpen ? (this.cameraMenuOpen = !1, this.clearFsHideTimer()) : this.scheduleFsHide();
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
        const s = window.setTimeout(() => {
          !t && !this.isNativeFullscreenOnRoot && (t = !0, this.enterPseudoFullscreen());
        }, 300);
        e.requestFullscreen().then(() => {
          window.clearTimeout(s), !t && (t = !0, this.isNativeFullscreenOnRoot ? (this.isFullscreen = !0, this.pseudoFullscreen = !1, this.fsTimelineOpen = !1, this.revealFsControls(), this.notifyFullscreenChange()) : this.enterPseudoFullscreen());
        }).catch(() => {
          window.clearTimeout(s), !t && (t = !0, this.enterPseudoFullscreen());
        });
      } else
        this.enterPseudoFullscreen();
    }
  }
  // ---- Digital Zoom & Pan ----
  clampPan(e, t, s) {
    const i = this.viewportEl;
    if (!i || s <= 1) return { x: 0, y: 0 };
    const r = Math.max(0, (s - 1) * i.clientWidth / 2), a = Math.max(0, (s - 1) * i.clientHeight / 2);
    return {
      x: Math.max(-r, Math.min(r, e)),
      y: Math.max(-a, Math.min(a, t))
    };
  }
  setZoomAtPoint(e, t, s) {
    const i = Math.max(
      rt,
      Math.min(at, Math.round(e * 100) / 100)
    );
    if (i <= 1.02) {
      this.zoomScale = 1, this.panX = 0, this.panY = 0;
      return;
    }
    const r = this.viewportEl, a = this.zoomScale || 1, n = i / a;
    let o = this.panX * n, l = this.panY * n;
    if (r && t !== void 0 && s !== void 0) {
      const u = r.getBoundingClientRect(), c = t - (u.left + u.width / 2), d = s - (u.top + u.height / 2);
      o = c - (c - this.panX) * n, l = d - (d - this.panY) * n;
    }
    const p = this.clampPan(o, l, i);
    this.zoomScale = i, this.panX = p.x, this.panY = p.y;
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
    var t, s;
    if (!this.isMultiLiveGrid && !(e.pointerType === "mouse" && e.button !== 0)) {
      if (e.pointerType === "mouse" && this.videoPointers.clear(), this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoPointers.size >= 2) {
        if (this.lastVideoTapTime = 0, this.singleTapTimer && window.clearTimeout(this.singleTapTimer), this.videoDidMove = !0, !this.canZoomNow)
          return;
        const i = Array.from(this.videoPointers.values());
        this.videoPinchStartDist = Math.max(
          12,
          Math.hypot(i[1].x - i[0].x, i[1].y - i[0].y)
        ), this.videoPinchStartScale = this.zoomScale, this.videoPinchStartPanX = this.panX, this.videoPinchStartPanY = this.panY, this.videoPinchStartMidX = (i[0].x + i[1].x) / 2, this.videoPinchStartMidY = (i[0].y + i[1].y) / 2, this.videoGestureMode = "pinch", this.videoPanPointerId = null, this.isPanningVideo = !0;
        try {
          (t = this.viewportEl) == null || t.setPointerCapture(e.pointerId);
        } catch {
        }
        return;
      }
      if (this.videoGestureMode = "pan", this.videoPanPointerId = e.pointerId, this.videoPanStartX = e.clientX, this.videoPanStartY = e.clientY, this.videoPanOriginX = this.panX, this.videoPanOriginY = this.panY, this.videoDidMove = !1, this.canZoomNow && this.zoomScale > 1.02)
        try {
          (s = this.viewportEl) == null || s.setPointerCapture(e.pointerId);
        } catch {
        }
    }
  }
  handleViewportPointerMove(e) {
    var i;
    if (this.fullscreenActive && e.pointerType === "mouse" && this.revealFsControls(), e.pointerType === "mouse" && e.buttons === 0 && this.videoGestureMode !== "none") {
      this.handleViewportPointerCancel(e);
      return;
    }
    if (this.videoPointers.has(e.pointerId) && this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.videoGestureMode === "pinch" && this.videoPointers.size >= 2) {
      const r = Array.from(this.videoPointers.values()), a = Math.max(
        12,
        Math.hypot(r[1].x - r[0].x, r[1].y - r[0].y)
      ), n = (r[0].x + r[1].x) / 2, o = (r[0].y + r[1].y) / 2, l = Math.max(
        rt,
        Math.min(
          at,
          this.videoPinchStartScale * (a / this.videoPinchStartDist)
        )
      );
      if (l <= 1.02) {
        this.zoomScale = 1, this.panX = 0, this.panY = 0;
        return;
      }
      const p = this.viewportEl;
      if (p) {
        const u = p.getBoundingClientRect(), c = this.videoPinchStartMidX - (u.left + u.width / 2), d = this.videoPinchStartMidY - (u.top + u.height / 2), m = l / this.videoPinchStartScale, k = c - (c - this.videoPinchStartPanX) * m + (n - this.videoPinchStartMidX), x = d - (d - this.videoPinchStartPanY) * m + (o - this.videoPinchStartMidY), $ = this.clampPan(k, x, l);
        this.zoomScale = Math.round(l * 100) / 100, this.panX = $.x, this.panY = $.y;
      }
      return;
    }
    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId)
      return;
    const t = e.clientX - this.videoPanStartX, s = e.clientY - this.videoPanStartY;
    if (!this.canZoomNow || this.zoomScale <= 1.02) {
      !this.videoDidMove && Math.hypot(t, s) > 8 && (this.videoDidMove = !0);
      return;
    }
    if (!this.videoDidMove && Math.hypot(t, s) > 5) {
      this.videoDidMove = !0, this.isPanningVideo = !0;
      try {
        (i = this.viewportEl) == null || i.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    if (this.videoDidMove) {
      const r = this.clampPan(
        this.videoPanOriginX + t,
        this.videoPanOriginY + s,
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
    const s = Date.now();
    if (s - this.lastVideoTapTime < 280 && Math.hypot(e.clientX - this.lastVideoTapX, e.clientY - this.lastVideoTapY) < 40) {
      this.singleTapTimer && (window.clearTimeout(this.singleTapTimer), this.singleTapTimer = void 0), this.lastVideoTapTime = 0, this.canDoubleTapZoomNow && (this.zoomScale > 1.05 ? this.resetZoom() : this.setZoomAtPoint(vs, e.clientX, e.clientY), this.fullscreenActive && this.revealFsControls());
      return;
    }
    this.lastVideoTapTime = s, this.lastVideoTapX = e.clientX, this.lastVideoTapY = e.clientY;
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
    const t = (e == null ? void 0 : e.entity_id) ?? "", s = t ? (n = (a = this.hass) == null ? void 0 : a.states) == null ? void 0 : n[t] : void 0;
    if (typeof customElements < "u" && !!customElements.get("ha-camera-stream") && this.hass && s)
      return h`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${s}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    const r = ((o = s == null ? void 0 : s.attributes) == null ? void 0 : o.entity_picture) ?? "";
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
  renderZoomControls() {
    if (this.showLiveGrid && this.isLive && this.cameras.length > 1)
      return v;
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
              <path d=${y.magnifyPlus}></path>
            </svg>
          </button>
        </div>
      `;
    const e = `${Number(this.zoomScale.toFixed(1))}x`;
    return h`
      <div class="zoom-controls">
        <div class="zoom-pill" role="group" aria-label="Video zoom controls">
          <button
            type="button"
            class="zoom-pill-btn"
            ?disabled=${this.zoomScale <= rt}
            aria-label="Zoom out video"
            title="Zoom out"
            @click=${() => this.stepZoom(-0.5)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.zoomOut}></path>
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
            ?disabled=${this.zoomScale >= at}
            aria-label="Zoom in video"
            title="Zoom in"
            @click=${() => this.stepZoom(0.5)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.zoomIn}></path>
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
              <path d=${y.close}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
  popoverDirClass(e) {
    if (e === "middle_left") return "pop-right";
    if (e === "middle_right") return "pop-left";
    const t = e.startsWith("bottom_") ? "pop-up" : "pop-down", s = e.endsWith("_left") ? "align-left" : e.endsWith("_right") ? "align-right" : "align-center";
    return `${t} ${s}`;
  }
  renderLastEventPill() {
    if (!this.lastEvent) return null;
    const e = B(this.lastEvent), t = E[e] ?? E.motion, s = ns(this.lastEvent.start);
    return h`
      <div
        class="last-event-pill"
        style="--ev-color: ${t.color}"
        title=${`${t.label} at ${Ve(this.lastEvent.start)}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${t.iconPath}></path>
        </svg>
        <span>${t.label} • ${s}</span>
      </div>
    `;
  }
  renderCameraControl(e) {
    const t = this.camera, s = (t == null ? void 0 : t.name) || this.cardTitle || "UniFi Protect", i = this.cameras.length > 1, r = this.popoverDirClass(e);
    return i ? h`
      <div class="control-anchor">
        <button
          class="glass-pill"
          type="button"
          aria-haspopup="listbox"
          aria-expanded=${String(this.cameraMenuOpen)}
          aria-label="Switch camera"
          @pointerdown=${this.stopOverlayPointer}
          @click=${(a) => {
      a.stopPropagation(), this.cameraMenuOpen = !this.cameraMenuOpen, this.cameraMenuOpen ? (this.speedMenuOpen = !1, this.clearFsHideTimer(), this.clearCardTimers()) : (this.scheduleFsHide(), this.scheduleCardHide());
    }}
        >
          <span
            class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
          ></span>
          <span class="cam-name-text">${s}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${y.chevronDown}></path>
          </svg>
        </button>
        ${this.cameraMenuOpen ? h`
              <div
                class="camera-popover ${r}"
                role="listbox"
                @pointerdown=${(a) => a.stopPropagation()}
                @click=${(a) => a.stopPropagation()}
              >
                ${this.cameras.map(
      (a) => h`
                    <button
                      type="button"
                      role="option"
                      aria-selected=${String(
        a.camera_id === (t == null ? void 0 : t.camera_id)
      )}
                      class="camera-option ${a.camera_id === (t == null ? void 0 : t.camera_id) ? "active" : ""}"
                      @click=${() => this.emitSelectCamera(a.camera_id)}
                    >
                      <span class="camera-option-left">
                        <span
                          class="cam-status-dot ${a.is_connected ? "" : "offline"}"
                        ></span>
                        <span class="camera-option-name">${a.name}</span>
                      </span>
                    </button>
                  `
    )}
              </div>
            ` : v}
      </div>
    ` : h`
        <div class="glass-pill">
          <span
            class="cam-status-dot ${(t == null ? void 0 : t.is_connected) === !1 ? "offline" : ""}"
          ></span>
          <span class="cam-name-text">${s}</span>
        </div>
      `;
  }
  renderSpeedControl(e) {
    if (this.isLive) return null;
    const t = V[this.speedIndex], s = this.popoverDirClass(e);
    return h`
      <div class="control-anchor">
        <button
          type="button"
          class="speed-btn ${this.speedMenuOpen ? "active" : t !== 1 ? "modified" : ""}"
          aria-haspopup="dialog"
          aria-expanded=${String(this.speedMenuOpen)}
          @pointerdown=${this.stopOverlayPointer}
          @click=${(i) => {
      i.stopPropagation(), this.toggleSpeedMenu();
    }}
          title="Adjust playback speed"
          aria-label="Playback speed ${t}x"
        >
          ${t}x
        </button>
        ${this.speedMenuOpen ? h`
              <div
                class="speed-popover ${s}"
                role="dialog"
                aria-label="Playback speed selector"
                @pointerdown=${(i) => i.stopPropagation()}
                @click=${(i) => i.stopPropagation()}
              >
                <div class="speed-popover-header">
                  <span>Playback speed</span>
                  <span class="speed-current-badge">${t}x</span>
                </div>

                <div class="speed-slider-shell">
                  <div class="speed-track-bg"></div>
                  <div
                    class="speed-track-fill"
                    style="width: ${(this.speedIndex / (V.length - 1) * 100).toFixed(2)}%"
                  ></div>
                  ${V.map(
      (i, r) => h`
                      <span
                        class="speed-notch-dot ${r <= this.speedIndex ? "passed" : ""} ${r === this.speedIndex ? "selected" : ""}"
                        style="left: ${(r / (V.length - 1) * 100).toFixed(2)}%"
                      ></span>
                    `
    )}
                  <input
                    class="speed-range"
                    type="range"
                    min="0"
                    max=${String(V.length - 1)}
                    step="1"
                    .value=${String(this.speedIndex)}
                    aria-label="Playback speed"
                    aria-valuetext="${t}x"
                    @input=${(i) => this.setSpeedIndex(
      Number(i.target.value)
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
          <path d=${y.download}></path>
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
            d=${this.muted ? y.volumeOff : y.volumeHigh}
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
            d=${e ? y.fullscreenExit : y.fullscreen}
          ></path>
        </svg>
      </button>
    `;
  }
  renderControlItem(e, t) {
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
        return this.renderFullscreenButton(!1);
      case "zoom":
        return this.isMultiLiveGrid || !this.canZoomNow && this.zoomScale <= 1.02 ? null : h`
          <div
            @pointerdown=${this.stopOverlayPointer}
            @click=${(s) => s.stopPropagation()}
          >
            ${this.renderZoomControls()}
          </div>
        `;
      case "speed":
        return this.renderSpeedControl(t);
      case "download":
        return this.renderDownloadButton();
      default:
        return null;
    }
  }
  collectZoneTemplates(e, t) {
    return (e[t] ?? []).map((i) => this.renderControlItem(i, t)).filter((i) => i !== null);
  }
  renderZoneSlot(e, t) {
    const s = this.collectZoneTemplates(e, t);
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
    const e = this.camera, t = this.isMultiLiveGrid, s = this.fullscreenActive, i = this.zoomScale > 1.02, r = !t && this.shouldShowScrubPreview(), a = this.isScrubbing && (this.isPlayheadInMainChunk() || this.isPlayheadInScrubTrack()), n = this.isScrubbing ? "SCRUBBING" : this.playing ? "PLAYBACK" : "PAUSED", o = this.cardControlsVisible || this.cameraMenuOpen || this.speedMenuOpen;
    let l = {};
    if (!s) {
      const d = as(
        this.inactiveControls,
        this.activeControls,
        o
      );
      i && !t && !K(d, "zoom") ? l = {
        ...d,
        bottom_right: [...d.bottom_right ?? [], "zoom"]
      } : l = d;
    }
    const p = !s && (this.collectZoneTemplates(l, "top_left").length > 0 || this.collectZoneTemplates(l, "top_center").length > 0 || this.collectZoneTemplates(l, "top_right").length > 0), u = !s && (this.collectZoneTemplates(l, "bottom_left").length > 0 || this.collectZoneTemplates(l, "bottom_center").length > 0 || this.collectZoneTemplates(l, "bottom_right").length > 0), c = !s && this.aspectRatio !== "auto" && Vt[this.aspectRatio] ? `aspect-ratio: ${Vt[this.aspectRatio]};` : "";
    return h`
      <div
        class="player-root ${!s && this.aspectRatio === "auto" ? "ratio-auto" : ""} ${s ? "is-fullscreen" : ""} ${this.pseudoFullscreen ? "pseudo-fullscreen" : ""} ${s && !this.fsControlsVisible ? "hud-hidden" : ""}"
        style=${c}
        @pointerenter=${this.handleRootPointerEnter}
        @pointermove=${this.handleRootPointerMove}
        @pointerleave=${this.handleRootPointerLeave}
      >
        ${this.cameraMenuOpen || this.speedMenuOpen ? h`<div
              class="popover-backdrop"
              @pointerdown=${(d) => d.stopPropagation()}
              @click=${(d) => {
      d.stopPropagation(), this.cameraMenuOpen = !1, this.speedMenuOpen = !1, this.scheduleFsHide(), this.scheduleCardHide();
    }}
            ></div>` : v}

        ${s ? h`
              <div
                class="top-overlay"
                @pointerenter=${this.onOverlayPointerEnter}
                @pointerleave=${this.onOverlayPointerLeave}
              >
                <div class="cam-selector-wrap">
                  ${this.renderCameraControl("top_left")}
                </div>
                <div class="action-cluster">
                  ${this.renderSpeedControl("top_right") ?? v}
                  ${this.renderDownloadButton() ?? v}
                  ${this.renderAudioButton()}
                  ${this.renderFullscreenButton(!0)}
                </div>
              </div>
            ` : h`
              ${p ? h`
                    <div class="overlay-row overlay-top">
                      ${this.renderZoneSlot(l, "top_left")}
                      ${this.renderZoneSlot(l, "top_center")}
                      ${this.renderZoneSlot(l, "top_right")}
                    </div>
                  ` : v}
              ${this.renderZoneSlot(l, "middle_left")}
              ${this.renderZoneSlot(l, "middle_right")}
              ${u ? h`
                    <div class="overlay-row overlay-bottom">
                      ${this.renderZoneSlot(l, "bottom_left")}
                      ${this.renderZoneSlot(l, "bottom_center")}
                      ${this.renderZoneSlot(l, "bottom_right")}
                    </div>
                  ` : v}
            `}

        <div
          class="media-viewport ${i ? "zoomed" : ""} ${this.isPanningVideo ? "panning" : ""}"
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
      (d) => h`
                        <div
                          class="grid-tile ${d.camera_id === (e == null ? void 0 : e.camera_id) ? "active" : ""}"
                          @click=${() => this.emitSelectCamera(d.camera_id)}
                        >
                          ${this.renderHaStream(d)}
                          <span class="grid-tile-label">${d.name}</span>
                        </div>
                      `
    )}
                  </div>
                ` : this.isLive ? this.renderHaStream(e) : h`
                    <video
                      class="main-video"
                      .src=${this.playbackUrl ?? ""}
                      poster=${Ut}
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
                    poster=${Ut}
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
                  <path d=${y.alertCircle}></path>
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

        ${s ? h`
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
                          <span>${n}</span>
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
                        <path d=${y.skipPrevious}></path>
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
                        <path d=${y.rewind10}></path>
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
                                d=${this.playing ? y.pause : y.play}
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
                        <path d=${y.forward10}></path>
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
                        <path d=${y.skipNext}></path>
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
                        <path d=${y.timeline}></path>
                      </svg>
                    </button>
                  </div>

                  ${this.renderZoomControls()}
                </div>
              </div>
            ` : v}
      </div>
    `;
  }
};
b.styles = D`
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

    .overlay-top {
      top: 10px;
      align-items: flex-start;
    }

    .overlay-bottom {
      bottom: 10px;
      align-items: flex-end;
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
    }

    .slot-middle_right {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      align-items: flex-end;
      z-index: 5;
    }

    .control-anchor {
      position: relative;
      display: inline-flex;
      align-items: center;
      max-width: 100%;
    }

    .camera-popover.pop-down,
    .speed-popover.pop-down {
      top: calc(100% + 6px);
      bottom: auto;
    }

    .camera-popover.pop-up,
    .speed-popover.pop-up {
      bottom: calc(100% + 6px);
      top: auto;
    }

    .camera-popover.align-left,
    .speed-popover.align-left {
      left: 0;
      right: auto;
    }

    .camera-popover.align-center,
    .speed-popover.align-center {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }

    .camera-popover.align-right,
    .speed-popover.align-right {
      right: 0;
      left: auto;
    }

    .camera-popover.pop-right,
    .speed-popover.pop-right {
      left: calc(100% + 8px);
      right: auto;
      top: 50%;
      bottom: auto;
      transform: translateY(-50%);
    }

    .camera-popover.pop-left,
    .speed-popover.pop-left {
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
      min-height: 28px;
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
      box-sizing: border-box;
      white-space: nowrap;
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
        min-height: 24px;
        font-size: 10px;
        padding: 3px 8px;
      }
    }
  `;
g([
  f({ attribute: !1 })
], b.prototype, "hass", 2);
g([
  f({ attribute: !1 })
], b.prototype, "camera", 2);
g([
  f({ attribute: !1 })
], b.prototype, "cameras", 2);
g([
  f({ type: String })
], b.prototype, "cardTitle", 2);
g([
  f({ type: Boolean })
], b.prototype, "isLive", 2);
g([
  f({ type: Boolean })
], b.prototype, "playing", 2);
g([
  f({ type: Boolean })
], b.prototype, "showLiveGrid", 2);
g([
  f({ type: Number })
], b.prototype, "playheadMs", 2);
g([
  f({ type: String })
], b.prototype, "playbackUrl", 2);
g([
  f({ type: String })
], b.prototype, "downloadUrl", 2);
g([
  f({ type: String })
], b.prototype, "previewThumbnailUrl", 2);
g([
  f({ type: Number })
], b.prototype, "chunkStartMs", 2);
g([
  f({ type: Number })
], b.prototype, "chunkEndMs", 2);
g([
  f({ type: Boolean })
], b.prototype, "loadingChunk", 2);
g([
  f({ type: Boolean })
], b.prototype, "footageGap", 2);
g([
  f({ type: Boolean })
], b.prototype, "isScrubbing", 2);
g([
  f({ type: Number })
], b.prototype, "seekSeq", 2);
g([
  f({ type: String })
], b.prototype, "scrubTrackUrl", 2);
g([
  f({ type: Number })
], b.prototype, "scrubTrackStartMs", 2);
g([
  f({ type: Number })
], b.prototype, "scrubTrackEndMs", 2);
g([
  f({ type: String })
], b.prototype, "dataMode", 2);
g([
  f({ type: Number })
], b.prototype, "activeChannel", 2);
g([
  f({ attribute: !1 })
], b.prototype, "inactiveControls", 2);
g([
  f({ attribute: !1 })
], b.prototype, "activeControls", 2);
g([
  f({ attribute: !1 })
], b.prototype, "lastEvent", 2);
g([
  f({ type: Boolean })
], b.prototype, "enableZoom", 2);
g([
  f({ type: String })
], b.prototype, "aspectRatio", 2);
g([
  f({ type: Boolean })
], b.prototype, "hasTapAction", 2);
g([
  f({ type: Boolean })
], b.prototype, "hasDoubleTapAction", 2);
g([
  f({ type: String })
], b.prototype, "activeCameraId", 2);
g([
  f({ type: String })
], b.prototype, "mode", 2);
g([
  f({ attribute: !1 })
], b.prototype, "events", 2);
g([
  f({ attribute: !1 })
], b.prototype, "activeFilters", 2);
g([
  f({ type: String })
], b.prototype, "activeEventId", 2);
g([
  f({ type: Number })
], b.prototype, "viewStart", 2);
g([
  f({ type: Number })
], b.prototype, "viewEnd", 2);
g([
  f({ type: Number })
], b.prototype, "nowMs", 2);
g([
  f({ type: String })
], b.prototype, "activeZoom", 2);
g([
  S()
], b.prototype, "muted", 2);
g([
  S()
], b.prototype, "speedIndex", 2);
g([
  S()
], b.prototype, "cameraMenuOpen", 2);
g([
  S()
], b.prototype, "speedMenuOpen", 2);
g([
  S()
], b.prototype, "isFullscreen", 2);
g([
  S()
], b.prototype, "pseudoFullscreen", 2);
g([
  S()
], b.prototype, "fsTimelineOpen", 2);
g([
  S()
], b.prototype, "fsControlsVisible", 2);
g([
  S()
], b.prototype, "cardControlsVisible", 2);
g([
  S()
], b.prototype, "zoomScale", 2);
g([
  S()
], b.prototype, "panX", 2);
g([
  S()
], b.prototype, "panY", 2);
g([
  S()
], b.prototype, "isPanningVideo", 2);
g([
  S()
], b.prototype, "videoBuffering", 2);
g([
  S()
], b.prototype, "hasVideoFrame", 2);
g([
  S()
], b.prototype, "scrubTrackReady", 2);
g([
  S()
], b.prototype, "holdScrubFrame", 2);
g([
  ce(".main-video")
], b.prototype, "videoEl", 2);
g([
  ce(".scrub-preview-video")
], b.prototype, "scrubVideoEl", 2);
g([
  ce(".player-root")
], b.prototype, "rootEl", 2);
g([
  ce(".media-viewport")
], b.prototype, "viewportEl", 2);
b = g([
  T("upt-video-player")
], b);
function ys(e, t = "") {
  const s = `${e} ${t}`.toLowerCase();
  return s.includes("doorbell") || s.includes("ring") ? "ring" : s.includes("license_plate") || s.includes("vehicle_plate") ? "license_plate" : s.includes("face") ? "face" : s.includes("package") ? "package" : s.includes("person") || s.includes("human") ? "person" : s.includes("vehicle") || s.includes("car") ? "vehicle" : s.includes("animal") || s.includes("pet") ? "animal" : s.includes("audio") || s.includes("speak") || s.includes("bark") || s.includes("cry") || s.includes("alarm") ? "audio" : s.includes("motion") ? "motion" : null;
}
function xs(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e < 1e11 ? Math.round(e * 1e3) : Math.round(e);
  if (typeof e == "string") {
    const t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
  }
  return null;
}
class ws {
  constructor(t) {
    this.hass = t, this.mode = "basic", this.sensorMap = /* @__PURE__ */ new Map(), this.mediaClipCache = null;
  }
  async initialize(t) {
    var n, o;
    let s = [];
    try {
      s = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
    } catch {
      s = [];
    }
    const i = new Map(s.map((l) => [l.entity_id, l])), r = t.length > 0 ? t : Object.keys(this.hass.states).filter((l) => l.startsWith("camera.")), a = [];
    this.sensorMap.clear();
    for (const l of r) {
      const p = this.hass.states[l], u = i.get(l), c = (u == null ? void 0 : u.device_id) ?? null, d = String(
        ((n = p == null ? void 0 : p.attributes) == null ? void 0 : n.friendly_name) ?? (u == null ? void 0 : u.name) ?? (u == null ? void 0 : u.original_name) ?? l
      ), m = [], k = [];
      for (const x of s) {
        if (c && x.device_id !== c) continue;
        if (!c) {
          const w = l.replace(/^camera\./, "").split("_")[0];
          if (!x.entity_id.includes(w)) continue;
        }
        if (!x.entity_id.startsWith("binary_sensor.") && !x.entity_id.startsWith("event."))
          continue;
        const $ = ((o = this.hass.states[x.entity_id]) == null ? void 0 : o.attributes) ?? {}, z = ys(
          x.entity_id,
          String($.friendly_name ?? x.original_name ?? "")
        );
        z && (m.push({ entityId: x.entity_id, type: z }), k.includes(z) || k.push(z));
      }
      this.sensorMap.set(l, m), a.push({
        camera_id: l,
        entity_id: l,
        entity_ids: [l],
        name: d,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: (p == null ? void 0 : p.state) !== "unavailable",
        is_recording: (p == null ? void 0 : p.state) === "recording",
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
    return a;
  }
  async getEvents(t, s, i, r) {
    var p;
    const a = /* @__PURE__ */ new Map();
    for (const u of t)
      for (const c of this.sensorMap.get(u) ?? [])
        (!r || r.length === 0 || r.includes(c.type)) && a.set(c.entityId, { cameraId: u, type: c.type });
    const n = Array.from(a.keys());
    if (n.length === 0) return [];
    let o = {};
    try {
      o = await this.hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(s).toISOString(),
        end_time: new Date(i).toISOString(),
        entity_ids: n,
        minimal_response: !1,
        significant_changes_only: !1
      });
    } catch {
      return [];
    }
    const l = [];
    for (const [u, c] of Object.entries(o)) {
      const d = a.get(u);
      if (!d || !Array.isArray(c)) continue;
      let m = null;
      for (let k = 0; k < c.length; k++) {
        const x = c[k], $ = xs(x.lc ?? x.lu ?? ((p = x.a) == null ? void 0 : p.last_triggered));
        if ($ !== null) {
          if (u.startsWith("event.")) {
            x.s && x.s !== "unavailable" && x.s !== "unknown" && l.push({
              id: `${u}_${$}`,
              camera_id: d.cameraId,
              entity_id: d.cameraId,
              type: d.type,
              smart_detect_types: d.type === "motion" ? [] : [d.type],
              start: $,
              end: $ + 15e3,
              score: null,
              thumbnail_url: null
            });
            continue;
          }
          x.s === "on" ? m === null && (m = $) : m !== null && (l.push({
            id: `${u}_${m}`,
            camera_id: d.cameraId,
            entity_id: d.cameraId,
            type: d.type,
            smart_detect_types: d.type === "motion" ? [] : [d.type],
            start: m,
            end: Math.max(m + 5e3, $),
            score: null,
            thumbnail_url: null
          }), m = null);
        }
      }
      m !== null && l.push({
        id: `${u}_${m}`,
        camera_id: d.cameraId,
        entity_id: d.cameraId,
        type: d.type,
        smart_detect_types: d.type === "motion" ? [] : [d.type],
        start: m,
        end: Math.min(i, m + 2e4),
        score: null,
        thumbnail_url: null
      });
    }
    return l.sort((u, c) => u.start - c.start), l;
  }
  async _loadProtectMediaClips() {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt)
      return this.mediaClipCache.clips;
    const t = [], s = /* @__PURE__ */ new Set(), i = ["media-source://unifiprotect"];
    let r = 0;
    for (; i.length > 0 && r < 12; ) {
      r++;
      const a = i.shift();
      if (!s.has(a)) {
        s.add(a);
        try {
          const n = await this.hass.callWS({
            type: "media_source/browse_media",
            media_content_id: a
          });
          for (const o of n.children ?? [])
            o.can_play ? t.push({
              title: o.title,
              mediaContentId: o.media_content_id,
              startMs: _s(o.title)
            }) : o.can_expand && i.length < 20 && i.push(o.media_content_id);
        } catch {
        }
      }
    }
    return this.mediaClipCache = { expiresAt: Date.now() + 6e4, clips: t }, t;
  }
  async getVideoUrl(t, s, i, r, a, n) {
    if (n !== void 0) return null;
    const o = (a == null ? void 0 : a.start) ?? s;
    let p = (a == null ? void 0 : a.media_content_id) ?? null;
    if (!p) {
      const u = await this._loadProtectMediaClips(), c = t.name.toLowerCase().split(/\s+/).filter(Boolean);
      let d = 1 / 0;
      for (const m of u) {
        const k = m.title.toLowerCase();
        if (!(c.length === 0 || c.some((z) => k.includes(z)))) continue;
        const $ = m.startMs !== null ? Math.abs(m.startMs - o) : 6e4;
        $ < 300 * 1e3 && $ < d && (d = $, p = m.mediaContentId);
      }
    }
    if (!p) return null;
    try {
      const u = await this.hass.callWS({
        type: "media_source/resolve_media",
        media_content_id: p
      });
      return u != null && u.url ? {
        url: u.url,
        download_url: null,
        start: s,
        end: i,
        channel: r
      } : null;
    } catch {
      return null;
    }
  }
}
function _s(e) {
  const t = e.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!t) return null;
  const s = Date.parse(t[0].replace(" ", "T"));
  return Number.isNaN(s) ? null : s;
}
class $s {
  constructor(t) {
    this.hass = t, this.mode = "enhanced", this.status = null;
  }
  get isConnected() {
    var t;
    return !!((t = this.status) != null && t.connected);
  }
  async initialize(t) {
    const s = await this.hass.callWS({
      type: "unifi_protect_timeline/status"
    });
    if (this.status = s, t.length === 0)
      return s.cameras;
    const i = new Set(t), r = s.cameras.filter(
      (a) => a.entity_id && i.has(a.entity_id) || a.entity_ids.some((n) => i.has(n)) || i.has(a.camera_id)
    );
    return r.length === 0 ? s.cameras : r.sort((a, n) => {
      const o = t.findIndex(
        (p) => p === a.entity_id || a.entity_ids.includes(p) || p === a.camera_id
      ), l = t.findIndex(
        (p) => p === n.entity_id || n.entity_ids.includes(p) || p === n.camera_id
      );
      return o - l;
    });
  }
  async getEvents(t, s, i, r) {
    const a = {
      type: "unifi_protect_timeline/events",
      camera_ids: t,
      start: Math.round(s),
      end: Math.round(i)
    };
    return r && r.length > 0 && (a.types = r), (await this.hass.callWS(a)).events ?? [];
  }
  async getVideoUrl(t, s, i, r, a, n) {
    if (i <= s) return null;
    const o = {
      type: "unifi_protect_timeline/video_url",
      camera_id: t.camera_id,
      start: Math.round(s),
      end: Math.round(i),
      channel: r
    };
    return n !== void 0 && (o.fps = Math.round(n)), await this.hass.callWS(o);
  }
}
async function Ss(e, t) {
  const s = new $s(e);
  try {
    const a = await s.initialize(t);
    if (s.isConnected)
      return { source: s, cameras: a };
  } catch {
  }
  const i = new ws(e), r = await i.initialize(t);
  return { source: i, cameras: r };
}
const lt = /* @__PURE__ */ new Map();
function he(e) {
  const t = e == null ? void 0 : e.trim();
  if (!t)
    return new Zt();
  const s = lt.get(t);
  if (s)
    return s;
  const i = new Zt(t);
  return lt.set(t, i), i;
}
function ks() {
  return Array.from(lt.keys()).sort((e, t) => e.localeCompare(t));
}
class Zt {
  constructor(t) {
    this.subscribers = /* @__PURE__ */ new Map(), this.dataSource = null, this.mergedEntityIds = [], this.initializedEntityKey = null, this.needsReinit = !1, this.prefetchedChunk = null, this.prefetchingStartMs = null, this.tickTimer = null, this.eventFetchTimer = null, this.scrubTrackTimer = null, this.lastEventFetchKey = "", this.lastScrubTrackKey = "", this.loadPlaybackSeq = 0, this.scrubTrackSeq = 0, this.userAdjustedWindow = !1, this.hasExplicitZoom = !1, this.drawerInitialized = !1, this.collapsedInitialized = !1, this.syncGroup = t;
    const s = Date.now(), i = F["1h"], r = I(s, i);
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
      nowMs: s,
      spanMs: i,
      viewStart: r.start,
      viewEnd: r.end,
      playheadMs: s,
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
  attachSubscriber(t, s, i) {
    return this.subscribers.set(t, { opts: { ...s }, listener: i }), this.reconcileConfig(), this.syncTimers(), this.maybeEnsureDataSource(), this.maybeFetchEventsIfNeeded(), this.maybeFetchScrubTrackIfNeeded(), () => {
      this.subscribers.delete(t), this.subscribers.size === 0 ? this.clearAllTimers() : (this.reconcileConfig(), this.syncTimers());
    };
  }
  updateSubscriber(t, s) {
    const i = this.subscribers.get(t);
    i && (i.opts = { ...s }, this.reconcileConfig(), this.syncTimers(), this.maybeEnsureDataSource(), this.maybeFetchEventsIfNeeded(), this.maybeFetchScrubTrackIfNeeded());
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
    let s = "single", i = "auto", r, a = !1, n = this._state;
    for (const { opts: p } of this.subscribers.values()) {
      p.hass && (r = p.hass);
      for (const u of p.entityIds) {
        const c = u == null ? void 0 : u.trim();
        c && !t.includes(c) && t.push(c);
      }
      if (p.mode === "multi" && (s = "multi"), p.playbackQuality && p.playbackQuality !== "auto" && i === "auto" && (i = p.playbackQuality), !this.userAdjustedWindow && p.defaultZoom && !this.hasExplicitZoom) {
        const u = F[p.defaultZoom] ?? F["1h"], c = Date.now(), d = n.isLive ? c : n.playheadMs, m = I(d, u);
        this.hasExplicitZoom = !0, n = {
          ...n,
          activeZoom: p.defaultZoom,
          spanMs: u,
          nowMs: c,
          viewStart: m.start,
          viewEnd: m.end,
          playheadMs: d
        }, a = !0;
      }
      !this.drawerInitialized && typeof p.drawerOpen == "boolean" && (this.drawerInitialized = !0, n = { ...n, drawerOpen: p.drawerOpen }, a = !0), !this.collapsedInitialized && typeof p.timelineCollapsed == "boolean" && (this.collapsedInitialized = !0, n = {
        ...n,
        timelineCollapsed: p.timelineCollapsed
      }, a = !0);
    }
    r && (this.hass = r);
    const o = s !== n.mode, l = i !== n.playbackQuality;
    this.mergedEntityIds = t, (o || l) && (n = {
      ...n,
      mode: s,
      playbackQuality: i
    }, o && (this.lastEventFetchKey = ""), a = !0), a && (this._state = n, this.notify());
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
    const t = this.hass, s = [...this.mergedEntityIds], i = s.join(",");
    this.needsReinit = !1, this.initializedEntityKey = i, this.setState({ initializing: !0 });
    try {
      const { source: r, cameras: a } = await Ss(t, s);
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
    return ut(this._state.events, this._state.activeFilters);
  }
  getWindowEvents() {
    const t = Math.min(this._state.viewEnd, this._state.nowMs);
    return this.getFilteredEvents().filter(
      (s) => s.end >= this._state.viewStart && s.start <= t
    );
  }
  getDisplayEvents(t = !0) {
    const s = this.getFilteredEvents(), i = Math.min(this._state.viewEnd, this._state.nowMs), r = s.filter(
      (n) => n.end >= this._state.viewStart && n.start <= i
    ), a = r.length > 0 ? r : s;
    return t ? Xi(a) : a;
  }
  getLatestEvent(t) {
    const s = t ? this._state.events.filter(
      (i) => i.camera_id === t || i.entity_id === t
    ) : this._state.events;
    return s.length === 0 ? null : s.reduce((i, r) => r.start > i.start ? r : i);
  }
  getActiveEventThumb(t, s = []) {
    var o, l, p, u, c;
    const i = this.getActiveCamera(), r = this._state.activeEventId, a = r ? ((o = this._state.events.find((d) => d.id === r)) == null ? void 0 : o.thumbnail_url) ?? ((l = s.find((d) => d.id === r)) == null ? void 0 : l.thumbnail_url) : null;
    return a || ((i != null && i.entity_id ? (c = (u = (p = t == null ? void 0 : t.states) == null ? void 0 : p[i.entity_id]) == null ? void 0 : u.attributes) == null ? void 0 : c.entity_picture : void 0) ?? null);
  }
  handleClockTick() {
    const t = Date.now();
    if (this._state.isLive) {
      const s = I(t, this._state.spanMs);
      this.setState({
        nowMs: t,
        playheadMs: t,
        viewStart: s.start,
        viewEnd: s.end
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
    const s = Date.now(), i = Bi(this._state.viewStart, this._state.viewEnd, s);
    if (!i) return;
    const r = t.scrub_channel ?? t.high_channel ?? 0, a = `${t.camera_id}:${i.start}:${i.end}:${r}:${i.fps}`;
    if (a === this.lastScrubTrackKey) return;
    this.lastScrubTrackKey = a;
    const n = ++this.scrubTrackSeq;
    try {
      const o = await this.dataSource.getVideoUrl(
        t,
        i.start,
        i.end,
        r,
        void 0,
        i.fps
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
    var l;
    if (!this.dataSource || this._state.cameras.length === 0 || !this.anySubscriberNeedsEvents())
      return;
    const t = this._state.mode === "multi" ? this._state.cameras.map((p) => p.camera_id) : [((l = this.getActiveCamera()) == null ? void 0 : l.camera_id) ?? this._state.cameras[0].camera_id], s = this._state.viewEnd - this._state.viewStart, i = Math.min(
      7200 * 1e3,
      Math.max(1800 * 1e3, Math.round(s * 0.5))
    ), r = Math.max(0, Math.round(this._state.viewStart - i)), a = Math.round(
      Math.min(this._state.nowMs, this._state.viewEnd + i)
    ), n = `${t.join(",")}:${Math.floor(r / 3e4)}:${Math.floor(
      a / 3e4
    )}`;
    if (n === this.lastEventFetchKey) return;
    this.lastEventFetchKey = n;
    const o = await this.dataSource.getEvents(t, r, a);
    this.setState({ events: mt(o) });
  }
  async loadPlaybackAt(t, s, i) {
    const r = this.getActiveCamera();
    if (!this.dataSource || !r) return;
    const a = Date.now();
    if (U(t, a)) {
      this.returnToLive();
      return;
    }
    const n = Ht(
      s,
      this._state.playbackQuality,
      r
    );
    if (this._state.dataMode === "enhanced" && !this._state.isLive && this._state.playbackUrl && this._state.activeChannel === n && Ne(
      t,
      this._state.chunkStartMs,
      this._state.chunkEndMs
    )) {
      const u = I(t, this._state.spanMs);
      this.setState({
        nowMs: a,
        playing: !0,
        playheadMs: t,
        activeEventId: (i == null ? void 0 : i.id) ?? null,
        viewStart: u.start,
        viewEnd: u.end,
        footageGap: !1,
        loadingChunk: !1,
        seekSeq: this._state.seekSeq + 1
      }), this.maybePrefetchNext(t);
      return;
    }
    if (this._state.dataMode === "enhanced" && this.prefetchedChunk && this.prefetchedChunk.channel === n && Ne(
      t,
      this.prefetchedChunk.start,
      this.prefetchedChunk.end
    )) {
      const u = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const c = I(t, this._state.spanMs);
      this.setState({
        nowMs: a,
        isLive: !1,
        playing: !0,
        playheadMs: t,
        activeEventId: (i == null ? void 0 : i.id) ?? null,
        viewStart: c.start,
        viewEnd: c.end,
        playbackUrl: u.url,
        downloadUrl: u.download_url,
        chunkStartMs: u.start,
        chunkEndMs: u.end,
        activeChannel: u.channel,
        footageGap: !1,
        loadingChunk: !1
      }), this.syncTimers(), this.maybePrefetchNext(t);
      return;
    }
    const o = Lt(t, a, Ni);
    if (!o) {
      this.returnToLive();
      return;
    }
    const l = ++this.loadPlaybackSeq, p = I(t, this._state.spanMs);
    this.prefetchedChunk = null, this.prefetchingStartMs = null, this.setState({
      nowMs: a,
      isLive: !1,
      playing: !0,
      playheadMs: t,
      activeEventId: (i == null ? void 0 : i.id) ?? null,
      viewStart: p.start,
      viewEnd: p.end,
      activeChannel: n,
      loadingChunk: !0,
      footageGap: !1
    }), this.syncTimers();
    try {
      const u = await this.dataSource.getVideoUrl(
        r,
        o.start,
        o.end,
        n,
        i
      );
      if (l !== this.loadPlaybackSeq || this._state.isLive)
        return;
      if (!u || !u.url) {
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
        playbackUrl: u.url,
        downloadUrl: u.download_url,
        chunkStartMs: u.start,
        chunkEndMs: u.end,
        activeChannel: u.channel,
        footageGap: !1
      });
    } catch {
      if (l !== this.loadPlaybackSeq || this._state.isLive)
        return;
      this.setState({
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        footageGap: !0
      });
    } finally {
      l === this.loadPlaybackSeq && this.setState({ loadingChunk: !1 });
    }
  }
  async maybePrefetchNext(t) {
    const s = this.getActiveCamera();
    if (!this.dataSource || !s || !this._state.chunkEndMs || !ji(t, this._state.chunkEndMs, Date.now()) || this.prefetchedChunk && this.prefetchedChunk.start === this._state.chunkEndMs || this.prefetchingStartMs === this._state.chunkEndMs) return;
    const i = Lt(
      this._state.chunkEndMs,
      Date.now(),
      ai
    );
    if (!i) return;
    this.prefetchingStartMs = i.start;
    const r = Ht(
      "play",
      this._state.playbackQuality,
      s
    );
    try {
      const a = await this.dataSource.getVideoUrl(
        s,
        i.start,
        i.end,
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
    const s = I(t, this._state.spanMs);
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
      viewStart: s.start,
      viewEnd: s.end
    }), this.syncTimers(), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(300);
  }
  selectCamera(t) {
    if (!t || t === this._state.activeCameraId) return;
    this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null;
    const s = this.resetScrubTrack();
    this.setState({
      activeCameraId: t,
      activeEventId: null,
      isScrubbing: !1,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...s
    }), this.fetchEventsImmediate(), this.scheduleScrubTrackFetch(200), this._state.isLive || this.loadPlaybackAt(this._state.playheadMs, "play");
  }
  zoom(t) {
    this.userAdjustedWindow = !0;
    const s = Math.max(
      ie,
      Math.min(xe, t)
    ), i = this._state.isLive ? this._state.nowMs : this._state.playheadMs, r = I(i, s), a = W.find(
      (n) => Math.abs(F[n] - s) < 2e3
    ) ?? null;
    this.setState({
      spanMs: s,
      viewStart: r.start,
      viewEnd: r.end,
      activeZoom: a
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(550);
  }
  selectZoomPreset(t) {
    this.zoom(F[t]);
  }
  stepZoom(t) {
    const s = this._state.spanMs;
    if (t === "in") {
      const n = W.find(
        (o) => F[o] < s - 2e3
      ) ?? W[W.length - 1];
      this.zoom(F[n]);
      return;
    }
    const r = [...W].reverse().find((a) => F[a] > s + 2e3) ?? W[0];
    this.zoom(F[r]);
  }
  scrubMove(t) {
    this.userAdjustedWindow = !0;
    const s = Math.min(this._state.nowMs, Math.max(0, t)), i = I(s, this._state.spanMs), r = this._state.dataMode === "enhanced" && !!this._state.playbackUrl && Ne(
      s,
      this._state.chunkStartMs,
      this._state.chunkEndMs
    );
    this.setState({
      isScrubbing: !0,
      isLive: !1,
      activeEventId: null,
      footageGap: !1,
      playheadMs: s,
      viewStart: i.start,
      viewEnd: i.end,
      seekSeq: r ? this._state.seekSeq + 1 : this._state.seekSeq
    }), this.syncTimers(), this.scheduleEventFetch(), this._state.dataMode === "enhanced" && !r && (!this._state.scrubTrackUrl || s < this._state.scrubTrackStartMs || s > this._state.scrubTrackEndMs) && this.scheduleScrubTrackFetch(450);
  }
  scrubEnd(t) {
    const s = Date.now(), i = Math.min(s, Math.max(0, t));
    if (this.setState({ isScrubbing: !1, nowMs: s }), U(i, s)) {
      this.returnToLive();
      return;
    }
    this.scheduleScrubTrackFetch(300), this.loadPlaybackAt(i, "play");
  }
  seekTime(t, s) {
    const i = { isScrubbing: !1 };
    s && s !== this._state.activeCameraId && (this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null, Object.assign(i, {
      activeCameraId: s,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...this.resetScrubTrack()
    }));
    const r = Date.now(), a = Math.min(r, Math.max(0, t));
    if (U(a, r)) {
      Object.keys(i).length > 1 && this.setState(i), this.returnToLive();
      return;
    }
    const n = I(a, this._state.spanMs);
    this.setState({
      ...i,
      nowMs: r,
      playheadMs: a,
      viewStart: n.start,
      viewEnd: n.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(a, "play");
  }
  selectEvent(t) {
    const s = { isScrubbing: !1 };
    t.camera_id && t.camera_id !== this._state.activeCameraId && (this.lastEventFetchKey = "", this.prefetchedChunk = null, this.prefetchingStartMs = null, Object.assign(s, {
      activeCameraId: t.camera_id,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...this.resetScrubTrack()
    }));
    const i = I(t.start, this._state.spanMs);
    this.setState({
      ...s,
      activeEventId: t.id,
      playheadMs: t.start,
      viewStart: i.start,
      viewEnd: i.end
    }), this.scheduleEventFetch(), this.scheduleScrubTrackFetch(450), this.loadPlaybackAt(t.start, "play", t);
  }
  stepEvent(t) {
    const s = this.getActiveCamera(), i = this._state.mode === "multi" || !s ? this._state.events : this._state.events.filter((a) => a.camera_id === s.camera_id), r = Qi(
      i,
      this._state.isLive ? this._state.nowMs : this._state.playheadMs,
      t,
      this._state.activeFilters
    );
    r && this.selectEvent(r);
  }
  skipSeconds(t) {
    const s = Date.now(), i = this._state.isLive ? this._state.nowMs : this._state.playheadMs, r = Math.min(s, Math.max(0, i + t * 1e3));
    if (U(r, s)) {
      this.returnToLive();
      return;
    }
    const a = I(r, this._state.spanMs);
    this.setState({
      isScrubbing: !1,
      nowMs: s,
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
    if (U(t, Date.now())) {
      this.returnToLive();
      return;
    }
    const s = I(t, this._state.spanMs);
    this.setState({
      playheadMs: t,
      viewStart: s.start,
      viewEnd: s.end
    }), this.maybePrefetchNext(t);
  }
  reportChunkEnded(t) {
    const s = Date.now();
    if (U(t, s)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === t) {
      const i = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const r = I(i.start, this._state.spanMs);
      this.setState({
        playbackUrl: i.url,
        downloadUrl: i.download_url,
        chunkStartMs: i.start,
        chunkEndMs: i.end,
        playheadMs: i.start,
        viewStart: r.start,
        viewEnd: r.end,
        activeChannel: i.channel
      });
      return;
    }
    this.loadPlaybackAt(t, "play");
  }
  reportVideoError() {
    this.setState({ footageGap: !0 });
  }
}
const pe = D`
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
var Ms = Object.defineProperty, Cs = Object.getOwnPropertyDescriptor, We = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Cs(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Ms(t, s, r), r;
};
let oe = class extends P {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-camera-card"
    }, this.isFullscreen = !1, this.subscriberId = `upt_cam_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new oi(
      (e) => {
        const t = this.getActiveEntityId();
        ft(this, t, e, {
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
      camera: Ye(e),
      aspect_ratio: "16:9",
      inactive_controls: {},
      active_controls: {},
      enable_zoom: !0
    };
  }
  setConfig(e) {
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      aspect_ratio: "16:9",
      enable_zoom: !0,
      ...e
    }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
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
    return Ge(this.config, {
      inactive: si,
      active: ri
    });
  }
  wantsLastEvent() {
    const { inactive: e, active: t } = this.getResolvedControls();
    return K(e, "last_event") || K(t, "last_event");
  }
  getConfiguredEntityIds() {
    var s;
    const e = [];
    if (this.config.show_live_grid) {
      for (const i of this.config.cameras ?? [])
        i && !e.includes(i) && e.push(i);
      return e.length === 0 && this.config.camera && e.push(this.config.camera), e;
    }
    const t = this.config.camera ?? ((s = this.config.cameras) == null ? void 0 : s[0]);
    return t && e.push(t), e;
  }
  needsSession() {
    var s, i;
    const e = !!((s = this.config.sync_group) != null && s.trim()), t = !!(this.config.show_live_grid && (((i = this.config.cameras) == null ? void 0 : i.length) ?? 0) > 1);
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
    var s, i, r;
    this.isFullscreen = e;
    const t = !!((s = this.config.sync_group) != null && s.trim()) || this.wantsLastEvent() || !!(this.config.show_live_grid && (((i = this.config.cameras) == null ? void 0 : i.length) ?? 0) > 1);
    !e && !t && ((r = this.session) == null || r.returnToLive()), this.syncSessionAttachment();
  }
  syncSessionAttachment() {
    if (this.isConnected) {
      if (!this.needsSession()) {
        this.detachSession();
        return;
      }
      this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    var s, i, r, a;
    const e = this.config.camera ?? ((s = this.config.cameras) == null ? void 0 : s[0]) ?? "";
    if (!e) return;
    const t = (r = (i = this.hass) == null ? void 0 : i.states) == null ? void 0 : r[e];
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
    var u, c;
    const e = (u = this.session) == null ? void 0 : u.state, t = this.getActiveCamera(), s = (c = e == null ? void 0 : e.cameras) != null && c.length ? e.cameras : t ? [t] : [], i = this.getResolvedControls(), r = this.wantsLastEvent(), a = L(this.config.tap_action), n = L(this.config.double_tap_action), o = a || L(this.config.hold_action) || n, l = r && this.session ? this.session.getLatestEvent(t == null ? void 0 : t.camera_id) : null, p = this.session ? this.session.getActiveEventThumb(this.hass) : null;
    return h`
      <ha-card class="card-shell camera-shell">
        <div
          class="camera-tap-surface ${o && !this.isFullscreen ? "clickable" : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${t}
            .cameras=${s}
            .isLive=${(e == null ? void 0 : e.isLive) ?? !0}
            .playing=${(e == null ? void 0 : e.playing) ?? !0}
            .showLiveGrid=${!!(this.config.show_live_grid && s.length > 1)}
            .playheadMs=${(e == null ? void 0 : e.playheadMs) ?? Date.now()}
            .playbackUrl=${(e == null ? void 0 : e.playbackUrl) ?? null}
            .downloadUrl=${(e == null ? void 0 : e.downloadUrl) ?? null}
            .previewThumbnailUrl=${p}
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
            .inactiveControls=${i.inactive}
            .activeControls=${i.active}
            .enableZoom=${this.config.enable_zoom !== !1}
            .lastEvent=${l}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .hasTapAction=${a}
            .hasDoubleTapAction=${n}
            @fullscreen-change=${(d) => this.handleFullscreenChange(d.detail.fullscreen)}
            @return-to-live=${() => {
      var d;
      return (d = this.session) == null ? void 0 : d.returnToLive();
    }}
            @toggle-play-pause=${() => {
      var d;
      return (d = this.session) == null ? void 0 : d.togglePlayPause();
    }}
            @skip-seconds=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.skipSeconds(d.detail.deltaSeconds);
    }}
            @step-event=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.stepEvent(d.detail.direction);
    }}
            @zoom-change=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.zoom(d.detail.targetSpanMs);
    }}
            @select-zoom=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.zoom(F[d.detail.preset]);
    }}
            @step-zoom=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.stepZoom(d.detail.direction);
    }}
            @scrub-move=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.scrubMove(d.detail.playheadMs);
    }}
            @scrub-end=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.scrubEnd(d.detail.playheadMs);
    }}
            @seek-time=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.seekTime(d.detail.playheadMs, d.detail.cameraId);
    }}
            @select-event=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.selectEvent(d.detail.event);
    }}
            @select-camera=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.selectCamera(d.detail.cameraId);
    }}
            @playback-progress=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.reportPlaybackProgress(d.detail.playheadMs);
    }}
            @chunk-ended=${(d) => {
      var m;
      return (m = this.session) == null ? void 0 : m.reportChunkEnded(d.detail.chunkEndMs);
    }}
            @video-error=${() => {
      var d;
      return (d = this.session) == null ? void 0 : d.reportVideoError();
    }}
          ></upt-video-player>
        </div>
      </ha-card>
    `;
  }
};
oe.styles = [
  pe,
  D`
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
We([
  f({ attribute: !1 })
], oe.prototype, "hass", 2);
We([
  S()
], oe.prototype, "config", 2);
We([
  S()
], oe.prototype, "isFullscreen", 2);
oe = We([
  T("unifi-protect-camera-card")
], oe);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-camera-card") || window.customCards.push({
  type: "unifi-protect-camera-card",
  name: "UniFi Protect Camera",
  description: "Minimal blank-by-default UniFi Protect live viewer with optional badges, controls, Bubble Card-ready actions, and sync_group support.",
  preview: !0
});
var Ts = Object.defineProperty, Es = Object.getOwnPropertyDescriptor, vt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Es(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Ts(t, s, r), r;
};
let ke = class extends P {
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
              <path d=${y.skipPrevious}></path>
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
              <path d=${y.rewind10}></path>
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
                      d=${this.playing ? y.pause : y.play}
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
              <path d=${y.forward10}></path>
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
              <path d=${y.skipNext}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
};
ke.styles = D`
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
vt([
  f({ type: Boolean })
], ke.prototype, "isLive", 2);
vt([
  f({ type: Boolean })
], ke.prototype, "playing", 2);
ke = vt([
  T("upt-controls-bar")
], ke);
var Ps = Object.defineProperty, As = Object.getOwnPropertyDescriptor, bt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? As(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Ps(t, s, r), r;
};
let Me = class extends P {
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
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = { ...e }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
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
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
          @skip-seconds=${(s) => {
      var i;
      return (i = this.session) == null ? void 0 : i.skipSeconds(s.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var s;
      return (s = this.session) == null ? void 0 : s.togglePlayPause();
    }}
          @step-event=${(s) => {
      var i;
      return (i = this.session) == null ? void 0 : i.stepEvent(s.detail.direction);
    }}
        ></upt-controls-bar>
      </ha-card>
    `;
  }
};
Me.styles = [
  pe,
  D`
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
bt([
  f({ attribute: !1 })
], Me.prototype, "hass", 2);
bt([
  S()
], Me.prototype, "config", 2);
Me = bt([
  T("unifi-protect-controls-card")
], Me);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-controls-card") || window.customCards.push({
  type: "unifi-protect-controls-card",
  name: "UniFi Protect Controls",
  description: "Standalone 5-button playback transport dock synced via sync_group.",
  preview: !0
});
var zs = Object.defineProperty, Os = Object.getOwnPropertyDescriptor, O = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Os(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && zs(t, s, r), r;
};
let A = class extends P {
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
    const t = Math.max(0, e.scrollWidth - e.clientWidth), s = e.scrollLeft > 2, i = t > 2 && e.scrollLeft < t - 2;
    s !== this.canScrollLeft && (this.canScrollLeft = s), i !== this.canScrollRight && (this.canScrollRight = i);
  }
  scrollStripBy(e) {
    const t = this.filmstripEl;
    if (!t) return;
    const s = Math.max(180, Math.round(t.clientWidth * 0.75));
    t.scrollBy({ left: e * s, behavior: "smooth" });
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
    return "merged_types" in e && e.merged_types.length > 0 ? e.merged_types : de(e);
  }
  isEventActive(e) {
    return this.activeEventId ? e.id === this.activeEventId ? !0 : "member_event_ids" in e && e.member_event_ids.includes(this.activeEventId) : !1;
  }
  renderStripChips(e) {
    const t = e.length <= 2 ? e : e.slice(0, 1), s = e.length - t.length, i = e.map((r) => {
      var a;
      return ((a = E[r]) == null ? void 0 : a.label) ?? r;
    }).join(", ");
    return h`
      <div class="strip-tags-stack" title=${i}>
        ${t.map((r) => {
      const a = E[r] ?? E.motion;
      return h`
            <span class="strip-tag" style="background:${a.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${a.iconPath}></path>
              </svg>
              <span>${a.label}</span>
            </span>
          `;
    })}
        ${s > 0 ? h`<span class="strip-tag overflow">+${s}</span>` : v}
      </div>
    `;
  }
  renderListChips(e) {
    const t = e.length <= 3 ? e : e.slice(0, 2), s = e.length - t.length, i = e.map((r) => {
      var a;
      return ((a = E[r]) == null ? void 0 : a.label) ?? r;
    }).join(", ");
    return h`
      <div class="list-chips" title=${i}>
        ${t.map((r) => {
      const a = E[r] ?? E.motion;
      return h`
            <span class="list-chip" style="background:${a.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${a.iconPath}></path>
              </svg>
              <span>${a.label}</span>
            </span>
          `;
    })}
        ${s > 0 ? h`<span class="list-chip overflow">+${s}</span>` : v}
      </div>
    `;
  }
  render() {
    if (!this.visible) return v;
    const e = new Map(this.cameras.map((r) => [r.camera_id, r.name])), t = [...this.events].reverse(), s = this.maxEvents > 0 ? t.slice(0, this.maxEvents) : t, i = this.maxHeightPx > 0 ? `max-height: ${this.maxHeightPx}px;` : "max-height: none;";
    return h`
      <div class="detections-section ${this.standalone ? "standalone" : ""}">
        ${this.showHeader ? h`
              <div class="section-header">
                <div class="header-title">
                  <span>${this.headerTitle}</span>
                  <span class="count-badge">${s.length}</span>
                </div>

                <button
                  type="button"
                  class="mode-toggle-btn"
                  @click=${this.emitToggleMode}
                  aria-label=${this.listExpanded ? "Switch to filmstrip view" : "Switch to list view"}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.listExpanded ? y.viewCarousel : y.formatList}
                    ></path>
                  </svg>
                  <span>${this.listExpanded ? "Strip" : "List"}</span>
                </button>
              </div>
            ` : v}

        ${s.length === 0 ? h`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            ` : this.listExpanded ? h`
                <div class="list-drawer" style=${i}>
                  ${s.map((r) => {
      const a = this.getDisplayTypes(r), n = a[0] ?? B(r), o = E[n] ?? E.motion, l = a.map((c) => {
        var d;
        return ((d = E[c]) == null ? void 0 : d.label) ?? c;
      }).join(", "), p = e.get(r.camera_id) ?? r.camera_id, u = this.isEventActive(r);
      return h`
                      <button
                        type="button"
                        class="event-row ${u ? "active" : ""}"
                        @click=${() => this.emitSelect(r)}
                      >
                        ${r.thumbnail_url ? h`
                              <img
                                class="thumb"
                                src=${r.thumbnail_url}
                                alt=${l}
                                loading="lazy"
                                @error=${(c) => {
        c.target.style.display = "none";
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
                            ${ci(r.start)} •
                            ${ot(r.end - r.start)}${this.showCameraName ? ` • ${p}` : ""}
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
                            <path d=${y.chevronLeft}></path>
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
                    ${s.map((r) => {
      const a = this.getDisplayTypes(r), n = a[0] ?? B(r), o = E[n] ?? E.motion, l = e.get(r.camera_id) ?? r.camera_id, p = this.isEventActive(r);
      return h`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${p ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(r)}
                        >
                          <div class="strip-media">
                            ${r.thumbnail_url ? h`
                                  <img
                                    src=${r.thumbnail_url}
                                    alt=${o.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(u) => {
        u.target.style.display = "none";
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
                                >${ot(r.end - r.start)}</span
                              >
                            </div>
                            ${this.showCameraName ? h`<div class="strip-cam">${l}</div>` : v}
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
                            <path d=${y.chevronRight}></path>
                          </svg>
                        </button>
                      ` : v}
                </div>
              `}
      </div>
    `;
  }
};
A.styles = D`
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
O([
  f({ type: Boolean })
], A.prototype, "visible", 2);
O([
  f({ type: Boolean })
], A.prototype, "listExpanded", 2);
O([
  f({ attribute: !1 })
], A.prototype, "events", 2);
O([
  f({ attribute: !1 })
], A.prototype, "cameras", 2);
O([
  f({ type: Boolean })
], A.prototype, "showCameraName", 2);
O([
  f({ type: String })
], A.prototype, "activeEventId", 2);
O([
  f({ type: Boolean })
], A.prototype, "standalone", 2);
O([
  f({ type: Boolean })
], A.prototype, "showHeader", 2);
O([
  f({ type: String })
], A.prototype, "headerTitle", 2);
O([
  f({ type: Number })
], A.prototype, "maxHeightPx", 2);
O([
  f({ type: Number })
], A.prototype, "maxEvents", 2);
O([
  S()
], A.prototype, "canScrollLeft", 2);
O([
  S()
], A.prototype, "canScrollRight", 2);
O([
  S()
], A.prototype, "isDraggingStrip", 2);
O([
  ce(".filmstrip")
], A.prototype, "filmstripEl", 2);
A = O([
  T("upt-event-drawer")
], A);
var Ds = Object.defineProperty, Is = Object.getOwnPropertyDescriptor, gt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Is(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Ds(t, s, r), r;
};
let Ce = class extends P {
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
      camera: Ye(e),
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      max_height: 360,
      max_events: 0
    };
  }
  setConfig(e) {
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: !0,
      max_height: 360,
      max_events: 0,
      ...e
    }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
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
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    var t, s, i;
    if ((t = this.session) == null || t.selectEvent(e), L(this.config.tap_action)) {
      const r = e.entity_id ?? ((i = (s = this.session) == null ? void 0 : s.getActiveCamera()) == null ? void 0 : i.entity_id) ?? this.config.camera;
      ft(this, r ?? void 0, "tap", {
        tap_action: this.config.tap_action
      });
    }
  }
  render() {
    var i, r;
    const e = (i = this.session) == null ? void 0 : i.state, t = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [], s = (this.config.mode ?? (e == null ? void 0 : e.mode) ?? "single") === "multi" || (((r = e == null ? void 0 : e.cameras) == null ? void 0 : r.length) ?? 0) > 1;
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
          .showCameraName=${s}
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
Ce.styles = [
  pe,
  D`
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
gt([
  f({ attribute: !1 })
], Ce.prototype, "hass", 2);
gt([
  S()
], Ce.prototype, "config", 2);
Ce = gt([
  T("unifi-protect-events-card")
], Ce);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-events-card") || window.customCards.push({
  type: "unifi-protect-events-card",
  name: "UniFi Protect Events",
  description: "Standalone Recent Detections filmstrip and list with overlapping event grouping, tap actions, and sync_group support.",
  preview: !0
});
var Fs = Object.defineProperty, Ls = Object.getOwnPropertyDescriptor, yt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Ls(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Fs(t, s, r), r;
};
let Te = class extends P {
  constructor() {
    super(...arguments), this.visibleFilters = ne, this.activeFilters = ["all"];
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
    const t = new Set(this.activeFilters.filter((i) => i !== "all"));
    t.has(e) ? t.delete(e) : t.add(e);
    const s = t.size === 0 ? ["all"] : Array.from(t);
    this.emit("filters-change", { filters: s });
  }
  handleFilterWheel(e) {
    const t = e.currentTarget;
    !t || t.scrollWidth <= t.clientWidth + 1 || Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0 && (e.preventDefault(), t.scrollLeft += e.deltaY);
  }
  render() {
    const e = this.activeFilters.length === 0 || this.activeFilters.includes("all"), t = this.visibleFilters && this.visibleFilters.length > 0 ? this.visibleFilters : ne;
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
          ${t.map((s) => {
      const i = E[s], r = !e && this.activeFilters.includes(s);
      return h`
              <button
                type="button"
                class="chip ${r ? "active" : ""}"
                style="--chip-color: ${i.color}"
                aria-pressed=${String(r)}
                @click=${() => this.toggleFilter(s)}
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
Te.styles = D`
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
yt([
  f({ attribute: !1 })
], Te.prototype, "visibleFilters", 2);
yt([
  f({ attribute: !1 })
], Te.prototype, "activeFilters", 2);
Te = yt([
  T("upt-filter-bar")
], Te);
var Hs = Object.defineProperty, Ns = Object.getOwnPropertyDescriptor, xt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Ns(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Hs(t, s, r), r;
};
let Ee = class extends P {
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
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = { ...e }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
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
      needsEvents: !1,
      needsDataSource: !1,
      needsScrubTrack: !1
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    var s;
    const e = (s = this.session) == null ? void 0 : s.state, t = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : ne;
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
          @filters-change=${(i) => {
      var r;
      return (r = this.session) == null ? void 0 : r.setFilters(i.detail.filters);
    }}
        ></upt-filter-bar>
      </ha-card>
    `;
  }
};
Ee.styles = [
  pe,
  D`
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
xt([
  f({ attribute: !1 })
], Ee.prototype, "hass", 2);
xt([
  S()
], Ee.prototype, "config", 2);
Ee = xt([
  T("unifi-protect-filters-card")
], Ee);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-filters-card") || window.customCards.push({
  type: "unifi-protect-filters-card",
  name: "UniFi Protect Filters",
  description: "Standalone detection filter chip strip synced via sync_group to filter Timeline Scrubber and Events cards together.",
  preview: !0
});
var Rs = Object.defineProperty, Vs = Object.getOwnPropertyDescriptor, C = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Vs(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Rs(t, s, r), r;
};
let M = class extends P {
  constructor() {
    super(...arguments), this.cameras = [], this.activeCameraId = "", this.mode = "single", this.events = [], this.activeFilters = ["all"], this.activeEventId = null, this.viewStart = Date.now() - 18e5, this.viewEnd = Date.now() + 18e5, this.playheadMs = Date.now(), this.nowMs = Date.now(), this.isLive = !0, this.activeZoom = "1h", this.heightPx = 150, this.dataMode = "enhanced", this.collapsed = !1, this.compact = !1, this.hoveredEvent = null, this.hoverX = 0, this.hoverY = 0, this.hoverThumbFailed = !1, this.canvasWidth = 360, this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.isActivelyDragging = !1, this.activePointers = /* @__PURE__ */ new Map(), this.gestureMode = "none", this.dragPointerId = null, this.dragStartX = 0, this.dragStartTime = 0, this.dragStartEventId = null, this.didMove = !1, this.pinchStartDist = 0, this.pinchStartSpan = 0, this.doubleTapStartY = 0, this.doubleTapStartSpan = 0, this.lastTapTime = 0, this.lastTapX = 0, this.lastTapY = 0, this.eventLookup = /* @__PURE__ */ new Map(), this.boundWindowPointerDown = (e) => {
      if (!this.zoomMenuOpen) return;
      (typeof e.composedPath == "function" ? e.composedPath() : []).some(
        (i) => {
          var r;
          return i instanceof HTMLElement && ((r = i.classList) == null ? void 0 : r.contains("zoom-dropdown-wrap"));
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
    const t = this.viewEnd - this.viewStart, s = e.deltaY > 0 ? 1.25 : 0.8, i = Math.max(
      ie,
      Math.min(xe, t * s)
    );
    this.emit("zoom-change", { targetSpanMs: i, anchorRatio: 0.5 });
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
    const t = e.target, s = t == null ? void 0 : t.closest(".lane"), i = t == null ? void 0 : t.closest(".event-bar");
    this.dragStartCameraId = (s == null ? void 0 : s.dataset.cameraId) || void 0, this.dragStartEventId = (i == null ? void 0 : i.dataset.eventId) || null;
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
        const n = Array.from(this.activePointers.values()), o = Math.hypot(n[1].x - n[0].x, n[1].y - n[0].y), l = this.pinchStartDist / Math.max(12, o), p = Math.max(
          ie,
          Math.min(xe, this.pinchStartSpan * l)
        );
        this.emit("zoom-change", { targetSpanMs: p, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode === "double-tap-zoom" && e.pointerId === this.dragPointerId) {
      const n = e.clientY - this.doubleTapStartY;
      if (Math.abs(n) > 5 && (this.didMove = !0), !this.didMove) return;
      const o = Math.pow(2, -n / 90), l = Math.max(
        ie,
        Math.min(xe, this.doubleTapStartSpan * o)
      );
      this.emit("zoom-change", { targetSpanMs: l, anchorRatio: 0.5 });
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId || !this.lanesEl)
      return;
    const t = e.clientX - this.dragStartX;
    if (Math.abs(t) > 4 && (this.didMove = !0), !this.didMove) return;
    const s = Math.max(100, this.lanesEl.clientWidth), i = this.viewEnd - this.viewStart, r = -(t / s) * i, a = Math.min(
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
        const l = this.viewEnd - this.viewStart, p = Math.max(ie, l * 0.5);
        this.emit("zoom-change", { targetSpanMs: p, anchorRatio: 0.5 });
      }
      return;
    }
    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId) {
      this.activePointers.size === 0 && this.resetGestureState();
      return;
    }
    const t = this.didMove, s = this.dragStartEventId, i = this.dragStartCameraId;
    if (this.resetGestureState(), t) {
      this.lastTapTime = 0, this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }
    if (this.lastTapTime = Date.now(), this.lastTapX = e.clientX, this.lastTapY = e.clientY, s) {
      const o = this.eventLookup.get(s);
      if (o) {
        this.emit("select-event", { event: o });
        return;
      }
    }
    if (!this.lanesEl) return;
    const r = this.lanesEl.getBoundingClientRect(), a = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), n = Math.min(
      this.nowMs,
      Math.max(0, os(a, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: n, cameraId: i });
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
    const e = this.renderRoot.querySelector("#upt-jump-date"), t = this.renderRoot.querySelector("#upt-jump-time"), s = ps(
      (e == null ? void 0 : e.value) ?? "",
      (t == null ? void 0 : t.value) ?? "12:00"
    );
    s !== null && this.emit("jump-to-time", { timeMs: Math.min(this.nowMs, s) });
  }
  shiftFocus(e) {
    const t = this.isLive ? this.nowMs : this.playheadMs, s = Math.min(this.nowMs, Math.max(0, t + e));
    this.emit("jump-to-time", { timeMs: s });
  }
  handleToggleCollapse() {
    this.collapsed || (this.zoomMenuOpen = !1, this.jumpSheetOpen = !1, this.hoveredEvent = null), this.emit("toggle-collapse");
  }
  render() {
    const e = this.getDisplayedCameras(), t = ls(this.viewStart, this.viewEnd, this.canvasWidth), s = ut(this.events, this.activeFilters), i = li(this.nowMs, this.viewStart, this.viewEnd), r = this.isLive ? this.nowMs : this.playheadMs;
    this.eventLookup.clear();
    for (const c of s)
      this.eventLookup.set(c.id, c);
    const a = !this.compact && this.collapsed, n = this.compact ? 44 : e.length > 1 ? Math.max(54, Math.floor(this.heightPx / e.length)) : Math.max(60, Math.min(92, this.heightPx - 58)), o = Math.max(0, Math.min(100, i * 100)), l = ds(r), p = hs(r), u = this.activeZoom ?? us(this.viewEnd - this.viewStart);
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
                      <path d=${y.zoomOut}></path>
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
                      <path d=${y.zoomIn}></path>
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
                        <span>${u}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d=${y.chevronDown}></path>
                        </svg>
                      </button>
                      ${this.zoomMenuOpen ? h`
                            <div
                              class="zoom-popover"
                              role="listbox"
                              aria-label="Timeline zoom range"
                            >
                              ${W.map((c) => {
      const d = this.activeZoom === c;
      return h`
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected=${String(d)}
                                    class="zoom-option ${d ? "active" : ""}"
                                    @click=${() => {
        this.emit("select-zoom", { preset: c }), this.zoomMenuOpen = !1;
      }}
                                  >
                                    <span>${c}</span>
                                    ${d ? h`
                                          <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d=${y.check}></path>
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
                  title=${`${Ve(r)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${Nt(r, this.nowMs)}
                </button>
              ` : h`
                <div class="timestamp-pill" title=${Ve(r)}>
                  ${Nt(r, this.nowMs)}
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
                      <path d=${y.calendarClock}></path>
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
                        d=${a ? y.chevronDown : y.chevronUp}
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
                      <path d=${y.chevronLeft}></path>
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
                      <path d=${y.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            ` : v}

        ${a ? v : h`
              <div class="timeline-well">
                <div class="axis-row">
                  ${t.map(
      (c) => h`
                      <div
                        class="tick ${c.major ? "major" : ""}"
                        style="left: ${(c.ratio * 100).toFixed(4)}%"
                      >
                        ${c.label ? h`<span class="tick-label">${c.label}</span>` : v}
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
                  ${e.map((c) => {
      const d = s.filter(
        ($) => $.camera_id === c.camera_id || $.entity_id === c.entity_id
      ), m = Wi(
        d,
        this.activeFilters,
        this.viewStart,
        this.viewEnd,
        this.canvasWidth
      ), k = e.length > 1, x = m.length > 4;
      return h`
                      <div
                        class="lane ${k ? "has-badge" : ""} ${c.camera_id === this.activeCameraId && e.length > 1 ? "focused" : ""}"
                        data-camera-id=${c.camera_id}
                        style="min-height: ${n}px"
                      >
                        ${k ? h`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${c.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${c.name}</span>
                              </div>
                            ` : v}

                        ${this.dataMode === "enhanced" && c.is_recording ? h`<div
                              class="recording-bar"
                              style="width: ${o.toFixed(2)}%"
                            ></div>` : v}

                        <div class="track-stack">
                          ${m.map(($) => {
        const z = E[$.type] ?? E.motion, w = $.hasIcons ? x ? 14 : 16 : x ? 5 : 7;
        return h`
                              <div
                                class="detection-track"
                                style="height: ${w}px"
                                data-track-type=${$.type}
                              >
                                ${$.segments.map((_) => {
          const fi = _.event.id === this.activeEventId;
          return h`
                                    <div
                                      class="event-bar ${fi ? "active" : ""}"
                                      data-event-id=${_.event.id}
                                      style="left: ${_.leftPct.toFixed(
            3
          )}%; width: max(3px, ${_.widthPct.toFixed(
            3
          )}%); background: ${z.color}; --bar-color: ${z.color};"
                                      @mousemove=${(Ke) => this.handleEventHover(Ke, _.event)}
                                      @mouseleave=${(Ke) => this.handleEventHover(Ke, null)}
                                    >
                                      ${_.showIcon ? h`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${z.iconPath}></path>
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

                  ${i >= 0 && i <= 1 ? h`<div
                        class="now-marker"
                        style="left: ${(i * 100).toFixed(3)}%"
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
    const t = de(e);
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
          <strong>${Ve(e.start)}</strong>
          <span>Duration: ${ot(e.end - e.start)}</span>
          <div class="tooltip-badges">
            ${t.map((s) => {
      const i = E[s] ?? E.motion;
      return h`
                <span class="tooltip-badge" style="background:${i.color}">
                  ${i.label}
                </span>
              `;
    })}
          </div>
        </div>
      </div>
    `;
  }
};
M.styles = D`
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
], M.prototype, "cameras", 2);
C([
  f({ type: String })
], M.prototype, "activeCameraId", 2);
C([
  f({ type: String })
], M.prototype, "mode", 2);
C([
  f({ attribute: !1 })
], M.prototype, "events", 2);
C([
  f({ attribute: !1 })
], M.prototype, "activeFilters", 2);
C([
  f({ type: String })
], M.prototype, "activeEventId", 2);
C([
  f({ type: Number })
], M.prototype, "viewStart", 2);
C([
  f({ type: Number })
], M.prototype, "viewEnd", 2);
C([
  f({ type: Number })
], M.prototype, "playheadMs", 2);
C([
  f({ type: Number })
], M.prototype, "nowMs", 2);
C([
  f({ type: Boolean })
], M.prototype, "isLive", 2);
C([
  f({ type: String })
], M.prototype, "activeZoom", 2);
C([
  f({ type: Number })
], M.prototype, "heightPx", 2);
C([
  f({ type: String })
], M.prototype, "dataMode", 2);
C([
  f({ type: Boolean })
], M.prototype, "collapsed", 2);
C([
  f({ type: Boolean })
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
  ce(".lanes-area")
], M.prototype, "lanesEl", 2);
M = C([
  T("upt-timeline-canvas")
], M);
var Us = Object.defineProperty, Zs = Object.getOwnPropertyDescriptor, wt = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? Zs(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && Us(t, s, r), r;
};
let Pe = class extends P {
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
      camera: Ye(e),
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: !1
    };
  }
  setConfig(e) {
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: !1,
      ...e
    }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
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
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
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
    var s, i;
    const e = (s = this.session) == null ? void 0 : s.state, t = (i = this.session) == null ? void 0 : i.getActiveCamera();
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
      return (a = this.session) == null ? void 0 : a.zoom(F[r.detail.preset]);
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
Pe.styles = [
  pe,
  D`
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
wt([
  f({ attribute: !1 })
], Pe.prototype, "hass", 2);
wt([
  S()
], Pe.prototype, "config", 2);
Pe = wt([
  T("unifi-protect-scrubber-card")
], Pe);
window.customCards = window.customCards || [];
window.customCards.some((e) => e.type === "unifi-protect-scrubber-card") || window.customCards.push({
  type: "unifi-protect-scrubber-card",
  name: "UniFi Protect Timeline Scrubber",
  description: "Standalone center-locked timeline scrubber with multi-track detections, zoom/jump sheets, and sync_group support.",
  preview: !0
});
const di = "upt_recent_sync_groups", Bs = 30, js = 25, Ys = /* @__PURE__ */ new Set([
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
function _t(e) {
  const t = /* @__PURE__ */ new Set();
  for (const s of e) {
    if (typeof s != "string") continue;
    const i = s.trim();
    i && t.add(i);
  }
  return Array.from(t).sort((s, i) => s.localeCompare(i));
}
function Gs(e) {
  const t = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new WeakSet(), i = (r, a) => {
    if (a > js || !r || typeof r != "object" || s.has(r))
      return;
    if (s.add(r), Array.isArray(r)) {
      for (const o of r)
        i(o, a + 1);
      return;
    }
    const n = r;
    if (typeof n.type == "string" && n.type.startsWith("custom:unifi-protect-") && typeof n.sync_group == "string") {
      const o = n.sync_group.trim();
      o && t.add(o);
    }
    for (const o of Object.values(n))
      o && typeof o == "object" && i(o, a + 1);
  };
  return i(e, 0), Array.from(t).sort((r, a) => r.localeCompare(a));
}
function hi() {
  var e;
  try {
    const t = (e = globalThis.localStorage) == null ? void 0 : e.getItem(di);
    if (!t) return [];
    const s = JSON.parse(t);
    return Array.isArray(s) ? _t(s.filter((i) => typeof i == "string")) : [];
  } catch {
    return [];
  }
}
function Ws(e) {
  var s;
  const t = e == null ? void 0 : e.trim();
  if (t)
    try {
      const i = hi().filter((a) => a !== t), r = [t, ...i].slice(0, Bs);
      (s = globalThis.localStorage) == null || s.setItem(
        di,
        JSON.stringify(r)
      );
    } catch {
    }
}
function qs(e) {
  const s = (typeof window < "u" ? window.location.pathname : "").split("/").filter(Boolean);
  if (s.length === 0) return null;
  const i = s[0];
  return Ys.has(i) ? null : i;
}
async function Xs(e, t) {
  const s = /* @__PURE__ */ new Set();
  for (const r of ks())
    s.add(r);
  for (const r of hi())
    s.add(r);
  const i = t == null ? void 0 : t.trim();
  if (i && s.add(i), e != null && e.callWS) {
    const r = qs();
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
      for (const n of Gs(a))
        s.add(n);
  }
  return _t(s);
}
function ue(e) {
  return {
    select: {
      mode: "dropdown",
      custom_value: !0,
      options: _t(e).map((s) => ({ value: s, label: s }))
    }
  };
}
var Ks = Object.defineProperty, ze = (e, t, s, i) => {
  for (var r = void 0, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(t, s, r) || r);
  return r && Ks(t, s, r), r;
};
function Qs(e, t) {
  const s = (e == null ? void 0 : e.entities) ?? {};
  if (Object.keys(s).some(
    (r) => {
      var a;
      return r.startsWith("camera.") && ((a = s[r]) == null ? void 0 : a.platform) === "unifiprotect";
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
      for (const l of o)
        l && l in r && !a.includes(l) && a.push(l);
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
function R(e, t) {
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
let ve = null;
async function Js() {
  return typeof customElements > "u" ? !1 : customElements.get("ha-form") ? !0 : ve || (ve = (async () => {
    var t, s, i;
    try {
      const r = await ((t = window.loadCardHelpers) == null ? void 0 : t.call(window));
      if (r) {
        const a = r.createCardElement({ type: "entities", entities: [] });
        await ((i = (s = a == null ? void 0 : a.constructor) == null ? void 0 : s.getConfigElement) == null ? void 0 : i.call(s));
      }
    } catch {
    }
    const e = !!customElements.get("ha-form");
    return e || (ve = null), e;
  })(), ve);
}
const pi = [
  { value: "person", label: "Person" },
  { value: "vehicle", label: "Vehicle" },
  { value: "animal", label: "Animal" },
  { value: "package", label: "Package" },
  { value: "face", label: "Face" },
  { value: "license_plate", label: "License Plate" },
  { value: "ring", label: "Ring" },
  { value: "motion", label: "Motion" },
  { value: "audio", label: "Audio" }
], $t = [
  { value: "24h", label: "24h" },
  { value: "6h", label: "6h" },
  { value: "3h", label: "3h" },
  { value: "1h", label: "1h" },
  { value: "15m", label: "15m" },
  { value: "5m", label: "5m" }
], ui = [
  { value: "16:9", label: "16:9 (Widescreen)" },
  { value: "4:3", label: "4:3 (Standard)" },
  { value: "1:1", label: "1:1 (Square)" },
  { value: "21:9", label: "21:9 (Ultrawide)" },
  { value: "auto", label: "Auto (Fill container)" }
], St = [
  { value: "auto", label: "Auto (Low/Med scrub, High play)" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" }
], qe = [
  { value: "single", label: "Single Camera" },
  { value: "multi", label: "Multi-Camera Stacked Lanes" }
], Bt = [
  { value: "camera_name", label: "Camera name" },
  { value: "live_badge", label: "Status badge (LIVE / PLAYBACK)" },
  { value: "last_event", label: "Last event pill" },
  { value: "audio", label: "Audio (Mute / Unmute)" },
  { value: "fullscreen", label: "Fullscreen" },
  { value: "zoom", label: "Zoom button" },
  { value: "speed", label: "Playback speed" },
  { value: "download", label: "Download clip" }
], mi = "Double-tap action is configured and will override inline double-tap zoom. Pinch-to-zoom still works on the card, and double-tap zoom remains available in fullscreen.", er = [
  { value: "none", label: "No action" },
  { value: "navigate", label: "Navigate (supports Bubble Card #popup)" },
  { value: "more-info", label: "More info" },
  { value: "url", label: "Open URL" },
  { value: "perform-action", label: "Perform action / Service" },
  { value: "toggle", label: "Toggle" },
  { value: "assist", label: "Assist" }
], kt = class kt extends P {
  constructor(t) {
    super(), this._haFormReady = !1, this._protectCameras = [], this._syncGroups = [], this._probedStatus = !1, this._loadedSyncGroups = !1, this.computeLabel = (s) => s.name ? this.getLabel(s.name) : "", this.computeHelper = (s) => s.name ? this.getHelper(s.name) : void 0, this.handleHaFormValueChanged = (s) => {
      !s.detail || typeof s.detail.value != "object" || this.emitConfigValues(s.detail.value);
    }, this._config = { type: t };
  }
  mergeSyncGroup(t) {
    const s = t == null ? void 0 : t.trim();
    !s || this._syncGroups.includes(s) || (this._syncGroups = [...this._syncGroups, s].sort(
      (i, r) => i.localeCompare(r)
    ));
  }
  setConfig(t) {
    this._config = { ...t };
    const s = t.sync_group;
    typeof s == "string" && s.trim() && this.mergeSyncGroup(s);
  }
  connectedCallback() {
    super.connectedCallback(), this.initEditor();
  }
  updated(t) {
    t.has("hass") && this.hass && (this._probedStatus || this.probeProtectStatus(), this._loadedSyncGroups || this.refreshSyncGroups());
  }
  async initEditor() {
    this._haFormReady = await Js(), this.refreshSyncGroups(), this.hass && !this._probedStatus && await this.probeProtectStatus();
  }
  async refreshSyncGroups() {
    this.hass && (this._loadedSyncGroups = !0);
    const t = this._config.sync_group, s = await Xs(this.hass, t);
    if (s.length > 0) {
      const i = /* @__PURE__ */ new Set([...this._syncGroups, ...s]);
      this._syncGroups = Array.from(i).sort((r, a) => r.localeCompare(a));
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
  emitConfigValues(t) {
    const s = {
      ...this._config,
      ...t,
      type: this._config.type
    };
    if (typeof s.sync_group == "string") {
      const i = s.sync_group.trim();
      i ? (s.sync_group = i, Ws(i), this.mergeSyncGroup(i)) : delete s.sync_group;
    }
    for (const [i, r] of Object.entries(s))
      i !== "type" && (r === void 0 || r === "") && delete s[i];
    JSON.stringify(s) !== JSON.stringify(this._config) && (this._config = s, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  getFallbackCameraOptions(t) {
    var a, n;
    const s = ((a = this.hass) == null ? void 0 : a.states) ?? {}, i = ((n = this.hass) == null ? void 0 : n.entities) ?? {};
    return t.kind === "select_camera_id" ? t.options : t.kind === "entity_include" ? t.includeEntities.map((o) => {
      var l, p;
      return {
        value: o,
        label: String(((p = (l = s[o]) == null ? void 0 : l.attributes) == null ? void 0 : p.friendly_name) ?? o)
      };
    }) : Object.keys(s).filter((o) => {
      var l;
      return o.startsWith("camera.") ? t.kind === "entity_integration" ? ((l = i[o]) == null ? void 0 : l.platform) === "unifiprotect" : !0 : !1;
    }).sort().map((o) => {
      var l, p;
      return {
        value: o,
        label: String(((p = (l = s[o]) == null ? void 0 : l.attributes) == null ? void 0 : p.friendly_name) ?? o)
      };
    });
  }
  renderFallbackField(t, s, i) {
    if ("type" in t && t.type === "grid")
      return h`
        <div class="fallback-grid">
          ${t.schema.map(
        (c) => this.renderFallbackField(c, s, i)
      )}
        </div>
      `;
    if ("type" in t && t.type === "expandable")
      return h`
        <details class="fallback-expand" ?open=${!!t.expanded}>
          <summary>${t.title}</summary>
          <div class="fallback-expand-body">
            ${t.schema.map(
        (c) => this.renderFallbackField(c, s, i)
      )}
          </div>
        </details>
      `;
    const r = t, a = r.name, n = r.selector, o = this.getLabel(a), l = this.getHelper(a), p = s[a], u = (c) => {
      this.emitConfigValues({ ...s, [a]: c });
    };
    if ("boolean" in n)
      return h`
        <div class="field">
          <div class="bool-row">
            <label for="f-${a}">${o}</label>
            <input
              id="f-${a}"
              type="checkbox"
              .checked=${!!p}
              @change=${(c) => u(c.target.checked)}
            />
          </div>
          ${l ? h`<span class="helper">${l}</span>` : v}
        </div>
      `;
    if ("entity" in n) {
      const c = n.entity, d = this.getFallbackCameraOptions(i);
      if (c.multiple) {
        const m = new Set(Array.isArray(p) ? p : []);
        return h`
          <div class="field">
            <label>${o}</label>
            <div class="check-grid">
              ${d.map(
          (k) => h`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${m.has(k.value)}
                      @change=${(x) => {
            const $ = new Set(m);
            x.target.checked ? $.add(k.value) : $.delete(k.value), u(Array.from($));
          }}
                    />
                    <span>${k.label}</span>
                  </label>
                `
        )}
            </div>
            ${l ? h`<span class="helper">${l}</span>` : v}
          </div>
        `;
      }
      return h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <select
            id="f-${a}"
            .value=${String(p ?? "")}
            @change=${(m) => u(m.target.value)}
          >
            <option value="">Auto-select UniFi camera</option>
            ${d.map(
        (m) => h`
                <option value=${m.value} ?selected=${p === m.value}>
                  ${m.label} (${m.value})
                </option>
              `
      )}
          </select>
          ${l ? h`<span class="helper">${l}</span>` : v}
        </div>
      `;
    }
    if ("select" in n) {
      const c = n.select, d = c.options ?? [];
      if (c.multiple) {
        const m = new Set(Array.isArray(p) ? p : []);
        return h`
          <div class="field">
            <label>${o}</label>
            <div class="check-grid">
              ${d.map(
          (k) => h`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${m.has(k.value)}
                      @change=${(x) => {
            const $ = new Set(m);
            x.target.checked ? $.add(k.value) : $.delete(k.value), u(Array.from($));
          }}
                    />
                    <span>${k.label}</span>
                  </label>
                `
        )}
            </div>
            ${l ? h`<span class="helper">${l}</span>` : v}
          </div>
        `;
      }
      return c.custom_value ? h`
          <div class="field">
            <label for="f-${a}">${o}</label>
            <input
              id="f-${a}"
              type="text"
              list="dl-${a}"
              placeholder="Select existing or type a new group"
              .value=${String(p ?? "")}
              @change=${(m) => u(m.target.value)}
            />
            <datalist id="dl-${a}">
              ${d.map(
        (m) => h`<option value=${m.value}>${m.label}</option>`
      )}
            </datalist>
            ${l ? h`<span class="helper">${l}</span>` : v}
          </div>
        ` : h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <select
            id="f-${a}"
            .value=${String(p ?? "")}
            @change=${(m) => u(m.target.value)}
          >
            ${d.map(
        (m) => h`
                <option value=${m.value} ?selected=${p === m.value}>
                  ${m.label}
                </option>
              `
      )}
          </select>
          ${l ? h`<span class="helper">${l}</span>` : v}
        </div>
      `;
    }
    if ("number" in n) {
      const c = n.number;
      return h`
        <div class="field">
          <label for="f-${a}">${o}</label>
          <input
            id="f-${a}"
            type="number"
            min=${c.min ?? v}
            max=${c.max ?? v}
            step=${c.step ?? 1}
            .value=${p !== void 0 ? String(p) : ""}
            @change=${(d) => {
        const m = d.target.value;
        u(m === "" ? void 0 : Number(m));
      }}
          />
          ${l ? h`<span class="helper">${l}</span>` : v}
        </div>
      `;
    }
    if ("ui_action" in n) {
      const c = p ?? { action: "none" }, d = c.action ?? "none";
      return h`
        <div class="field">
          <label>${o}</label>
          <div class="action-box">
            <select
              .value=${d}
              @change=${(m) => {
        const k = m.target.value;
        u(
          k === "none" ? void 0 : { action: k }
        );
      }}
            >
              ${er.map(
        (m) => h`
                  <option value=${m.value} ?selected=${d === m.value}>
                    ${m.label}
                  </option>
                `
      )}
            </select>
            ${d === "navigate" ? h`
                  <input
                    type="text"
                    placeholder="#popup-hash or /lovelace/cameras"
                    .value=${c.navigation_path ?? ""}
                    @change=${(m) => u({
        ...c,
        action: "navigate",
        navigation_path: m.target.value
      })}
                  />
                ` : v}
            ${d === "url" ? h`
                  <input
                    type="text"
                    placeholder="https://..."
                    .value=${c.url_path ?? ""}
                    @change=${(m) => u({
        ...c,
        action: "url",
        url_path: m.target.value
      })}
                  />
                ` : v}
            ${d === "perform-action" || d === "call-service" ? h`
                  <input
                    type="text"
                    placeholder="light.toggle"
                    .value=${c.perform_action ?? c.service ?? ""}
                    @change=${(m) => u({
        ...c,
        action: "perform-action",
        perform_action: m.target.value
      })}
                  />
                ` : v}
          </div>
          ${l ? h`<span class="helper">${l}</span>` : v}
        </div>
      `;
    }
    return h`
      <div class="field">
        <label for="f-${a}">${o}</label>
        <input
          id="f-${a}"
          type="text"
          .value=${String(p ?? "")}
          @change=${(c) => u(c.target.value)}
        />
        ${l ? h`<span class="helper">${l}</span>` : v}
      </div>
    `;
  }
  render() {
    const t = Qs(
      this.hass,
      this._protectCameras
    ), s = this.getSchema(this._config, t, this._syncGroups), i = this.getFormData(this._config), a = this.getWarnings(this._config).map(
      (n) => h`
        <div class="editor-warning" role="alert">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${y.alertCircle}></path>
          </svg>
          <span>${n}</span>
        </div>
      `
    );
    return this._haFormReady ? h`
        ${a}
        <ha-form
          .hass=${this.hass}
          .data=${i}
          .schema=${s}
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
        ${s.map(
      (n) => this.renderFallbackField(n, i, t)
    )}
      </div>
      ${this.renderAfterForm()}
    `;
  }
};
kt.styles = D`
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
      overflow: hidden;
    }

    details.upt-expand > summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 500;
      user-select: none;
      color: var(--primary-text-color, inherit);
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
let H = kt;
ze([
  f({ attribute: !1 })
], H.prototype, "hass");
ze([
  S()
], H.prototype, "_config");
ze([
  S()
], H.prototype, "_haFormReady");
ze([
  S()
], H.prototype, "_protectCameras");
ze([
  S()
], H.prototype, "_syncGroups");
var tr = Object.defineProperty, ir = Object.getOwnPropertyDescriptor, me = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? ir(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && tr(t, s, r), r;
};
let Y = class extends P {
  constructor() {
    super(...arguments), this.haFormReady = !1, this.value = {}, this.emptyHint = "No controls configured — viewer stays clean.", this.addedZones = [], this.computeLabel = () => "Controls";
  }
  willUpdate(e) {
    if (e.has("value")) {
      const t = N.filter(
        (i) => {
          var r, a;
          return Array.isArray((r = this.value) == null ? void 0 : r[i]) && (((a = this.value[i]) == null ? void 0 : a.length) ?? 0) > 0;
        }
      ), s = /* @__PURE__ */ new Set([...this.addedZones, ...t]);
      this.addedZones = N.filter((i) => s.has(i));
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
    const t = e.target, s = t.value;
    t.value = "", !(!s || !N.includes(s)) && (this.addedZones.includes(s) || (this.addedZones = N.filter(
      (i) => i === s || this.addedZones.includes(i)
    )));
  }
  handleRemoveZone(e) {
    this.addedZones = this.addedZones.filter((t) => t !== e), this.emitZones(ss(this.value ?? {}, e));
  }
  handleZoneControlsChange(e, t) {
    const s = is(this.value ?? {}, e, t);
    this.emitZones(s);
  }
  render() {
    const e = this.addedZones, t = N.filter(
      (i) => !e.includes(i)
    ), s = [
      {
        name: "controls",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: Bt
          }
        }
      }
    ];
    return h`
      <div class="zones-wrap">
        ${e.length === 0 ? h`<div class="empty-hint">${this.emptyHint}</div>` : e.map((i) => {
      var a;
      const r = ((a = this.value) == null ? void 0 : a[i]) ?? [];
      return h`
                <div class="zone-card">
                  <div class="zone-header">
                    <span class="zone-title">${it[i]}</span>
                    <button
                      type="button"
                      class="remove-btn"
                      aria-label=${`Remove ${it[i]} zone`}
                      title="Remove zone"
                      @click=${() => this.handleRemoveZone(i)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${y.close}></path>
                      </svg>
                    </button>
                  </div>
                  ${this.haFormReady ? h`
                        <ha-form
                          .hass=${this.hass}
                          .data=${{ controls: r }}
                          .schema=${s}
                          .computeLabel=${this.computeLabel}
                          @value-changed=${(n) => {
        var l, p;
        const o = Array.isArray((p = (l = n.detail) == null ? void 0 : l.value) == null ? void 0 : p.controls) ? n.detail.value.controls : [];
        this.handleZoneControlsChange(i, o);
      }}
                        ></ha-form>
                      ` : h`
                        <div class="check-grid">
                          ${Bt.map((n) => {
        const o = r.includes(
          n.value
        );
        return h`
                              <label class="check-item">
                                <input
                                  type="checkbox"
                                  .checked=${o}
                                  @change=${(l) => {
          const p = new Set(r);
          l.target.checked ? p.add(n.value) : p.delete(n.value), this.handleZoneControlsChange(
            i,
            Array.from(p)
          );
        }}
                                />
                                <span>${n.label}</span>
                              </label>
                            `;
      })}
                        </div>
                      `}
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
                      <option value=${i}>${it[i]}</option>
                    `
    )}
                </select>
              </div>
            ` : v}
      </div>
    `;
  }
};
Y.styles = D`
    :host {
      display: block;
    }

    .zones-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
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
    }

    .zone-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .zone-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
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

    ha-form {
      display: block;
    }

    .check-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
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
me([
  f({ attribute: !1 })
], Y.prototype, "hass", 2);
me([
  f({ type: Boolean })
], Y.prototype, "haFormReady", 2);
me([
  f({ attribute: !1 })
], Y.prototype, "value", 2);
me([
  f({ type: String })
], Y.prototype, "emptyHint", 2);
me([
  S()
], Y.prototype, "addedZones", 2);
Y = me([
  T("upt-overlay-zones-editor")
], Y);
var sr = Object.defineProperty, rr = Object.getOwnPropertyDescriptor, Oe = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? rr(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && sr(t, s, r), r;
};
const ar = {
  video: {
    label: "Viewer",
    description: "Live stream & recorded clip playback",
    iconPath: y.cctv
  },
  timeline: {
    label: "Timeline Scrubber",
    description: "Center-locked multi-track scrub bar",
    iconPath: y.timeline
  },
  controls: {
    label: "Playback Controls",
    description: "5-button transport dock (Prev, -10s, Live/Play, +10s, Next)",
    iconPath: y.play
  },
  filters: {
    label: "Detection Filters",
    description: "Scrollable filter chips shared by timeline & detections",
    iconPath: y.filter
  },
  events: {
    label: "Recent Detections",
    description: "Filmstrip or vertical list of detections",
    iconPath: y.viewCarousel
  }
};
let ee = class extends P {
  constructor() {
    super(...arguments), this.value = [
      ...X
    ], this.orderedAll = [...X], this.draggedSection = null, this.dragOverSection = null;
  }
  willUpdate(e) {
    if (e.has("value")) {
      const t = Array.isArray(this.value) ? this.value : [], s = [];
      for (const i of t)
        X.includes(i) && !s.includes(i) && s.push(i);
      for (const i of this.orderedAll)
        s.includes(i) || s.push(i);
      for (const i of X)
        s.includes(i) || s.push(i);
      this.orderedAll = s;
    }
  }
  emitFromOrder(e, t) {
    this.orderedAll = e;
    const s = e.filter((i) => t.has(i));
    this.dispatchEvent(
      new CustomEvent("sections-changed", {
        detail: { sections: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
  toggleSection(e, t) {
    const s = new Set(Array.isArray(this.value) ? this.value : []);
    t ? s.add(e) : s.delete(e), this.emitFromOrder(this.orderedAll, s);
  }
  moveSection(e, t) {
    const s = this.orderedAll.indexOf(e), i = s + t;
    if (s < 0 || i < 0 || i >= this.orderedAll.length) return;
    const r = [...this.orderedAll];
    [r[s], r[i]] = [
      r[i],
      r[s]
    ], this.emitFromOrder(
      r,
      new Set(Array.isArray(this.value) ? this.value : [])
    );
  }
  handleDragStart(e, t) {
    this.draggedSection = e, t.dataTransfer && (t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e));
  }
  handleDragOver(e, t) {
    !this.draggedSection || this.draggedSection === e || (t.preventDefault(), this.dragOverSection = e);
  }
  handleDrop(e, t) {
    t.preventDefault();
    const s = this.draggedSection;
    if (this.draggedSection = null, this.dragOverSection = null, !s || s === e) return;
    const i = this.orderedAll.filter((a) => a !== s), r = i.indexOf(e);
    i.splice(r, 0, s), this.emitFromOrder(
      i,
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
        Drag rows or use arrows to reorder card sections. Toggle switches to show or hide each section independently.
      </div>
      <div class="list" role="list">
        ${this.orderedAll.map((t, s) => {
      const i = ar[t], r = e.has(t);
      return h`
            <div
              class="row ${r ? "" : "disabled"} ${this.draggedSection === t ? "dragging" : ""} ${this.dragOverSection === t ? "drag-over" : ""}"
              role="listitem"
              draggable="true"
              @dragstart=${(a) => this.handleDragStart(t, a)}
              @dragover=${(a) => this.handleDragOver(t, a)}
              @drop=${(a) => this.handleDrop(t, a)}
              @dragend=${this.handleDragEnd}
            >
              <span class="drag-handle" title="Drag to reorder" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d=${y.drag}></path></svg>
              </span>
              <span class="sec-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d=${i.iconPath}></path></svg>
              </span>
              <div class="text">
                <span class="label">${i.label}</span>
                <span class="desc">${i.description}</span>
              </div>
              <div class="move-group">
                <button
                  type="button"
                  class="move-btn"
                  ?disabled=${s === 0}
                  aria-label=${`Move ${i.label} up`}
                  title="Move up"
                  @click=${() => this.moveSection(t, -1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${y.arrowUp}></path>
                  </svg>
                </button>
                <button
                  type="button"
                  class="move-btn"
                  ?disabled=${s === this.orderedAll.length - 1}
                  aria-label=${`Move ${i.label} down`}
                  title="Move down"
                  @click=${() => this.moveSection(t, 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${y.arrowDown}></path>
                  </svg>
                </button>
              </div>
              <label class="switch" title=${r ? "Hide section" : "Show section"}>
                <input
                  type="checkbox"
                  .checked=${r}
                  aria-label=${`Toggle ${i.label}`}
                  @change=${(a) => this.toggleSection(
        t,
        a.target.checked
      )}
                />
                <span class="track"></span>
                <span class="thumb"></span>
              </label>
            </div>
          `;
    })}
      </div>
    `;
  }
};
ee.styles = D`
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

    .row {
      display: grid;
      grid-template-columns: auto auto 1fr auto auto;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.22));
      background: var(--card-background-color, rgba(127, 127, 127, 0.04));
      transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
    }

    .row.disabled {
      opacity: 0.6;
    }

    .row.dragging {
      opacity: 0.4;
    }

    .row.drag-over {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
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
    .move-btn svg {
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

    .move-group {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .move-btn {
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

    .move-btn:hover:not(:disabled) {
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
  `;
Oe([
  f({ attribute: !1 })
], ee.prototype, "value", 2);
Oe([
  S()
], ee.prototype, "orderedAll", 2);
Oe([
  S()
], ee.prototype, "draggedSection", 2);
Oe([
  S()
], ee.prototype, "dragOverSection", 2);
ee = Oe([
  T("upt-sections-order-editor")
], ee);
var nr = Object.getOwnPropertyDescriptor, or = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? nr(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(r) || r);
  return r;
};
const lr = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" }
], cr = {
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
  sync_group: "Sync group (optional)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, dr = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for stacked lanes or quick switching.",
  sync_group: "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action: "Tip: Use Navigate with #popup-name to open a Bubble Card popup.",
  double_tap_action: "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen)."
};
let jt = class extends H {
  constructor() {
    super("custom:unifi-protect-timeline-card");
  }
  getLabel(e) {
    return cr[e] ?? e;
  }
  getHelper(e) {
    return dr[e];
  }
  getWarnings(e) {
    return e.enable_zoom !== !1 && L(e.double_tap_action) ? [mi] : [];
  }
  emitConfigValues(e) {
    const t = { ...e };
    (t.detections_view === "strip" || t.detections_view === "list") && (t.show_event_drawer = t.detections_view === "list"), super.emitConfigValues(t);
  }
  getFormData(e) {
    return {
      mode: e.mode ?? "single",
      camera: e.camera ?? "",
      cameras: e.cameras ?? (e.camera ? [e.camera] : []),
      title: e.title ?? "",
      show_live_grid: !!e.show_live_grid,
      aspect_ratio: e.aspect_ratio ?? "16:9",
      timeline_height: e.timeline_height ?? 150,
      timeline_collapsed: !!e.timeline_collapsed,
      detections_view: e.detections_view ?? (e.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: e.group_overlapping_events !== !1,
      enable_zoom: e.enable_zoom !== !1,
      default_zoom: e.default_zoom ?? "1h",
      playback_quality: e.playback_quality ?? "auto",
      visible_filters: e.visible_filters ?? ne,
      sync_group: e.sync_group ?? "",
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    };
  }
  getSchema(e, t, s) {
    const i = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: qe }
        }
      },
      i === "single" ? {
        name: "camera",
        selector: R(t, !1)
      } : {
        name: "cameras",
        selector: R(t, !0)
      },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Layout & Display",
        icon: "mdi:view-dashboard-outline",
        schema: [
          ...i === "multi" ? [{ name: "show_live_grid", selector: { boolean: {} } }] : [],
          {
            name: "aspect_ratio",
            selector: {
              select: { mode: "dropdown", options: ui }
            }
          },
          { name: "enable_zoom", selector: { boolean: {} } },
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
              select: { mode: "dropdown", options: lr }
            }
          },
          { name: "group_overlapping_events", selector: { boolean: {} } }
        ]
      },
      {
        type: "expandable",
        title: "Timeline, Filters & Playback",
        icon: "mdi:timeline-clock-outline",
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              {
                name: "default_zoom",
                selector: {
                  select: { mode: "dropdown", options: $t }
                }
              },
              {
                name: "playback_quality",
                selector: {
                  select: { mode: "dropdown", options: St }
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
                options: pi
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
          { name: "sync_group", selector: ue(s) },
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } }
        ]
      }
    ];
  }
  renderAfterForm() {
    const e = Re(this._config), t = Ge(this._config, {
      inactive: nt,
      active: ye
    });
    return h`
      <div class="upt-panels">
        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${y.formatList}></path>
              </svg>
              <span>Sections &amp; Order</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-sections-order-editor
              .value=${e}
              @sections-changed=${(s) => {
      this.emitConfigValues({
        sections: s.detail.sections,
        show_video: void 0,
        show_timeline: void 0,
        show_controls: void 0,
        show_events: void 0,
        show_filmstrip: void 0
      });
    }}
            ></upt-sections-order-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${y.cctv}></path>
              </svg>
              <span>Controls when idle</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${t.inactive}
              emptyHint="No controls shown at rest — viewer stays completely clean."
              @zones-changed=${(s) => {
      this.emitConfigValues({ inactive_controls: s.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${y.magnifyPlus}></path>
              </svg>
              <span>Controls on hover / tap</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${t.active}
              emptyHint="No hover/tap zones — idle controls remain static without flickering."
              @zones-changed=${(s) => {
      this.emitConfigValues({ active_controls: s.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>
      </div>
    `;
  }
};
jt = or([
  T("unifi-protect-timeline-card-editor")
], jt);
var hr = Object.getOwnPropertyDescriptor, De = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? hr(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = n(r) || r);
  return r;
};
const pr = [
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
  enable_zoom: "Enable pinch & double-tap zoom",
  show_live_grid: "Show multi-camera live grid",
  default_zoom: "Default zoom",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  visible_filters: "Visible detection filter chips",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections",
  max_height: "Max list height (px, 0 = unlimited)",
  max_events: "Max events shown (0 = unlimited)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action"
}, Fe = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for multi-camera display.",
  sync_group: "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action: "Use Navigate with #popup-name to open a Bubble Card popup directly.",
  double_tap_action: "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen)."
};
let Yt = class extends H {
  constructor() {
    super("custom:unifi-protect-camera-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Fe[e];
  }
  getWarnings(e) {
    return e.enable_zoom !== !1 && L(e.double_tap_action) ? [mi] : [];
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
  getSchema(e, t, s) {
    return [
      e.show_live_grid ? {
        name: "cameras",
        selector: R(t, !0)
      } : {
        name: "camera",
        selector: R(t, !1)
      },
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: ui }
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
          { name: "sync_group", selector: ue(s) },
          {
            name: "playback_quality",
            selector: {
              select: { mode: "dropdown", options: St }
            }
          }
        ]
      }
    ];
  }
  renderAfterForm() {
    const e = Ge(this._config, {
      inactive: si,
      active: ri
    });
    return h`
      <div class="upt-panels">
        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${y.cctv}></path>
              </svg>
              <span>Controls when idle</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${e.inactive}
              emptyHint="No controls shown at rest — viewer stays completely clean."
              @zones-changed=${(t) => {
      this.emitConfigValues({ inactive_controls: t.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${y.magnifyPlus}></path>
              </svg>
              <span>Controls on hover / tap</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${y.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${e.active}
              emptyHint="No hover/tap zones — idle controls remain static without flickering."
              @zones-changed=${(t) => {
      this.emitConfigValues({ active_controls: t.detail.zones });
    }}
            ></upt-overlay-zones-editor>
          </div>
        </details>
      </div>
    `;
  }
};
Yt = De([
  T("unifi-protect-camera-card-editor")
], Yt);
let Gt = class extends H {
  constructor() {
    super("custom:unifi-protect-scrubber-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Fe[e];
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
  getSchema(e, t, s) {
    const i = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: qe }
        }
      },
      i === "single" ? { name: "camera", selector: R(t, !1) } : { name: "cameras", selector: R(t, !0) },
      { name: "sync_group", selector: ue(s) },
      {
        type: "expandable",
        title: "Timeline Options",
        icon: "mdi:timeline-clock-outline",
        schema: [
          { name: "title", selector: { text: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: $t } }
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
            selector: { select: { mode: "dropdown", options: St } }
          }
        ]
      }
    ];
  }
};
Gt = De([
  T("unifi-protect-scrubber-card-editor")
], Gt);
let Wt = class extends H {
  constructor() {
    super("custom:unifi-protect-controls-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Fe[e];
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
  getSchema(e, t, s) {
    const i = e.mode ?? "single";
    return [
      { name: "sync_group", selector: ue(s) },
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: qe }
        }
      },
      i === "single" ? { name: "camera", selector: R(t, !1) } : { name: "cameras", selector: R(t, !0) },
      { name: "title", selector: { text: {} } }
    ];
  }
};
Wt = De([
  T("unifi-protect-controls-card-editor")
], Wt);
let qt = class extends H {
  constructor() {
    super("custom:unifi-protect-filters-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return Fe[e];
  }
  getFormData(e) {
    return {
      sync_group: e.sync_group ?? "",
      title: e.title ?? "",
      visible_filters: e.visible_filters ?? ne
    };
  }
  getSchema(e, t, s) {
    return [
      { name: "sync_group", selector: ue(s) },
      { name: "title", selector: { text: {} } },
      {
        name: "visible_filters",
        selector: {
          select: {
            multiple: !0,
            mode: "dropdown",
            options: pi
          }
        }
      }
    ];
  }
};
qt = De([
  T("unifi-protect-filters-card-editor")
], qt);
let Xt = class extends H {
  constructor() {
    super("custom:unifi-protect-events-card");
  }
  getLabel(e) {
    return Ie[e] ?? e;
  }
  getHelper(e) {
    return e === "tap_action" ? "Optional action executed after selecting an event (e.g., navigate to a Bubble Card #popup)." : Fe[e];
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
  getSchema(e, t, s) {
    const i = e.mode ?? "single";
    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: qe }
        }
      },
      i === "single" ? { name: "camera", selector: R(t, !1) } : { name: "cameras", selector: R(t, !0) },
      { name: "sync_group", selector: ue(s) },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Display Options",
        icon: "mdi:format-list-bulleted",
        schema: [
          {
            name: "detections_view",
            selector: {
              select: { mode: "dropdown", options: pr }
            }
          },
          { name: "group_overlapping_events", selector: { boolean: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: $t } }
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
Xt = De([
  T("unifi-protect-events-card-editor")
], Xt);
var ur = Object.defineProperty, mr = Object.getOwnPropertyDescriptor, Xe = (e, t, s, i) => {
  for (var r = i > 1 ? void 0 : i ? mr(t, s) : t, a = e.length - 1, n; a >= 0; a--)
    (n = e[a]) && (r = (i ? n(t, s, r) : n(r)) || r);
  return i && r && ur(t, s, r), r;
};
let le = class extends P {
  constructor() {
    super(), this.config = {
      type: "custom:unifi-protect-timeline-card"
    }, this.isFullscreen = !1, this.subscriberId = `upt_main_${Math.random().toString(36).slice(2)}`, this.session = null, this.unsubscribe = null, this.gestureHandler = new oi(
      (e) => {
        var s, i;
        const t = ((i = (s = this.session) == null ? void 0 : s.getActiveCamera()) == null ? void 0 : i.entity_id) ?? this.config.camera;
        ft(this, t ?? void 0, e, {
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
      camera: Ye(e),
      mode: "single",
      sections: [...X],
      default_zoom: "1h",
      playback_quality: "auto",
      detections_view: "strip",
      group_overlapping_events: !0,
      timeline_collapsed: !1,
      timeline_height: 150,
      inactive_controls: { ...nt },
      active_controls: {
        bottom_left: [...ye.bottom_left ?? []],
        bottom_right: [...ye.bottom_right ?? []]
      },
      enable_zoom: !0,
      aspect_ratio: "16:9"
    };
  }
  setConfig(e) {
    var i, r;
    const t = ((i = this.config.sync_group) == null ? void 0 : i.trim()) ?? "", s = ((r = e.sync_group) == null ? void 0 : r.trim()) ?? "";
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
    }, this.session && t !== s && this.detachSession(), this.syncSessionAttachment();
  }
  getCardSize() {
    var s, i;
    const e = Re(this.config);
    let t = 0;
    return e.includes("video") && (t += 3), e.includes("timeline") && (t += (s = this.session) != null && s.state.timelineCollapsed ? 1 : 2), e.includes("controls") && (t += 1), e.includes("filters") && (t += 1), e.includes("events") && (t += (i = this.session) != null && i.state.drawerOpen ? 3 : 2), Math.max(2, t);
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
    return Ge(this.config, {
      inactive: nt,
      active: ye
    });
  }
  getSessionOptions() {
    const e = Re(this.config), t = this.getResolvedControls(), s = K(t.inactive, "last_event") || K(t.active, "last_event"), i = e.includes("timeline") || e.includes("events") || e.includes("controls") || e.includes("filters") || s, r = e.includes("timeline") || e.includes("video"), a = this.config.detections_view ? this.config.detections_view === "list" : !!this.config.show_event_drawer;
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom,
      playbackQuality: this.config.playback_quality ?? "auto",
      drawerOpen: a,
      timelineCollapsed: !!this.config.timeline_collapsed,
      needsEvents: i,
      needsDataSource: !0,
      needsScrubTrack: r
    };
  }
  syncSessionAttachment() {
    this.isConnected && (this.session ? this.session.updateSubscriber(this.subscriberId, this.getSessionOptions()) : (this.session = he(this.config.sync_group), this.unsubscribe = this.session.attachSubscriber(
      this.subscriberId,
      this.getSessionOptions(),
      () => this.requestUpdate()
    )));
  }
  detachSession() {
    var e;
    (e = this.unsubscribe) == null || e.call(this), this.unsubscribe = null, this.session = null;
  }
  renderSection(e, t, s) {
    var l, p, u;
    const i = (l = this.session) == null ? void 0 : l.state, r = (p = this.session) == null ? void 0 : p.getActiveCamera(), a = this.config.visible_filters && this.config.visible_filters.length > 0 ? this.config.visible_filters : ne, n = this.session ? this.session.getDisplayEvents(this.config.group_overlapping_events !== !1) : [], o = `${t ? "section-first" : ""} ${s ? "section-last" : ""}`.trim();
    if (e === "video") {
      const c = this.getResolvedControls(), d = K(c.inactive, "last_event") || K(c.active, "last_event"), m = L(this.config.tap_action), k = L(this.config.double_tap_action), x = m || L(this.config.hold_action) || k, $ = d ? ((u = this.session) == null ? void 0 : u.getLatestEvent(r == null ? void 0 : r.camera_id)) ?? null : null, z = this.session ? this.session.getActiveEventThumb(this.hass, n) : null;
      return h`
        <div
          class="video-tap-surface ${o} ${x && !this.isFullscreen ? "clickable" : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${r}
            .cameras=${(i == null ? void 0 : i.cameras) ?? []}
            .cardTitle=${this.config.title ?? ""}
            .isLive=${(i == null ? void 0 : i.isLive) ?? !0}
            .playing=${(i == null ? void 0 : i.playing) ?? !0}
            .showLiveGrid=${!!((this.config.mode ?? (i == null ? void 0 : i.mode)) === "multi" && this.config.show_live_grid)}
            .playheadMs=${(i == null ? void 0 : i.playheadMs) ?? Date.now()}
            .playbackUrl=${(i == null ? void 0 : i.playbackUrl) ?? null}
            .downloadUrl=${(i == null ? void 0 : i.downloadUrl) ?? null}
            .previewThumbnailUrl=${z}
            .chunkStartMs=${(i == null ? void 0 : i.chunkStartMs) ?? 0}
            .chunkEndMs=${(i == null ? void 0 : i.chunkEndMs) ?? 0}
            .loadingChunk=${(i == null ? void 0 : i.loadingChunk) ?? !1}
            .footageGap=${(i == null ? void 0 : i.footageGap) ?? !1}
            .isScrubbing=${(i == null ? void 0 : i.isScrubbing) ?? !1}
            .seekSeq=${(i == null ? void 0 : i.seekSeq) ?? 0}
            .scrubTrackUrl=${(i == null ? void 0 : i.scrubTrackUrl) ?? null}
            .scrubTrackStartMs=${(i == null ? void 0 : i.scrubTrackStartMs) ?? 0}
            .scrubTrackEndMs=${(i == null ? void 0 : i.scrubTrackEndMs) ?? 0}
            .dataMode=${(i == null ? void 0 : i.dataMode) ?? "enhanced"}
            .activeChannel=${(i == null ? void 0 : i.activeChannel) ?? 0}
            .activeCameraId=${(r == null ? void 0 : r.camera_id) ?? ""}
            .mode=${this.config.mode ?? (i == null ? void 0 : i.mode) ?? "single"}
            .events=${(i == null ? void 0 : i.events) ?? []}
            .activeFilters=${(i == null ? void 0 : i.activeFilters) ?? ["all"]}
            .activeEventId=${(i == null ? void 0 : i.activeEventId) ?? null}
            .viewStart=${(i == null ? void 0 : i.viewStart) ?? Date.now() - 18e5}
            .viewEnd=${(i == null ? void 0 : i.viewEnd) ?? Date.now() + 18e5}
            .nowMs=${(i == null ? void 0 : i.nowMs) ?? Date.now()}
            .activeZoom=${i ? i.activeZoom : "1h"}
            .inactiveControls=${c.inactive}
            .activeControls=${c.active}
            .enableZoom=${this.config.enable_zoom !== !1}
            .lastEvent=${$}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .hasTapAction=${m}
            .hasDoubleTapAction=${k}
            @fullscreen-change=${(w) => {
        this.isFullscreen = w.detail.fullscreen;
      }}
            @return-to-live=${() => {
        var w;
        return (w = this.session) == null ? void 0 : w.returnToLive();
      }}
            @toggle-play-pause=${() => {
        var w;
        return (w = this.session) == null ? void 0 : w.togglePlayPause();
      }}
            @skip-seconds=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.skipSeconds(w.detail.deltaSeconds);
      }}
            @step-event=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.stepEvent(w.detail.direction);
      }}
            @zoom-change=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.zoom(w.detail.targetSpanMs);
      }}
            @select-zoom=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.zoom(F[w.detail.preset]);
      }}
            @step-zoom=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.stepZoom(w.detail.direction);
      }}
            @scrub-move=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.scrubMove(w.detail.playheadMs);
      }}
            @scrub-end=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.scrubEnd(w.detail.playheadMs);
      }}
            @seek-time=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.seekTime(w.detail.playheadMs, w.detail.cameraId);
      }}
            @select-event=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.selectEvent(w.detail.event);
      }}
            @select-camera=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.selectCamera(w.detail.cameraId);
      }}
            @playback-progress=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.reportPlaybackProgress(w.detail.playheadMs);
      }}
            @chunk-ended=${(w) => {
        var _;
        return (_ = this.session) == null ? void 0 : _.reportChunkEnded(w.detail.chunkEndMs);
      }}
            @video-error=${() => {
        var w;
        return (w = this.session) == null ? void 0 : w.reportVideoError();
      }}
          ></upt-video-player>
        </div>
      `;
    }
    return e === "timeline" ? h`
        <upt-timeline-canvas
          class=${o}
          .cameras=${(i == null ? void 0 : i.cameras) ?? []}
          .activeCameraId=${(r == null ? void 0 : r.camera_id) ?? ""}
          .mode=${this.config.mode ?? (i == null ? void 0 : i.mode) ?? "single"}
          .events=${(i == null ? void 0 : i.events) ?? []}
          .activeFilters=${(i == null ? void 0 : i.activeFilters) ?? ["all"]}
          .activeEventId=${(i == null ? void 0 : i.activeEventId) ?? null}
          .viewStart=${(i == null ? void 0 : i.viewStart) ?? Date.now() - 18e5}
          .viewEnd=${(i == null ? void 0 : i.viewEnd) ?? Date.now() + 18e5}
          .playheadMs=${(i == null ? void 0 : i.playheadMs) ?? Date.now()}
          .nowMs=${(i == null ? void 0 : i.nowMs) ?? Date.now()}
          .isLive=${(i == null ? void 0 : i.isLive) ?? !0}
          .activeZoom=${i ? i.activeZoom : "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${(i == null ? void 0 : i.dataMode) ?? "enhanced"}
          .collapsed=${(i == null ? void 0 : i.timelineCollapsed) ?? !1}
          @toggle-collapse=${() => {
      var c;
      return (c = this.session) == null ? void 0 : c.toggleTimelineCollapsed();
    }}
          @zoom-change=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.zoom(c.detail.targetSpanMs);
    }}
          @select-zoom=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.zoom(F[c.detail.preset]);
    }}
          @step-zoom=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.stepZoom(c.detail.direction);
    }}
          @jump-to-time=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.seekTime(c.detail.timeMs);
    }}
          @return-to-live=${() => {
      var c;
      return (c = this.session) == null ? void 0 : c.returnToLive();
    }}
          @scrub-move=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.scrubMove(c.detail.playheadMs);
    }}
          @scrub-end=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.scrubEnd(c.detail.playheadMs);
    }}
          @seek-time=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.seekTime(c.detail.playheadMs, c.detail.cameraId);
    }}
          @select-event=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.selectEvent(c.detail.event);
    }}
        ></upt-timeline-canvas>
      ` : e === "controls" ? h`
        <upt-controls-bar
          class=${o}
          .isLive=${(i == null ? void 0 : i.isLive) ?? !0}
          .playing=${(i == null ? void 0 : i.playing) ?? !0}
          @skip-seconds=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.skipSeconds(c.detail.deltaSeconds);
    }}
          @toggle-play-pause=${() => {
      var c;
      return (c = this.session) == null ? void 0 : c.togglePlayPause();
    }}
          @step-event=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.stepEvent(c.detail.direction);
    }}
        ></upt-controls-bar>
      ` : e === "filters" ? h`
        <upt-filter-bar
          class=${o}
          .visibleFilters=${a}
          .activeFilters=${(i == null ? void 0 : i.activeFilters) ?? ["all"]}
          @filters-change=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.setFilters(c.detail.filters);
    }}
        ></upt-filter-bar>
      ` : e === "events" ? h`
        <upt-event-drawer
          class=${o}
          .visible=${!0}
          .listExpanded=${(i == null ? void 0 : i.drawerOpen) ?? !1}
          .events=${n}
          .cameras=${(i == null ? void 0 : i.cameras) ?? []}
          .showCameraName=${(this.config.mode ?? (i == null ? void 0 : i.mode)) === "multi"}
          .activeEventId=${(i == null ? void 0 : i.activeEventId) ?? null}
          @select-event=${(c) => {
      var d;
      return (d = this.session) == null ? void 0 : d.selectEvent(c.detail.event);
    }}
          @toggle-drawer=${() => {
      var c;
      return (c = this.session) == null ? void 0 : c.toggleDrawer();
    }}
        ></upt-event-drawer>
      ` : v;
  }
  render() {
    var i;
    const e = (i = this.session) == null ? void 0 : i.state, t = Re(this.config), s = (e == null ? void 0 : e.dataMode) === "basic";
    return h`
      <ha-card class="card-shell">
        ${s ? h`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${y.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            ` : v}
        ${t.map(
      (r, a) => this.renderSection(
        r,
        !s && a === 0,
        a === t.length - 1
      )
    )}
      </ha-card>
    `;
  }
};
le.styles = [
  pe,
  D`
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
Xe([
  f({ attribute: !1 })
], le.prototype, "hass", 2);
Xe([
  S()
], le.prototype, "config", 2);
Xe([
  S()
], le.prototype, "isFullscreen", 2);
le = Xe([
  T("unifi-protect-timeline-card")
], le);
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
  le as UnifiProtectTimelineCard
};
