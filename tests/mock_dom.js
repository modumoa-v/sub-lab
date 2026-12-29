// QuickJS test harness for assets/calc.js (mock DOM). Run via python3 -c with quickjs.
var registry = {};
var listeners = {};
function El(tag) { this.tag = tag; this.children = []; this.dataset = {}; this._html = ""; this.value = ""; this.checked = false; this.disabled = false; }
El.prototype.addEventListener = function (t, f) { (listeners[this.id] = listeners[this.id] || {})[t] = (listeners[this.id] && listeners[this.id][t] || []); listeners[this.id][t] = listeners[this.id][t] || []; listeners[this.id][t].push(f); };
El.prototype.appendChild = function (c) { this.children.push(c); if (c.id) registry[c.id] = c; return c; };
El.prototype.setAttribute = function () { };
El.prototype.dispatchEvent = function (e) { fire(this.id, e.type); };
Object.defineProperty(El.prototype, "innerHTML", { get: function () { return this._html; }, set: function (v) { this._html = v; } });

var document = {
  readyState: "complete",
  createElement: function (t) { return new El(t); },
  querySelector: function (s) { var id = s.replace("#", ""); return registry[id] || null; },
  querySelectorAll: function () { return []; },
  getElementById: function (id) { return registry[id] || null; },
  addEventListener: function () { }
};
["sharebox", "svc-groups", "carrier", "plan", "card", "opt-annual", "opt-ios", "result", "share-url", "copy-url", "reset-calc"].forEach(function (id) { var e = new El("div"); e.id = id; registry[id] = e; });

var Event = function (t) { this.type = t; };
var location = { search: "", origin: "https://modumoa-v.github.io", pathname: "/sub-lab/", href: "https://modumoa-v.github.io/sub-lab/" };
var history = { replaceState: function () { } };
var navigator = {};
var URLSearchParams = function (s) { this.s = s || ""; this.get = function (k) { var m = new RegExp("[?&]" + k + "=([^&]+)").exec(this.s); return m ? decodeURIComponent(m[1]) : null; }; };

function fire(id, ev) { (listeners[id] && listeners[id][ev] || []).forEach(function (f) { f(); }); }
function setSvc(key, planId) { var el = registry["svc-" + key]; el.value = planId; fire("svc-" + key, "change"); }
function plain(html) { return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
function btoa(s){var b="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",o="",i=0;while(i<s.length){var c1=s.charCodeAt(i++),c2=s.charCodeAt(i++),c3=s.charCodeAt(i++);var e1=c1>>2,e2=((c1&3)<<4)|(c2>>4),e3=isNaN(c2)?64:((c2&15)<<2)|(c3>>6),e4=isNaN(c3)?64:c3&63;o+=b.charAt(e1)+b.charAt(e2)+(e3===64?"=":b.charAt(e3))+(e4===64?"=":b.charAt(e4));}return o;}
function atob(input){var chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";input=String(input).replace(/=+$/,"");var bc=0,bs=0,out="";for(var i=0;i<input.length;i++){var c=chars.indexOf(input.charAt(i));if(c<0)continue;bs=(bs<<6)|c;bc+=6;if(bc>=8){bc-=8;out+=String.fromCharCode((bs>>bc)&0xff);}}return out;}
function escape(s){return encodeURIComponent(s).replace(/%([0-9A-F]{2})/g,function(m,p){return String.fromCharCode(parseInt(p,16));}).replace(/[^A-Za-z0-9@*_+\-.\/]/g,function(c){return "%"+c.charCodeAt(0).toString(16).toUpperCase();});}
function unescape(s){return decodeURIComponent(s.replace(/(%[0-9A-Fa-f]{2})+/g,function(m){return decodeURIComponent(m);}));}
var URLSearchParams = function (s) { this.s = s || ""; this.get = function (k) { var m = new RegExp("[?&]" + k + "=([^&]+)").exec(this.s); if(!m) return null; try { return decodeURIComponent(m[1]); } catch(e) { return m[1]; } }; };
