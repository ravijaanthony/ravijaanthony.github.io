/* Runtime: template engine, render loop, event delegation and mount. */
(function (P) {
  "use strict";
  var BOOL = {
    disabled: 1,
    hidden: 1,
    checked: 1,
    readonly: 1,
    required: 1,
    selected: 1,
  };
  var EVENTS =
    /^on(click|input|keydown|touchstart|touchend|wheel|mouseenter|focus|pointermove|pointerdown|pointerup|pointerleave)$/;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  var tpl = document.getElementById("tpl").content;
  var root = document.getElementById("root");
  var handlers = [];
  var comp = null;

  var T = P.templates || {};
  document.getElementById("tpl").innerHTML = [
    T.shellStart,
    T.work,
    T.about,
    T.experience,
    T.lab,
    T.contact,
    T.card,
    T.shellEnd,
  ].join("");

  function get(scope, path) {
    var parts = path.split(".");
    var v,
      found = false,
      i,
      k;
    for (i = scope.length - 1; i >= 0; i--) {
      if (parts[0] in scope[i]) {
        v = scope[i][parts[0]];
        found = true;
        break;
      }
    }
    if (!found) return undefined;
    for (k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (m, p) {
      var v = get(scope, p);
      return v == null ? "" : String(v);
    });
  }
  function single(str) {
    var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str);
    return m ? m[1] : null;
  }
  function kids(node, scope, parent) {
    for (var c = node.firstChild; c; c = c.nextSibling) build(c, scope, parent);
  }
  function build(node, scope, parent) {
    if (node.nodeType === 3) {
      parent.appendChild(
        document.createTextNode(interp(node.nodeValue, scope)),
      );
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === "sc-if") {
      if (get(scope, single(node.getAttribute("value"))))
        kids(node, scope, parent);
      return;
    }
    if (tag === "sc-for") {
      var list = get(scope, single(node.getAttribute("list"))) || [];
      var as = node.getAttribute("as");
      list.forEach(function (item) {
        var o = {};
        o[as] = item;
        kids(node, scope.concat([o]), parent);
      });
      return;
    }
    var el = document.createElementNS(node.namespaceURI, node.localName);
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i];
      if (a.name.indexOf("hint-") === 0) continue;
      var ev = EVENTS.exec(a.name);
      if (ev) {
        var fn = get(scope, single(a.value) || "");
        if (typeof fn === "function") {
          handlers.push(fn);
          el.setAttribute("data-ev-" + ev[1], handlers.length - 1);
        }
        continue;
      }
      var p = single(a.value);
      if (p !== null && BOOL[a.name]) {
        if (get(scope, p)) el.setAttribute(a.name, "");
        continue;
      }
      el.setAttribute(a.name, interp(a.value, scope));
    }
    kids(node, scope, el);
    parent.appendChild(el);
  }
  class DCLogic {
    constructor() {
      this.state = {};
      this._q = false;
    }
    setState(p) {
      Object.assign(this.state, typeof p === "function" ? p(this.state) : p);
      if (this._q) return;
      this._q = true;
      var self = this;
      Promise.resolve().then(function () {
        self._q = false;
        self._render();
      });
    }
  }
  P.DCLogic = DCLogic;

  function render() {
    handlers = [];
    var vals = comp.renderVals();
    var w = document.createElement("div");
    for (var c = tpl.firstChild; c; c = c.nextSibling) build(c, [vals], w);
    morphdom(root, w, { childrenOnly: true });
  }
  function fire(attr, e, from) {
    var el = (from || e.target).closest
      ? (from || e.target).closest("[" + attr + "]")
      : null;
    if (!el) return null;
    var fn = handlers[+el.getAttribute(attr)];
    if (fn) fn(e);
    return el;
  }
  function bubble(attr, e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.hasAttribute && el.hasAttribute(attr)) {
        var fn = handlers[+el.getAttribute(attr)];
        if (fn) fn(e);
        if (e.cancelBubble) break;
      }
      el = el.parentNode;
    }
  }
  function on(type, attr, opts) {
    root.addEventListener(
      type,
      function (e) {
        bubble(attr, e);
      },
      opts,
    );
  }
  on("click", "data-ev-click");
  on("input", "data-ev-input");
  on("wheel", "data-ev-wheel", { passive: true });
  on("touchstart", "data-ev-touchstart", { passive: true });
  on("touchend", "data-ev-touchend", { passive: true });
  on("pointermove", "data-ev-pointermove");
  on("pointerdown", "data-ev-pointerdown");
  on("pointerup", "data-ev-pointerup");
  on("pointercancel", "data-ev-pointerup");
  root.addEventListener("keydown", function (e) {
    var tn = e.target.tagName;
    if (tn === "INPUT" || tn === "TEXTAREA") return;
    bubble("data-ev-keydown", e);
  });
  document.addEventListener("keydown", function (e) {
    if (root.contains(e.target)) return;
    var st = root.querySelector("[data-ev-keydown]");
    if (st) fire("data-ev-keydown", e, st);
  });
  root.addEventListener("focusin", function (e) {
    fire("data-ev-focus", e);
  });
  function leaves(type, attr) {
    root.addEventListener(type, function (e) {
      var el = e.target.closest ? e.target.closest("[" + attr + "]") : null;
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      var fn = handlers[+el.getAttribute(attr)];
      if (fn) fn(e);
    });
  }
  leaves("mouseover", "data-ev-mouseenter");
  leaves("pointerout", "data-ev-pointerleave");

  P.mount = function (instance) {
    comp = instance;
    comp._render = render;
    render();
    if (comp.componentDidMount) comp.componentDidMount();
  };
})((window.Portfolio = window.Portfolio || {}));
